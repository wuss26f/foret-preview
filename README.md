# Forêt website preview

Static Forêt Flagstaff redesign with a white background, forest-green styling, supplied logo and restaurant photos, a gallery, and the full-menu flipbook.

Run `python -m http.server 8000` from this directory and open http://localhost:8000 to preview. No installation or build is needed.

Edit `index.html` for content/layout, `site.css` for the presentation, `menu-inline.js` for the displayed menu content, `menu.js` for flipbook behavior, and `gallery.js` for the photo viewer. `menu-data.json` is a readable reference copy of the menu data; update it alongside `menu-inline.js` when menu content changes.

All required images, fonts, and the original menu PDF are included locally. Some gallery photos use AI-assisted clarity restoration. Confirm menu prices and opening hours with the restaurant before launch.

Footer logo: `images/foret-flg-footer.svg` preserves the full black Forêt FLG design from the supplied PDF. Header branding uses responsive lossless transparent WebP assets.

Responsive WebP thumbnails remain separate from original-resolution gallery lightbox images (`data-full`). The hero loads eagerly with high priority; below-fold photos load lazily. All decorative overlays and their runtime scripts, styles and SVG assets have been removed.

For the Nginx server, update the checkout and deploy HTML, CSS/JS, images, fonts and menu files using `docs/performance-review/deploy-nginx.sh`. GitHub Pages does not deploy the Nginx domain.

## Photography-led redesign

The redesign branch uses only the established white, Forêt green (#284a3e), supporting green text (#44574d), hover green (#365f4e), and existing neutral colors. No reference-site assets or colors are included. The local approved photos and both original logos are unchanged. Large responsive photography, editorial type, plain category links and open menu rows replace decorative cards. No new libraries, fonts or media are downloaded.

Pending Breakfast PR #21 is integrated: 14 Breakfast items on one page, eight pages total, with unchanged reference/display data and availability notes. The redesign is review-only until separately approved for merging and Nginx deployment. `site.css` is covered by the existing static deployment script CSS glob.
