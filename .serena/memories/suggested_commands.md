# Suggested Commands

- Serve from repo root (favicon path is absolute): `python3 -m http.server 8080 --bind 127.0.0.1`; open `http://localhost:8080/`.
- Search `index.html` with truncation, as inline SVG lines are huge: `grep -n 'pattern' index.html | cut -c1-200`.
- JS syntax check: `node --check assets/js/main.js`.
- Print a CV: `cd _cv && ./html_to_pdf.sh cv-unslop.html`. Copying it to the website, pitfalls and reading a PDF's text: `mem:cv`.
- Memory reference check: `serena memories check`.
