---
task: web-foundation
artifact: tech-debt
---

# Tech debt: web-foundation

| ID | Location | Description | Kind | Removed by | Status |
| --- | --- | --- | --- | --- | --- |
| TD-web-foundation-1 | `web/src/router/index.js` | `/lines` and `/fares` show "În curând" | placeholder | read-lines-fares | open |
| TD-web-foundation-2 | `web/src/router/index.js` | `/cards` shows "În curând" | placeholder | card-ui | open |
| TD-web-foundation-3 | `web/src/router/index.js` | `/validator` shows "În curând" | placeholder | validator-ui | open |
| TD-web-foundation-4 | `web/src/router/index.js` | `/admin` shows "În curând" | placeholder | admin-crud-ui | open |
| TD-web-foundation-5 | `web/src/router/index.js` | `/login` shows "În curând" | placeholder | authentication | open |
| TD-web-foundation-6 | `web/package.json` | 5 moderate `npm audit` problems below `@vue/test-utils`; development only, nothing reaches users. JSON has no comments, so there is no `TODO`. | limitation | an update of `@vue/test-utils` that fixes them | open |
