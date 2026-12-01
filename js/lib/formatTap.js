import { formatTime } from './formatTime.js';
import { formatDuration } from './formatDuration.js';
import { minutesBetween } from './minutesBetween.js';

// "ST 2:30 PM", or for timed codes "BD 1:45 PM to 2:40 PM, 55 min" / "BD 1:45 PM, running".
export function formatTap(tap, timed) {
  if (!tap.time) return tap.code;
  const start = `${tap.code} ${formatTime(tap.time)}`;
  if (!timed) return start;
  if (!tap.end) return `${start}, running`;
  return `${start} to ${formatTime(tap.end)}, ${formatDuration(minutesBetween(tap.time, tap.end))}`;
}
