import { minutesBetween } from './minutesBetween.js';

// How long a timed tap ran. Uses the exact moments when both were stamped (correct across
// state lines and daylight saving), else the Central start and end times.
export function tapMinutes(tap) {
  if (tap.at && tap.endAt) return Math.max(0, Math.round((tap.endAt - tap.at) / 60000));
  return minutesBetween(tap.time, tap.end);
}
