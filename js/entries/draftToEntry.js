import { completeOdometer } from '../lib/completeOdometer.js';

// start: the trip's start reading (typed, or the previous end on the same truck); see odometerStart.
// The Odometer box is the end reading; miles = end - start. An end lower than the start is kept
// as typed and flagged (odoCheck) so it can be fixed, and it is left out of the miles totals.
export function draftToEntry(draft, start) {
  const { odometerInput, times, confirmed, ...entry } = draft;
  const full = completeOdometer(odometerInput, start);
  // Keep every tap field: code, Central time/end, exact moments (at, endAt), phone zone, zone marker.
  const taps = draft.taps.map((t) => ({ ...t, time: t.time || '', ...('end' in t ? { end: t.end || '' } : {}) }));
  const miles = full != null && start != null ? full - start : null;
  return {
    ...entry,
    taps,
    codes: [...new Set(taps.map((t) => t.code))],
    tripMiles: draft.tripMiles ? Number(draft.tripMiles) : null,
    odometer: full == null ? '' : String(full),
    miles,
    odoCheck: miles != null && miles < 0,
  };
}
