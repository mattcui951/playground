# Lorica config from the Claude Code tips deck

What to set once in `C:\workspace\lorica-home` so every Lorica sandbox gets it. It builds on [lorica-claude-setup.md](lorica-claude-setup.md) (supervisor + workers, nano) and on the tips in [the deck](../decks/claude-code-tips-lorica.pptx). Tip numbers below match the deck.

Habits (what you do while working, not configuration) are in [habits-from-tips.md](../claude-code/habits-from-tips.md).

Already in place from the base setup, no change needed:

- Opus supervisor at high effort, `coder` (Sonnet) and `helper` (Haiku) workers (tips 2 and 38).
- Deny rules for `git push`, `pull`, `fetch`, `clone`, and ask rules for `rm -rf`, `git reset --hard` and the like (tip 27).

---

## 1. `settings.json`: three new keys

Edit `C:\workspace\lorica-home\settings.json` and **merge** these keys into what is there. Keep your existing `env`, `deny` and `ask` entries.

| Key | Value | Tip | Why |
|---|---|---|---|
| `permissions.defaultMode` | `"auto"` | 1 | Sessions start in auto mode: a second model approves safe actions and blocks risky ones. Deny and ask rules still apply in auto mode. |
| `cleanupPeriodDays` | `365` | 10 | Keep a year of transcripts instead of 30 days, so you can mine them for things you keep re-explaining. They live in `lorica-home\claude-projects\`, so they survive new sandboxes. |
| `autoCompactWindow` | `400000` | 4 | Compact at about 400K tokens instead of near the full window, so long runs drag fewer stale attempts along. |

The whole file after the change, starting from the version in the setup guide:

```json
{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "model": "opus",
  "effortLevel": "high",
  "cleanupPeriodDays": 365,
  "autoCompactWindow": 400000,
  "env": {
    "EDITOR": "nano",
    "VISUAL": "nano",
    "CLAUDE_CODE_SUBAGENT_MODEL": "sonnet"
  },
  "permissions": {
    "defaultMode": "auto",
    "deny": [
      "Bash(git push:*)",
      "Bash(git pull:*)",
      "Bash(git fetch:*)",
      "Bash(git clone:*)",
      "Bash(git * push *)",
      "Bash(git * pull *)",
      "Bash(git * fetch *)",
      "Bash(git * clone *)"
    ],
    "ask": [
      "Bash(git reset --hard:*)",
      "Bash(git clean:*)",
      "Bash(git checkout -- :*)",
      "Bash(git restore:*)",
      "Bash(rm -rf:*)",
      "Bash(rm -r:*)"
    ]
  }
}
```

Save it as valid JSON (no trailing commas). `guest-setup.sh` copies it into the sandbox on the next launch.

If `Shift+Tab` in the sandbox never shows **Auto**, auto mode is not available on your plan or version: remove the `"defaultMode"` line.

## 2. `rules/working-rules.md`: new file

Create `C:\workspace\lorica-home\rules\working-rules.md`. The `rules` folder is linked into the sandbox, so Claude reads it in every session and can add to the "Applied learning" list itself.

```markdown
# Working rules

- When these rules, or a project's CLAUDE.md, disagree with the existing code, follow the code and tell me about the mismatch, so the instructions can be fixed.
- Before you report a task as done, check it the way I would: build it, run the relevant tests, and for UI open it and look. Fix what fails and check again. Tell me what you checked and what you could not check.
- If you can do a step yourself inside the sandbox, do it instead of handing it to me. Hand me only what really needs me: git push, pull, fetch and clone (blocked here), and anything outside the web proxy.
- When I point out something you should have found yourself, say why you missed it, then add one line to "Applied learning" below: what went wrong, and what to do instead.
- Write any new rule with its reason, or with what to do instead, not as a bare "never". Things that must never happen belong in settings.json deny rules, not here.

## Applied learning

<!-- One line per lesson: what went wrong -> what to do instead. -->
```

Tips covered: 6 (the code wins), 20 (prove its work), 17 (push chores back), 16 (applied learning), 5 (rules with reasons).

## 3. `skills/handoff/SKILL.md`: new skill

Create `C:\workspace\lorica-home\skills\handoff\SKILL.md` (tip 33). The `skills` folder is linked into the sandbox, so `/handoff` works in every session.

```markdown
---
name: handoff
description: Write a handoff note so a fresh session can continue this work without the old chat. Use when the user says handoff, wrap up, or the chat has become long.
---

Write a handoff note for the work in this session.

1. Save it as `/mnt/workspace/lorica-home/handoffs/<YYYY-MM-DD_HHMM>_<short-topic>.md` (create the folder if needed).
2. Use these sections, short and factual:
   - **Goal**: what we are trying to achieve and why.
   - **Done**: what is finished and verified, with file paths.
   - **Decided**: decisions made, each with its reason.
   - **Open questions**: what is still undecided or unknown.
   - **Next steps**: numbered, in order, each one concrete.
   - **How to verify**: commands or checks that prove the work is right.
3. Leave out failed attempts unless they explain a decision.
4. Reply with the file path and this line for the next session: `Read <path> and continue from Next steps.`
```

## 4. Project `CLAUDE.md`: routing only

Only for a project that needs its own instructions: create `C:\workspace\<project>\CLAUDE.md` (seen as `/workspace/CLAUDE.md`) and commit it with the project. Keep it to what Claude cannot see by reading the code (tip 8):

```markdown
# <project>

- Build: <command>. Tests: <command>. Lint: <command>.
- Design specs: <path>. Read them before UI work.
- <Anything surprising: generated folders not to edit, the service that owns some data, where test data lives.>
```

Do not describe the folder layout or the tech stack: Claude reads those from the code.

## 5. Apply and check

1. Close the open Claude tabs, open a new **Lorica** tab and pick a project, so `guest-setup.sh` copies the new `settings.json`.
2. Inside Claude, check:

| Check | Expected |
|---|---|
| Mode shown under the prompt | Auto mode |
| `/permissions` | Mode auto, the git deny rules and the ask rules |
| `/memory` | Lists `rules/working-rules.md` |
| Type `/hand` | `/handoff` is offered |
| `! grep -E 'cleanupPeriodDays\|autoCompactWindow' ~/.claude/settings.json` | Both keys |

3. Run `/auto-mode-setup` once, so auto mode learns what is normal for your work and stops blocking routine commands (tip 1).
4. Commit in `lorica-home`'s own git repo:

```bash
cd /c/workspace/lorica-home
git add settings.json rules/working-rules.md skills/handoff
git commit -m "Apply Claude Code tips config: auto mode, longer history, working rules, handoff skill"
```
