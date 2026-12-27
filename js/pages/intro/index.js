import { initHud } from '/js/lib/hud.js';
import { initLangSwitch } from '/js/lib/i18n.js';
import { initThemeSwitch } from '/js/lib/theme.js';
import { initPageLoader, showLoader } from '/js/lib/loader.js';
import { initPageTransitions, setPageExitAnimation, VEIL_FADE_MS, wait } from '/js/lib/transitions.js';
import { zoomPageOut } from '/js/lib/page-zoom.js';
import { initBoardListScroll } from '/js/pages/intro/board.js';
import { initBoardSlider } from '/js/pages/intro/slider.js';

// HUD first: the theme and language modules bind to the sector buttons it
// renders.
initHud();
initPageLoader();
initPageTransitions();
initLangSwitch();
initThemeSwitch();
initBoardListScroll();
initBoardSlider();

// ---------- Exit dive (intro -> About / Methodology) ----------
// Scaling #page-zoom moves the WHOLE scene — background, navbar, chart and
// board overlays — as one camera move toward the pie. The veil lives
// outside the wrapper, so it fades in at normal scale over the dive's
// tail and navigation lands fully covered. The pie's centre opens the
// methodology page, so that exit dives too: you fall into the cylinder.
// Any other exit (or reduced motion) keeps the default plain veil.
const ZOOM_MS = 600;

setPageExitAnimation((url, anchor) => {
  if (!/\/(about|methodology)\.html$/.test(url.pathname)) return null;
  // Opted-out links (Lucas Pinto brand, Logros board) get the plain veil:
  // the dive belongs to the pie and the About links proper.
  if (anchor && anchor.hasAttribute('data-no-zoom')) return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  zoomPageOut({ origin: document.getElementById('chart'), duration: ZOOM_MS });

  // Veil covers exactly when the dive ends, then navigate (total = ZOOM_MS).
  return wait(Math.max(0, ZOOM_MS - VEIL_FADE_MS))
    .then(() => showLoader())
    .then(() => wait(VEIL_FADE_MS));
});
