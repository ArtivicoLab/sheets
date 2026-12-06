import { el } from '../lib/el.js';

// This week's estimated pay as a faded watermark behind the activity cards: big thin numbers in the
// theme's colors, with "this week" under it. Decoration only; it never takes a tap.
export function renderPayWatermark(amount) {
  const dollars = Math.round(amount || 0).toLocaleString('en-US');
  return el('div', { className: 'pay-watermark', 'aria-hidden': 'true' }, [
    el('span', { className: 'pay-watermark-amount' }, [el('small', { textContent: '$' }), dollars]),
    el('span', { className: 'pay-watermark-label', textContent: 'this week, est.' }),
  ]);
}
