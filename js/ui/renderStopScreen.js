import { el } from '../lib/el.js';
import { nowTime } from '../lib/nowTime.js';
import { formatTime } from '../lib/formatTime.js';
import { formatClock } from '../lib/formatClock.js';
import { formatDayLabel } from '../lib/formatDayLabel.js';
import { formatLongDay } from '../lib/formatLongDay.js';
import { completeOdometer } from '../lib/completeOdometer.js';
import { todayString } from '../lib/todayString.js';
import { isDraftEmpty } from '../entries/isDraftEmpty.js';
import { renderKeypad } from './renderKeypad.js';
import { renderCodePicker } from './renderCodePicker.js';
import { renderPayPanel } from './renderPayPanel.js';
import { formatMoney } from '../lib/formatMoney.js';
import { icon } from '../lib/icon.js';
import { buzz } from '../lib/buzz.js';
import { ordinal } from '../lib/ordinal.js';
import { formatDuration } from '../lib/formatDuration.js';
import { tapMinutes } from '../lib/tapMinutes.js';
import { stampNow } from '../lib/stampNow.js';
import { toEastern } from '../lib/toEastern.js';
import { formatBothTimes } from '../lib/formatBothTimes.js';
import { tapPay } from '../entries/tapPay.js';
import { getActivityCodes } from '../data/getActivityCodes.js';
import { showToast } from './showToast.js';

const FIELD_KEYS = { location: 'location', load: 'load', tripMiles: 'tripMiles', odometer: 'odometerInput' };
const ORDER = Object.keys(FIELD_KEYS);

