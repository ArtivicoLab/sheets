import { el } from '../lib/el.js';

// Credit line at the bottom of the More tab.
export function renderCredit() {
  return el('p', { className: 'credit' }, [
    'Made by Gradi Kayamba',
    el('br'),
    el('a', { href: 'https://artivicolab.com', target: '_blank', rel: 'noopener', textContent: 'artivicolab.com' }),
  ]);
}
