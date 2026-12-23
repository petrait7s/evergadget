# EVER GADGET (internal project: GadgetVerse) — Feature Specification

## Customer storefront source scope (demo catalogue; runtime verification pending)
- Homepage, product categories and brand/category browsing
- Product search, filtering and sorting
- Product details, wishlist and shopping cart
- Demo checkout and page-session-only demo order timeline (no order is submitted to the store)
- BDT sample catalogue pricing and availability; owner confirmation is required before launch
- Bangladesh district selection and placeholder delivery estimate
- Cash on Delivery / bKash / Nagad UI choices (no payment is collected)

## Not implemented / separate future scope
- Customer accounts and authenticated sessions
- Reviews and coupon/discount engine
- Live online payment processing
- Verified courier rate calculation, courier booking and live tracking
- Backend order management and notification delivery

## Visual Experience
- 3D-inspired product showcase
- Horizontal swipe browsing
- Product hover interactions
- Promotional videos
- Smooth transitions
- Responsive mobile navigation

## Separate future scope — explicitly deferred
The admin panel is not part of the current approved storefront roadmap and must not be implemented in this project run. Product creation/editing, pricing management, product image upload/replacement, customer accounts, reviews, coupons, live online payments, backend order management and live notification/courier integrations require separately approved future scope.


## Privacy and production boundaries
- Cart, wishlist, recent searches and compare selections may be retained in browser storage. Demo customer names, phone numbers, delivery addresses, demo orders and alert preferences are not persisted in localStorage; demo order details exist only in page memory and clear on reload.
- Product price/availability content is sample data and must be replaced/confirmed by the owner before real sales. Mock rating/review, stock and badge claims are not rendered.


## Current UI/UX presentation direction (r16)
- Dark Amber colour system: warm charcoal background, orange primary action, golden amber highlights.
- Desktop storefront layout remains preserved.
- Mobile presentation is touch-first and app-inspired: compact header, primary bottom tabs, secondary navigation sheet, focused search panel, safe-area spacing and mobile-specific product/cart/checkout layouts.
- Existing functionality only; this is a presentation and interaction refinement, not a feature expansion.


## r17 approved storefront capabilities (source implementation; browser verification pending)
- Four main taxonomy categories with groups and product types, bilingual search synonyms and explicit product classification.
- Legacy category URL redirects; Zustand persisted store v4 migration from v3; cart persistence by product ID and quantity.
- Desktop mega-menu, persistent desktop search field and category navigation row; mobile Home/Categories/Search/Cart/Saved navigation and category directory.
- Search-first page with Bengali/English voice controls, recent searches, category shortcuts, live suggestions and URL-synchronised query.
- URL-backed listing filters: group, type, brand, min/max price and discounted-only; sort and removable filter chips.
- Product cards with type labels, Add-to-Cart/Added quantity controls, desktop compare/quick view and mobile long-press/swipe gestures.
- Product page related-by-type/group/category items, conditional related-accessory category links and Web Share/copy fallback.
- Homepage category cards, Shop by Need, four-category featured tabs, budget shortcuts, data-backed price reductions, locally persisted recently-viewed product IDs and real business contact strip.
- Cart-to-checkout district continuity and WhatsApp order enquiry with product links and sample subtotal. The message is an enquiry, not a confirmed order.
- SEO prerender now reads structured TypeScript product/taxonomy data and emits new category/product route metadata and legacy redirect shells.

## Boundaries retained
- No customer login, account system, admin panel, product management, backend, live payment, courier API or live messaging integration.
- No customer personal details are persisted. Store persistence contains cart product IDs/quantities, wishlist/compare IDs, recent search strings, recently viewed product IDs and selected district only.
- Product ratings, reviews, stock, badges and warranty claims are not displayed. All catalogue prices and availability are sample data.
- Approved product photography is owner input; no stock/AI product images are substituted.
