# Silver April

Personal site for Silver April, published with GitHub Pages.

## Structure

- `index.html` — header, drawing viewer, navigation, and the four section shells.
- `assets/css/style.css` — layout, typography, viewer and greeting-card mechanics.
- `assets/js/main.js` — drag/click/keyboard control for the card cover.
- `assets/fonts/` — self-hosted Cormorant Garamond and La Belle Aurore.
- `assets/images/` — avatar, full drawing, left-half effect image, favicon, paper grain.

## Drawing viewer

The artwork uses its native 2263 × 1600 aspect ratio and is never cropped.
The left half has a separate processed overlay with vignette and chromatic fringing.
A paper greeting card covers the right half.

- Click the greeting card to slide it aside.
- Drag the tab at its edge (or use arrow keys when it has focus) to move it.
- When fully open, the full clear drawing is visible.

The greeting is in `index.html`, inside `.viewer__greeting`.

## Content

The `about`, `notes`, `works`, and `contact` sections are intentionally empty.
Add copy inside the matching `.section__content` container in `index.html`.

## Local preview

```powershell
python -m http.server 8000
```

Open <http://127.0.0.1:8000/>.

## Deployment

The site is static and is published from the `main` branch root by GitHub Pages.
Pushing to `main` updates <https://silver-april.github.io/>.
