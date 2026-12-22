# EVER GADGET — Design System

**Current approved direction (r18): Dark Amber.**  
**Experience model:** premium ecommerce desktop navigation and discovery, with a distinct native-app-inspired mobile experience. The r17 storefront brief explicitly authorizes desktop navigation and listing layout changes; the earlier r16 desktop-preservation note is historical and superseded.

The central token source is `src/styles/tokens.css`. All theme colours live there; component styles consume semantic tokens through `var(--color-*)` and `color-mix()`.

## Visual identity — Dark Amber

The site remains predominantly warm charcoal so approved product photography, product information and primary actions remain prominent.

| Token | Value | Role |
|---|---|---|
| `--color-bg` / `--tone-deep` | `#110E0D` | Main warm-charcoal background |
| `--color-bg-elevated` | `#1A130F` | Raised surfaces, sheets and panels |
| `--color-surface` | `rgb(255 244 233 / 0.045)` | Quiet card surface |
| `--color-surface-2` | `rgb(255 244 233 / 0.085)` | Raised/hover surface |
| `--color-line` | `rgb(255 244 233 / 0.105)` | Subtle dividers |
| `--color-line-strong` | `rgb(255 244 233 / 0.2)` | Control borders |
| `--color-text` | `#FFF4E9` | Primary warm-white text |
| `--color-text-dim` | `#C8B8AD` | Supporting text |
| `--color-muted` | `#97877D` | Secondary metadata |
| `--color-accent` / `--color-primary` | `#F46304` | Signature orange and primary action |
| `--color-accent-soft` / `--color-sky` | `#FEAD0F` | Golden-amber highlights |
| `--color-accent-ink` | `#1A100B` | Dark text on amber controls |
| `--color-danger` | `#FF7568` | Error/destructive state |
| `--color-ok` | `#8ACB9D` | Success state |

Use orange primarily for important actions, selected states and concise emphasis. Avoid filling large page areas with saturated orange. Do not add generic marketing micro-copy, decorative pills or ornamental icons.

## Typography

Plus Jakarta Sans Variable + Hind Siliguri (Bangla). Keep the existing font stack and fluid `--fs-*` scale. Use plain, specific headings and readable line lengths.

## Responsive experience

### Desktop (>= 900px)
- Header contains brand, All Categories mega-menu, always-visible search, Find My Gadget, Compare, Contact, Wishlist and Cart.
- A slim secondary row links the four main categories; do not add redundant Home/Categories/Featured links there.
- Mega-menu opens by click or hover intent, supports keyboard focus and Escape, and hides empty product types.
- Category listings use breadcrumb, group chips, sticky filter sidebar, sort, result count, removable filter chips and a 3–4 column product grid.
- Compare selection docks in a bottom tray after the first selection; comparison action activates when at least two products are selected.
- Product-card compare and quick-view controls appear on hover and keyboard focus.
- Desktop layout changes are permitted where the approved r17 brief specifies them.

### Mobile (<= 899px)
- Design target is 390px; also verify 320, 375, 430 and 768px.
- Header: menu, brand, search-bar-style trigger and cart.
- Bottom tabs: Home, Categories, Search, Cart and Saved.
- Categories browser presents four main categories and their groups/types; at 320px the rail and type tiles stack without horizontal page overflow.
- Search is a full-page, auto-focused search-first experience with recent searches, category shortcuts, Bengali/English voice controls and live suggestions. Results appear only after a query.
- Listing uses compact title, horizontal group chips, sticky Filter and Sort actions opening the existing BottomSheet, and a two-column product grid.
- Product cards show wishlist on the image; compare and quick view live in quick view/product detail on mobile. Keep long-press quick view and swipe-to-save gestures.
- Product detail uses a swipeable gallery and one sticky Add to Cart / Buy Now bar above the bottom tab bar.
- Cart and checkout controls are thumb-friendly; preserve the selected district into checkout.
- Use safe-area insets, native touch scrolling, input font size >=16px and touch targets >=44px.

## Taxonomy and content
- `src/data/taxonomy.ts` is the single source of truth for four main categories, groups, types, labels, Bengali/English synonyms, icon keys and order.
- Product records use explicit stable IDs and slugs, with `category`, `group`, `type` and optional `secondaryTypes`.
- Hide empty types from navigation and filters. The fourth main category remains visible as Coming Soon with a WhatsApp enquiry path until products are supplied.
- Do not display mock ratings, reviews, stock, badges or warranty claims. Hide the placeholder brand `Select`.
- Sample catalogue prices/availability and demo checkout disclosures appear once per page where relevant.

