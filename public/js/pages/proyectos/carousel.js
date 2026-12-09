/**
 * Projects carousel: slides, detail section, chips, dots, arrows, keyboard,
 * hash deep links and swipe. The detail copy follows the ES/EN switch:
 * langchange re-renders the visible section.
 */
import { getLang, t } from '/js/lib/i18n.js';

/** Stroke icons for the detail headings. currentColor keeps them on the
    card's white label without an extra palette token. */
const BLOCK_ICONS = {
  feature:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2"/><path d="M12 3v2.4"/><path d="M12 18.6V21"/><path d="M3 12h2.4"/><path d="M18.6 12H21"/></svg>',
  idea: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.4.3.7.8.8 1.4l.1.7h5.2l.1-.7c.1-.6.4-1.1.8-1.4A6 6 0 0 0 12 3Z"/></svg>',
  problems:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 2.9 19.8h18.2L12 4Z"/><path d="M12 10v4"/><path d="M12 17.1v.1"/></svg>'
};

const GITHUB_MARK =
  '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';

/** Two-digit ordinal for the position counter (01 / 04). */
const pad2 = (n) => (n < 10 ? '0' : '') + n;

export function createCarousel({ projects, carouselId = 'proyectos-carousel' }) {
  const carousel = document.getElementById(carouselId);
  const slides = Array.prototype.slice.call(carousel.querySelectorAll('.slide'));
  const infoSection = document.getElementById('proyectos-info');
  const infoContent = document.getElementById('info-content');
  const chipsWrap = document.getElementById('info-chips');
  const dotsWrap = document.getElementById('car-dots');

  let current = 0;
  let sectionWipe = null;

  /** Drop the outgoing snapshot (if any) and any clip animation still
      running. The real section already holds the committed project, so
      removing the layer just reveals it. */
  function clearSectionWipe() {
    if (!sectionWipe) return;
    sectionWipe.anim.cancel();
    sectionWipe.el.remove();
    sectionWipe = null;
  }

  /** The detail section below rides the same sweep as the slide that
      triggered it. Unlike the copy itself, the section has no outgoing
      layer in the DOM, so a plain clip on #info-content reveals the new text
      over a recoloured background with nothing on the far side of the seam.
      Instead, snapshot the outgoing chips and copy into a full-section
      layer (with its palette), let render() paint the incoming project
      underneath, and clip the snapshot away. The seam then travels across
      the whole field exactly like the carousel slide, gutters included.
      Must run before render() commits the new project. */
  function startSectionWipe(dir, fromIndex) {
    if (!infoSection || typeof infoSection.animate !== 'function') return;
    clearSectionWipe();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const layer = document.createElement('div');
    layer.className = 'info-wipe';
    layer.dataset.project = projects[fromIndex].slug;
    layer.setAttribute('aria-hidden', 'true');

    const chips = chipsWrap.cloneNode(true);
    chips.removeAttribute('id');
    const content = infoContent.cloneNode(true);
    content.removeAttribute('id');
    // The snapshot is aria-hidden and inert, but its ids and aria-controls
    // would still collide with the live disclosure targets while it exists.
    content.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    content.querySelectorAll('[aria-controls]').forEach((el) => el.removeAttribute('aria-controls'));
    layer.appendChild(chips);
    layer.appendChild(content);
    infoSection.appendChild(layer);

    const ms = parseFloat(getComputedStyle(carousel).getPropertyValue('--wipe-ms')) || 560;
    const anim = layer.animate(
      [
        { clipPath: 'inset(0 0 0 0)' },
        { clipPath: dir === 'prev' ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }
      ],
      { duration: ms, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', fill: 'forwards' }
    );
    sectionWipe = { el: layer, anim };

    // finished rejects when a newer navigation cancels the sweep.
    anim.finished.then(
      () => {
        if (sectionWipe && sectionWipe.el === layer) {
          layer.remove();
          sectionWipe = null;
        }
      },
      () => {}
    );
  }

  function indexOfSlug(slug) {
    const index = projects.findIndex((project) => project.slug === slug);
    return index === -1 ? 0 : index;
  }

  /** Language-aware copy: titles are product names and stay put. */
  function localized(project) {
    const en = getLang() === 'en' && project.en;
    return {
      feature: en ? project.en.feature : project.feature,
      idea: en ? project.en.idea : project.idea,
      problems: en ? project.en.problems : project.problems
    };
  }

  /** Detail blocks are disclosures: the heading is a button that expands the
      copy. Only one can be open at a time — opening a block closes the other,
      the way an accordion does. The open block is remembered per project, so
      flipping ES/EN (which re-renders the section) or arriving back from a
      wipe does not close what the reader just opened. A project starts
      collapsed the first time. */
  const openBlocks = new Map();

  function openBlockFor(slug) {
    return openBlocks.get(slug) || null;
  }

  function blockMarkup(project, key, heading, body) {
    const open = openBlockFor(project.slug) === key;
    const id = 'info-block-' + project.slug + '-' + key;
    return (
      '<div class="info-block' + (open ? ' is-open' : '') + '">' +
        '<h3 class="info-block-heading">' +
          '<button type="button" class="info-block-toggle" id="' + id + '-toggle"' +
            ' data-block="' + key + '"' +
            ' aria-expanded="' + (open ? 'true' : 'false') + '"' +
            ' aria-controls="' + id + '-panel">' +
            '<span class="info-block-label">' +
              '<span class="info-block-icon">' + (BLOCK_ICONS[key] || '') + '</span>' +
              '<span class="info-block-title">' + heading + '</span>' +
            '</span>' +
          '</button>' +
        '</h3>' +
        '<div class="info-block-panel" id="' + id + '-panel"' +
          ' role="region" aria-labelledby="' + id + '-toggle"' +
          (open ? '' : ' inert') + '>' +
          '<div class="info-block-inner"><p>' + body + '</p></div>' +
        '</div>' +
      '</div>'
    );
  }

  /** Demo tile + repository tile, stacked in the side column. Projects
      without a demo (Agents Manager has no hero yet) or without a public repo
      (Agents) simply render the one they have. */
  function actionsMarkup(project) {
    if (!project.demo && !project.repo) return '';
    const demo = project.demo
      ? '<button type="button" class="info-demo"' +
          ' data-video="' + project.demo + '"' +
          ' data-title="' + project.title + '"' +
          ' aria-label="' + t('watchDemo') + ': ' + project.title + '">' +
          '<img src="' + project.poster + '" alt="" loading="lazy" />' +
          '<span class="info-demo-play" aria-hidden="true">' +
            '<svg viewBox="0 0 48 48" fill="none">' +
              '<circle cx="24" cy="24" r="23" fill="#fff" />' +
              '<path d="M20 15.5l13 8.5-13 8.5z" fill="#04060f" />' +
            '</svg>' +
          '</span>' +
          '<span class="info-demo-label">' + t('watchDemo') + '</span>' +
        '</button>'
      : '';
    const repo = project.repo
      ? '<a class="info-repo" href="' + project.repo + '" target="_blank" rel="noopener noreferrer">' +
          GITHUB_MARK +
          '<span>' + t('viewRepo') + '</span>' +
        '</a>'
      : '';
    return '<div class="info-actions">' + demo + repo + '</div>';
  }

  function renderInfo(project) {
    const copy = localized(project);
    const hasSide = Boolean(project.demo || project.repo);
    infoContent.classList.toggle('has-side', hasSide);
    infoContent.innerHTML =
      '<div class="info-questions">' +
        blockMarkup(project, 'feature', t('featureHeading'), copy.feature) +
        blockMarkup(project, 'problems', t('problemsHeading'), copy.problems) +
        blockMarkup(project, 'idea', t('ideaHeading'), copy.idea) +
      '</div>' +
      (hasSide ? '<div class="info-side">' + actionsMarkup(project) + '</div>' : '');
  }

  /** Demo modal: one <dialog> for the whole page, filled from the clicked
      tile's data-video. Native showModal gives the focus trap, Escape and the
      focus return for free; the close handler drops the source so a closed
      modal stops downloading the video. */
  function initDemoModal() {
    const modal = document.getElementById('demo-modal');
    const video = document.getElementById('demo-modal-video');
    const title = document.getElementById('demo-modal-title');
    const closeBtn = document.getElementById('demo-modal-close');
    if (!modal || !video || !title) return;

    function reset() {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }

    function closeModal() {
      if (typeof modal.close === 'function' && modal.open) {
        modal.close();
        return;
      }
      modal.removeAttribute('open');
      reset();
    }

    infoContent.addEventListener('click', (event) => {
      const tile = event.target.closest('.info-demo');
      if (!tile) return;
      title.textContent = tile.dataset.title || '';
      video.src = tile.dataset.video;
      video.load();
      if (typeof modal.showModal === 'function') modal.showModal();
      else modal.setAttribute('open', '');
      const started = video.play();
      if (started && started.catch) started.catch(() => {});
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    // A click on the backdrop lands on the dialog box itself.
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    modal.addEventListener('close', reset);
  }

  /** One listener on the container survives every render: renderInfo()
      replaces the markup, the delegation stays. */
  function initInfoBlocks() {
    infoContent.addEventListener('click', (event) => {
      const button = event.target.closest('.info-block-toggle');
      if (!button) return;
      const block = button.closest('.info-block');
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      const slug = infoSection.dataset.project;
      const open = button.getAttribute('aria-expanded') !== 'true';

      // Accordion: at most one panel is open, so close any sibling first.
      // This keeps the DOM and the remembered state in the same shape no
      // matter which block the reader clicked.
      infoContent.querySelectorAll('.info-block.is-open').forEach((el) => {
        if (el === block) return;
        const toggle = el.querySelector('.info-block-toggle');
        const otherPanel = el.querySelector('.info-block-panel');
        el.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.setAttribute('inert', '');
      });

      block.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (panel) panel.toggleAttribute('inert', !open);
      if (open) openBlocks.set(slug, button.dataset.block);
      else openBlocks.delete(slug);
    });
  }

  function renderChips() {
    chipsWrap.innerHTML = '';
    projects.forEach((project, index) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip' + (index === current ? ' is-active' : '');
      chip.textContent = project.title;
      chip.addEventListener('click', () => goTo(index));
      chipsWrap.appendChild(chip);
    });
  }

  function syncDots() {
    Array.prototype.forEach.call(dotsWrap.children, (dot, index) => {
      dot.classList.toggle('is-active', index === current);
      // Refresh the label too: it carries the language-aware "Go to …".
      dot.setAttribute('aria-label', t('goTo') + ' ' + projects[index].title);
    });
    const counter = document.getElementById('car-counter');
    if (counter) counter.textContent = pad2(current + 1) + ' / ' + pad2(projects.length);
  }

  function render() {
    const project = projects[current];
    // Drives the section palette (see info.css): the background takes the
    // project's field colour and the copy flips to dark ink.
    infoSection.dataset.project = project.slug;
    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === current);
    });
    renderInfo(project);
    renderChips();
    syncDots();
  }

  function goTo(index) {
    const target = (index + projects.length) % projects.length;
    // Direction drives the wipe: the new slide enters from the side the
    // navigation moves towards. Raw index keeps the wrap-around honest
    // (prev from 0 passes -1, so the seam still comes from the left).
    const moved = target !== current;
    const dir = index > current ? 'next' : 'prev';
    if (moved) {
      startSectionWipe(dir, current);
      carousel.dataset.dir = dir;
    }
    current = target;
    render();
    const hash = '#' + projects[current].slug;
    if (window.location.hash !== hash) history.replaceState(null, '', hash);
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    projects.forEach((project, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'car-dot' + (index === current ? ' is-active' : '');
      dot.setAttribute('aria-label', t('goTo') + ' ' + project.title);
      dot.addEventListener('click', () => goTo(index));
      dotsWrap.appendChild(dot);
    });
  }

  function initNavigation() {
    document.getElementById('car-prev').addEventListener('click', () => goTo(current - 1));
    document.getElementById('car-next').addEventListener('click', () => goTo(current + 1));

    document.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(current + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(current - 1);
      }
    });

    window.addEventListener('hashchange', () => {
      goTo(indexOfSlug(window.location.hash.replace('#', '')));
    });
  }

  function initSwipe() {
    let startY = null;

    carousel.addEventListener(
      'touchstart',
      (event) => {
        startY = event.touches[0].clientY;
      },
      { passive: true }
    );

    carousel.addEventListener(
      'touchmove',
      (event) => {
        if (startY === null) return;
        event.preventDefault();
        const dy = startY - event.touches[0].clientY;
        if (Math.abs(dy) > 50) {
          goTo(current + (dy > 0 ? 1 : -1));
          startY = null;
        }
      },
      { passive: false }
    );

    carousel.addEventListener('touchend', () => {
      startY = null;
    });
  }

  /**
   * One wheel tick over the slide drops the whole page to the detail
   * section below (and back up from its top edge); the chevron does the
   * same for clicks, taps and Enter/Space. Native scrolling stays
   * untouched once the detail section is well in view. A short lock
   * absorbs the rest of the trackpad/mouse momentum while gliding.
   */
  function initScrollHint() {
    const hint = document.getElementById('car-scroll');
    const info = document.getElementById('proyectos-info');
    const loader = document.getElementById('page-loader');
    if (!hint || !info) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animating = false;

    function infoTop() {
      return Math.round(info.getBoundingClientRect().top + window.scrollY);
    }

    function snap(top) {
      if (animating) return;
      animating = true;
      window.scrollTo({ top: top, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      // No cross-browser "smooth scroll finished" signal we can rely on
      // here; 900ms covers a full-viewport jump in Firefox and Chromium.
      window.setTimeout(() => {
        animating = false;
      }, 900);
    }

    hint.addEventListener('click', () => snap(infoTop()));

    window.addEventListener(
      'wheel',
      (event) => {
        if (event.ctrlKey) return; // pinch zoom: browser's gesture
        if (loader && !loader.classList.contains('is-done')) return;
        if (animating) {
          event.preventDefault(); // absorb momentum while gliding
          return;
        }
        const y = window.scrollY;
        const t = infoTop();
        if (event.deltaY > 0 && y < t - 40) {
          event.preventDefault();
          snap(t);
        } else if (event.deltaY < 0 && y > 40 && y < t + 40) {
          event.preventDefault();
          snap(0);
        }
      },
      { passive: false }
    );
  }

  /**
   * Side arrows for the detail section: fixed to the viewport so the copy
   * scrolls under them, shown only while the section overlaps the middle of
   * the screen — the carousel arrows already own the top of the page.
   */
  function initInfoArrows() {
    const section = document.getElementById('proyectos-info');
    const prev = document.getElementById('info-prev');
    const next = document.getElementById('info-next');
    if (!section || !prev || !next) return;

    prev.addEventListener('click', () => goTo(current - 1));
    next.addEventListener('click', () => goTo(current + 1));

    if (!('IntersectionObserver' in window)) {
      section.classList.add('is-inview');
      return;
    }

    new IntersectionObserver(
      ([entry]) => section.classList.toggle('is-inview', entry.isIntersecting),
      { rootMargin: '-25% 0px -25% 0px' }
    ).observe(section);
  }

  buildDots();
  initNavigation();
  initSwipe();
  initScrollHint();
  initInfoArrows();
  initInfoBlocks();
  initDemoModal();
  current = indexOfSlug(window.location.hash.replace('#', ''));
  render();

  // ES/EN flip while on the page: re-render the visible detail section
  // (slide taglines are static [data-i18n] markup and swap on their own).
  window.addEventListener('langchange', render);

  return {
    goTo,
    currentIndex: () => current,
    activeSlug: () => projects[current].slug
  };
}
