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
import { renderFieldRow } from './renderFieldRow.js';
import { renderPayWatermark } from './renderPayWatermark.js';
import { renderHeadActions } from './renderHeadActions.js';
import { renderWeekGlance } from './renderWeekGlance.js';
import { loadOffDay } from '../storage/loadOffDay.js';
import { saveOffDay } from '../storage/saveOffDay.js';
import { openMileRateModal } from './openMileRateModal.js';
import { getWeekendLines } from '../data/getWeekendLines.js';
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

// The boxes, in Go next order. Truck # and Trailer(s) sit past the first four; the row slides sideways.
const FIELD_KEYS = { location: 'location', load: 'load', tripMiles: 'tripMiles', odometer: 'odometerInput', truck: 'truck', trailer: 'trailer' };
const ORDER = Object.keys(FIELD_KEYS);
const REMIND = ['location', 'load', 'tripMiles', 'odometer']; // truck and trailer change rarely: no reminder

// Today's activities. Every change is saved immediately through onChange.
// Stops, like lines on the paper sheet. Location and Load # stay until changed or cleared:
// they carry to the next stop (marked carried) and are not saved until something new happens there.
// A new stop (row) starts when:
//   1. the date changes, or
//   2. AR or AD is tapped and this stop already has an arrival (you moved), or
//   3. a different location is typed over one you already entered on this stop.
// Typing a location on a stop whose location is empty or carried just fills it in, so activities
// tapped first get the location typed after. Undo on the arrival that started a stop goes back
// to the previous stop. No save or next-line step, no questions.
// simple: the driver tracks activities only, so no boxes, no number pad, and no reminders.
export function renderStopScreen({ door: doorAtStart = null, onOffChange = () => {}, draft, editing, simple = false, canInstall, onInstall, onHelp, onReopen, getDayTaps, getLast, getTodayCount, getTodayPay, getWeekPay, getWeekMiles, getWeekEntries = () => [], onMileRate, weekend = () => false, getStreak = () => 0, onWeekendTap = () => {}, getRates, locations, onChange, onNewLocation, onDone, onDelete }) {
  const root = el('div', { className: 'stop' });
  let active = 'location';
  let fresh = true; // first key into a box replaces its value
  let showDetails = false;
  let payMode = false; // cards flipped to their pay side
  let flip = false; // play the flip animation on this draw
  let intro = true; // cards slide in on the first draw only
  let animate = null; // { code, kind: 'tap' | 'undo' } for the card just touched
  let nudge = null; // { key, strong } reminder on an empty box after an activity tap
  let nudgeHeld = false; // keep the reminder through the banner's redraw
  let note = '';
  let timer;
  let door = doorAtStart; // 'open' right after Off, 'close' right after Back to work: plays once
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

  const ARRIVALS = ['AR', 'AD'];

  // Start a new stop. Location and Load # carry over (marked carried) unless changes set them.
  const newRow = (changes, why, startedBy) => {
    const prev = draft;
    draft = onNewLocation();
    Object.assign(draft, {
      location: prev.location || '',
      load: prev.load || '',
      truck: prev.truck || '',
      trailer: prev.trailer || '',
      carried: { location: Boolean(prev.location), load: Boolean(prev.load), truck: Boolean(prev.truck), trailer: Boolean(prev.trailer) },
      prevId: prev.id,
      startedBy,
    });
    if ('location' in changes) draft.carried.location = false;
    flashNote(why);
    set(changes);
  };

  // Rule 1: first entry on a new day starts a new row dated today (same location carries over).
  const ensureToday = () => {
    if (editing || draft.date === todayString()) return;
    if (isDraftEmpty(draft)) draft.date = todayString();
    else newRow({}, 'New day, new row on the sheet', 'day');
  };

  // Rule 2: apply a typed location. Different from the current one and activities exist: new row.
  const commitLocation = () => {
    if (pending === null) return;
    const value = pending.trim();
    pending = null;
    if (!value || value === draft.location) return;
    newRow({ location: value }, 'New location, new stop', 'location');
  };

  // What the Go next key reminds about: the box you are on if it is empty, else the first empty box.
  // Updates on every keystroke; null once every box has something in it.
  const goNextReminder = () => {
    const labels = { location: 'location', load: 'load #', tripMiles: 'miles', odometer: 'odometer' };
    const value = (key) => (key === 'location' ? pending ?? draft.location : draft[FIELD_KEYS[key]]);
    const missing = REMIND.filter((key) => !value(key));
    if (!missing.length) return null;
    if (missing.includes(active)) return { title: `Add ${labels[active]}`, sub: 'then Go next' };
    return { title: `Need ${labels[missing[0]]}`, sub: 'tap Go next' };
  };

  // Called before the first keystroke into a box.
  const startEntry = (key) => {
    if (!fresh) return;
    fresh = false;
    ensureToday();
    const own = draft.location && !(draft.carried && draft.carried.location);
    if (key === 'location' && !editing && draft.taps.length && own) {
      pending = '';
      return;
    }
    draft[FIELD_KEYS[key]] = '';
    if (draft.carried) draft.carried = { ...draft.carried, [key]: false };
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
    if (!editing && ARRIVALS.includes(c.code) && draft.taps.some((t) => ARRIVALS.includes(t.code))) {
      newRow({}, draft.location ? `New stop, still ${draft.location}?` : 'New stop', 'arrival');
    }
    // Reminder when boxes are empty: no location gets a shake, focus, and a pulsing Go next;
    // otherwise a soft glow on the first empty box (load, load miles, odometer).
    if (simple) {
      nudge = null;
    } else if (!editing && !(pending ?? draft.location)) {
      nudge = { key: 'location', strong: true };
      pending = null;
      active = 'location';
      fresh = true;
    } else if (!editing) {
      const empty = ORDER.find((k) => !draft[FIELD_KEYS[k]]);
      nudge = empty ? { key: empty, strong: false } : null;
    }
    buzz();
    if (weekend()) onWeekendTap();
    // Keep the reminder through the save's redraw so the banner can mention it; clear it after.
    nudgeHeld = true;
    try {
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
    } finally {
      nudgeHeld = false;
      nudge = null;
    }
  };

  // The alert banner: what was logged, plus today's total for that activity.
  const announce = (c, title, detail) => {
    const rate = getRates()[c.code];
    const earned = getDayTaps(draft.date)
      .filter((t) => t.code === c.code)
      .reduce((sum, t) => sum + tapPay(c.timed && !t.end ? { ...t, end: nowTime(), endAt: Date.now() } : t, rate, c.timed), 0);
    const money = earned > 0 ? `, ${formatMoney(Math.round(earned * 100) / 100)} today` : '';
    const hint = nudge && nudge.strong ? '. Add the location' : '';
    if (weekend()) {
      // Weekend attitude: a fun line on top, the usual details underneath.
      const lines = getWeekendLines();
      const line = lines[Math.floor(Math.random() * lines.length)];
      showToast({ code: c.code, group: c.group, iconName: c.icon, title: line, detail: `${title}${money}${hint}` });
      return;
    }
    showToast({ code: c.code, group: c.group, iconName: c.icon, title, detail: `${detail}${money}${hint}` });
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
    if (!draft.taps.length && draft.startedBy === 'arrival' && draft.prevId) {
      const back = onReopen(draft.prevId);
      if (back) {
        draft = back;
        flashNote('Back to the previous stop');
        draw();
      }
    }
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
        if (draft.carried) draft.carried = { ...draft.carried, [active]: false };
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
    if ((active === 'load' || active === 'trailer') && draft[active] && !draft[active].endsWith(', ')) {
      return [{ label: 'Add another #', onclick: () => { fresh = false; set({ [active]: `${draft[active]}, ` }); } }, clear];
    }
    return [clear];
  };

  const draw = () => {
    const last = getLast(draft);
    const full = completeOdometer(draft.odometerInput, last);
    // Odometer box is the end reading; start is typed in Edit or carried from the last trip on this truck.
    let odoSub = last != null ? `Start ${last}` : 'Full reading';
    if (full != null && last != null) odoSub = full < last ? 'Check: below start' : `${full} (${full - last} mi)`;

    const field = (key, label, value, sub) =>
      el('button', { type: 'button', className: ['field', active === key && 'active', nudge && nudge.key === key && (nudge.strong ? 'nudge-strong' : 'nudge-soft'), key === 'tripMiles' && weekend() && 'we-sparkle'].filter(Boolean).join(' '), onclick: () => focus(key) },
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
      doneNudge: Boolean(nudge && nudge.strong),
      doneAlt: goNextReminder(),
      doneHint: { location: 'Load #', load: 'Load miles', tripMiles: 'Odometer', odometer: 'Truck #', truck: 'Trailer', trailer: 'Location #' }[active],
    });

    const input = (label, props) => el('label', {}, [label, el('input', props)]);
    const detailsPanel = () => el('div', { className: 'details' }, [
      input('Date', { type: 'date', value: draft.date, onchange: (e) => e.target.value && set({ date: e.target.value }) }),
      el('div', { className: 'pair' }, [
        input('Truck #', { value: draft.truck || '', inputmode: 'numeric', oninput: (e) => { draft.truck = e.target.value.trim(); draft.carried = { ...(draft.carried || {}), truck: false }; onChange(draft); } }),
        input('Trailer(s)', { value: draft.trailer || '', placeholder: '5678, 9012', oninput: (e) => { draft.trailer = e.target.value.trim(); draft.carried = { ...(draft.carried || {}), trailer: false }; onChange(draft); } }),
      ]),
      input('Odometer start', { value: draft.odoStart || '', inputmode: 'numeric', placeholder: getLast({ ...draft, odoStart: '' }) != null ? `${getLast({ ...draft, odoStart: '' })} (end of last trip)` : 'Full reading', oninput: (e) => { draft.odoStart = e.target.value.replace(/\D/g, ''); onChange(draft); } }),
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
    // Your $ per mile, first in the top-right group; tap to change it in a pop-up.
    const editRate = () => openMileRateModal(getTodayPay().perMile, (v) => { onMileRate(v); draw(); });
    // It takes turns: your rate, this week's truck (odometer) miles at that rate, this week's load miles at that rate.
    const perMile = getTodayPay().perMile;
    const wk = getWeekMiles();
    const dollars = (miles) => `$${Math.round(miles * perMile).toLocaleString('en-US')}`;
    const ratePill = el('button', {
      type: 'button',
      className: 'pill-btn rate-pill',
      'aria-label': `Pay per mile $${perMile}. This week: truck miles ${dollars(wk.driven)}, load miles ${dollars(wk.load)}. Tap to change the rate.`,
      onclick: editRate,
    }, [
      el('span', { className: 'rate-face', textContent: `$${perMile}/mi` }),
      el('span', { className: 'rate-face', textContent: `Truck ${dollars(wk.driven)}` }),
      el('span', { className: 'rate-face', textContent: `Loads ${dollars(wk.load)}` }),
    ]);
    // Off day: the week at a glance replaces the cards until Back to work, or the next day.
    const off = !editing && loadOffDay() === todayString();
    const setOff = (on) => () => { saveOffDay(on ? todayString() : ''); onOffChange(on ? 'open' : 'close'); };
    let buttons;
    if (payMode) buttons = [pill('Log', flipTo(false))];
    else if (showDetails) buttons = [pill('Back', () => { showDetails = false; draw(); })];
    else {
      buttons = [
        draft.taps.length ? pill('Undo', undo) : null,
        editing ? null : pill('Pay', flipTo(true)),
        !editing && canInstall() ? el('button', { type: 'button', className: 'pill-btn install-btn', 'aria-label': 'Install app', title: 'Install app', onclick: onInstall }, icon('install')) : null,
        pill('Edit', () => { showDetails = true; draw(); }),
        editing ? null : off ? pill('Back to work', setOff(false)) : pill('Off', setOff(true)),
        editing ? null : el('button', { type: 'button', className: 'pill-btn help-btn', 'aria-label': 'How to use the app', title: 'How to use the app', textContent: '?', onclick: onHelp }),
      ];
    }
    const head = el('div', { className: 'stop-head appbar' }, [
      el('div', { className: 'when' }, [
        payMode || note || editing
          ? el('small', { textContent: payMode ? `${formatLongDay(draft.date)}, est. pay` : note || 'Editing' })
          : weekend()
            ? el('small', { className: 'we-badge', textContent: `Weekend${getStreak() ? ` ${getStreak()}` : ''}, ${count} today` })
            : el('small', { textContent: `${count} today` }),
        el('b', { textContent: payMode ? formatMoney(getTodayPay().total) : editing ? formatDayLabel(draft.date) : formatLongDay(draft.date) }),
      ]),
      renderHeadActions([showDetails || editing ? null : ratePill, ...buttons]),
    ]);

    // Off day: the activity section becomes a little screen playing the week, cards faded behind it.
    const codesSection = () => {
      const picker = renderCodePicker({ taps: draft.taps, onTap: tapCode, flip, rates: getRates(), dayTaps: getDayTaps(draft.date), animate });
      if (!off) {
        if (door === 'close') picker.classList.add('door-back');
        return picker;
      }
      return el('div', { className: door === 'open' ? 'off-screen door' : 'off-screen' }, [
        el('div', { className: 'off-bg', inert: true, 'aria-hidden': 'true' }, picker),
        renderWeekGlance(getWeekEntries(), getWeekPay()),
      ]);
    };
    let body;
    if (payMode) {
      body = renderPayPanel({ rates: getRates(), pay: getTodayPay(), flip, onEditRate: editRate });
    } else if (showDetails) body = [detailsPanel()];
    else if (simple) body = [codesSection()];
    else body = [
          codesSection(),
          renderFieldRow([
            field('location', 'Location #', pending ?? draft.location, pending !== null ? 'New location' : null),
            field('load', 'Load #', draft.load),
            field('tripMiles', 'Load miles', draft.tripMiles, weekend() ? '+$0.07/mi' : 'To go'),
            field('odometer', 'Odometer end', draft.odometerInput, odoSub),
            field('truck', 'Truck #', draft.truck, draft.truck && draft.carried && draft.carried.truck ? 'Same truck' : null),
            field('trailer', 'Trailer(s)', draft.trailer),
          ], active),
          keypad,
        ];

    const bar = editing
      ? el('div', { className: 'savebar two' }, [
          el('button', { type: 'button', className: 'danger', textContent: 'Delete row', onclick: () => confirm('Delete this row?') && onDelete(draft.id) }),
          el('button', { type: 'button', className: 'primary', textContent: 'Done', onclick: onDone }),
        ])
      : null;

    root.className = ['stop', showDetails && 'scroll', editing && 'with-bar', intro && 'intro', simple && !payMode && !showDetails && 'simple'].filter(Boolean).join(' ');
    const clocks = payMode || showDetails ? null : el('div', { className: 'clock-strip clock', textContent: formatClock() });
    // This week's estimate sits behind the cards as a watermark (main Log screen only).
    const mark = payMode || showDetails || editing || off ? null : renderPayWatermark(getWeekPay());
    root.replaceChildren(...(mark ? [mark] : []), head, ...(clocks ? [clocks] : []), ...body, ...(bar ? [bar] : []));
    // Animations play once: the card intro on first open, a tap or undo only on the card touched.
    intro = false;
    if (!nudgeHeld) nudge = null;
    animate = null;
    door = null;
  };

  draw();
  return root;
}
