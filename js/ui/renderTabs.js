import { el } from '../lib/el.js';
import { icon } from '../lib/icon.js';

// pop: the tab that was just switched to plays a short pop animation once.
// The fifth tab turns the off day on (sun, Off) and back off (truck, Work).
export function renderTabs(view, onSelect, pop = false, offDay = false, onOff = () => {}) {
  const tab = (id, label) =>
    el('button', {
      type: 'button',
      className: pop && view === id ? 'pop' : '',
      'aria-current': String(view === id),
      onclick: () => onSelect(id),
    }, [icon(id), el('span', { textContent: label })]);
  const off = el('button', { type: 'button', className: 'off-tab', 'aria-pressed': String(offDay), onclick: onOff },
    [icon(offDay ? 'truck' : 'sun'), el('span', { textContent: offDay ? 'Work' : 'Off' })]);
  return [tab('log', 'Log'), tab('week', 'Week'), off, tab('themes', 'Themes'), tab('more', 'More')];
}
