/**
 * Collectible badges: a persistent checklist of portfolio sections visited
 * and items collected. The catalog mirrors the about panels' data (section
 * ids, card ids derived the same way option-panel.js derives them).
 * Progress lives in localStorage; the top-right button + checklist modal
 * are mounted once per page from initHud().
 */
import { getLang, t } from './i18n.js';

const STORAGE_KEY = 'portfolio-badges-v1';

const SECTIONS = [
  { id: 'page:intro', es: 'Intro', en: 'Intro' },
  { id: 'page:about', es: 'About', en: 'About' },
  { id: 'page:methodology', es: 'Metodología', en: 'Methodology' },
  { id: 'page:proyectos', es: 'Proyectos', en: 'Projects' },
  { id: 'panel:experiencia', es: 'Experiencia', en: 'Experience' },
  { id: 'panel:metodologia', es: 'Metodología', en: 'Methodology' },
  { id: 'panel:resueltos', es: 'Logros', en: 'Achievements' },
  { id: 'panel:herramientas', es: 'Habilidades', en: 'Skills' },
  { id: 'panel:proyectos', es: 'Proyectos', en: 'Projects' },
  { id: 'panel:contacto', es: 'Contacto', en: 'Contact' }
];

const CARD_GROUPS = [
  {
    es: 'Experiencia',
    en: 'Experience',
    cards: [
      { id: 'exp-endava-patients', es: 'Plataforma de pacientes', en: 'Patient platform' },
      { id: 'exp-endava-shield', es: 'Autorizaciones', en: 'Authorizations' },
      { id: 'exp-endava-invoice', es: 'Reclamos y facturación', en: 'Claims & billing' },
      { id: 'exp-upex-aichip', es: 'TMS con IA', en: 'AI Test Management System' },
      { id: 'exp-upex-cycle', es: 'Ciclo de QA', en: 'QA cycle' },
      { id: 'exp-upex-harness', es: 'Arnés de OpenCode', en: 'OpenCode harness' }
    ]
  },
  {
    es: 'Logros',
    en: 'Achievements',
    cards: [
      { id: 'logro-scales', es: 'Balance de pruebas', en: 'Test balance' },
      { id: 'logro-code', es: 'Optimización de código', en: 'Code optimization' },
      { id: 'logro-trace', es: 'Trazabilidad de casos', en: 'Case traceability' },
      { id: 'logro-jira', es: 'Mapeo de Jira', en: 'Jira mapping' },
      { id: 'logro-workflow', es: 'Validación de workflows', en: 'Workflow validation' },
      { id: 'logro-harness', es: 'Configuración del Arnés de IA', en: 'AI harness setup' },
      { id: 'logro-cycle', es: 'Mejora del flujo de Jira', en: 'Jira workflow improvement' },
      { id: 'logro-risk', es: 'Bugs reportados en el harness', en: 'QA harness bug reports' },
      { id: 'logro-orchestration', es: 'Sistema de subagentes de QA', en: 'QA subagent system' }
    ]
  },
  {
    es: 'Habilidades',
    en: 'Skills',
    cards: [
      { id: 'skill-context', es: 'Context Engineering', en: 'Context Engineering' },
      { id: 'skill-harness', es: 'Harness Engineering', en: 'Harness Engineering' },
      { id: 'skill-orchestration', es: 'Orquestación de agentes de IA', en: 'AI agent orchestration' },
      { id: 'skill-integration', es: 'Integración', en: 'Integration' },
      { id: 'skill-e2e', es: 'E2E', en: 'E2E' },
      { id: 'skill-report', es: 'Gestión y reportes', en: 'Management & reporting' },
      { id: 'skill-cycle', es: 'CI', en: 'CI' },
      { id: 'skill-strategy', es: 'Estrategias de ejecución', en: 'Execution strategies' },
      { id: 'skill-design', es: 'Técnicas de diseño de pruebas', en: 'Test design techniques' },
      { id: 'skill-shift', es: 'Shift-Left / Right', en: 'Shift-Left / Right' },
      { id: 'skill-bdd', es: 'BDD', en: 'BDD' },
      { id: 'skill-risk', es: 'Risk Based', en: 'Risk Based' },
      { id: 'skill-scrum', es: 'Scrum', en: 'Scrum' }
    ]
  },
  {
    es: 'Proyectos',
    en: 'Projects',
    cards: [
      { id: 'proyecto-jira-trace-mapper', es: 'Jira Trace Mapper', en: 'Jira Trace Mapper' },
      { id: 'proyecto-qa-flow-checker', es: 'QA Flow Checker', en: 'QA Flow Checker' },
      { id: 'proyecto-harness-tweaker', es: 'Harness Tweaker', en: 'Harness Tweaker' },
      { id: 'proyecto-agents-manager', es: 'Agents Manager', en: 'Agents Manager' }
    ]
  },
  {
    es: 'Metodología',
    en: 'Methodology',
    cards: [{ id: 'metodologia-card', es: 'Mi Metodología', en: 'My Methodology' }]
  }
];

