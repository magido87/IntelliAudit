# Output Spec

Every IntelliAudit run should produce the same core shape, even when the selected output mode is lighter.

## Executive Summary

The summary should use three fixed bullets:

- Scope reviewed
- Top risk
- Next step

Example:

```md
# Executive Summary

- Scope reviewed: `src/payments` and `src/integrations`
- Top risk: checkout retries can report success after an upstream failure
- Next step: fix the retry error path first, then re-test checkout failure handling
```

Keep it short. Do not bury the result in generic advice.

## Ranked Findings

Each finding should use this structure:

```md
### [severity] Title
- Area: path, file, folder, or subsystem
- Why it matters now: short explanation
- Failure mode: concrete risk or likely break
- Confidence: high, medium, or low
```

Severity levels for v1:

- Critical
- High
- Medium
- Low

If there are no meaningful findings, say that plainly instead of inventing filler.

Findings should be concrete enough that a follow-up agent can start from them without asking what file to open first.

## Checklist

The checklist should be simple and actionable:

```md
- [ ] Fix the issue
- [ ] Verify the related path
- [ ] Re-test the affected flow
```

Checklist items should be concrete enough to hand off without extra rewriting.

If there is nothing worth doing next, say `No follow-up items.` instead of adding fake checklist tasks.

## Output Modes

### Summary Only

- Executive Summary only

### Ranked Findings

- Executive Summary
- Ranked Findings

### Ranked Findings and Checklist

- Executive Summary
- Ranked Findings
- Checklist

If a section is not part of the chosen output mode, omit it completely.
