# EVER GADGET (internal project: GadgetVerse) — Audit (2026-12-21) and r13 Fix Status

Historical baseline: React 19 + Vite 6 + TS 5.7 + Framer Motion + Tailwind v4. An earlier baseline build was reported as passed; the r13 build is currently blocked because the lockfile lacks two declared dependencies and registry DNS fails. Do not treat the historical bundle-size figures as r13 measurements.

## Bugs
| # | Finding | Status |
|---|---------|--------|
| B1 | Home Featured rail empty: category default `'All'` never matched any product | FIXED (P0) |
| B2 | Header search ignored on `/shop` | FIXED (P0) |
| B3 | No scroll reset on route change; `/#anchor` links did full reloads | FIXED (P0, `ScrollToTop` + router `Link`) |
| B4 | Cart/wishlist lost on refresh | FIXED (P0, Zustand + persist, key `gadgetverse-store-v1`) |
| B5 | `alert()` for checkout/newsletter | FIXED (inline status messages) |
| B6 | Dead `#footer` links, 404 used `<a href="/">` | FIXED (`/info/:slug` pages, `Link`) |
| B7 | No product detail route, no real checkout | FIXED v1 (P1: PDP + checkout UI). Polish in Phase 6; real orders in backend phase |

## Mobile / app-feel
| # | Finding | Status |
|---|---------|--------|
| M1 | `100vh` (6x) caused URL-bar jump | FIXED → `100dvh` |
| M2 | No safe-area / `viewport-fit=cover` | FIXED (basic; bottom-bar safe-area comes with Phase 4) |
| M3 | No manifest/icons/favicon | PARTIAL (manifest/icons present; official `vite-plugin-pwa` configured in source; install/worker/offline verification blocked by dependency recovery) |
| M4 | Framer Motion ignored reduced-motion | FIXED (`MotionConfig reducedMotion="user"`) |
| M5 | 22x `backdrop-filter`, 24x `blur` | STATIC CHECK PASSED: only header and mobile tab bar use `backdrop-filter`; browser profiling remains pending |
| M6 | No bottom tab bar, sheets, page transitions | IMPLEMENTED IN SOURCE (P4); runtime/browser verification pending |

## Code health
| # | Finding | Status |
|---|---------|--------|
| C1 | 4,288-line CSS, 277 `!important`, header block redeclared 66x | FIXED (P1): ~900 lines of token-based CSS in `src/styles/`, 1 intentional `!important` |
| C2 | Backup files in `src/` (3 CSS ~111KB, 3 TSX) | FIXED (deleted) |
| C3 | Tailwind v4 installed but unused | DECIDED: kept for `@theme` tokens (`tokens.css`); utility classes not used so far |
| C4 | State prop-drilled from `App.tsx` | FIXED (P1-05) |

## Design / data
| # | Finding | Status |
|---|---------|--------|
| D1 | Spec = orange+graphite, code = navy/blue | RESOLVED: user chose **Midnight Navy + Electric Blue** as final (Phase 2) |
| D2 | 15 external Unsplash image URL references remain in mock catalogue data, with some reused | MITIGATED: all external image URLs are OFF by default; r13 allows approved local paths while remote loading remains opt-in; approved product photography/cutouts still needed (P1-08) |
| D3 | Product model lacks slug, brand, variants, stock, gallery, specs, warranty | FIXED except `variants` (P1-07) |
| D4 | 6 categories vs 12 in spec | FIXED (12 categories) |
| D5 | No transparent product cutouts / GLB for 3D hero | OPEN — asset dependency (see PROGRESS.md) |
| D6 | Vite SPA hurts SEO/share previews for product pages | PARTIAL: route-specific metadata shells and Product JSON-LD are source-tested; canonical URLs/sitemap require a real site URL; not full SSR and not production/browser verified |


## r13 release stabilization findings
| Finding | Exact result | Status |
|---|---|---|
| R1 | `package.json` declares `embla-carousel-react@^8.6.0` and `vite-plugin-pwa@^2.0.0`; both are absent from lockfile root dependencies and package records. | BLOCKED: npm registry DNS returns `EAI_AGAIN`; offline metadata returns `ENOTCACHED`. |
| R2 | `npm ci`, `npx tsc -b`, `npm run build` | NOT PASSED: install fails at registry lookup; type/build fail due missing dependencies/types. |
| R3 | Local image gating previously tied local assets to `VITE_REMOTE_IMAGES`. | FIXED in r13: local/self-hosted paths allowed; all remote image URLs remain opt-in. |
| R4 | Checkout district/area and courier rates | PARTIAL: 64 district names checked; no area/upazila/thana dataset or verified courier rate card. |
| R5 | Payments, courier, warranty and notifications | DEMO/UI ONLY: no credentials, live APIs, webhooks or manufacturer registry. |
| R6 | Browser journeys / Lighthouse | BLOCKED: Chromium and Playwright exist, but Vite cannot run (`vite: not found`); Lighthouse CLI absent. |


