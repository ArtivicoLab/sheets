import { el } from '../lib/el.js';
import { getTourSteps } from '../data/getTourSteps.js';

// Spotlight walkthrough: dims the screen, highlights one part at a time, and explains it.
// onClose(dontShowAgain) runs when the driver skips or finishes.
export function startTour({ dontShowAgain = false, onClose }) {
  // Skip steps whose part of the screen is hidden right now (Activities only hides the boxes).
  const steps = getTourSteps().filter((s) => !s.target || document.querySelector(s.target));
  let index = 0;
  const hole = el('div', { className: 'tour-hole' });
  const card = el('div', { className: 'tour-card', role: 'dialog', 'aria-modal': 'true' });
  const overlay = el('div', { className: 'tour' }, [hole, card]);
  const check = el('input', { type: 'checkbox', checked: dontShowAgain });

  const close = () => {
    window.removeEventListener('resize', place);
    overlay.classList.add('leaving');
    setTimeout(() => overlay.remove(), 220);
    onClose(check.checked);
  };

  const go = (to) => {
    index = to;
    draw();
  };

  // Put the spotlight on the target and the card below it, or above it if there is no room.
  function place() {
    const step = steps[index];
    const target = step.target ? document.querySelector(step.target) : null;
    const pad = 6;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    card.style.top = '';
    card.style.maxHeight = '';
    card.classList.remove('centered');
    if (!target) {
      hole.className = 'tour-hole none';
      card.classList.add('centered');
      return;
    }
    const r = target.getBoundingClientRect();
    hole.className = 'tour-hole';
    hole.style.left = `${Math.max(4, r.left - pad)}px`;
    hole.style.top = `${Math.max(4, r.top - pad)}px`;
    hole.style.width = `${Math.min(vw - 8, r.width + pad * 2)}px`;
    hole.style.height = `${r.height + pad * 2}px`;
    const h = card.offsetHeight;
    const gap = pad + 12;
    const below = vh - r.bottom - gap - 8;
    const above = r.top - gap - 8;
    if (h <= below) card.style.top = `${r.bottom + gap}px`;
    else if (h <= above) card.style.top = `${r.top - gap - h}px`;
    else {
      // Never cover the part being explained: use the bigger free side and let the card scroll inside.
      card.style.maxHeight = `${Math.max(above, below)}px`;
      card.style.top = below >= above ? `${r.bottom + gap}px` : `${8}px`;
    }
  }

  function draw() {
    const step = steps[index];
    const last = index === steps.length - 1;
    card.replaceChildren(
      el('small', { className: 'tour-count', textContent: `${index + 1} of ${steps.length}` }),
      el('h2', { textContent: step.title }),
      el('p', { textContent: step.text }),
      el('label', { className: 'tour-check' }, [check, 'Don\'t show this again']),
      el('div', { className: 'tour-actions' }, [
        last ? el('span') : el('button', { type: 'button', className: 'tour-skip', textContent: 'Skip', onclick: close }),
        el('div', { className: 'tour-nav' }, [
          index > 0 ? el('button', { type: 'button', textContent: 'Back', onclick: () => go(index - 1) }) : null,
          el('button', { type: 'button', className: 'primary', textContent: last ? 'Start logging' : 'Next', onclick: () => (last ? close() : go(index + 1)) }),
        ]),
      ]),
    );
    card.classList.remove('step-in');
    void card.offsetWidth;
    card.classList.add('step-in');
    place();
  }

  window.addEventListener('resize', place);
  document.body.append(overlay);
  draw();
}
