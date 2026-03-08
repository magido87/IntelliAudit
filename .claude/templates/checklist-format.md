# Checklist Format Template

Write checklist items as simple GitHub-style checkboxes.

## Rules

- Each item should start with an action verb.
- Keep each line specific enough to hand to another agent or a human.
- Do not repeat the entire finding inside the checklist item.
- Do not add sub-bullets in v1.

## Example

```md
- [ ] Fix the null-handling path in `src/auth/session.ts`
- [ ] Verify login retry behavior after the session fix
- [ ] Re-test the password reset flow
```

