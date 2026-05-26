# AI Complete Multilevel Map

Static pixel-art world map built with vanilla `HTML`, `CSS`, and `JavaScript`.

## What it does

- Uses `assets/MapBackground.png` as the actual map surface.
- Places a flag on every major path circle to represent a new level.
- Moves the character from flag to flag with left/right walking sprites.
- Shows the selected level details and full route progress in the side panel.

## Files

- `index.html` defines the world-map layout.
- `styles.css` contains the full UI and pixel-art presentation.
- `data.js` stores level positions, text, and sprite paths.
- `script.js` handles rendering, selection, and movement animation.

## Run locally

```powershell
python -m http.server 4173
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173).
