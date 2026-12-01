import { addDays } from './addDays.js';

// Name used for the saved PDF, e.g. "Activity Sheet, Week 11-28-2026 to 12-04-2026".
// Uses dashes, since slashes are not allowed in file names.
export function printTitle(start) {
  const us = (d) => `${d.slice(5, 7)}-${d.slice(8, 10)}-${d.slice(0, 4)}`;
  return `Activity Sheet, Week ${us(start)} to ${us(addDays(start, 6))}`;
}
