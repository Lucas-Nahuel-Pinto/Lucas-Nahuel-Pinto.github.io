/**
 * Tube: the inside of the methodology cylinder.
 *
 * The panels sit on a CSS 3D ring around the viewer, so rotating the ring by
 * one step (360° / panels) swaps the wall in front. Rotation never clamps: a
 * full turn always lands back on the entry panel. Drag, wheel, arrows, dots
 * and the arrow keys all move the same target angle, and one rAF loop eases
 * the ring toward it.
 *
 * Geometry is measured, not hard-coded: the radius that closes the ring is
 * derived from the panel width and the panel count, so adding a wall only
 * means adding an entry to content.js.
 */

import { getLang, t } from '/js/lib/i18n.js';

const DRAG_DEG_PER_PX = 0.28;
const EASE = 0.16;
const WHEEL_LOCK_MS = 420;
const SETTLE_EPSILON = 0.05;

function pad(value) {
  return String(value).padStart(2, '0');
}

export function createTube({ panels }) {
  const root = document.getElementById('tube');
  const ring = document.getElementById('tube-ring');
  const dotsWrap = document.getElementById('tube-dots');
  const prevBtn = document.getElementById('tube-prev');
  const nextBtn = document.getElementById('tube-next');
  const counterEl = document.getElementById('tube-counter');
  const liveEl = document.getElementById('tube-live');

  const count = panels.length;
  const step = 360 / count;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let lang = getLang();
  let turn = 0; // degrees travelled; the ring renders at +turn
  let target = 0;
  let active = -1;
  let dragging = false;
  let startX = 0;
  let startTurn = 0;
  let raf = 0;
  let wheelLock = 0;
  let resizeFrame = 0;
  let panelEls = [];
  let dotEls = [];

  function copyFor(panel) {
    return panel[lang] || panel.es;
  }

  /* ---------- Markup ---------- */

  function buildPanel(panel, index) {
    const copy = copyFor(panel);
    const article = document.createElement('article');
    article.className = 'tube-panel' + (panel.cover ? ' tube-panel--cover' : '');
    article.style.setProperty('--panel-i', index);

    const inner = document.createElement('div');
    inner.className = 'tube-panel__inner';

    if (panel.cover) {
      const mark = document.createElement('span');
      mark.className = 'tube-cover-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '360°';
      inner.appendChild(mark);
    } else {
      // Ghosted stage number fills the lower half of the wall, the same way
      // the cover's 360° does.
      const mark = document.createElement('span');
      mark.className = 'tube-panel__mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = pad(index + 1);
      inner.appendChild(mark);
    }

    const num = document.createElement('span');
    num.className = 'tube-panel__num';
    num.setAttribute('aria-hidden', 'true');
    num.textContent = pad(index + 1);
    inner.appendChild(num);

    const kicker = document.createElement('p');
    kicker.className = 'tube-kicker';
    kicker.textContent = copy.kicker;
    inner.appendChild(kicker);

    const title = document.createElement('h2');
    title.className = 'tube-title';
    title.textContent = copy.title;
    inner.appendChild(title);

    const lead = document.createElement('p');
    lead.className = 'tube-lead';
    lead.textContent = copy.lead;
    inner.appendChild(lead);

    const list = document.createElement('ul');
    list.className = 'tube-list';
    copy.points.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      list.appendChild(li);
    });
    inner.appendChild(list);

    if (copy.artifact) {
      const artifact = document.createElement('p');
      artifact.className = 'tube-artifact';
      const label = document.createElement('span');
      label.className = 'tube-artifact__label';
      label.textContent = t('methodArtifact');
      const value = document.createElement('span');
      value.className = 'tube-artifact__value';
      value.textContent = copy.artifact;
      artifact.append(label, value);
      inner.appendChild(artifact);
    } else {
      const cue = document.createElement('p');
      cue.className = 'tube-cue';
      const glyph = document.createElement('span');
      glyph.className = 'tube-cue__glyph';
      glyph.setAttribute('aria-hidden', 'true');
      glyph.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M20 12a8 8 0 1 1-2.34-5.66" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M20 4v5h-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>';
      const text = document.createElement('span');
      text.textContent = t('methodHint');
      cue.append(glyph, text);
      inner.appendChild(cue);
    }

    article.appendChild(inner);
    return article;
  }

  function build() {
    ring.innerHTML = '';
    dotsWrap.innerHTML = '';
    panelEls = [];
    dotEls = [];

    panels.forEach((panel, index) => {
      const article = buildPanel(panel, index);
      ring.appendChild(article);
      panelEls.push(article);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'tube-dot';
      dot.setAttribute('aria-label', t('goTo') + ' ' + copyFor(panel).title);
      dot.addEventListener('click', () => goTo(index));
      dotsWrap.appendChild(dot);
      dotEls.push(dot);
    });

    active = -1;
    syncActive(Math.round(turn / step));
    layout();
  }

  /* ---------- Geometry and rendering ---------- */

  function layout() {
    if (!panelEls.length) return;
    const width = panelEls[0].offsetWidth;
    if (!width) return;
    // Chord = panel width; the radius that makes the walls meet edge to edge.
    const radius = width / (2 * Math.tan(Math.PI / count));
    ring.style.setProperty('--tube-radius', radius.toFixed(1) + 'px');
    ring.style.setProperty('--tube-step', step + 'deg');
    render();
  }

  function render() {
    ring.style.transform = 'rotateY(' + turn + 'deg)';
    root.style.setProperty('--wall-shift', (-turn * 2.4).toFixed(1) + 'px');
    root.style.setProperty(
      '--sheen-x',
      (50 + Math.sin((-turn * Math.PI) / 180) * 22).toFixed(1) + '%'
    );

    panelEls.forEach((el, index) => {
      const azimuth = ((turn - index * step) * Math.PI) / 180;
      const facing = Math.cos(azimuth);
      // Walls at 72° are edge-on: dim them so the front one owns the eye.
      const lit = 0.2 + 0.8 * Math.pow(Math.max(0, facing), 1.2);
      el.style.setProperty('--panel-dim', lit.toFixed(3));
      el.style.pointerEvents = facing > 0.35 ? 'auto' : 'none';
    });
  }

  function announceAt(index) {
    const i = ((index % count) + count) % count;
    const copy = copyFor(panels[i]);
    liveEl.textContent = copy.title + '. ' + pad(i + 1) + ' / ' + pad(count);
  }

  function syncActive(index) {
    const next = ((index % count) + count) % count;
    if (next === active) return;
    active = next;

    panelEls.forEach((el, i) => {
      const isActive = i === active;
      el.classList.toggle('is-active', isActive);
      el.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      if ('inert' in el) el.inert = !isActive;
    });

    dotEls.forEach((dot, i) => {
      const isActive = i === active;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-current', isActive ? 'true' : 'false');
    });

    counterEl.textContent = pad(active + 1) + ' / ' + pad(count);
  }

  /* ---------- Motion ---------- */

  function tick() {
    raf = 0;
    const diff = target - turn;

    if (reduceMotion.matches || Math.abs(diff) < SETTLE_EPSILON) {
      turn = target;
      render();
      if (!dragging) announceAt(Math.round(turn / step));
      return;
    }

    turn += diff * EASE;
    render();
    raf = window.requestAnimationFrame(tick);
  }

  function kick() {
    if (!raf) raf = window.requestAnimationFrame(tick);
  }

  /** Nearest 360°-equivalent of an index, so going back one wall never spins
      the long way around. Reads the pending target, not the live angle, so
      fast clicks queue instead of collapsing into one. */
  function nearestTurn(index) {
    const base = index * step;
    return base + Math.round((target - base) / 360) * 360;
  }

  function goTo(index) {
    target = nearestTurn(index);
    syncActive(index);
    kick();
  }

  function stepBy(delta) {
    goTo(Math.round(target / step) + delta);
  }

  function snap() {
    target = Math.round(turn / step) * step;
    syncActive(Math.round(target / step));
    kick();
  }

  /* ---------- Input ---------- */

  prevBtn.addEventListener('click', () => stepBy(-1));
  nextBtn.addEventListener('click', () => stepBy(1));

  root.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    // Let the controls keep their clicks.
    if (event.target.closest('button')) return;
    dragging = true;
    startX = event.clientX;
    startTurn = turn;
    root.classList.add('is-dragging');
    try {
      root.setPointerCapture(event.pointerId);
    } catch (error) {
      /* older browsers: drag still works without capture */
    }
  });

  root.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    // Content follows the finger: dragging right walks the tube back.
    turn = startTurn - (event.clientX - startX) * DRAG_DEG_PER_PX;
    target = turn;
    syncActive(Math.round(turn / step));
    render();
  });

  function endDrag(event) {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('is-dragging');
    if (root.hasPointerCapture && root.hasPointerCapture(event.pointerId)) {
      root.releasePointerCapture(event.pointerId);
    }
    snap();
  }

  root.addEventListener('pointerup', endDrag);
  root.addEventListener('pointercancel', endDrag);

  root.addEventListener(
    'wheel',
    (event) => {
      if (event.ctrlKey) return;
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < 4) return;
      event.preventDefault();
      const now = window.performance.now();
      if (now < wheelLock) return;
      wheelLock = now + WHEEL_LOCK_MS;
      stepBy(delta > 0 ? 1 : -1);
    },
    { passive: false }
  );

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
    const tag = event.target && event.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      stepBy(1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(count - 1);
    }
  });

  /* ---------- Lifecycle ---------- */

  window.addEventListener('resize', () => {
    if (resizeFrame) return;
    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = 0;
      layout();
    });
  });

  window.addEventListener('langchange', (event) => {
    lang = event.detail.lang;
    build();
  });

  build();
}
