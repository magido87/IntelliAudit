# IntelliAudit

## What It Is

IntelliAudit is a Claude Code-native audit pack for people who want a useful code audit without noise, a separate API key, or a pile of flags.

You run `/audit` inside Claude Code, answer five short questions, confirm the plan, and get a short summary, ranked findings, and a clean checklist for follow-up work.

It is built for one job: getting a useful, prioritized audit out of Claude Code without bullshit.

V1 ships as a project-local command pack. It is not a standalone CLI, not an npm package, and not a fake one-click install.
It also assumes the target workspace does not already have a different `/audit` command, because v1 does not merge command packs for you.

## Why It Exists

Most AI code audits fail in one of two ways:

- they are too vague to trust
- they are too noisy to use

IntelliAudit is built to avoid both. It keeps setup small, forces a clear scope decision, and produces output that is short enough to act on and structured enough to hand off.

## Who It Is For

IntelliAudit is for builders who can work in code but do not want to spend half an hour configuring an audit tool before they learn anything useful.

It is a good fit if you:

- use Claude Code already
- want read-only audits by default
- need a safe option for repos, worktrees, copied folders, and synced workspaces
- care about ranked findings instead of generic advice

It is not built for enterprise compliance workflows, hosted dashboards, or auto-fix orchestration.

If you want a general agent framework, this is the wrong project.

## How It Works

1. Run `/audit` in Claude Code.
2. Answer five short setup questions about scope, focus, depth, cost, and output.
3. Review the execution summary.
4. Confirm the run.
5. Get a standardized audit report with an optional checklist.

The command stays read-only by default. It audits the current workspace unless you choose a narrower local scope.

This is the confirmation block the command shows before it runs:

```md
## Audit Plan
- Scope: Current workspace
- Focus: Bugs and regressions
- Depth: Balanced
- Cost: Balanced
- Output: Ranked findings and checklist

Reply with `run audit` to continue or tell me what to change.
```

The setup questions are:

1. `What should I audit?`
2. `What should I focus on?`
3. `How deep should I go?`
4. `How careful should I be about cost?`
5. `What should the result include?`

If you just want the normal path, the intended default is:

- Scope: Current workspace
- Focus: Bugs and regressions
- Depth: Balanced
- Cost: Balanced
- Output: Ranked findings and checklist

## Preview

IntelliAudit runs inside Claude Code with a short setup flow and a structured report.

### Running /audit

![Running audit](docs/images/audit-start.png)

### Audit plan

![Audit plan](docs/images/audit-plan.png)

### Ranked findings

![Ranked findings](docs/images/audit-findings.png)

## Install

IntelliAudit is installed into an existing project you want to audit.

What gets copied:

- `.claude/commands/audit.md`
- `.claude/templates/setup.md`
- `.claude/templates/report-format.md`
- `.claude/templates/checklist-format.md`

What stays in this repo:

- `README.md`
- `docs/`
- `examples/`
- `src/`

Manual install:

```sh
mkdir -p /path/to/project/.claude
cp -R .claude/commands .claude/templates /path/to/project/.claude/
```

Or use the helper script from this repo:

```sh
./scripts/install-command.sh /path/to/existing-project
```

If the target project already has its own `.claude/commands/audit.md`, the installer will stop and ask you to resolve that conflict manually.
If the target project is a git repo, the new `.claude/` files will show up as project changes.
Re-run the script with `--overwrite` when you want to update an existing IntelliAudit install deliberately.
Run it with `--remove` if you want to remove the command pack from that project.

For the full install notes, see [docs/INSTALL.md](docs/INSTALL.md).

## Verify The Repo

If you want to verify the support layer in this repository itself:

```sh
npm install
npm run verify
```

That checks the small TypeScript layer with typechecking and focused tests.
It also runs a small installer smoke check against a temporary target directory.

## Use It In Another Project

1. Install the command pack into the target project's `.claude/` directory.
2. Open that target project in Claude Code.
3. Type `/` to confirm project commands are available, then run `/audit`.
4. Answer the setup questions in plain English.
5. Confirm the proposed plan and let the audit run.

The command does not assume Git. If Git is available, changed files can be offered as a scope option. If not, the default is still safe: audit the current workspace or a narrower local path.

The setup pass should ignore obvious local noise such as `.git`, `node_modules`, `dist`, and `.local` unless you explicitly choose them.

## Audit Modes

### Scope

- Current workspace
- Git changed files, if Git is available
- Specific folders
- Specific files
- Runtime-critical areas only

### Focus

- Bugs and regressions
- Things breaking now
- General code quality
- Runtime-critical failures

### Depth

- Quick
- Balanced
- Deep

### Cost

- Cheap
- Balanced
- Thorough

### Output

- Summary only
- Ranked findings
- Ranked findings and checklist

## Output Format

Every audit uses the same top-level structure:

1. Executive Summary
2. Ranked Findings
3. Checklist

The lighter output modes simply omit the later sections:

- `Summary only`:
  Executive Summary only
- `Ranked findings`:
  Executive Summary and Ranked Findings
- `Ranked findings and checklist`:
  all three sections

The executive summary uses fixed bullets instead of an open paragraph:

- Scope reviewed
- Top risk
- Next step

Each finding includes:

- severity
- title
- file or area
- why it matters now
- concrete failure mode
- confidence

The checklist is written as simple GitHub-style checkboxes so it can be handed to a follow-up agent or a human without cleanup.

## Examples

These examples are the ones worth showing publicly:

- External workspace transcript: [examples/localai-audit-transcript.md](examples/localai-audit-transcript.md)
- External workspace report: [examples/localai-audit-report.md](examples/localai-audit-report.md)
- Self-audit report: [examples/self-audit-report.md](examples/self-audit-report.md)

Together they show:

- the exact setup wording a user sees
- the standardized report shape
- the kind of follow-up checklist the report produces

The command flow itself lives in [`.claude/commands/audit.md`](.claude/commands/audit.md).

## Cost Philosophy

Setup can spend some Claude tokens. That is fine. The point of setup is to avoid wasting far more tokens on a badly scoped audit.

IntelliAudit keeps the questions short, forces a clear confirmation step, and treats cost as a plain-English user choice instead of hiding it behind technical jargon.

Cheap mode is for fast triage. Balanced mode is the default. Thorough mode is for cases where the user explicitly wants more coverage and accepts a larger run.

## Non-Goals

- Auto-fixing
- PR automation
- Branch management
- Multi-agent orchestration
- Browser UI
- Hosted service
- Enterprise policy systems

## Safety

- Read-only by default
- No separate model API key
- No remote access assumptions
- No SSH, rsync, deploy, or environment mutation behavior
- No Git dependency for the main flow

If Git is present, Git-based scope can be offered. It is never assumed.

## License

MIT. See [LICENSE](LICENSE).

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md) for the planned next steps.
