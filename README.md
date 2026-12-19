# Forêt static website

A multi-page café website using the existing Forêt palette, approved original logos and responsive local photographs. No framework, backend or SPA routing is required.

## Pages

- `/` — Home
- `/menu/` — Breakfast by default
- `/menu/breakfast/`, `/menu/lunch/`, `/menu/sides/`, `/menu/cocktails/`, `/menu/coffee/`, `/menu/matcha-tea/`, `/menu/juice-extras/`
- `/about/`
- `/gallery/`
- `/hours-location/`

All URLs are real directories containing `index.html`; normal static Nginx `index index.html` and GitHub Pages work without rewrite rules. Links and assets are relative and also work under a repository subpath. Instagram is external. Old homepage `#menu`, `#story`, `#gallery` and `#visit` bookmarks redirect to the corresponding pages through a small compatibility script.

## Editing and serving

`menu-data.json` is the canonical menu reference; `site-data.json` contains approved photo metadata, contact details and allergen advisories. Run `python3 tools/build-site.py` after editing either source or the shared templates. Generated pages are committed, so serving needs no build step or Python installation. Edit `site.css` for styling, `navigation.js` for mobile-navigation support/legacy bookmarks, and `gallery.js` for the six-photo lightbox.

For local review: `python3 -m http.server 3000 --bind 0.0.0.0`, then open http://localhost:3000. Native mobile navigation and all HTML menu links also work without JavaScript. The original menu PDF remains a secondary download. Gallery originals load only on enlargement; keyboard arrows, previous/next, Escape, close and backdrop are supported.

## Review and deployment

This redesign is review-only until separately approved. It incorporates pending Breakfast and photography redesign work without merging those PRs. All seasonal runtime assets remain removed. Review screenshots and verification are in `docs/multipage-review/`.

The production document root is `/var/www/foretflagstaff` on Nginx. GitHub Pages does not update it. `docs/performance-review/deploy-nginx.sh` has been updated to include the new page directories for a later authorized deployment; it has not been run on the production server.
