# Architecture

## Product Shape

IntelliAudit is command-first.

The primary user experience lives in [`.claude/commands/audit.md`](../.claude/commands/audit.md), not in a standalone CLI. The command handles the guided setup, confirmation step, and audit output contract.

The TypeScript code under [`src/`](../src/) exists to do three concrete jobs:

- `setup/interpret.ts` maps plain-English answers to the supported v1 modes
- `setup/plan.ts` applies defaults, normalizes scope targets, and renders the confirmation block
- `report/format.ts` renders the final audit output in the fixed v1 shape
- `config/options.ts` stores the user-facing labels shared by plan shaping and setup interpretation

That is enough for v1. There is no agent framework, no plugin layer, and no remote execution layer.

## Distribution

V1 distributes as a project-local command pack.

Only the `.claude/commands/` and `.claude/templates/` files need to be copied into another workspace. The rest of this repository exists to document, sample, and maintain that pack.

## Flow

1. The user runs `/audit`.
2. Claude inspects the current workspace safely and checks whether Git is available.
3. Claude asks five short setup questions.
4. Claude turns the answers into a structured plan.
5. Claude shows a confirmation block.
6. After confirmation, Claude audits the selected local scope.
7. Claude returns a standardized report.

## Why This Shape

This design keeps the product native to Claude Code while still giving the repository a real implementation layer.

If the entire product lived only in prompt text, it would be harder to keep the audit modes and output format stable over time. If the product were pushed into a standalone CLI, the user experience would drift away from the main promise.

The current split keeps the command human-facing and the code small.

## Scope Rules

The default scope is the current workspace.

Git changed files can be offered only when the current workspace is inside a Git working tree. If Git is missing or not relevant, the command must fall back to workspace-safe local options.

The `runtime-critical areas only` option is not treated as magic. Claude must translate it into concrete folders or files before the run starts.

## Safety Rules

- Read-only by default
- No automatic fixes
- No SSH or remote host behavior
- No deployment behavior
- No dependence on a separate model API key
- No assumption that Git is present
