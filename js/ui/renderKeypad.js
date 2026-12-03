import { el } from '../lib/el.js';

// doneHint: small line under the done key, e.g. the name of the box Next goes to.
// doneAlt: { title, sub } reminder; the done key then takes turns between its normal face and the reminder.
export function renderKeypad({ extras, onDigit, onDel, onDone, doneLabel = 'Next', doneHint = '', doneNudge = false, doneAlt = null }) {
  const key = (label, onclick, className = '') => el('button', { type: 'button', className, textContent: label, onclick });
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => key(d, () => onDigit(d)));
  const face = (className, title, sub) => el('span', { className }, [el('span', { textContent: title }), sub ? el('small', { textContent: sub }) : null]);
  const cls = ['primary', doneNudge && 'nudge', doneAlt && 'alt'].filter(Boolean).join(' ');
  const done = el('button', { type: 'button', className: cls, onclick: onDone, 'aria-label': doneAlt ? `${doneAlt.title}. ${doneLabel} ${doneHint}` : `${doneLabel} ${doneHint}` },
    doneAlt
      ? [face('face face-remind', doneAlt.title, doneAlt.sub), face('face face-next', doneLabel, doneHint)]
      : [el('span', { textContent: doneLabel }), doneHint ? el('small', { textContent: doneHint }) : null]);
  return el('div', { className: 'keypad' }, [
    el('div', { className: 'extras' }, extras.map((x) => key(x.label, x.onclick))),
    el('div', { className: 'keys' }, [...digits, key('Del', onDel), key('0', () => onDigit('0')), done]),
  ]);
}
