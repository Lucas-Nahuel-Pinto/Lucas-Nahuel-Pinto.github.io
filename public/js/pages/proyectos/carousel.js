/**
 * Projects carousel: slides, detail section, chips, dots, arrows, keyboard,
 * hash deep links and swipe. The detail copy follows the ES/EN switch:
 * langchange re-renders the visible section.
 */
import { getLang, t } from '/js/lib/i18n.js';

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

  /** Language-aware copy: titles are product names and stay put. The
      tagline is optional — QA dropped its subtitle, so the detail section
      renders without one when the field is missing. */
  function localized(project) {
    const en = getLang() === 'en' && project.en;
    return {
      tagline: en ? project.en.tagline : project.tagline,
      idea: en ? project.en.idea : project.idea,
      problems: en ? project.en.problems : project.problems,
      metricLabel: en ? project.en.metricLabel : project.metric.label
    };
  }

  /** Detail blocks are disclosures: the heading is a button that expands the
      copy. The open state is remembered per project, so flipping ES/EN (which
      re-renders the section) or arriving back from a wipe does not close what
      the reader just opened. A project starts collapsed the first time. */
  const openBlocks = new Map();

  function openSetFor(slug) {
    let set = openBlocks.get(slug);
    if (!set) {
      set = new Set();
      openBlocks.set(slug, set);
    }
    return set;
  }

  function blockMarkup(project, key, heading, body) {
    const open = openSetFor(project.slug).has(key);
    const id = 'info-block-' + project.slug + '-' + key;
    return (
      '<div class="info-block' + (open ? ' is-open' : '') + '">' +
        '<h3 class="info-block-heading">' +
          '<button type="button" class="info-block-toggle" id="' + id + '-toggle"' +
            ' data-block="' + key + '"' +
            ' aria-expanded="' + (open ? 'true' : 'false') + '"' +
            ' aria-controls="' + id + '-panel">' +
            '<span class="info-block-title">' + heading + '</span>' +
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

  function renderInfo(project) {
    const copy = localized(project);
    const tagline = copy.tagline ? '<p class="info-tagline">' + copy.tagline + '</p>' : '';
    infoContent.innerHTML =
      '<h1>' + project.title + '</h1>' +
      tagline +
      blockMarkup(project, 'idea', t('ideaHeading'), copy.idea) +
      blockMarkup(project, 'problems', t('problemsHeading'), copy.problems) +
      '<div class="info-metric">' +
        '<span class="metric-value">' + project.metric.value + '</span>' +
        '<span class="metric-label">' + copy.metricLabel + '</span>' +
      '</div>';
  }

  /** One listener on the container survives every render: renderInfo()
      replaces the markup, the delegation stays. */
  function initInfoBlocks() {
    infoContent.addEventListener('click', (event) => {
      const button = event.target.closest('.info-block-toggle');
      if (!button) return;
      const block = button.closest('.info-block');
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      block.classList.toggle('is-open', open);
      if (panel) panel.toggleAttribute('inert', !open);
      const set = openSetFor(infoSection.dataset.project);
      if (open) set.add(button.dataset.block);
      else set.delete(button.dataset.block);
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
