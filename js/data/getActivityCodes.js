// group drives the calm themes' colors; each code also has its own color in the color-coded themes.
// timed codes: first tap starts, second tap stops, and the duration is recorded.
export function getActivityCodes() {
  return [
    { code: 'AR', label: 'Arrive', group: 'arrive', icon: 'pin' },
    { code: 'AD', label: 'Arrive Drop', group: 'arrive', icon: 'drop' },
    { code: 'HK', label: 'Hook', group: 'load', icon: 'link' },
    { code: 'LL', label: 'Live Load', group: 'load', icon: 'loadUp' },
    { code: 'LO', label: 'Layover', group: 'layover', icon: 'moon' },
    { code: 'LU', label: 'Live Unload', group: 'load', icon: 'loadDown' },
    { code: 'SD', label: 'Stop Drop', group: 'stop', icon: 'flag' },
    { code: 'ST', label: 'Stop', group: 'stop', icon: 'stop' },
    { code: 'BD', label: 'Breakdown', group: 'breakdown', icon: 'warn', timed: true },
    { code: 'WT', label: 'Wait time', group: 'layover', icon: 'clock', timed: true },
    { code: 'TR', label: 'Training', group: 'stop', icon: 'book', timed: true },
  ];
}
