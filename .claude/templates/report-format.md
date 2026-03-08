# Report Format Template

Use this exact section order when the output mode includes them:

1. `# Executive Summary`
2. `# Ranked Findings`
3. `# Checklist`

## Finding Format

```md
### [Severity] Short title
- Area: path or subsystem
- Why it matters now: one sentence
- Failure mode: one sentence
- Confidence: high | medium | low
```

## Executive Summary Format

```md
# Executive Summary

- Scope reviewed: short scope description
- Top risk: most important issue found
- Next step: the first follow-up move
```

## Rules

- `summary only`:
  include only `# Executive Summary`
- `ranked findings`:
  include `# Executive Summary` and `# Ranked Findings`
- `ranked findings and checklist`:
  include all three sections
- Rank findings from highest severity to lowest severity.
- Prefer short, specific titles over generic labels.
- Do not write filler findings just to reach a count.
- If evidence is weak, lower the confidence instead of overselling.
- Keep the summary factual. Do not write a motivational intro.
- If there are no findings, say that plainly instead of producing placeholder checklist items.
