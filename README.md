# Forêt website preview

Static Forêt Flagstaff redesign with a white background, forest-green and gold accents, supplied logo and restaurant photos, a gallery, and the full-menu flipbook.

Run `python -m http.server 8000` from this directory and open http://localhost:8000 to preview. No installation or build is needed.

Edit `index.html` for layout and styles, `menu-inline.js` for the displayed menu content, `menu.js` for flipbook behavior, and `gallery.js` for the photo viewer. `menu-data.json` is a readable reference copy of the menu data; update it alongside `menu-inline.js` when menu content changes.

All required images, fonts, and the original menu PDF are included locally. Some gallery photos use AI-assisted clarity restoration. Confirm menu prices and opening hours with the restaurant before launch.

## Removing the Christmas layer

Remove the `seasonal.css` stylesheet link and the `<p class="seasonal-greeting">` element from `index.html`, then delete `seasonal.css`. All Christmas colors, evergreen sprigs, and festive details live in that stylesheet; the gallery lightbox works independently. No holiday hours, specials, or events have been added.

Footer logo: `images/foret-flg-footer.svg` is a vector export of page 1 of the supplied original `images/foret_flg_finals.pdf`. The complete black Forêt FLG design is preserved; header branding uses its existing asset.
