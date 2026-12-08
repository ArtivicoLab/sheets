// Offline support: serve the app from the phone, refresh files in the background when online.
// CACHE carries the app version: keep it equal to getVersion() in js/data/getVersion.js.
// Changing it makes every phone drop the old files and load the new release.
const CACHE = 'activity-1.6.6';
// Every file the app needs, saved on install so it opens with no signal on the very first try.
// When you add or rename a file in js/, add it here too.
const CORE = [
  './', './index.html', './css/style.css', './manifest.webmanifest', './about.html', './privacy.html', './help.html',
  './icons/icon.svg', './icons/icon-192.png', './icons/apple-touch-icon.png',
  './js/app.js',
  './js/page.js',
  './js/data/getActivityCodes.js',
  './js/data/getPayRates.js',
  './js/data/getPayrollZone.js',
  './js/data/getThemes.js',
  './js/data/getTourSteps.js',
  './js/data/getVersion.js',
  './js/data/getWeekendLines.js',
  './js/entries/countByCode.js',
  './js/entries/deleteEntry.js',
  './js/entries/draftToEntry.js',
  './js/entries/entriesInWeek.js',
  './js/entries/estimateEarnings.js',
  './js/entries/estimatePay.js',
  './js/entries/getTaps.js',
  './js/entries/isDraftEmpty.js',
  './js/entries/mergeEntries.js',
  './js/entries/migrateToCentral.js',
  './js/entries/mileTotals.js',
  './js/entries/newDraft.js',
  './js/entries/odometerStart.js',
  './js/entries/previousOdometer.js',
  './js/entries/weekTruck.js',
  './js/entries/recentLocations.js',
  './js/entries/recomputeMiles.js',
  './js/entries/tapPay.js',
  './js/entries/timedTotals.js',
  './js/entries/toDraft.js',
  './js/entries/upsertEntry.js',
  './js/entries/weekendStreak.js',
  './js/lib/addDays.js',
  './js/lib/applyTheme.js',
  './js/lib/buzz.js',
  './js/lib/completeOdometer.js',
  './js/lib/downloadFile.js',
  './js/lib/el.js',
  './js/lib/formatBothTimes.js',
  './js/lib/formatClock.js',
  './js/lib/formatDayLabel.js',
  './js/lib/formatDuration.js',
  './js/lib/formatLongDay.js',
  './js/lib/formatMoney.js',
  './js/lib/formatShortDate.js',
  './js/lib/formatTap.js',
  './js/lib/formatTime.js',
  './js/lib/icon.js',
  './js/lib/isInstalled.js',
  './js/lib/isWeekend.js',
  './js/lib/isWeekendNow.js',
  './js/lib/isChristmasNow.js',
  './js/lib/makeId.js',
  './js/lib/mileTotalsText.js',
  './js/lib/nightTheme.js',
  './js/lib/minutesBetween.js',
  './js/lib/nowTime.js',
  './js/lib/ordinal.js',
  './js/lib/parseDate.js',
  './js/lib/phoneZone.js',
  './js/lib/printTitle.js',
  './js/lib/readRoute.js',
  './js/lib/registerServiceWorker.js',
  './js/lib/resolveTheme.js',
  './js/lib/stampNow.js',
  './js/lib/tapMinutes.js',
  './js/lib/toEastern.js',
  './js/lib/todayString.js',
  './js/lib/weekStart.js',
  './js/lib/writeRoute.js',
  './js/lib/zonedParts.js',
  './js/storage/clearAll.js',
  './js/storage/loadDraft.js',
  './js/storage/loadEntries.js',
  './js/storage/loadFlag.js',
  './js/storage/loadMileRate.js',
  './js/storage/loadOffDay.js',
  './js/storage/saveOffDay.js',
  './js/storage/loadNight.js',
  './js/storage/loadRates.js',
  './js/storage/loadSimpleMode.js',
  './js/storage/loadTheme.js',
  './js/storage/loadTourSeen.js',
  './js/storage/requestPersist.js',
  './js/storage/saveDraft.js',
  './js/storage/saveEntries.js',
  './js/storage/saveFlag.js',
  './js/storage/saveMileRate.js',
  './js/storage/saveNight.js',
  './js/storage/saveSimpleMode.js',
  './js/storage/saveTheme.js',
  './js/storage/saveTourSeen.js',
  './js/ui/burstConfetti.js',
  './js/ui/driveTruck.js',
  './js/ui/renderChristmas.js',
  './js/ui/renderWeekGlance.js',
  './js/ui/renderCodePicker.js',
  './js/ui/renderCredit.js',
  './js/ui/openMileRateModal.js',
  './js/ui/openWeekendWrap.js',
  './js/ui/renderEraseButton.js',
  './js/ui/renderFieldRow.js',
  './js/ui/renderInstallHelp.js',
  './js/ui/renderHeadActions.js',
  './js/ui/renderKeypad.js',
  './js/ui/renderMoreView.js',
  './js/ui/renderPayPanel.js',
  './js/ui/renderPayWatermark.js',
  './js/ui/renderSheet.js',
  './js/ui/renderSheetRow.js',
  './js/ui/renderSignature.js',
  './js/ui/renderStopScreen.js',
  './js/ui/renderSummary.js',
  './js/ui/renderTabs.js',
  './js/ui/renderVersionBadge.js',
  './js/ui/renderThemesView.js',
  './js/ui/renderWeekNav.js',
  './js/ui/renderWeekPayBar.js',
  './js/ui/renderWeekView.js',
  './js/ui/showToast.js',
  './js/ui/startTour.js',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  // cache: 'reload' skips the browser's 10-minute file cache, so a new version never saves old files.
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE.map((url) => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// The page sends the list of files it loaded so every module is available offline.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'cache') {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(event.data.urls.map((url) => new Request(url, { cache: 'reload' })))).catch(() => {}));
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });
    // Refresh in the background with a check against the server (not the 10-minute browser cache).
    const network = fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' })
      .then((response) => {
        if (response.ok) cache.put(request, response.clone());
        return response;
      })
      .catch(() => cached);
    event.waitUntil(network);
    return cached || network;
  })());
});
