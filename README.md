# EVER GADGET — Storefront

Existing Vite + React 19 + TypeScript storefront. The customer-facing brand, Dark Amber theme, catalogue, routes, Zustand state and shopping flows are preserved.

## Local setup

```bash
npm install
npm run dev
```

## Checks

```bash
npm run audit:ui
npx tsc -b
npm run build
```

See `AI-START-HERE.md`, `docs/SETUP.md`, `docs/PROGRESS.md`, and `docs/BUILD-PLAN.md` for current architecture, setup, project boundaries and verification status.

## Current handoff

r23 adds a distinct mobile-native layout layer for phones and compact tablets: a compact single-row header, safe-area-aware bottom navigation, independently scaled hero and product cards, touch-first category/filter layouts, mobile cart/PDP/form refinements and a structured footer. Desktop layout rules are not reworked by this phase. r22 predictive search and footer improvements, plus r21 category/hero art direction, remain. Static audit is 102/102; TypeScript syntax transpilation is 56/56; PostCSS parses 20/20 stylesheets. Strict typecheck, production build and browser acceptance remain blocked/unverified because npm dependencies cannot be installed in this environment. Do not deploy until those gates pass.


## Backend foundation (r25)

See [`docs/R25-BACKEND-FOUNDATION.md`](docs/R25-BACKEND-FOUNDATION.md) for the Supabase PostgreSQL schema, single-admin security model, migration instructions and verification steps. The existing storefront remains frontend-only until the later integration phase.


## r26 Admin Panel

The single-admin catalogue control interface is available at `/admin/login`. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` locally and in Vercel before signing in. See [`docs/R26-ADMIN-PANEL.md`](docs/R26-ADMIN-PANEL.md) for setup, security boundaries and current limitations. The production catalogue remains empty until real products are added by the owner.


## r27 Product Manager

The `/admin/products` workspace now provides catalogue search, status/category/brand filters, sorting, desktop table and mobile list layouts, bulk archive and CSV export. See `docs/R27-PRODUCT-MANAGER.md`.
