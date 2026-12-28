// Converts any HTML file to PDF.
//
//   node html-to-pdf.js <html_file>        or: ./html_to_pdf.sh <html_file>
//
// The PDF gets the same name as the HTML file and is saved in the folder you run this from.
// Paper size and margins come from the HTML's own CSS (@page). Without that: A4, 10 mm margins.
// Needs Playwright, installed in this folder or in one above it.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const html = process.argv[2];
if (!html || !/\.html?$/i.test(html)) {
  console.error('Usage: node html-to-pdf.js <html_file>');
  process.exit(1);
}
if (!fs.existsSync(html)) {
  console.error(`File not found: ${html}`);
  process.exit(1);
}
const pdf = path.resolve(path.basename(html).replace(/\.html?$/i, '.pdf'));
const margin = { top: '10mm', right: '10mm', bottom: '10mm', left: '10mm' };

async function convert(browser) {
  const page = await browser.newPage();
  const missing = new Set(); // fonts, pictures or styles that didn't load
  page.on('requestfailed', (request) => missing.add(request.url()));
  page.on('response', (response) => { if (response.status() >= 400) missing.add(response.url()); });

  await page.goto(pathToFileURL(html).href);
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: pdf, format: 'A4', margin, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });

  console.log(`Saved ${pdf}`);
  for (const url of missing) console.error(`Warning: could not load ${url}`);
  if (missing.size) process.exitCode = 1; // the PDF is saved, but may look wrong
}

(async () => {
  const browser = await chromium.launch();
  try {
    await convert(browser);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
