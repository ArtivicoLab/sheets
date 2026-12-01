import { el } from '../lib/el.js';
import { formatMoney } from '../lib/formatMoney.js';
import { countByCode } from '../entries/countByCode.js';
import { mileTotals } from '../entries/mileTotals.js';
import { timedTotals } from '../entries/timedTotals.js';
import { formatDuration } from '../lib/formatDuration.js';
import { estimatePay } from '../entries/estimatePay.js';

export function renderSummary(entries, rates) {
  const counts = countByCode(entries).filter((c) => c.logged);
  const total = counts.reduce((sum, c) => sum + c.logged, 0);
  const t = mileTotals(entries);
  const pay = estimatePay(entries, rates);
  const tile = (label, value) => el('div', { className: 'tile' }, [el('b', { textContent: value }), el('small', { textContent: label })]);
  return el('div', { className: 'summary' }, [
    el('div', { className: 'tiles' }, [
      tile('Activities', String(total)),
      tile('Est. pay', formatMoney(pay.total)),
      tile('Load miles', String(t.load)),
    ]),
    counts.length
      ? el('div', { className: 'pills' }, counts.map((c) => el('span', { className: 'pill', textContent: `${c.code} ${c.logged}` })))
      : null,
    el('p', { className: 'muted', textContent: timedTotals(entries).map((t) => `${t.label}: ${formatDuration(t.minutes)}`).join('. ') + '.' }),
    el('p', { className: 'muted', textContent: 'Est. pay counts activities only, at company rates. Miles are not counted. Your stub is what counts.' }),
    el('p', { className: 'muted', textContent: `Driven by odometer: ${t.driven} mi. Weekend load miles: ${t.weekendLoad}.` }),
  ]);
}
