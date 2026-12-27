# YellowFlash Data Analyst Games

Multi-page story games: SQL, Python, MongoDB, Power BI — 20 levels each.

## GitHub Pages release

1. GitHub-ல ஒரு new repository create பண்ணுங்க (Public), e.g. `data-analyst-games`.
2. இந்த folder-ல இருக்க எல்லா files-ம் upload பண்ணுங்க (`index.html`, `sql.html`, `python.html`, `mongodb.html`, `powerbi.html`, `assets/` folder).
3. Settings → Pages → Branch: `main` → Save.
4. Link வரும்: `https://<username>.github.io/data-analyst-games/`

## Google Analytics

`assets/game.js` மேல இருக்க `GA4_MEASUREMENT_ID: ""` ல உங்க GA4 ID (G-XXXXXXXXXX) போடுங்க.
Empty-ஆ இருக்குற வரை எந்த tracking-ம் load ஆகாது.

## Files

- `index.html` — home + Learning section
- `sql.html` / `python.html` / `mongodb.html` / `powerbi.html` — ஒவ்வொரு game-க்கும் தனி page
- `assets/game.css`, `assets/game.js` — shared design + engine
- `assets/data-*.js` — ஒவ்வொரு game-ஓட 20 levels data
