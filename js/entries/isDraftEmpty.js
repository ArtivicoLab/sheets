export function isDraftEmpty(d) {
  return !d.taps.length && !d.location && !d.load && !d.tripMiles && !d.odometerInput && !d.notes && !d.timeStart && !d.timeEnd;
}
