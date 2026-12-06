import { parseDate } from '../lib/parseDate.js';
import { addDays } from '../lib/addDays.js';
import { isWeekend } from '../lib/isWeekend.js';

// How many weekends this month you logged something on (Saturday or Sunday counts for its weekend).
export function weekendStreak(entries, today) {
  const month = today.slice(0, 7);
  const weekends = new Set();
  for (const e of entries) {
    if (e.date.slice(0, 7) !== month || !isWeekend(e.date)) continue;
    const saturday = parseDate(e.date).getDay() === 6 ? e.date : addDays(e.date, -1);
    weekends.add(saturday);
  }
  return weekends.size;
}
