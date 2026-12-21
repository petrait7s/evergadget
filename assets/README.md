# Approved product asset intake

The repository currently has no supplied, verified product cutout photography, multi-angle gallery set, or GLB models. Do not create fake manufacturer/product cutouts, use random stock imagery, or treat remote hotlinks as approved final assets.

See [`docs/ASSET-CHECKLIST.md`](../docs/ASSET-CHECKLIST.md) for the exact 24-product checklist, four hero cutouts, seven optional category-cover replacements, dimensions, formats and acceptance criteria.

## Required directory convention

- Catalogue primary image: `public/img/products/<product-slug>/primary.webp`
- Additional gallery angles: `public/img/products/<product-slug>/gallery-02.webp` through `gallery-08.webp` (3–7 additional unique views; 4–8 total views including primary).
- Featured hero cutout: `public/img/products/<product-slug>/cutout.webp` (only the four featured products; transparent WebP/PNG with a real alpha channel).
- Category cover: `public/img/categories/<category-slug>.webp` (seven existing photographic category references; optional if icon fallback is approved).
- Optional future P3-06 model: `public/models/<product-slug>.glb`, with poster image, licence and attribution. P3-06 remains deferred.

## Technical standards

- Product primary/gallery images: WebP preferred (AVIF only after delivery/browser support is verified), square 1:1, minimum 1600 × 1600 px, recommended 2000 × 2000 px, sRGB, no transparency required for ordinary photographs.
- Hero cutouts: transparent WebP or PNG, 2000 × 2000 px recommended, full product visible with safe transparent padding; do not bake a checkerboard into the image.
- Category covers: WebP/AVIF, 4:5 portrait, recommended 1200 × 1500 px, no transparency.
- Gallery sequence: same crop, scale, orientation and lighting; include front/hero, opposite/side, rear and detail views as appropriate to the actual product.
- Every asset must be supplied or explicitly approved by the store/brand owner, with product SKU/model, source, licence/approval owner and approval date recorded.

## Rendering behavior

Approved local/self-hosted image paths are allowed regardless of `VITE_REMOTE_IMAGES`. That flag controls all external image URLs, which remain disabled by default.
