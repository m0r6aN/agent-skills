#!/usr/bin/env bash
set -euo pipefail
host="${1:?host required}"
plugin="${2:?plugin required}"

case "$host" in
  claude)
    marketplace="$(node -p "require('./.claude-plugin/marketplace.json').name")"
    npm install -g @anthropic-ai/claude-code
    claude plugin marketplace add ./
    claude plugin install "$plugin@$marketplace" --scope user
    cache="$HOME/.claude/plugins/cache/$marketplace/$plugin"
    ;;
  codex)
    marketplace="$(node -p "require('./.agents/plugins/marketplace.json').name")"
    npm install -g @openai/codex
    codex plugin marketplace add ./
    codex plugin add "$plugin@$marketplace"
    cache="$HOME/.codex/plugins/cache/$marketplace/$plugin"
    ;;
  *) echo "Unknown plugin host: $host" >&2; exit 1 ;;
esac

case "$plugin" in
  agent-skills) skill=using-agent-skills ;;
  audit-suite) skill=audit-conductor ;;
  foreman-line) skill=goal ;;
  *) echo "Unknown plugin: $plugin" >&2; exit 1 ;;
esac
installed_skill="$(find "$cache" -path "*/skills/$skill/SKILL.md" -print -quit)"
test -n "$installed_skill"
if [[ "$plugin" == foreman-line ]]; then
  plugin_root="$(dirname "$(dirname "$(dirname "$installed_skill")")")"
  test -r "$plugin_root/docs/COORDINATOR-PATTERN.md"
  test -r "$plugin_root/templates/kickstarters/loop-directive-template.md"
  test -r "$plugin_root/skills/parcel-driven-development/references/coordination-contract.md"
fi
