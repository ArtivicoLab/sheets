import { el } from '../lib/el.js';

// Two taps to erase: the first arms the button for a few seconds, the second erases.
export function renderEraseButton(onErase) {
  let armed = false;
  let timer;
  const button = el('button', { type: 'button', className: 'erase', textContent: 'Erase all data' });
  button.onclick = () => {
    if (armed) {
      clearTimeout(timer);
      onErase();
      return;
    }
    armed = true;
    button.classList.add('armed');
    button.textContent = 'Tap again to erase everything';
    timer = setTimeout(() => {
      armed = false;
      button.classList.remove('armed');
      button.textContent = 'Erase all data';
    }, 4000);
  };
  return button;
}
