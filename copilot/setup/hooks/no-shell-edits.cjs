#!/usr/bin/env node
// preToolUse hook for GitHub Copilot in VS Code.
//
// Blocks terminal commands that write source files (sed -i, Set-Content, > File.java, ...)
// so that every code change goes through the edit tools and shows up in Keep/Undo.
// Also blocks a few destructive git/SQL commands.
//
// Install: copy this file and no-shell-edits.json into ~/.copilot/hooks/ (Windows: %USERPROFILE%\.copilot\hooks\).
// Needs Node.js on PATH. No dependencies, no network.
//
// Every call is logged (tool name + a short preview) to ~/.copilot/hooks/tool-log.jsonl
// for the first week so you can see which tool name your terminal tool uses.
// Set LOG_CALLS = false below once you are happy.

const fs = require("fs");
const os = require("os");
const path = require("path");

const LOG_CALLS = true;
const LOG_FILE = path.join(os.homedir(), ".copilot", "hooks", "tool-log.jsonl");

// File types that count as "source" for redirection/tee checks (.log and .txt outputs stay allowed).
const SRC_EXT =
  "java|kt|groovy|xml|sql|properties|ya?ml|json|jsonc|md|ts|tsx|js|jsx|cjs|mjs|py|go|rs|sh|ps1|psm1|cmd|bat|html|css|scss|gradle|toml|ini|cfg|conf|env";

const WRITE_RULES = [
  [/\bsed\b[^|;&]*\s-i/i, "sed -i edits files in place"],
  [/\bperl\b[^|;&]*\s-p?i/i, "perl -i edits files in place"],
  [/\b(Set-Content|Add-Content|Out-File|Clear-Content)\b/i, "PowerShell content cmdlets write files"],
  [/\bNew-Item\b[^|;&]*-Value\b/i, "New-Item -Value writes a file"],
  [/\[(System\.)?IO\.File\]::(Write|Append)/i, ".NET File.Write* writes files"],
  [/\b(writeFileSync|appendFileSync|writeFile|createWriteStream)\b/, "inline Node script writes files"],
  [/\bopen\([^)]*,\s*['"][wa]/, "inline Python script writes files"],
  [/\b(git\s+apply|patch\s+-p\d)\b/i, "applying patches through the shell"],
  [new RegExp(String.raw`(^|[^0-9&>])>>?\s*["']?[^\s"'|;&>]+\.(${SRC_EXT})\b`, "i"), "shell redirection into a source file"],
  [new RegExp(String.raw`\btee\b[^|;&]*\.(${SRC_EXT})\b`, "i"), "tee into a source file"],
];

const DANGER_RULES = [
  [/\bgit\s+push\b[^|;&]*(--force\b|--force-with-lease\b|\s-f\b)/i, "force push"],
  [/\bgit\s+reset\s+--hard\b/i, "git reset --hard discards work"],
  [/\bgit\s+clean\s+-[a-z]*f/i, "git clean -f deletes untracked files"],
  [/\b(DROP\s+(TABLE|DATABASE|SCHEMA)|TRUNCATE\s+TABLE)\b/i, "destructive SQL"],
  [/\brm\s+-[a-z]*r[a-z]*f?\s+(\/|~|\*)(\s|$)/i, "recursive delete of a root/home/wildcard path"],
];

const SHELL_TOOL = /(terminal|shell|bash|powershell|pwsh|cmd|run_?in|runcommand|exec|command)/i;

function log(entry) {
  if (!LOG_CALLS) return;
  try {
    fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true });
    fs.appendFileSync(LOG_FILE, JSON.stringify({ t: new Date().toISOString(), ...entry }) + "\n");
  } catch (_) {
    /* logging must never break the hook */
  }
}

function parseMaybeJson(v) {
  if (typeof v !== "string") return v;
  try {
    return JSON.parse(v);
  } catch (_) {
    return v;
  }
}

// Pull a shell command string out of whatever shape the tool arguments have.
function findCommand(args) {
  if (args == null) return "";
  if (typeof args === "string") return args;
  if (typeof args !== "object") return "";
  for (const k of ["command", "commandLine", "cmd", "script", "input"]) {
    if (typeof args[k] === "string") return args[k];
  }
  return "";
}

function decide(input) {
  const toolName = String(input.toolName || input.tool_name || input.tool || "");
  const args = parseMaybeJson(input.toolArgs ?? input.toolInput ?? input.tool_input ?? input.arguments);
  const command = findCommand(args);
  const looksLikeShell = SHELL_TOOL.test(toolName) || (command !== "" && typeof args === "object");

  log({ tool: toolName, shell: looksLikeShell, preview: (command || JSON.stringify(args) || "").slice(0, 160) });

  if (!looksLikeShell || !command) return {};

  for (const [re, why] of WRITE_RULES) {
    if (re.test(command)) {
      return {
        permissionDecision: "deny",
        permissionDecisionReason:
          `Blocked: ${why}. Change files only with the file edit tools so the user can review them with Keep/Undo. ` +
          `Redo this change with the edit tool (split it into smaller edits if needed).`,
      };
    }
  }
  for (const [re, why] of DANGER_RULES) {
    if (re.test(command)) {
      return {
        permissionDecision: "deny",
        permissionDecisionReason: `Blocked: ${why}. Ask the user to run this command themselves if it is really intended.`,
      };
    }
  }
  return {};
}

module.exports = { decide };

if (require.main === module) {
  let raw = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (c) => (raw += c));
  process.stdin.on("end", () => {
    let out = {};
    try {
      out = raw.trim() ? decide(JSON.parse(raw)) : {};
    } catch (e) {
      // A crashing preToolUse hook denies the tool call, so fail open with "no decision".
      log({ error: String(e && e.message) });
      out = {};
    }
    process.stdout.write(JSON.stringify(out));
  });
}
