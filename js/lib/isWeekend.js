import { parseDate } from './parseDate.js';

export function isWeekend(dateStr) {
  const day = parseDate(dateStr).getDay();
  return day === 0 || day === 6;
}
