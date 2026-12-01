import { el } from '../lib/el.js';
import { icon } from '../lib/icon.js';
import { addDays } from '../lib/addDays.js';
import { weekStart } from '../lib/weekStart.js';
import { todayString } from '../lib/todayString.js';
import { formatShortDate } from '../lib/formatShortDate.js';

export function renderWeekNav(start, onChange) {
  const current = weekStart(todayString()) === start;
  return el('div', { className: 'week-nav appbar' }, [
    el('button', { type: 'button', className: 'round', 'aria-label': 'Previous week', onclick: () => onChange(addDays(start, -7)) }, icon('left')),
    el('div', {}, [
      el('small', { textContent: current ? 'This week' : 'Week' }),
      el('b', { textContent: `${formatShortDate(start).slice(0, 5)} to ${formatShortDate(addDays(start, 6)).slice(0, 5)}` }),
    ]),
    el('button', { type: 'button', className: 'round', 'aria-label': 'Next week', onclick: () => onChange(addDays(start, 7)) }, icon('right')),
  ]);
}
