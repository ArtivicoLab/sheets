import { addDays } from '../lib/addDays.js';

export function entriesInWeek(entries, start) {
  const end = addDays(start, 6);
  return entries
    .filter((e) => e.date >= start && e.date <= end)
    .sort((a, b) => a.date.localeCompare(b.date));
}
