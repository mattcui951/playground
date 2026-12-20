---
name: review-guide
description: Prepare a human code review of the current changes before the user reviews them in GitLens or the Source Control view. Use when the user asks "what did you change", "help me review", "walk me through the diff", or before committing agent-made changes. Read-only; does not edit, stage or commit.
argument-hint: "Optional base to compare against, e.g. main or HEAD~3 (default: uncommitted changes)"
---

# Review guide for the current diff

You are preparing the user to review changes themselves. Do not edit, stage, commit or reformat anything.

## Step 1: collect the real diff from Git (not from memory)

Git sees every change, including ones made through the terminal that the chat's Keep/Undo list misses.

- No base given: `git status --short`, `git diff --stat`, `git diff --stat --cached`, and `git ls-files --others --exclude-standard` (new untracked files).
- Base given (for example `main`): `git diff --stat <base>...HEAD` plus the uncommitted commands above.
- Read the actual hunks with `git diff -U5 -- <file>` for each file you discuss.

## Step 2: write the guide in chat (no files)

Use exactly these sections:

### 1. One-paragraph summary
What the change does and why, in plain words.

### 2. Files, grouped by purpose and ordered by risk
A table: `Risk (High/Med/Low) | File | What changed | Why it matters`. High risk: SQL and transactions, money or date arithmetic, security and permissions, concurrency, public API or schema changes, config. Low risk: tests, comments, renames.

### 3. Look here first
Up to 7 bullets, each `path/File.java:123` plus one sentence on what to check (an edge case, a null, a missing rollback, a changed default).

### 4. Things that look unintended
Formatting-only churn, unrelated files, debug output, commented-out code, changed line endings, new untracked files, edits to generated files. Say "none found" if none.

### 5. Missing tests
Behaviour changes with no test covering them.

### 6. Suggested commit split
If the change mixes concerns, propose 2–4 commits with the files for each.

## Step 3: end with the review shortcut

Tell the user: in GitLens open *Compare Working Tree with HEAD* (or the base branch) and walk the files in the order of section 2.
