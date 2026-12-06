import { isWeekend } from './isWeekend.js';
import { todayString } from './todayString.js';

// Saturday or Sunday on the payroll clock (Central). Add ?weekend=1 to the address to preview it on a weekday.
export function isWeekendNow() {
  if (new URLSearchParams(location.search).get('weekend') === '1') return true;
  return isWeekend(todayString());
}
