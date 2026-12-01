// Every tap is its own record: [{ code, time }] in the order tapped.
// Rows saved before taps existed only have codes[] and times{}; convert those.
export function getTaps(entry) {
  if (Array.isArray(entry.taps)) return entry.taps;
  return (entry.codes || []).map((code) => ({ code, time: (entry.times || {})[code] || '' }));
}
