# Install

IntelliAudit ships as a project-local Claude Code command pack.

That means v1 is not:

- an npm package
- a global Claude Code add-on
- a hosted service
- a one-click installer

The install target is an existing project you want to audit.

Before you install, check whether that project already defines `.claude/commands/audit.md`.
If it does, v1 will not merge or rename commands for you.

## What Gets Installed

Copy these files into the target project's `.claude/` directory:

- `.claude/commands/audit.md`
- `.claude/templates/setup.md`
- `.claude/templates/report-format.md`
- `.claude/templates/checklist-format.md`

Those files are the product in v1.

## What Stays In This Repo

These files stay here and do not need to be copied into every project:

- `README.md`
- `docs/`
- `examples/`
- `src/`

They exist to document and maintain the command pack, not to power the command at runtime.

## Manual Install

From this repository root:

```sh
mkdir -p /path/to/project/.claude
cp -R .claude/commands .claude/templates /path/to/project/.claude/
```

Then open `/path/to/project` in Claude Code and run `/audit`.

## Helper Script

This repository includes a small copy script:

```sh
./scripts/install-command.sh /path/to/existing-project
```

It copies only the command pack files into the target project's `.claude/` directory.
The target project path must already exist.
If the target project already has a different `audit.md`, the script will stop instead of overwriting it.

## Update An Existing Install

If you already installed IntelliAudit into a project and want to refresh it from a newer checkout of this repo, run:

```sh
./scripts/install-command.sh --overwrite /path/to/existing-project
```

That deliberately replaces the installed IntelliAudit command-pack files with the current versions from this repository.

Use `--overwrite` only when you mean to update the installed pack.
If the target project has its own custom `/audit` command, keep resolving that manually.

## Remove It

To remove the IntelliAudit command pack from a project:

```sh
./scripts/install-command.sh --remove /path/to/existing-project
```

That removes these files if they exist:

- `.claude/commands/audit.md`
- `.claude/templates/setup.md`
- `.claude/templates/report-format.md`
- `.claude/templates/checklist-format.md`

Empty `.claude/commands`, `.claude/templates`, and `.claude/` directories are cleaned up if nothing else is inside them.

## Git Behavior

If the target project is a git repo, the installed `.claude/` files will show up as project changes.

That is expected in v1.

- Commit them if you want the command pack shared with the project
- Add `.claude/` to the project's `.gitignore` if you want a repo-level local-only install
- Add `.claude/` to `.git/info/exclude` if you want a personal local-only install without editing the project's tracked `.gitignore`

## Why This Is Project-Local

Claude Code project commands live inside the workspace being used. That makes project-local distribution the smallest honest v1 model.

If you want IntelliAudit available in another project, install the command pack into that project too.
