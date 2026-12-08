import { el } from './lib/el.js';
import { nowTime } from './lib/nowTime.js';
import { formatClock } from './lib/formatClock.js';
import { todayString } from './lib/todayString.js';
import { weekStart } from './lib/weekStart.js';
import { readRoute } from './lib/readRoute.js';
import { writeRoute } from './lib/writeRoute.js';
import { printTitle } from './lib/printTitle.js';
import { loadEntries } from './storage/loadEntries.js';
import { saveEntries } from './storage/saveEntries.js';
import { loadDraft } from './storage/loadDraft.js';
import { saveDraft } from './storage/saveDraft.js';
import { requestPersist } from './storage/requestPersist.js';
import { upsertEntry } from './entries/upsertEntry.js';
import { isDraftEmpty } from './entries/isDraftEmpty.js';
import { draftToEntry } from './entries/draftToEntry.js';
import { deleteEntry } from './entries/deleteEntry.js';
import { mergeEntries } from './entries/mergeEntries.js';
import { entriesInWeek } from './entries/entriesInWeek.js';
import { mileTotals } from './entries/mileTotals.js';
import { recentLocations } from './entries/recentLocations.js';
import { odometerStart } from './entries/odometerStart.js';
import { recomputeMiles } from './entries/recomputeMiles.js';
import { newDraft } from './entries/newDraft.js';
import { toDraft } from './entries/toDraft.js';
import { migrateToCentral } from './entries/migrateToCentral.js';
import { getTaps } from './entries/getTaps.js';
import { renderTabs } from './ui/renderTabs.js';
import { renderStopScreen } from './ui/renderStopScreen.js';
import { renderWeekView } from './ui/renderWeekView.js';
import { renderMoreView } from './ui/renderMoreView.js';
import { renderThemesView } from './ui/renderThemesView.js';
import { getThemes } from './data/getThemes.js';
import { applyTheme } from './lib/applyTheme.js';
import { resolveTheme } from './lib/resolveTheme.js';
import { loadNight } from './storage/loadNight.js';
import { saveNight } from './storage/saveNight.js';
import { loadTheme } from './storage/loadTheme.js';
import { saveTheme } from './storage/saveTheme.js';
import { clearAll } from './storage/clearAll.js';
import { registerServiceWorker } from './lib/registerServiceWorker.js';
import { isInstalled } from './lib/isInstalled.js';
import { renderInstallHelp } from './ui/renderInstallHelp.js';
import { startTour } from './ui/startTour.js';
import { renderVersionBadge } from './ui/renderVersionBadge.js';
import { weekTruck } from './entries/weekTruck.js';
import { loadOffDay } from './storage/loadOffDay.js';
import { saveOffDay } from './storage/saveOffDay.js';
import { renderSignature } from './ui/renderSignature.js';
import { loadTourSeen } from './storage/loadTourSeen.js';
import { saveTourSeen } from './storage/saveTourSeen.js';
import { loadSimpleMode } from './storage/loadSimpleMode.js';
import { saveSimpleMode } from './storage/saveSimpleMode.js';
import { loadRates } from './storage/loadRates.js';
import { estimateEarnings } from './entries/estimateEarnings.js';
import { loadMileRate } from './storage/loadMileRate.js';
import { saveMileRate } from './storage/saveMileRate.js';
import { renderWeekPayBar } from './ui/renderWeekPayBar.js';
import { isWeekendNow } from './lib/isWeekendNow.js';
import { parseDate } from './lib/parseDate.js';
import { addDays } from './lib/addDays.js';
import { loadFlag } from './storage/loadFlag.js';
import { saveFlag } from './storage/saveFlag.js';
import { weekendStreak } from './entries/weekendStreak.js';
import { burstConfetti } from './ui/burstConfetti.js';
import { driveTruck } from './ui/driveTruck.js';
import { isChristmasNow } from './lib/isChristmasNow.js';
import { renderChristmas } from './ui/renderChristmas.js';
import { openWeekendWrap } from './ui/openWeekendWrap.js';

