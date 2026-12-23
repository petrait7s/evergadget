# EVER GADGET — Build Plan (internal project: GadgetVerse)

Goal: premium, minimal, unique, 3D-feeling store. Mobile browser must feel like a native app. Smooth continuous scroll (sections never feel "broken"). Next-level hero. Album-style swipeable category browser. Bangladesh-first commerce.

Legend: `[x]` done · `[~]` partial · `[ ]` todo. Task IDs are stable; reference them in PROGRESS.md.

---
## Phase 0 — Stabilize ✅ DONE (2026-12-21)
- [x] P0-01 Delete backup files from `src/`
- [x] P0-02 Fix Featured empty-rail bug (category `'All'`)
- [x] P0-03 Fix search on `/shop`; category sync
- [x] P0-04 `ScrollToTop` + hash scrolling; router `Link` for anchors
- [x] P0-05 Zustand store with persisted cart/wishlist
- [x] P0-06 Remove `alert()`; real `/info/:slug` pages; 404 via `Link`
- [x] P0-07 `MotionConfig reducedMotion="user"`
- [x] P0-08 `100vh→100dvh`, safe-area basics, `viewport-fit=cover`, focus-visible
- [x] P0-09 Favicon, manifest, icons, iOS meta
- [x] P0-10 img width/height/decoding, hero `fetchPriority`

---
## Phase 1 — Foundation ✅ DONE (2026-12-21) — except P1-08 asset part (see below)
- [x] P1-00 **Palette decision** → finalized Midnight Navy + Electric Blue. One-file swap: `src/styles/tokens.css`.
- [x] P1-01 `src/styles/tokens.css` with Tailwind v4 `@theme` (colors, fonts) + `:root` (spacing, radius, shadow, motion, z-index, fluid type).
- [x] P1-02 Legacy CSS fully replaced by token-based files: `base, header, hero, sections, products, pages, footer` (`src/styles/`). Components rewritten with clean class names.
- [x] P1-03 Legacy `src/styles.css` deleted. Only 1 `!important` remains (reduced-motion reset in `base.css`, intentional).
- [x] P1-04 Typography: Plus Jakarta Sans Variable + Hind Siliguri (Bangla 400/600), self-hosted via `@fontsource`, Google Fonts links removed, fluid type scale.
- [x] P1-05 Components read the Zustand store directly (no prop drilling). Store key bumped to `gadgetverse-store-v2`.
- [x] P1-06 Routes: `/product/:slug` (full PDP v1), `/category/:slug`, `/search`, `/checkout` (UI-only: BD phone validation, 64 districts, COD, mock delivery charge), `/shop`, `/info/:slug`.
- [x] P1-07 Data model (slug, brand, stock, gallery, specs, warranty) + 12 categories + 24 MOCK products. Variants not modelled yet (add when PDP needs color/storage selection).
- [~] P1-08 PARTIAL: responsive `srcset`, `ProductImage`, placeholder art and hero asset config are present. r13 fixes the image gate so approved local paths load even when `VITE_REMOTE_IMAGES=false`; external Unsplash hotlinks remain opt-in. STILL TODO: approved self-hosted primary/gallery photography and hero cutouts; see `docs/ASSET-CHECKLIST.md`. No approved asset set is present; 15 Unsplash URL references remain in mock catalogue data.

---
## Phase 2 — Scroll system ✅ DONE (2026-12-21)
- [x] P2-01 Lenis (`src/lib/lenis.ts`, `components/SmoothScroll.tsx`): only fine-pointer + motion allowed. Touch keeps native scroll. Lenis css rules live in `motion.css` (no vendor `!important`).
- [x] P2-02 Shared scroll infra: `useColorMorph` (window scroll + rAF) and framer `useScroll` inside `Curtain`. (No separate `useSectionProgress` needed.)
- [x] P2-03 `lib/useColorMorph.ts`: `[data-tone]` blocks blend symmetrically near boundaries into live `--page-bg`. Tones are tokens `--tone-deep/mid/royal`. Home order: deep → mid → royal → mid → footer deep.
- [x] P2-04 `components/Curtain.tsx` + `motion.css`: next block slides over with rounded lip + shadow; previous content recedes (y/scale/opacity via motion values).
- [x] P2-05 Parallax: curtain recede + Promo 3D art rotated by scroll (`Promo.tsx`).
- [x] P2-06 `content-visibility: auto` applied to footer ONLY. Not applied to curtain blocks: it makes their measured height unstable, which breaks scroll-linked progress.
- [ ] RULE: do NOT use `scroll-snap-type: y` (causes the "broken section" feel). Horizontal rails may keep x-snap.

