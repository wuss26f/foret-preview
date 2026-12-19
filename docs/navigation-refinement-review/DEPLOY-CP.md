# Navigation refinements: later cp deployment and URL redirects

Review only. Run these commands only after this refinement PR is approved and merged. No server configuration was changed.

The homepage now includes a four-photo crossfading hero, all six gallery photos followed by Hours & Location, contact details and a lazy Google Maps iframe. Shared navigation and footer links point to `/#hours-location`; Gallery is absent from navigation. Keep both `gallery/index.html` and `hours-location/index.html` as static redirect fallbacks. The menu and About pages remain separate.

## Later approved file deployment

```bash
set -euo pipefail
cd /home/wuss26f/foret-preview
git fetch origin
git switch main
git pull --ff-only origin main
# Fail before copying if the completed PR is not on main yet.
grep -q 'class="wrap home-gallery"' index.html
test -f hero-slideshow.js
grep -q 'site.css?v=6' index.html
grep -q 'About forêt' about/index.html
grep -q 'id="hours-location"' index.html
site_target=/var/www/foretflagstaff
site_backup="/var/backups/foretflagstaff/$(date +%Y%m%d-%H%M%S)"
sudo nginx -t
sudo install -d -m 0700 "$site_backup"
sudo cp -a -- "$site_target" "$site_backup/site"
sudo cp -a -- /etc/nginx "$site_backup/nginx"
printf 'Backup: %s\n' "$site_backup"
sudo install -d -m 0755 "$site_target"
for directory in images about gallery hours-location menu; do
  sudo install -d -m 0755 "$site_target/$directory"
  sudo cp -a -- "$directory/." "$site_target/$directory/"
done
sudo cp -a -- site.css navigation.js gallery.js hero-slideshow.js foret-menu.pdf "$site_target/"
sudo cp -a -- index.html "$site_target/index.html"
sudo chown -R root:root "$site_target"
sudo find "$site_target" -type d -exec chmod 0755 {} +
sudo find "$site_target" -type f -exec chmod 0644 {} +
sudo restorecon -RFv "$site_target"
sudo nginx -t
```

The runtime allowlist includes all seven menu-category directories through `menu/`, every responsive/full-resolution image and the color Instagram asset. It excludes `.git`, source/build tools and review artifacts. The new runtime file `hero-slideshow.js` and all nine `images/foret-hero-{croissants,breakfast,latte}-*.webp` variants are included. Original uploaded PNGs are not required or loaded. No additional local asset is required for the Google Maps iframe. The canonical deploy script is `docs/performance-review/deploy-nginx.sh` and uses the same cp approach. Copying static files alone does not require a reload.

## Exact Nginx redirects

In the existing HTTPS `server` block for foretflagstaff.com, alongside the generic `location /`, use these exact-match rules. Keep existing Gallery rules if already present rather than duplicating them.

```nginx
location = /gallery { return 301 "/#gallery"; }
location = /gallery/ { return 301 "/#gallery"; }
location = /gallery/index.html { return 301 "/#gallery"; }
location = /hours-location { return 301 "/#hours-location"; }
location = /hours-location/ { return 301 "/#hours-location"; }
location = /hours-location/index.html { return 301 "/#hours-location"; }
```

After a later authorized configuration edit:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

These instructions have not been executed. GitHub Pages requires no Nginx rules: the two relative HTML refreshes point to `../#gallery` and `../#hours-location`, preserving the repository subpath. Ordinary fallback links remain available. Existing homepage `#visit` and `#hours` bookmarks now resolve to the native `#hours-location` section without a redirect loop.
