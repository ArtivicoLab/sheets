import { el } from '../lib/el.js';

// The maker's signature, faded into the bottom tab bar like a watermark. Never blocks a tap.
export function renderSignature() {
  return el('span', { className: 'signature', 'aria-hidden': 'true', textContent: 'Gradi Kayamba' });
}
