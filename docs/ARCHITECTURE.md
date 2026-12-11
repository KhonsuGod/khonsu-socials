# Architecture

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js (App Router) | React Server Components by default |
| Language | TypeScript, strict mode | |
| Styling | Tailwind CSS v4 + CSS custom properties | tokens declared once at `@theme` |
| Motion | Motion for React (WAAPI) | added when a section justifies it |
| Icons | Lucide | |
| Validation | Zod | every external boundary |
| Data | Supabase (Postgres, Auth, Storage, RLS) | Phase 4 |
| Testing | Vitest (unit) + Playwright (e2e, a11y) | Phase 6 |
| Deploy | Vercel + Cloudflare DNS | docs/DEPLOYMENT.md |

Optional (Lenis, Zustand, dnd-kit) only when a DECISIONS row justifies them.

## Routes

| Route | Purpose |
|---|---|
| `/` | Redirect to the founder page until the marketing site exists |
| `/[username]` | Public creator page, server-rendered from the published snapshot |
| `/dashboard` | Creator studio, auth-gated — Phase 3 |
| `/login`, `/register`, `/auth/*` | Supabase auth — Phase 4 |

Reserved first segments (case-insensitive; enforced in code now, DB at
Phase 4): admin, dashboard, api, auth, login, register, settings, themes,
preview, support, pricing.

## Theme engine

Layers, in resolution order:

1. **Design tokens** — colour, spacing, radius, type, motion durations,
   declared once. The only place literal values live.
2. **Theme registry** — declared themes (Lunar, Editorial, Studio, Archive)
   with tokens, font pairing, section variants, defaults.
3. **Theme resolver** — theme → creator overrides → safe defaults when an
   override is invalid.
4. **Section registry** — every section declares instance ID, type, layout
   variants, visibility, ordering, content schema, renderer.
5. **Motion preset registry** — none / subtle / editorial / expressive.
6. **Universal page renderer** — one renderer for preview and publication.
   Draft preview and public page may not diverge.

Content is versioned JSONB validated by Zod; schema versions migrate
forward, never in place.

## Data model (Phase 4)

Supabase Postgres. Every creator-owned table carries `creator_id uuid not
null references profiles(id)` plus RLS.

| Table | Purpose |
|---|---|
| profiles | identity, username (citext, unique), display name, bio |
| links | ordered social links per profile |
| projects | showcase entries |
| portfolio_items | gallery images and metadata |
| products | affiliate items |
| playlists | embed references — Phase 5 |
| media_assets | uploaded file metadata, storage path, owner |
| page_sections | ordered section instances with visibility |
| page_settings | theme selection and overrides per profile |
| published_profiles | immutable public snapshots |
| analytics_events | minimal view and click events |
| domains | custom hostname and verification status |

RLS: creators read and write only their own rows; anonymous users read only
published snapshots; the service role is limited to publish jobs.

## Draft and publish

1. Creator edits the draft (`page_sections`, `page_settings`).
2. Draft autosaves privately; preview renders from the draft through the
   universal renderer, auth-gated.
3. Publish validates the full configuration with Zod, snapshots the
   allowlisted public fields into `published_profiles`, and atomically swaps
   the public pointer.
4. The public page renders only from the snapshot; cache revalidates on
   publish.
5. Unpublish invalidates the cache and hides the page.

Previews are never cached publicly and never indexed. Do not expose preview
routes to search.

## Rendering and performance

- Server components by default; client JavaScript only for editors and motion.
- Static or ISR for public pages; streaming for the studio.
- Images: `next/image`, AVIF/WebP derivatives, explicit sizes, `priority`
  only for the hero.
- Fonts: self-hosted via `next/font`, display swap, no layout shift.
- Targets: LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms; no horizontal scroll at
  320 px; reduced-motion paths everywhere.
