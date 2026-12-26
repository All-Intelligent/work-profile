#!/bin/sh
# Run before each commit: gives the offline copy a new version when any file of the app changes
v=$(cat index.html detailed.html profil.html management.html circle.html disc.html manifest.webmanifest jspdf.umd.min.js *.png | sha256sum | cut -c1-12)
sed -i "s/^const VERSION = '[^']*'/const VERSION = '$v'/" sw.js
grep "^const VERSION" sw.js