---
## Phase 3 — Hero (next level)
Desktop: pinned scrollytelling (~250vh).
- [~] P3-01 Layered depth system implemented with local CSS/icon product artwork; four transparent hero cutouts still await supplied assets. Exact products and specs are in `docs/ASSET-CHECKLIST.md`.
- [x] P3-02 Pointer-tilt with spring physics.
- [x] P3-03 Scroll-scrubbed product rotate/scale; headline + product swap (Earbuds → Watch → Phone → Headphones); progress rail; smooth handoff to next section.
Mobile: Stories-style hero.
- [x] P3-04 `100dvh`, swipeable slides, top progress bars, tap left/right, thumb-zone CTA.
- [x] P3-05 Gyro tilt (permission-gated, iOS prompt) with touch-drag fallback.
Optional 3D tier:
- [~] P3-06 OPTIONAL / DEFERRED: no GLB models or approved 3D product assets are present. Do not load a Three.js runtime until the cutout/GLB asset set is supplied; the CSS/icon poster fallback remains active.

---
## Phase 4 — Mobile app shell
- [~] P4-01 Bottom tab bar: implementation retained (Home · Categories · Search · Bag · Me; safe-area aware; live cart badge; reduced-motion aware). Runtime/build/browser verification remains blocked by incomplete dependencies.
- [~] P4-02 Header hide-on-scroll: passive scroll-direction detection retained; hides on accumulated downward movement and reappears on upward movement or near page top. Menu/search and focused controls keep it visible. Runtime/browser behavior remains unverified.
- [~] P4-03 Page transitions: route content now uses `AnimatePresence` with PUSH/REPLACE forward and POP reverse direction; reduced-motion removes the slide. Syntax/static checks passed; runtime behavior is unverified.
- [~] P4-04 Bottom sheets: shared drag-to-dismiss sheet added for the cart route, product quick view, and catalog filters/sort. Includes Escape/backdrop close, focus management, scroll lock, and keyboard-accessible close control. Runtime/mobile gesture and focus QA remain unverified.
- [~] P4-05 Skeleton loaders: route pages are lazy-loaded and `Suspense` displays the page/product-grid skeleton fallback while route chunks load. Runtime fallback behavior remains unverified.
- [~] P4-06 PWA: standalone manifest and install prompt are retained; `vite.config.ts` now uses the required official `vite-plugin-pwa` (`VitePWA`, `generateSW`, `sw.js`, Workbox precache/navigation fallback). The custom dependency-free service-worker generator has been removed. **BLOCKED:** `vite-plugin-pwa` is declared in `package.json` but cannot be installed or added to `package-lock.json` while npm registry DNS returns `EAI_AGAIN`. Production service-worker generation, install, update, and offline navigation remain unverified.

---
## Phase 5 — Album-style Category Browser (signature)
- [~] P5-01 Embla cover-flow source integrated (`embla-carousel-react`): centred slide, `rotateY(±35°)` side cards, scale/depth, floor reflection/glow, Embla drag/swipe and controls. **BLOCKED:** package installation and lockfile refresh failed with `EAI_AGAIN registry.npmjs.org`; dependency is declared in `package.json` but is not installed or recorded in `package-lock.json`. Build/runtime behavior is therefore unverified.
- [~] P5-02 Active-category information and a three-product mini-strip update from the selected carousel category. **PARTIAL:** products remain in catalogue order; top-rated ranking is withheld because the existing ratings/review counts are mock data. Runtime interaction unverified.
- [~] P5-03 Active card expands a sleeve with category products and a category link; matching Framer Motion `layoutId` is present on the carousel cover and category page, under an app-level `LayoutGroup`. Source implemented; shared-element runtime transition unverified.
- [~] P5-04 Carousel region/slide semantics, left/right keyboard navigation, accessible controls and reduced-motion flat presentation are implemented. Keyboard and assistive-technology runtime checks remain unverified.
- [~] P5-05 Wallet-style layered category card stack implemented as the documented backup variant. It is kept behind the local `getBrowserVariant()` selector; cover-flow remains the default. Runtime verification unverified.

