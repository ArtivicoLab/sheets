// The time zone the phone is in right now. The phone sets this itself from the cell network
// (for example when driving from Georgia into Alabama); no location access is needed.
export function phoneZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
}
