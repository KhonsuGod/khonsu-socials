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
| 14 | E2E (Playwright, chromium) | `npx playwright test e2e` | pass | 8/8 passed in 12.2 s — see E2E results below |

| Playwright | 1.66.0 | chromium-1259 |
| Zod | 3.25.76 | |

## Versions resolved by install

next 15.5.29 · react 19.3.1 · zod 3.25.76 · tailwindcss 4.3.5 ·
typescript 5.9.3

## E2E results (Playwright 1.66.0, chromium-1259, 2026-12-11)

| Test | Result | Duration |
|---|---|---|
| `/khonsugod` renders `<h1>KhonsuGod</h1>` | pass | 1.8 s |
| `/galeri` renders 200 with ≥1 visible img | pass | 1.9 s |
| `/khonsugod` has exactly one `h1` | pass | 700 ms |
| `/galeri` images all carry `alt` | pass | 1.0 s |
| `/` redirects (307, no follow) | pass | 149 ms |
| `/khonsugod` heading order starts at `h1` | pass | 1.3 s |
| `/admin` is 404 | pass | 1.4 s |
| `/khonsugod` external links: `https://` href + `rel` contains `noopener` | pass | 1.1 s |

The last test closes the earlier gap: external link hrefs are now verified in
a real browser render, not grepped from HTML. `count === 0` skips (not fakes)
the assertion if links are removed later.

## Known gaps

- No visual render review yet — the page is built from the spec's Lunar
  palette but has not been seen by anyone.
- External-link hrefs are now verified in a real browser render (e2e:
  `https://` scheme + `rel` contains `noopener`); the earlier grep-based
  "`github.com/KhonsuGod`, `TRIVENT` found in markup" result could not be
  reproduced and was removed as untrusted evidence.
- Reduced motion is now asserted in e2e: infinite animations neutralised and
  content opacity > 0.9 under `prefers-reduced-motion: reduce` (spec file
  `e2e/reduced-motion.spec.ts`).
- No tests for custom 404 body content; only the 404 status is asserted.
- Founder avatar absent (D-009); biography empty by design, so the section
  is hidden.
