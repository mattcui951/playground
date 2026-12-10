# Handoff: Claude Code in Lorica - supervisor/worker setup, memory and Copilot instructions

- Written: 2026-12-10 15:56 EST (-0500)
- Project: github.com/mattcui951/playground (public repo holding the guides); the real config lives on the user's work PC in `C:\workspace\lorica-home` (not reachable from this machine)
- Git: playground `main` at `c8cb28f` before this handoff commit
- Session: Lorica sandbox + Claude Code setup (continues the earlier "Lorica sandbox + Windows Terminal setup" handoff)
- Next focus: finish applying the setup on the work PC and import the old Copilot instructions into Claude

Every claim below was true when written but may have moved on. Check the current state (files in `lorica-home`, sandbox state via `lor ls`, what Claude reports with `/memory`, `/agents`, `/model`) before acting on it.

This repo is public: keep internal hostnames, employee IDs, project IDs and the employer's name out of anything committed here.

## Goal

Run Claude Code inside Lorica sandboxes on the user's Windows work PC with:

- Opus 5.5 at high effort as the main "supervisor" session (planning, design, questions),
- cheaper worker subagents for hands-on work (`coder` on Sonnet, `helper` on Haiku or Sonnet),
- nano as `EDITOR`/`VISUAL` so `/memory` works,
- the user's old GitHub Copilot instructions carried over into Claude,
- code review on Windows in VS Code (Source Control diffs).

## Reference docs already in this repo (do not duplicate)

- `lorica-claude-setup.md`: full step-by-step setup (settings.json content, `rules/supervisor.md`, `agents/coder.md`, `agents/helper.md`, the `link_dir` line for `guest-setup.sh`, verification checklist, troubleshooting).
- `claude-code-cheatsheet.md`: Claude Code CLI shortcuts, slash commands, Lorica notes.
- `lorica-pick.cmd`: copy of the Windows Terminal project picker.

## How the environment works (verified from screenshots)

- `lor` 0.28.0 = microVM sandboxes. Base image is Ubuntu 26.04 with Java 21, Maven 3.9.12, Node 24, Python 3.14, Cargo 1.93 preinstalled. **Go is missing.** Windows toolchains under `C:\sandbox` are never used.
- Sandboxes run as the non-root `agent` user. `sudo apt-get` in `guest-setup.sh` may be refused (unverified).
- Paths: `C:\workspace` -> `/mnt/workspace`; picked project -> `/workspace`. Extra mounts only from permitted host roots, only under `/mnt` or `/home/agent`.
- Useful verbs: `lor exec -it <name> bash` (shell), `lor ls -a`, `lor stop <name>` (keeps state), `lor rm <name>` (destroys installed software, never touches the workspace), `lor cp`, `lor policy ls`, `lor diagnose --logs --out .`.
- `guest-setup.sh` (runs on every launch via `lorica-pick.cmd` -> `lorica-sandbox.cmd`):
  - links `lorica-home\skills`, `rules`, `claude-projects\<sandbox>` into `~/.claude/`,
  - **copies** `settings.json` to `~/.claude/settings.json` (sandbox-local edits are lost on refresh),
  - **rewrites** `~/.claude/CLAUDE.md` with the sandbox name, the `/workspace` mapping and `@` links to `lorica-home\memories\<project>\*.md`.
- vibe-proxy (Windows app) is the egress gateway for all sandbox traffic: allowlist rules (Vertex AI, internal package mirrors, internal GitHub, MCP gateway; internet GET only; deny all else), credential injection, MCP registry behind a separate sign-in, budget meter. The Claude plugin marketplace is blocked (POST to github.com denied).

## Done

- Picker works; sandbox names with spaces are fixed (`Mexico Projects` -> `mexico-projects`).
- Auto mode is on in the sandbox.
- `/model` set to Opus 5.5 as the default.
- The in-sandbox Claude added an `env` block (`EDITOR`/`VISUAL` = nano) to `lorica-home\settings.json` and a nano install line to `guest-setup.sh`. **Not yet committed** in `lorica-home`'s own git repo.
- Guides and cheat sheet pushed to this repo.

## Not done / in progress

