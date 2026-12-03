// A moment (ms since 1970) as wall-clock parts in a given time zone, using the phone's built-in
// time zone rules (works offline, handles daylight saving). abbr is like "CT" or "ET".
export function zonedParts(ms, zone) {
  const parts = {};
  new Intl.DateTimeFormat('en-US', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(ms).forEach((p) => { parts[p.type] = p.value; });
  let abbr = '';
  for (const style of ['shortGeneric', 'short']) {
    try {
      abbr = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: style })
        .formatToParts(ms).find((p) => p.type === 'timeZoneName').value;
      break;
    } catch {
      abbr = '';
    }
  }
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
    seconds: parts.second,
    abbr,
  };
}
