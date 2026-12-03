# Repository guide

Static QA portfolio. `public/` is the site: plain HTML, hand-written CSS and
native ES modules, published as-is to GitHub Pages by the workflow. There is no
framework, no bundler and no build step — do not add one without a reason.

## Development

Serve `public/` with any static server and open <http://localhost:4321/>:

```
python -m http.server 4321 --directory public
```

The root `index.html` redirects to `/intro.html`.

## Where things live

- `public/*.html` — one file per route (`index`, `intro`, `about`, `proyectos`).
- `public/css/base/` — reset, shared tokens, corner HUD. `public/css/pages/<page>/`
  — page styles and page tokens. `public/css/vendor/` — compiled Tailwind subset
  used only by About.
- `public/js/lib/` — shared modules. `public/js/pages/<page>/index.js` — page
  entry point.
- `public/js/lib/hud.js` — renders the corner HUD into the page's
  `<div class="corner-hud" data-variant="brand|back">` placeholder. Call
  `initHud()` first in the page entry: theme and i18n bind to its buttons.
- `public/assets/media/` — backgrounds, icons, video.
  `public/assets/vendor/` — three.js r186.
- `public/diagrams/` — standalone demos, served untouched.

## Rules

- Keep `three.core.js` beside `three.module.min.js`: the split r186 build
  imports it and the intro 3D breaks without it.
- Add new media under `public/assets/media/` and reference it by absolute path.
- New shared CSS variables go in `css/base/tokens.css`; page-specific ones stay
  in `css/pages/<page>/tokens.css`.
- Keep the HUD markup in `js/lib/hud.js` only; never paste it back into a page.
- Do not commit local browser artifacts (`.playwright-cli/`) — it is gitignored.
