# Conventions

Section markup pattern, skill-tile icons and colours, copy style and sync rules: see `CLAUDE.md`.

## CSS
- BEM-like names: `block__element`, `block--modifier`; state classes `is-active`, `is-done`, `is-open`, `is-visible`.
- Use `:root` tokens for colours, radii and fonts; dark theme only.
- Put media queries beside the component they modify; keep numbered section headers.

## JS
- Everything sits in one strict-mode IIFE; each behaviour is its own named inner IIFE that returns early if its elements are missing.
- Use the local `$` / `$$` helpers (querySelector wrappers, not jQuery).
- New motion must respect `prefers-reduced-motion`.

## HTML
- Decorative icons: inline SVG inside an `aria-hidden` wrapper; icon-only links/buttons need `aria-label`.
- External links: `target="_blank" rel="noopener noreferrer"`.
