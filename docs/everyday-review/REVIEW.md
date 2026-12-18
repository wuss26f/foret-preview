# Everyday café presentation

Removed all seasonal runtime references, six decoration styles/scripts, and the entire seasonal SVG asset directory. Removed the sparkle markup/keyframes, holiday-hours wording, cranberry/gold accents, illustration spacing and decorative divider borders. Header/footer garlands, lights, baubles, candy canes, snowfall, snowman, sled and steaming mocha no longer exist in the running page.

Preserved all café photo files and URLs, including the three gallery replacements, transparent header logo, black footer logo, full-resolution lightbox paths, original café/menu content and contact details. Kept responsive WebP sources, eager high-priority hero, explicit image dimensions and lazy below-fold photos. Updated responsive sizes for the restored everyday mobile widths. The original nonseasonal divider copy remains as café copy without its star or border.

Hero-to-menu spacing is 64px desktop / 48px mobile, with no illustration placeholder. White background and Forêt green accents remain throughout.

Verified desktop Chromium (1440×1000) and Pixel 7 Android emulation, plus overflow checks at 320/412/760/960/1440px:
- No seasonal DOM nodes, generated decorations, asset requests or visible wording.
- No missing assets or JavaScript errors; all page images decoded.
- All six gallery originals open without cropping; close button, Escape, backdrop, focus and scroll restoration pass. Header/story/logo excluded.
- All ten menu pages, previous/next controls, tabs, keyboard, Android touch swipe and enlarged menu modal pass.
- Full-page, gallery, story, top and footer screenshots reviewed for empty gaps and layout.

Merged source changes do not update the Nginx document root. The updated deploy script in docs/performance-review remains available for a separate server deployment. Historic review documents describe earlier revisions and are not loaded by the site.
