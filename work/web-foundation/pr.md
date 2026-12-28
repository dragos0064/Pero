---
task: web-foundation
artifact: pr
branch: web-foundation
base: main
updated_commit: none     # HEAD after updating the branch from the base branch, if it was updated
pr: not created          # the pull request's address, once created
---

# feat(web): add the Vue app foundation

## Summary

The repository gets a Vue 3 single-page app in `web/`. It has a responsive layout in Romanian, seven pages, a not-found page and an API client; the home page shows whether the API answers. Six pages are placeholders for the next tasks.

## Changes

- create-vue project with Vue Router, Pinia, Vitest and ESLint, without Oxlint and the Vue DevTools plugin (`web/package.json`, `web/eslint.config.js`)
- API client that prefixes `/api` and turns error answers into an `Error` with `status` (`web/src/api/client.js`); the Vite dev server forwards `/api` to port 3000
- Routes `/`, `/lines`, `/fares`, `/cards`, `/validator`, `/admin`, `/login` and "Pagina nu există" (`web/src/router/index.js`, `web/src/views/`)
- Navigation at the bottom of the screen on phones and in the header from 768 px, with CSS only (`web/src/components/AppHeader.vue`)
- Loading, connected and error state of the server on the home page (`web/src/components/ServerStatus.vue`)
- 7 tests

## How to test

Node.js 22.22.2 or later is needed.

```bash
npm --prefix api ci
npm --prefix web ci
npm --prefix web run build
npm --prefix web run test:unit -- --run
npm --prefix web run lint
```

Then `npm --prefix api start` and, in a second terminal, `npm --prefix web run dev`. Open http://localhost:5173:

- the home page shows "Conectat la server"; after the API is stopped and the page reloaded, "Serverul nu răspunde"
- every link opens its page without a full reload and is marked as active
- at 360 px the main navigation is at the bottom, without horizontal scroll; at 1024 px all links are in the header
- `/nope` shows "Pagina nu există" with a link home

## Quality gates

The gates were run in the same agent session that wrote the plan and the code.

| Gate | Task file | Result |
| --- | --- | --- |
| Plan critique | `critique.md`, round 1 | approved |
| Code review | `review.md`, round 1 | approved |
| Tests | `test-report.md`, round 1 | pass |

## Tech debt

- TD-web-foundation-1 to 5: `/lines` and `/fares`, `/cards`, `/validator`, `/admin`, `/login` show "În curând"
- TD-web-foundation-6: 5 moderate `npm audit` problems below `@vue/test-utils`, development only
- F1 of the review: `web/vitest.config.js` keeps the generated code style
- F2 of the review: no `scrollBehavior` in the router; needed with the first long page

## Follow-ups

- eslint-10: update ESLint in `api/` to version 10 (removes TD-app-foundation-1)

🤖 Generated with [Claude Code](https://claude.com/claude-code)
