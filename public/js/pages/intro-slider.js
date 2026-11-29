/**
 * Logros board (intro): the painted "Test Execution" screen rotates through
 * four sections — Logros, Experiencia, Habilidades, Contactar — every 5s.
 *
 * The rotation pauses while the pointer or the keyboard focus rests on the
 * board, and while the tab is hidden; leaving resumes it. The board can also
 * be driven by hand: the mouse wheel steps one section per gesture, the side
 * arrows step back and forward, and focusing one of the slides (they are real
 * links) shows it, so tabbing walks the same four sections.
 */

const INTERVAL = 5000;
// Matches the .board-slide-text transition in board.css.
const TRANSITION_MS = 450;
// Wheel: how much delta piles up before a step, and how long to ignore the
// rest of the gesture so one flick never skips several slides.
const WHEEL_THRESHOLD = 40;
const WHEEL_LOCK_MS = TRANSITION_MS + 150;
// Two steps closer than one full transition count as a burst: the fade can't
// keep up, so the board swaps titles instantly until the burst stops.
const FAST_STEP_MS = TRANSITION_MS;

export function initBoardSlider() {
  const board = document.getElementById('board-slider');
  if (!board) return;

  const slides = Array.from(board.querySelectorAll('.board-slide'));
  const dots = Array.from(board.querySelectorAll('.pager-dot'));
  if (slides.length < 2) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let timer = null;
  // One leave timer per slide: a fast run can overlap transitions, and a
  // shared timer would leave earlier slides stuck mid-leave.
  const leaveTimers = new Map();
  let lastStepAt = 0;
  let instantTimer = null;

  function paintPager() {
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
  }

  /** Show one slide. `direction` only flips which side the titles travel. */
  function show(next, direction = 1) {
    if (next === index || next < 0 || next >= slides.length) return;
    const now = Date.now();
    // A burst of steps outruns the fade, which reads as empty slides: drop the
    // transition until the burst goes quiet, then fade normally again.
    if (now - lastStepAt < FAST_STEP_MS) {
      board.classList.add('is-instant');
      clearTimeout(instantTimer);
      instantTimer = setTimeout(() => board.classList.remove('is-instant'), FAST_STEP_MS + 150);
    }
    lastStepAt = now;
    board.classList.toggle('is-reverse', direction < 0);
    const previous = slides[index];
    const incoming = slides[next];
    // Stepping quickly can land on a slide that is still mid-leave: drop the
    // stale class (and its timer) so its title is visible again.
    incoming.classList.remove('is-leaving');
    clearTimeout(leaveTimers.get(incoming));
    leaveTimers.delete(incoming);
    incoming.classList.add('is-active');
    previous.classList.remove('is-active');
    // Outgoing slide leaves while the incoming one arrives; the class is
    // dropped once its transition is done.
    previous.classList.add('is-leaving');
    clearTimeout(leaveTimers.get(previous));
    leaveTimers.set(previous, setTimeout(() => {
      previous.classList.remove('is-leaving');
      leaveTimers.delete(previous);
    }, TRANSITION_MS + 60));
    index = next;
    paintPager();
  }

  function step(direction) {
    show((index + direction + slides.length) % slides.length, direction);
  }

  function start() {
    stop();
    // Reduced motion: never move on its own, the board stays on the first
    // slide and the links still work.
    if (reducedMotion.matches) return;
    timer = setInterval(() => {
      if (document.hidden) return;
      show((index + 1) % slides.length, 1);
    }, INTERVAL);
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  // Hover (and keyboard focus) hold the rotation; leaving resumes it.
  board.addEventListener('pointerenter', stop);
  board.addEventListener('pointerleave', start);
  board.addEventListener('focusin', (event) => {
    const slide = event.target.closest ? event.target.closest('.board-slide') : null;
    if (slide) show(slides.indexOf(slide), slides.indexOf(slide) > index ? 1 : -1);
    stop();
  });
  board.addEventListener('focusout', (event) => {
    if (!board.contains(event.relatedTarget)) start();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  // --- Mouse wheel: one section per gesture ---
  let wheelDelta = 0;
  let wheelLockedUntil = 0;

  board.addEventListener('wheel', (event) => {
    // The board owns the gesture: no page scroll, no pie rotation behind it.
    event.preventDefault();
    const now = Date.now();
    if (now < wheelLockedUntil) return;
    wheelDelta += event.deltaY;
    if (Math.abs(wheelDelta) < WHEEL_THRESHOLD) return;
    const direction = wheelDelta > 0 ? 1 : -1;
    wheelDelta = 0;
    wheelLockedUntil = now + WHEEL_LOCK_MS;
    step(direction);
  }, { passive: false });

  // --- Side arrows ---
  board.querySelectorAll('.board-arrow').forEach((arrow) => {
    const direction = arrow.classList.contains('board-arrow--prev') ? -1 : 1;
    arrow.addEventListener('click', () => step(direction));
    arrow.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      step(direction);
    });
  });

  paintPager();
  start();
}
