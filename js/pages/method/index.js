/**
 * Methodology page entry point: the 360° tube plus the shared chrome (HUD,
 * loading veil, transitions, language and theme).
 */
import { METHOD_PANELS } from '/js/pages/method/content.js';
import { createTube } from '/js/pages/method/tube.js';
import { initHud } from '/js/lib/hud.js';
import { initLangSwitch } from '/js/lib/i18n.js';
import { initPageLoader } from '/js/lib/loader.js';
import { initPageTransitions } from '/js/lib/transitions.js';
import { initThemeSwitch } from '/js/lib/theme.js';

// HUD first: the theme and language modules bind to the sector buttons it
// renders.
initHud();
initPageLoader();
initPageTransitions();
initLangSwitch();
initThemeSwitch();

createTube({ panels: METHOD_PANELS });
