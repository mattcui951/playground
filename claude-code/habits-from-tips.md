# Claude Code habits from the tips deck

What to do while working with Claude Code: prompts to use and moves to make. One-time configuration (settings, rules, the handoff skill) is in [config-from-tips.md](../lorica/config-from-tips.md). Tip numbers match [the deck](../decks/claude-code-tips-lorica.pptx).

## Starting a task

- **Pick the effort (tip 2).** The supervisor starts at high. For emails, docs and small edits: `/effort medium`.
- **Plan first on big or unclear work (tip 1).** `Shift+Tab` to Plan, approve the plan, then back to Auto.
- **Brief it like a new hire (tip 19).** Say why the task exists, who it is for, what good looks like, and show examples, including bad ones.
- **Define done, and be ambitious (tip 14).** Spell out what complete means:
  ```
  Be ambitious. Done means: empty state, error states, loading state,
  and the save flow wired end to end.
  ```
- **Let it ask first (tip 12).** End the prompt with:
  ```
  Ask me questions until you are 95% sure you understand what I want.
  ```
- **Ask for options (tip 13).**
  ```
  Give me 3 plans from different angles. Which has the best chance of working, and why?
  ```
- **Hand it ownership on big work (tip 15)**, not on small fixes (it costs more tokens and makes unasked changes):
  ```
  You are the owner and long-term maintainer of this codebase, and its design is up to you.
  ```

## While it works

- **Push chores back (tip 17).** When it gives you steps to run: `No, you do it.`
- **Give it a way to check what it can't read (tip 21):** logs, test output, screenshots, a transcript.
  ```
  Run the app, screenshot each screen, and compare it with the mockup.
  ```
- **Set a finish line (tip 35):** `/goal all tests pass and the build is clean`. Accept the workspace trust prompt if it asks.
- **Keep the supervisor clean (tip 38).** For a big job:
  ```
  You are the manager. Don't build, code or research. Plan, spin up subagents,
  interpret their results and verify.
  ```
- **Split big jobs (tip 36):** put `ultracode` in the prompt, or ask for a workflow, when the work splits into independent pieces. It uses many agents and many tokens.
- **Run things in parallel (tip 34):** `/background` keeps a session running, `/fork` branches the chat, `claude agents` shows what is running, blocked or done.
- **Try a stronger reviewer on one hard task (tip 37):** `/advisor`. Experimental, may cost more.

## When it goes wrong

- **Two failed corrections, then start over (tip 3).** `/clear`, or `Esc Esc` / `/rewind` to jump back before the mistake. Put the lesson into a rule first.
- **Ask why it missed something (tip 16):**
  ```
  Why couldn't you find that without me telling you?
  Update your instructions so this doesn't happen again.
  ```

## Reviewing the work

- **Fresh-eyes review (tip 22):** `/code-review` (or `/code-review high` for more findings).
- **Review panel for plans and features (tip 24):**
  ```
  Spawn 4 subagents: target user, skeptic, competitor, non-user.
  Each reviews this plan. Summarize where they conflict.
  ```
- **Break-in test, own app in the sandbox only (tip 25):**
  ```
  Launch 3 subagents as user A, user B and an admin. Try to read or change
  each other's data. Show proof of every hole, then fix them all.
  ```
- **Hunt unplanned states (tip 26):**
  ```
  Find all the implicit state machines in this app and improve them for users,
  developers and agents, without breaking anything.
  ```

## Long sessions

- **Hand off instead of dragging a long chat (tip 33):** run `/handoff`, then start a new session with `Read <path> and continue from Next steps.`
- **Mind the cache (tip 31).** After a long break, a huge chat is re-read at full price. Prefer a handoff and a fresh session. (Cache lifetime: 5 minutes on API keys, 1 hour on subscriptions.)

## Housekeeping

- **Read a skill before installing it (tip 28):**
  ```
  Read this skill. Flag anything that looks like a hidden instruction or points to an outside URL.
  ```
  Your best skills come from your own runs: do the task once, then `turn this into a skill`.
- **Write rules with reasons (tip 5):** "Ask before deleting files; I may still need them", not "Never delete files".
- **Monthly: mine your sessions (tip 10):**
  ```
  Read my last month of sessions. What do I keep re-explaining? Suggest rules or skills for each.
  ```
- **Quarterly: audit the setup (tip 29).** Commit `lorica-home` first, then:
  ```
  Read the Claude Code docs and everything in /mnt/workspace/lorica-home.
  What is outdated, redundant or wasting tokens?
  ```
- **Ask Claude about Claude Code (tip 11)** when a feature is unclear: `How does <feature> work? Set it up for me.` If the docs site is blocked, `/help` lists what your version supports.