const ALL_CARDS = CARD_GROUPS.flatMap((group) => group.cards);
const TOTAL_CARDS = ALL_CARDS.length;
const CARD_IDS = new Set(ALL_CARDS.map((card) => card.id));

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && Array.isArray(raw.cards) && Array.isArray(raw.sections)) {
      return {
        cards: raw.cards.filter((id) => CARD_IDS.has(id)),
        sections: raw.sections,
        congrats: Boolean(raw.congrats),
        pendingCongrats: Boolean(raw.pendingCongrats)
      };
    }
  } catch (error) {
    /* corrupted storage: start the collection over */
  }
  return { cards: [], sections: [], congrats: false, pendingCongrats: false };
}

let state = loadState();
let els = {};
let congratsTimer = 0;

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    /* private mode: collection lives for the session only */
  }
}

function lang() {
  return getLang() === 'en' ? 'en' : 'es';
}

function updateCounter() {
  if (!els.count) return;
  const text = state.cards.length + '/' + TOTAL_CARDS;
  els.count.textContent = text;
  els.button.setAttribute(
    'aria-label',
    t('badgesButton') + ': ' + text
  );
}

export function markSection(id) {
  if (state.sections.includes(id)) return;
  state.sections.push(id);
  save();
  if (els.dialog && els.dialog.open) renderChecklist();
}

export function collectCard(id) {
  if (!CARD_IDS.has(id) || state.cards.includes(id)) {
    return { completed: false };
  }
  state.cards.push(id);
  save();
  updateCounter();
  if (els.dialog && els.dialog.open) renderChecklist();
  if (state.cards.length >= TOTAL_CARDS && !state.congrats) {
    state.congrats = true;
    state.pendingCongrats = true;
    save();
    scheduleCongrats();
    return { completed: true };
  }
  return { completed: false };
}

function scheduleCongrats() {
  const openDialog = document.querySelector('dialog[open]');
  if (openDialog) {
    // Let the visitor finish reading the card that completed the set.
    openDialog.addEventListener(
      'close',
      () => window.setTimeout(showCongrats, 350),
      { once: true }
    );
    return;
  }
  window.setTimeout(showCongrats, 400);
}

function showCongrats() {
  if (!state.pendingCongrats || !els.congrats) return;
  state.pendingCongrats = false;
  save();
  els.congratsName.textContent = t('badgesFinalBadge');
  if (!els.congrats.open) els.congrats.showModal();
  if (els.dialog && els.dialog.open) renderChecklist();
}

function whenLoaderDone(callback) {
  const loader = document.getElementById('page-loader');
  if (!loader || loader.classList.contains('is-done')) {
    callback();
    return;
  }
  const timer = window.setInterval(() => {
    if (loader.classList.contains('is-done')) {
      window.clearInterval(timer);
      callback();
    }
  }, 200);
  window.setTimeout(() => {
    window.clearInterval(timer);
    callback();
  }, 4500);
}

function rowElement(name, done) {
  const li = document.createElement('li');
  li.className = 'badges-row' + (done ? ' is-done' : '');
  const check = document.createElement('span');
  check.className = 'badges-check';
  check.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  label.className = 'badges-row-name';
  label.textContent = name;
  li.append(check, label);
  return li;
}

function renderChecklist() {
  if (!els.sectionsList) return;
  const L = lang();

  els.sectionsList.replaceChildren(
    ...SECTIONS.map((s) => rowElement(s[L], state.sections.includes(s.id)))
  );

  els.groups.replaceChildren(
    ...CARD_GROUPS.map((group) => {
      const wrap = document.createElement('div');
      const heading = document.createElement('h4');
      heading.className = 'badges-group-title';
      heading.textContent = group[L];
      const list = document.createElement('ul');
      list.className = 'badges-list';
      list.append(
        ...group.cards.map((c) => rowElement(c[L], state.cards.includes(c.id)))
      );
      wrap.append(heading, list);
      return wrap;
    })
  );

  if (els.finalRow) {
    els.finalRow.hidden = !state.congrats;
    if (state.congrats) {
      els.finalRow.replaceChildren(rowElement(t('badgesFinalBadge'), true));
    }
  }

  const pct = Math.round((state.cards.length / TOTAL_CARDS) * 100);
  els.progressBar.style.width = pct + '%';
  els.progressText.textContent =
    state.cards.length + ' / ' + TOTAL_CARDS + ' · ' + pct + '%';
}

const MEDAL_ICON =
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="20" r="11"/><path d="M18 29l-3 13 9-5 9 5-3-13"/><path d="M19.5 20l3.2 3.2L29 17"/></svg>';

