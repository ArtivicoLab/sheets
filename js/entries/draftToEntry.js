import { completeOdometer } from '../lib/completeOdometer.js';

export function draftToEntry(draft, lastOdometer) {
  const { odometerInput, times, confirmed, ...entry } = draft;
  const full = completeOdometer(odometerInput, lastOdometer);
  const taps = draft.taps.map((t) => ('end' in t ? { code: t.code, time: t.time || '', end: t.end || '' } : { code: t.code, time: t.time || '' }));
  return {
    ...entry,
    taps,
    codes: [...new Set(taps.map((t) => t.code))],
    tripMiles: draft.tripMiles ? Number(draft.tripMiles) : null,
    odometer: full == null ? '' : String(full),
    miles: full != null && lastOdometer != null ? full - lastOdometer : null,
  };
}
