# AI START HERE — EVER GADGET (internal project: GadgetVerse)

Continue the existing approved Vite + React + TypeScript storefront. Do not rebuild from scratch.

## Read in this order
1. `docs/PROGRESS.md` — authoritative current status and session history.
2. `docs/BUILD-PLAN.md` — approved phase/task order and acceptance scope.
3. `docs/AUDIT.md` — original audit findings.
4. `docs/PROJECT.md`, `docs/FEATURES.md`, `docs/DESIGN-SYSTEM.md`.
5. `docs/SETUP.md` — dependency recovery, build and runtime boundaries.

## Current state
- Current handoff archive: **r15**. This is a stabilization-only continuation of r12, not a new feature phase. Read `docs/ASSET-CHECKLIST.md` for the exact remaining product photography and hero cutout intake.
- Customer-facing brand: **EVER GADGET**. Internal folder/package name: GadgetVerse.
- Phase 0 and Phase 2 are complete. Phase 1/P1-08 and Phase 3/P3-01 still require approved real product photos/cutouts; P3-06 is optional/deferred without GLB models. Phase 4–8 source implementations are present as recorded in `docs/BUILD-PLAN.md`; dependency, build, browser, Lighthouse, asset and real-device gates remain open. There is no later approved UI phase beyond Phase 8.
- Required dependencies `embla-carousel-react` and `vite-plugin-pwa` are in `package.json`, but `package-lock.json` has not been updated because npm registry DNS failed (`EAI_AGAIN`). Run `npm install --no-audit --no-fund` first when network access returns; only then run `npm ci`. Never fabricate lockfile entries.
- P6-01 includes a reduced-motion-aware fly-to-bag overlay; P6-02 supports frame-by-frame drag when approved multi-angle assets are supplied. The P6/P7 local demo flows are not live backend integrations. Product prices/availability are sample data, and mock rating/stock/badge/warranty claims are not shown.
- No build or browser pass is claimed until the actual commands and tests run successfully.
- Admin panel, backend, authentication and real payment processing are explicitly separate/deferred scope. Do not implement them without a new approved project scope.

## Rules
- Follow `docs/BUILD-PLAN.md` task IDs and acceptance criteria.
- Preserve Midnight Navy + Electric Blue, current architecture, responsive layout and reduced-motion behavior.
- Do not add dependencies unless the roadmap requires them.
- Do not add `!important` or external product-image hotlinks as substitutes for approved assets.
- Mobile 390px is the primary design target.

## Before delivery
1. Run `npm install` (only if lockfile needs synchronising), then `npm ci`, `npx tsc -b`, `npm run build`, and `npm run audit:ui`.
2. Run browser/device/Lighthouse tests where available and report any blocked checks honestly.
3. Update `docs/BUILD-PLAN.md` and `docs/PROGRESS.md` with implemented/partial/blocked/unverified distinctions and a dated session log.
4. ZIP source and docs only; exclude `node_modules`, `dist`, `.git`, temporary and backup files.

See `docs/SETUP.md` for exact commands and environment settings.


## Homepage visual restraint update (r14)
The homepage hero and featured section were simplified in r14. Decorative hero labels, floating badges/icons, ghost wordmark, orbital/halo graphics, progress/number indicators and generic swipe copy were removed from the actual components and hero stylesheet. The hero retains its headline, description, two CTAs, product image component and accessible previous/next controls. Approved product photography is still required; no unapproved image was added. See the latest session entry in `docs/PROGRESS.md`.


## r15 production preparation
- Read `docs/DEPLOYMENT.md` and `docs/PRODUCTION-AUDIT.md` for production setup and actual verification status.
- Business identity/contact data is centralized in `src/data/business.json`; header/footer use `src/components/Brand.tsx` and optional `VITE_BRAND_LOGO_PATH`.
- No official logo is supplied; current app icons are neutral placeholders. Do not create a replacement logo.
- Product catalogue prices/availability are sample data. Mock ratings, stock claims and badge claims are not displayed. Warranty labels are withheld pending verified per-product warranty terms.
- SEO structured data omits mock offers, prices, stock, ratings and reviews. Business JSON-LD uses only the supplied business data. Set a real HTTPS `VITE_SITE_URL` only after domain purchase.
- Demo checkout/order details and alert preferences are session-only. Customer contact/address data is not persisted to localStorage.
- `.htaccess` and `_redirects` provide static-host route fallback. Upload `dist/` contents only after successful dependency install and production build.
- The lockfile still lacks `embla-carousel-react` and `vite-plugin-pwa`; `npm ci` failed with `EAI_AGAIN`. Do not hand-edit the lockfile.
- Admin panel, backend, real payments and live integrations remain deferred.
