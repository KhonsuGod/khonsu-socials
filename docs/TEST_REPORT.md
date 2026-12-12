# Test Report

Only record what was actually executed. Lab numbers are lab numbers; never
present them as field data.

Conditions: Windows 10, Git Bash, Node v24.22.1, npm 11.19.1. 2026-12-11.

| # | Check | Command | Result | Evidence |
|---|---|---|---|---|
| 1 | Dependencies install | `npm install` | pass | 48 packages, 45 s |
| 2 | Typecheck (strict) | `npm run typecheck` | pass | exit 0 |
| 3 | Production build | `npm run build` | pass | compiled 3.4 s, 6 static pages, exit 0 |
| 4 | Public page render | `npm start` + curl `/khonsugod` | pass | HTTP 200; `<h1>KhonsuGod</h1>` |
| 5 | Gallery render | `npm start` + curl `/galeri` | pass | HTTP 200; 1 `<img>` |
| 6 | Root redirect | `npm start` + curl `/` | pass | HTTP 307 |
| 7 | Reserved username blocked | curl `/admin` | pass | HTTP 404 |
| 8 | Unknown username blocked | curl `/random-user` | pass | HTTP 404 |
| 9 | Fresh-build server check | `kill-port 3125` + restart + curl | pass | old instance on :3125 was serving a stale build; killed, restarted from fresh build, all statuses re-verified |
| 8 | Visual check, desktop and 320 px | browser screenshots | not run | agent cannot view images; pending founder or tooling |
| 9 | Keyboard walkthrough | manual | not run | pending |
| 10 | Contrast measurement | scripted ratio | not run | tokens target 4.5:1; unmeasured |
| 11 | Lighthouse lab | pending tooling | not run | — |
| 13 | Unit tests (Vitest) | not installed yet | not run | Phase 2+ |
| 14 | E2E (Playwright) | not installed yet | not run | Phase 6 |

## Versions resolved by install

next 15.5.29 · react 19.3.1 · zod 3.25.76 · tailwindcss 4.3.5 ·
typescript 5.9.3

## Known gaps

- No visual render review yet — the page is built from the spec's Lunar
  palette but has not been seen by anyone.
- External-links grep row removed: the earlier "`github.com/KhonsuGod`,
  `TRIVENT` found in markup" result could not be reproduced and is not
  trusted as evidence. Link hrefs still need a verified check.
- No reduced-motion runtime test, only the CSS fallback exists.
- No tests for schema validation, reserved usernames, or URL schemes yet.
- Founder avatar absent (D-009); biography empty by design, so the section
  is hidden.
