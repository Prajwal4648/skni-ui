# Self-Review

Review the current uncommitted diff before committing. No code changes — analysis only.

## Process

1. Run `git diff` (and `git diff --cached` for staged changes) to see what changed.
2. For each changed file, evaluate:

### Correctness
- Does the logic do what it claims?
- Are there off-by-one errors, null/undefined risks, or uncaught exceptions?
- Are API boundaries (DTOs, props) correct?

### Security
- No secrets, tokens, or credentials in code
- No SQL injection, XSS, or OWASP Top 10 issues introduced
- Input validated at system boundaries

### Code quality
- No `any` in TypeScript
- No entity-to-response leakage in Spring controllers
- No dead code left behind
- Tests updated or added where behaviour changed

### Scope
- Does the diff stay within what was asked?
- No accidental reformatting of unrelated files

## Output format

List findings under: **Must Fix**, **Should Fix**, **Nit**. If nothing to report in a category, omit it.
If the diff is clean, say so clearly.
