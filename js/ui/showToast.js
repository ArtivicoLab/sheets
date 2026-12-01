import { el } from '../lib/el.js';
import { icon } from '../lib/icon.js';

let current = null;
let timer = null;

// A small banner that slides down at the top for about 2 seconds, in the activity's color.
// { code, group, iconName, title, detail } ; a new toast replaces the one showing.
export function showToast({ code, group, iconName, title, detail }) {
  if (current) current.remove();
  clearTimeout(timer);
  const toast = el('div', { className: `toast code-toast c-${code} g-${group}`, role: 'status', 'aria-live': 'polite' }, [
    el('span', { className: 'toast-badge' }, [icon(iconName), el('b', { textContent: code })]),
    el('span', { className: 'toast-text' }, [el('b', { textContent: title }), detail ? el('small', { textContent: detail }) : null]),
  ]);
  toast.onclick = () => toast.classList.add('leaving');
  document.body.append(toast);
  current = toast;
  timer = setTimeout(() => {
    toast.classList.add('leaving');
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}
