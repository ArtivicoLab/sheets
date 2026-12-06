import { el } from '../lib/el.js';
import { formatMoney } from '../lib/formatMoney.js';

// The footer bar above the tabs: this week's estimated pay, big, with the activities and miles
// split beside it. Always on screen; tap it to open the Week tab.
export function renderWeekPayBar(pay, onOpen) {
  const whole = (n) => `$${Math.round(n || 0).toLocaleString('en-US')}`;
  return el('button', { type: 'button', className: 'week-pay-bar', onclick: onOpen, 'aria-label': `This week, estimated pay ${formatMoney(pay.total)}. Open the Week tab.` }, [
    el('span', { className: 'wpb-main' }, [
      el('small', { textContent: 'This week, est.' }),
      el('b', { textContent: whole(pay.total) }),
    ]),
    el('span', { className: 'wpb-split' }, [
      el('span', { textContent: `Activities ${whole(pay.activities)}` }),
      el('span', { textContent: `Miles ${whole(pay.miles)}` }),
    ]),
  ]);
}
