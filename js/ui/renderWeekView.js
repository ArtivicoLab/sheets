import { el } from '../lib/el.js';
import { renderWeekNav } from './renderWeekNav.js';
import { renderSummary } from './renderSummary.js';
import { renderSheet } from './renderSheet.js';

export function renderWeekView({ rates, week, start, onWeek, onEditRow, onEditTap, onRemoveTap, onPrint }) {
  return el('div', {}, [
    el('div', { className: 'no-print' }, [
      renderWeekNav(start, onWeek),
      renderSummary(week, rates),
      el('p', { className: 'muted', textContent: 'Type straight into the sheet to change it; it saves when you move on. Times are Central. Tap x to delete an activity.' }),
    ]),
    el('div', { className: 'paper' }, renderSheet(week, start, { onEditRow, onEditTap, onRemoveTap, rates })),
    el('button', { type: 'button', className: 'primary no-print', textContent: 'Print or save as PDF', onclick: onPrint }),
  ]);
}
