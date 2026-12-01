import { parseDate } from './parseDate.js';
import { addDays } from './addDays.js';

// Walmart work week runs Saturday to Friday.
export function weekStart(dateStr) {
  const back = (parseDate(dateStr).getDay() + 1) % 7;
  return addDays(dateStr, -back);
}
