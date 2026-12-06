// First-time walkthrough, written for coworkers who are new to the app: why it exists, then how to use it fast.
// target: CSS selector to spotlight on the Log screen (none = centered card).
export function getTourSteps() {
  return [
    {
      title: 'Activity Sheet',
      text: 'Keep track of your activities.',
    },
    {
      title: 'Built for the truck',
      text: 'One tap per activity, big buttons, no phone keyboard, and no save button: everything saves the moment you tap. It stays on your phone only; nobody else can see it, not even your coworkers.',
    },
    {
      target: '.codes',
      title: 'Tap it when it happens',
      text: 'Arrive at a store? Tap AR. Hook a trailer? Tap HK. The time is stamped for you. Doing two or three stops today? Tap the card each time; every tap counts. A banner at the top shows what you just logged.',
    },
    {
      target: '.c-WT',
      title: 'Wait time, Breakdown, Training',
      text: 'These are paid by the hour, so they are timers. Tap once when it starts, tap again when it ends. All your time for the day adds up on its own.',
    },
    {
      target: '.c-SD .price',
      title: 'See what you are earning',
      text: 'Each card shows what it pays, from the company rates on the pay stub. After you tap it, the tag turns green and shows what that activity earned you today.',
    },
    {
      target: '.fields',
      title: 'Location, load, miles, odometer',
      text: 'Fill these in with the number pad. The box with the colored outline is the one you are typing in; tap any box to jump to it. Go next moves you to the next box, and turns amber to remind you when a box is still empty. Swipe the row left (or tap the arrow) for Truck # and Trailer(s).',
    },
    {
      target: '.keypad .extras',
      title: 'Location in two taps',
      text: 'Tap S for a store, DC, CP for a pickup, or VNDR for a vendor, then the number. Location and load # stay until you change or clear them. Forgot to enter it first? Type it after; it goes on the activities you already tapped. Tapping AR or AD again starts the next line on your sheet.',
    },
    {
      target: '.fields-wrap',
      title: 'More boxes when you swipe',
      text: 'Swipe the row left or tap the arrow. Odometer end: the reading when you get there; the start comes from your last reading on the same truck and the miles are worked out (a red Check means the end is lower than the start). Truck # and Trailer(s) stay until you change them. Switched trucks this week? Type the new number and its odometer starts fresh. Two trailers: tap Add another #.',
    },
    {
      target: '.fields .field:nth-child(4)',
      title: 'Odometer: full number once',
      text: 'The first time, type the whole odometer reading. After that, only the last 3 or 4 digits; the app fills in the rest and works out your miles.',
    },
    {
      target: '.rate-pill',
      title: 'Your pay per mile',
      text: 'This button takes turns showing three things: your rate per mile (it starts at the pay stub rate, $0.6415), Truck $ (this week\'s odometer miles times your rate), and Loads $ (this week\'s load miles you entered times your rate). Miles only, no activities. Tap it to change your rate.',
    },
    {
      target: '.week-pay-slot',
      title: 'This week, estimated',
      text: 'What you are on track to make this week, Saturday to Friday: activities at company rates plus load miles at your rate. It also shows faintly behind the cards; now and then the cards soften so you can see it. Tap the bar to open the Week tab.',
    },
    {
      target: '.stop-head',
      title: 'Tapped the wrong one?',
      text: 'Undo takes back your last tap. Edit lets you fix a time or remove one activity. Pay flips the cards to show every rate and what you made today. The ? button brings this tour back any time. If the buttons up here do not all fit, slide them sideways.',
    },
    {
      target: '.tabs',
      title: 'Check it every week',
      text: 'The Week tab is your sheet, filled in as you go, Saturday to Friday. Check each line against the company system, and print it or save it as a PDF for your records. Type straight into the sheet to fix anything. Themes has the colors and night mode. More has your backup and install steps.',
    },
    {
      target: '.tabs button:last-child',
      title: 'Only care about activities?',
      text: 'In More, under What to track, pick Activities only. The boxes, number pad, and reminders go away and the cards fill the screen. Pick Activities + details to bring them back. Switch any time; nothing is lost.',
    },
    {
      title: 'Before your first run',
      text: 'Add it to your home screen (the download button at the top) so it opens like an app and works with no signal, and always open it from there: activities stay in the app or browser where you logged them. Export a backup from More now and then. The full guide is in More, under How to use the app.',
    },
  ];
}
