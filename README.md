# 🎲 Random Photo

A small website made with **HTML, CSS, JavaScript and Python**.
Press **Get Photo** and a random photo from the `photos` folder (10 photos) appears in the box.

Author: **sharopovsino**

## How it works
- `index.html` — the page: title "Get Photo", the box and the button
- `style.css` — the design
- `script.js` — on click asks the Python server for a random photo and shows it
- `server.py` — Python server; `/random` picks a random photo from the `photos` folder
- `photos/` — 10 photos

## How to run
```bash
python3 server.py
```
Then open http://localhost:8000 and press **Get Photo**.

Without the Python server (for example on GitHub Pages) JavaScript picks the photo itself.

Photos: [picsum.photos](https://picsum.photos) (Unsplash).
