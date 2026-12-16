#!/usr/bin/env bash
# Runs inside a Lorica sandbox on every launch (lorica-pick.cmd -> lorica-sandbox.cmd).
# Builds ~/.claude from C:\workspace\lorica-home (mounted at /mnt/workspace/lorica-home).
# Usage: guest-setup.sh <sandbox-name> <windows-project-path> [git-name] [git-email]
# Save with Unix (LF) line endings.
set -euo pipefail

name="$1"
host_project="$2"
git_name="${3:-}"
git_email="${4:-}"

bundle=/mnt/workspace/lorica-home
claude_home="$HOME/.claude"
memory="$bundle/claude-projects/$name"
project="${host_project##*\\}"
project_notes="$bundle/memories/$project"

mkdir -p "$claude_home" "$memory" "$project_notes"

# --- Packages -----------------------------------------------------------------
# The base image ships with empty apt lists, so run apt-get update before any
# install. Only runs when something is missing. A failure (mirror down, proxy
# rule) only warns, so the rest of the setup and the launch still happen.
# sudo in the sandbox allows only apt-get, through a Lorica wrapper that rejects
# extra flags (e.g. "update -qq"), so call it plainly and silence stdout instead.
need=()
command -v nano >/dev/null || need+=(nano)
command -v go   >/dev/null || need+=(golang-go)
if [ ${#need[@]} -gt 0 ]; then
  echo "Installing: ${need[*]}"
  if ! { sudo -n apt-get update >/dev/null &&
         sudo -n apt-get install -y "${need[@]}" >/dev/null; }; then
    echo "WARN: could not install ${need[*]}; continuing without them" >&2
  fi
fi

# --- Git identity -------------------------------------------------------------
[ -n "$git_name" ]  && git config --global user.name  "$git_name"
[ -n "$git_email" ] && git config --global user.email "$git_email"

# --- Links into ~/.claude -----------------------------------------------------
link_dir() {
  local target="$1" path="$2"
  mkdir -p "$target"
  if [ -d "$path" ] && [ ! -L "$path" ]; then
    rmdir "$path" 2>/dev/null || { echo "WARN: $path is a non-empty folder; leaving it" >&2; return 0; }
  fi
  ln -sfn "$target" "$path"
}

# One-time migration: move auto memory that Claude wrote before the link existed.
if [ -d "$claude_home/projects" ] && [ ! -L "$claude_home/projects" ]; then
  cp -a "$claude_home/projects/." "$memory/"
  rm -rf "$claude_home/projects"
fi

link_dir "$bundle/skills"  "$claude_home/skills"
link_dir "$bundle/rules"   "$claude_home/rules"
link_dir "$bundle/agents"  "$claude_home/agents"
link_dir "$memory"         "$claude_home/projects"
# Space-free path for the project notes, so the @ imports below work for
# folder names with spaces ("Mexico Projects").
link_dir "$project_notes"  "$claude_home/project-notes"

# --- settings.json (copied: edit the lorica-home copy, not the sandbox one) ---
cp "$bundle/settings.json" "$claude_home/settings.json"

# --- ~/.claude/CLAUDE.md (rewritten on every launch) --------------------------
{
  cat <<EOF
# This Sandbox

- Lorica sandbox \`$name\`, running as user \`$(whoami)\`.
- The project \`$host_project\` (Windows) is mounted at \`/workspace\`.
- All of \`C:\\workspace\` is at \`/mnt/workspace\`. Run /add-dir before editing another project there.
- ~/.claude is rebuilt from \`$bundle\` on every launch: change skills, rules, agents
  and settings.json there, never under ~/.claude.
EOF
  shopt -s nullglob
  notes=("$claude_home/project-notes"/*.md)
  if [ ${#notes[@]} -gt 0 ]; then
    printf '\n## Project notes\n\n'
    for f in "${notes[@]}"; do
      printf '@~/.claude/project-notes/%s\n' "${f##*/}"
    done
  fi
} > "$claude_home/CLAUDE.md"

# --- Summary ------------------------------------------------------------------
echo "skills   -> $(readlink "$claude_home/skills")"
echo "rules    -> $(readlink "$claude_home/rules")"
echo "agents   -> $(readlink "$claude_home/agents")"
echo "projects -> $(readlink "$claude_home/projects")"
echo "notes    -> $(readlink "$claude_home/project-notes") (${#notes[@]} files)"
echo "nano: $(command -v nano || echo missing)   go: $(command -v go || echo missing)"
