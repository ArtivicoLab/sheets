import { el } from '../lib/el.js';
import { icon } from '../lib/icon.js';

// On weekend opens, the little truck drives across the top of the screen once.
export function driveTruck() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const truck = el('div', { className: 'truck-drive', 'aria-hidden': 'true' }, icon('truck'));
  document.body.append(truck);
  setTimeout(() => truck.remove(), 3200);
}
