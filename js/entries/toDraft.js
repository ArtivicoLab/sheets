import { getTaps } from './getTaps.js';

export function toDraft(entry) {
  const { times, confirmed, ...rest } = entry;
  return {
    ...rest,
    taps: getTaps(entry).map((t) => ({ ...t })),
    location: entry.location || '',
    load: entry.load || '',
    tripMiles: entry.tripMiles == null ? '' : String(entry.tripMiles),
    notes: entry.notes || '',
    timeStart: entry.timeStart || '',
    timeEnd: entry.timeEnd || '',
    odometerInput: entry.odometerInput ?? (entry.odometer ? String(entry.odometer) : ''),
  };
}
