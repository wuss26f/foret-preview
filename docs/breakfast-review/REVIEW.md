# One Breakfast page

Combines Breakfast, A little more breakfast, and Little bites & weekends into a single Breakfast page with 14 items in their original order. Only the two extra page headings and their introductory subtitles are removed. The first Breakfast subtitle remains unchanged. Every item object is deeply equal to its source, including blank descriptions/labels, names, prices, asterisks and the Steak & eggs Friday/Saturday/Sunday availability sentence. The seven later pages are unchanged.

menu-inline.js and menu-data.json contain identical data. The page count is eight; shortcuts point to Breakfast 0, Lunch 1, Sides 2, Cocktails 3, Coffee 4, Matcha & tea 6, Juice & extras 7. Lunch follows Breakfast directly. Returning from the bottom of a long Breakfast page brings the next page into view; the enlarged menu resets its scroll position when navigating to/from Breakfast.

No CSS or font sizing changes were needed: the book and page already use automatic height, while the enlarged dialog scrolls vertically. The complete screenshots capture all 14 items in one continuous page. Enlarged top/bottom screenshots show the constrained viewport and the final Steak & eggs item without clipping.

Verified desktop Chromium 1440×1000 and Pixel 7 Android emulation:
- Exactly 14 rendered item objects and no duplicates, with exact names/prices/descriptions/dietary labels.
- Eight-page numbering, Breakfast → Lunch, previous/next, all category shortcuts and last-page disabled Next.
- Keyboard arrows and horizontal swipe navigation.
- Real CDP Android vertical touch scrolling increases scroll position without changing pages.
- Enlarged menu scrolls to the last item, exposes its complete availability note, navigates to Lunch and closes with Escape.
- No clipping, missing assets, JS errors or horizontal overflow (320/412/760/1440px checks).

Review only. Do not merge, publish or deploy yet.
