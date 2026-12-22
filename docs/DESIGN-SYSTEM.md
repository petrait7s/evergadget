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
