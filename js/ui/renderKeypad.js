import { el } from '../lib/el.js';

// doneHint: small line under the done key, e.g. the name of the box Next goes to.
export function renderKeypad({ extras, onDigit, onDel, onDone, doneLabel = 'Next', doneHint = '' }) {
  const key = (label, onclick, className = '') => el('button', { type: 'button', className, textContent: label, onclick });
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => key(d, () => onDigit(d)));
  const done = el('button', { type: 'button', className: 'primary', onclick: onDone }, [
    el('span', { textContent: doneLabel }),
    doneHint ? el('small', { textContent: doneHint }) : null,
  ]);
  return el('div', { className: 'keypad' }, [
    el('div', { className: 'extras' }, extras.map((x) => key(x.label, x.onclick))),
    el('div', { className: 'keys' }, [...digits, key('Del', onDel), key('0', () => onDigit('0')), done]),
  ]);
}
