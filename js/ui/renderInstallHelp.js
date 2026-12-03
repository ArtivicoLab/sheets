import { el } from '../lib/el.js';

// iPhone cannot be prompted to install, so show the two steps. Tap anywhere or Got it to close.
export function renderInstallHelp() {
  const close = () => overlay.remove();
  const step = (n, text) => el('li', {}, [el('b', { textContent: `${n}` }), el('span', { textContent: text })]);
  const overlay = el('div', { className: 'install-help', onclick: (e) => { if (e.target === overlay) close(); } }, [
    el('div', { className: 'install-card', role: 'dialog', 'aria-label': 'Install the app' }, [
      el('h2', { textContent: 'Install on your iPhone' }),
      el('ol', {}, [
        step(1, 'In Safari, tap the Share button (the square with an arrow) at the bottom of the screen.'),
        step(2, 'Scroll down and tap Add to Home Screen, then Add.'),
      ]),
      el('p', { className: 'muted', textContent: 'It then opens from your home screen like an app and works with no signal. Always open it from the home screen: it keeps its own activities, separate from Safari.' }),
      el('button', { type: 'button', className: 'primary', textContent: 'Got it', onclick: close }),
    ]),
  ]);
  return overlay;
}
