# PR #24 completion: homepage contact section and readable navigation

The homepage order is unchanged hero → unchanged introduction → all six approved photos → Hours & Location → footer. No photo files, thumbnail crops, menu items, colors or existing contact facts changed. The introduction only changes its Hours & Location link target.

The new section preserves the approved address (2 S Beaver Street, #170, Flagstaff, AZ 86001), hours (Every day · 8am–3pm), clickable (928) 214-7280 telephone, original Google directions URL and Instagram link. It adds a lazy Google Maps iframe using that exact address. Google’s actual rendered map was visually checked on desktop and Android: its marker identifies Forêt Flg at 2 S Beaver St #170, Flagstaff, AZ 86001. Map close-ups are included because third-party map canvas text may not appear in DOM text extraction.

All shared Hours & Location links (desktop/mobile navigation, footers, Home intro and About) now point to the homepage `#hours-location` section. `hours-location/index.html` is a relative HTML redirect fallback to `../#hours-location`, preserving GitHub Pages prefixes. Old `#visit` and `#hours` bookmarks are mapped to the same native section without looping. The existing Gallery fallback remains.

Header links are 17px desktop, 16px in the narrower desktop breakpoint, and 17px in the mobile dropdown. The mobile Menu control is 16px. Instagram icons are 24×24px everywhere and retain full color. Mobile navigation closes after following a same-page section link and supports Escape.

## Verified

- Desktop Chromium 1440×1000 and Pixel 7 Android emulation.
- Full root/subpath route, refresh and legacy-link regression passed: ten content documents and two redirect fallbacks.
- Exact address/hours/telephone/directions values, section order, all six original gallery lightboxes/keyboard/close behavior and all 58 menu item objects passed.
- Native mobile menu, same-page section navigation and links from nested Coffee pages to the homepage contact section passed.
- Computed navigation sizes are 17px at desktop/phone, Instagram marks are 24px and untinted.
- Actual Google Maps iframe loaded and marker/address were visually reviewed on both devices.
- No missing assets or JavaScript errors in the route tests; no horizontal overflow at widths 320–1920px, including additional 1024/1100 checks for larger desktop labels.
- The hero, intro (except the requested link) and gallery markup remain equal to the previous PR #24 version.

Current screenshots show the complete homepage and the loaded third-party map. The embedded map has its own Google-controlled tiles/UI; close-up captures show the marker independently of full-page capture/compositing.

## Screenshots

| View | Desktop | Android |
|---|---|---|
| Complete Home | [View](desktop-home-full.png) | [View](android-home-full.png) |
| Hours & map | [View](desktop-hours-map.png) | [View](android-hours-map.png) |
| Map detail | [View](desktop-map.png) | [View](android-map.png) |

## Deployment

[DEPLOY-CP.md](DEPLOY-CP.md) covers the complete cp allowlist, permissions, restorecon and six exact Nginx redirects for Gallery and Hours & Location. Both static fallback directories must still be copied. Google Maps is an external lazy iframe and needs no local image asset or API key. The earlier gallery-only performance measurements are historical; no new combined-page LCP claim is made here.

No merge, deployment, publication or Nginx configuration edit was performed.