function init() {
  requestPersist();
  // iPhone Safari only shows a pressed state on touch when a touch listener exists.
  document.addEventListener('touchstart', () => {}, { passive: true });
  const themes = getThemes();
  let themeId = loadTheme();
  let night = loadNight();
  const showTheme = () => applyTheme(resolveTheme(themes, themeId, night));
  showTheme();
  // Auto night mode follows the phone switching between light and dark.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (night === 'auto') showTheme(); });
  let entries = loadEntries().map(migrateToCentral);
  let draft = loadDraft();
  if (draft) draft = toDraft(migrateToCentral(draft));
  // The current line is always already in entries; a line from an earlier day is finished.
  if (draft && !isDraftEmpty(draft)) entries = upsertEntry(entries, draftToEntry(draft, odometerStart(entries, draft)));
  // A fresh line keeps the truck # through the week; only a new week or a typed number changes it.
  const freshDraft = (prev, list) => {
    const today = todayString();
    const d = newDraft(today);
    const kept = prev && prev.truck && weekStart(prev.date) === weekStart(today) ? prev.truck : weekTruck(list, today);
    if (kept) Object.assign(d, { truck: kept, carried: { truck: true } });
    return d;
  };
  if (!draft || draft.date !== todayString()) draft = freshDraft(draft, entries);
  saveEntries(entries);
  const route = readRoute();
  const state = { mileRate: loadMileRate(), rates: loadRates(), entries, view: route.view, week: route.week ? weekStart(route.week) : weekStart(todayString()), editing: null, draft };
  const main = document.getElementById('app');
  const nav = el('nav', { className: 'tabs' });
  const payBar = el('div', { className: 'week-pay-slot no-print' });
  document.body.append(payBar, nav, renderVersionBadge());
  setInterval(() => document.querySelectorAll('.clock').forEach((n) => { n.textContent = formatClock(); }), 1000);

  const save = (entries) => {
    state.entries = entries;
    saveEntries(entries);
  };
  const go = (view, changes = {}) => {
    Object.assign(state, { view, editing: null }, changes);
    render();
    window.scrollTo(0, 0);
  };
  const backToWeek = (date) => go('week', { week: weekStart(date) });

  // Write a line straight into saved entries on every keystroke or tap.
  const writeLine = (d) => {
    const entry = draftToEntry(d, odometerStart(state.entries, d));
    save(isDraftEmpty(d) ? deleteEntry(state.entries, d.id) : upsertEntry(state.entries, entry));
    if (d.id === state.draft.id) {
      state.draft = d;
      saveDraft(d);
    }
    showWeekPay();
  };

  // This week's estimated pay, in its own footer bar above the tabs (kept fresh after every change).
  const showWeekPay = () => {
    const pay = estimateEarnings(entriesInWeek(state.entries, weekStart(todayString())), state.rates, state.mileRate);
    payBar.replaceChildren(renderWeekPayBar(pay, () => go('week', { week: weekStart(todayString()) }), isWeekendNow()));
  };

  // Weekend mode: Saturday and Sunday on the payroll clock. Styles key off html[data-weekend="on"];
  // checked every minute so it switches on at midnight Saturday and off at midnight Monday.
  const applyWeekend = () => {
    const on = isWeekendNow();
    if ((document.documentElement.dataset.weekend === 'on') !== on) {
      document.documentElement.dataset.weekend = on ? 'on' : 'off';
      if (state.view) render();
    }
  };
  // First activity tapped on each weekend day sets off a quick confetti burst, once per day.
  const weekendTap = () => {
    const flag = `confetti_${todayString()}`;
    if (loadFlag(flag)) return;
    saveFlag(flag);
    burstConfetti();
  };
  // Sunday evening (6 PM Central or later), once per weekend: the wrap-up card.
  const maybeWrapUp = () => {
    const today = todayString();
    if (!isWeekendNow() || parseDate(today).getDay() !== 0 || nowTime() < '18:00') return;
    const flag = `wrap_${today}`;
    if (loadFlag(flag)) return;
    const weekendDays = state.entries.filter((e) => e.date === today || e.date === addDays(today, -1));
    if (!weekendDays.length) return;
    saveFlag(flag);
    const pay = estimateEarnings(weekendDays, state.rates, state.mileRate);
    openWeekendWrap({
      activities: weekendDays.reduce((n, e) => n + getTaps(e).length, 0),
      loadMiles: pay.loadMiles,
      driven: mileTotals(weekendDays).driven,
      extra: pay.weekend,
      pay: pay.total,
      streak: weekendStreak(state.entries, today),
    });
  };

  const renderLog = () => {
    const editing = state.editing;
    const current = editing || state.draft;
    const door = state.door;
    state.door = null;
    return renderStopScreen({
      door,
      onOffChange: (d) => { state.door = d; render(); },
      draft: current,
      editing: Boolean(editing),
      getLast: (row) => odometerStart(state.entries, row),
      // Install: Android/Chrome gets the real prompt; iPhone gets the two-step help card.
      simple: loadSimpleMode(),
      onHelp: () => tour(),
      onReopen: (id) => {
        const row = state.entries.find((e) => e.id === id);
        if (!row) return null;
        state.draft = toDraft(row);
        saveDraft(state.draft);
        return state.draft;
      },
      canInstall: () => !isInstalled(),
      onInstall: async () => {
        if (installPrompt) {
          installPrompt.prompt();
          await installPrompt.userChoice;
          installPrompt = null;
          return;
        }
        document.body.append(renderInstallHelp());
      },
      getRates: () => state.rates,
      getDayTaps: (date) => state.entries.filter((e) => e.date === date).flatMap((e) => getTaps(e)),
      getTodayPay: () => {
        const today = state.entries.filter((e) => e.date === current.date);
        return estimateEarnings(today, state.rates, state.mileRate);
      },
      getWeekPay: () => estimateEarnings(entriesInWeek(state.entries, weekStart(todayString())), state.rates, state.mileRate).total,
      // This week's miles: driven (odometer, truck) and load miles entered.
      getWeekMiles: () => mileTotals(entriesInWeek(state.entries, weekStart(todayString()))),
      getWeekEntries: () => entriesInWeek(state.entries, weekStart(todayString())),
      weekend: () => isWeekendNow(),
      getStreak: () => weekendStreak(state.entries, todayString()),
      onWeekendTap: weekendTap,
      onMileRate: (value) => {
        state.mileRate = value;
        saveMileRate(value);
        showWeekPay();
      },
      getTodayCount: () => state.entries.filter((e) => e.date === current.date).reduce((n, e) => n + getTaps(e).length, 0),
      locations: recentLocations(state.entries),
      onChange: writeLine,
      onNewLocation: () => {
        state.draft = newDraft(todayString());
        saveDraft(state.draft);
        return state.draft;
      },
      onDone: () => backToWeek(editing.date),
      onDelete: (id) => {
        save(deleteEntry(state.entries, id));
        if (id === state.draft.id) {
          state.draft = freshDraft(state.draft, state.entries);
          saveDraft(state.draft);
        }
        backToWeek(editing.date);
      },
    });
  };

  // Change one sheet line (from the Week tab) and save it like any other edit.
  const editRow = (id, apply) => {
    const row = state.entries.find((e) => e.id === id);
    if (!row) return;
    const base = id === state.draft.id ? state.draft : toDraft(row);
    const d = { ...base, taps: base.taps.map((t) => ({ ...t })) };
    apply(d);
    writeLine(d);
    save(recomputeMiles(state.entries));
    setTimeout(() => {
      const key = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.edit : null;
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      const again = key && document.querySelector(`[data-edit="${CSS.escape(key)}"]`);
      if (again) again.focus({ preventScroll: true });
    }, 0);
  };

  const renderWeek = () => renderWeekView({
    rates: state.rates,
    mileRate: state.mileRate,
    streak: weekendStreak(state.entries, todayString()),
    week: entriesInWeek(state.entries, state.week),
    start: state.week,
    onWeek: (start) => go('week', { week: start }),
    // Edit straight on the sheet. Each change goes through the same save as the Log screen,
    // so miles driven recalculate and an emptied line is removed.
    onEditRow: (id, values) => editRow(id, (d) => {
      Object.assign(d, values);
      d.carried = { ...(d.carried || {}), ...Object.fromEntries(Object.keys(values).map((k) => [k, false])) };
    }),
    onEditTap: (id, index, values) => editRow(id, (d) => {
      d.taps = d.taps.map((t, i) => (i === index ? {
        ...t, ...values, zone: 'CT', ...('time' in values ? { at: undefined } : {}), ...('end' in values ? { endAt: undefined } : {}),
      } : t));
    }),
    onRemoveTap: (id, index) => editRow(id, (d) => { d.taps = d.taps.filter((_, i) => i !== index); }),
    // What the start would be without a typed one: the previous end on the same truck.
    getStart: (row) => odometerStart(state.entries, { ...row, odoStart: '' }),
    // The page title becomes the PDF file name, so name it after the week while printing.
    onPrint: () => {
      const before = document.title;
      document.title = printTitle(state.week);
      window.addEventListener('afterprint', () => { document.title = before; }, { once: true });
      window.print();
    },
  });

  const renderMore = () => renderMoreView({
    simple: loadSimpleMode(),
    onSimple: (on) => {
      saveSimpleMode(on);
      render();
    },
    entries: state.entries,
    onImport: (incoming) => {
      const before = state.entries.length;
      save(mergeEntries(state.entries, incoming));
      return state.entries.length - before;
    },
    onErase: () => {
      clearAll();
      location.replace(location.pathname + '#log');
      location.reload();
    },
  });

  let lastTab = null;
  // Chrome and Android fire this when the app can be installed; keep it for the Install button.
  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPrompt = e;
  });
  // The box starts unticked; the driver decides. When replayed with ?, it shows their earlier choice.
  const tour = () => startTour({ dontShowAgain: loadTourSeen(), onClose: (dontShow) => saveTourSeen(dontShow) });

  const render = () => {
    writeRoute(state.view, state.week);
    const shown = state.editing ? null : state.view;
    const offDay = loadOffDay() === todayString();
    // Off tab: switch the off day on or off and show it on the Log screen, doors and all.
    const toggleOff = () => {
      saveOffDay(offDay ? '' : todayString());
      go('log', { door: offDay ? 'close' : 'open' });
    };
    nav.replaceChildren(renderSignature(), ...renderTabs(shown, (view) => go(view), shown !== lastTab, offDay, toggleOff));
    showWeekPay();
    lastTab = shown;
    const renderThemes = () => renderThemesView({
      current: themeId,
      night,
      onNight: (mode) => {
        night = mode;
        saveNight(mode);
        showTheme();
        render();
      },
      onPick: (id) => {
        themeId = id;
        saveTheme(id);
        showTheme();
        render();
      },
    });
    const views = { log: renderLog, week: renderWeek, themes: renderThemes, more: renderMore };
    main.replaceChildren(views[state.view]());
  };

  render();
  registerServiceWorker();
  // Christmas mode: December 1 to 26 Central. Styles key off html[data-christmas="on"].
  let christmasLayer = null;
  const applyChristmas = () => {
    const on = isChristmasNow();
    document.documentElement.dataset.christmas = on ? 'on' : 'off';
    if (on && !christmasLayer) document.body.append((christmasLayer = renderChristmas()));
    if (!on && christmasLayer) { christmasLayer.remove(); christmasLayer = null; }
  };
  applyWeekend();
  applyChristmas();
  setInterval(() => { applyWeekend(); applyChristmas(); }, 60000);
  if (isWeekendNow()) setTimeout(driveTruck, 900);
  setTimeout(maybeWrapUp, 1500);
  // First-time walkthrough: opens on the Log tab until the driver ticks "Don't show this again".
  if (!loadTourSeen()) {
    if (state.view !== 'log') go('log');
    setTimeout(tour, 650);
  }
  window.addEventListener('appinstalled', () => render());
}

init();
