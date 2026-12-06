import { el } from '../lib/el.js';

// Pop-up to change your dollars per load mile. Save keeps it on the phone; Cancel or tapping outside closes.
export function openMileRateModal(current, onSave) {
  const input = el('input', { value: String(current ?? ''), inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Dollars per mile' });
  const error = el('p', { className: 'muted', textContent: 'Used for the week estimate. Starts at the pay stub rate, $0.6415.' });
  const close = () => {
    overlay.classList.add('leaving');
    setTimeout(() => overlay.remove(), 200);
  };
  const form = el('form', { className: 'install-card rate-modal', role: 'dialog', 'aria-label': 'Dollars per mile' }, [
    el('h2', { textContent: 'Your pay per mile' }),
    el('label', { className: 'rate-field' }, [el('span', { textContent: '$' }), input, el('span', { textContent: 'per mile' })]),
    error,
    el('div', { className: 'editor-actions' }, [
      el('button', { type: 'button', textContent: 'Cancel', onclick: close }),
      el('button', { type: 'submit', className: 'primary', textContent: 'Save' }),
    ]),
  ]);
  form.onsubmit = (e) => {
    e.preventDefault();
    const value = Number(input.value.replace(/[^0-9.]/g, ''));
    if (!(value > 0)) {
      error.textContent = 'Enter an amount like 0.6415.';
      return;
    }
    close();
    onSave(value);
  };
  const overlay = el('div', { className: 'install-help', onclick: (e) => { if (e.target === overlay) close(); } }, form);
  document.body.append(overlay);
  setTimeout(() => { input.focus(); input.select(); }, 50);
}
