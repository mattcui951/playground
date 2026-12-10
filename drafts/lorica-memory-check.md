# Lorica: `/memory` cannot open an editor - checks

Symptom: `/memory` says "Couldn't open /etc/claude-code/CLAUDE.md in an editor. If no editor is configured, set $EDITOR or $VISUAL".

Note: `/etc/claude-code/CLAUDE.md` is the managed policy file (root-owned, read-only). Do not edit it. In `/memory`, pick **User memory** (`~/.claude/CLAUDE.md`) or **Project memory** (`/workspace/CLAUDE.md`).

Paste into the Claude prompt inside the sandbox (`!` runs a shell command):

```
! echo "EDITOR=$EDITOR VISUAL=$VISUAL"; which nano || echo "nano missing"
! ls -la ~/.claude
! grep -n -A3 '"env"\|effort\|"model"' ~/.claude/settings.json
! head -c 600 /etc/claude-code/CLAUDE.md
```

How to read the results:

- `nano missing`: the new `guest-setup.sh` did not run, or apt failed. Copy it into `lorica-home`, open a new Lorica tab, pick the project, and check the setup summary (`nano:` line).
- nano found but `EDITOR=` empty: the `env` block is missing from `lorica-home\settings.json` (step 2 of `lorica-claude-setup.md`), or it was not copied.
- No `effort` key (status bar shows "medium"): step 2 not applied yet. `/effort high` fixes it for this session.
- `/etc/claude-code/CLAUDE.md`: shows what the managed policy says (likely the source of the startup reminder banner).
