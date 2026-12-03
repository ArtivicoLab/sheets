import { completeOdometer } from '../lib/completeOdometer.js';

export function draftToEntry(draft, lastOdometer) {
  const { odometerInput, times, confirmed, ...entry } = draft;
  const full = completeOdometer(odometerInput, lastOdometer);
  // Keep every tap field: code, Central time/end, exact moments (at, endAt), phone zone, zone marker.
  const taps = draft.taps.map((t) => ({ ...t, time: t.time || '', ...('end' in t ? { end: t.end || '' } : {}) }));
  return {
    ...entry,
    taps,
    codes: [...new Set(taps.map((t) => t.code))],
    tripMiles: draft.tripMiles ? Number(draft.tripMiles) : null,
    odometer: full == null ? '' : String(full),
    miles: full != null && lastOdometer != null ? full - lastOdometer : null,
  };
}
