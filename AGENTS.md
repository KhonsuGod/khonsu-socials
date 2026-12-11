# AGENTS.md

Operating rules for AI coding agents in this repository. The docs in `docs/`
are the source of truth; this file tells you how to work here and what never
to do.

## Source of truth

| Doc | Contents |
|---|---|
| [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) | Vision, page anatomy, themes, MVP acceptance |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, routes, theme engine, data model |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Append-only decision register |
| [docs/ASSET_INVENTORY.md](docs/ASSET_INVENTORY.md) | Every supplied asset and its proposed use |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Phases and current status |
| [docs/TEST_REPORT.md](docs/TEST_REPORT.md) | What was actually executed, and what was not |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Deploy plan and approval gates |

## Stack (fixed)

Next.js App Router · React · TypeScript strict · Tailwind CSS v4 · CSS custom
properties · Zod · Supabase (Postgres, Auth, Storage, RLS) in Phase 4.
Optional and only when justified in a DECISIONS row: Motion for React, Lenis,
Zustand, dnd-kit. Tests: Vitest + Playwright. Deploy: Vercel + Cloudflare DNS.

Check current official documentation before using a library API. Keep
versions compatible, maintain the lockfile, never bump versions silently.

## Design baseline (zero AI slop)

Every visual element must have a purpose. Never ship:

- Generic purple-blue SaaS gradients, glassmorphism, glow, excessive rounding.
- Repeated identical section layouts, floating decorative objects.
- Fake terminals, fake testimonials, fake user counts, fake logos.
- Emoji as icons, lorem ipsum, invented metrics, decorative badges.
- `transition: all`; animating `width`, `height`, `top`, `left`; `100vw`;
  `overflow: hidden` as a layout fix; scroll-jacking.
- Tracked capitals or small caps as decoration; an italic word inside a roman
  heading; em-dash or ellipsis prose padding.

Always ship:

- Declared typography pairings, intentional whitespace, original composition,
  meaningful imagery, consistent interaction behavior.
- Motion via `transform` and `opacity` only; 200–400 ms for feedback,
  500–900 ms for entrances; a `prefers-reduced-motion` path for every effect.
- Semantic HTML: landmarks, one `h1`, keyboard-reachable controls, visible
  `:focus-visible`, alt text (`alt=""` for decoration), 4.5:1 body contrast.
- Interface strings centralized (id + en) — no copy hardcoded in components.

## Content honesty

Project descriptions, capabilities, and metrics come only from verified
sources (repo metadata, READMEs, the founder). Never invent descriptions,
deploy URLs, user counts, or testimonials. Empty content is hidden, never
filled with placeholders.

## Working protocol

1. Inspect the workspace before creating files; read the relevant doc first.
2. Small, verifiable increments. No monolithic drops.
3. Real functionality over decorative mocks; label every stub as a stub.
4. Record every non-obvious choice in `docs/DECISIONS.md`.
5. Before claiming done: typecheck, build, and a rendered check. Report what
   you checked and what you did not — a test never run is never claimed.
6. Never log secrets, never commit `.env*`, keep `.env.example` placeholder-only.

## Hard security rules

- All data access through Supabase with RLS enforced server-side; row
  ownership policies on every creator-owned table.
- Server-side authorization for every protected operation. Client checks are
  UX, never security.
- Validate all external input with Zod at the boundary.
- No `dangerouslySetInnerHTML`, no user HTML/JS/CSS injection, no arbitrary
  iframe sources. Embeds only from validated canonical URL patterns, lazy
  loaded, with accessible titles and a no-JS fallback link.
- Validate uploads by magic bytes and size cap, never by client claim.
- Validate redirects; no open redirects.
- Reserved usernames, case-insensitive, enforced in DB (Phase 4) and in code:
  admin, dashboard, api, auth, login, register, settings, themes, preview,
  support, pricing.
- No paid provisioning, DNS changes, or public deploys without explicit
  human approval.
