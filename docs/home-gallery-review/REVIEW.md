# Home photo grid — review only

All six approved photos now sit below the existing Home introduction and above the footer. The large storefront hero and introduction markup are byte-for-byte identical to previous main. Typography, existing palette, responsive photo assets, crops and menu/contact content are unchanged. The grid uses three columns desktop, two tablet and one phone with the existing generous gutters. No visible heading, slogan, decorative caption or introductory copy was added.

The same six-photo lightbox runs on Home, with complete original images, Left/Right keys, previous/next, Close, Escape and backdrop dismissal. Full-resolution image files are still requested only for intentional enlargement/navigation. All six thumbnails retain responsive sources, explicit dimensions, async decoding and lazy loading. The main hero keeps eager/high priority.

Gallery is removed from desktop and mobile navigation on every generated content page. Shared generator/template changes are committed, so rebuilding preserves the layout. `gallery/index.html` is now only a static zero-delay redirect to `../#gallery`, with a normal fallback link. This resolves correctly beneath the GitHub Pages repository prefix. The Home compatibility script no longer redirects `#gallery` away, avoiding loops. Other legacy section bookmarks remain supported.

## Verification

Chromium desktop 1440×1000 and Pixel 7 Android emulation passed:
- Eleven content pages plus the Gallery fallback load directly, refresh and work under `/foret-preview/`.
- Main navigation excludes Gallery and still reaches Home, Menu, About, Hours & Location, and external Instagram. Full-color Instagram marks remain.
- All 58 menu item objects, seven category pages and 14 Breakfast items remain unchanged.
- All six original-resolution lightboxes, keyboard arrows, previous/next wrapping, close button, Escape, backdrop, focus and scroll restoration pass on Home.
- Original photos are absent from requests before enlargement. About/header/footer images remain outside lightbox scope.
- Old `/gallery/` links resolve to the Home photo section. Existing `index.html#gallery` links remain native anchors instead of being redirected again.
- No JavaScript errors, missing assets, clipping or horizontal overflow at nine widths (320–1920px).
- Native mobile navigation and HTML menu remain usable without JavaScript.
- No approved image files, menu reference data or photo metadata changed.

Full-page screenshots: [Desktop](desktop-home-full.png), [Android](android-home-full.png). Lightbox screenshots and route checks are also included. Loading measurements are in performance.json.

## Later deployment

See [DEPLOY-CP.md](DEPLOY-CP.md) for the cp-only runtime allowlist and exact Nginx 301 rules for `/gallery`, `/gallery/` and `/gallery/index.html`. Keep the Gallery directory as the static fallback even though it is no longer a main page. No merge, publication, deployment or Nginx configuration edit has been performed.

## Loading performance

Single cold local Chromium sample per device/layout, cache disabled, controlled 4 Mbps download / 80 ms latency, 12-second observation window after DOMContentLoaded. Desktop 1440×1000 at DPR 1; Pixel 7 emulation at DPR 2. No CPU throttling. These are indicative lab samples, not production or physical-device measurements.

| Measurement | Desktop before | Desktop after | Android before | Android after |
|---|---:|---:|---:|---:|
| LCP | 1.856 s | 1.868 s | 1.672 s | 1.860 s |
| CLS | 0 | 0 | 0 | 0 |
| Transferred by 12 seconds | 0.640 MB | 1.429 MB | 0.555 MB | 0.934 MB |
| Original gallery requests | 0 | 0 | 0 | 0 |

More content naturally transfers additional optimized thumbnails. Native lazy loading initially fetched nearby images before the hero finished. A small guard now releases those images after the hero loads, or immediately on scroll intent; explicit low priority and native lazy loading remain. Square button geometry reserves the full grid space, avoiding layout shifts. A noscript style preserves normal photo display without JavaScript. All six no-JS thumbnails were scrolled into view and decoded; early scrolling with a deliberately delayed hero also released the guard successfully. No new library or observer loop was added.

Reproduce with `node tools/measure-home-gallery.cjs /path/to/baseline`, where baseline is a checkout/archive of main commit 312a845f7af78952d9b024b1856da90517d4582f containing index.html, site.css, navigation.js, gallery.js and images/. Playwright and Chromium are QA dependencies only, not site dependencies.
