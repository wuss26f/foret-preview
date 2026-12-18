# Loading performance

Two cold Chromium runs per viewport, cache disabled, controlled 4 Mbps download / 80 ms latency. Desktop 1440×1000 at DPR 1; Pixel 7 Android emulation at DPR 2. LCP observed for 20 seconds after DOMContentLoaded. These are lab results on this machine, not measurements of the Nginx domain or real Android hardware. Raw request lists and samples are included in before/after-performance.json.

| Mean measurement | Before desktop | After desktop | Before Android | After Android |
|---|---:|---:|---:|---:|
| Initial transferred bytes (decimal MB) | 4.874 | 0.993 | 4.874 | 0.908 |
| LCP | 10.088 s | 2.380 s | 10.118 s | 2.110 s |
| Layout shift score (CLS) | 0 | 0 | 0 | 0 |
| Transfer after decoding all page photos | 8.693 MB | 1.395 MB | 8.693 MB | 1.417 MB |

Initial bytes fell 79.6% desktop / 81.4% Android; LCP fell 76.4% / 79.1%. Final transfer does not include opening full-resolution gallery images; those originals are requested only when clicked.

## Image delivery and quality

- Hero: original corrected FLG PNG is retained. 640/960/1227px WebP sources; eager, high priority, explicit actual 1227×1536 proportions. Full-width source falls from 2,927,062 to 572,886 bytes.
- Story: 480/640/916px WebP sources, lazy, original 916×1220 proportions. Largest source falls from 1,584,581 to 249,844 bytes.
- Transparent header logo: 190/380/760px lossless WebP. The 380px source is 96,412 bytes versus 1,393,910; decoded alpha is identical to the Lanczos-resized original at every size.
- Six gallery thumbnails: 400/800px responsive WebP, lazy loading, actual source aspect ratios specified. `data-full` keeps the unchanged original files for the lightbox. Story and hero remain excluded from it.
- Footer SVG logo remains unchanged and is lazy loaded. Existing CSS crop, white backgrounds, layout and copy are unchanged.
- Photos use high-quality encoding (hero 94, story 92, thumbnails 90). Largest hero/story PSNR exceeds 41 dB; visual desktop/Android review confirmed image details and FLG lettering. Generated images come directly from originals; no illustration regeneration.

## Seasonal work

The visible foliage remains the same cached background. Previously the animation enhancer separately fetched and parsed the entire 150 KB garland to remove all but its glints. It now loads a 6 KB SVG containing exactly those same transformed glint groups, gradients and styles. The existing shared-source map still fetches each overlay source once for repeated instances. CSS/background and inline overlay roles are unchanged.

Existing snowfall is transform-based and already pauses when the tab is hidden. Ornament, bulb and steam animations now also pause in hidden tabs. Existing reduced-motion fallbacks remain intact. Actual independent opacity/brightness changes, reduced motion and hidden-tab pausing passed on desktop and Android emulation. No new recurring animation loop was introduced.

## Functional verification

All six original gallery images opened; close button, Escape and backdrop dismissal passed. Menu controls remain independent. Footer logo and all five animated decoration regions passed. No JavaScript errors or horizontal overflow. Desktop and Android screenshots are included.

## Reproduce

`python docs/performance-review/build-images.py` requires Pillow. Measurement script requires Playwright and `/usr/bin/chromium`; `PLAYWRIGHT_MODULE` may name an installed module's absolute path. Run `node docs/performance-review/measure.cjs after` with port 3000 free. Record baseline on the preceding main revision using the same script/settings. This local server does not add compression or production cache headers; both comparison passes use identical settings.

## Nginx deployment

Run `deploy-nginx.sh` on the Nginx server, or copy its commands. It updates `/home/wuss26f/foret-preview` from main, then copies HTML, CSS, JS, menu data/PDF, all images and fonts into `/var/www/foretflagstaff`. It does not delete files, copy Git/docs, or change Nginx configuration. No reload is required for static-file updates. GitHub Pages publishing does not update this server. Purge any HTML cache/CDN cache if configured on the live domain. CSS/changed-script query versions are bumped and WebP paths are new.
