# EVER GADGET — Production Readiness Audit (r15)

**Audit baseline:** r14 source ZIP  
**Date:** 2026-12-21  
**Result:** Deployment preparation implemented; production release remains blocked pending dependency lockfile recovery, build verification and owner-supplied catalogue/business assets.

## Verified from source/configuration

- The supplied r14 ZIP passed its ZIP integrity test and contained 91 files.
- Business contact details are centralized in `src/data/business.json` and rendered by the Contact page and Footer.
- Mobile and WhatsApp numbers are distinct and have separate `tel:` / `wa.me` links.
- TikTok links to the supplied official profile. The address links to a Google Maps search query, not fabricated coordinates.
- Header/Footer use one `Brand` component and optional `VITE_BRAND_LOGO_PATH`; text fallback is used when no owner logo is configured.
- The old lightning symbol is not presented as the permanent brand logo; current favicon/PWA images are neutral navy placeholders pending official assets.
- Product cards/PDP no longer show the mock review scores, stock counts or fabricated badge labels. Warranty category claims are not rendered pending product-level confirmation.
- Catalogue prices and availability are labelled as sample data in the homepage featured section, shop/category pages and product detail pages.
- Product JSON-LD contains product identity/category and a known brand only; it omits mock price, offers, availability, ratings and reviews. The supplied 100% recommend / 8-review figure is displayed on Contact with an explicit owner-supplied qualifier, but is not used as aggregate-rating structured data until its source/platform is confirmed.
- ElectronicsStore structured data uses only the supplied name, mobile, email, postal address, opening hours and TikTok profile. No coordinates, aggregate rating or invented branch is included.
- Canonical URLs and sitemap generation require a valid HTTPS origin in `VITE_SITE_URL`; invalid URLs are rejected.
- SEO shells include title, description, Open Graph and Twitter metadata. Private/session routes receive `noindex,nofollow`; sitemap excludes them.
- `robots.txt` excludes search, wishlist, cart, checkout, compare and order routes. A sitemap reference is added only when the production origin is configured.
- Apache `.htaccess`, Netlify-compatible `_redirects` and compatible-host `_headers` files are included for static hosting.
- Product image helper blocks data/blob/javascript/protocol-relative URLs and only permits HTTPS Unsplash URLs when remote images are explicitly enabled. Local root-relative paths remain permitted.
- WhatsApp number override is digits-only; optional Messenger URLs are restricted to HTTPS Facebook/m.me destinations.
- External links opened in new tabs use `rel="noopener noreferrer"`.
- Zustand persistence no longer writes demo customer names, phone numbers, addresses, order details or alert preferences to localStorage. The previous `gadgetverse-store-v2` key is removed after hydration. Demo order details remain in memory for the current page session only.
- No backend, admin panel, real payment processing, courier integration, manufacturer warranty validation or notification service has been introduced.

## Dependency and build status

`package.json` declares 18 direct dependencies/devDependencies. `package-lock.json` root metadata has 16 and is missing:
- `embla-carousel-react@^8.6.0`
- `vite-plugin-pwa@^2.0.0`

`npm ci --no-audit --no-fund` was attempted during this audit and failed with:
`npm ERR! code EAI_AGAIN` while resolving `registry.npmjs.org` for `embla-carousel-react`.

No lockfile entries were fabricated. `npm install` must run after registry DNS is restored, followed by `npm ci`, `npx tsc -b`, `npm run build`, and `npm run audit:ui`.

## Runtime/browser status

No application browser journey, PWA installation/offline test, Lighthouse run, or production hosting test is claimed. Dependencies could not be installed; `npm run dev -- --host 127.0.0.1` exits 127 with `vite: Permission denied` from the incomplete install shim. Chromium and Playwright are available but could not test an app that did not start. The SEO shell generator was tested against a temporary build shell: 49 route metadata shells, 43 public sitemap entries, and conditional robots sitemap output were generated. Product JSON-LD was checked to contain no offers; business JSON-LD was checked for the supplied store identity.

## Owner inputs still required

- Purchased domain and hosting provider's exact DNS targets.
- Official logo and favicon/PWA artwork.
- Genuine product models, current prices, sale prices, stock and specifications.
- Approved product photography, 4–8 gallery views for each of 24 products, four transparent hero cutouts, and optional seven category covers.
- Verified product-specific warranty terms and approved return/replacement policy.
- Verified delivery coverage, rates and timings, plus district-to-area/Thana/Upazila mapping if structured selection is required.
- Source URL/platform for the owner-supplied 100% recommendation / 8-review figure before making a verified review or aggregate-rating claim.
- Optional official Messenger page URL.
- Separate future decision for backend orders, inventory, payment gateway, notifications, courier tracking and warranty registry.

## Release decision

**Not production-ready yet.** Source-level deployment preparation is complete for the current frontend scope, but the package lockfile is stale and the build cannot be verified. Mock catalogue data must be replaced/approved before accepting real orders. The admin panel remains deferred.
