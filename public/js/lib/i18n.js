/**
 * ES/EN language switch.
 *
 * Any element carrying [data-i18n] swaps its text and any element with
 * [data-i18n-aria] swaps its aria-label, using the dictionaries below.
 * JS-owned strings (labels set from code) read the same dictionary through
 * t(key). The choice is persisted in localStorage and broadcast through a
 * `langchange` CustomEvent so pages can react to it.
 */

const STORAGE_KEY = 'portfolio-lang';
const DEFAULT_LANG = 'es';

const DICTIONARIES = {
  es: {
    language: 'Idioma',
    about: 'Sobre mí',
    methodology: 'Metodología',
    loading: 'Cargando',
    backIntro: 'Volver a la intro',
    closePanel: 'Cerrar panel',
    readMore: 'Leer más',
    readLess: 'Leer menos',
    badgesPrev: 'Logro anterior',
    badgesNext: 'Logro siguiente',
    badgesButton: 'Ver mis badges recolectados',
    badgesTitle: 'Mis badges',
    badgesSections: 'Secciones visitadas',
    badgesCards: 'Items recolectados',
    badgesView: 'Ver mis badges',
    badgesCongratsTitle: '¡Felicitaciones!',
    badgesCongratsText: 'Recolectaste todos los items del portfolio. Desbloqueaste el badge final:',
    badgesFinalBadge: 'Explorador completo',
    prevCard: 'Card anterior',
    nextCard: 'Card siguiente',
    badgeAction: 'Acción',
    badgeImpact: 'Impacto',
    badgeClose: 'Cerrar logro',
    badgeCounter: 'Logro',
    experienceTabs: 'Experiencia',
    watchDemo: 'Ver demo',
    viewRepo: 'Repositorio',
    closeDemo: 'Cerrar',
    sendMail: 'Enviar mail',
    goLinkedIn: 'Ir a LinkedIn',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    prevSection: 'Sección anterior',
    nextSection: 'Sección siguiente',
    sectionsMenu: 'Menú de secciones',
    projects: 'Proyectos',
    contact: 'Contactar',
    experience: 'Experiencia',
    achievements: 'Logros',
    tools: 'Habilidades',
    myProjects: 'Proyectos',
    taglineJira: 'De 2-3 horas de auditoría manual a 30 segundos.',
    taglineHarness: 'Cualquier arnés, desde el navegador.',
    prevProject: 'Proyecto anterior',
    nextProject: 'Proyecto siguiente',
    featureHeading: '¿Qué función cumple?',
    ideaHeading: '¿Cómo surgió la idea?',
    problemsHeading: '¿Qué problemas resuelve?',
    goTo: 'Ir a',
    scrollToDetails: 'Bajar a los detalles',
    selectProject: 'Seleccionar proyecto',
    goToAchievements: 'Ir a Logros',
    goToExperience: 'Ir a Experiencia',
    goToSkills: 'Ir a Habilidades',
    goToContact: 'Ir a Contactar',
    goToJira: 'Ir a Jira Trace Mapper',
    goToQa: 'Ir a QA Flow Checker',
    goToHarness: 'Ir a Agents Manager',
    goToTweaker: 'Ir a Harness Tweaker',
    portfolioSections: 'Secciones del portfolio',
    tubeRegion: 'Metodología en 360°',
    methodHint: 'Arrastrá, usá la rueda o las flechas',
    methodArtifact: 'Artefacto'
  },
  en: {
    language: 'Language',
    about: 'About Me',
    methodology: 'Methodology',
    loading: 'Loading',
    backIntro: 'Back to the intro',
    closePanel: 'Close panel',
    readMore: 'Read more',
    readLess: 'Read less',
    badgesPrev: 'Previous achievement',
    badgesNext: 'Next achievement',
    badgesButton: 'View my collected badges',
    badgesTitle: 'My badges',
    badgesSections: 'Visited sections',
    badgesCards: 'Collected items',
    badgesView: 'View my badges',
    badgesCongratsTitle: 'Congratulations!',
    badgesCongratsText: 'You collected every item in the portfolio. Final badge unlocked:',
    badgesFinalBadge: 'Complete Explorer',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    badgeAction: 'Action',
    badgeImpact: 'Impact',
    badgeClose: 'Close achievement',
    badgeCounter: 'Achievement',
    experienceTabs: 'Experience',
    watchDemo: 'Watch demo',
    viewRepo: 'Repository',
    closeDemo: 'Close',
    sendMail: 'Send email',
    goLinkedIn: 'Open LinkedIn',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    prevSection: 'Previous section',
    nextSection: 'Next section',
    sectionsMenu: 'Sections menu',
    projects: 'Projects',
    contact: 'Contact',
    experience: 'Experience',
    achievements: 'Achievements',
    tools: 'Skills',
    myProjects: 'Projects',
    taglineJira: 'From 2-3 hours of manual audit to 30 seconds.',
    taglineHarness: 'Any harness, from the browser.',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    featureHeading: 'What does it do?',
    ideaHeading: 'How did the idea start?',
    problemsHeading: 'What problems does it solve?',
    goTo: 'Go to',
    scrollToDetails: 'Scroll to the details',
    selectProject: 'Select project',
    goToAchievements: 'Go to Achievements',
    goToExperience: 'Go to Experience',
    goToSkills: 'Go to Skills',
    goToContact: 'Go to Contact',
    goToJira: 'Go to Jira Trace Mapper',
    goToQa: 'Go to QA Flow Checker',
    goToHarness: 'Go to Agents Manager',
    goToTweaker: 'Go to Harness Tweaker',
    portfolioSections: 'Portfolio sections',
    tubeRegion: 'Methodology in 360°',
    methodHint: 'Drag, scroll or use the arrow keys',
    methodArtifact: 'Artifact'
  }
};

let current = DEFAULT_LANG;

function readStoredLang() {
  try {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  } catch (error) {
    return DEFAULT_LANG;
  }
}

function storeLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (error) {
    /* private mode / storage disabled: the switch still works for the session */
  }
}

function translateNodes(lang) {
  const strings = DICTIONARIES[lang] || DICTIONARIES[DEFAULT_LANG];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = strings[el.getAttribute('data-i18n')];
    if (value) el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const value = strings[el.getAttribute('data-i18n-aria')];
    if (value) el.setAttribute('aria-label', value);
  });
}

function syncSwitchButtons(lang) {
  document.querySelectorAll('button[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === lang));
  });
}

export function applyLang(lang) {
  current = lang;
  storeLang(lang);
  document.documentElement.lang = lang;
  translateNodes(lang);
  syncSwitchButtons(lang);
  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

export function getLang() {
  return current;
}

/** Dictionary lookup for strings set from JS (menu labels, panel copy). */
export function t(key) {
  const strings = DICTIONARIES[current] || DICTIONARIES[DEFAULT_LANG];
  return strings[key] || DICTIONARIES[DEFAULT_LANG][key] || key;
}

export function initLangSwitch() {
  document.querySelectorAll('button[data-lang]').forEach((button) => {
    button.addEventListener('click', () => applyLang(button.getAttribute('data-lang')));
  });

  applyLang(readStoredLang());
}
