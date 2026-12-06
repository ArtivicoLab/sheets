import { el } from '../lib/el.js';
import { formatMoney } from '../lib/formatMoney.js';

// Sunday evening, once per weekend: a card with how the weekend went.
// w: { activities, loadMiles, driven, extra, pay, streak }
export function openWeekendWrap(w) {
  const close = () => {
    overlay.classList.add('leaving');
    setTimeout(() => overlay.remove(), 200);
  };
  const stat = (value, label) => el('div', { className: 'wrap-stat' }, [el('b', { textContent: value }), el('small', { textContent: label })]);
  const card = el('div', { className: 'install-card weekend-wrap', role: 'dialog', 'aria-label': 'Weekend wrap-up' }, [
    el('small', { className: 'wrap-kicker', textContent: 'Weekend wrap-up' }),
    el('h2', { textContent: 'You worked the weekend' }),
    el('div', { className: 'wrap-stats' }, [
      stat(String(w.activities), 'activities'),
      stat(String(w.loadMiles), 'load miles'),
      stat(String(w.driven), 'miles driven'),
      stat(formatMoney(w.extra), 'weekend extra'),
    ]),
    el('p', { className: 'wrap-pay', textContent: `About ${formatMoney(w.pay)} this weekend` }),
    w.streak ? el('p', { className: 'muted', textContent: `Weekend ${w.streak} worked this month.` }) : null,
    el('button', { type: 'button', className: 'primary', textContent: 'Nice', onclick: close }),
  ]);
  const overlay = el('div', { className: 'install-help', onclick: (e) => { if (e.target === overlay) close(); } }, card);
  document.body.append(overlay);
}
