# Audit Setup Template

Ask the setup questions one at a time. Keep the tone plain and direct. The user can answer naturally.

Default path for v1:

- Scope: current workspace
- Focus: bugs and regressions
- Depth: balanced
- Cost: balanced
- Output: ranked findings and checklist

## Exact Question Text

1. `What should I audit?`
   `Say current workspace for the normal path. Or say changed files, specific folders, specific files, or runtime-critical areas only if you want a narrower scope.`

2. `What should I focus on?`
   `Say bugs and regressions, things breaking now, general code quality, or runtime-critical failures.`

3. `How deep should I go?`
   `Quick is a fast pass. Balanced is the normal path. Deep is broader and slower.`

4. `How careful should I be about cost?`
   `Cheap keeps it light. Balanced is the normal path. Thorough spends more.`

5. `What should the result include?`
   `Summary only is shortest. Ranked findings is usually enough. Ranked findings and checklist is the fullest handoff.`

## Clarification Rules

- If the user asks for Git changed files and Git is not available, say that clearly and ask for another local scope.
- If the user chooses runtime-critical areas only, turn that into a concrete set of files, folders, or subsystems before continuing.
- If the user gives a broad natural-language answer, map it to the closest supported mode instead of inventing a new one.
- If the user answers all five questions in one message, accept that and move straight to confirmation.
- Ask follow-up questions only when the selected scope is still ambiguous.
- Do not turn the setup into a quiz.
- If the user is clearly saying `just do the normal thing`, use the default path above.

## Confirmation Block

Before the audit runs, show:

```md
## Audit Plan
- Scope: ...
- Focus: ...
- Depth: ...
- Cost: ...
- Output: ...

Reply with `run audit` to continue or tell me what to change.
```
