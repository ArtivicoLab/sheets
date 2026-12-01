import { el } from '../lib/el.js';
import { formatMoney } from '../lib/formatMoney.js';
import { getActivityCodes } from '../data/getActivityCodes.js';
import { renderCodePicker } from './renderCodePicker.js';

// The back of the activity cards: the company rate on each card, and today's activity pay by code.
export function renderPayPanel({ rates, pay, flip }) {
  const line = (label, value, className = 'pay-line') =>
    el('div', { className }, [el('span', { textContent: label }), el('b', { textContent: value })]);
  const rows = getActivityCodes()
    .filter((c) => pay.byCode[c.code])
    .map((c) => line(`${c.code} ${c.label}, ${pay.byCode[c.code].count}x`, formatMoney(pay.byCode[c.code].amount)));
  return [
    renderCodePicker({ taps: [], onTap: () => {}, pay: { rates }, flip }),
    el('div', { className: 'pay-breakdown' }, [
      el('small', { textContent: 'Today, activities' }),
      ...(rows.length ? rows : [el('p', { className: 'muted', textContent: 'No activities yet today.' })]),
      line('Total', formatMoney(pay.total), 'pay-line total'),
      el('p', { className: 'muted', textContent: 'Activities only, at company rates. Miles are not counted.' }),
    ]),
  ];
}