---
## Phase 6 — Cards, PDP, Cart
- [~] P6-01 Card gestures: long-press quick view, swipe-to-wishlist, and a reduced-motion-aware fly-to-bag overlay animation are implemented across `ProductCard.tsx`, `CartFlyToBag.tsx`, and `cart-flight.css`. Runtime gesture/animation testing remains blocked by missing dependencies/browser.
- [~] P6-02 PDP: `ProductGallery` supports pointer/touch drag-through-frame rotation when 4+ frames exist, swipe navigation, keyboard controls, pinch/double-click zoom, and a mobile sticky buy bar. **PARTIAL:** current product records contain only one gallery frame each, so the 360° viewer cannot be demonstrated until approved multi-angle product images are supplied. Product cutout/photo assets are still outstanding.
- [~] P6-03 Cart: route uses the shared bottom sheet and now includes a demo-only district-based delivery estimate. Source/static checks pass; mobile sheet and delivery calculation need runtime QA.
- [~] P6-04 Checkout: COD/bKash/Nagad are demo-only selections; Bangladesh phone validation, district selection and placeholder delivery estimate are implemented. The 64 unique district options have no division grouping or verified area/Thana/Upazila child dataset; area remains free text. Charges are demo placeholders (Dhaka BDT 70; all other districts BDT 130), not courier tariffs. Demo order details are session-memory only and are not sent to the store or persisted with customer PII. Payment processing remains out of scope. Runtime verification pending.

---
## Phase 7 — Unique features (priority order)
- [~] P7-01 **PARTIAL / hidden pending verified data:** the previous sample warranty labels and serial form are not presented to customers because product-level warranty terms and an authorised manufacturer registry have not been supplied. No warranty promise or live serial verification is claimed.
- [~] P7-02 Product enquiry links use the business-supplied WhatsApp number from `src/data/business.json` by default; `VITE_WHATSAPP_NUMBER` is an optional override. Optional Messenger URL is HTTPS/domain validated. These are customer enquiry links, not an order-management or automated messaging integration.
- [~] P7-03 "Find my gadget" quiz uses budget, use-case and brand to recommend current catalogue products. Source/static checks pass; runtime verification pending.
- [~] P7-04 Compare mode supports 2–3 products and compares sample price, specified brand, category and available specifications. Unverified rating, stock/availability and warranty fields are not displayed. Runtime verification pending.
- [~] P7-05 Predictive search includes product thumbnails, persisted recent searches, and optional voice input in Bangla (`bn-BD`) and English (`en-US`). Voice availability depends on browser support; runtime verification pending.
- [~] P7-06 EMI estimator supports selectable tenure and annual rate. It is an estimate only, not a bank offer. Runtime verification pending.
- [~] P7-07 Price-drop/back-in-stock preference and demo order timeline are session-only. No email is collected for alert signup; no email/push notifications or live courier events are sent. Demo order details are held in memory only and clear on reload to avoid persisting customer PII. Backend/notification integrations remain out of scope.

---
## Phase 8 — Performance, A11y, SEO gate
Budgets: LCP < 2.5s (4G, mid Android), initial JS ≤ 180KB gzip (currently ~135KB), CLS < 0.1, 60fps scroll.
- [~] P8-01 CSS source audit leaves `backdrop-filter` only on the fixed header and bottom tab bar; removed scrolling hero/category `filter: blur()` layers. Static audit passes; runtime frame/performance profiling remains pending.
- [ ] P8-02 Lighthouse mobile ≥ 90 perf/a11y/best-practices. **BLOCKED:** Chromium is installed, but the application cannot be built/served because required npm packages are unavailable; Lighthouse CLI is not installed. Must be measured after dependency recovery on a representative mobile profile.
- [~] P8-03 Keyboard focus, reduced-motion rules, and main/muted palette contrast were statically audited. Token contrast on the main navy background: main text 16.15:1, muted text 5.83:1. **PARTIAL:** full keyboard/assistive-technology and 3D-off runtime audit still needs browser testing.
- [~] P8-04 SEO decision: retain Vite/React SPA and generate route-specific title/description, canonical, Open Graph, Twitter metadata, business `ElectronicsStore` JSON-LD, and conservative Product JSON-LD without mock offers/ratings/reviews. Private/session routes receive noindex and are excluded from sitemap. Test fixture generated 49 route shells and 43 public sitemap entries. **PARTIAL:** canonical URLs and sitemap require the real HTTPS origin via `VITE_SITE_URL`; this is metadata-shell prerendering, not full React SSR. Production build/browser crawler verification remains pending.
- [ ] P8-05 Real-device test (mid-range Android + iPhone Safari). **BLOCKED:** physical devices are not available in this environment.

