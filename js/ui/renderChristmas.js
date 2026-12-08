import { el } from '../lib/el.js';

// Christmas decorations: a string of twinkling lights across the top and light snowfall.
// Fixed layer that never takes taps, so logging works the same.
export function renderChristmas() {
  const bulbs = Array.from({ length: 18 }, (_, i) => el('i', { className: `xm-bulb xm-b${i % 4}`, style: `--i:${i}` }));
  const flakes = Array.from({ length: 14 }, (_, i) =>
    el('i', { className: 'xm-flake', style: `--x:${(i * 37) % 100}vw;--d:${9 + (i % 5) * 2}s;--delay:${-(i * 1.3)}s;--s:${3 + (i % 3)}px` }));
  return el('div', { className: 'xm-layer', 'aria-hidden': 'true' }, [
    el('div', { className: 'xm-lights' }, bulbs),
    el('div', { className: 'xm-snow' }, flakes),
  ]);
}
