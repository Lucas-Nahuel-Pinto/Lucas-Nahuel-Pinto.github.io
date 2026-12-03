# Repository guide

Static QA portfolio. Pages are plain HTML in `public/`; Astro only provides the
dev server and the `dist/` build that GitHub Actions publishes to `gh-pages`.

## Development

Run the dev server in the background:

```
astro dev --background
```

Manage it with `astro dev stop`, `astro dev status`, `astro dev logs`.
`http://localhost:4321/` redirects to `/intro.html` (see `astro.config.mjs`).

## Where things live

- `public/*.html` — one file per route (`intro`, `about`, `proyectos`).
- `public/css/base/` — reset, shared tokens, corner HUD. `public/css/pages/<page>/`
  — page styles and page tokens. `public/css/vendor/` — compiled Tailwind subset
  used only by About.
- `public/js/lib/` — shared modules. `public/js/pages/<page>/index.js` — page
  entry point.
- `public/assets/media/` — backgrounds, icons, video.
  `public/assets/vendor/` — three.js r186.
- `public/diagrams/` — standalone demos, served untouched.

## Rules

- Keep `three.core.js` beside `three.module.min.js`: the split r186 build
  imports it and the intro 3D breaks without it.
- Add new media under `public/assets/media/` and reference it by absolute path.
- New shared CSS variables go in `css/base/tokens.css`; page-specific ones stay
  in `css/pages/<page>/tokens.css`.
- Do not commit build output (`dist/`, `.astro/`) or local browser artifacts
  (`.playwright-cli/`) — both are gitignored.
