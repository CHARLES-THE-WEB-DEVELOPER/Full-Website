(The file `c:\Users\hp\OneDrive\Documents\Website\food_palace_plaza\docs\style-guide.md` exists, but is empty)

# Style Guide

This short guide describes the visual decisions and CSS patterns used across the Food Palace Plaza static site.

## Colors

- Accent / primary: #c24a2c (warm orange-red)
- Muted text: #666
- Background: #fafafa

Use the accent color for buttons, important links, and price highlights.

## Typography

- System stack: Segoe UI, Roboto, Arial, sans-serif
- Heading scale: h1 ≈ 1.25rem (site title), section headings slightly larger; body text at ~1rem.

## Layout

- Pages use a centered content column with `max-width: 980px` for desktop.
- The menu uses CSS Grid with `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` for responsive cards.

## Components

- Header: logo (small, 44x44px) to the left and navigation on the right.
- Carousel: CSS-only slideshow using keyframes. Slides are absolutely positioned and animated with staggered offsets.
- Card: white panel, subtle border and rounded corners, lifts slightly on hover.
- Buttons: gradient background, slight lift on hover, soft box-shadow on hover/active.
- Watermark: fixed, low-opacity image applied via `body::before` with `pointer-events:none`.

## Accessibility notes

- All images include `alt` text pulled from filenames; consider refining copy for better screen-reader context.
- Focus styles: `.btn:focus` has a visible focus ring; add focus rules for nav links if desired.

## Files to edit for design changes

- `assets/css/site.css` — main stylesheet (animations, layout, watermark)

---

Last updated: 2026-01-01
