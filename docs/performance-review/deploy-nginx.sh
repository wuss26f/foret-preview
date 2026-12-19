#!/usr/bin/env bash
# For a later approved deployment AFTER the navigation-refinement PR is merged. Not run by Codex.
set -euo pipefail
site_source=/home/wuss26f/foret-preview
site_target=/var/www/foretflagstaff

git -C "$site_source" fetch origin
git -C "$site_source" switch main
git -C "$site_source" pull --ff-only origin main

# Stop before copying if main does not yet contain the complete redesign.
for page in index.html about/index.html gallery/index.html hours-location/index.html \
  menu/index.html menu/breakfast/index.html menu/lunch/index.html menu/sides/index.html \
  menu/cocktails/index.html menu/coffee/index.html menu/matcha-tea/index.html \
  menu/juice-extras/index.html; do
  test -f "$site_source/$page"
done
test -f "$site_source/images/instagram-color.svg"
grep -q 'class="wrap home-gallery"' "$site_source/index.html"
test -f "$site_source/hero-slideshow.js"
grep -q 'id="hours-location"' "$site_source/index.html"

grep -q 'site.css?v=6' "$site_source/index.html"
grep -q 'About forêt' "$site_source/about/index.html"
sudo nginx -t
site_backup="/var/backups/foretflagstaff/$(date +%Y%m%d-%H%M%S)"
sudo install -d -m 0700 "$site_backup"
sudo cp -a -- "$site_target" "$site_backup/site"
sudo cp -a -- /etc/nginx "$site_backup/nginx"
printf 'Backup: %s\n' "$site_backup"
sudo install -d -m 0755 "$site_target"
# Explicit runtime allowlist: no repository metadata, review files, or build tools.
for directory in images about gallery hours-location menu; do
  sudo install -d -m 0755 "$site_target/$directory"
  sudo cp -a -- "$site_source/$directory/." "$site_target/$directory/"
done
for file in site.css navigation.js gallery.js hero-slideshow.js foret-menu.pdf; do
  sudo cp -a -- "$site_source/$file" "$site_target/"
done
# Copy the new homepage after its supporting files are available.
sudo cp -a -- "$site_source/index.html" "$site_target/index.html"

sudo chown -R root:root "$site_target"
sudo find "$site_target" -type d -exec chmod 0755 {} +
sudo find "$site_target" -type f -exec chmod 0644 {} +
sudo restorecon -RFv "$site_target"
sudo nginx -t
# Static file updates do not need an Nginx reload.
printf 'Deployed commit: '
git -C "$site_source" rev-parse HEAD
