#!/usr/bin/env bash
# Run on the Nginx server. Does not discard local changes or delete server files.
set -euo pipefail
cd /home/wuss26f/foret-preview
git fetch origin
git switch main
git pull --ff-only origin main
sudo install -d /var/www/foretflagstaff/images /var/www/foretflagstaff/fonts
sudo rsync -a --chmod=D755,F644 -- index.html ./*.css ./*.js menu-data.json site-data.json foret-menu.pdf /var/www/foretflagstaff/
sudo rsync -a --chmod=D755,F644 -- images/ /var/www/foretflagstaff/images/
for page_dir in about gallery hours-location menu; do
  sudo install -d "/var/www/foretflagstaff/$page_dir"
  sudo rsync -a --chmod=D755,F644 -- "$page_dir/" "/var/www/foretflagstaff/$page_dir/"
done
sudo rsync -a --chmod=D755,F644 -- fonts/ /var/www/foretflagstaff/fonts/
# Static files require no Nginx configuration reload.
test -f /var/www/foretflagstaff/images/foret-owner-header-1227.webp
test -f /var/www/foretflagstaff/images/foret-gallery-burrito-full.jpeg
printf 'Deployed commit: '
git rev-parse HEAD
