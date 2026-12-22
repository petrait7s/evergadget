# AI START HERE — EVER GADGET (internal project: GadgetVerse)

Continue the existing approved Vite + React + TypeScript storefront. Do not rebuild from scratch.

## Read in this order
1. `docs/PROGRESS.md` — authoritative current status and session history.
2. `docs/BUILD-PLAN.md` — approved phase/task order and acceptance scope.
3. `docs/AUDIT.md` — original audit findings.
4. `docs/PROJECT.md`, `docs/FEATURES.md`, `docs/DESIGN-SYSTEM.md`.
5. `docs/SETUP.md` — dependency recovery, build and runtime boundaries.

## Current state
- Current handoff archive: **r23**. The owner-approved `EVER GADGET: Storefront UI/UX, Category and Feature Upgrade` brief is now authoritative for the current four upgrade phases. Read `docs/BUILD-PLAN.md`, `docs/PROGRESS.md`, `docs/DESIGN-SYSTEM.md` and `docs/ASSET-CHECKLIST.md` before continuing.
- Customer-facing brand: **EVER GADGET**. Internal folder/package name: GadgetVerse.
- The current storefront upgrade is organized as four approved phases: taxonomy/data/store/SEO; desktop/mobile navigation and search; listing/product experience; homepage/cart and listed fixes. Source implementation exists for each, but build and browser acceptance remain open due npm registry DNS failure.
- The previous r16 desktop-preservation/no-new-feature note is superseded only for the explicit r17 brief. Preserve the existing architecture, all 24 product IDs/slugs, customer-facing EVER GADGET brand and Dark Amber theme. Do not invent product data or imagery.
- r20 added the initial editorial motion foundation. r21 applies the owner screenshot feedback: a four-part icon-led category rail with corrected 52px sizing and responsive label wrapping; the generic hero kicker, decorative line, scroll prompt and redundant micro-labels are removed; the Find My Gadget action no longer uses sparkle iconography. r22 replaces the duplicated two-icon desktop search form with a single-icon HeaderSearch component, live fuzzy product/category suggestions and keyboard-accessible selection. The search engine supports partial prefixes, transpositions, common one-character errors and compact numeric model codes (for example WH-1000XM5 typed without punctuation). r23 adds a separate mobile-native composition for the compact header, hero, category discovery, product cards, listings, product details, cart/checkout, safe-area-aware five-tab navigation and footer. Existing product IDs, routes, catalogue data and shopping state remain unchanged.
- r23 verification is recorded in the latest `docs/PROGRESS.md` entry and `PHASE-03-REPORT.md`. Static audit and TS syntax/CSS parsing pass; strict typecheck, production build and browser/device acceptance remain blocked/unverified until dependencies can be installed and the app can run.
- Required dependencies `embla-carousel-react` and `vite-plugin-pwa` remain in `package.json`, but the shipped `package-lock.json` is still unsynchronized. The latest `npm install --no-audit --no-fund --fetch-retries=0 --fetch-timeout=20000` failed with `EAI_AGAIN` resolving `registry.npmjs.org`. When network access returns, run `npm install --no-audit --no-fund`, inspect and commit the real lockfile, then `npm ci`. Never fabricate lockfile entries.
- P6-01 includes a reduced-motion-aware fly-to-bag overlay; P6-02 supports frame-by-frame drag when approved multi-angle assets are supplied. The P6/P7 local demo flows are not live backend integrations. Product prices/availability are sample data, and mock rating/stock/badge/warranty claims are not shown.
- No build or browser pass is claimed until the actual commands and tests run successfully.
- Admin panel, backend, authentication and real payment processing are explicitly separate/deferred scope. Do not implement them without a new approved project scope.

## Rules
- Follow `docs/BUILD-PLAN.md` task IDs and acceptance criteria.
- Current approved visual direction is Dark Amber (r17). Preserve the existing architecture, routes, shopping functionality and customer-facing brand. Follow the r17 desktop mega-menu/listing requirements and the separate native-app-inspired mobile requirements. Respect reduced-motion behavior.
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


