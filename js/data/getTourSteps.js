// First-time walkthrough, written for coworkers who are new to the app: why it exists, then how to use it fast.
// target: CSS selector to spotlight on the Log screen (none = centered card).
export function getTourSteps() {
  return [
    {
      title: 'Your own activity sheet',
      text: 'Activities sometimes go missing from the company system, and then they go missing from your check. This app is your own record of every activity, with the time, so you can check the system and your pay stub against it. It takes the place of the paper sheet.',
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
      text: 'Fill these in with the number pad. The box with the colored outline is the one you are typing in; tap any box to jump to it. Go next moves you to the next box.',
    },
    {
      target: '.keypad .extras',
      title: 'Location in two taps',
      text: 'Tap S for a store, DC, CP for a pickup, or VNDR for a vendor, then the number. Places you went before show up here as buttons. A new location starts a new line on your sheet, just like on paper.',
    },
    {
      target: '.fields .field:nth-child(4)',
      title: 'Odometer: full number once',
      text: 'The first time, type the whole odometer reading. After that, only the last 3 or 4 digits; the app fills in the rest and works out your miles.',
    },
    {
      target: '.stop-head',
      title: 'Tapped the wrong one?',
      text: 'Undo takes back your last tap. Edit lets you fix a time or remove one activity. Pay flips the cards to show every rate and what you made today. The ? button brings this tour back any time.',
    },
    {
      target: '.tabs',
      title: 'Check it every week',
      text: 'The Week tab is your sheet, filled in as you go, Saturday to Friday. Check each line against the company system, and print it or save it as a PDF for your records. More has your backup and install steps.',
    },
    {
      title: 'Before your first run',
      text: 'Add it to your home screen (the download button at the top) so it opens like an app and works with no signal. Export a backup from More now and then, so you never lose your records if you change phones.',
    },
  ];
}
