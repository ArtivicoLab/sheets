import { formatDuration } from './formatDuration.js';
import { tapMinutes } from './tapMinutes.js';
import { formatBothTimes } from './formatBothTimes.js';

// Central (payroll) first, Eastern in parentheses:
// "ST 2:30 PM CT (3:30 PM ET)", or for timers "BD 1:45 PM CT (2:45 PM ET) to 2:40 PM CT (3:40 PM ET), 55 min".
export function formatTap(tap, timed) {
  if (!tap.time) return tap.code;
  const start = `${tap.code} ${formatBothTimes(tap.time)}`;
  if (!timed) return start;
  if (!tap.end) return `${start}, running`;
  return `${start} to ${formatBothTimes(tap.end)}, ${formatDuration(tapMinutes(tap))}`;
}
