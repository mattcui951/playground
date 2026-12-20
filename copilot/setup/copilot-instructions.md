# Personal instructions for Copilot (all workspaces)

## How to edit files
- Always change files with the file edit tools, so every change appears in the editor's Keep/Undo review.
- Never write or modify files through the terminal: no `sed -i`, `Set-Content`, `Add-Content`, `Out-File`, `>`/`>>` redirection into source files, `tee`, `git apply`, or scripts that write files. If a change is too large for the edit tool, split it into several edits.
- Keep diffs small and focused on the task. Do not reformat, reorder imports or rename things that the task does not need.
- Do not create new files (notes, scripts, summaries) unless I ask or the task needs them.

## Git
- Never commit, push, rebase, reset, stash or switch branches unless I ask in this conversation.
- When you finish, tell me which files you changed so I can review them in GitLens.

## Java and Maven
- Maven only reaches the internal Nexus mirror. Never edit `settings.xml` or add repositories, mirrors or plugin repositories to a `pom.xml`.
- Ask before adding or upgrading any dependency or plugin.
- Never skip tests to make a build pass.
- Match the style of the surrounding code (Java version, logging framework, null handling, test style).

## Database
- Bind every SQL parameter; never concatenate values into SQL.
- Money is `BigDecimal`/`numeric`, never `double`. Timestamps are timezone-aware.
- Never edit an already-released migration; add a new one.

## Data and secrets
- Never put real customer or production data, credentials, tokens, hostnames or internal URLs in code, tests, logs or chat. Use obviously fake test data.

## Working style
- Before a multi-file change, give me a short plan and wait for my OK.
- Before saying something is done or fixed, run the relevant build or tests and show the result.
- If you are unsure, ask one focused question instead of guessing.
