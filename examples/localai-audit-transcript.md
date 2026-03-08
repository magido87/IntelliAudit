# External Workspace Transcript

This example came from installing IntelliAudit into a second local project called `localai` and using it there as a normal project-local command.

```md
/audit

What should I audit?
Current workspace.

What should I focus on?
Things breaking now.

How deep should I go?
Balanced.

How careful should I be about cost?
Balanced.

What should the result include?
Ranked findings and checklist.

## Audit Plan
- Scope: Current workspace
- Focus: Things breaking now
- Depth: Balanced
- Cost: Balanced
- Output: Ranked findings and checklist

Reply with `run audit` to continue or tell me what to change.

run audit
```

What surfaced during the real install-and-use pass:

- a workspace with an existing `/audit` command would collide
- a git repo shows `.claude/` as project changes immediately after install
- `current workspace` is the right default phrasing; `current folder` also needs to map there cleanly
