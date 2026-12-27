/**
 * Corner HUD: the quarter-circle wedge welded into the top-left corner of
 * every page — the core link (brand on intro, back arrow on about and
 * projects) plus three 30° ring sectors for theme, EN and ES.
 *
 * The markup lives here so the three pages cannot drift. Each page keeps an
 * empty `<div class="corner-hud" data-variant="brand|back">` and calls
 * initHud() before the theme and i18n modules bind their handlers, so the
 * sector buttons already exist when those run.
 *
 * Geometry, fills and states live in css/base/hud.css; state, persistence
 * and the artwork swap live in js/lib/theme.js and js/lib/i18n.js.
 */
import { initBadges } from './badges.js';

const SHAPE = `
  <svg class="corner-hud__shape" viewBox="0 0 260 260" aria-hidden="true">
    <defs>
      <!-- Diagonal sheen, same trick the artwork's holograms use -->
      <linearGradient id="hud-sheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#78f0ff" stop-opacity="0.2" />
        <stop offset="0.55" stop-color="#78f0ff" stop-opacity="0.05" />
        <stop offset="1" stop-color="#78f0ff" stop-opacity="0" />
      </linearGradient>
      <!-- Active-sector gradient: the old lang chip's cyan fill -->
      <linearGradient id="hud-sector-active" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#00beff" stop-opacity="0.6" />
        <stop offset="1" stop-color="#005abe" stop-opacity="0.7" />
      </linearGradient>
    </defs>
    <!-- Outer ring: quarter disc minus the inner quarter (evenodd) -->
    <path
      class="corner-hud__ring"
      fill-rule="evenodd"
      d="M0 0 H260 A260 260 0 0 1 0 260 Z M0 0 H150 A150 150 0 0 1 0 150 Z"
    />
    <!-- Inner concentric disc (clipped to the corner by the viewBox) -->
    <circle class="corner-hud__core" cx="0" cy="0" r="150" />
    <!-- Ring band split into three 30° sectors (theme 0–30°, EN 30–60°,
         ES 60–90° from the top edge) + the dividers that mark their seams;
         hover/active fills live in hud.css -->
    <path class="corner-hud__sector corner-hud__sector--theme" d="M150 0 L260 0 A260 260 0 0 1 225.17 130 L129.9 75 A150 150 0 0 0 150 0 Z" />
    <path class="corner-hud__sector corner-hud__sector--en" d="M129.9 75 L225.17 130 A260 260 0 0 1 130 225.17 L75 129.9 A150 150 0 0 0 129.9 75 Z" />
    <path class="corner-hud__sector corner-hud__sector--es" d="M75 129.9 L130 225.17 A260 260 0 0 1 0 260 L0 150 A150 150 0 0 0 75 129.9 Z" />
    <line class="corner-hud__divider" x1="129.9" y1="75" x2="225.17" y2="130" />
    <line class="corner-hud__divider" x1="75" y1="129.9" x2="130" y2="225.17" />
    <!-- Sheen over the whole wedge, on top of every fill -->
    <path class="corner-hud__sheen" d="M0 0 H260 A260 260 0 0 1 0 260 Z" />
  </svg>
`;

/* The core link is the one thing that changes per page: the brand on the
   intro, a back arrow to the intro everywhere else. The whole quarter disc
   is the hit area in both cases (css/base/hud.css clips it). */
const CORE = {
  brand: `<a class="corner-hud__brand" href="/about.html" data-no-zoom>Lucas<br>Pinto</a>`,
  back: `
    <a class="corner-hud__brand corner-hud__back" href="/intro.html" aria-label="Volver a la intro" data-i18n-aria="backIntro">
      <svg viewBox="0 0 10 18" fill="none" aria-hidden="true">
        <path d="M9 1 L1 9 L9 17" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </a>
  `,
};

/* Three equal 30° sector buttons over the ring band: each language owns its
   slice (aria-pressed marks the live one) and the theme toggle owns the top
   slice — its icon shows the mode the click switches to (sun while dark,
   moon while light), matching the aria-label. */
const SECTORS = `
  <button type="button" class="hud-sector hud-sector--es" data-lang="es" aria-pressed="true">
    <span class="hud-sector__label">ES</span>
  </button>
  <button type="button" class="hud-sector hud-sector--en" data-lang="en" aria-pressed="false">
    <span class="hud-sector__label">EN</span>
  </button>
  <button type="button" class="hud-sector hud-sector--theme theme-switch" aria-label="Cambiar a modo claro">
    <svg class="theme-icon theme-icon--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
    <svg class="theme-icon theme-icon--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  </button>
`;

/**
 * Fill every `.corner-hud[data-variant]` placeholder with the wedge. Safe to
 * call once per page; a mounted HUD is left untouched.
 */
export function initHud() {
  document.querySelectorAll('.corner-hud[data-variant]').forEach((hud) => {
    if (hud.dataset.mounted === 'true') return;
    const variant = hud.dataset.variant === 'brand' ? 'brand' : 'back';
    hud.innerHTML = SHAPE + CORE[variant] + SECTORS;
    hud.dataset.mounted = 'true';
  });
  // The collectible-badges button + checklist ride along on every page.
  initBadges();
}