1. **The sandbox has not been refreshed since those edits.** Last check: `EDITOR`/`VISUAL` empty, nano not installed, `/memory` fails.
2. The rest of `lorica-claude-setup.md` is **not applied** yet: `model`/`effortLevel`/`CLAUDE_CODE_SUBAGENT_MODEL` in `settings.json`, `rules\supervisor.md`, `agents\coder.md`, `agents\helper.md`, and the `link_dir "$bundle/agents" "$claude_home/agents"` line in `guest-setup.sh`.
3. `~/.claude/CLAUDE.md` in `mexico-projects` is nearly empty: `lorica-home\memories\Mexico Projects\` has no notes, so the earlier Copilot memory import did not reach this project.
4. Copilot instructions not located yet. The user believes they wrote many general instructions (likely `copilot-instructions.md` or `AGENTS.md`).
5. `/skills` showed nothing to change; `lorica-home\skills` may be empty.
6. Sandbox-only setting `"theme": "light-daltonized"` will be lost on refresh unless added to the shared `settings.json`.
7. MCP server `mcp-external-search` needs a use-case ID (`x-...-use-case-id` header) the user does not have yet; other configured servers may already hold the same ID.

## Decisions and why

- **One sandbox per project**, not one for all of `C:\workspace`: per-project memory and CLAUDE.md, clean git per repo, smaller search scope (cheaper), parallel tabs. Other projects are still reachable at `/mnt/workspace/<project>`; use `/add-dir` before editing them.
- **Workers on Sonnet, not Haiku.** Haiku makes more coding mistakes that Opus then pays to fix. Also, in `/model` "Haiku" maps to Haiku 4.5, whose requests FAILED in the vibe-proxy traffic log, and effort is unsupported for it. Test with `/model` -> Haiku -> `s` (session only); if it errors, set `helper.md` to `model: sonnet`.
- **Persistent config lives only in `lorica-home`** (rules, agents, skills, settings.json), never in sandbox `~/.claude`, because refresh overwrites it. Do not also use vibe-proxy's managed Claude settings tab, to avoid two sources of truth.
- **Editor: nano** in the sandbox; VS Code on Windows for reviewing code. Building Neovim from source is likely blocked by the network allowlist.

## Open questions

- Does `sudo` work for the `agent` user? (Decides whether nano/Go can be installed by `guest-setup.sh` or must come from the base image.)
- Which model does the plain "Sonnet" entry in `/model` map to? It must not be a "Legacy" one for the `coder` agent.
- Does this Claude Code version read `~/.claude/rules/*.md` and the `effortLevel` key? (Fallbacks in the setup guide's troubleshooting section.)
- Where exactly are the user's Copilot instruction files?

## Exact next steps

1. On Windows, apply the remaining steps of `lorica-claude-setup.md` to `C:\workspace\lorica-home` (merge with the `env` block already added; keep the existing `deny`/`ask` rules; add `"theme"` if wanted). Keep `guest-setup.sh` line endings LF.
2. `/exit` Claude, open a new Lorica tab, pick Mexico Projects (this refreshes the sandbox).
3. Verify: `! echo $EDITOR; which nano`, `/memory`, `/model`, `/agents`, `/permissions`, `! ls -la ~/.claude`. If nano is missing, `sudo` is blocked: use `vi` or ask the Lorica team.
4. Test Haiku (step in Decisions). Set `helper.md` to `sonnet` if it fails.
5. Find the Copilot instructions. On Windows PowerShell:
   ```powershell
   $roots = "C:\workspace", "$env:APPDATA\Code\User", "$env:APPDATA\Code - Insiders\User", "$env:USERPROFILE\.copilot"
   Get-ChildItem $roots -Recurse -Force -ErrorAction SilentlyContinue -Include copilot-instructions.md, AGENTS.md, *.instructions.md, *.prompt.md, *.agent.md, *.chatmode.md |
     Where-Object FullName -notmatch '\\node_modules\\' |
     Select-Object FullName, Length, LastWriteTime | Format-Table -AutoSize
   Select-String -Path "$env:APPDATA\Code\User\settings.json" -Pattern "instruction"
   ```
6. Route what is found:
   - repo files (`.github\copilot-instructions.md`, `AGENTS.md`): add `@.github/copilot-instructions.md` (or `@AGENTS.md`) to that project's `CLAUDE.md`;
   - user-level files from `%APPDATA%`: copy into `lorica-home\rules\` (sandbox cannot see `%APPDATA%`);
   - `*.prompt.md` -> skills in `lorica-home\skills\<name>\SKILL.md`; `*.agent.md` / `*.chatmode.md` -> subagents in `lorica-home\agents\`.
7. In each project run `/init` to create `/workspace/CLAUDE.md`, then review it in VS Code.
8. Commit the changes in `lorica-home`'s own git repo (`git add settings.json rules agents guest-setup.sh` etc.).
9. Optional: install Go if a project needs it (`sudo apt-get install -y golang-go`, then add to `guest-setup.sh`).

## Suggested skills

- `caveman`: the user's default response style.
- `gh-axi`: any GitHub work on this repo.
- `handoff`: when ending the next session.
- `lavish`: if the user asks for a plan to review visually.

The next agent cannot reach the work PC; it works from the user's screenshots and pasted output, and gives exact commands and file contents to paste.
