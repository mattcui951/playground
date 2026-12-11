# Claude Code interactive CLI cheat sheet

Quick reference for the interactive `claude` terminal, with notes for running it inside a Lorica sandbox.
Type `/` at the prompt to see every command your version supports; `/help` shows the full list.

---

## Keyboard shortcuts

| Keys | What it does |
|---|---|
| `Enter` | Send the message |
| `Shift+Enter` or `\` then `Enter` | New line without sending (in Windows Terminal, Shift+Enter needs the key binding in [Shift+Enter in Windows Terminal](#shiftenter-in-windows-terminal)) |
| `Shift+Tab` | Cycle permission modes: Manual -> Accept edits -> Plan -> Auto |
| `Esc` | Stop Claude mid-answer (keeps the conversation) |
| `Esc` `Esc` | Jump back to an earlier message to edit it and branch from there (rewind) |
| `Ctrl+C` | Cancel the current input; press twice to quit |
| `Ctrl+D` | Quit |
| `Ctrl+L` | Clear the screen (not the conversation) |
| `Ctrl+R` | Search your prompt history |
| `Ctrl+O` | Toggle detailed view (see full tool output) |
| `Ctrl+T` | Show or hide the task / todo list |
| `Ctrl+B` | Send a running shell command to the background |
| `Ctrl+V` / `Alt+V` | Paste an image from the clipboard |
| `Up` / `Down` | Previous / next prompt from history |
| `Tab` | Autocomplete file paths and commands |

## Prompt prefixes

| Prefix | What it does | Example |
|---|---|---|
| `/` | Run a slash command | `/model` |
| `!` | Run a shell command directly in the sandbox; output goes into the conversation | `! git status` |
| `@` | Attach a file or folder to the message | `explain @src/app.ts` |
| `#` | Quickly save a note to memory (CLAUDE.md) | `# always run tests with npm test` |

## Permission modes (`Shift+Tab`)

| Mode | Claude can do alone | Asks you about |
|---|---|---|
| Manual (default) | Read files | Every edit and command not pre-approved |
| Accept edits | Read and edit files | Shell commands |
| Plan | Read and research only, then propose a plan | Nothing changes until you approve |
| Auto | Most actions; a safety check blocks risky ones | Risky actions (deleting outside the project, pushing, sending data out) |

Typical flow: **Plan** for big or unclear tasks -> approve -> **Auto** to execute.

## Slash commands

### Session and conversation

| Command | What it does |
|---|---|
| `/help` | List all commands |
| `/clear` | Start a fresh conversation (frees context; use between unrelated tasks) |
| `/compact [focus]` | Summarise the conversation to free context, e.g. `/compact keep the API design` |
| `/resume` | Pick an earlier conversation to continue |
| `/rewind` | Go back to an earlier point (conversation and/or code changes) |
| `/export` | Save the conversation to a file or clipboard |
| `/exit` | Quit |

### Model, effort and cost

| Command | What it does |
|---|---|
| `/model` | Switch model (`opus`, `sonnet`, `haiku`, `opusplan`) |
| `/effort` | Set reasoning effort (e.g. `/effort high`) |
| `/cost` | Token usage and cost for this session |
| `/context` | See what is filling the context window |
| `/status` | Version, model, account, settings in use |

### Setup and configuration

