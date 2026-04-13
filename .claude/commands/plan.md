# Plan

Draft an implementation plan. No code is written during this command — output only.

## Process

1. Understand the goal: restate the requirement in one sentence to confirm understanding.
2. Identify affected layers:
   - Frontend: which components, routes, hooks, or stores need to change?
   - Backend: which controllers, services, DTOs, or entities need to change?
   - Database: any schema changes (new tables, columns, indexes)?
3. List the steps in dependency order (what must exist before what).
4. Call out risks or unknowns explicitly.
5. Estimate relative complexity: S / M / L.

## Output format

```
## Goal
<one-sentence restatement>

## Affected areas
- Frontend: ...
- Backend: ...
- DB: ...

## Steps
1. ...
2. ...
3. ...

## Risks / unknowns
- ...

## Complexity: S | M | L
```

Do NOT write any implementation code. If the user says "go ahead", switch to implementation mode.
