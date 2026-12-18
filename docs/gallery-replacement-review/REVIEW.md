# Gallery photo replacements (review only)

Only gallery tiles 3, 4 and 6 change. Tiles 1, 2 and 5, their image files and all non-gallery markup remain identical to main. No CSS, JavaScript, gallery behavior or decorations change.

- Tile 3: burrito and salad, supplied photo 2.
- Tile 4: overhead food and salads, supplied photo 4.
- Tile 6: three drinks, supplied photo 5.

The ZIP supplied JPEG originals, not WebP originals. They are retained byte-for-byte at full resolution (4480×5600, 6720×4480, 4480×6720). SHA-256 hashes, crop rectangles and thumbnail bytes are in assets.json. Square 400px/800px WebP thumbnails use high-quality encoding (90); crops retain the main subjects, including every drink. Existing lazy loading, responsive sizes, tile aspect ratio, rounded corners and ordering remain intact. Alt text and button labels describe each new photo.

Desktop Chromium and Pixel 7 Android emulation: all six lightboxes opened their full-resolution source, with contain sizing, visible close button, Escape, backdrop dismissal, restored focus and scroll, and no JS errors. Header/story/logo remain outside the gallery and the menu opens independently. All five animated decoration regions initialized.

Network checks confirmed no replacement full-resolution JPEG requests before enlargement; opening a replacement loads its original with exact natural dimensions. Responsive widths 320, 412, 760 and 1440 had no horizontal overflow. Visual review confirmed burrito, salad and all three drinks are visible. The gallery grid screenshots show all three replacements in place; full-photo screenshots show the uncropped originals in the lightbox.

This branch is for review only: no merge, publishing or Nginx deployment is authorized.
