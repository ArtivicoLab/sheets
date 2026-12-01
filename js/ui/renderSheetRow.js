import { el } from '../lib/el.js';
import { formatTime } from '../lib/formatTime.js';
import { formatTap } from '../lib/formatTap.js';
import { getActivityCodes } from '../data/getActivityCodes.js';
import { getTaps } from '../entries/getTaps.js';

export function renderSheetRow(entry, dateLabel, { onEdit, onRemoveTap }) {
  const td = (text) => el('td', { textContent: text || '' });
  const timed = new Set(getActivityCodes().filter((c) => c.timed).map((c) => c.code));
  const tags = getTaps(entry).map((t, i) => {
    const text = formatTap(t, timed.has(t.code));
    const remove = el('button', {
      type: 'button',
      className: 'tag-x no-print',
      textContent: '\u00d7',
      'aria-label': `Delete ${text}`,
      onclick: (event) => {
        event.stopPropagation();
        if (confirm(`Delete ${text}?`)) onRemoveTap(entry.id, i);
      },
    });
    // The sheet lists activities only, no pay, so it can be checked line by line against the company system.
    return el('span', { className: 'tag' }, [el('span', { textContent: text }), remove]);
  });
  const paid = [entry.timeStart, entry.timeEnd].filter(Boolean).map(formatTime).join(' to ');
  const totals = [
    entry.tripMiles != null && `Load ${entry.tripMiles} mi`,
    entry.odometer,
    entry.miles != null && `(${entry.miles})`,
    paid,
  ].filter(Boolean).join(' ');
  return el('tr', { className: 'filled', onclick: () => onEdit(entry) }, [
    el('td', {}, dateLabel || []),
    td(entry.location),
    el('td', {}, tags),
    td([entry.load, entry.notes].filter(Boolean).join(' ')),
    td(totals),
  ]);
}
