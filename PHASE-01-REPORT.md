# EVER GADGET — Premium UI/UX Transformation
## Phase 01: Editorial motion foundation

**Revision:** r20  
**Date:** 22 December 2026  
**Baseline:** owner-uploaded r19 ZIP  
**Release state:** BUILD-UNVERIFIED — do not deploy

### Delivered source changes
- Re-art-directed the homepage hero into an editorial, product-first layout while retaining the Dark Amber palette and current catalogue references.
- Added restrained ambient lighting, framing, improved hierarchy and a scroll cue.
- Added Framer Motion scroll parallax and reduced-motion handling.
- Added a minimal fine-pointer-only desktop cursor and magnetic primary CTA. Mobile/touch and reduced-motion users keep native behavior.
- Added a morphing two-stroke mobile menu icon.
- Added secondary product image hover swap that only appears after the existing first gallery frame has successfully preloaded.
- Added shared product visual `layoutId` identities between product cards and product detail gallery.
- Extended the static UI regression audit.

### Preserved
- React/Vite/TypeScript architecture and existing dependencies.
- All 24 product records and stable IDs/slugs.
- Existing routing, Zustand persistence and commerce flows.
- Existing Dark Amber tokens, business data, image policy and PWA integration.
- No new product claims, product imagery, backend or admin functionality.

### Verification results
| Check | Result |
|---|---|
| Static UI regression audit | PASS — 86/86 |
| TypeScript syntax transpilation | PASS — 56 TS/TSX files, 0 syntax diagnostics |
| CSS parsing | PASS — 18/18 stylesheets |
| Strict TypeScript (`tsc -b`) | BLOCKED — project dependencies/types are absent |
| Production build | BLOCKED — project dependencies are absent |
| Browser/responsive regression | NOT RUN — app cannot be installed/launched |
| Dependency install | BLOCKED — npm registry DNS `EAI_AGAIN` for `registry.npmjs.org` |

### Deferred by design
- GSAP: not in the supplied package manifest/lockfile. Add only after registry access returns and the lockfile can be regenerated and verified.
- Three.js/WebGL: no approved GLB product models are included. Do not introduce a 3D viewer with fabricated assets.
- Product secondary images: existing catalogue paths are referenced, but no `public/img/products` media is included in this archive. Hover swap remains hidden unless a real gallery asset loads.
- Remaining site-wide page art direction, advanced search interaction, contextual navigation and comprehensive motion QA continue in later increments.

### Local setup
```bash
npm install
npm run dev
```

### Required release gate
After npm registry access is restored: run `npm install --no-audit --no-fund`, inspect the lockfile changes, run `npm ci`, `npx tsc -b`, `npm run build`, `npm run audit:ui`, and browser-test all existing commerce journeys at 320, 375, 390, 430, 768 and 1366px. Verify reduced-motion, keyboard, focus and mobile touch behavior before release.
