# EVER GADGET — Setup and recovery

Internal project folder/package name remains `GadgetVerse`. Customer-facing brand is EVER GADGET.

## Requirements
- Node.js 22 LTS (the current toolchain uses Vite 6; the PWA plugin requires Node 20.19+).
- npm 10 or newer.

## First dependency recovery
The current `package.json` declares `embla-carousel-react@^8.6.0` and `vite-plugin-pwa@^2.0.0`, but the supplied `package-lock.json` predates both declarations and contains neither package record; its Embla core/reactive-utils and Workbox build/window dependency records are also absent. The r15 production preparation attempt again confirmed npm registry DNS failure (`EAI_AGAIN registry.npmjs.org`). Do not treat the current lockfile as synchronized or run a production release from it. Once registry DNS is available, run from the project root:

```bash
npm install --no-audit --no-fund
npm ci --no-audit --no-fund
npx tsc -b
npm run build
npm run audit:ui
```

`npm install` is required first to update the lockfile honestly. `npm ci` then validates reproducible installation. Do not hand-edit package-lock metadata. The repository currently has no `lint` or `test` script; `npm run audit:ui` is the available dependency-free static UI audit.

## Environment
Copy `.env.example` to `.env` and configure only values that are actually available:

```bash
cp .env.example .env
```

- `VITE_SITE_URL`: real deployed origin; enables canonical links and `sitemap.xml` generation. Do not leave the example value in production.
- `VITE_WHATSAPP_NUMBER`: optional override in international digits without `+` or spaces. If unset, the official business WhatsApp number in `src/data/business.json` is used.
- `VITE_MESSENGER_URL`: optional actual HTTPS `m.me` or Facebook page URL. Invalid/non-HTTPS values are ignored.
- `VITE_REMOTE_IMAGES`: allows only HTTPS `images.unsplash.com` URLs when explicitly set to `true`; keep `false` by default. Local root-relative/self-hosted paths load regardless.

- `VITE_BRAND_LOGO_PATH`: optional owner-supplied logo path under `public/`; leave blank for the accessible text fallback.

See `docs/DEPLOYMENT.md` for domain, HTTPS, static hosting, Apache/cPanel and DNS instructions.

## Run locally
```bash
npm run dev
```

## Production build and preview
```bash
npm run build
npm run preview
```

After dependencies are installed and the lockfile is synchronized, the build runs `tsc -b`, Vite production bundling, PWA service-worker generation through `vite-plugin-pwa`, and the SEO route-shell generator. The SEO script creates metadata HTML shells for the homepage, static pages, 12 categories and current product catalogue. Configure `VITE_SITE_URL` to generate canonical URLs and a sitemap.

## Current functional boundaries
- Checkout is a UI/demo flow. bKash/Nagad options do not collect payment. District-based delivery charges are placeholders (Dhaka BDT 70; other districts BDT 130), not verified courier rates; area/Thana is free text because no verified child-area dataset is supplied.
- Demo order details and alert preferences exist only in page memory and clear on reload; customer names, phone numbers, addresses and alert data are not persisted to localStorage. No courier, email or push service is connected.
- Customer-facing warranty labels/serial checks are withheld until product-specific warranty terms and an authorised manufacturer registry are supplied.
- Product imagery remains mock/remote references or icon fallback until approved assets are supplied; see `docs/ASSET-CHECKLIST.md`. The 24 mock catalogue products require approved primary images and 4–8 total gallery views each; four featured products also require transparent hero cutouts. Optional GLB models are not present.
- The admin panel and backend/auth/payment implementation are separate, explicitly deferred work.


## r25 Supabase backend foundation

The Supabase migration and single-admin setup instructions are documented in [`R25-BACKEND-FOUNDATION.md`](R25-BACKEND-FOUNDATION.md). Apply the migration with `npx supabase db push` after linking the owner-created project. Do not add service-role keys or database passwords to `.env` files committed to Git. The frontend does not connect to Supabase until the subsequent integration phase.