## r16 — approved Dark Amber / native mobile refinement
- r15 remains the source baseline; r16 applies the user-approved Dark Amber theme and mobile-native UI refinement.
- The central palette is in `src/styles/tokens.css`; do not introduce hard-coded palette values in component styles.
- Desktop layout and navigation architecture are preserved. Mobile has a compact header, existing five-tab primary navigation, a bottom-sheet secondary menu, focused search panel, touch-sized controls, safe-area-aware spacing and mobile-specific page/product/cart/checkout styling.
- `src/styles/mobile-experience.css` and `src/styles/mobile-native-experience.css` are scoped to <=899px; the r23 mobile-native layer is imported last, and desktop geometry remains in the original stylesheets.
- Existing routes, product/cart/search/wishlist/compare/checkout flows are retained. No features, routes, dependencies, admin panel or backend integrations were added.
- Only header and mobile tab bar may use backdrop-filter. New motion respects reduced-motion and is limited to transform/opacity.
- Build/browser verification remains dependent on restoring the incomplete npm dependency installation. Do not claim visual/browser QA without a running application.


## r17 current implementation notes
- Four main categories and 55 type entries are currently encoded in `src/data/taxonomy.ts`; the brief claims 52 types and references a separate nine-category owner list that was not present. Do not silently alter the approved names; request/record owner confirmation.
- The five starred types needing confirmation are Smartphones, Tablets, Laptops, Soundbars and Digital & Action Cameras.
- The 24 original products, IDs and slugs are preserved. Product image paths now target `/img/products/<slug>/primary.webp`; absent approved assets display named placeholders. No stock or generated product images were added.
- Zustand persist version is 4. Cart storage contains product IDs/quantities and is rebuilt against current catalogue; wishlist and compare IDs are migrated from v3. Selected district and recently viewed product IDs are stored; customer name, phone and address are not persisted.
- The obsolete category coverflow and wallet variant were removed from active UI/styles. Embla remains declared in the existing dependency set; `vite-plugin-pwa` remains declared. The lockfile was not hand-edited.
- `npm run audit:ui` passed 71/71 static assertions; 54 TS/TSX files passed syntax transpilation; 18 CSS files parsed. Strict typecheck/build are blocked by missing packages/types after npm registry DNS failure; browser testing is unverified.


## r18 homepage interaction refinement (2026-12-21)
- Owner approved a narrowly scoped correction based on supplied screenshots.
- Hero, Featured Products and product gallery navigation use text-only `PREV` / `NEXT` controls; no arrow glyphs or visible image/page numbering in these controls.
- Featured Products no longer displays the sample-catalogue alert banner. Sample-data disclosures remain on relevant catalogue and product detail pages.
- Featured product rail returns to its first item when a category tab changes and uses responsive card sizing aligned to the content width.
- Homepage category cards have a full-card category link; group chips remain independently navigable, and the redundant Explore Collection CTA is removed.
- Existing compare, wishlist, quick-view, product, cart and route behavior is retained. No dependencies or new features were added.
- r18 checks: UI static audit 76/76; TypeScript syntax transpilation 54 files with zero syntax diagnostics; PostCSS 18 stylesheets with zero parse errors. Production build is still blocked by missing project dependencies; no browser test is claimed.


## r20 premium editorial motion foundation
- Read `docs/PROGRESS.md` and `docs/BUILD-PLAN.md` for the current incremental scope. r20 re-art-directs the homepage hero, adds Framer scroll parallax, a desktop-only custom pointer/magnetic CTA, progressive secondary gallery-image swap and product visual layout IDs.
- r20 is not a completed site-wide redesign. GSAP integration awaits registry recovery and lockfile synchronization. Three.js awaits approved GLB assets. Strict typecheck/build/browser QA remain blocked/unverified.
