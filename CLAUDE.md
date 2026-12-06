# Activity: AI Instructions

## What this is

A personal tracker for a Walmart private fleet driver (pay category "Driver"). The driver logs each paid activity as it happens (stops, training, and so on), and the app totals the expected gross pay so it can be checked against the pay stub. Single page, runs in the browser, data stays on the device.

## Domain

The app replaces the driver's paper activity sheet. Each row on the sheet is one line in the app.

Sheet columns:

- Date (blank on a row means same date as the row above)
- Location # (store like `6054` or `S 3461`, DC like `DC 6499`, carrier pickup like `CP 7976`, vendor like `VNDR 26172705`)
- Activities: one or more codes per row
- Notes: load #, pick up #, route #, vendor #, or free text like `WAIT TIME`, `TRAINING start 1:45pm`
- Totals: odometer reading, miles in parentheses, paid time (start and end times)

Activity codes from the sheet legend:

| Code | Meaning |
|------|---------|
| AR | Arrive |
| AD | Arrive Drop |
| HK | Hook |
| LL | Live Load |
| LU | Live Unload |
| LO | Layover |
| SD | Stop Drop |
| ST | Stop (written as `S` on the sheet) |
| BD | Breakdown (not on the printed legend) |

Pay:

- Activities and miles map to pay codes on the stub. Pay codes seen so far: `REGULAR EARNING`, `STOP DROP`, `TRAINNEWDRIVER`. Rates and the full code mapping are not confirmed yet; see `todo.md`.
- `CO STK CONT` (company stock contribution) is on the stub but is not a driver activity. Do not treat it as one.
- Weekend miles (Saturday and Sunday) pay an extra $0.07 per mile, applied to load miles (`js/data/getPayRates.js`). Which miles it applies to is not confirmed.
- Pay rates are company rates from the pay stub, the same for every driver, built in at `js/data/getPayRates.js` (not editable in the app): AR, AD, LL, LU, ST, SD $12.75 each; HK $10; LO $42; load miles $0.6415; weekend load miles +$0.07; BD and WT are UNSCHED TIME $17/hr; TR is TRAINING $26.532/hr. Pay estimates (`estimateEarnings`) = activities at company rates + load miles at the driver's own $ per mile (`activity_mile_rate`, default $0.6415, changed through the $/mi pill at the top of the Log screen, `openMileRateModal`). This week's estimate is a watermark behind the cards (`renderPayWatermark`); the cards soften now and then to reveal it but stay on top and tappable. The top-right buttons sit in a group that slides sideways (`renderHeadActions`). Pay period is two Saturday to Friday weeks.
- `help.html` (How to use), `about.html`, and `privacy.html` are plain pages linked from the More tab. Keep `help.html` in step with how the app actually behaves; update it with every behavior change. Keep the privacy page true: nothing leaves the phone, no analytics.
- Taxes and deductions are out of scope for now. The app tracks gross earnings.
- Never commit real pay amounts or stub screenshots to the repo.

## Speed first

The driver uses this on an iPhone between stops, often while running late. Every change must keep logging fast:

