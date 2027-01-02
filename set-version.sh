#!/bin/sh
# Run before each commit: gives the offline copy a new version when any file of the app changes (Linux and macOS)
sum() { if command -v sha256sum >/dev/null; then sha256sum; else shasum -a 256; fi; }
v=$(cat index.html detailed.html profil.html management.html circle.html disc.html decision.html situations.html synthesis.html mirror.html references.html store.js look.js charts.js voice.js help.js look.css manifest.webmanifest jspdf.umd.min.js *.png *.jpg | sum | cut -c1-12)
sed "s/^const VERSION = '[^']*'/const VERSION = '$v'/" sw.js > sw.js.tmp && mv sw.js.tmp sw.js
grep "^const VERSION" sw.js
