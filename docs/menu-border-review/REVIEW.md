# Menu content border

Review branch `feat/menu-content-border`, based on `main` at `2148f9c`. The cancelled Android background work remains uncommitted in the original worktree and is excluded from this PR.

The shared `.menu-items` listing area now has a 1px Forêt-green border at 22% opacity, a pure-white interior, 2px corners and modest padding (16px vertical / 20px horizontal on desktop; 8px / 14px on mobile). Category navigation remains outside the border. Existing two-column desktop and one-column mobile layouts, fonts, tab styling, hover/focus effects, row dividers and all menu content are preserved. No shadow or navigation background band was added.

The shared generator references CSS v7 and generated pages are rebuilt consistently. The canonical future-deployment script's CSS guard is updated accordingly. No new runtime asset is required; after a later approved merge, deploy `site.css` and the regenerated HTML pages together using the existing cp-based runtime allowlist. No server was modified or deployed.

Verification: Chromium at 1440×1000 and Pixel 7 Android emulation. All seven categories preserve all 58 exact menu items, names, prices, descriptions and dietary labels; Breakfast has all 14 items. The default `/menu/` page also uses the border. Category navigation/back works. Every category fits at 320, 360, 412, 760, 960, 1440 and 1920px with no page or listing overflow. Computed borders, white interiors and active-tab green/white states were checked; screenshots were visually inspected. No JavaScript errors or missing assets. Details: `verification.json`.

| Review | Desktop | Android |
|---|---|---|
| Menu top | [Screenshot](desktop-menu-top.png) | [Screenshot](android-menu-top.png) |
| Complete Breakfast | [Screenshot](desktop-breakfast.png) | [Screenshot](android-breakfast.png) |
| Complete Coffee | [Screenshot](desktop-coffee.png) | [Screenshot](android-coffee.png) |

Review only: do not merge or deploy.
