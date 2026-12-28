---
task: web-foundation
artifact: dev-log
plan_version: 1
round: 1                 # +1 for each fix round after a review or a test report
status: done             # in-progress | done
---

# Development log: web-foundation

One entry per increment, in commit order. Each test was written with the code it checks.

## Increment 1: plan step "1. Generate and trim the project"

- Commit: `e0dbefb` chore(web): generate the Vue project
- Changes:
  - `web/`: output of create-vue 3 with Router, Pinia, Vitest and ESLint
  - `web/package.json`: name, `lint` only reports, no Oxlint, Node.js 22.22.2 or later (jsdom needs it)
  - `web/eslint.config.js`: no Oxlint, rules of `JS-10`, style of the project
- Decisions: `npm audit` reports 5 moderate problems, all below `@vue/test-utils` (glob patterns that could block the process). Our tests pass no patterns from outside, and `npm audit --omit=dev` finds nothing, so the version was not forced back: TD-web-foundation-6.
- Tests: the generated one, replaced in increment 4
- Review focus: scripts and dependencies in `package.json`
- Deviation from the plan: none

## Increment 2: plan step "2. API client and proxy"

- Commit: `52b5fc3` feat(web): add the API client and the development proxy
- Changes:
  - `web/src/api/client.js`: `apiRequest(path, options)`
  - `web/vite.config.js`: `/api` goes to port 3000
  - `web/src/api/__tests__/client.spec.js`: T1, T2, T3
- Decisions: the error message comes from the API, with a general one when the body is not JSON. A success that is not JSON throws, so a wrong server is not taken for the API.
- Tests: T1: prefix and JSON; T2: message and status; T3: 502 without JSON (critique S2)
- Review focus: the error branch
- Deviation from the plan: none

## Increment 3: plan step "3. Routes and views"

- Commit: `4772db3` feat(web): add the routes and their views
- Changes:
  - `web/src/router/index.js`: seven routes and the not-found route
  - `web/src/views/`: `HomeView`, `PlaceholderView`, `NotFoundView`
  - `web/src/components/ServerStatus.vue` and its tests: T6, T7
- Decisions: a small function `placeholder()` builds the six similar routes. `state` is one value with three names instead of two booleans, so impossible combinations (loading and error) cannot exist. `routes` is exported, so the tests use it with a router in memory.
- Tests: T6: loading, then connected; T7: error
- Review focus: every placeholder has its `TODO`
- Deviation from the plan: the title of the home page is "Bilete digitale pentru București" instead of "Pero", which the header already shows on every page.

## Increment 4: plan step "4. Layout and styles"

- Commit: `6c460c1` feat(web): add the layout with responsive navigation
- Changes:
  - `web/src/App.vue`: header and `<main>`
  - `web/src/components/AppHeader.vue`: brand and the two navigations
  - `web/src/assets/main.css`: color variables and base styles
  - `web/src/main.js`, `web/index.html`: styles, language, title
  - `web/src/__tests__/App.spec.js`: T4, T5
- Decisions: the main navigation is one element that CSS moves (`position: fixed` on phones, `static` from 768 px), so no link is written twice and no JavaScript follows the window size. All links are at least 44 px high (critique S1); the bar leaves room for the iPhone home indicator (S3).
- Tests: T4: a click opens the page and marks the link; T5: unknown address. Both replace `fetch` (S4).
- Review focus: CSS of `AppHeader.vue`
- Deviation from the plan: none

## Increment 5: found in the browser check of plan step "5. Checks"

- Commit: `8b8372d` chore(web): remove the Vue DevTools plugin
- Changes: `web/vite.config.js`, `web/package.json`, `web/package-lock.json`
- Decisions: the button that the plugin adds in development covered the links "Linii" and "Tarife" on phones. The browser extension offers the same tools.
- Tests: none; seen at 360 px before and after
- Review focus: none
- Deviation from the plan: the plan kept the plugin; one development dependency less, no effect on users

## Commands

| Command | Result |
| --- | --- |
| build: `npm --prefix web run build` | succeeds |
| test: `npm --prefix web run test:unit -- --run` | 7 passed, 0 failed |
| test: `npm --prefix api test` | 6 passed, 0 failed |
| lint: `npm --prefix web run lint` | no problems |

## Notes for testing

- Start `npm --prefix api start` and `npm --prefix web run dev` in two terminals, then open http://localhost:5173.
- Checked in the browser: seven pages without a full reload, one active link; no horizontal scroll at 360 and 768 px; bar at the bottom at 360 px, links in the header from 768 px; "Conectat la server", and "Serverul nu răspunde" with the API stopped; `/nope`.
- Not checked: a real phone, screen readers.
- Size: 294 lines in 11 files, against about 240 in the plan; `AppHeader.vue` has 98, mostly CSS. At the limit of the budget, about 300.
