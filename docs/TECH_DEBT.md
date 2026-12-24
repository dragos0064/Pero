# Tech debt

Open shortcuts and placeholders. Each item comes from the `tech-debt.md` of a task or from a finding its code review accepted as debt; placeholders carry the same ID in a `TODO(<id>)` comment.

| ID | Location | Description | Removed by | Status |
| --- | --- | --- | --- | --- |
| TD-app-foundation-1 | `api/package.json` | ESLint 9 is no longer supported; ESLint 10 needs Node.js 22.13 or later (22.12 is installed). Development tool only. | updating Node.js, then ESLint and `@eslint/js` to 10 | open |
| TD-app-foundation-F1 | `api/src/config.js` | `PORT=0`, or only spaces, is accepted and starts the API on a random port. | the next change of the file: accept only 1 to 65535 | open |