## Motion, accessibility and performance
- Smooth scroll: Lenis only on mouse/trackpad devices; touch uses native scrolling.
- Keep reduced-motion support, visible focus, keyboard access and BottomSheet focus management.
- Animate only purposeful interaction feedback. Respect `prefers-reduced-motion`.
- Only the sticky header and mobile bottom tab bar may use `backdrop-filter`.
- Lazy-load product imagery and preserve route splitting.
- Product images load from approved local paths under `public/img/products/<slug>/`; if the owner asset is absent, show a named category placeholder. Do not hotlink random stock or generated product imagery.


## Homepage carousel and category-card interaction (r18)
- Carousel navigation is text-led: use `PREV` and `NEXT`, not decorative arrow glyphs or circular arrow buttons. Do not display slide/image numbering or progress counters.
- Featured product cards size responsively to the desktop content width; changing the category tab returns the rail to its first card. Touch users retain native horizontal scrolling.
- Homepage Featured Products does not show the generic sample-catalogue alert strip. Keep necessary catalogue/data disclosures on the relevant shop/category and product-detail views.
- Homepage category cards are one clear category-navigation target across the image and card surface. Group chips and enquiry links remain separately interactive and accessible.

## r20 premium editorial motion foundation (2026-12-22)
- Homepage hero uses a two-column editorial hierarchy with a framed product stage and quiet ambient lighting. Preserve the existing Dark Amber palette; avoid oversized gradients, floating decorative badges, or invented product visuals.
- Framer Motion drives the hero's scroll-progress parallax. Reduced-motion preference disables the parallax and ambient/cue animations.
- A minimal custom pointer and magnetic primary CTA are desktop fine-pointer only. The mobile menu icon morphs between open/close states with a reduced-motion fallback. Touch and reduced-motion users keep native pointer behavior.
- Product card secondary-image swap is progressive: the first catalogue gallery frame must preload successfully before the secondary layer is rendered. Missing local assets must never show a broken image or unrelated replacement.
- Product card and PDP gallery use a stable product-specific visual layout ID as the shared-element transition foundation. Preserve the current product route and data model.
- GSAP remains a pending dependency until npm registry access returns and the lockfile is synchronized. Three.js remains deferred until approved GLB/product models are supplied.


## r21 screenshot-driven art-direction correction (2026-12-22)
- Desktop category navigation is a single four-column rail, not a loose row of text links or rounded chips. Each category uses its existing semantic category icon, a readable label, a subtle segment divider and a restrained active underline. Base height is 52px; the 900–1100px range uses a 56px row with reduced icon/padding values and labels allowed to wrap cleanly. Keep all four links equal in width and avoid clipping.
- The homepage hero does not use the phrase `TECHNOLOGY, CONSIDERED`, a decorative line beside an eyebrow, generic collection slogans, an `IN FOCUS` label, a scroll prompt or decorative slide numbering. Keep the real product headline, description, product name and functional PREV/NEXT controls.
- Do not use sparkle glyphs/icons as generic decoration or action affordances. Use icons only when they communicate a real action or category. Avoid em-dash-led taglines, ornamental dividers and generic AI-style marketing copy.
- Hero framing is a quiet rectangular product stage with a restrained warm light field. Do not restore crosshair grid lines, concentric rings, orbit graphics or other decorative technology motifs.


## r23 mobile-native composition (2026-12-22)
- Mobile is an independently composed touch interface, not a reduced desktop grid. The r23 layer is scoped to `max-width: 899px` and loaded after all existing storefront styles; no desktop geometry is replaced.
- The mobile header is a 60px compact row with menu, brand, search entry and bag. The category strip, desktop mega-menu and utility links remain desktop-only. The menu open/close class includes a real state separator so the morphing icon receives its active state.
- Homepage hero uses a mobile-specific 1-column layout, controlled headline scale, 1.08–1.16 product stage ratio, compact CTAs and restrained ambient field. Compact landscape devices may use a 2-column composition.
- Product grids use two columns on phones, consistent square image stages, contained product photography, two-line product names, readable pricing and a full-width add action. Featured product rails remain horizontally swipeable. Category and need cards use phone-sized spacing and tap areas.
- Listing filters remain sticky and open the existing BottomSheet. Product details place the gallery first, use compact purchase controls and keep the sticky Add to Bag bar above the bottom navigation. Cart, checkout and forms use safe, thumb-sized controls.
- Five-tab navigation is 72px plus device safe-area inset. Body padding, sticky purchase surfaces and install prompt positions are coordinated to avoid the home indicator and bottom bar.
- Footer uses two compact link panels, a dedicated contact panel and a narrow-screen single-column contact fallback. Supplied business details and existing links are unchanged.
- Motion is reduced on mobile where continuous ambient effects would add cost; `prefers-reduced-motion` is respected. No new dependencies or product data were introduced.
