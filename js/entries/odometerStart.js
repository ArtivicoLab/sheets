import { previousOdometer } from './previousOdometer.js';

// Start reading for a line: the one typed for it, or else the previous trip's end on the same truck.
export function odometerStart(entries, row) {
  const typed = String(row.odoStart || '').replace(/\D/g, '');
  if (typed) return Number(typed);
  return previousOdometer(entries, row.id, row.truck || '');
}
