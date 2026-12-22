# EVER GADGET — Development Roadmap
**Internal project name:** GadgetVerse

The active, task-level roadmap is `docs/BUILD-PLAN.md`; status and verification gates are maintained in `docs/PROGRESS.md`. This file summarises that same approved customer-facing storefront scope.

## Phase 0 — Stabilization
Completed: legacy defects, persisted cart/wishlist, route/link fixes, safe-area basics, reduced motion and PWA metadata.

## Phase 1 — Foundation
Completed: Midnight Navy + Electric Blue design system, typography, core data model, responsive components and route structure.
Partial: P1-08 approved self-hosted product photography and hero cutout assets remain outstanding. r13 corrects local image loading so approved paths work with remote Unsplash hotlinks disabled.

## Phase 2 — Scroll System
Completed: Lenis pointer-gated smooth scrolling, color morph, curtain transitions, parallax and footer content-visibility decision.

## Phase 3 — Hero
Implemented: desktop scrollytelling hero, pointer/gyro/touch interactions and mobile story navigation.
Partial: P3-01 approved transparent product cutouts remain outstanding. P3-06 optional GLB tier is deferred until approved models are supplied.

## Phase 4 — Mobile App Shell
Implemented: mobile tabs, hide-on-scroll header, route transitions, accessible bottom sheets, lazy-route skeletons and official Vite PWA source integration.
Partial: `embla-carousel-react` and `vite-plugin-pwa` are not in the r12 lockfile; registry DNS (`EAI_AGAIN`) blocks install/lockfile sync, production build and runtime/offline verification.

## Phase 5 — Category Experience
Implemented: Embla cover-flow source, active category/product strip, sleeve transition, keyboard/reduced-motion behavior and wallet backup variant.
Partial: Embla dependency installation/lockfile and browser/runtime verification remain open. The r13 source audit covers its documented controls and backup variant; this is not browser verification.

## Phase 6 — Shopping Interactions
Implemented in source: product-card gestures and fly-to-bag animation, PDP gallery controls/zoom/sticky buy bar, demo cart delivery estimate and Bangladesh checkout UI.
Partial: approved multi-angle gallery assets, verified area/thana data, and browser/runtime checks remain open. Payment choices are UI-only.

## Phase 7 — Discovery & Storefront Utilities
Implemented in source: warranty category/serial capture UI, WhatsApp/Messenger contact actions, gadget finder quiz, comparison, predictive/voice search, EMI estimator, local alert preferences and demo order timeline.
Partial: manufacturer registry, configured store endpoints, backend notification/courier services and runtime verification remain external dependencies.

## Phase 8 — Performance, Accessibility & SEO Gate
Implemented: CSS restrictions, static accessibility/contrast checks, reduced-motion rules and route-specific SEO metadata shell generator.
Partial/blocked: Lighthouse mobile target and real-device verification; canonical URLs/sitemap require the real production origin.

## Explicitly separate / deferred scope
Backend, authentication, real payment processing, manufacturer serial verification, notification delivery, courier integrations and the admin panel are not part of this approved storefront execution. The admin panel remains deferred; do not implement product creation/editing, pricing management or product image upload/replacement.

See `docs/BUILD-PLAN.md` for stable task IDs, acceptance criteria and exact statuses. See `docs/PROGRESS.md` for actual verification results and remaining gates.


## Production preparation (r15; within existing frontend scope)
The existing storefront now has centralized owner-supplied business contact details, a configurable central logo fallback, route-aware SEO shells/business metadata, private-route noindex handling, robots/sitemap generation, and static-host fallback configuration. The lockfile remains stale because npm registry DNS fails; TypeScript/build/browser/PWA/Lighthouse verification is still pending. See `docs/DEPLOYMENT.md` and `docs/PRODUCTION-AUDIT.md`.


## Approved visual refinement — r16 (not a new roadmap phase)
On 2026-12-21 the owner approved the Dark Amber theme, native-app-inspired mobile experience and preservation of the current desktop layout. This refinement changes the shared design tokens and mobile presentation only. It does not add roadmap tasks, routes, shopping features, dependencies, backend services or admin scope. Existing Phase 0–8 implementation and verification gates remain unchanged.


## r17 — Approved Storefront Upgrade (2026-12-21)
The owner approved the uploaded `EVER GADGET: Storefront UI/UX, Category and Feature Upgrade` brief. This is the current authoritative scope for the four storefront-upgrade phases below. It supersedes the earlier r16 note to preserve the desktop layout and add no features, but only for the explicit requirements in the approved brief.

1. **Upgrade Phase 1 — Taxonomy, data and migration:** four main categories; groups and types; 24 existing products with stable IDs/slugs; legacy category redirects; Zustand store v4 migration; structured-data SEO prerender.
2. **Upgrade Phase 2 — Navigation and browsing:** desktop mega-menu/search/category row; mobile navigation and `/categories`; search-first `/search` with bilingual voice, synonyms, typo tolerance and URL query.
3. **Upgrade Phase 3 — Listing and product experience:** URL-backed filters/sort, product-card interaction model, gallery icon correction, readable comparison and related products.
4. **Upgrade Phase 4 — Homepage and cart:** ordered homepage sections, local recently viewed IDs, trust strip, cart district continuity, WhatsApp order enquiry and remaining listed defects.

**Current status:** source implementation has been added for all four upgrade phases. Full acceptance is not yet verified because npm registry DNS prevented dependency installation; strict typecheck/production build and real browser tests remain pending. See `docs/PROGRESS.md`. The 24-product catalogue is preserved; no approved product images were fabricated.

**Owner confirmation still required:** the specification says the separate owner list contains 52 product types, but the four-category type list as written enumerates 55 distinct type entries. The referenced nine-main-category owner list was not included in the source archive. The five starred types (Smartphones, Tablets, Laptops, Soundbars, Digital & Action Cameras) remain flagged for confirmation.
