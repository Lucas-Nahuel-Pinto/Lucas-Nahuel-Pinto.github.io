/**
 * Logros board (intro): the painted "Test Execution" screen rotates through
 * four sections — Logros, Experiencia, Habilidades, Contactar — every 5s.
 *
 * The rotation pauses while the pointer or the keyboard focus rests on the
 * board, and while the tab is hidden; leaving resumes it. Focusing one of the
 * slides (they are real links) shows that slide, so tabbing through the board
 * walks the same four sections by hand.
 */

const INTERVAL = 5000;
// Matches the .board-slide-text transition in board.css.
const TRANSITION_MS = 450;

export function initBoardSlider() {
  const board = document.getElementById('board-slider');
  if (!board) return;

  const slides = Array.from(board.querySelectorAll('.board-slide'));
  const dots = Array.from(board.querySelectorAll('.pager-dot'));
  if (slides.length < 2) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let timer = null;
  let leavingTimer = null;

  function paintPager() {
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
  }

  function show(next) {
    if (next === index || next < 0 || next >= slides.length) return;
    const previous = slides[index];
    slides[next].classList.add('is-active');
    previous.classList.remove('is-active');
    // Outgoing slide leaves to the left while the incoming one arrives from
    // the right; the class is dropped once its transition is done.
    previous.classList.add('is-leaving');
    clearTimeout(leavingTimer);
    leavingTimer = setTimeout(() => previous.classList.remove('is-leaving'), TRANSITION_MS + 60);
    index = next;
    paintPager();
  }

  function start() {
    stop();
    // Reduced motion: never move on its own, the board stays on the first
    // slide and the links still work.
    if (reducedMotion.matches) return;
    timer = setInterval(() => {
      if (document.hidden) return;
      show((index + 1) % slides.length);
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
    if (slide) show(slides.indexOf(slide));
    stop();
  });
  board.addEventListener('focusout', (event) => {
    if (!board.contains(event.relatedTarget)) start();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  paintPager();
  start();
}
