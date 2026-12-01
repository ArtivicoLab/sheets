import { el } from '../lib/el.js';
import { renderWeekNav } from './renderWeekNav.js';
import { renderSummary } from './renderSummary.js';
import { renderSheet } from './renderSheet.js';

export function renderWeekView({ rates, week, start, onWeek, onEdit, onRemoveTap, onPrint }) {
  return el('div', {}, [
    el('div', { className: 'no-print' }, [
      renderWeekNav(start, onWeek),
      renderSummary(week, rates),
      el('p', { className: 'muted', textContent: 'Tap x to delete an activity. Tap a row to fix it.' }),
    ]),
    el('div', { className: 'paper' }, renderSheet(week, start, { onEdit, onRemoveTap, rates })),
    el('button', { type: 'button', className: 'primary no-print', textContent: 'Print or save as PDF', onclick: onPrint }),
  ]);
}
