# EVER GADGET (internal project: GadgetVerse) — Design System

**Status:** Phase 2 complete. Source of truth: `src/styles/tokens.css` (ALL colors live there; other files must use `var(--color-*)` / `color-mix()`, never hex/rgb).

## Visual identity
Premium / minimal / 3D-inspired. **Midnight Navy + Electric Blue** (final, user-decided). Translucent "glass" surfaces over a page background that morphs between navy tones while scrolling.

## Brand palette
| Token | Value |
|---|---|
| `--color-primary` | #0A4FB8 |
| `--color-navy-deep` | #07152D |
| `--color-navy` | #102B55 |
| `--color-electric` / `--color-accent` | #2563EB |
| `--color-sky` / `--color-accent-soft` | #60A5FA (accent text, eyebrows, icons) |
| `--color-soft-white` / `--color-text` | #EAF2FF |

Semantic: `--color-bg #07152D`, `--color-bg-elevated`, `--color-surface` / `-2` (translucent soft-white 5.5% / 10%, so they work on every tone), `--color-line`, `--color-line-strong`, `--color-text-dim`, `--color-muted`, `--color-ok`, `--color-danger`.
Scroll tones (plain hex, parsed by JS): `--tone-deep #07152D`, `--tone-mid #0C2350`, `--tone-royal #0B3B85`. Live value: `--page-bg`.

## Typography
Plus Jakarta Sans Variable + Hind Siliguri (Bangla). Fluid scale `--fs-*`.

## Motion / depth system (Phase 2)
- **Smooth scroll:** Lenis on mouse/trackpad devices only. Touch = native.
- **Color morph:** put `data-tone="deep|mid|royal"` on a block; `useColorMorph` blends colors at boundaries.
- **Curtain:** wrap a page block in `<Curtain tone z>`; next block overlaps with rounded lip (`--curtain-radius`), previous recedes.
- **Reveal:** `<Reveal delay fill>` for scroll-in with 3D tilt. **Tilt:** add `data-tilt` (+ `position: relative`) to a card.
- Depth constants: `--perspective`, `--shadow-card`, `--shadow-curtain`, `--shadow-glow`.
- Everything is disabled/static under `prefers-reduced-motion` and Lenis/tilt are off on touch.

## Conventions
- New styles: new file in `src/styles/` + `@import` in `index.css`. No `!important` (only the reduced-motion reset).
- Animate only `transform`/`opacity`. Only the sticky header uses `backdrop-filter`.
- Rails use x scroll-snap only. Never y scroll-snap.
- Mobile (390px) first; test there before desktop.
- No external image hotlinks by default (`VITE_REMOTE_IMAGES`).