## 2026-12-21 — Homepage visual restraint pass
- Removed decorative hero labels, floating badges/icons, ghost wordmark, orbital/halo/reflection graphics, scroll/progress/number indicators and motion prompt from actual JSX/data/CSS.
- Removed the generic featured-section eyebrow and swipe micro-copy; removed the lower homepage promo ornament/slogan and category-card micro-labels, duplicate decorative numbers and floor/reflection layers. Kept real navigation controls, product filtering, featured product links and both hero CTAs.
- Hero now uses catalogue ProductImage and restrained layout styling. No approved product photography is present, so neutral catalogue fallback art remains until approved assets arrive.
- `npm run audit:ui`: 48/48 passed. `npm ci`, TypeScript and production build remain blocked by npm registry DNS failure and absent dependencies. Browser review not performed.


## r15 — Production preparation audit
See `docs/PRODUCTION-AUDIT.md` for the full production checklist and owner inputs. Key outcomes:
- Owner-supplied business data is centralized in `src/data/business.json`; Contact and Footer use the official mobile, separate WhatsApp, email, address and TikTok details. The address link is a search URL, not fabricated coordinates.
- Header/Footer share `Brand.tsx` and optional `VITE_BRAND_LOGO_PATH`. No official logo was supplied; the previous lightning mark was removed from brand rendering and app icons are neutral placeholders.
- Removed mock review scores, stock assertions, promotional badges and unverified warranty claims from customer-facing product views. Sample catalogue pricing/availability is disclosed.
- Demo customer PII, orders and alert preferences are not persisted to localStorage; the old v2 storage key is cleared. Product alert form no longer collects email.
- Product JSON-LD omits offers, prices, availability, ratings and reviews. ElectronicsStore JSON-LD uses only the supplied business data. No aggregateRating, geo coordinates or invented branches.
- Route SEO includes titles/descriptions, Open Graph/Twitter metadata, canonical URLs only for valid HTTPS `VITE_SITE_URL`, noindex for session routes, robots rules and a public-only sitemap.
- Apache `.htaccess`, Netlify-compatible `_redirects`, and compatible-host `_headers` files added. Deployment instructions are in `docs/DEPLOYMENT.md`.
- `npm ci` and `npm install` remain blocked by `EAI_AGAIN registry.npmjs.org`; the lockfile still lacks Embla and vite-plugin-pwa. `npx tsc -b`/`npm run build` are not successful because dependencies are missing. Static audit passed 58/58; TS syntax transpilation 49 files; CSS parsing 17 files; SEO fixture 49 shells / 43 public sitemap entries. No browser/Lighthouse/PWA runtime pass is claimed.


## r16 — Dark Amber and mobile-native UI/UX refinement
- Owner approved Dark Amber palette, native-app-inspired mobile experience and preservation of desktop layout.
- Current palette is centralized in `src/styles/tokens.css`; mobile overrides are isolated in `src/styles/mobile-experience.css` and imported last.
- Existing mobile tab navigation is retained. The secondary hamburger navigation now uses the existing accessible BottomSheet; search receives a fixed mobile panel treatment.
- Mobile layout refinement covers header, sections/rails, product cards, product detail/gallery, cart/checkout, compare/quiz, sheets, touch sizing and safe-area spacing. Desktop layout is not restructured.
- `npm run audit:ui`: 66/66 passed. TypeScript syntax transpilation: 49 files / zero syntax diagnostics. PostCSS: 18 stylesheets / zero parse errors. Text contrast: 17.73:1 primary, 5.56:1 muted against main background.
- `npm install` remains blocked by `EAI_AGAIN registry.npmjs.org`; package-lock remains unchanged. Strict TypeScript and production build remain blocked by absent dependencies. No browser/mobile visual verification is claimed.