function buildUI() {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'badges-button';
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = MEDAL_ICON;
  const count = document.createElement('span');
  count.className = 'badges-count';
  button.appendChild(count);
  button.addEventListener('click', () => {
    renderChecklist();
    els.dialog.showModal();
  });

  const dialog = document.createElement('dialog');
  dialog.className = 'badges-modal';
  dialog.setAttribute('aria-labelledby', 'badges-title');
  const card = document.createElement('div');
  card.className = 'badges-card';

  const head = document.createElement('header');
  head.className = 'badges-head';
  const title = document.createElement('h2');
  title.id = 'badges-title';
  title.className = 'badges-title';
  title.setAttribute('data-i18n', 'badgesTitle');
  title.textContent = t('badgesTitle');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'badges-close';
  close.setAttribute('data-i18n-aria', 'closeDemo');
  close.setAttribute('aria-label', t('closeDemo'));
  close.innerHTML =
    '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M2 2 14 14M14 2 2 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  close.addEventListener('click', () => dialog.close());
  head.append(title, close);

  const progress = document.createElement('div');
  progress.className = 'badges-progress';
  const track = document.createElement('div');
  track.className = 'badges-progress-track';
  const bar = document.createElement('div');
  bar.className = 'badges-progress-bar';
  track.appendChild(bar);
  const progressText = document.createElement('span');
  progressText.className = 'badges-progress-text';
  progress.append(track, progressText);

  const scroll = document.createElement('div');
  scroll.className = 'badges-scroll';

  const sectionsHeading = document.createElement('h3');
  sectionsHeading.className = 'badges-heading';
  sectionsHeading.setAttribute('data-i18n', 'badgesSections');
  sectionsHeading.textContent = t('badgesSections');
  const sectionsList = document.createElement('ul');
  sectionsList.className = 'badges-list';

  const cardsHeading = document.createElement('h3');
  cardsHeading.className = 'badges-heading';
  cardsHeading.setAttribute('data-i18n', 'badgesCards');
  cardsHeading.textContent = t('badgesCards');
  const groups = document.createElement('div');

  const finalRow = document.createElement('div');
  finalRow.className = 'badges-final';
  finalRow.hidden = true;

  scroll.append(
    sectionsHeading,
    sectionsList,
    cardsHeading,
    groups,
    finalRow
  );
  card.append(head, progress, scroll);
  dialog.appendChild(card);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  const congrats = document.createElement('dialog');
  congrats.className = 'badges-modal badges-congrats';
  congrats.setAttribute('aria-labelledby', 'badges-congrats-title');
  const ccard = document.createElement('div');
  ccard.className = 'badges-card badges-congrats-card';
  const cMedal = document.createElement('div');
  cMedal.className = 'badges-congrats-medal';
  cMedal.innerHTML = MEDAL_ICON;
  const cTitle = document.createElement('h2');
  cTitle.id = 'badges-congrats-title';
  cTitle.className = 'badges-title';
  cTitle.setAttribute('data-i18n', 'badgesCongratsTitle');
  cTitle.textContent = t('badgesCongratsTitle');
  const cText = document.createElement('p');
  cText.className = 'badges-congrats-text';
  cText.setAttribute('data-i18n', 'badgesCongratsText');
  cText.textContent = t('badgesCongratsText');
  const cName = document.createElement('p');
  cName.className = 'badges-congrats-name';
  const cOpen = document.createElement('button');
  cOpen.type = 'button';
  cOpen.className = 'badges-congrats-btn';
  cOpen.setAttribute('data-i18n', 'badgesView');
  cOpen.textContent = t('badgesView');
  cOpen.addEventListener('click', () => {
    congrats.close();
    renderChecklist();
    dialog.showModal();
  });
  const cClose = document.createElement('button');
  cClose.type = 'button';
  cClose.className = 'badges-close badges-congrats-close';
  cClose.setAttribute('data-i18n-aria', 'closeDemo');
  cClose.setAttribute('aria-label', t('closeDemo'));
  cClose.innerHTML =
    '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M2 2 14 14M14 2 2 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  cClose.addEventListener('click', () => congrats.close());
  ccard.append(cMedal, cTitle, cText, cName, cOpen, cClose);
  congrats.appendChild(ccard);

  document.body.append(button, dialog, congrats);

  els = {
    button,
    count,
    dialog,
    sectionsList,
    groups,
    finalRow,
    progressBar: bar,
    progressText,
    congrats,
    congratsName: cName
  };
}

function pageIdFromPath(pathname) {
  if (pathname.includes('methodology')) return 'methodology';
  if (pathname.includes('proyectos')) return 'proyectos';
  if (pathname.includes('about')) return 'about';
  return 'intro';
}

export function initBadges() {
  if (document.querySelector('.badges-button')) return;
  buildUI();
  updateCounter();
  markSection('page:' + pageIdFromPath(window.location.pathname));
  window.addEventListener('langchange', () => {
    updateCounter();
    if (els.congrats && els.congrats.open) {
      els.congratsName.textContent = t('badgesFinalBadge');
    }
    if (els.dialog && els.dialog.open) renderChecklist();
  });
  if (state.pendingCongrats) {
    whenLoaderDone(() => scheduleCongrats());
  }
}
