// ABYSSAL HOOK — anglerJournal.js
// One job: the captain's journal — a 7-day campaign diary.
// Every entry is real game content: the catch screen shows the note
// for the current day, so the player reads the campaign as it happens.
// Day 1 is the first dive; day 7 is the grand final. The journal is
// how the game remembers what the tournament felt like, day by day.

export const JOURNAL_DAYS = 7;

export const PROLOGUE_SHORT =
  'A borrowed boat, a borrowed rod, and a crew of five who had never fished deeper than a hundred metres.';

export const PROLOGUE =
  'PROLOGUE — The submersible ABYSSAL-1 was a borrowed boat with a borrowed rod and a crew of five who had never fished deeper than a hundred metres. The tournament offered 2,500,000 coins and twelve bosses. We took the boat, the rod and the bet.';

export const EPILOGUE =
  'EPILOGUE — The Maw is beaten, the title is ours, and the hall of fame has one more name. The legends are still down there, and the trench is still dark. We go again tomorrow — the water does not close, and neither do we.';

export const JOURNAL = [
  {
    day: 1, title: 'DAY 1 — FIRST DIVE',
    note: 'Lowered the sub into Sunlit water with an Ember lure and a borrowed rod. The Sunperch bit before I finished the cast. The water is warm, the fish are quick, and the bracket already has my name on it.',
    lesson: ' Lesson: strike inside the bite window. The window is 0.9 seconds and it does not wait — the fish will not give you a second one.',
    catches: 'Sunperch x3, Glasskip x2',
  },
  {
    day: 2, title: 'DAY 2 — THE REEF LEARNS YOU',
    note: 'The Reef Drummer taught me the surge: a strong first pull, then a sulk. I lost two lines before I learned to let the surge pass. The Coral Wrasse circles twice before it decides, every single time.',
    lesson: ' Lesson: let the first surge pass. The fight is won in the sulk, not the surge — the surge is noise, the sulk is the catch.',
    catches: 'Reef Drummer x2, Coral Wrasse x2, Tidefox x1',
  },
  {
    day: 3, title: 'DAY 3 — GOLDFIN REGENT',
    note: 'Quarter-final day. The Goldfin Regent came at the amber lure in three phases: patrol, surge, wrath. Its crown flashed before every jerk, and the flashes were the whole fight. Twilight water opens below now.',
    lesson: ' Lesson: the crown flash is the telegraph. Read the flash, not the fish — the fish is the distraction, the flash is the truth.',
    catches: 'Goldfin Regent DOWN (boss), Sunperch x2',
  },
  {
    day: 4, title: 'DAY 4 — TWILIGHT WATER',
    note: 'First dive past 100 metres with the Tideglow lure. The sun is a rumour here and the fish glow back. The Lanternjaw swings its lantern before every dart, and the Mirrorscale vanishes between flashes.',
    lesson: ' Lesson: fish the flashes. Strike in the dark gap between them, not in the glare — the glare blinds, the gap pays.',
    catches: 'Glowmoth x3, Lanternjaw x2, Mirrorscale x1',
  },
  {
    day: 5, title: 'DAY 5 — THE THORN QUEEN',
    note: 'Semi-final day and the Thorn Queen stung me once: one magenta flash, line gone. I came back with the Thornlight lure crafted from the Thornfin I caught yesterday, and the second fight was mine in three phases.',
    lesson: ' Lesson: craft the colour the next boss fears. Fishing Twilight with an Ember lure is possible and miserable — craft first, dive second.',
    catches: 'Thornfin x2, Thorn Queen DOWN (boss), Dusk Ray x1',
  },
  {
    day: 6, title: 'DAY 6 — MIDNIGHT FLOOR',
    note: 'Past 300 metres the water stops pretending to be lit. Only lure light works here. The Bone Eel knotted my line twice, the Glassfang struck from smoke, and the Trench Whale pulled like a tide going out.',
    lesson: ' Lesson: low tension unties knots. High tension ties them tighter. The sonar ring is truth in the dark — trust the ring over your eyes.',
    catches: 'Bone Eel x1, Glassfang x1, Voidspore x1, Trench Whale x1',
  },
  {
    day: 7, title: 'DAY 7 — GRAND FINAL',
    note: 'The Vantablack Maw waits at 900 metres, ringed in thorn light. Three phases: Black Approach, Thorn Halo, Maw Descent. The halo is the weakness made visible, and the magenta lure matches it exactly. Seven fights to the title. This is the seventh.',
    lesson: ' Lesson: everything pulls down at once in the final phase. Hold the middle of the band and let the light do the work — the middle holds, the edges break.',
    catches: 'Vantablack Maw — TO BE DECIDED',
  },
];

// The journal entry for a day number (1-7); wraps past day 7.
export function journalForDay(day) {
  const d = ((day - 1) % JOURNAL_DAYS) + 1;
  return JOURNAL[d - 1];
}

// The captain's note shown on the catch screen: the current day's
// lesson, one line, so every catch teaches something.
export function captainNote(catchCount) {
  const day = Math.min(7, 1 + Math.floor(catchCount / 2));
  return journalForDay(day).lesson;
}

// Count line: 7 days of campaign diary.
export const JOURNAL_COUNT = JOURNAL.length; // 7
