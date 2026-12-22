# EVER GADGET — Approved Asset Checklist (r17 storefront upgrade)

**Purpose:** close P1-08 product photography and P3-01 hero cutout assets without introducing unapproved stock, synthetic or remote product imagery.

## Asset rules
- Use only product photos supplied or approved by the store/brand owner. No random stock images, generated cutouts or remote hotlinks are final assets.
- Product/gallery photography: WebP preferred (AVIF only after delivery/browser support is verified); square 1:1; minimum 1600 × 1600 px, recommended 2000 × 2000 px; sRGB; accurate model/colour; consistent studio lighting. Transparency is not required.
- Hero cutouts: transparent WebP or PNG with a real alpha channel; recommended 2000 × 2000 px, full product visible with transparent padding; no baked checkerboard. No cutout is currently supplied.
- Each product needs 4–8 distinct approved views total: `primary.webp` plus 3–7 additional views. Keep identical scale, crop, orientation and lighting. These are discrete angles, not a promise of smooth high-frame-rate 360° video.
- The source uses `/img/products/<product-slug>/primary.webp` and `gallery-02.webp` through `gallery-08.webp`. If a file is absent, the UI intentionally falls back to a labelled category placeholder.
- Category cards use the first available product image in the relevant main category; separate category-cover assets are not currently required.
- Record image source, licence/approval owner, exact model/SKU and approval date. Preserve trademark accuracy.

## Product primary images and 4–8-view galleries

All 24 current mock catalogue records require approved local product photography before production. Each product needs one primary image plus at least three additional unique gallery views (4 total minimum; 8 maximum). That is **24 primary images plus 72–168 additional views (96–192 total image files)**.

| # | Product | Main category | Group | Product type | Asset directory |
|---:|---|---|---|---|---|
| 1 | AirPods Pro 2nd Gen | Mobile & Audio | Earphones & Headphones | TWS Earbuds | `public/img/products/airpods-pro-2nd-gen/` |
| 2 | Apple Watch Ultra | Smart Devices & Security | Wearables | Smart Watches | `public/img/products/apple-watch-ultra/` |
| 3 | Sony WH-1000XM5 | Mobile & Audio | Earphones & Headphones | Wireless Headphones | `public/img/products/sony-wh-1000xm5/` |
| 4 | Premium Camera | Smart Devices & Security | Cameras | Digital & Action Cameras* | `public/img/products/premium-camera/` |
| 5 | Mechanical Keyboard | Computer & Gaming | Input & Peripherals | Keyboard & Mouse | `public/img/products/mechanical-keyboard/` |
| 6 | Smartphone Pro | Mobile & Audio | Phones & Tablets | Smartphones* | `public/img/products/smartphone-pro/` |
| 7 | Portable Speaker | Mobile & Audio | Speakers & Microphones | Bluetooth Speakers | `public/img/products/portable-speaker/` |
| 8 | Gaming Controller | Computer & Gaming | Gaming Gear | Gaming Controllers | `public/img/products/gaming-controller/` |
| 9 | Ultrabook 14 Laptop | Computer & Gaming | Computers | Laptops* | `public/img/products/ultrabook-14-laptop/` |
| 10 | Creator Laptop 16 | Computer & Gaming | Computers | Laptops* | `public/img/products/creator-laptop-16/` |
| 11 | Tablet 11 | Mobile & Audio | Phones & Tablets | Tablets* | `public/img/products/tablet-11/` |
| 12 | Tablet Pro 13 | Mobile & Audio | Phones & Tablets | Tablets* | `public/img/products/tablet-pro-13/` |
| 13 | Fitness Band | Smart Devices & Security | Wearables | Smart Bands | `public/img/products/fitness-band/` |
| 14 | True Wireless Earbuds Lite | Mobile & Audio | Earphones & Headphones | TWS Earbuds | `public/img/products/true-wireless-earbuds-lite/` |
| 15 | Bluetooth Soundbar | Mobile & Audio | Speakers & Microphones | Soundbars* | `public/img/products/bluetooth-soundbar/` |
| 16 | Gaming Headset | Computer & Gaming | Gaming Gear | Gaming Headphones | `public/img/products/gaming-headset/` |
| 17 | Wireless Mouse | Computer & Gaming | Input & Peripherals | Keyboard & Mouse | `public/img/products/wireless-mouse/` |
| 18 | Action Camera 4K | Smart Devices & Security | Cameras | Digital & Action Cameras* | `public/img/products/action-camera-4k/` |
| 19 | Smart Plug 2-Pack | Smart Devices & Security | Smart Home | Smart Home Devices | `public/img/products/smart-plug-2-pack/` |
| 20 | Smart Security Camera | Smart Devices & Security | Security & Surveillance | Wi-Fi Cameras | `public/img/products/smart-security-camera/` |
| 21 | 20000mAh Power Bank | Mobile & Audio | Charging & Power | Power Banks | `public/img/products/20000mah-power-bank/` |
| 22 | 65W GaN Charger | Mobile & Audio | Charging & Power | Chargers & Adapters | `public/img/products/65w-gan-charger/` |
| 23 | Braided USB-C Cable | Mobile & Audio | Charging & Power | Data Cables | `public/img/products/braided-usb-c-cable/` |
| 24 | Phone Case & Screen Guard Kit | Mobile & Audio | Protection & Holders | Phone Cases & Covers; secondary: Screen Protectors | `public/img/products/phone-case-screen-guard-kit/` |

