#!/bin/sh
# Rebuild the CV and portfolio PDFs from the HTML sources (needs Chrome).
cd "$(dirname "$0")" && D=$(pwd -W 2>/dev/null || pwd)
C="/c/Program Files/Google/Chrome/Application/chrome.exe"
for x in "cv CV" "portfolio Portofolio"; do set -- $x
"$C" --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 --user-data-dir="${TMPDIR:-$TEMP}/cvchrome" --print-to-pdf="$D/../public/pdf/Alisha_Anggranidi_Salsabila_$2.pdf" "file:///$D/$1.html" 2>/dev/null
done