## r17 — Approved Storefront Upgrade implementation audit (2026-12-21)
- Re-audited the r16 source and implemented the owner-approved four-phase storefront upgrade without rebuilding the app or adding dependencies.
- The 24 catalogue products retain their original IDs and slugs and now use explicit main/group/type taxonomy fields. A TypeScript-AST data check confirmed 24 products, unique IDs/slugs, four categories, 55 unique types and no invalid category/group/type/secondary-type mappings; all 24 prior slugs/order were checked against r16. Four main categories are implemented. The supplied text's 52-type statement conflicts with the 55 distinct product-type entries enumerated in the four-category list; the separate nine-main-category owner list was not in the archive. Five starred types remain owner-confirmation inputs.
- Zustand persist version 4 migrates v3 cart objects/wishlist/compare state, stores cart product IDs/quantities and rebuilds against the current catalogue. Recently viewed persists product IDs only; selected district is persisted without address/phone/customer details.
- Desktop mega-menu/search/category row, mobile app-style navigation, category directory, full-page search with Bengali/English voice/synonyms, URL-backed query/filters/sort, listing facets, product card changes, product detail/share/related items, comparison tray, homepage sections, cart district continuity and WhatsApp enquiry are implemented in source.
- Old category coverflow and wallet variant were removed; product images use local approved-asset paths with named placeholders. No remote stock imagery was retained in the catalogue data.
- `npm run audit:ui`: 71/71 passed. TypeScript syntax transpilation: 54 TS/TSX files, zero syntax diagnostics. PostCSS: 18 stylesheets, zero parse errors.
- Dependency installation failed with `EAI_AGAIN` resolving `registry.npmjs.org` for `embla-carousel-react`; `npm ci` timed out once and failed with the same DNS error on a short retry. `package-lock.json` remains unchanged; no successful dependency install. Strict `npx tsc -b` and production build exit 1 because React, Framer Motion, React Router and JSX runtime packages/types are absent. `npm ci` timed out once and then failed with the same DNS error. The AST SEO generator was separately executed against a temporary HTML shell and produced 54 route metadata shells and identified 36 public sitemap routes; actual `sitemap.xml` generation remains deferred until `VITE_SITE_URL` is configured. No browser, Lighthouse or responsive runtime test is claimed.
- Owner assets still outstanding: 24 product primary images and 3–7 additional gallery views each; three transparent hero cutouts for Sony WH-1000XM5, Ultrabook 14 Laptop and Smart Security Camera; official brand logo/icon exports.


## r19 — Homepage layout findings and corrections (2026-12-21)

- Screenshot review found the hero headline could remain on one unbreakable line inside a two-column grid, producing clipping and an apparent unbalanced composition. The copy and visual columns are now explicit and balanced; headline lines wrap naturally and mobile uses one column.
- Shop by Budget and Shop by Need lacked dedicated component styling, so links rendered as plain text rather than intentional controls. Added restrained card layouts, responsive grids, visible CTAs and reduced-motion behavior.
- The trust strip had no complete item layout, causing icon/title/detail content to run together. Added distinct icon and copy columns per item.
- Footer links and contact details lacked a consistent rhythm. Added semantic navigation groups, aligned icon/text contact rows, consistent column gaps and responsive collapse.
- Static validation: 81/81 UI assertions passed; 54 TS/TSX syntax files transpiled without syntax diagnostics; 18 CSS stylesheets parsed without errors.
- Strict typecheck/build and browser testing remain unverified because project dependencies are not installed; do not mark release verification complete.


## r21 — Screenshot-driven design correction (2026-12-22)
- Replaced the plain desktop category row with an icon-led four-segment navigation rail. Existing taxonomy labels/routes remain intact. Row height is 56px by default and 58px at 900–1100px; the four segments remain equal-width, with responsive icon/padding values, natural label wrapping, active underline and keyboard focus.
- Removed the generic `TECHNOLOGY, CONSIDERED` kicker, adjacent line, `CURATED TECHNOLOGY` footnote, `IN FOCUS` caption label, decorative slide index, scroll cue, hero grid/crosshair and concentric ring. Retained the product headline, description, product name, real catalogue image, CTA links and functional PREV/NEXT controls.
- Replaced the Find My Gadget sparkle icon with a right-arrow action icon. No product data, routes, store state or shopping flow was modified.
- `npm run audit:ui`: **90/90 passed**. TypeScript syntax transpilation: **55 TS/TSX files, zero syntax diagnostics**. PostCSS: **18/18 stylesheets parsed**.
- `npm run build` remains blocked at `tsc -b` because required dependencies and React typings are absent. No production build, browser screenshot, mobile visual test or Lighthouse pass is claimed.


## r22 screenshot follow-up — header search and footer
- The prior inline desktop form rendered a magnifier at both the leading edge and submit button. r22 replaces it with one dedicated component and one visible submit icon.
- Desktop typeahead now shows real product/category matches while typing. Shared search logic supports partial tokens, fuzzy edits, transposed characters, compact model-code entry and existing Bangla synonyms.
- Keyboard navigation and listbox state are included; the actual browser interaction still needs acceptance testing.
- Footer layout now uses balanced columns, larger readable link/contact sizing and dedicated tablet/mobile arrangements.
- `npm run audit:ui` passes 95/95. No browser/device QA, strict typecheck or production build is claimed until dependencies are installed.


## r23 mobile-native implementation check (2026-12-22)
- Static UI audit: **102/102 passed**.
- TypeScript syntax transpilation: **56/56 TS/TSX files**, zero syntax diagnostics; this is not a strict typecheck.
- PostCSS: **20/20 stylesheets** parsed without errors.
- `npm ci --offline`: blocked by uncached `embla-carousel-react`; online `npm ci` timed out while npm registry DNS returned `EAI_AGAIN`.
- `npm run build`: blocked at `tsc -b` because project dependencies and React typings are absent.
- Browser/responsive and end-to-end checks: not run; no runtime screenshot or production build is claimed.
