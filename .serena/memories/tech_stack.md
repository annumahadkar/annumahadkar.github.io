# Tech Stack

- Hand-written HTML, CSS, ES2015+ vanilla JS. No package manager, bundler, framework, linter or tests; do not introduce any.
- Only runtime external dependency: Google Fonts (Inter, Outfit).
- CV tooling is outside the site: `_cv/cv-unslop.html` uses local font files in `_cv/fonts/` (Instrument Sans), so it prints offline; Playwright is an optional local tool, not a repo dependency.
- CSS relies on `color-mix()` for skill tiles, with an `@supports not` hover fallback.
- Bootstrap/jQuery etc. in `assets/vendor/` are unused by the live page.
- Serena runs only the `typescript` language server: symbol tools cover JS, not HTML/CSS. Use text search/edit for `index.html` and `style.css`.
