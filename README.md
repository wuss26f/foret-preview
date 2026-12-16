# Forêt website preview

Static Forêt Flagstaff redesign with a white background, forest-green and gold accents, supplied logo and restaurant photos, a gallery, and the full-menu flipbook.

Run `python -m http.server 8000` from this directory and open http://localhost:8000 to preview. No installation or build is needed.

Edit `index.html` for layout and styles, `menu-inline.js` for the displayed menu content, `menu.js` for flipbook behavior, and `gallery.js` for the photo viewer. `menu-data.json` is a readable reference copy of the menu data; update it alongside `menu-inline.js` when menu content changes.

All required images, fonts, and the original menu PDF are included locally. Some gallery photos use AI-assisted clarity restoration. Confirm menu prices and opening hours with the restaurant before launch.

## Removing the festive decorations

Remove the `seasonal.css` stylesheet link from `index.html`, then delete `seasonal.css` and `images/seasonal/`. All decorations are CSS backgrounds in their own layout space. There is no added seasonal wording, animation, or holiday business information. The gallery lightbox and footer logo work independently.

Footer logo: `images/foret-flg-footer.svg` is a vector export of page 1 of the supplied original `images/foret_flg_finals.pdf`. The complete black Forêt FLG design is preserved; header branding uses its existing asset.

## Decorative motion

`seasonal-motion.js` progressively enhances only the existing garland ornaments, bauble clusters and divider bulbs. Each instance receives a randomized duration and negative phase delay; bulb glass fades between 60% and 118% brightness over 3–7 seconds while its colored glow fades between 22% and 100% opacity with identical timing. Each remaining ornament has a glass-clipped white-and-gold glint with an independent 1.35–2.95 second cycle. Glint position and size vary between ornaments and change at the invisible end of each cycle. Static SVG backgrounds remain as a fallback, and reduced-motion mode shows steady bulbs and static glints. Foliage stays in cached backgrounds; inline garlands contain only small glint overlays. Decorations ignore pointer input. Remove the script tag to disable motion; removing the seasonal stylesheet link disables enhancement entirely.

The five-bauble cluster above the footer tagline has been removed along with its reserved space; the footer garland remains. Seasonal asset URLs are versioned to refresh cached files when the artwork and motion implementation change together. Rendered frame comparisons and 18-second videos for normal motion, plus static reduced-motion controls, are in `docs/motion-correction-review/`. The previous live version did animate in normal-motion tests; its tiny glints and transparency-only bulb fades were visually weak. Reduced motion was disabled in those tests, so no user-device preference is inferred.

Garland overlays use the same centered tile origin as the background, including even tile counts. Resize measurements include automatic margins so coverage remains aligned across widths. Full-width rendered frame tests, per-ornament pixel comparisons, reduced-motion controls and garland close-up videos are in `docs/frequent-sparkle-review/`.

## Edge snowfall

`snowfall.css` and `snowfall.js` reuse the transparent original `images/seasonal/snowflake.svg` in fixed, clipped side regions. Starting positions span the outer 25% on desktop and 13% on mobile; independent multi-point drift occasionally reaches inward within 36%/18% side regions. There are 12 flakes on desktop and 6 on mobile, with randomized 12–25 second falls and negative staggered starts. Only transforms animate. The layer is inert and ignores pointer events, pauses on document visibility changes, and removes flakes when reduced motion is requested. Remove the snowfall stylesheet/script tags to disable it.

The stationary story illustration now uses `images/seasonal/mocha.svg`, with three staggered steam wisps, inline-enhanced by `seasonal-motion.js`. Steam remains inside its reserved SVG canvas and becomes static under reduced motion. The original `snowflake.svg` is unchanged and remains the source for edge snowfall.

Snowflake size ranges remain unchanged (10–28px desktop, 10–18px mobile). Drift directions, distances, phase and 8–18 second drift speeds vary independently; falling durations remain 12–25 seconds. The central 28% desktop / 64% mobile remains clear.

## Static candy canes

`candy-canes.css` places seven glossy SVG candy canes in reserved section padding and open corners on wide desktop screens, and three on mobile. Positions, sizes and angles are deterministic; canes do not animate or participate in snowfall. Every element is decorative, aria-hidden and pointer-transparent. Remove the stylesheet link and `.candy-cane` spans to remove this layer.
