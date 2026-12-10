/**
 * Projects board (intro): the painted panel shows three rows, but the menu
 * lists one row per project. Instead of shrinking the type to fit, the list
 * scrolls inside the board — wheel, drag on the bar, click on the track, and
 * keyboard focus scrolls its row into view.
 *
 * The rows keep their own perspective affines, so the geometry comes from
 * intro.html: the list is clipped with the panel's inner quad (viewBox units)
 * and the scroll offset is applied in viewBox units too. Only the bar lives
 * in panel-local units, inside #board-scrollbar.
 */

// List geometry, in panel-local units (the 340x216 space the rows use).
const ROW_PITCH = 42; // distance between row tops
const ROW_HEIGHT = 40;
const VISIBLE_HEIGHT = 126; // three rows, what the painted panel shows
const SCROLL_RANGE = ROW_PITCH * 3 + ROW_HEIGHT - VISIBLE_HEIGHT; // one row

// Same travel in viewBox units: the content is 157.3 tall and the clip
// window 118.3, both measured off the row affines in intro.html.
const RANGE_VIEWBOX = 39;

// Scrollbar thumb, panel-local units inside #board-scrollbar.
const TRACK_TOP = 58;
const TRACK_HEIGHT = 126;
const THUMB_HEIGHT = 95;

export function initBoardListScroll() {
  const board = document.getElementById('board-projects');
  const list = document.getElementById('board-list-scroll');
  const bar = document.getElementById('board-scrollbar');
  const thumb = bar && bar.querySelector('.scroll-thumb');
  const track = bar && bar.querySelector('.scroll-track');
  if (!board || !list || !bar || !thumb || !track) return;

  let progress = 0; // 0 = first row at the top, 1 = last row at the bottom

  function render() {
    list.setAttribute('transform', `translate(0 ${(-progress * RANGE_VIEWBOX).toFixed(2)})`);
    const travel = TRACK_HEIGHT - THUMB_HEIGHT;
    thumb.setAttribute('y', (TRACK_TOP + progress * travel).toFixed(2));
  }

  function setProgress(value) {
    const next = Math.min(1, Math.max(0, value));
    if (next === progress) return;
    progress = next;
    render();
  }

  /** Pointer position as a scrollbar position: 0 when the thumb's top hits
      the track's top, 1 when its bottom hits the track's bottom. */
  function progressFromPointer(clientX, clientY) {
    const toLocal = bar.getScreenCTM().inverse();
    const point = new DOMPoint(clientX, clientY).matrixTransform(toLocal);
    const travel = TRACK_HEIGHT - THUMB_HEIGHT;
    if (travel <= 0) return 0;
    return (point.y - TRACK_TOP - THUMB_HEIGHT / 2) / travel;
  }

  // Wheel over the board scrolls the list: the pie's own wheel handler sits
  // on the canvas, which never receives events aimed at the board overlay.
  board.addEventListener('wheel', (event) => {
    event.preventDefault();
    setProgress(progress + event.deltaY * 0.0035);
  }, { passive: false });

  // --- Bar: drag the thumb, click the track ---
  let dragging = false;

  thumb.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    dragging = true;
    thumb.setPointerCapture(event.pointerId);
    thumb.classList.add('is-dragging');
  });

  thumb.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    setProgress(progressFromPointer(event.clientX, event.clientY));
  });

  function endDrag(event) {
    if (!dragging) return;
    dragging = false;
    thumb.classList.remove('is-dragging');
    if (thumb.hasPointerCapture(event.pointerId)) thumb.releasePointerCapture(event.pointerId);
  }
  thumb.addEventListener('pointerup', endDrag);
  thumb.addEventListener('pointercancel', endDrag);

  track.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    setProgress(progressFromPointer(event.clientX, event.clientY));
  });

  // --- Keyboard: tabbing to a row brings it into view ---
  Array.from(list.querySelectorAll('a')).forEach((row, index) => {
    row.addEventListener('focus', () => {
      const top = index * ROW_PITCH;
      const bottom = top + ROW_HEIGHT;
      const offset = progress * SCROLL_RANGE;
      if (top < offset) setProgress(top / SCROLL_RANGE);
      else if (bottom > offset + VISIBLE_HEIGHT) {
        setProgress((bottom - VISIBLE_HEIGHT) / SCROLL_RANGE);
      }
    });
  });

  render();
}