| Command | What it does |
|---|---|
| `/config` | Open the settings UI |
| `/permissions` | View and edit allow / ask / deny rules |
| `/memory` | Open memory files (CLAUDE.md) in your editor (`$EDITOR` / `$VISUAL`) |
| `/init` | Create a CLAUDE.md for the current project |
| `/agents` | List, create and edit subagents |
| `/mcp` | List MCP servers and their status |
| `/add-dir <path>` | Let Claude work in another folder too, e.g. `/add-dir /mnt/workspace/other-project` |
| `/hooks` | Manage hooks (commands that run on events) |
| `/terminal-setup` | Fix Shift+Enter for new lines in supported terminals (for Windows Terminal, see [Shift+Enter in Windows Terminal](#shiftenter-in-windows-terminal)) |
| `/doctor` | Check the installation for problems |

### Working on code

| Command | What it does |
|---|---|
| `/review` | Review code changes |
| `/security-review` | Security review of pending changes |
| `/todos` | Show the current task list |
| `/bashes` | List and manage background shell commands |

## Starting Claude from the shell

| Command | What it does |
|---|---|
| `claude` | Start an interactive session in the current folder |
| `claude "fix the failing test"` | Start with a first message |
| `claude -c` / `claude --continue` | Continue the most recent conversation in this folder |
| `claude -r` / `claude --resume` | Choose an earlier conversation to resume |
| `claude --model sonnet` | Start with a specific model |
| `claude --permission-mode plan` | Start in a specific mode (`default`, `acceptEdits`, `plan`, ...) |
| `claude --add-dir ../other` | Give access to another folder from the start |
| `claude -p "question"` | One-shot answer, no interactive session (good for scripts) |
| `claude --version` | Show the version |

## Talking to subagents

| You type | Effect |
|---|---|
| `use the coder agent to implement step 2` | Hands the task to the `coder` subagent (Sonnet) |
| `use the helper agent to find all usages of X` | Hands a simple task to `helper` |
| `/agents` | See which agents exist and their models |

The supervisor (main session) can also delegate on its own if `rules/supervisor.md` tells it to.

## Lorica sandbox notes

| Task | How |
|---|---|
| Open a project | New **Lorica** tab in Windows Terminal, pick the number |
| Continue after closing the tab | Reopen the project, then `/resume` or `claude -c` |
| Run a Linux command | `! <command>` at the Claude prompt, or a second tab with a shell into the sandbox (see `lor --help`) |
| Read another project | Refer to `/mnt/workspace/<project>/...` |
| Edit another project | `/add-dir /mnt/workspace/<project>` first |
| Config that persists | Edit files in `C:\workspace\lorica-home` (not `~/.claude` inside the sandbox) |
| Check network / blocked requests | vibe-proxy app: Traffic and Blocked tabs |
| List sandboxes | `lor ls` |

Paths:

| Windows | Inside the sandbox |
|---|---|
| `C:\workspace` | `/mnt/workspace` |
| `C:\workspace\<project>` | `/workspace` |
| `C:\workspace\lorica-home\settings.json` | copied to `~/.claude/settings.json` on each launch |

## Shift+Enter in Windows Terminal

Out of the box, Windows Terminal sends a plain `Enter` for Shift+Enter, so Claude sends the message instead of starting a new line. To fix it, add a key binding that sends ESC + Enter (`\u001b\r`), which Claude Code reads as a new line.

1. In Windows Terminal press `Ctrl+,`, then click **Open JSON file** (bottom left).
2. Add the action and the key binding. If the arrays already have entries, put a comma between each one:

```json
"actions": [
    {
        "command": { "action": "sendInput", "input": "\u001b\r" },
        "id": "User.claudeNewline"
    }
],
"keybindings": [
    { "id": "User.claudeNewline", "keys": "shift+enter" }
]
```

3. Save. Windows Terminal reloads the file on its own; open a new **Lorica** tab and test.

Notes:

- Older Windows Terminal versions have no `keybindings` section: put `"keys": "shift+enter"` inside the action object instead and drop the `id`.
- Key bindings are global in Windows Terminal, not per profile, so Shift+Enter sends this sequence in every tab.
- If the settings file is locked down, `\` then `Enter` still gives a new line.

## Habits that save credits

- `/clear` between unrelated tasks; long conversations resend everything each turn.
- `/compact` when a task is long but still related.
- Plan with Opus, execute with Sonnet workers (or `/model opusplan`).
- Point Claude at specific files with `@path` instead of letting it search the whole project.
- Enable only the MCP servers you actually use; each one adds to every request.
- Check `/cost` and the vibe-proxy Budget meter now and then.

## nano basics (for `/memory`)

| Keys | What it does |
|---|---|
| `Ctrl+O` then `Enter` | Save |
| `Ctrl+X` | Exit (asks to save if changed) |
| `Ctrl+W` | Search |
| `Ctrl+K` / `Ctrl+U` | Cut line / paste |
| `Alt+U` | Undo |
