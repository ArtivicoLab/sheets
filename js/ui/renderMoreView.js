import { el } from '../lib/el.js';
import { todayString } from '../lib/todayString.js';
import { downloadFile } from '../lib/downloadFile.js';
import { renderEraseButton } from './renderEraseButton.js';
import { renderCredit } from './renderCredit.js';

export function renderMoreView({ entries, onImport, onErase, simple, onSimple }) {
  const status = el('p', { className: 'message', role: 'status' });
  const file = el('input', { type: 'file', accept: '.json,application/json' });
  file.onchange = async () => {
    try {
      const data = JSON.parse(await file.files[0].text());
      if (!Array.isArray(data)) throw new Error();
      status.textContent = `Added ${onImport(data)} rows from the backup.`;
    } catch {
      status.textContent = 'That file is not an Activity backup.';
    }
    file.value = '';
  };
  return el('div', {}, [
    el('div', { className: 'appbar title' }, el('b', { textContent: 'More' })),
    el('h2', { textContent: 'Backup' }),
    el('p', { textContent: `${entries.length} ${entries.length === 1 ? 'row' : 'rows'} saved on this phone.` }),
    el('p', { className: 'muted', textContent: 'Your activities stay where you logged them: another browser or phone starts empty, and on iPhone the home screen app and Safari are separate. Export a backup now and then; import it to bring your activities back or move them.' }),
    el('button', {
      type: 'button',
      className: 'primary',
      textContent: 'Export backup',
      onclick: () => downloadFile(`activity-backup-${todayString()}.json`, JSON.stringify(entries, null, 2), 'application/json'),
    }),
    el('h2', { textContent: 'Restore' }),
    el('p', { className: 'muted', textContent: 'Adds rows from a backup file that are not already on this phone.' }),
    el('label', { className: 'link-btn file-btn' }, ['Import backup file', file]),
    status,
    el('h2', { textContent: 'Print' }),
    el('p', { className: 'muted', textContent: 'Open the Week tab, pick the week, and tap Print or save as PDF.' }),
    el('h2', { textContent: 'What to track' }),
    el('div', { className: 'choice', role: 'radiogroup', 'aria-label': 'What to track' }, [
      el('button', { type: 'button', role: 'radio', 'aria-checked': String(simple), className: 'choice-btn', onclick: () => onSimple(true) }, [
        el('b', { textContent: 'Activities only' }),
        el('small', { textContent: 'Just tap activities. No location, load, miles, or odometer, and no reminders.' }),
      ]),
      el('button', { type: 'button', role: 'radio', 'aria-checked': String(!simple), className: 'choice-btn', onclick: () => onSimple(false) }, [
        el('b', { textContent: 'Activities + details' }),
        el('small', { textContent: 'Also location, load #, load miles, and odometer, with reminders for empty boxes.' }),
      ]),
    ]),
    el('h2', { textContent: 'Install on your phone' }),
    el('p', { className: 'muted', textContent: 'iPhone: open this page in Safari, tap Share, then Add to Home Screen. Android: tap the browser menu, then Install app. Once installed it opens like an app and works with no signal.' }),
    el('h2', { textContent: 'About' }),
    el('a', { className: 'link-btn', href: 'help.html', textContent: 'How to use the app' }),
    el('a', { className: 'link-btn', href: 'about.html', textContent: 'What this app is' }),
    el('a', { className: 'link-btn', href: 'privacy.html', textContent: 'Privacy' }),
    el('h2', { textContent: 'Erase' }),
    el('p', { className: 'muted', textContent: 'Removes every activity, the line in progress, and your theme from this phone. This cannot be undone, so export a backup first if you want to keep anything.' }),
    renderEraseButton(onErase),
    renderCredit(),
  ]);
}
