import { el } from '../lib/el.js';
import { formatShortDate } from '../lib/formatShortDate.js';
import { parseDate } from '../lib/parseDate.js';
import { mileTotalsText } from '../lib/mileTotalsText.js';
import { getActivityCodes } from '../data/getActivityCodes.js';
import { countByCode } from '../entries/countByCode.js';
import { mileTotals } from '../entries/mileTotals.js';
import { timedTotals } from '../entries/timedTotals.js';
import { formatDuration } from '../lib/formatDuration.js';
import { renderSheetRow } from './renderSheetRow.js';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const dayCell = (date) => [DAYS[parseDate(date).getDay()], el('br'), formatShortDate(date).slice(0, 5)];

// The weekly sheet. Shown live on the Week tab and printed as is.
// Only days that have stops are listed; no filler rows.
export function renderSheet(entries, start, actions) {
  const rows = entries.map((e, i) => renderSheetRow(e, i === 0 || entries[i - 1].date !== e.date ? dayCell(e.date) : null, actions));
  if (!rows.length) rows.push(el('tr', { className: 'empty-day' }, el('td', { colSpan: 5, textContent: 'No stops logged this week yet.' })));
  const first = entries.length ? entries[0].date : start;
  const last = entries.length ? entries[entries.length - 1].date : start;

  const heads = ['Date', 'Location #', 'Activities', 'Notes (Load #, Pick Up #, Route #, etc.)', 'Totals (mileage, activities, paid time, etc.)'];
  const codes = getActivityCodes();
  const legendRow = (list) => el('tr', {}, list.flatMap((c) => [el('th', { textContent: c.code }), el('td', { textContent: c.label })]));
  const counts = countByCode(entries).filter((c) => c.logged).map((c) => `${c.code} ${c.logged}`).join(', ');

  return el('div', { className: 'sheet-wrap' }, [
    el('h2', { textContent: `Activity sheet: ${formatShortDate(first)} to ${formatShortDate(last)}` }),
    el('p', { className: 'sheet-note', textContent: 'Times are Central (payroll), with Eastern in parentheses.' }),
    el('table', { className: 'sheet' }, [
      el('colgroup', {}, [11, 14, 32, 20, 23].map((w) => el('col', { style: `width:${w}%` }))),
      el('thead', {}, el('tr', {}, heads.map((h) => el('th', { textContent: h })))),
      el('tbody', {}, rows),
    ]),
    el('p', { textContent: `Week totals: ${counts || 'none'}.` }),
    el('p', { textContent: timedTotals(entries).map((t) => `${t.label}: ${formatDuration(t.minutes)}`).join('. ') + '.' }),
    ...mileTotalsText(mileTotals(entries)).map((t) => el('p', { textContent: t })),
    el('table', { className: 'legend' }, [0, 3, 6, 9].map((i) => legendRow(codes.slice(i, i + 3)))),
  ]);
}