---
## Later (separate scope, not part of this UI roadmap): Backend, authentication, real payment processing, notification delivery, manufacturer serial verification and admin panel — see `PROJECT.md` phases 4–6. The admin panel is explicitly deferred and must not be added to this roadmap.

## Planned dependencies
`lenis`, `embla-carousel-react`, `vite-plugin-pwa`, `@fontsource/*`; optional lazy: `@react-three/fiber`, `@react-three/drei`. (`zustand` already added.)

## Asset dependency
3D/hero needs transparent product cutouts (WebP/PNG) or GLB models in `assets/`. Until provided, the depth system uses local CSS/icon artwork; replace via the `hero-products.ts` config when cutouts arrive.


## Notes added after Phase 1
- Phase 3 P3-02–P3-05 is implemented; P3-01 cutout asset integration remains partial and P3-06 remains optional until a GLB asset is supplied. Next: Phase 4, P4-01. Re-run install/build/browser QA before starting the next phase.
- Phase 3 Hero scroll-story and mobile Stories implementation are in place. Replace the local icon artwork with supplied transparent cutouts through `heroSlides` in `data/hero-products.ts`.
- Nav links use `NavLink`/`Link`; `.site-nav a.active` styles the current route.


---
## Production deployment preparation (r15 handoff; not a new feature phase)
- Centralized owner-supplied business identity/contact data in `src/data/business.json`; Contact page and Footer use the same source. The mobile phone and WhatsApp numbers are separate.
- Header/Footer use the central `Brand` component. `VITE_BRAND_LOGO_PATH` is an optional owner-supplied public asset path; blank configuration uses the EVER GADGET text fallback. No replacement logo is designed.
- Removed unverified catalogue review scores, stock claims, promotional badges and sample warranty labels from customer-facing product cards/PDP/compare. Sample catalogue pricing and availability are explicitly disclosed on homepage featured products, shop/category pages and PDP.
- Product/customer demo data is not stored in persistent browser storage: localStorage retains cart/wishlist/search/compare only; previous v2 persisted demo order/customer details are removed. Demo orders and alert preferences exist in page memory only.
- SEO generation uses the supplied business record and excludes mock product prices/offers/availability/ratings/reviews. Canonical URLs/sitemap are emitted only for a valid HTTPS `VITE_SITE_URL`.
- Added `docs/DEPLOYMENT.md`, `docs/PRODUCTION-AUDIT.md`, Apache `.htaccess` and static-host `_redirects`. Domain, host, DNS values and official logo remain owner inputs.


---
## Approved UI/UX refinement — r16 (no new phase or task)
- Owner-approved direction: Dark Amber palette, native-app-inspired mobile experience, preserve desktop composition.
- Central tokens updated in `src/styles/tokens.css`; mobile-only refinement is isolated in `src/styles/mobile-experience.css` and imported last.
- Header's secondary mobile navigation now uses the existing accessible BottomSheet; existing five-tab mobile navigation remains the primary mobile navigation.
- No Phase 0–8 task status is changed by this visual refinement. Dependency/build/browser gates documented in `docs/PROGRESS.md` remain authoritative.


---
## r17 — Approved Storefront Upgrade (current approved scope; 2026-12-21)

The uploaded `EVER GADGET: Storefront UI/UX, Category and Feature Upgrade` specification supersedes the r16 desktop-preservation/no-new-feature note for the explicitly listed requirements below. Do not treat this as permission to implement backend, admin, login, real payments, courier integrations or unrelated features.

### Upgrade Phase 1 — Taxonomy, data, migration and SEO
- [~] **SU-01** Create the four-main-category `src/data/taxonomy.ts` source of truth with group/type hierarchy, English/Bengali synonyms, icon keys and order; map all 24 existing products with stable explicit IDs/slugs and optional secondary types. Source implementation is present. Owner taxonomy count/master-list confirmation remains open.
- [~] **SU-02** Redirect all 12 legacy category URLs; migrate Zustand persisted state to version 4 while preserving cart/wishlist/compare; persist cart by product ID and rebuild from current catalogue; replace regex SEO extraction with structured TypeScript AST extraction. Source implementation is present. Build/prerender execution remains blocked by missing dependencies.

### Upgrade Phase 2 — Navigation, categories and search
- [~] **SU-03** Desktop mega-menu, always-visible search, four-category row, mobile Home/Categories/Search/Cart/Saved navigation, `/categories` directory, search-first `/search`, recent searches, voice controls, bilingual synonyms, typo tolerance, live suggestions and URL query. Source implementation is present; keyboard/hover and responsive browser acceptance remains unverified.

