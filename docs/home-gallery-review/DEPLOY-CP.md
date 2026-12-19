# Homepage photos: later production deployment

Do not run these commands until this PR is approved and merged. No deployment or server-configuration change has been performed.

## Files

The static production structure is unchanged: root `index.html`, `site.css`, `navigation.js`, `gallery.js`, `foret-menu.pdf`; `images/`; `about/index.html`; `hours-location/index.html`; `menu/index.html` and all seven category directories. Keep `gallery/index.html`: it is now only a redirect fallback, not a main page. Copying the complete images directory includes all responsive candidates, both original logos, the full-color Instagram icon and the six deferred original photos.

## cp deployment

The canonical script [deploy-nginx.sh](../performance-review/deploy-nginx.sh) uses an explicit runtime allowlist, `cp -a`, root ownership, directory permissions 0755, files 0644, `restorecon`, and `nginx -t`. It excludes `.git`, `docs`, review artifacts and build tools. The added guard requires the new homepage photo grid to exist before copying.

For a later approved deployment on the server:

```bash
set -euo pipefail
cd /home/wuss26f/foret-preview
git fetch origin
git switch main
git pull --ff-only origin main
bash docs/performance-review/deploy-nginx.sh
```

The script itself is not executed as part of this PR. Updating static files alone does not require reloading Nginx.

## Exact production Nginx redirect

Inside the existing HTTPS `server { ... }` block serving `/var/www/foretflagstaff`, add these exact-match locations alongside the existing `location /` (not inside it):

```nginx
location = /gallery {
    return 301 "/#gallery";
}
location = /gallery/ {
    return 301 "/#gallery";
}
location = /gallery/index.html {
    return 301 "/#gallery";
}
```

After a later authorized configuration edit, validate and reload:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

This redirects the retired URL to the homepage photo section. The rules target production at the domain root. They are instructions only; no Nginx configuration has been changed.

GitHub Pages needs no server configuration: `gallery/index.html` has a zero-delay HTML refresh to `../#gallery` and an ordinary fallback link. Relative resolution preserves the repository subpath. Existing homepage `#gallery` links now use the real homepage section directly; the old JavaScript redirect mapping is removed to prevent loops. Other old section bookmarks continue to work.
