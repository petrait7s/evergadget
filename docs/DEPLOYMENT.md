# EVER GADGET — Production Deployment Guide

This guide prepares the existing Vite + React storefront for a root-domain static deployment. It does not create backend services, an admin panel or live payment processing.

## Before launch: owner-supplied items

1. Purchase the domain and static-compatible hosting.
2. Confirm the exact live product catalogue: product names/models, brands, specifications, genuine current prices, sale prices (if any), and stock/availability.
3. Supply approved product photos, 4–8 gallery views per product, the four hero cutouts and optional category covers listed in `ASSET-CHECKLIST.md`.
4. Supply the official logo file and confirm the public path. The current site uses a text fallback and neutral blank app icons; no replacement logo is included.
5. Confirm the store's return, replacement and warranty terms. Per-product warranty status must be verified before being displayed.
6. Confirm whether the supplied customer recommendation figure (100% recommend, 8 reviews) may be published and provide its public source URL/platform. It is not currently emitted as structured review data.
7. Confirm delivery coverage, service areas, courier rates and timing. The existing delivery estimates are placeholders.
8. Decide separately whether backend order processing, payment gateway, inventory, notifications, manufacturer warranty lookup or courier tracking will be commissioned. These are not included in this frontend.

## 1. Build locally

Requirements: Node.js 22 LTS and npm 10+.

The current `package.json` declares `embla-carousel-react` and `vite-plugin-pwa`, but the supplied `package-lock.json` does not contain either dependency. The lockfile must be synchronized before `npm ci` can work.

```bash
npm install --no-audit --no-fund
npm ci --no-audit --no-fund
npx tsc -b
npm run build
npm run audit:ui
```

Do not hand-edit the lockfile. If npm reports `EAI_AGAIN` or another registry/DNS failure, restore registry access and repeat from `npm install`.

## 2. Configure production environment

Copy `.env.example` to `.env.production` (or configure the same values in the hosting build environment).

| Variable | Required | Value |
|---|---|---|
| `VITE_SITE_URL` | Required for production canonical URLs and sitemap | Actual HTTPS origin only, e.g. `https://your-purchased-domain.tld`; no path or trailing route |
| `VITE_BRAND_LOGO_PATH` | Optional | Owner-supplied logo file under `public/`, e.g. `/img/brand/official-logo.svg`; leave blank for text fallback |
| `VITE_WHATSAPP_NUMBER` | Optional override | International digits only; if blank, the supplied business WhatsApp number in `src/data/business.json` is used |
| `VITE_MESSENGER_URL` | Optional | Actual HTTPS `m.me` or Facebook page URL; invalid/non-HTTPS values are ignored |
| `VITE_REMOTE_IMAGES` | Optional | Keep `false` unless the owner explicitly approves the remaining Unsplash references; only HTTPS `images.unsplash.com` URLs can be enabled |

All `VITE_*` values are public in the client bundle. Never place passwords, private API keys, access tokens or credentials in them.

`VITE_SITE_URL` must be the production domain origin. The build's SEO generator rejects non-HTTPS URLs and URLs containing paths, queries, credentials or fragments. Until the domain exists, leave it blank; canonical links and `sitemap.xml` are then intentionally omitted.

## 3. Build output

The production build writes static files to `dist/`. It includes:

- Vite-hashed JavaScript/CSS and local fonts.
- Root `index.html` and route-specific metadata shells.
- `manifest.webmanifest`, generated `sw.js` and Workbox runtime where PWA dependency installation succeeds.
- `robots.txt`; a `Sitemap:` line is appended only when `VITE_SITE_URL` is configured.
- `sitemap.xml` when a valid production origin is configured.
- Apache `.htaccess` and Netlify/Cloudflare Pages `_redirects` fallback files copied from `public/`.

Do not upload the source ZIP or the `public/` directory alone. Upload the **contents of `dist/`**.

## 4. Apache / cPanel static hosting

1. In the hosting panel, connect the purchased domain to its document root (commonly `public_html/`).
2. Issue and activate the host's SSL/TLS certificate.
3. Build with the real `VITE_SITE_URL`.
4. Upload every file and folder inside `dist/` into the domain document root, including the hidden `.htaccess` file.
5. Ensure Apache `mod_rewrite` and `mod_headers` are enabled and `.htaccess` overrides are permitted.
6. After HTTPS is confirmed, enable the host's Force HTTPS option.
7. Open the homepage, then paste a nested URL such as `/info/contact` or `/product/airpods-pro-2nd-gen` directly into a new tab and refresh it.

The supplied `.htaccess` serves existing SEO route shells/files first and falls back to `index.html` for React routes. It disables directory listings and adds conservative security/cache headers. It does not force HTTPS before a certificate exists.

## 5. Netlify / Cloudflare Pages and other static hosts

The included `public/_redirects` file provides `/* /index.html 200` fallback for platforms that support the Netlify redirects format. `public/_headers` provides conservative security headers and cache policy on hosts that support that file format. Platforms with a different routing configuration should be set to serve existing files first and rewrite unknown application routes to `/index.html`.

Configure the same environment variables in the host's build settings, then run:

```bash
npm ci
npm run build
```

Publish `dist/` as the output directory. The domain must point to the host's supplied DNS records; use the exact A/AAAA/CNAME or nameserver values supplied by that host. Do not guess DNS targets.

## 6. Domain and HTTPS

- Add the custom domain in the hosting provider first.
- Copy the DNS records exactly as shown by that provider.
- Wait for DNS to resolve and the host to issue its TLS certificate.
- Verify `https://your-domain/` and a nested route.
- Set `VITE_SITE_URL` to that exact HTTPS origin and rebuild/redeploy.
- Confirm `https://your-domain/robots.txt` and `https://your-domain/sitemap.xml`.

No real domain or hosting provider has been selected, so no DNS record values are included.

## 7. Operational boundaries

This is currently a frontend storefront with an r25 Supabase database-foundation migration prepared but not yet connected to the deployed app. The current checkout is a local demo and does not send an order to the business. COD/bKash/Nagad selections do not create a payment or a fulfilment request. Cart data is browser-persisted; demo order details and alert preferences are session-only and are not stored in localStorage. No live frontend-to-backend connection, live inventory, payment gateway, courier API, email/push service, manufacturer warranty registry or admin panel is connected. See `R25-BACKEND-FOUNDATION.md` for the database migration and single-admin provisioning steps.

Do not accept real customer payments or rely on the demo checkout as an order-management system. Use the phone, email or WhatsApp enquiry links until separately approved backend services are commissioned.

## 8. Logo replacement later

Place the owner-approved logo under `public/` and set `VITE_BRAND_LOGO_PATH` to its root-relative path. Header and footer both use the central `Brand` component. Leave the variable blank to use the accessible EVER GADGET text fallback. Update the favicon and PWA icons only after the official brand asset is supplied.