### Upgrade Phase 3 — Listings and product experience
- [~] **SU-04** URL-backed group/type/brand/price/deal filters and sort; counts and removable chips; mobile filter/sort BottomSheet; revised product cards; mobile gesture model; PDP gallery icon correction, share, related accessories/products; readable compare labels and cross-type warning; desktop compare tray. Source implementation is present; strict type/build and browser acceptance remains unverified.

### Upgrade Phase 4 — Homepage, cart and final listed fixes
- [~] **SU-05** Shorter three-category hero, four category cards, Shop by Need, Featured All+four category tabs, budget shortcuts, oldPrice-only deals, recently viewed IDs, business-data trust strip, district continuity and WhatsApp order enquiry. Source implementation is present; runtime acceptance remains unverified.

### Verification gates
- Static `npm run audit:ui`: 71/71 assertions passed after the r17 source changes.
- TypeScript syntax transpilation: 54 TS/TSX files, zero syntax diagnostics. This is not a strict typecheck.
- Structured SEO generator test: executed successfully against a temporary `dist/index.html` shell; generated 54 route metadata shells, 4 new main-category pages, 24 product pages and 12 legacy redirect shells. It identified 36 public sitemap routes; `sitemap.xml` is deferred until `VITE_SITE_URL` is configured. Temporary output was removed.
- PostCSS: 18 stylesheets parsed, zero CSS syntax errors.
- `npm install --no-audit --no-fund --fetch-retries=0 --fetch-timeout=20000` failed with `EAI_AGAIN` resolving `registry.npmjs.org` for `embla-carousel-react`; package-lock remains unchanged. Do not hand-edit lockfile.
- `npx tsc -b` and `npm run build` exit 1 because React, Framer Motion, React Router and JSX runtime modules/types are absent; no strict typecheck or Vite production build passed. No browser test at 320/390/768/1366px is claimed.
- P1-08 product photos and P3-01 transparent cutouts remain owner asset inputs; see `docs/ASSET-CHECKLIST.md`.

**Next gate:** restore registry DNS, run `npm install --no-audit --no-fund`, verify the generated lockfile, then run `npm ci`, `npx tsc -b`, `npm run build`, `npm run audit:ui` and browser journeys at the specified widths. Do not start out-of-scope work.


---
## r18 — Approved homepage interaction refinement (2026-12-21; no new phase/task)
- Replace visible arrow-symbol carousel controls with text-only `PREV` / `NEXT` labels in Hero, Featured Products and Product Gallery. Remove visible product-gallery image numbering; retain accessible labels, keyboard controls, swipe and existing navigation behavior.
- Remove the sample-catalogue alert banner from the homepage Featured Products section only. Keep truthful sample-data disclosures on relevant shop/category and product detail pages.
- Correct Featured Products rail sizing and alignment; reset scroll position when the active category tab changes.
- Make the full homepage category card navigate to its category route; retain independently clickable group chips and coming-soon enquiry links. Remove the redundant Explore Collection CTA.
- No new feature, route, dependency or product data. Existing shopping interactions remain in place.
- **r18 static verification:** `npm run audit:ui` 76/76; TypeScript syntax transpilation 54 files, zero syntax diagnostics; PostCSS 18 stylesheets, zero parse errors. `npm run build` remains blocked at TypeScript because installed React/Vite project dependencies are absent. Browser verification remains pending.


---

## r19 — Owner-requested homepage layout polish (2026-12-21)

This is a focused visual correction pass, not a new roadmap phase and not a change to existing P0–P8 task statuses.

- [x] Balance hero copy and product columns; allow hero headline lines to wrap rather than overflow their column.
- [x] Style Shop by Budget as responsive, restrained animated CTA cards.
- [x] Style Shop by Need as responsive full-card navigation tiles.
- [x] Separate and align each delivery/contact trust-strip item.
- [x] Reorganize footer into clear Explore, Help and Contact columns with aligned contact rows.
- [x] Add five static regression assertions for these homepage areas.
- [x] Run static UI audit, TS syntax transpilation and CSS parsing.
- [ ] Strict TypeScript and production build — blocked by missing dependencies; npm registry recovery remains required.
- [ ] Desktop/mobile browser visual acceptance — pending; no browser test was run.

---

## Premium UI/UX Transformation — incremental scope (r20, 2026-12-22)

