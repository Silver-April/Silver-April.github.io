# Silver April

Personal site for Silver April, published with GitHub Pages.

## Structure

- `index.html` — dark/light shell, bio header, drawing viewer, navigation, and sections.
- `assets/css/style.css` — layout, typography, viewer, cover, theme transition and greeting.
- `assets/js/main.js` — opens the full drawing and switches the page to its paper theme.
- `assets/fonts/` — self-hosted Cormorant Garamond and La Belle Aurore.
- `assets/images/` — original avatar, full drawing, left-half effect image,
  page paper texture, favicon, grain.

## Drawing viewer

The artwork uses its native 2263 × 1600 aspect ratio and is never cropped. The viewer
is capped at 960px wide.

- The page starts black, with ivory type and the right-half black field blending into
  the surrounding interface.
- The left half has a separate processed overlay with vignette, chromatic fringing,
  and a fade into the black cover.
- The right half is a pure black field carrying the floating greeting and two replies.
- The greeting is a single sentence: “May the light return, and may it find you well.”
- Choosing either reply (`Same to you` or `Warmest wishes`) slides the black field
  away, clears the left-half effect, and reveals the full drawing.
- Once open, a `Restore` button appears below the viewer; Escape also restores the
  dark greeting state.
- At the same time the page crossfades from black to the drawing's own paper color and
  grain texture. The viewer edge becomes a thin brass frame, so it stays distinct
  against the matched paper.
- The avatar always uses the original `avatar.png`, unchanged in both themes.
- The reveal can be reversed with the restore control; it is no longer one-way.
- Without JavaScript, the viewer falls back to the full clear drawing.

The greeting and reply labels are in `index.html`, inside `.viewer__message`.

## Content

The header carries the large signature and an English bio. The `about` section holds
the owner's personal statement translated into English. The `notes`, `works`, and
`contact` sections remain empty.

## Local preview

```powershell
python -m http.server 8000
```

Open <http://127.0.0.1:8000/>.

## Deployment

The site is static and is published from the `main` branch root by GitHub Pages.
Pushing to `main` updates <https://silver-april.github.io/>.
