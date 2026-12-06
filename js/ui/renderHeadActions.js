import { el } from '../lib/el.js';

// The buttons at the top right (rate, Undo, Pay, Install, Edit, ?) in a group that slides sideways
// when they do not all fit, so the date is never squeezed. A soft fade marks the side with more.
export function renderHeadActions(buttons) {
  const group = el('div', { className: 'head-actions' }, buttons.filter(Boolean));
  const update = () => {
    group.classList.toggle('more-left', group.scrollLeft > 2);
    group.classList.toggle('more-right', group.scrollLeft + group.clientWidth < group.scrollWidth - 2);
  };
  group.addEventListener('scroll', update, { passive: true });
  requestAnimationFrame(update);
  return group;
}
