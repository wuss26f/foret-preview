# Forêt static website

A multi-page café website using the existing Forêt palette, approved original logos and responsive local photographs. No framework, backend or SPA routing is required.

## Pages

- `/` — Home
- `/menu/` — Breakfast by default
- `/menu/breakfast/`, `/menu/lunch/`, `/menu/sides/`, `/menu/cocktails/`, `/menu/coffee/`, `/menu/matcha-tea/`, `/menu/juice-extras/`
- `/about/`
- Homepage `/#gallery` — six-photo grid; `/gallery/` is a static redirect fallback
- Homepage `/#hours-location` — hours, contact details and lazy Google Maps embed; `/hours-location/` is a static fallback

All URLs are real directories containing `index.html`; normal static Nginx `index index.html` and GitHub Pages work without rewrite rules. Links and assets are relative and also work under a repository subpath. Instagram is external. Old homepage `#menu` and `#story` bookmarks redirect to their pages; `#visit`/`#hours` target the homepage contact section. `#gallery` remains a native homepage photo anchor.

## Editing and serving

`menu-data.json` is the canonical menu reference; `site-data.json` contains approved photo metadata, contact details and allergen advisories. Run `python3 tools/build-site.py` after editing either source or the shared templates. Generated pages are committed, so serving needs no build step or Python installation. Edit `site.css` for styling, `navigation.js` for mobile-navigation support/legacy bookmarks, and `gallery.js` for the six-photo lightbox.

For local review: `python3 -m http.server 3000 --bind 0.0.0.0`, then open http://localhost:3000. Native mobile navigation and all HTML menu links also work without JavaScript. The original menu PDF remains a secondary download. Gallery originals load only on enlargement; keyboard arrows, previous/next, Escape, close and backdrop are supported.

## Review and deployment

The homepage photo move is review-only until separately approved. The underlying multi-page redesign, Breakfast consolidation and approved photo replacements are already preserved from main. All seasonal runtime assets remain removed. Current review screenshots and verification are in `docs/home-gallery-review/`; earlier reviews remain archived.

The production document root is `/var/www/foretflagstaff` on Nginx. GitHub Pages does not update it. `docs/performance-review/deploy-nginx.sh` has been updated to include the new page directories for a later authorized deployment; it has not been run on the production server.

## Homepage photo grid

All six approved photos now appear below the unchanged Home introduction and above the footer, with lazy responsive thumbnails and keyboard-enabled full-image lightboxes. Gallery is removed from all shared navigation. The old `/gallery/` document redirects to `../#gallery`; Home no longer redirects its own `#gallery` bookmark. Production cp deployment and the exact optional Nginx 301 rules are in `docs/home-gallery-review/DEPLOY-CP.md`. No deployment has been performed.

## Homepage Hours & Location

Hours, address, clickable telephone, directions and a lazy Google Maps iframe sit below the photo grid. Every shared Hours & Location link targets the homepage section. Header links are 16–17px, mobile links 17px, and full-color Instagram icons 24px. Updated screenshots and complete cp/Nginx instructions are in `docs/home-location-review/`.
