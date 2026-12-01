# Todo

## Open questions

- [ ] Rate for each activity code (AR, AD, HK, LL, LU, LO, SD, ST, BD) and for miles. Which ones are paid?
- [ ] How wait time and training are paid (per hour? rate?)
- [ ] Which stub pay code each activity rolls into (`STOP DROP` looks like $12.75 per stop)
- [ ] Full list of stub earnings codes (screenshots cut off before `Total`)
- [ ] Pay period: weekly? Which day does it start? (Stub dated Thu Dec 03, 2026.)
- [ ] Should Wait time and Training be their own tap buttons with start and end stamps?

## Setup (done)

- [x] Static scaffold: index.html, css, js/app.js
- [x] localStorage load/save (`activity_entries`)
- [x] No-cache dev server (scripts/serve.py)

## Log screen (speed first)

- [x] Code buttons stamp the time on tap; tap again to undo
- [x] On-screen keypad for Location, Load #, Odometer (no phone keyboard)
- [x] Location quick buttons: S, DC, CP, and the last 3 locations
- [x] Load miles (dispatched miles to go) on the keypad, totaled per week next to driven miles
- [ ] Are the numbers in parentheses on the paper sheet load miles or driven miles? Print matches whichever it is
- [x] Odometer: type last digits, app fills the rest and computes miles
- [x] In-progress stop saved as a draft so nothing is lost
- [x] Sticky Save bar and bottom tab bar (Log, Week, More)
- [x] Edit and delete a row (from the Week tab)
- [ ] Test on a real iPhone in the truck and adjust sizes
- [ ] Add to Home Screen icon and manifest

## Week tab

- [x] Week navigation (Saturday to Friday), summary limited to the week
- [x] Live sheet on the Week tab: all 7 days, blank lines, fills in as stops are saved; same layout prints
- [x] Tap a code on the sheet to mark it seen in the Walmart app; tap a row to edit
- [x] Print week laid out like the paper sheet; Save as PDF from the print screen
- [ ] Check the printout from the phone and adjust
- [ ] Confirm the week runs Saturday to Friday
- [x] Sheet lists only days with stops (5 or 6 days), no blank filler rows
- [x] Weekend miles (Sat, Sun) totaled with the extra $0.07 per mile
- [ ] Weekend bonus: on load miles or odometer miles? Is the base mile rate known?

## Totals

- [x] Count of each code: logged, seen in app, missing
- [x] Total miles for the week
- [ ] Total paid time for the week
- [ ] Estimated gross pay once rates are known (rates editable)

## Data safety

- [x] Saved in localStorage; asks the browser to keep storage persistent
- [x] Export backup to a JSON file; import merges rows back in (More tab)
- [ ] Host it online (for example GitHub Pages) so the phone can open it anywhere
- [ ] Export to CSV

## Later

- [ ] Enter the actual stub gross for a period and show the difference from the estimate
