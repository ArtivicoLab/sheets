import { el } from '../lib/el.js';
import { icon } from '../lib/icon.js';

// The Log boxes in one row that slides sideways: Location, Load #, Load miles, Odometer show first;
// swipe or tap the arrow for Truck # and Trailer(s). The arrow points back once you are at the end.
// The row follows the box you are typing in (Go next moves into Truck and Trailer).
export function renderFieldRow(fields, active) {
  const scroller = el('div', { className: 'fields' }, fields);
  const arrow = el('button', { type: 'button', className: 'field-arrow', 'aria-label': 'Show truck and trailer' }, icon('right'));
  const wrap = el('div', { className: 'fields-wrap' }, [scroller, arrow]);
  const atEnd = () => scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 4;
  const update = () => {
    wrap.classList.toggle('at-end', atEnd());
    // Edge shadows show there is more to scroll to on that side.
    wrap.classList.toggle('more-left', scroller.scrollLeft > 4);
    wrap.classList.toggle('more-right', !atEnd());
    arrow.setAttribute('aria-label', atEnd() ? 'Back to location and load' : 'Show truck and trailer');
  };
  arrow.onclick = () => {
    scroller.scrollTo({ left: atEnd() ? 0 : scroller.scrollWidth, behavior: 'smooth' });
  };
  scroller.addEventListener('scroll', update, { passive: true });
  requestAnimationFrame(() => {
    // Keep the active box in view: a box past the first three (Odometer, Truck, Trailer) slides the row to the end.
    const box = scroller.querySelector('.field.active');
    const hidden = box && box.offsetLeft + box.offsetWidth > scroller.clientWidth;
    scroller.scrollLeft = hidden ? scroller.scrollWidth : 0;
    update();
  });
  return wrap;
}
