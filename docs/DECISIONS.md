# Decision Register

Append-only. One row per non-obvious choice. Status: proposed / accepted /
superseded (by ID).

| ID | Date | Decision | Rationale | Status |
|---|---|---|---|---|
| D-001 | 2026-12-11 | Repo root is `C:\linktree-khonsu-elamun`; local `git init`, no remote | Founder's external GitHub repositories stay untouched | accepted |
| D-002 | 2026-12-11 | Platform name undecided; brand lives only in `NEXT_PUBLIC_BRAND_NAME`, never in component code | Spec: centralized temporary brand config | accepted |
| D-003 | 2026-12-11 | Package manager npm; Node v24.22.1, npm 11.19.1 on machine | Zero extra install; lockfile committed | accepted |
| D-004 | 2026-12-11 | Supabase deferred to Phase 4; `.env.example` placeholders only; no provisioning without approval | Approval gates in spec and AGENTS.md | accepted |
| D-005 | 2026-12-11 | Docs in English; UI copy bilingual (id/en), centralized when the first UI string lands | Spec: centralized interface strings | accepted |
| D-006 | 2026-12-11 | Reserved usernames enforced in code now, DB `citext` unique at Phase 4 | Cheap now, required by MVP | accepted |
| D-007 | 2026-12-11 | First slice ships with token-declared font stacks only (Cormorant Garamond / Geist names plus system fallbacks); `next/font` wiring is the next increment | Keeps the first build deterministic; fonts verified separately | accepted |
| D-008 | 2026-12-11 | Motion for React, Lenis, Zustand, dnd-kit not installed until a section justifies them | Spec: optional dependencies only when justified | accepted |
| D-009 | 2026-12-11 | Founder avatar/hero photo not chosen; `foto-sendiri-art-sendiri/` holds 9 candidates, none copied yet | Agent cannot view images; founder must pick; files up to 5 MB need derivatives first | proposed |
| D-010 | 2026-12-11 | `untuk-linktree.rar` not extracted; contents inventoried from the identical sibling folder | No rar tool on machine; extraction on request | proposed |
| D-011 | 2026-12-11 | Public page prerendered for the founder username; unknown usernames 404 | MVP has one founder; multi-tenant rendering arrives with Phase 4 | accepted |
| D-012 | 2026-12-11 | Project descriptions verbatim from repo metadata/README only; categories derived from repo language and type; no invented copy | Spec: derive only from verified information | accepted |
