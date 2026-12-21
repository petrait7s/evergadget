# EVER GADGET — Approved Asset Checklist (r13)

**Purpose:** close P1-08 product photography, P3-01 hero cutouts, and P6-02 multi-angle product galleries without introducing unapproved stock or synthetic product imagery.

## Asset rules
- Only use product images supplied or approved by the store/brand owner. Do not use random stock images, generated product cutouts, or remote hotlinks as final product assets.
- Product photography: WebP preferred (AVIF acceptable if the delivery pipeline and browser support are validated); square 1:1 composition; minimum 1600 × 1600 px, recommended 2000 × 2000 px; sRGB; consistent lighting, white/neutral studio background, accurate colour and model identity. Background transparency is **not** required for ordinary catalogue/gallery photographs.
- Hero cutouts: transparent WebP or PNG with a real alpha channel; minimum 1600 px long edge, recommended 2000–2400 px square canvas; full product visible with safe transparent padding; no checkerboard baked into the pixels, shadow/background can be separate only if approved.
- Multi-angle gallery: 4–8 distinct, approved views per product, including the primary view; identical crop/canvas, scale, orientation and lighting across frames. Name in sequence. These are discrete angle steps, not a claim of a smooth high-frame-count 360° spin.
- Category covers: WebP/AVIF, portrait 4:5, recommended 1200 × 1500 px; no transparency; composition must leave room for the existing overlay/title. Category icons remain the fallback when no approved cover exists.
- Preserve brand/trademark accuracy. Include source, licence/approval owner, product SKU/model, and approval date in the asset handoff.

## Product primary images and 4–8-view galleries
Each row requires one `primary.webp` plus 3–7 additional approved angles (`gallery-02.webp` through `gallery-08.webp`) for **4–8 total views**. All 24 current mock catalogue records need real product-specific assets before the catalogue can be considered production-ready. Source audit: 8 products currently contain remote Unsplash primary-image URLs (disabled by default) and 16 have empty primary-image fields; none is an approved self-hosted final asset. This checklist therefore requires 24 approved primary images plus 3–7 additional angles each (96–192 total unique gallery views across the catalogue).

| # | Product | Category | Required asset directory | Hero cutout |
|---:|---|---|---|---|
| 1 | AirPods Pro 2nd Gen | headphones | `public/img/products/airpods-pro-2nd-gen/` | **Yes** |
| 2 | Apple Watch Ultra | smartwatches | `public/img/products/apple-watch-ultra/` | **Yes** |
| 3 | Sony WH-1000XM5 | headphones | `public/img/products/sony-wh-1000xm5/` | **Yes** |
| 4 | Premium Camera | cameras | `public/img/products/premium-camera/` | No |
| 5 | Mechanical Keyboard | keyboards-mice | `public/img/products/mechanical-keyboard/` | No |
| 6 | Smartphone Pro | smartphones | `public/img/products/smartphone-pro/` | **Yes** |
| 7 | Portable Speaker | speakers | `public/img/products/portable-speaker/` | No |
| 8 | Gaming Controller | gaming | `public/img/products/gaming-controller/` | No |
| 9 | Ultrabook 14 Laptop | laptops | `public/img/products/ultrabook-14-laptop/` | No |
| 10 | Creator Laptop 16 | laptops | `public/img/products/creator-laptop-16/` | No |
| 11 | Tablet 11 | tablets | `public/img/products/tablet-11/` | No |
| 12 | Tablet Pro 13 | tablets | `public/img/products/tablet-pro-13/` | No |
| 13 | Fitness Band | smartwatches | `public/img/products/fitness-band/` | No |
| 14 | True Wireless Earbuds Lite | headphones | `public/img/products/true-wireless-earbuds-lite/` | No |
| 15 | Bluetooth Soundbar | speakers | `public/img/products/bluetooth-soundbar/` | No |
| 16 | Gaming Headset | gaming | `public/img/products/gaming-headset/` | No |
| 17 | Wireless Mouse | keyboards-mice | `public/img/products/wireless-mouse/` | No |
| 18 | Action Camera 4K | cameras | `public/img/products/action-camera-4k/` | No |
| 19 | Smart Plug 2-Pack | smart-home | `public/img/products/smart-plug-2-pack/` | No |
| 20 | Smart Security Camera | smart-home | `public/img/products/smart-security-camera/` | No |
| 21 | 20000mAh Power Bank | power | `public/img/products/20000mah-power-bank/` | No |
| 22 | 65W GaN Charger | power | `public/img/products/65w-gan-charger/` | No |
| 23 | Braided USB-C Cable | accessories | `public/img/products/braided-usb-c-cable/` | No |
| 24 | Phone Case & Screen Guard Kit | accessories | `public/img/products/phone-case-screen-guard-kit/` | No |

