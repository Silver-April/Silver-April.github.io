# Silver April

Personal site for Silver April, published with GitHub Pages.

## Structure

- `index.html` — cover, navigation, and the four section shells.
- `assets/css/style.css` — all layout and typography.
- `assets/fonts/` — self-hosted Cormorant Garamond and La Belle Aurore.
- `assets/images/` — avatar, hero drawing, favicon, paper grain.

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
