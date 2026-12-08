import { el } from '../lib/el.js';
import { formatMoney } from '../lib/formatMoney.js';
import { formatDayLabel } from '../lib/formatDayLabel.js';
import { formatDuration } from '../lib/formatDuration.js';
import { getTaps } from '../entries/getTaps.js';
import { countByCode } from '../entries/countByCode.js';
import { mileTotals } from '../entries/mileTotals.js';
import { timedTotals } from '../entries/timedTotals.js';

// Off day: the activity section turns into a little screen that plays this week as a slideshow,
// one fact at a time over the faded cards. Slides change by themselves; tap for the next one.
export function renderWeekGlance(entries, pay) {
  const lines = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  const worked = lines.filter((e) => getTaps(e).length);
  const miles = mileTotals(lines);
  const counts = countByCode(lines).filter((c) => c.logged).sort((a, b) => b.logged - a.logged);
  const split = (v) => String(v || '').split(',').map((s) => s.trim()).filter(Boolean);
  const unique = (list) => [...new Set(list)];
  const trucks = unique(lines.map((e) => String(e.truck || '').trim()).filter(Boolean));
  const trailers = unique(lines.flatMap((e) => split(e.trailer)));
  const loads = unique(lines.flatMap((e) => split(e.load)));
  const longest = lines.filter((e) => e.miles > 0 && !e.odoCheck).sort((a, b) => b.miles - a.miles)[0];
  const byDay = {};
  for (const e of worked) byDay[e.date] = (byDay[e.date] || 0) + getTaps(e).length;
  const busiest = Object.entries(byDay).sort((a, b) => b[1] - a[1])[0];
  const timers = timedTotals(lines).filter((t) => t.minutes > 0);
  const missing = worked.map((e) => ({
    e,
    what: [!e.odometer && 'odometer', e.odoCheck && 'odometer check', !e.load && 'load #', !e.tripMiles && 'load miles'].filter(Boolean),
  })).filter((m) => m.what.length);

  const slide = (kicker, children) => el('div', { className: 'slide' }, [el('small', { className: 'slide-kicker', textContent: kicker }), ...children]);
  const big = (value, label) => el('div', { className: 'slide-big' }, [el('b', { textContent: value }), el('span', { textContent: label })]);
  const pair = (items) => el('div', { className: 'slide-pair' }, items);
  const line = (label, value) => el('p', { className: 'slide-line' }, [el('span', { textContent: label }), el('b', { textContent: value })]);
  const day = (date) => formatDayLabel(date).replace(/\/\d+$/, '');

  const slides = [];
  if (!worked.length) {
    slides.push(slide('This week', [big('Day off', 'nothing logged this week yet')]));
  } else {
    slides.push(slide('This week', [pair([big(String(worked.reduce((n, e) => n + getTaps(e).length, 0)), 'activities'), big(String(Object.keys(byDay).length), 'days worked')]), line('Est. pay', formatMoney(pay))]));
    slides.push(slide('Miles', [pair([big(miles.driven.toLocaleString('en-US'), 'truck miles'), big(miles.load.toLocaleString('en-US'), 'load miles')])]));
    const top = counts[0].logged;
    slides.push(slide('What you did most', [
      big(`${counts[0].code} x${counts[0].logged}`, counts[0].label),
      ...counts.slice(1, 4).map((c) => el('div', { className: `slide-bar c-${c.code}` }, [
        el('span', { textContent: c.code }),
        el('span', { className: 'slide-track' }, [el('i', { style: `width:${Math.round((c.logged / top) * 100)}%` })]),
        el('b', { textContent: String(c.logged) }),
      ])),
    ]));
    if (longest) slides.push(slide('Longest drive', [big(`${longest.miles} mi`, `${day(longest.date)}${longest.location ? `, ${longest.location}` : ''}`)]));
    if (busiest) slides.push(slide('Busiest day', [big(day(busiest[0]), `${busiest[1]} activities`), ...timers.map((t) => line(t.label, formatDuration(Math.round(t.minutes))))]));
    slides.push(slide('Trucks and trailers', [
      pair([big(String(trailers.length), trailers.length === 1 ? 'trailer picked up' : 'trailers picked up'), big(String(loads.length), loads.length === 1 ? 'load' : 'loads')]),
      line(trucks.length > 1 ? 'Trucks' : 'Truck', trucks.join(', ') || 'none entered'),
    ]));
    slides.push(missing.length
      ? slide('Missing info', [big(String(missing.length), missing.length === 1 ? 'line to fill in' : 'lines to fill in'),
          ...missing.slice(0, 2).map((m) => line(`${day(m.e.date)}${m.e.location ? ` ${m.e.location}` : ''}`, m.what.join(', ')))])
      : slide('Missing info', [big('All set', 'every line has odometer, load #, and load miles')]));
  }

  const dots = el('div', { className: 'slide-dots' }, slides.map(() => el('i')));
  const screen = el('button', { type: 'button', className: 'slides', 'aria-label': 'This week at a glance. Tap for the next.' }, [...slides, dots]);
  let at = 0;
  const show = (i) => {
    at = (i + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle('on', j === at));
    [...dots.children].forEach((d, j) => d.classList.toggle('on', j === at));
  };
  show(0);
  const timer = setInterval(() => {
    if (!screen.isConnected) { clearInterval(timer); return; }
    show(at + 1);
  }, 4500);
  screen.onclick = () => show(at + 1);
  return screen;
}
