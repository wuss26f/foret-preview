# Forêt multi-page redesign — review only

## Structure

The five main navigation items are normal links to separate static pages:

| Page | URL |
|---|---|
| Home | `/` |
| Menu (Breakfast by default) | `/menu/` |
| About | `/about/` |
| Gallery | `/gallery/` |
| Hours & Location | `/hours-location/` |

Every category also has a direct URL: `/menu/breakfast/`, `/menu/lunch/`, `/menu/sides/`, `/menu/cocktails/`, `/menu/coffee/`, `/menu/matcha-tea/`, `/menu/juice-extras/`. The Menu landing page is a static Breakfast default, not an additional category. Each Breakfast document contains all 14 items exactly once. There are 12 generated HTML documents. No client-side rendering, SPA history, backend or Nginx rewrite rules are needed.

All links, styles, scripts and photo sources are relative. Every page works at the site root and under `/foret-preview/`. Each page has the same header/footer, a current-page navigation state, and native accessible mobile navigation. Menu categories use ordinary links with their own current-category state. The native navigation and HTML menu also work without JavaScript.

## Design and copy

Visually inspected both Gjelina references in Chromium before implementation, including the menu category and item presentation. Their clear navigation, photographic scale and editorial structure informed the design. No Gjelina images, branding, text, code or colors are included. An additional screenshot was not present as a downloadable attachment; both linked references were inspected directly.

The approved Forêt logos and every café photograph remain unchanged. Home uses the storefront as its primary image; About uses the approved counter photograph; Gallery retains all six photos in their current order, including the burrito/salads/three-drinks replacements. Styling uses only the existing white, green #284a3e, hover #365f4e, supporting text #44574d and existing neutral/backdrop colors. The approved palette is recorded in site-data.json and checked by the static audit.

Copy is factual and concise. The slogans, decorative headings and marketing subtitles from the previous designs are removed. Address, hours, telephone, Google directions, Instagram and the original secondary menu PDF are preserved. No Events, Reservations, Delivery, ordering or other services are added. All seasonal runtime assets, markup and effects remain removed.

## Menu preservation

Inspected latest main and pending PRs #21 and #22. Their Breakfast consolidation, approved photo replacements, seasonal cleanup and photographic work were incorporated on this branch without merging or closing those PRs. This request supersedes their conflicting one-page/flipbook layout.

All 58 menu item objects are deeply identical to the preserved source, in the same order: Breakfast 14, Lunch 4, Sides 6, Cocktails 7, Coffee 11, Matcha & tea 9, Juice & extras 7. Both former Coffee pages now share one Coffee category. Names, prices, descriptions, labels, asterisks, Steak & eggs Friday/Saturday/Sunday availability, syrup note and all allergen advisories remain unchanged. Only category titles and nonfactual promotional subtitles were simplified as requested.

The menu is generated HTML and scrolls normally. The flipbook runtime, inline menu script, page numbers, next/back controls, book styles, turn animations, enlarged-menu dialog and swipe-to-turn code are removed. Gallery enlargement remains independent and now supports previous/next buttons and Left/Right keys as well as Close, Escape and backdrop dismissal.

## Performance and maintenance

Responsive optimized WebP, explicit image dimensions, lazy below-fold photos and deferred original gallery files remain. Only primary Home/About photos have explicit eager/high priority; header branding uses normal browser priority. The selected lightbox original is loaded only on enlargement or intentional next/previous navigation, with no full-image preload.

No frontend dependencies, additional fonts, autoplay video or decorative animation. No external media requests are needed. `site-data.json` and `menu-data.json` are build-time source files; pages do not fetch them. `python3 tools/build-site.py` regenerates every shared header/footer and menu document using only Python's standard library. Generated HTML is committed and needs no build step when served.

The future Nginx deployment script has been updated to include all nested page directories. No deployment has been performed. Production remains `/var/www/foretflagstaff`; GitHub Pages does not update it.

## Verification

Desktop Chromium 1440×1000 and Pixel 7 Android emulation passed:
- All 12 pages loaded directly and after refresh, including every category.
- Every route worked under the repository prefix `/foret-preview/`, with local links/assets remaining beneath that prefix.
- All five primary navigation links navigated to distinct pages, not hashes.
- All 58 menu item objects were checked against the reference data, including descriptions, prices, labels and notes; Breakfast has exactly 14 items.
- Every category link and active state was checked. All local photo, source-set, original image, PDF and anchor targets exist.
- Six lightboxes displayed their complete original image at its exact natural dimensions; Close, Escape, backdrop, focus and scroll restoration passed. Left/Right, previous/next and wrapping passed.
- No full-resolution gallery image was requested before an enlargement action.
- Keyboard-operated native mobile menu, Escape and focus restoration passed; menu content and native mobile navigation also passed with JavaScript disabled.
- Old `#menu`, `#story`, `#gallery` and `#visit` homepage bookmarks redirected to their new pages.
- No JavaScript errors, missing assets or horizontal overflow at 320, 360, 412, 600, 760, 960, 1280, 1440 and 1920px.
- Full-page desktop/mobile screenshots of Home, Breakfast, About, Gallery and Hours & Location were visually reviewed.

Audit: `python3 tools/audit-site.py`. Browser checks: `node tools/verify-site.cjs` with Playwright installed and Chromium available; set `PLAYWRIGHT_MODULE` or `CHROMIUM_PATH` when needed. Port 3004 must be free. The test server simulates both root and repository-subpath hosting. These are local static-hosting tests, not claims of production deployment or physical Android device testing.

## Review screenshots

| Page | Desktop | Android |
|---|---|---|
| Home | [View](desktop-home-full.png) | [View](android-home-full.png) |
| Breakfast | [View](desktop-breakfast-full.png) | [View](android-breakfast-full.png) |
| About | [View](desktop-about-full.png) | [View](android-about-full.png) |
| Gallery | [View](desktop-gallery-full.png) | [View](android-gallery-full.png) |
| Hours & Location | [View](desktop-location-full.png) | [View](android-location-full.png) |
| Lightbox | [View](desktop-lightbox.png) | [View](android-lightbox.png) |

No merge, GitHub Pages publication or Nginx deployment is authorized for this review branch.

## Instagram and deployment update

Full-color Instagram icons are now present in all 38 Instagram links across the 12 pages, including mobile navigation, footers, About and Contact. The icon retains its brand colors without a tint; the café palette is unchanged. See desktop-instagram-check.png and android-instagram-check.png. Holiday and slogan audits still pass. The deployment script now uses cp exclusively and includes all nested pages, all image assets, permissions and restorecon; see DEPLOY-CP.md. It has not been executed on production.
