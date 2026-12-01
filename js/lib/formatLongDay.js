import { parseDate } from './parseDate.js';

export function formatLongDay(dateStr) {
  return parseDate(dateStr).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
