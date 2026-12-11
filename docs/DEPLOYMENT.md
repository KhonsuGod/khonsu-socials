# Deployment

## Targets

- Hosting: Vercel (Next.js).
- DNS: Cloudflare for platform domains. Creator custom domains later, via
  verified hostname mapping — never auto-purchased.

## Approval gates

Provisioning Supabase, purchasing domains, changing DNS, or deploying to a
public URL requires explicit human approval. Nothing in this repository may
deploy or provision on its own.

## Environment

| Variable | Phase | Notes |
|---|---|---|
| `NEXT_PUBLIC_BRAND_NAME` | 1 | working title only |
| `NEXT_PUBLIC_SITE_URL` | 1 | canonical URL for metadata |
| `NEXT_PUBLIC_SUPABASE_URL` | 4 | |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 4 | |
| `SUPABASE_SERVICE_ROLE_KEY` | 4 | server-only; never exposed, never logged |

## Runtime requirements

- Node.js ≥ 20.18 (local dev currently runs v24.22.1).
- Lockfile (`package-lock.json`) committed; no silent version bumps.

## First deploy (pending approval)

1. Create the Vercel project from this repository; framework auto-detects.
2. Set environment variables in the Vercel dashboard, never in code.
3. Cloudflare DNS: CNAME to Vercel only after approval.
4. Verify the build, then the preview URL, then production — in that order.
