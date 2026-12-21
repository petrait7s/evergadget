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
