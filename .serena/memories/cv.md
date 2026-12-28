# CV

The same facts live in `index.html`, the three CV designs in `_cv/` (`cv-unslop.html` is the main one; its PDF is copied to `assets/Antra_Mahadkar_CV.pdf`) and `assets/Antra_Mahadkar_CV.docx` (separate Word copy; not linked from the site, doesn't feed the PDF). Sync and wording rules: `CLAUDE.md`.

## `_cv/` (in git and public on GitHub, but not on the live site)
- `cv-unslop.*`: main CV. `cv-hairline.*` and `cv.*` (the first design, navy and purple) have the same text: change them along with it.
- `cv.html` has no career chart, and its two Assistant Professor jobs are on page 2 because page 1 has no room for them.
- The HTML is also edited by hand, in an editor that re-wraps lines: start from the current file, print it again if it's newer than its PDF, and expect sentences split over several lines when searching or replacing.
- Fonts are static files in `_cv/fonts/` (`cv.html` loads its own from Google). Avoid variable fonts: Chrome embeds them as Type 3 outlines, which some CV parsers read badly.

## PDF
- `cd _cv && ./html_to_pdf.sh cv-unslop.html` converts one HTML file (any file, not only the CVs). The PDF gets the same name and lands in the folder you run it from. After the main CV: `cp cv-unslop.pdf ../assets/Antra_Mahadkar_CV.pdf`.
- It runs `_cv/html-to-pdf.js`: Playwright from the parent folder's `node_modules`, `page.pdf({preferCSSPageSize, printBackground, tagged, outline})`. Keep both scripts generic, with no CV-specific steps. They don't check whether the text fits.
- `npx playwright pdf` gives the same text but drops the accessibility tags, bookmarks and language.
- Launching Playwright's Chromium binary directly can die with "No usable sandbox!" and leave the old PDF in place, so confirm the PDF actually changed.
- `.page` is a fixed A4 box that clips overflow. The main CV and Hairline are nearly full: 1–3 mm free per page, less than one line. `cv.html` has about three lines left on page 1 and none on page 2. To add a line, shorten something else, then check the bottom of both pages.
- `pdftotext` and `pdfinfo` aren't installed. To read a PDF's text: `uv run --no-project --with pymupdf python -c "import sys,pymupdf; print('\n'.join(p.get_text() for p in pymupdf.open(sys.argv[1])))" FILE.pdf`
- Keep `letter-spacing` at .05em or less and content in normal flow, or the PDF's extracted text comes out split or out of order.
- The main CV's career chart is inline SVG with hard-coded positions: x = 21 + 7.733 × (decimal year − 2008.35), bars .2 shorter at each end. Its right edge is the end of 2026, so any later date needs a new scale for every bar, grid line and label. Update its `aria-label` too.
- Hairline has a date bar beside each job instead (`svg.track`): x = 1.1 + 2.341 × (decimal year − 2012.4). It ends with 2026 as well.

## Word copy
- No source file or build script: edit the .docx itself. Ordinary headings, paragraphs and tables, no text boxes.
- Page 2 always starts at "The Porter" (`pageBreakBefore`), so text that no longer fits page 1 makes a third page.
- Text lines have exact heights, so a bigger font or picture in one gets cut off; the photo and chart paragraphs use `auto`.
- No bold: the heavier weight is a second embedded font, "Instrument Sans Medium".
- The career chart is a picture (`word/media/image1.png`, 178 × 55.2 mm): a 4× screenshot of `.panel` in `cv-unslop.html` on a white page. If a date, label or heading in that panel changes, retake it and update its alt text.
- Layout check without Word: `soffice --headless --convert-to pdf` uses the embedded fonts, so no stand-ins are needed. LibreOffice isn't installed here, but its .deb files run unpacked from a temporary folder. It only approximates Word: ask for a look in Word after layout changes.
- The first design with its old text is in git history: `git show e87b956:assets/Antra_Mahadkar_CV.pdf` (or `.docx`).