// Today's activities. Every change is saved immediately through onChange.
// A new row on the sheet starts for only two reasons:
//   1. the date changed (first entry on a new day), or
//   2. a different location was entered after activities were tapped at the current one.
// The location is compared when typing is finished (Next box, another box, or an activity tap),
// so retyping the same location never creates a row. Del or Clear first edits the current location in place.
// No save or next-line step.
export function renderStopScreen({ draft, editing, canInstall, onInstall, onHelp, getDayTaps, getLast, getTodayCount, getTodayPay, getRates, locations, onChange, onNewLocation, onDone, onDelete }) {
  const root = el('div', { className: 'stop' });
  let active = 'location';
  let fresh = true; // first key into a box replaces its value
  let showDetails = false;
  let payMode = false; // cards flipped to their pay side
  let flip = false; // play the flip animation on this draw
  let intro = true; // cards slide in on the first draw only
  let animate = null; // { code, kind: 'tap' | 'undo' } for the card just touched
  let note = '';
  let timer;
  let pending = null; // a new location being typed while the current row already has activities

  const set = (changes) => {
    Object.assign(draft, changes);
    onChange(draft);
    draw();
  };

  const flashNote = (text) => {
    note = text;
    clearTimeout(timer);
    timer = setTimeout(() => {
      note = '';
      if (root.isConnected) draw();
    }, 2500);
  };

  const newRow = (changes, why) => {
    draft = onNewLocation();
    flashNote(why);
    set(changes);
  };

  // Rule 1: first entry on a new day starts a new row dated today (same location carries over).
  const ensureToday = () => {
    if (editing || draft.date === todayString()) return;
    if (isDraftEmpty(draft)) draft.date = todayString();
    else newRow({ location: draft.location }, 'New day, new row on the sheet');
  };

  // Rule 2: apply a typed location. Different from the current one and activities exist: new row.
  const commitLocation = () => {
    if (pending === null) return;
    const value = pending.trim();
    pending = null;
    if (!value || value === draft.location) return;
    newRow({ location: value }, 'New location, new row on the sheet');
  };

  // Called before the first keystroke into a box.
  const startEntry = (key) => {
    if (!fresh) return;
    fresh = false;
    ensureToday();
    if (key === 'location' && !editing && draft.taps.length) {
      pending = '';
      return;
    }
    draft[FIELD_KEYS[key]] = '';
  };

  const editLocation = (fn) => {
    startEntry('location');
    if (pending !== null) {
      pending = fn(pending);
      draw();
    } else set({ location: fn(draft.location || '') });
  };

  const focus = (key) => {
    commitLocation();
    active = key;
    fresh = true;
    draw();
  };

  // Every tap is recorded with its own time; tapping again adds another one.
  // Timed codes (Breakdown, Wait time): first tap starts, next tap stops the running one.
  const tapCode = (c) => {
    commitLocation();
    ensureToday();
    animate = { code: c.code, kind: 'tap' };
    buzz();
    const open = c.timed ? draft.taps.findIndex((t) => t.code === c.code && !t.end) : -1;
    if (open >= 0) {
      const stopped = { ...draft.taps[open], end: nowTime(), endAt: Date.now() };
      set({ taps: draft.taps.map((t, j) => (j === open ? stopped : t)) });
      const mins = tapMinutes(stopped);
      announce(c, `${c.label} stopped, ${formatDuration(mins)}`, `${formatTime(stopped.time)} to ${formatTime(stopped.end)} CT (${formatTime(toEastern(stopped.end))} ET)`);
      return;
    }
    const stamp = stampNow();
    const time = stamp.time;
    set({ taps: [...draft.taps, c.timed ? { code: c.code, ...stamp, end: '' } : { code: c.code, ...stamp }] });
    if (c.timed) announce(c, `${c.label} started`, `${formatBothTimes(time)}, tap again to stop`);
    else {
      const n = getDayTaps(draft.date).filter((t) => t.code === c.code).length;
      announce(c, `${c.label} at ${formatTime(time)} CT`, `${formatTime(toEastern(time))} ET, ${n > 1 ? `${ordinal(n)} today` : 'first today'}`);
    }
  };

  // The alert banner: what was logged, plus today's total for that activity.
  const announce = (c, title, detail) => {
    const rate = getRates()[c.code];
    const earned = getDayTaps(draft.date)
      .filter((t) => t.code === c.code)
      .reduce((sum, t) => sum + tapPay(c.timed && !t.end ? { ...t, end: nowTime(), endAt: Date.now() } : t, rate, c.timed), 0);
    const money = earned > 0 ? `, ${formatMoney(Math.round(earned * 100) / 100)} today` : '';
    showToast({ code: c.code, group: c.group, iconName: c.icon, title, detail: `${detail}${money}` });
  };
  const undo = () => {
    const lastTap = draft.taps[draft.taps.length - 1];
    if (!lastTap) return;
    animate = { code: lastTap.code, kind: 'undo' };
    // Undoing a stopped timer reopens it; anything else is removed.
    if (lastTap.end) {
      flashNote(`${lastTap.code} running again`);
      set({ taps: draft.taps.map((t, j) => (j === draft.taps.length - 1 ? { ...t, end: '', endAt: undefined } : t)) });
      return;
    }
    flashNote(`Removed ${lastTap.code} ${formatTime(lastTap.time)}`);
    set({ taps: draft.taps.slice(0, -1) });
    const c = getActivityCodes().find((x) => x.code === lastTap.code);
    buzz([8, 40, 8]);
    showToast({ code: c.code, group: c.group, iconName: c.icon, title: `Removed ${c.label}`, detail: `The one at ${formatTime(lastTap.time)}` });
  };
  const removeTap = (i) => set({ taps: draft.taps.filter((_, j) => j !== i) });
  // A time typed by hand is Central; drop the stamped moment it replaces so durations use the typed times.
  const setTap = (i, changes) => set({ taps: draft.taps.map((t, j) => (j === i ? {
    ...t, ...changes, zone: 'CT', ...('time' in changes ? { at: undefined } : {}), ...('end' in changes ? { endAt: undefined } : {}),
  } : t)) });

  const keypadExtras = () => {
    const k = FIELD_KEYS[active];
    const clear = {
      label: 'Clear',
      onclick: () => {
        if (pending !== null) {
          pending = '';
          draw();
          return;
        }
        fresh = false;
        set({ [k]: '' });
      },
    };
    if (active === 'location') {
      const prefix = (p) => () => editLocation((v) => `${p} ${v.replace(/^(S|DC|CP|VNDR) /, '')}`);
      const pick = (l) => () => {
        pending = l;
        if (editing || !draft.taps.length) {
          pending = null;
          ensureToday();
          set({ location: l });
        }
        focus('load');
      };
      return [
        ...['S', 'DC', 'CP', 'VNDR'].map((p) => ({ label: p, onclick: prefix(p) })),
        ...locations.filter((l) => l !== draft.location).slice(0, 3).map((l) => ({ label: l, onclick: pick(l) })),
        clear,
      ];
    }
    if (active === 'load' && draft.load && !draft.load.endsWith(', ')) {
      return [{ label: 'Add another #', onclick: () => { fresh = false; set({ load: `${draft.load}, ` }); } }, clear];
    }
    return [clear];
  };

  const draw = () => {
    const last = getLast(draft.id);
    const full = completeOdometer(draft.odometerInput, last);
    let odoSub = last != null ? `Last ${last}` : 'Full reading';
    if (full != null && last != null) odoSub = `${full} (${full - last} mi)`;

    const field = (key, label, value, sub) =>
      el('button', { type: 'button', className: active === key ? 'field active' : 'field', onclick: () => focus(key) },
        [el('small', { textContent: label }), el('b', { textContent: value || ' ' }), sub ? el('small', { textContent: sub }) : null]);

    const k = FIELD_KEYS[active];
    const keypad = renderKeypad({
      extras: keypadExtras(),
      onDigit: (d) => {
        if (active === 'location') {
          editLocation((v) => v + d);
          return;
        }
        startEntry(active);
        set({ [k]: (draft[k] || '') + d });
      },
      onDel: () => {
        fresh = false;
        if (pending !== null) {
          pending = pending.slice(0, -1);
          draw();
          return;
        }
        set({ [k]: (draft[k] || '').replace(/(, )?.$/, '') });
      },
      onDone: () => focus(ORDER[(ORDER.indexOf(active) + 1) % ORDER.length]),
      doneLabel: 'Go next',
      doneHint: { location: 'Load #', load: 'Load miles', tripMiles: 'Odometer', odometer: 'Location #' }[active],
    });

    const input = (label, props) => el('label', {}, [label, el('input', props)]);
    const detailsPanel = () => el('div', { className: 'details' }, [
      input('Date', { type: 'date', value: draft.date, onchange: (e) => e.target.value && set({ date: e.target.value }) }),
      input('Notes', { value: draft.notes, placeholder: 'Wait time, training, vendor #', oninput: (e) => { draft.notes = e.target.value; onChange(draft); } }),
      el('p', { className: 'muted', textContent: draft.taps.length ? 'Each tap at this location, in Central time (payroll). Fix a time or remove a mistake.' : 'No activities tapped here yet.' }),
      ...draft.taps.map((t, i) => el('div', { className: 'end' in t ? 'tap-row timed' : 'tap-row' }, [
        el('b', { textContent: t.code }),
        el('input', { type: 'time', value: t.time || '', 'aria-label': 'Start, Central time', onchange: (e) => setTap(i, { time: e.target.value }) }),
        'end' in t ? el('input', { type: 'time', value: t.end || '', 'aria-label': 'End, Central time', onchange: (e) => setTap(i, { end: e.target.value }) }) : null,
        el('button', { type: 'button', className: 'danger', textContent: 'Remove', onclick: () => removeTap(i) }),
      ])),
      el('div', { className: 'pair' }, [
        input('Paid time start', { type: 'time', value: draft.timeStart, onchange: (e) => set({ timeStart: e.target.value }) }),
        input('Paid time end', { type: 'time', value: draft.timeEnd, onchange: (e) => set({ timeEnd: e.target.value }) }),
      ]),
    ]);

    const count = getTodayCount();
    const pill = (text, onclick) => el('button', { type: 'button', className: 'pill-btn', textContent: text, onclick });
    const flipTo = (on) => () => {
      payMode = on;
      flip = true;
      draw();
      flip = false;
    };
    let buttons;
    if (payMode) buttons = [pill('Log', flipTo(false))];
    else if (showDetails) buttons = [pill('Back', () => { showDetails = false; draw(); })];
    else {
      buttons = [
        draft.taps.length ? pill('Undo', undo) : null,
        editing ? null : pill('Pay', flipTo(true)),
        !editing && canInstall() ? el('button', { type: 'button', className: 'pill-btn install-btn', 'aria-label': 'Install app', title: 'Install app', onclick: onInstall }, icon('install')) : null,
        pill('Edit', () => { showDetails = true; draw(); }),
        editing ? null : el('button', { type: 'button', className: 'pill-btn help-btn', 'aria-label': 'How to use the app', title: 'How to use the app', textContent: '?', onclick: onHelp }),
      ];
    }
    const head = el('div', { className: 'stop-head appbar' }, [
      el('div', { className: 'when' }, [
        payMode || note || editing
          ? el('small', { textContent: payMode ? `${formatLongDay(draft.date)}, est. pay` : note || 'Editing' })
          : el('small', { textContent: `${count} today` }),
        el('b', { textContent: payMode ? formatMoney(getTodayPay().total) : editing ? formatDayLabel(draft.date) : formatLongDay(draft.date) }),
      ]),
      ...buttons,
    ]);

    let body;
    if (payMode) {
      body = renderPayPanel({ rates: getRates(), pay: getTodayPay(), flip });
    } else if (showDetails) body = [detailsPanel()];
    else body = [
          renderCodePicker({ taps: draft.taps, onTap: tapCode, flip, rates: getRates(), dayTaps: getDayTaps(draft.date), animate }),
          el('div', { className: 'fields' }, [
            field('location', 'Location #', pending ?? draft.location, pending !== null ? 'New location' : null),
            field('load', 'Load #', draft.load),
            field('tripMiles', 'Load miles', draft.tripMiles, 'To go'),
            field('odometer', 'Odometer', draft.odometerInput, odoSub),
          ]),
          keypad,
        ];

    const bar = editing
      ? el('div', { className: 'savebar two' }, [
          el('button', { type: 'button', className: 'danger', textContent: 'Delete row', onclick: () => confirm('Delete this row?') && onDelete(draft.id) }),
          el('button', { type: 'button', className: 'primary', textContent: 'Done', onclick: onDone }),
        ])
      : null;

    root.className = ['stop', showDetails && 'scroll', editing && 'with-bar', intro && 'intro'].filter(Boolean).join(' ');
    const clocks = payMode || showDetails ? null : el('div', { className: 'clock-strip clock', textContent: formatClock() });
    root.replaceChildren(head, ...(clocks ? [clocks] : []), ...body, ...(bar ? [bar] : []));
    // Animations play once: the card intro on first open, a tap or undo only on the card touched.
    intro = false;
    animate = null;
  };

  draw();
  return root;
}
