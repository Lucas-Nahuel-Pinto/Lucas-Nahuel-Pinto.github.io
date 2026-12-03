# Lucas-Nahuel-Pinto.github.io

Professional QA portfolio — [lucas-nahuel-pinto.github.io](https://lucas-nahuel-pinto.github.io).

Bilingual (ES/EN) static site: a three.js pie-menu intro, an About page with a
methodology wheel, and a project carousel. Pages are hand-written HTML, CSS and
vanilla ES modules served straight from `public/`; Astro is only the dev server
and the static build.

## Stack

- [Astro](https://astro.build) 7 — dev server + `dist/` build, no `src/` layer
- Plain HTML, hand-written CSS, ES modules (no framework)
- three.js r186 (vendored, split build) for the intro scene
- Compiled Tailwind subset (vendored) on the About page
- GitHub Actions → GitHub Pages (`dist/` published to `gh-pages`)

## Develop

```bash
bun install
bun run dev      # http://localhost:4321 → redirects to /intro.html
bun run check    # astro check
bun run build    # dist/
```

## Pages

| Route | What it is |
|---|---|
| `/` | Redirect to `/intro.html` (defined in `astro.config.mjs`) |
| `/intro.html` | 3D pie menu (three.js) + project board with slide overlay |
| `/about.html` | Profile, methodology wheel, face video, option panel |
| `/proyectos.html` | Project carousel with hero videos and info slides |

## Structure

```
public/
  intro.html, about.html, proyectos.html
  css/
    base/            reset, shared design tokens, corner HUD
    pages/<page>/    per-page styles + page tokens
    vendor/          compiled Tailwind subset (About only)
  js/
    lib/             shared modules (theme, i18n, loader, transitions, zoom)
    pages/<page>/    page entry point + its modules
  assets/
    media/
      backgrounds/   page artwork (day/night variants, veil, panel)
      icons/         SVG-board icon PNGs
      video/         hero and face videos
    vendor/          three.js r186 split build
  diagrams/          standalone diagram demos (served as-is)
  favicon*, site.webmanifest
```

## Conventions

- One entry module per page (`js/pages/<page>/index.js`); shared behaviour
  lives in `js/lib/`.
- Shared tokens live in `css/base/tokens.css`; a page only adds what is its own
  in `css/pages/<page>/tokens.css`.
- Media is referenced by absolute path (`/assets/media/...`) so pages work from
  any route.
- `three.module.min.js` and `three.core.js` must stay together: the r186 build
  imports the core file, and removing it breaks the intro scene.

## Privacy rule

No employer data is ever published: screenshots and demo data are synthetic,
and a pre-publish sweep (`BK-\d`, employer identifiers, Atlassian URLs) must
return zero matches in `dist/`.

## License

MIT
