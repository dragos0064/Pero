---
task: web-foundation
artifact: plan
version: 1               # +1 for every revision
scope_version: 1
answers_critique_round: 0   # the critique round this version answers; 0 for the first version
---

# Plan: Vue app foundation

## Summary

Generate `web/` with create-vue, then trim it to what the project needs. Add one layout with responsive navigation, seven routes of which six share a placeholder page, a not-found page, an API client and a home page that shows whether the API answers. The Vite dev server forwards `/api` to the API.

## Context

- `work/web-foundation/scope.md`: R1–R8; three runtime dependencies accepted.
- `docs/standards/vue.md`: `VUE-1` to `VUE-4`, `VUE-7` to `VUE-9`; `docs/standards/testing.md`: `TEST-1`, `TEST-3`, `TEST-6`; `JS-10` for lint.
- `api/src/app.js`: `GET /api/health` answers `{ "status": "ok" }`; errors have the shape `{ "error": "…" }`; the API listens on 3000 by default.
- `.gitignore` (root) ignores `node_modules/`, `dist/` and `.env*`.
- create-vue 3.20261210.1 with the flags of step 1 was run once in a temporary directory to see its files. Its `lint` script changes files (`--fix`) and it adds a second linter, Oxlint; `AGENTS.md` asks for ESLint that reports. Both are changed in step 1.

## Files

| # | File | Action | Purpose |
| --- | --- | --- | --- |
| 1 | `web/package.json`, `web/package-lock.json` | generate, modify | name, scripts, dependencies |
| 2 | `web/vite.config.js` | generate, modify | proxy for `/api` |
| 3 | `web/eslint.config.js` | generate, modify | no Oxlint, rules of `JS-10` |
| 4 | `web/index.html` | generate, modify | `lang="ro"`, title "Pero" |
| 5 | `web/vitest.config.js`, `web/jsconfig.json`, `web/.gitignore`, `web/.gitattributes`, `web/.editorconfig`, `web/public/favicon.ico` | generate | unchanged |
| 6 | `web/src/main.js` | generate, modify | imports the global styles |
| 7 | `web/src/assets/main.css` | create | color variables, base styles |
| 8 | `web/src/App.vue` | rewrite | layout: header and `<main>` with `<RouterView />` |
| 9 | `web/src/components/AppHeader.vue` | create | brand, main navigation, secondary links |
| 10 | `web/src/components/ServerStatus.vue` | create | loading, connected and error state of the API |
| 11 | `web/src/router/index.js` | rewrite | `routes` and the router |
| 12 | `web/src/views/HomeView.vue` | create | title, one sentence about Pero, `ServerStatus` |
| 13 | `web/src/views/PlaceholderView.vue` | create | `title` prop and "În curând" |
| 14 | `web/src/views/NotFoundView.vue` | create | "Pagina nu există", link home |
| 15 | `web/src/api/client.js` | create | `apiRequest()` |
| 16 | `web/src/api/__tests__/client.spec.js`, `web/src/__tests__/App.spec.js`, `web/src/components/__tests__/ServerStatus.spec.js` | create / rewrite | tests |

Generated files that are deleted: `web/README.md`, `web/.vscode/`, `web/.oxlintrc.json`, `web/src/stores/counter.js`.

## Steps

### Step 1. Generate and trim the project

Precondition: `node -v` prints 22.22.2 or later (jsdom 31 needs it); otherwise stop and ask the user to update Node.js.

From the repository root: `npm create vue@latest -- web --router --pinia --vitest --eslint --bare` (in PowerShell, quote the dashes: `'--'`). Then:

- delete the files listed above and the packages `oxlint`, `eslint-plugin-oxlint`, `npm-run-all2`;
- `package.json`: name `pero-web`, scripts `dev`, `build`, `preview`, `test:unit` as generated, `"lint": "eslint ."` instead of the three generated lint scripts;
- `eslint.config.js`: remove the two Oxlint lines, add `{ rules: { eqeqeq: "error", "prefer-const": "error", "no-var": "error" } }`;
- `npm install`, so that the lock file matches.

Code follows the style of `api/`: double quotes, semicolons, two spaces.

### Step 2. API client and proxy

`vite.config.js`: `server: { proxy: { "/api": "http://localhost:3000" } }`. The browser sees one origin, so no CORS is needed (`SEC-8`).

`src/api/client.js` (R7, `VUE-4`); the ID token is added by `authentication`:

```javascript
export async function apiRequest(path, options) {
  const response = await fetch(`/api${path}`, options);
  if (!response.ok) {
    // The Vite proxy answers without JSON when the API is stopped.
    const body = await response.json().catch(() => null);
    const error = new Error(body?.error ?? "Eroare de server");
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}
```

A successful answer that is not JSON must fail, not return `null`: without the proxy, a server may answer `/api/health` with `index.html` and status 200.

### Step 3. Routes and views

`src/router/index.js` exports `routes` (the tests build their own router from it) and, as default, the router with `createWebHistory(import.meta.env.BASE_URL)`.

| Path | Name | View | Title |
| --- | --- | --- | --- |
| `/` | `home` | `HomeView` | Pero |
| `/lines` | `lines` | `PlaceholderView` | Linii |
| `/fares` | `fares` | `PlaceholderView` | Tarife |
| `/cards` | `cards` | `PlaceholderView` | Cardurile mele |
| `/validator` | `validator` | `PlaceholderView` | Validator |
| `/admin` | `admin` | `PlaceholderView` | Administrare |
| `/login` | `login` | `PlaceholderView` | Contul meu |
| `/:pathMatch(.*)*` | `not-found` | `NotFoundView` | Pagina nu există |