\* The supplied specification marks Smartphones, Tablets, Laptops, Soundbars and Digital & Action Cameras as present in the code but not in the owner's product list. Keep these existing products to avoid losing catalogue items; owner confirmation is still required.

### Exact filenames for each product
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
  cutout.webp       # only for the three current hero products below
```
`primary.webp` counts as one of the 4–8 gallery views. Current source paths are local and remote image loading remains opt-in. Missing local files show the product-name placeholder rather than a broken image.

## P3-01 transparent hero cutouts
The r17 homepage hero features one product from each currently populated main category. The fourth main category has no catalogue products and remains “Coming soon”.

| Product / slide | Main category | Required path | Format | Canvas / alpha |
|---|---|---|---|---|
| Sony WH-1000XM5 | Mobile & Audio | `public/img/products/sony-wh-1000xm5/cutout.webp` | Transparent WebP or PNG | 2000 × 2000 px recommended; true alpha |
| Ultrabook 14 Laptop | Computer & Gaming | `public/img/products/ultrabook-14-laptop/cutout.webp` | Transparent WebP or PNG | 2000 × 2000 px recommended; true alpha |
| Smart Security Camera | Smart Devices & Security | `public/img/products/smart-security-camera/cutout.webp` | Transparent WebP or PNG | 2000 × 2000 px recommended; true alpha |

No hero cutout is currently supplied. The homepage uses the local product-image path and a named placeholder until owner-approved imagery arrives. P3-06 GLB models remain optional/deferred.

## Taxonomy / owner decisions
- The approved storefront implementation uses four main categories: Mobile & Audio; Computer & Gaming; Smart Devices & Security; Home, Personal Care & Electrical.
- The separate owner business list is described as having nine main categories and 52 product types, but that nine-category source list was not present in the supplied source archive. The four-category brief as written enumerates **55 distinct product-type entries**, not 52. Confirm the intended owner master list/count before treating taxonomy naming as final.
- The five starred types above should be confirmed by the owner because they are not in the owner's product list as described in the brief.
- Home, Personal Care & Electrical has no products in the current 24-item catalogue and is intentionally displayed as Coming Soon with a WhatsApp enquiry path.

## Intake / acceptance checklist
- [ ] Owner confirms exact product model/SKU and approves each image.
- [ ] Image source, licence/approval and date are recorded.
- [ ] All 24 products have one accurate 1600 × 1600 px or larger primary image.
- [ ] Every product has 4–8 unique, consistently framed gallery views.
- [ ] Three current hero products have true-alpha transparent cutouts.
- [ ] The four-category taxonomy and five starred types are confirmed against the owner's master list.
- [ ] Local paths match the documented names and load with `VITE_REMOTE_IMAGES=false`.
- [ ] Browser image loading, responsive crop, alt text and file-size checks pass after assets are supplied.

## Official brand logo and application icon
The business owner will supply the official EVER GADGET logo later. No replacement logo is designed or bundled.
- Preferred source: SVG with a clean viewBox and transparent background; provide PNG/WebP transparent exports if needed.
- Recommended raster fallback: at least 1200 px wide; true alpha; sRGB.
- Place the approved file under `public/img/brand/` and set `VITE_BRAND_LOGO_PATH` to its root-relative path.
- Header and footer share `src/components/Brand.tsx`; do not hardcode logo images elsewhere.
- Replace neutral favicon and PWA icon placeholders only after official icon artwork is approved and platform-safe exports are supplied (192×192, 512×512, maskable 512×512 and 180×180 Apple touch icon).
