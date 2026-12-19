# Photography-led Forêt redesign — review only

## Reference and design

Visually inspected https://www.gjelina.com/ in Chromium before implementing. Its simple navigation, dominant photographic hero and direct editorial section structure informed the composition. No reference images, branding, text, colors, code or third-party services are included.

Forêt's original logo artwork and all approved image files are unchanged. The storefront gets a large, intentional FLG-sign crop. Existing café copy is organized with serif editorial headings and quiet sans-serif supporting text. About, gallery and menu use open layouts rather than cards. Gallery is three columns desktop, two tablet, one phone; all six images retain their positions and full-image viewer. The menu uses two open columns on desktop and one on mobile, plain category links, thin rules and readable type. No display fonts or new dependencies are downloaded.

## Exact existing palette

All CSS color literals were compared against previous main and use only the existing palette: white #ffffff, Forêt green #284a3e, hover green #365f4e, supporting text #44574d, existing ink #111111, border #dce4dc, neutral #f3f6f4 and existing dark-green dialog backdrop #13291fcc. Header logo retains its existing color filter; footer artwork remains black. No Gjelina colors were introduced.

## Customer changes preserved

Started from latest main (seasonal cleanup and all three gallery replacements already merged). Inspected every open PR: only Breakfast consolidation PR #21 was pending. Integrated its commit 014607a66ac77c462bdaa821502856f4ecb5cedd into this branch without merging or closing PR #21. Menu reference data and displayed source remain exactly identical to that pending version: all 14 Breakfast item objects are preserved, including every price, description, label, asterisk and weekend availability note. Eight pages total, Breakfast immediately followed by Lunch. Other categories are unchanged.

Original café prose, address, hours, phone, directions, Instagram and original menu PDF remain. No reservations, ordering or other service has been invented. Seasonal code/assets are still absent. Original full-resolution gallery paths and every actual image source URL are unchanged.

## Behavior and performance

Responsive WebP source sets, explicit dimensions, eager high-priority hero and lazy below-fold photos remain. Full-resolution originals were confirmed absent from network requests before enlargement. No external media requests, new libraries, autoplay video or page-entry effects. Deferred scripts preserve execution order. Menu changes render immediately rather than waiting through a decorative flip animation. Both native dialogs, photo contain sizing, Escape/backdrop close and focus restoration remain functional. Reduced-motion preferences retain immediate scrolling.

Compatible with the existing static Nginx deployment; `site.css` is included by the deployment script's CSS glob. This branch has not been merged or deployed to GitHub Pages or the Nginx domain.

## Verification

- Chromium desktop 1440×1000 and Pixel 7 Android emulation.
- No overflow at 320, 360, 412, 600, 760, 960, 1280, 1440 and 1920px.
- No JavaScript errors or missing assets; all page photos decoded.
- Five navigation links and valid page targets; both original logos and exact palette verified.
- All six original-resolution lightboxes, contain sizing, close button, Escape, backdrop, focus/scroll restoration and non-gallery image scope passed.
- Exact 14 Breakfast items, eight-page numbering, all category shortcuts, next/back, keyboard arrows, horizontal swipe, real vertical touch scrolling and enlarged-view clipping checks passed.
- Full-page and hero/menu/gallery/footer close-ups visually reviewed on desktop and Android.

## Screenshots

| View | Desktop | Android |
|---|---|---|
| Full page | [Desktop](desktop-full.png) | [Android](android-full.png) |
| Hero | [Desktop](desktop-hero.png) | [Android](android-hero.png) |
| Hero copy | [Desktop](desktop-hero-detail.png) | [Android](android-hero-detail.png) |
| Menu | [Desktop](desktop-menu.png) | [Android](android-menu.png) |
| Gallery | [Desktop](desktop-gallery.png) | [Android](android-gallery.png) |
| Footer | [Desktop](desktop-footer.png) | [Android](android-footer.png) |
| About | [Desktop](desktop-about.png) | [Android](android-about.png) |

Complete Breakfast and enlarged-menu top/bottom screenshots are in breakfast/. layout-verification.json records viewport and request/error checks.
