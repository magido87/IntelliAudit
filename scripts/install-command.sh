#!/bin/sh

set -eu

MODE="install"
OVERWRITE="0"
TARGET_ARG=""

while [ "$#" -gt 0 ]; do
  case "$1" in
    --overwrite)
      OVERWRITE="1"
      ;;
    --remove)
      MODE="remove"
      ;;
    --help|-h)
      echo "Usage: ./scripts/install-command.sh [--overwrite] [--remove] /path/to/existing-project" >&2
      exit 0
      ;;
    *)
      if [ -n "$TARGET_ARG" ]; then
        echo "Usage: ./scripts/install-command.sh [--overwrite] [--remove] /path/to/existing-project" >&2
        exit 1
      fi
      TARGET_ARG="$1"
      ;;
  esac
  shift
done

if [ -z "$TARGET_ARG" ]; then
  echo "Usage: ./scripts/install-command.sh [--overwrite] [--remove] /path/to/existing-project" >&2
  exit 1
fi

if [ ! -d "$TARGET_ARG" ]; then
  echo "Target project does not exist: $TARGET_ARG" >&2
  exit 1
fi

SOURCE_ROOT=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
TARGET_ROOT=$(CDPATH= cd -- "$TARGET_ARG" && pwd)

remove_file() {
  target_file=$1

  if [ -f "$target_file" ]; then
    rm -f "$target_file"
  fi
}

cleanup_empty_dir() {
  target_dir=$1

  if [ -d "$target_dir" ] && [ -z "$(ls -A "$target_dir")" ]; then
    rmdir "$target_dir"
  fi
}

if [ "$MODE" = "remove" ]; then
  remove_file "$TARGET_ROOT/.claude/commands/audit.md"
  remove_file "$TARGET_ROOT/.claude/templates/setup.md"
  remove_file "$TARGET_ROOT/.claude/templates/report-format.md"
  remove_file "$TARGET_ROOT/.claude/templates/checklist-format.md"

  cleanup_empty_dir "$TARGET_ROOT/.claude/commands"
  cleanup_empty_dir "$TARGET_ROOT/.claude/templates"
  cleanup_empty_dir "$TARGET_ROOT/.claude"

  echo "Removed IntelliAudit command pack from:"
  echo "  $TARGET_ROOT/.claude/"
  exit 0
fi

mkdir -p "$TARGET_ROOT/.claude/commands"
mkdir -p "$TARGET_ROOT/.claude/templates"

install_file() {
  source_file=$1
  target_file=$2

  if [ "$source_file" = "$target_file" ]; then
    return
  fi

  if [ "$OVERWRITE" != "1" ] && [ -f "$target_file" ] && ! cmp -s "$source_file" "$target_file"; then
    echo "Refusing to overwrite an existing different file:" >&2
    echo "  $target_file" >&2
    echo "Use --overwrite if you want to update the installed IntelliAudit pack deliberately." >&2
    echo "If this project already has its own /audit command, resolve that conflict manually." >&2
    exit 1
  fi

  cp "$source_file" "$target_file"
}

install_file "$SOURCE_ROOT/.claude/commands/audit.md" "$TARGET_ROOT/.claude/commands/audit.md"
install_file "$SOURCE_ROOT/.claude/templates/setup.md" "$TARGET_ROOT/.claude/templates/setup.md"
install_file "$SOURCE_ROOT/.claude/templates/report-format.md" "$TARGET_ROOT/.claude/templates/report-format.md"
install_file "$SOURCE_ROOT/.claude/templates/checklist-format.md" "$TARGET_ROOT/.claude/templates/checklist-format.md"

echo "Installed IntelliAudit command pack into:"
echo "  $TARGET_ROOT/.claude/"
echo
echo "Note:"
echo "  If this is a git repo, .claude/ will show up as project changes."
echo "  Commit it if you want a shared team command, or ignore it if you want it local-only."
echo "  Re-run this script with --overwrite when you want to update the installed pack."
echo
echo "Next step:"
echo "  Open $TARGET_ROOT in Claude Code and run /audit"
