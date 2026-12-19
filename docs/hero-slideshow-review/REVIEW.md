# PR #24 — four-photo homepage hero

Review only. Same `feat/home-photo-grid` branch and PR #24. Nothing merged, published or deployed.

The unchanged corrected FLG storefront is first, followed by the actual uploaded croissant, breakfast and latte photographs extracted from `{F1174384-09FE-4B5C-AB9B-B3FD8F71F133}.zip`. Source PNG hashes are recorded in `source-photos.json`; the uploads remain outside the production repository. Nine responsive WebPs (480px, 768px and original width per photograph) total 1,474,040 bytes. The three largest variants total 790,974 bytes, versus 6,771,407 bytes for the uploaded PNGs. No new PNG originals are requested by the homepage. Existing storefront WebPs are byte-for-byte unchanged.

The header and hero dimensions retain their existing breakpoint rules. Four absolutely positioned layers use only opacity, with a 1.8-second ease-in-out crossfade. The next selection begins approximately every six seconds, including the fade; if a network response is late, the current image stays visible until its replacement has decoded. Each new photo has individually set desktop/mobile focal points. No captions, marketing copy, zooms or movement were added.

Only the first hero has a real initial `src/srcset`, eager loading and high fetch priority. After that hero decodes and paints, the next photo loads at low priority. Each selected photo triggers only its next neighbor's progressive load. `HTMLImageElement.decode()` completes before every transition; failures preserve the visible photo. Indicators have descriptive accessible names and pressed states, with a pause/play button and manual-only live announcement. Keyboard focus pauses autoplay until focus leaves; explicit Pause remains paused. Document visibility changes pause/resume the timer. Reduced motion disables autoplay and all fades, keeps manual selection, and labels/disables the autoplay control. Without JavaScript, the existing storefront remains visible and inactive controls remain hidden.

The six-photo Home grid and all six full-resolution lightboxes, Hours & Location and Google Map, enlarged navigation, full-color Instagram icons, exact menu content and all other approved work are preserved. The template/generator and generated HTML were updated together; regeneration is deterministic. The original palette audit passes.

## Rendered verification

Chromium desktop (1440×1000) and Pixel 7 Android emulation, normal motion:

- Both complete recordings show storefront → croissants → breakfast → latte → storefront, including the final return fade. Sampled rendered opacity values have intermediate fade frames, a decoded fully opaque backing image in every frame, and unchanged hero height throughout.
- All four images and focal points inspected on both viewport types. All indicators, Pause/Play, keyboard focus pause/resume, and reduced-motion manual selection checked. Hidden-tab timer behavior verified by a simulated document visibility change.
- No horizontal overflow at 320, 360, 412, 600, 760, 960, 1440 and 1920px. No page JavaScript errors, homepage PNG requests or full-resolution gallery requests during rotation.
- Existing regression suite passes on both devices: 12 direct/refreshed/subpath routes, 58 exact menu items (14 Breakfast items), all six full uncropped lightboxes with previous/next, keyboard, focus restoration and close controls, mobile navigation, legacy redirects and relative asset paths. No missing assets or JavaScript errors.
- No-JavaScript storefront and native page/navigation fallbacks remain usable.

Actual sampled values are in `verification.json` and `*-animation-samples.json`. These are browser-emulation checks; no physical Android handset was available.

| Review | Desktop | Android |
|---|---|---|
| Complete rotation | [Video](desktop-complete-rotation.mp4) | [Video](android-complete-rotation.mp4) |
| Full Home | [Screenshot](desktop-home-full.png) | [Screenshot](android-home-full.png) |
| Storefront / FLG | [Screenshot](desktop-slide-1.png) | [Screenshot](android-slide-1.png) |
| Croissants | [Screenshot](desktop-slide-2.png) | [Screenshot](android-slide-2.png) |
| Breakfast | [Screenshot](desktop-slide-3.png) | [Screenshot](android-slide-3.png) |
| Latte | [Screenshot](desktop-slide-4.png) | [Screenshot](android-slide-4.png) |

## Reproduce

```bash
python tools/build-site.py
python tools/audit-site.py
PLAYWRIGHT_MODULE=/path/to/playwright node tools/verify-site.cjs
PLAYWRIGHT_MODULE=/path/to/playwright node tools/verify-hero.cjs
PLAYWRIGHT_MODULE=/path/to/playwright node tools/measure-hero-initial.cjs /path/to/baseline-archive
```

The browser scripts use `/usr/bin/chromium`; Playwright's ffmpeg binary is also required for video recording. The original baseline for this change is commit `3f0968c4adb51ed16a3d0882c92bc2e7d8b5a27c`.

## Production files, after later approval

See [the complete cp deployment commands and Nginx redirect instructions](DEPLOY-CP.md). The runtime structure is:

```text
/var/www/foretflagstaff/
  index.html
  site.css
  navigation.js
  gallery.js
  hero-slideshow.js                    # new
  foret-menu.pdf
  images/                             # all existing approved assets plus nine new hero WebPs
  about/index.html
  gallery/index.html                  # Home #gallery fallback
  hours-location/index.html           # Home #hours-location fallback
  menu/index.html
  menu/{breakfast,lunch,sides,cocktails,coffee,matcha-tea,juice-extras}/index.html
```

Only allowlisted runtime directories/files are copied, with homepage last; `.git`, tools, reference JSON, ZIP/PNG uploads and review artifacts are excluded. Permissions and `restorecon` are included. No Nginx configuration was changed. GitHub Pages does not update the Nginx domain.

## Loading comparison

Three paired cold runs per device, local Chromium with cache disabled, 4 Mbps download / 80 ms latency, sampled five seconds after DOMContentLoaded. Values below are medians, not production field measurements.

| Device | Initial LCP before → after | CLS | Transferred at 5s before → after |
|---|---|---|---|
| Desktop | 1.904s → 1.832s | 0 | 1.411 MB → 1.630 MB |
| Android | 1.408s → 1.456s | 0 | 0.936 MB → 1.156 MB |

The additional ~220 KB at five seconds includes the progressively decoded second hero photo plus the small slideshow code/markup. The storefront asset and its transferred size are unchanged; no other slide PNG or full gallery original is fetched. Later slides add their optimized WebP only as the rotation progresses. Initial LCP stayed comparable in this small sample. `initial-performance.json` contains all runs. `performance.json` retains an earlier single 12-second sample collected while other browser/video checks were running; its desktop timing is noisy and is not used for the comparison above.
