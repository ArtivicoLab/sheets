// First-time walkthrough. Keep every step to one or two short lines.
// target: CSS selector to spotlight on the Log screen (none = centered card).
export function getTourSteps() {
  return [
    { title: 'Activity Sheet', text: 'Keep track of your activities. Saves as you tap.' },
    { target: '.codes', title: 'Tap an activity', text: 'Time is stamped for you. Two stops, two taps.' },
    { target: '.c-WT', title: 'Timers', text: 'Tap to start, tap again to stop.' },
    { target: '.c-SD .price', title: 'Pay', text: 'What it pays. Turns green with today\'s total.' },
    { target: '.fields', title: 'Location, load, miles, odometer', text: 'Outlined box is the one you are typing in.' },
    { target: '.keypad .extras', title: 'Location', text: 'S, DC, CP, or VNDR, then the number.' },
    { target: '.fields .field:nth-child(4)', title: 'Odometer', text: 'Full number once, then just the last digits.' },
    { target: '.stop-head', title: 'Mistakes', text: 'Undo the last tap. Edit to fix or remove one.' },
    { target: '.tabs', title: 'Week', text: 'Your sheet for the week. Print or save as PDF.' },
    { title: 'Done', text: 'Tap ? at the top to see this again.' },
  ];
}
