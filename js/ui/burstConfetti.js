import { el } from '../lib/el.js';

// A quick confetti burst from the top of the screen, about a second, then it cleans itself up.
export function burstConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#2f6fdb', '#0f8466', '#e2a11f', '#c8571b', '#b8306e', '#6e46c1', '#c62a2a', '#16a34a'];
  const layer = el('div', { className: 'confetti', 'aria-hidden': 'true' });
  for (let i = 0; i < 46; i++) {
    const bit = el('i');
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.background = colors[i % colors.length];
    bit.style.setProperty('--x', `${(Math.random() - 0.5) * 160}px`);
    bit.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
    bit.style.animationDelay = `${Math.random() * 0.25}s`;
    bit.style.animationDuration = `${0.9 + Math.random() * 0.6}s`;
    layer.append(bit);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 1900);
}
