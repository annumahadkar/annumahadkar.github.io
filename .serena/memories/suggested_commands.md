# Suggested Commands

- Serve from repo root (favicon path is absolute): `python3 -m http.server 8080 --bind 127.0.0.1`; open `http://localhost:8080/`.
- Search `index.html` with truncation, as inline SVG lines are huge: `grep -n 'pattern' index.html | cut -c1-200`.
- JS syntax check: `node --check assets/js/main.js`.
- Print the main CV and copy it over the website's PDF: command and pitfalls in `mem:cv`.
- Memory reference check: `serena memories check`.
