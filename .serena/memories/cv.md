# CV

The same facts live in `index.html`, `_cv/cv.html` (printed to `assets/Antra_Mahadkar_CV.pdf`) and `assets/Antra_Mahadkar_CV.docx` (separate Word copy; not linked from the site, doesn't feed the PDF). Sync rules: `CLAUDE.md`.

## PDF source: `_cv/cv.html`
- Print command is in its top comment. Launching Playwright's Chromium binary directly can die with "No usable sandbox!" and leave the old PDF in place, so confirm the PDF actually changed.
- `.page` is a fixed A4 box that clips overflow: check the bottom of both pages after adding text.
- Keep `letter-spacing` at .05em or less and content in normal flow, or the PDF's extracted text comes out split or out of order.

## Word copy
- Only floating text boxes, anchored to two body paragraphs (one per page); no body text.
- Every box is stored twice: DrawingML in `mc:Choice`, legacy VML in `mc:Fallback`. Change text, position and size in both.
- Boxes grow with their text, but nothing below them moves and the brackets around Experience don't stretch: after adding lines, shift those too.
- Bullet boxes are 129.2 mm wide so that no justified line is a near miss (Word squeezes those, LibreOffice clips them).
- Checking without Word: LibreOffice with Selawik named "Segoe UI" (same widths; set its ascent/descent to 2210/514 of 2048) and Carlito named "Calibri" and "Calibri Light" reproduces Word's line breaks almost exactly.
