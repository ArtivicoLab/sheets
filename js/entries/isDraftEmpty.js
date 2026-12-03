// Empty means nothing new happened at this stop. A location or load carried over from the
// previous stop does not count, so a fresh stop is not saved until you tap or type something.
export function isDraftEmpty(d) {
  const carried = d.carried || {};
  const location = d.location && !carried.location;
  const load = d.load && !carried.load;
  return !d.taps.length && !location && !load && !d.tripMiles && !d.odometerInput && !d.notes && !d.timeStart && !d.timeEnd;
}