- One tap per activity. Each tap stamps the current time and adds a new record; tapping again adds another. Undo removes the last tap; Details lists every tap to fix its time or remove it.
- No phone keyboard for Location, Load #, Load miles, or Odometer. The big on-screen keypad (`js/ui/renderKeypad.js`) is always visible, starts on Location, and Next moves to the next box. Never hide it behind a tap.
- Odometer: each line has a start and an end. The Log Odometer box is the end; the driver types only the last 3 or 4 digits and `completeOdometer` fills the rest from the start. Start = typed `odoStart`, else the previous line's end on the same truck (`odometerStart`, `previousOdometer`); a different truck carries nothing. Miles = end - start; end below start sets `odoCheck`, shows Check in red, and is left out of mile totals. `recomputeMiles` refreshes later lines after a sheet edit.
- Truck # and trailer(s) (`truck`, `trailer`) carry to the next stop like location and load; on the Log screen they sit past the first four boxes in a row that slides sideways (`renderFieldRow`, arrow at the right edge); Go next order: location, load, load miles, odometer, truck, trailer. No reminders for truck or trailer. Drivers can change trucks mid-week: a new truck # starts its odometer fresh.
- The in-progress stop is a draft in localStorage (`activity_draft`) so locking the phone loses nothing.
- Fixed bottom: a tab bar (Log, Week, Themes, More). Tap targets at least 44px.
- The sheet (screen and print) lists activities only, never pay amounts: the driver checks it against the company system. Pay estimates live outside the sheet (card tags, Pay side, Week summary tiles).
- Week tab: type straight into the sheet like a spreadsheet (location, load #, notes, load miles, odometer, each activity time in Central). Saves on leaving the box or Enter; the page redraws and puts focus back in the same box (`data-edit`). Printout shows plain text (`print-only`).
- The Week tab shows the sheet itself (`js/ui/renderSheet.js`), live, and that same element is what prints. It lists only days with stops: no blank filler rows. Keep screen and print in one component.
- Activity buttons get the most room on the Log screen; the keypad keeps big digits but is secondary. Do not shrink the codes to make room for keys.
- The Log screen must fit one phone screen with no scrolling, down to an iPhone SE in Safari (375x548). Codes and keypad flex to fill the height; messages show on the Save button, not as extra lines. Rare fields live behind the Details button.

Entry shape: `id, date, location, taps[{code, time}], codes[] (unique, derived), load, tripMiles, notes, odometer, miles, timeStart, timeEnd`. Timed codes (BD Breakdown, WT Wait time, TR Training) have `end` too: first tap starts, second tap stops, duration is totaled per week. Every tap is its own record, so a code can appear several times in a day (two or three stops). Read taps with `getTaps()`, which converts older rows that only have `codes[]` and `times{}`. `tripMiles` is the dispatched load mileage (miles to go); `miles` is driven, from the odometer. Old rows may lack `times`, `load`, and `tripMiles`; always read them with a fallback.

## Time zones

- Payroll runs on Central time (`js/data/getPayrollZone.js`, America/Chicago). Drivers are based in Georgia (Eastern) and also drive into Central states.
- All stamped times, days, and weeks are Central: `nowTime()`, `todayString()` read the payroll clock, never the phone's local clock. No location access is used.
- Every time is shown in both zones where there is room: Central first, Eastern in parentheses (`formatBothTimes`; Eastern is always Central + 1 hour). Cards show Central only (narrow).
- Taps store `time` (Central HH:MM), `at` (exact ms), `tz` (phone zone), `zone: 'CT'`; timers also `end`/`endAt`. Durations use the exact moments when present (`tapMinutes`). Older taps without `zone` were Eastern and are shifted once by `migrateToCentral`.

## Rules

- Static only: HTML, CSS, and vanilla JS (ES modules). No frameworks, no bundler, no build step.
- One function per file in `js/`; keep files short. File name matches the exported function name.
- Weekend mode: on Saturday and Sunday Central (`isWeekendNow`, preview with `?weekend=1`) `html[data-weekend="on"]` turns on the weekend styles at the end of `css/style.css`, the footer shows the weekend extra, the first tap each day throws confetti, and Sunday from 6 PM a wrap-up card shows once (`activity_flag_<name>` keys via `loadFlag`/`saveFlag`). Weekend extra = weekend load miles × $0.07, included in `estimateEarnings`. Keep help.html's Weekends section in step.
- Night mode (Themes tab, `activity_night`: auto/on/off, default auto follows the phone): `nightTheme` builds a dark version of any theme; `resolveTheme` picks it.
- Design: themes in `js/data/getThemes.js` (9 color-coded where every code has its own color and icon, plus 10 calm ones), picked in the Themes tab and saved under `activity_theme_v2`. The main theme is "Color top band" (`header-band`). All colors come from CSS variables set by `js/lib/applyTheme.js`; never hard-code colors in components. The printed sheet stays plain black on white.
- No "seen in app" or "missing" tracking. This is the driver's own record; they compare with Walmart themselves.
- What to track (More tab, `activity_simple`): Activities only hides the four boxes and the keypad, gives the cards the whole Log screen, and turns off reminders; Activities + details is the full screen. Default is details.
- Activities are by day. No save or next-line step: every tap or key saves to localStorage immediately.
- Stops (sheet rows): Location and Load # stay until changed or cleared and carry to the next stop (`carried`), not saved until something new happens there. A new stop starts on (1) a new date, (2) a second AR or AD on the same stop, or (3) typing a different location over one already entered on this stop. Typing a location on a stop whose location is empty or carried fills it in, so activities tapped first get it. Undo on the arrival that started a stop reopens the previous stop. Load miles and odometer never carry (no double counting).
- No em-dashes or en-dashes in UI text. No emojis.
- Data lives in localStorage under the `activity_entries` key. Only `js/storage/` touches localStorage.
- Weeks run Saturday to Friday (`js/lib/weekStart.js`), confirmed by the pay stub.
- Build DOM with `el()`; never put user text in innerHTML.
- Money is formatted with `js/lib/formatMoney.js`.

## First-time tour

- `js/ui/startTour.js` spotlights parts of the Log screen using the steps in `js/data/getTourSteps.js` (each step targets a CSS selector). It opens on every launch until the driver ticks "Don't show this again" (`activity_tour_seen`). The box is never pre-ticked; the driver decides. The ? button at the top replays it and shows their earlier choice. If you rename a class a step targets, update the step.

## Offline (PWA)

- Version: `js/data/getVersion.js` is shown as a watermark at the top of every screen. Every release, bump it and set the same number in `CACHE` in `sw.js` (`activity-<version>`), so the watermark on the phone shows the release is live.

- `sw.js` saves every app file on install so the app opens with no signal. When you add or rename a file, add it to `CORE` in `sw.js` and bump `CACHE`.
- `manifest.webmanifest` and `icons/` make it installable (Add to Home Screen).
- Updates: `sw.js` fetches with `cache: 'reload'` / `'no-cache'` so GitHub Pages' 10-minute browser cache never puts old files into a new version. `registerServiceWorker` checks for updates on open and when the app comes back to the screen, and reloads the page once when a new version takes over, so the new version shows on the first open.

## Run

    npm start

Serves on port 8080 with caching off. ES modules need a local server; opening `index.html` from disk will not load the JS.

## Layout

    index.html          page shell, mounts into #app
    css/style.css       all styles
    js/app.js           entry point
    js/storage/         localStorage load/save
    js/lib/             small helpers (dates, ids, el() DOM builder)
    js/data/            fixed lists (activity codes)
    js/entries/         pure functions over the entries array
    js/ui/              render functions (one per file)

## Workflow

- `todo.md` is the task list. Read it at the start of a session, work top to bottom, check items off when done.
- Keep the change small and in scope; ask before adding dependencies.
