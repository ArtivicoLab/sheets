import { formatTime } from './formatTime.js';
import { toEastern } from './toEastern.js';

// "12:45 PM CT (1:45 PM ET)": payroll time first, Eastern after.
export function formatBothTimes(hhmm) {
  if (!hhmm) return '';
  return `${formatTime(hhmm)} CT (${formatTime(toEastern(hhmm))} ET)`;
}
