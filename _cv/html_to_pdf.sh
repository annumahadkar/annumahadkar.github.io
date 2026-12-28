#!/usr/bin/env bash
# Converts any HTML file to PDF. The PDF gets the same name and is saved in the folder you run this from.
# Usage: ./html_to_pdf.sh <html_file>

if [ $# -ne 1 ]; then
  echo "Usage: $0 <html_file>" >&2
  exit 1
fi

# html-to-pdf.js sits next to this script, wherever you run it from
node "$(dirname "$(readlink -f "$0")")/html-to-pdf.js" "$1"
