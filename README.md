# linktree-khonsu

Premium link-in-bio platform for creators. Working title — the platform name
is not final and lives only in config, never in component code.

## Quickstart

```bash
npm install
npm run dev
```

Open http://localhost:3000/khonsugod

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript, strict |
| `npm start` | Serve the production build |
| `npm test` | Vitest unit tests (66 assertions over schemas, usernames, seed data) |
| `npm run e2e` | Playwright e2e (builds are served via `webServer`) |

## Documentation

| Doc | Contents |
|---|---|
| [AGENTS.md](AGENTS.md) | Operating rules for coding agents |
| [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md) | Vision, page anatomy, themes, MVP acceptance |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, routes, theme engine, data model |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Append-only decision register |
| [docs/ASSET_INVENTORY.md](docs/ASSET_INVENTORY.md) | Every supplied asset and its proposed use |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Phases and current status |
| [docs/TEST_REPORT.md](docs/TEST_REPORT.md) | What was actually executed, and what was not |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Deploy plan and approval gates |
