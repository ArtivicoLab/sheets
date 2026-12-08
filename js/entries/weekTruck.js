import { weekStart } from '../lib/weekStart.js';

// The truck # to keep on a fresh line: the last one used this week (Saturday to Friday), up to this date.
// A new week starts with no truck #.
export function weekTruck(entries, date) {
  const week = weekStart(date);
  const lines = entries.filter((e) => e.truck && e.date <= date && weekStart(e.date) === week);
  return lines.length ? lines[lines.length - 1].truck : '';
}
