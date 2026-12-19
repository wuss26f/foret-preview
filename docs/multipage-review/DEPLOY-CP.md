# Production structure and cp deployment

PR #23 remains review-only. Do not run deployment until it is approved and merged. No production commands have been executed.

## Confirmed content

Every Instagram link now has one full-color gradient icon, without a green tint/filter. There are 38 placements across the 12 generated documents: desktop/mobile navigation, footers, About and Contact. Desktop/Android checks confirm decoding and no overflow. Instagram brand colors are an explicit icon exception; Forêt's site palette remains unchanged.

All active generated pages are free of holiday decoration references and the removed slogans. Historical review documents are not part of the production deployment.

## Required document-root structure

```text
/var/www/foretflagstaff/
├── index.html
├── site.css
├── navigation.js
├── gallery.js
├── foret-menu.pdf
├── about/index.html
├── gallery/index.html
├── hours-location/index.html
├── menu/
│   ├── index.html
│   ├── breakfast/index.html
│   ├── lunch/index.html
│   ├── sides/index.html
│   ├── cocktails/index.html
│   ├── coffee/index.html
│   ├── matcha-tea/index.html
│   └── juice-extras/index.html
└── images/
    ├── instagram-color.svg
    ├── foret-flg-footer.svg
    ├── foret-transparent-logo-*.webp
    ├── foret-owner-header-*.webp
    ├── foret-story-counter-original-*.webp
    ├── guest-*.webp
    ├── foret-gallery-*.webp
    ├── foret-gallery-*-full.jpeg
    └── remaining approved source images
```

Copy the complete `images/` directory so all responsive candidates and all six original-resolution gallery sources are included. The site uses system fonts; `fonts/` is not a runtime dependency. `menu-data.json`, `site-data.json` and the Python generator are editing/build sources; the production menu is already in the generated HTML. `.git`, `docs`, review screenshots/videos and `tools` are excluded by the runtime allowlist.

The exact commands are in [deploy-nginx.sh](../performance-review/deploy-nginx.sh). The script uses `cp`, never rsync; validates every required page and the new icon before copying; copies the homepage last; applies root ownership, directories 0755, files 0644 and `restorecon`; and checks Nginx configuration. It uses the server's existing SELinux file-context policy. It does not require changing Nginx rewrite rules or reloading Nginx for these static files.

Existing unrelated server files are not deleted. GitHub Pages publication does not deploy this directory.
