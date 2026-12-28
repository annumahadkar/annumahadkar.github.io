# CV

The same facts live in `index.html`, `_cv/cv-unslop.html` (the main CV; its PDF is copied to `assets/Antra_Mahadkar_CV.pdf`) and `assets/Antra_Mahadkar_CV.docx` (separate Word copy; not linked from the site, doesn't feed the PDF). Sync rules: `CLAUDE.md`.

## `_cv/` (git-ignored: not in a clone, git can't restore it)
- `cv-unslop.*`: main CV. `cv-hairline.*`: same text, other design. `cv-one-page.*`: shorter, without the newer headline and teaching text. `cv.*`: the previous main CV (HTML, PDF, Word). Keep the older ones.
- Fonts are static files in `_cv/fonts/` (`cv.html` loads its own from Google). Avoid variable fonts: Chrome embeds them as Type 3 outlines, which some CV parsers read badly.

## PDF
- Print and copy, from the repo root (Playwright is in the parent folder's `node_modules`):

```bash
node -e "(async()=>{const b=await require('playwright').chromium.launch(),p=await b.newPage();await p.goto('file://'+process.cwd()+'/_cv/cv-unslop.html');await p.evaluate(()=>document.fonts.ready);await p.pdf({path:'_cv/cv-unslop.pdf',preferCSSPageSize:true,printBackground:true,tagged:true,outline:true});await b.close()})()" \
  && cp _cv/cv-unslop.pdf assets/Antra_Mahadkar_CV.pdf
```

- `npx playwright pdf` gives the same text but drops the accessibility tags, bookmarks and language.
- Launching Playwright's Chromium binary directly can die with "No usable sandbox!" and leave the old PDF in place, so confirm the PDF actually changed.
- `.page` is a fixed A4 box that clips overflow: check the bottom of both pages after adding text.
- Keep `letter-spacing` at .05em or less and content in normal flow, or the PDF's extracted text comes out split or out of order.
- The career chart is inline SVG with hard-coded positions: x = 21 + 7.733 × (decimal year − 2008.35), bars .2 shorter at each end. Its right edge is the end of 2026, so any later date needs a new scale for every bar, grid line and label. Update its `aria-label` too.

## Word copy
- No source file or build script: edit the .docx itself. Ordinary headings, paragraphs and tables, no text boxes.
- Page 2 always starts at "The Porter" (`pageBreakBefore`), so text that no longer fits page 1 makes a third page.
- Text lines have exact heights, so a bigger font or picture in one gets cut off; the photo and chart paragraphs use `auto`.
- No bold: the heavier weight is a second embedded font, "Instrument Sans Medium".
- The career chart is a picture (`word/media/image1.png`, 178 × 55.2 mm): a 4× screenshot of `.panel` in `cv-unslop.html` on a white page. If a date changes, retake it and update its alt text.
- Layout check without Word: `soffice --headless --convert-to pdf` uses the embedded fonts, so no stand-ins are needed. LibreOffice isn't installed here, but its .deb files run unpacked from a temporary folder. It only approximates Word: ask for a look in Word after layout changes.
- `_cv/cv.docx`, the previous Word copy, is all floating text boxes, each stored twice; how to edit it: `git show adfbad4:.serena/memories/cv.md`.
