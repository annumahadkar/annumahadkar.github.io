# Core

Static single-page portfolio on GitHub Pages; no build. `CLAUDE.md` (repo root; `AGENTS.md` symlinks to it) is the canonical source map, legacy-file list and must-stay-in-sync list. Read it first; update it rather than duplicating it here.

## Invariants
- Push to `master` = deploy; every committed file is public, including tool config and these memories. Never `git add .`; check staged files for personal data and strays.
- Live code is only `index.html`, `assets/css/style.css`, `assets/js/main.js`. `projects/`, `temp.html`, `assets/vendor/` are dead template leftovers.
- JS is enhancement only, except `.reveal`: sections below the hero stay invisible without JS (unless reduced motion).
- Facts about roles, dates, skills and education live in four places: `index.html`, `_cv/cv-unslop.html` (printed, then copied to the CV PDF; never edit the PDF), `_cv/cv-hairline.html` and the Word CV. Change all four; if they disagree, ask which is right.

## Further memories
- Languages, runtime dependencies, Serena language-server coverage: `mem:tech_stack`
- Serving the site and searching long-line HTML: `mem:suggested_commands`
- CSS/JS/markup patterns to follow when editing the live files: `mem:conventions`
- Checks to run before calling a change done: `mem:task_completion`
- The CV designs in `_cv/`; printing the PDF; editing and checking the Word CV: `mem:cv`
