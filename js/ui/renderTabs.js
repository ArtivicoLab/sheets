import { el } from '../lib/el.js';
import { icon } from '../lib/icon.js';

// pop: the tab that was just switched to plays a short pop animation once.
export function renderTabs(view, onSelect, pop = false) {
  const tab = (id, label) =>
    el('button', {
      type: 'button',
      className: pop && view === id ? 'pop' : '',
      'aria-current': String(view === id),
      onclick: () => onSelect(id),
    }, [icon(id), el('span', { textContent: label })]);
  return [tab('log', 'Log'), tab('week', 'Week'), tab('themes', 'Themes'), tab('more', 'More')];
}
