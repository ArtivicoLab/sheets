import { el } from '../lib/el.js';
import { formatMoney } from '../lib/formatMoney.js';
import { getActivityCodes } from '../data/getActivityCodes.js';
import { renderCodePicker } from './renderCodePicker.js';

// The back of the activity cards: the company rate on each card, today's activity pay by code,
// and today's load miles at your $ per mile (tap that line, or the $/mi button at the top, to change it).
export function renderPayPanel({ rates, pay, flip, onEditRate }) {
  const line = (label, value, className = 'pay-line') =>
    el('div', { className }, [el('span', { textContent: label }), el('b', { textContent: value })]);
  const rows = getActivityCodes()
    .filter((c) => pay.byCode[c.code])
    .map((c) => line(`${c.code} ${c.label}, ${pay.byCode[c.code].count}x`, formatMoney(pay.byCode[c.code].amount)));
  return [
    renderCodePicker({ taps: [], onTap: () => {}, pay: { rates }, flip }),
    el('div', { className: 'pay-breakdown' }, [
      el('small', { textContent: 'Today, estimated' }),
      ...(rows.length ? rows : [el('p', { className: 'muted', textContent: 'No activities yet today.' })]),
      el('button', { type: 'button', className: 'pay-line mile-line', onclick: onEditRate, 'aria-label': 'Change pay per mile' }, [
        el('span', { textContent: `${pay.loadMiles} mi at $${pay.perMile}/mi` }),
        el('b', { textContent: formatMoney(pay.miles) }),
      ]),
      line('Total', formatMoney(pay.total), 'pay-line total'),
      el('p', { className: 'muted', textContent: 'Activities at company rates, miles at your rate. Your stub is what counts.' }),
    ]),
  ];
}
