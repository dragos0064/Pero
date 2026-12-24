---
task: web-foundation
artifact: critique
round: 1
plan_version: 1
verdict: approved   # approved | changes-requested
---

# Plan critique: web-foundation, round 1

Written in the same agent session as the plan, at the user's choice, so this review is less independent than the workflow intends.

## Checklist

| Check | Result | Notes |
| --- | --- | --- |
| Every requirement in `scope.md` is covered | pass | R1 by the commands, R2–R5, R7 and R8 by T1–T7, R3, R6 and R8 by browser checks |
| One logical increment; existing behavior keeps working | pass | `api/` does not change; its tests run again |
| Within the increment budget (files, lines, dependencies) | pass | own estimate: 230–260 lines, 11 files; one over "about 10", accepted because three are views of a few lines |
| Testable: essential tests mapped to requirements, commands given | pass | one or two tests per requirement |
| Concise: under about 200 lines, snippets only for critical parts | pass | 190 lines, two snippets |
| Follows `docs/standards/` (rule IDs) | pass | `VUE-1` to `VUE-4`, `VUE-7` to `VUE-9`, `JS-10`, `TEST-5`; see S1 |
| Consistent with `docs/ARCHITECTURE.md` | pass | the browser talks only to the API (D1), D8 |
| No over-engineering | pass | one shared placeholder, no store without a need, no second linter |
| Placeholders recorded, with what removes them | pass | five items for six routes |
| Snippets correct and secure | pass | errors keep `status`; a non-JSON success fails instead of passing silently |
| Risks identified | pass | |

Checked in the package sources: Vue Router 5.7.6 sets `aria-current="page"` only on the exact active link; when the target is stopped, the proxy of Vite 8.4.6 answers 502 as plain text with an empty body, so the client's fallback message is used.

## Required changes

None.

## Suggestions

- S1 (Step 4): the 48 px minimum height is given only for the main navigation. `VUE-8` asks for 44 px for every touch target, so apply it to the brand and the secondary links too.
- S2 (Tests, T3): use status 502, the one the Vite proxy really sends, instead of 500.
- S3 (Step 4): add `padding-bottom: env(safe-area-inset-bottom)` to the bottom bar and `viewport-fit=cover` to the viewport tag, so that the home indicator of recent iPhones does not cover the links.
- S4 (Tests, T4 and T5): `App` shows the home page, which calls the API when it is mounted, so these tests need the `fetch` stub too.

## Decision

approved: development can start, after Node.js is updated to 22.22.2 or later (now 22.12.0). S1 and S2 should be applied in task-development and recorded in `dev-log.md`.
