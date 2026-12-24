---
task: app-foundation
artifact: tech-debt
---

# Tech debt: app-foundation

| ID | Location | Description | Kind | Removed by | Status |
| --- | --- | --- | --- | --- | --- |
| TD-app-foundation-1 | `api/package.json` | ESLint 9 is no longer supported by its authors; ESLint 10 needs Node 22.13 or later and 22.12 is installed. Development tool only, `npm audit` reports nothing. JSON has no comments, so there is no `TODO` in the code. | limitation | updating Node to 22.13 or later, then ESLint and `@eslint/js` to 10 | open |