### Exact gallery filenames (each product)
```text
public/img/products/<product-slug>/
  primary.webp
  gallery-02.webp
  gallery-03.webp
  gallery-04.webp
  gallery-05.webp   # optional
  gallery-06.webp   # optional
  gallery-07.webp   # optional
  gallery-08.webp   # optional
  cutout.webp       # required only for the four hero products below
```
`primary.webp` is one of the 4–8 total views. Add at least three additional unique views. The source model currently combines `product.image` and `product.gallery` and de-duplicates identical paths.

## P3-01 transparent hero cutouts
| Product / hero slide | Current hero slide ID | Required path | Format | Canvas / alpha |
|---|---|---|---|---|
| AirPods Pro 2nd Gen | `audio` | `public/img/products/airpods-pro-2nd-gen/cutout.webp` | Transparent WebP or PNG | 2000 × 2000 px recommended; true alpha required |
| Apple Watch Ultra | `watch` | `public/img/products/apple-watch-ultra/cutout.webp` | Transparent WebP or PNG | 2000 × 2000 px recommended; true alpha required |
| Smartphone Pro | `phone` | `public/img/products/smartphone-pro/cutout.webp` | Transparent WebP or PNG | 2000 × 2000 px recommended; true alpha required |
| Sony WH-1000XM5 | `headphones` | `public/img/products/sony-wh-1000xm5/cutout.webp` | Transparent WebP or PNG | 2000 × 2000 px recommended; true alpha required |

All four current `heroSlides` entries have empty `image` values and render CSS/icon artwork. Do not fill these paths until the matching approved cutout is received. P3-06 GLB models are optional/deferred and are not required to close the current cutout work.

## Category cover replacements
The following seven categories currently have remote Unsplash image references in `src/data/products.ts`. Remote images are disabled by default. Supply approved local cover replacements if photographic category covers are part of the final approved asset set; the remaining five categories currently use icon fallbacks and do not block core category navigation.

| Category | Required path | Recommended format / dimensions | Transparency |
|---|---|---|---|
| Smartphones | `public/img/categories/smartphones.webp` | WebP/AVIF, 1200 × 1500 px, 4:5 portrait | No |
| Smartwatches | `public/img/categories/smartwatches.webp` | WebP/AVIF, 1200 × 1500 px, 4:5 portrait | No |
| Headphones & Earbuds | `public/img/categories/headphones.webp` | WebP/AVIF, 1200 × 1500 px, 4:5 portrait | No |
| Speakers & Audio | `public/img/categories/speakers.webp` | WebP/AVIF, 1200 × 1500 px, 4:5 portrait | No |
| Gaming Accessories | `public/img/categories/gaming.webp` | WebP/AVIF, 1200 × 1500 px, 4:5 portrait | No |
| Keyboards & Mice | `public/img/categories/keyboards-mice.webp` | WebP/AVIF, 1200 × 1500 px, 4:5 portrait | No |
| Cameras | `public/img/categories/cameras.webp` | WebP/AVIF, 1200 × 1500 px, 4:5 portrait | No |

## Intake / acceptance checklist
- [ ] Store/brand owner confirms the exact product model and approves every image.
- [ ] Product name, SKU/model, image source, licence/approval and approval date are recorded.
- [ ] Product primary image is at least 1600 × 1600 px, sRGB, accurate, and has no baked-in checkerboard/watermark.
- [ ] Every product has 4–8 unique gallery views, consistently framed and numbered.
- [ ] Four featured hero products have true-alpha transparent cutouts.
- [ ] Seven category-cover replacements are approved, or the existing icon fallback is explicitly accepted.
- [ ] Paths match the documented directory/file names and load locally with `VITE_REMOTE_IMAGES=false`.
- [ ] Build, browser image loading, responsive crop, alt text and file-size checks pass after assets are integrated.

**Current intake status (r13):** no approved product primary photos, cutouts, gallery angles, or category cover replacements are present in the r12 archive. No image assets have been fabricated or substituted.


## Official brand logo and application icon
The business owner will supply the official EVER GADGET logo later. No replacement logo is designed or bundled.
- Preferred source: SVG with a clean viewBox and transparent background; provide PNG/WebP transparent exports if needed.
- Recommended source dimensions for raster fallback: at least 1200 px wide; true alpha; sRGB.
- Place the approved file under `public/img/brand/` and set `VITE_BRAND_LOGO_PATH` to its root-relative path (for example `/img/brand/official-logo.svg`).
- Header and footer share `src/components/Brand.tsx`; do not hardcode logo images in other components.
- Replace the neutral favicon and PWA icon placeholders only after the owner approves official icon artwork and platform-safe exports (192×192, 512×512, maskable 512×512 and 180×180 Apple touch icon).
