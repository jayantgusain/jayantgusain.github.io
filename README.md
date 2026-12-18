# Khuraak · Free desi diet plan by Jayant Gusain

Live at https://jayantgusain.github.io (GitHub Pages: every push to `main` goes live in about a minute).

## Files
- `index.html`: page structure (questions screen + results with 4 tabs: Today · Plan · Progress · Learn).
- `css/app.css`: all styles.
- `js/core.js`: engine (calories, protein, meal plan), questions, results, daily checklist, weight trend, backup, install, stats.
- `js/game.js`: habit layer: XP + levels, daily mission + challenge, streak freeze, weekly report, Learn cards, Jay's Army counter.
- `js/boot.js`: starts the app.
- `js/food.js` + `js/fooddb.js`: food log and barcode scan; `tools/gen_fooddb.py` rebuilds fooddb.js from IFCT 2017; `js/vendor/zxing-wasm-reader.js` + `zxing_reader.wasm` (zxing-cpp, MIT) load only when scanning; the live camera scanner falls back to photo/typing.
- `sw.js` + `manifest.webmanifest` + `icon6-*.png`: offline support and home-screen app icon.
- `img/`: food photos (Wikimedia Commons, credits in the page footer). `og.jpg`: link preview card.

When you change a css/js file, bump its `?v=` number in `index.html` so phones load the new version.

User data stays in each visitor's browser (`localStorage` keys `bs-*`); "Save a backup" moves it between browsers.
Visit counts: GoatCounter (jayantgusain.goatcounter.com), no cookies.
