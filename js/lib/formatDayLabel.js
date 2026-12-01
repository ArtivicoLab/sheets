import { parseDate } from './parseDate.js';
import { formatShortDate } from './formatShortDate.js';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function formatDayLabel(dateStr) {
  return `${DAYS[parseDate(dateStr).getDay()]} ${formatShortDate(dateStr)}`;
}
