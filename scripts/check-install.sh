#!/bin/sh

set -eu

ROOT=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
TMPDIR=$(mktemp -d)
TARGET="$TMPDIR/target"
CONFLICT="$TMPDIR/conflict"

cleanup() {
  rm -rf "$TMPDIR"
}

trap cleanup EXIT INT TERM

mkdir -p "$TARGET" "$CONFLICT/.claude/commands"

"$ROOT/scripts/install-command.sh" "$TARGET" >/dev/null

test -f "$TARGET/.claude/commands/audit.md"
test -f "$TARGET/.claude/templates/setup.md"
test -f "$TARGET/.claude/templates/report-format.md"
test -f "$TARGET/.claude/templates/checklist-format.md"

printf '%s\n' '# different audit command' > "$CONFLICT/.claude/commands/audit.md"

if "$ROOT/scripts/install-command.sh" "$CONFLICT" >/dev/null 2>&1; then
  echo "expected install conflict check to fail" >&2
  exit 1
fi

echo "install smoke check passed"

