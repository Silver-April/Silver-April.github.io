# Silver April

Personal site for Silver April, published with GitHub Pages.

## Structure

- `index.html` — dark/light shell, bio header, drawing viewer, navigation, sections.
- `assets/css/style.css` — layout, typography, viewer, theme transition, works tabs and side nav.
- `assets/js/main.js` — viewer reveal/restore, works tabs and collapsible side navigation.
- `assets/fonts/` — self-hosted La Belle Aurore, Cormorant Garamond,
  Instrument Sans and IBM Plex Mono.
- `assets/images/` — original avatar, full drawing, left-half effect image,
  page paper texture, favicon, grain.

## Drawing viewer

The artwork uses its native 2263 × 1600 aspect ratio and is never cropped. The viewer
is capped at 920px wide.

- The page starts black, with ivory type and the right-half black field blending into
  the surrounding interface.
- The left half has a separate processed overlay with vignette, chromatic fringing,
  and a fade into the black cover.
- The right half is a pure black field carrying the floating greeting and two large
  guided reply choices.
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

## Typography

- `La Belle Aurore` — signature and greeting.
- `Cormorant Garamond` — section titles, bio quote and long-form writing.
- `Instrument Sans` — navigation, works tabs, guided replies, side rail and utility controls.
- `IBM Plex Mono` — section indices, works subcategories, AIGC stamp and contact email.

## Navigation and content

- The header carries the large signature and an English bio.
- `about` holds the owner's personal statement translated into English.
- `works` has top-level tabs `text`, `visual`, and `other`. `text` contains `papers`
  and `reflections`; `visual` contains `drawing` and `photography`; `other` is empty.
  The works header also carries the `NO AIGC` stamp and the line
  “AIGC is not accepted here.” Its content area is deliberately tall and its tabs are
  larger to leave room for future work entries and selection links.
- `oc` is a reserved empty showcase stage for a future OC interaction. Its stage and
  section padding are deliberately generous for later design work.
- `contact` contains the mailto link to `silver_april@outlook.com`; on wide screens the
  heading and email sit on one line to keep the section short.
- `notes` was removed; the numbered sections are `about`, `works`, `oc`, `contact`.
- A collapsible left `index` rail provides a placeholder side navigation on desktop.
  It is hidden below 900px for now.

## Local preview

```powershell
python -m http.server 8000
```

Open <http://127.0.0.1:8000/>.

## Deployment

The site is static and is published from the `main` branch root by GitHub Pages.
Pushing to `main` updates <https://silver-april.github.io/>.
