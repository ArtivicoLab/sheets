// Empty means nothing new happened at this stop. A location, load, truck, or trailer carried over
// from the previous stop does not count, so a fresh stop is not saved until you tap or type something.
export function isDraftEmpty(d) {
  const carried = d.carried || {};
  const own = (key) => d[key] && !carried[key];
  return !d.taps.length && !own('location') && !own('load') && !own('truck') && !own('trailer')
    && !d.tripMiles && !d.odometerInput && !d.odoStart && !d.notes && !d.timeStart && !d.timeEnd;
}
