# Lucas-Nahuel-Pinto.github.io

Professional QA portfolio — [lucas-nahuel-pinto.github.io](https://lucas-nahuel-pinto.github.io).

Bilingual (ES/EN) static site: a three.js pie-menu intro, an About page with a
methodology wheel, and a project carousel. No framework, no build step — plain
HTML, hand-written CSS and ES modules, published straight from `public/`.

## Stack

- Plain HTML + hand-written CSS + native ES modules (no bundler)
- three.js r186 (vendored, split build) for the intro scene
- Compiled Tailwind subset (vendored) on the About page
- GitHub Actions → GitHub Pages (`public/` published to `gh-pages`)

## Develop

Any static server works; there is nothing to install or compile:

```bash
python -m http.server 4321 --directory public
# or: bunx serve public
```

Then open <http://localhost:4321/> — it redirects to `/intro.html`.

## Pages

| Route | What it is |
|---|---|
| `/` | `index.html` redirect to `/intro.html` |
| `/intro.html` | 3D pie menu (three.js) + project board with slide overlay |
| `/about.html` | Profile, methodology wheel, face video, option panel |
| `/proyectos.html` | Project carousel with hero videos and info slides |

## Structure

```
public/                    ← the whole site, published as-is
  index.html               redirect to /intro.html
  intro.html, about.html, proyectos.html
  css/
    base/                  reset, shared design tokens, corner HUD
    pages/<page>/          per-page styles + page tokens
    vendor/                compiled Tailwind subset (About only)
  js/
    lib/                   shared modules (hud, theme, i18n, loader, ...)
    pages/<page>/          page entry point + its modules
  assets/
    media/
      backgrounds/         page artwork (day/night variants, veil, panel)
      icons/               SVG-board icon PNGs
      video/               hero and face videos
    vendor/                three.js r186 split build
  diagrams/                standalone diagram demos (served as-is)
  favicon*, site.webmanifest
```

## Conventions

- One entry module per page (`js/pages/<page>/index.js`); shared behaviour
  lives in `js/lib/`.
- The corner HUD is rendered by `js/lib/hud.js`: each page keeps an empty
  `<div class="corner-hud" data-variant="brand|back">` and the page entry calls
  `initHud()` before the theme and language modules bind.
- Shared tokens live in `css/base/tokens.css`; a page only adds what is its own
  in `css/pages/<page>/tokens.css`.
- Media is referenced by absolute path (`/assets/media/...`) so pages work from
  any route.
- `three.module.min.js` and `three.core.js` must stay together: the r186 build
  imports the core file, and removing it breaks the intro scene.

## Privacy rule

No employer data is ever published: screenshots and demo data are synthetic,
and a pre-publish sweep (`BK-\d`, employer identifiers, Atlassian URLs) must
return zero matches in `public/`.

## License

MIT
