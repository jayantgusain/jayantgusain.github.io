# Jayant Gusain · Free diet calculator

Live at https://jayantgusain.github.io (GitHub Pages: every push to `main` goes live in about a minute).

- `index.html`: the whole app (no build step, no server, no database).
- `sw.js` + `manifest.webmanifest` + `icon4-*.png` (lion JG icon): offline support and "Add to Home Screen" app icon.
- `og.jpg`: the preview card shown when the link is shared on WhatsApp/Instagram.

User data (plan, streak, weights) is stored only in each visitor's browser (`localStorage` keys `bs-*`).
Visitors can move it with "Save a backup" / "Restore a backup" on the results page.
