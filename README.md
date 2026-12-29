# Silver April

Personal site for Silver April, published with GitHub Pages.

## Structure

- `index.html` — header, drawing viewer, navigation, and the four section shells.
- `assets/css/style.css` — layout, typography, viewer, black cover and greeting.
- `assets/js/main.js` — opens the full drawing from either reply option.
- `assets/fonts/` — self-hosted Cormorant Garamond and La Belle Aurore.
- `assets/images/` — avatar, full drawing, left-half effect image, favicon, paper grain.

## Drawing viewer

The artwork uses its native 2263 × 1600 aspect ratio and is never cropped.

- The left half has a separate processed overlay with vignette, chromatic fringing,
  and a fade into the black cover and frame.
- The right half is a pure black field carrying the floating greeting and two replies.
- Choosing either reply (`Same to you` or `Warmest wishes`) slides the black field
  away, clears the left-half effect, and reveals the full drawing.
- The reveal is one-way; reload to see the greeting again.
- Without JavaScript, the viewer falls back to the full clear drawing.

The greeting and reply labels are in `index.html`, inside `.viewer__message`.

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
