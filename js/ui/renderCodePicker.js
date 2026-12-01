import { el } from '../lib/el.js';
import { icon } from '../lib/icon.js';
import { formatTime } from '../lib/formatTime.js';
import { formatMoney } from '../lib/formatMoney.js';
import { formatDuration } from '../lib/formatDuration.js';
import { minutesBetween } from '../lib/minutesBetween.js';
import { getActivityCodes } from '../data/getActivityCodes.js';
import { tapPay } from '../entries/tapPay.js';
import { nowTime } from '../lib/nowTime.js';

// Front of the cards: a code shows as tapped once it has taps here; count and latest time show on it.
// Timed codes show "Started ..., tap to stop" while running.
// Back of the cards (pay): each card shows what it pays; the selected one is being edited.
// Tag on a card: today's total for that code once tapped (running timers count up to now), else the unit price.
const priceTag = (c, rate, dayTaps) => {
  const earned = dayTaps
    .filter((t) => t.code === c.code)
    .reduce((sum, t) => sum + tapPay(c.timed && !t.end ? { ...t, end: nowTime() } : t, rate, c.timed), 0);
  if (earned > 0) return el('span', { className: 'price earned', textContent: formatMoney(Math.round(earned * 100) / 100) });
  return el('span', { className: 'price', textContent: `${formatMoney(rate)}${c.timed ? '/h' : ''}` });
};

// dayTaps: every tap on this day across all rows; the price tag shows what each code earned today.
export function renderCodePicker({ taps, onTap, pay, flip, rates = {}, dayTaps = [], animate = null }) {
  const buttons = getActivityCodes().map((c, index) => {
    const mine = taps.filter((t) => t.code === c.code);
    const latest = mine[mine.length - 1];
    const running = !pay && c.timed && latest && !latest.end;
    let sub = c.label;
    let pressed = mine.length > 0;
    if (pay) {
      const rate = pay.rates[c.code];
      sub = rate ? `${formatMoney(rate)}${c.timed ? '/hr' : ''}` : 'Rate needed';
      pressed = pay.selected === c.code;
    } else if (running) sub = `Since ${formatTime(latest.time)}`;
    else if (latest && c.timed) sub = formatDuration(minutesBetween(latest.time, latest.end));
    else if (latest) sub = `${mine.length > 1 ? `${mine.length}x ` : ''}${formatTime(latest.time)}`;
    const touched = animate && animate.code === c.code ? `just-${animate.kind}` : '';
    const cls = ['code', `g-${c.group}`, `c-${c.code}`, c.timed && 'timed', running && 'running', pay && 'back', touched].filter(Boolean).join(' ');
    return el('button', { type: 'button', className: cls, style: `--i:${index}`, 'aria-pressed': String(pressed), onclick: () => onTap(c) }, [
      el('span', { className: 'code-top' }, [icon(c.icon), el('b', { textContent: c.code })]),
      el('small', { textContent: sub }),
      !pay && rates[c.code] ? priceTag(c, rates[c.code], dayTaps) : null,
    ]);
  });
  return el('div', { className: flip ? 'codes flip' : 'codes' }, buttons);
}
