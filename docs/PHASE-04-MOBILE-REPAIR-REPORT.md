# EVER GADGET r24 — Mobile repair report

## Baseline and constraints

- Baseline: the supplied r23 ZIP source.
- Existing React/Vite architecture, routes, taxonomy, product records, Zustand state and search logic were retained.
- Dark Amber tokens and all existing runtime dependencies were retained. No runtime dependency was added.
- Desktop layout rules at 900px and above were not intentionally changed; the responsive stylesheet additions are scoped to max-width: 899px. Product placeholder icon selection and consistent CTA wording are shared component corrections.

## Implemented

1. Restored a separate mobile header visibility rule. At mobile widths the desktop category mega menu, desktop search, utility links and category row are hidden; the mobile row is menu, brand, search trigger and bag. The wordmark receives a fixed readable width at 320–360px; at 340px and below the search trigger becomes icon-only while retaining its accessible label.
2. Reworked product placeholders so the icon and ring are independently centered and the product label is positioned at the bottom. Product icon selection follows type → group → category. `CategoryIcon` maps every icon token currently used in `taxonomy.ts`.
3. Removed the duplicate product name from the hero placeholder; the hero caption remains the single visible product name.
4. Changed `/cart` from a mobile portal sheet to a normal full-page route, leaving the cart state and quantity/update/remove/checkout logic unchanged. The mobile tab bar remains available.
5. Shortened both search placeholders to “Search products”.
6. Standardized product add CTAs to “Add to cart”.
7. Corrected the mobile Filter/Sort sticky offset when the header is hidden, reserved page-end room for the product sticky purchase bar, raised mobile body copy to 14px, key microcopy to 11px, and touch controls to at least 44px.
8. Removed 499 exact repeated top-level blocks from `storefront-upgrade.css`. The stylesheet reduced from 1,412 lines / 104,526 bytes to 615 lines / 36,979 bytes. Exact duplicate rules were identified by a brace-aware parser; unique blocks and their order were retained.

## Verification actually run

- `npm run audit:ui`: **117/117 passed** after r24 assertions were added.
- TypeScript/TSX transpile syntax: **56 files, 0 syntax diagnostics**. This is a syntax-only pass, not a semantic typecheck.
- PostCSS parse: **20 CSS files, 0 parse errors**.
- JavaScript syntax: `node --check` passed for `scripts/audit-ui.mjs` and `scripts/audit-mobile-browser.mjs`.
- Taxonomy icon coverage: all distinct icon keys in `taxonomy.ts` have entries in `CategoryIcon.tsx`.
- No `Add to bag` CTA remains in active source.
- No new runtime dependency was introduced.

## Blocked / not verified in this environment

- `npm install` was attempted first and retried with zero retries. Both attempts failed fetching `embla-carousel-react` from `registry.npmjs.org` with `EAI_AGAIN` (DNS resolution). No valid `node_modules` tree was installed.
- `npm run build` was attempted. It stopped in `tsc -b` because React, React DOM, Framer Motion, React Router, Lucide, Zustand, Vite and related installed package/type modules were absent after the failed install. The Vite production build and prerender step therefore did not run.
- Real-browser route checks at 320, 360, 390, 430, 768 and 1366px were not completed. The system Chromium headless process also timed out even on `about:blank` in this execution environment.
- Before/after full-storefront screenshots were not generated; no screenshot is presented as a real application render.

## Browser regression runner added

After dependencies are available and `npm run build` succeeds, run:

```bash
npm run audit:ui
npm run audit:mobile-browser
```

The browser runner uses Chromium DevTools Protocol without adding a browser automation dependency. It covers home, shop, category, categories, search, product, cart, checkout and wishlist at the requested widths; opens the mobile menu; checks horizontal overflow, mobile header visibility, 320px wordmark clipping, cart page mode, sticky buy/tab collision and JavaScript errors. It also scrolls the shop route to check the Filter/Sort sticky offset. It saves actual rendered home screenshots at 390px and 1366px plus a JSON report under `artifacts/mobile-browser/`. To capture before/after screenshots, start the original r23 preview on port 4172 and run with `EVER_GADGET_BASELINE_URL=http://127.0.0.1:4172 npm run audit:mobile-browser`; the script captures both versions.
