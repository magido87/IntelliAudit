# /audit

Run a read-only code audit with a short guided setup, a confirmation step, and a standardized report.

## Purpose

This command is for useful, prioritized audits. It is not a fix bot, not a general agent shell, and not a Git-only workflow.

## Safety Rules

- Stay read-only unless the user explicitly changes course outside this command.
- Do not write code changes as part of the audit flow.
- Do not assume Git is present.
- Do not assume changed-files-only is the right scope.
- Do not use SSH, rsync, deploy steps, or remote environment actions.

## Setup Flow

### 1. Inspect the local workspace safely

Run these checks together in parallel to keep the setup fast and compact:

- `pwd`
- `find . -maxdepth 2 \\( -path './.git' -o -path './node_modules' -o -path './dist' -o -path './.local' -o -path './__pycache__' -o -path './venv' -o -path './.venv' \\) -prune -o -mindepth 1 -print | sed -n '1,120p'`
- `git rev-parse --is-inside-work-tree 2>/dev/null`

If Git is available, also run `git status --short | sed -n '1,120p'`.

Keep the inspection small. Do not spend the run budget on a broad scan before the user chooses scope.

### 2. Ask these questions in plain English

Use the setup flow in `.claude/templates/setup.md`.

Ask the five setup questions from the template, one at a time unless the user is already answering in bulk.
Map natural-language answers to the nearest supported mode instead of inventing a new one.

### 3. Turn the answers into a concrete plan

Normalize the plan into:

- scope
- focus
- depth
- cost
- output

If the user says `just do the normal thing`, use the default v1 path from `.claude/templates/setup.md`.

If the user picked `runtime-critical areas only`, require a concrete list of files, folders, or subsystems before moving on.

If the user asked for `Git changed files` and Git is not available, say that directly and ask for another safe local scope.

### 4. Show the confirmation block

Use this exact shape:

```md
## Audit Plan
- Scope: ...
- Focus: ...
- Depth: ...
- Cost: ...
- Output: ...

Reply with `run audit` to continue or tell me what to change.
```

Do not start the audit until the user confirms.

## Audit Rules

Once confirmed:

- gather context only from the chosen scope
- ignore obvious local noise such as `.git`, `node_modules`, `dist`, `.local`, `__pycache__`, `venv`, and `.venv` unless the user explicitly chooses them
- use `rg` for targeted search where possible
- read source files directly by path instead of relying on cached tool results
- inspect only the chosen local scope
- bias toward concrete, current risks
- keep findings ranked and sparse
- avoid generic style advice unless it creates a real maintenance or runtime problem
- say when confidence is limited

Use depth and cost choices to control how much breadth and detail you use:

- `quick` + `cheap`: triage only, likely top issues
- `balanced` + `balanced`: the default path
- `deep` + `thorough`: broader and more careful, but still avoid noise

## Execution Style

Keep the visible run clean and deliberate:

- Give short progress updates between phases: `Scanning workspace`, `Reviewing [area]`, `Drafting report`
- Batch related file reads into parallel tool calls instead of reading files one at a time
- Do not narrate each tool call or use filler like `now let me…` or `I'll check…`
- Do not re-read `.claude/` template files during the audit run — they are already in context from setup
- Do not print raw intermediate analysis before the final report — go from reading source files directly to the structured output
- When the audit is complete, deliver the report and stop — do not add commentary after the checklist

## Output Rules

Use the report template in `.claude/templates/report-format.md`.

If the output mode includes a checklist, use `.claude/templates/checklist-format.md`.
Keep the output contract exactly aligned with those templates and with `docs/OUTPUT-SPEC.md`.

## v1 Discipline

- Do not drift into fix planning unless the user explicitly asks after the audit is complete.
- Do not add extra modes during the run.
- Do not turn the report into an architecture essay.
- Keep the output sharp enough to hand off without cleanup.
