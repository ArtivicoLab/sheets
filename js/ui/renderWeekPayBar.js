import { el } from '../lib/el.js';
import { formatMoney } from '../lib/formatMoney.js';

// The footer bar above the tabs: this week's estimated pay, big, with the activities and miles
// split beside it. Always on screen; tap it to open the Week tab.
// On weekends the split gives way to a gold WEEKEND tag with the extra $0.07 a mile earned so far.
export function renderWeekPayBar(pay, onOpen, weekend = false) {
  const whole = (n) => `$${Math.round(n || 0).toLocaleString('en-US')}`;
  const extra = pay.weekend > 0 ? `+${formatMoney(pay.weekend)}` : '+$0.07/mi';
  return el('button', { type: 'button', className: weekend ? 'week-pay-bar weekend' : 'week-pay-bar', onclick: onOpen, 'aria-label': `This week, estimated pay ${formatMoney(pay.total)}. Open the Week tab.` }, [
    el('span', { className: 'wpb-main' }, [
      el('small', { textContent: 'This week, est.' }),
      el('b', { textContent: whole(pay.total) }),
    ]),
    weekend
      ? el('span', { className: 'wpb-weekend' }, [el('small', { textContent: 'Weekend' }), el('b', { textContent: extra })])
      : el('span', { className: 'wpb-split' }, [
          el('span', { textContent: `Activities ${whole(pay.activities)}` }),
          el('span', { textContent: `Miles ${whole(pay.miles)}` }),
        ]),
  ]);
}
