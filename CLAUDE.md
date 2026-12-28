# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio for **Antra Mahadkar Patel** (Senior SDET, Bengaluru). It is a static site served by GitHub Pages at https://annumahadkar.github.io/ from the `master` branch root, so a push to `master` is a deploy and every committed file is publicly reachable. There is no build step, framework, package manager, linter or test suite; check changes in a browser.

## Run locally

```bash
python3 -m http.server 8080 --bind 127.0.0.1   # then open http://localhost:8080/
```

Port 8080 matches the Chrome config in `.vscode/launch.json`. Serve from the repo root: the favicon uses an absolute path.

Checks: `node --check assets/js/main.js`, then look at desktop, 1024px (the topbar nav switches to the drawer) and phone widths. In Playwright screenshots set `reducedMotion: 'reduce'`, or `.reveal` sections that haven't been scrolled into view come out blank.

## Files that are live

- `index.html`: the whole single-page site. Section ids, in order: `home`, `about`, `experience`, `education`, `skills`, `resume`, `contact`. All icons are inline SVG.
- `assets/css/style.css`: plain CSS with design tokens in `:root` (dark theme, lime accent `#b9ff66`), in numbered sections 1–16. Responsive rules are mostly `max-width` media queries placed next to the component they change.
- `assets/js/main.js`: vanilla JS in an IIFE, one self-contained block per behaviour (typed role rotator, mobile drawer, anchor scroll, reveal-on-scroll, scroll-spy, CV prefetch).
- `assets/img/profile.jpg` (also the og:image), `assets/img/education/*` (company and university logos), `assets/Antra_Mahadkar_CV.pdf` and `favicon.png`.
- External: Google Fonts (Inter and Outfit).
- Searching `index.html`: pipe through `cut -c1-200` (`grep -n 'tile' index.html | cut -c1-200`), because inline SVG makes some lines very long.

## CV

- `assets/Antra_Mahadkar_CV.pdf` is a copy of `_cv/cv-unslop.pdf`, printed from `_cv/cv-unslop.html`. Edit that source, print it and copy the PDF over; never edit the PDF. Keep it to two pages.
- `assets/Antra_Mahadkar_CV.docx` is a separate Word copy with the same text. Nothing links to it and it doesn't feed the PDF, so change both.
- The print command, and how to edit and check the Word copy: `.serena/memories/cv.md`.
- `_cv/` is in git, so it's public on GitHub, but it isn't on the live site: GitHub Pages skips folders that start with `_`. Besides the main CV it holds two other designs with the same text, `cv-hairline.*` and `cv.*` (navy and purple); don't delete them.

## Legacy and unused files (from the old BootstrapMade "Personal" template)

Nothing in `index.html` links to these. Don't edit them as if they were live:

- `projects/*.html`: old project detail pages. They load jQuery/Bootstrap vendor files, the old Google Analytics (UA) snippet and the new `style.css`/`main.js`, so they render broken.
- `temp.html`: an old skills fragment.
- `assets/vendor/` (~11 MB), `assets/img/background/` (~24 MB, mostly two MP4s), `assets/img/project/`, `assets/img/certification/`, `profile1-3.jpg`.

## Things that must stay in sync

- **Navigation** exists in three places: the topbar `#topnav` (`li[data-target]`), the mobile `#drawer` links (`data-drawer-link`, which closes the drawer on click) and the `.rail` list at the end of `index.html`. The rail is `display: none` at every width, but don't treat it as dead: scroll-spy takes its section order from `.rail__item` whenever those exist, so a section missing there is never highlighted in the topbar.
- **Section numbers** are hardcoded in each `.section__eyebrow` ("01 — About" to "06 — Contact"; the hero has none). Renumber when adding or moving a section.
- **Topbar height** is the `--topbar-h` token. The JS reads it with `parseInt`, so keep it a plain `px` value.
- **CV path** is hardcoded in several links in `index.html` and twice in `main.js`. Copy the new PDF over the old one rather than renaming it.
- **New job or skill**: update the Experience card, skill tiles, About copy and metadata in `index.html`, then the main CV, its Word copy and the two other designs in `_cv/`. If the site and a CV disagree on a fact, ask which is right.
- **Headline**: the hero text and the CV headlines make the same points in the same order: testing (8+ years, 10+ overall), then automation, then AI tools. The years are also in the Experience intro and the description tags.
- **Assistant Professor jobs**: written as technical mentoring, with the same sentences on the site and in the CVs.
- **Role text**: the rotating roles are the `roles` array in `main.js`; the `#typed` span in `index.html` holds the first one as the initial text.
- **Metadata**: when content changes, also update the `<meta>`/OG/Twitter tags and the JSON-LD `Person` block in `<head>`.
- **`AGENTS.md`** is a symlink to `CLAUDE.md`. Edit `CLAUDE.md` only.

## Conventions

- Keep it dependency-free: hand-written HTML, CSS and JS, with no frameworks or CDNs other than Google Fonts.
- Sections use the `.section` + `.section__eyebrow` + `.section__title` (with a `.grad` span) + `.section__lead` pattern. Add `.reveal` for the scroll-in effect; such elements stay invisible until `main.js` adds `.is-visible`.
- Skill tiles are `.tile` items with an inline SVG; an inline `--c` sets the per-tile brand colour. Take new icons from Simple Icons (CC0) with `viewBox="-2 -2 28 28"` to match the others' size, and lighten dark brand colours (MariaDB's official `#003545` is almost invisible here).
- Reveal and anchor-scroll animations respect `prefers-reduced-motion` (the typed rotator does not yet); do the same for new motion.
- Copy style: conversational, mostly lowercase headings ("the toolkit.", "let's talk quality.").
- Commits: author them as Antra Patel, with the email from `git log` (no git identity is set on this computer). Stage files by name, never `git add .`, and open a CV file before staging it, because everything committed is public.
