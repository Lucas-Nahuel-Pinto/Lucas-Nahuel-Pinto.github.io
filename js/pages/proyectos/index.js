/**
 * Projects page entry point: carousel plus the hero video scrubs (QA, Jira
 * and Harness), each only meaningful while its own slide is active.
 */
import { PROJECTS } from '/js/pages/proyectos/data.js';
import { createCarousel } from '/js/pages/proyectos/carousel.js';
import { createVideoScrub } from '/js/lib/video-scrub.js';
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

const carousel = createCarousel({ projects: PROJECTS });

createVideoScrub({
  video: document.getElementById('slide-scrub-video'),
  sensitivity: 0.8,
  isEnabled: () => carousel.activeSlug() === 'qa-flow-checker'
});

createVideoScrub({
  video: document.getElementById('jtm-scrub-video'),
  sensitivity: 0.8,
  isEnabled: () => carousel.activeSlug() === 'jira-trace-mapper'
});

createVideoScrub({
  video: document.getElementById('harness-scrub-video'),
  sensitivity: 0.8,
  isEnabled: () => carousel.activeSlug() === 'harness-tweaker'
});
