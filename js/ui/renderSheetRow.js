import { el } from '../lib/el.js';
import { formatTime } from '../lib/formatTime.js';
import { formatTap } from '../lib/formatTap.js';
import { toEastern } from '../lib/toEastern.js';
import { getActivityCodes } from '../data/getActivityCodes.js';
import { getTaps } from '../entries/getTaps.js';
import { isWeekend } from '../lib/isWeekend.js';

// One line of the weekly sheet. On screen you type straight into the cells, like a spreadsheet:
// location, load #, notes, load miles, odometer, and each activity's time (Central).
// A change saves when you leave the box or press Enter. The printout shows plain text instead.
// The sheet lists activities only, no pay, so it can be checked line by line against the company system.
export function renderSheetRow(entry, dateLabel, { onEditRow, onEditTap, onRemoveTap, getStart }) {
  const timed = new Set(getActivityCodes().filter((c) => c.timed).map((c) => c.code));

  // A text box that sits in the cell; data-edit lets the page put you back in it after saving.
  const box = (key, value, placeholder, save, props = {}) => {
    const input = el('input', {
      className: 'cell-input no-print',
      value: value ?? '',
      placeholder,
      autocomplete: 'off',
      'data-edit': `${entry.id}:${key}`,
      ...props,
    });
    const commit = () => {
      if (input.value.trim() !== String(value ?? '')) save(input.value.trim());
    };
    input.onchange = commit;
    input.onkeydown = (e) => { if (e.key === 'Enter') input.blur(); };
    return input;
  };
  const printText = (text) => el('span', { className: 'print-only', textContent: text || '' });
  const field = (key, value, placeholder, props) =>
    box(key, value, placeholder, (v) => onEditRow(entry.id, { [key]: v }), props);

  const tags = getTaps(entry).map((t, i) => {
    const text = formatTap(t, timed.has(t.code));
    const time = (key, value) => box(`tap:${i}:${key}`, value, '', (v) => v && onEditTap(entry.id, i, { [key]: v }), { type: 'time', className: 'cell-input cell-time no-print' });
    const remove = el('button', {
      type: 'button',
      className: 'tag-x no-print',
      textContent: '×',
      'aria-label': `Delete ${text}`,
      onclick: () => { if (confirm(`Delete ${text}?`)) onRemoveTap(entry.id, i); },
    });
    const screen = el('span', { className: 'tag-edit no-print' }, [
      el('b', { textContent: t.code }),
      time('time', t.time),
      t.time ? el('small', { textContent: `${formatTime(toEastern(t.time))} ET` }) : null,
      ...(timed.has(t.code) ? [el('span', { textContent: 'to' }), time('end', t.end)] : []),
    ]);
    return el('span', { className: 'tag' }, [screen, printText(text), remove]);
  });

  const paid = [entry.timeStart, entry.timeEnd].filter(Boolean).map(formatTime).join(' to ');
  const carriedStart = getStart ? getStart(entry) : null;
  const start = entry.odoStart || (entry.odometer && carriedStart != null ? String(carriedStart) : '');
  const odoText = entry.odometer ? `${start ? `${start} to ` : ''}${entry.odometer}` : '';
  const totals = [
    entry.tripMiles != null && `Load ${entry.tripMiles} mi`,
    odoText,
    entry.odoCheck ? '(check odometer)' : entry.miles != null && `(${entry.miles})`,
    paid,
  ].filter(Boolean).join(' ');
  const truckText = [entry.truck && `Truck ${entry.truck}`, entry.trailer && `Trl ${entry.trailer}`].filter(Boolean).join(', ');

  // Saturday and Sunday lines get a gold stripe and a WE tag on screen (the printout stays plain).
  const weekendLine = isWeekend(entry.date);
  return el('tr', { className: weekendLine ? 'filled we-row' : 'filled' }, [
    el('td', {}, [...(dateLabel ? [].concat(dateLabel) : []), weekendLine && dateLabel ? el('span', { className: 'we-tag no-print', textContent: 'WE' }) : null]),
    el('td', {}, [field('location', entry.location, 'Location'), printText(entry.location)]),
    el('td', {}, tags),
    el('td', {}, [
      field('truck', entry.truck, 'Truck #', { inputmode: 'numeric' }),
      field('trailer', entry.trailer, 'Trailer(s)'),
      field('load', entry.load, 'Load #', { inputmode: 'numeric' }),
      field('notes', entry.notes, 'Notes'),
      printText([truckText, entry.load, entry.notes].filter(Boolean).join(' ')),
    ]),
    el('td', {}, [
      field('tripMiles', entry.tripMiles, 'Load mi', { inputmode: 'numeric' }),
      field('odoStart', entry.odoStart, carriedStart != null ? `Start ${carriedStart}` : 'Odo start', { inputmode: 'numeric' }),
      field('odometerInput', entry.odometer, 'Odo end', { inputmode: 'numeric' }),
      entry.odoCheck ? el('small', { className: 'no-print cell-note odo-check', textContent: 'Check: end is below start' }) : null,
      !entry.odoCheck && entry.miles != null ? el('small', { className: 'no-print cell-note', textContent: `drove ${entry.miles}` }) : null,
      paid ? el('small', { className: 'no-print cell-note', textContent: paid }) : null,
      printText(totals),
    ]),
  ]);
}
