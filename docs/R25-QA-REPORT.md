# EVER GADGET r25 — QA Report

## Delivered
- Added Supabase CLI configuration.
- Added one PostgreSQL migration for the new, empty product catalogue and storefront CMS.
- Added single-active-admin identity and permission helper.
- Added RLS policies and explicit API grants.
- Added public product-media bucket with admin-only write policies.
- Added product publish-readiness checks (active category, active default variant, primary image).
- Added public Supabase environment placeholders and TypeScript env declarations.
- Added `.gitignore` protections for local environment files, Supabase local state, dependencies and build artifacts.
- Added `npm run audit:r25` and setup documentation.

## Automated checks
- `npm run audit:r25`: 24/24 passed.
- `npm run audit:ui`: 117/117 passed.
- `npm run build`: not passed in this execution environment because project dependencies are not installed here; TypeScript reports missing React, Zustand, Vite and plugin modules. No source-level build success is claimed.
- PostgreSQL migration execution: not run. `psql` and Supabase CLI are not installed in this environment, and the owner's Supabase project credentials are not available to this session.
- Supabase hosted project: not connected or modified. The owner must link the project and apply the migration using the instructions in `docs/R25-BACKEND-FOUNDATION.md`.

## Important boundary
This is a database-foundation source release, not a live backend deployment. The existing storefront is not yet connected to Supabase. No product data is seeded. The next phase adds the Supabase JS client, admin login route and product/category/brand CRUD UI after the migration is applied and the owner account is provisioned.