This new owner brief authorizes a site-wide art-direction and interaction refinement while preserving the current Vite/React architecture, product data, routes, state and existing commerce journeys. Implementation is incremental; do not treat the first increment as a finished site-wide redesign.

### Increment 1 — Editorial motion foundation
- [x] Re-art-direct the homepage hero with existing product data and Dark Amber visual identity.
- [x] Add Framer Motion scroll-progress parallax with reduced-motion fallback.
- [x] Add desktop-only custom pointer and magnetic hero CTA.
- [x] Add progressive verified secondary-image hover and stable product visual layout IDs.
- [x] Extend static regression audit.
- [ ] Strict typecheck, production build, browser and responsive verification — blocked by missing dependencies and registry DNS.

### Next increments
1. Synchronize dependencies and lockfile; restore reproducible install, strict typecheck and production build before claiming runtime acceptance.
2. Site-wide editorial spacing/type/imagery and page transition refinement; verify all existing Cart, Wishlist, Compare, Quick View, Checkout, Order Tracking and PWA journeys.
3. Contextual navigation, morphing menu controls and predictive search interaction polish.
4. Purposeful GSAP scroll choreography for sections where it materially improves storytelling; retain Framer Motion for React state/UI interactions.
5. Optional Three.js/WebGL product presentation only after approved product models and a graceful non-WebGL fallback are available.
6. Desktop/mobile visual QA at 320, 375, 390, 430, 768 and 1366px; accessibility, reduced-motion, performance and regression tests.

**Constraints:** no fake products, no unrelated stock/AI product imagery, no backend/admin/payment scope expansion, no unnecessary dependency additions, and no production-ready claim until all verification gates pass.


## r21 — Owner screenshot feedback correction (2026-12-22)
- [x] Replace the plain desktop category link row with a four-part icon-led category rail using existing taxonomy and routes.
- [x] Correct rail proportions: 52px base height, 56px layout at 900–1100px, equal-width segments, natural long-label wrapping, active state and visible keyboard focus.
- [x] Remove generic hero kicker, adjacent line, collection slogan, `IN FOCUS` label, visual index and scroll cue.
- [x] Remove hero crosshair/ring decoration while preserving the product stage, real catalogue imagery and reduced-motion-aware parallax.
- [x] Replace the Find My Gadget sparkle icon with a functional action arrow.
- [ ] Browser screenshot acceptance at 900px, 1024px, 1366px and 390px; strict typecheck and production build remain blocked by dependency availability.

**Acceptance rule:** do not reintroduce generic technology taglines, sparkle glyphs used as decoration, ornamental dash motifs, slide counters, or labels that do not communicate product information or an actual action.


---
## r22 focused refinement (2026-12-22; no new roadmap phase)
- [x] Replace the duplicated desktop search magnifiers with one visible submit icon.
- [x] Add live desktop category/product suggestions while typing, without requiring Enter.
- [x] Improve typo tolerance for short brand terms, transposed letters, partial tokens and compact numeric model codes; retain the existing English/Bangla taxonomy and real product catalogue.
- [x] Add keyboard selection, accessible listbox state, recent-search capture and outside-click dismissal.
- [x] Rebalance footer columns, contact rows and responsive scaling for desktop/tablet/mobile.
- [~] Static search and UI assertions pass. Browser interactions, responsive screenshot review, strict TypeScript and production build remain pending dependency recovery.


## r23 — Mobile-native experience pass
- [x] Add a dedicated <=899px mobile composition layer loaded after all existing styles; keep desktop geometry unchanged.
- [x] Refine compact mobile header, menu state class, search entry and cart sizing.
- [x] Tune mobile hero typography, product stage, CTA spacing and landscape fallback.
- [x] Refine category directory rail, category cards, Shop by Need cards, product grids and swipeable featured rail.
- [x] Refine mobile catalog filter bar, PDP gallery/purchase layout, cart/checkout/forms and sticky buy bar.
- [x] Standardize 72px five-tab navigation plus safe-area inset; coordinate body, PDP sticky action and install prompt spacing.
- [x] Rework mobile footer into two link panels plus a contact panel with a narrow-screen fallback.
- [x] Add static responsive-layer assertions; preserve reduced-motion behavior and existing shopping routes/state.
- [ ] Restore npm dependencies; run strict TypeScript and production build.
- [ ] Browser/device visual acceptance at 320, 360, 390, 430 and 768px; test landscape, menu, search, product detail, cart, checkout, footer and PWA prompt.
- [ ] Run cart/wishlist/compare/quick-view/checkout/order-tracking regression on touch devices before release.