The placeholder gets its title through route props: `props: { title: "Linii" }`. Every placeholder route has a `TODO(TD-web-foundation-<n>)` comment with the number from "Placeholders and tech debt". Every view has exactly one `<h1>`.

`ServerStatus.vue`: a ref `state` with `"loading"`, `"connected"` or `"error"`; in `onMounted`, `await apiRequest("/health")` inside `try`/`catch` sets it. Texts: "Se verifică legătura cu serverul…", "Conectat la server", "Serverul nu răspunde". The element has `role="status"`, so screen readers announce the change. The component calls the client directly, not a store, because no other view needs this state (`VUE-3`).

### Step 4. Layout and styles

`AppHeader.vue` holds two `<nav>` elements with different `aria-label`s: "Navigare principală" (Acasă, Linii, Tarife, Cardurile mele) and "Navigare secundară" (Validator, Administrare, Cont). The links are arrays in the script, rendered with `v-for` and `<RouterLink>`. Vue Router sets `aria-current="page"` on the link of the open page; the active style uses it.

The main navigation is one element, moved only by CSS (mobile first, `VUE-8`):

```css
.main-nav {
  position: fixed;
  inset: auto 0 0 0;
  display: flex;
}
.main-nav a {
  flex: 1;
  min-height: 48px;
}
@media (min-width: 768px) {
  .main-nav {
    position: static;
  }
}
```

- The header must not get `transform`, `filter` or `backdrop-filter`: they would make `position: fixed` relative to the header instead of the screen.
- On phones `<main>` has bottom padding of the height of the bar, so that the bar does not cover the end of the page.
- `main.css`: variables for primary, text, background, border, success and error colors, `box-sizing: border-box`, system font. Text and background colors have a contrast of at least 4.5:1.
- `index.html`: `lang="ro"`, `<title>Pero</title>`.

### Step 5. Checks

Run build, tests and lint, then the manual checks below.

## Interfaces and data

- `apiRequest(path, options)`: `path` without `/api`, `options` as for `fetch`. Returns the parsed JSON, or `null` for 204. Throws an `Error` with `message` and `status`; without a connection, the error of `fetch`, without `status`.
- Data model and configuration: no change; no `web/.env.local` yet.
- Dependencies, versions as generated: `vue`, `vue-router`, `pinia`; dev: `vite`, `@vitejs/plugin-vue`, `vite-plugin-vue-devtools`, `vitest`, `@vue/test-utils`, `jsdom`, `eslint`, `@eslint/js`, `eslint-plugin-vue`, `@vitest/eslint-plugin`, `globals`, `vue-eslint-parser`.

## Tests

`fetch` is replaced with `vi.stubGlobal`; no test calls the API (`TEST-5`).

| ID | File | Checks | Requirement | New / existing |
| --- | --- | --- | --- | --- |
| T1 | `client.spec.js` | `apiRequest("/health")` calls `/api/health` and returns the parsed JSON | R7 | new |
| T2 | `client.spec.js` | 404 with `{ "error": "x" }` throws an `Error` with message "x" and status 404 | R7 | new |
| T3 | `client.spec.js` | 500 with an empty body throws an `Error` with status 500 | R7, R8 | new |
| T4 | `App.spec.js` | from `/`, a click on "Linii" shows the `<h1>` "Linii" and "În curând"; the link has `aria-current="page"`; the header still shows "Pero" | R2, R3, R4 | new |
| T5 | `App.spec.js` | `/nope` shows "Pagina nu există" and a link to `/` | R5 | new |
| T6 | `ServerStatus.spec.js` | shows the loading text, then "Conectat la server" | R8 | new |
| T7 | `ServerStatus.spec.js` | shows "Serverul nu răspunde" when the request fails | R8 | new |

Commands: `npm --prefix web ci`, `npm --prefix web run build`, `npm --prefix web run test:unit -- --run` (7 passed), `npm --prefix web run lint` (no problems); `npm --prefix api test` still passes (6).

Checks without a test, in a browser, with `npm --prefix api start` and `npm --prefix web run dev` in two terminals:

| Check | Action | Expected |
| --- | --- | --- |
| R3 | click every link | seven pages, no full reload, one active link |
| R6 phone | width 360 px | main navigation at the bottom, header on one row, targets of at least 44 px, no horizontal scroll |
| R6 desktop | width 1024 px | all links in the header |
| R8 connected | open `/` | "Conectat la server" |
| R8 stopped | stop the API, reload `/` | "Serverul nu răspunde" |

## Placeholders and tech debt

| Placeholder | Why | Removed by |
| --- | --- | --- |
| TD-web-foundation-1: `/lines`, `/fares` | no data endpoints yet | read-lines-fares |
| TD-web-foundation-2: `/cards` | no cards yet | card-ui |
| TD-web-foundation-3: `/validator` | no validation API yet | validator-ui |
| TD-web-foundation-4: `/admin` | no write API yet | admin-crud-ui |
| TD-web-foundation-5: `/login` | no sign-in yet | authentication |

## Size

- Production code: about 240 changed lines in 11 files (rows 2 and 6 to 15 of the table), plus a few edited lines in the generated `package.json`, `eslint.config.js` and `index.html`; the other generated files do not count. New runtime dependencies: `vue`, `vue-router`, `pinia`.
- Increment budget: fits (at most about 300 lines and 10 files); one file over, because three of them are views of a few lines. The dependencies are the exception accepted in the scope.

## Risks

- Node.js is not updated yet: step 1 checks it first.
- create-vue may generate other files when it is run: compare them with this list, and record differences in `dev-log.md`.
- The header may be too narrow at 360 px for the brand and three links: smaller text and gaps there; the R6 check covers it.
- `createWebHistory` needs a server that answers every path with `index.html`: Vite does it in development; `deployment` must configure it.

## Changes since the previous version

None (version 1).
