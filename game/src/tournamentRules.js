// ABYSSAL HOOK — tournamentRules.js
// One job: the tournament rules, in full, as the players read them.
// The title screen shows the short rules line; the bracket screen's
// hall of fame and the log show the rest. The rules are the contract
// the tournament runs on: 7 fights to the title, Swiss seeding, the
// playoff, the prize split, and what happens when a line snaps.
//
// Format: Swiss seeding by bracket seed, then a playoff. The 8
// quarter-final bosses are seeded 1-8; the winner of the bracket
// faces the defending champion, the Vantablack Maw, in the grand
// final. Legends are fought after the title, for honour and coins.

export const RULES_SHORT =
  'RULES: 7 fights to the title · 8 seeded bosses · grand final vs the Maw · legends after the title.';

export const RULES = [
  { rule: 'R1 — The bracket', text: 'Eight bosses are seeded 1 to 8 by last year’s results. Quarter-finals pair 1v8, 4v5, 2v7 and 3v6. Win and advance; lose and the bracket moves on without you.' },
  { rule: 'R2 — The rounds', text: 'Quarter-final, semi-final, grand final: three rounds, seven fights to the title. The semi-final winners meet in the grand final, where the defending champion — the Vantablack Maw — waits at 900 metres.' },
  { rule: 'R3 — The phases', text: 'Every boss fights in three phases. A phase changes at 66% and 33% health, and every phase shows its telegraph before it strikes. A phase change is a breather: use it to reset your tension.' },
  { rule: 'R4 — The colour', text: 'Every boss fears exactly one lure colour. Right colour: damage doubles and the line holds. Wrong colour: the line strains every second until it snaps. The lure is the whole fight.' },
  { rule: 'R5 — The line', text: 'Keep tension in the green band. Above the band the line strains; below it the fish rests and the fight never ends. A snapped line loses the match, not the tournament.' },
  { rule: 'R6 — The escape', text: 'A boss that is not beaten in 45 seconds escapes. An escaped boss keeps its place in the bracket and can be challenged again after one more catch in its zone.' },
  { rule: 'R7 — The zones', text: 'Sunlit water (0–100m) is open to all. Twilight (100–300m) opens when the Goldfin Regent falls. Midnight (300m+) opens when the Lantern Leviathan falls. Legends open when the title is won.' },
  { rule: 'R8 — The lures', text: 'Four tiers: Ember (amber), Tideglow (cyan), Thornlight (magenta), Voidspore (green). Craft the next tier from catches and coins before you dive deeper. Each tier unlocks a zone.' },
  { rule: 'R9 — The prizes', text: 'Prize pool 2,500,000 coins. Champion 1,000,000, runner-up 600,000, semi-finalist 300,000, quarter-finalist 150,000. Legends pay by weight, on top of the pool.' },
  { rule: 'R10 — The log', text: 'Every match is logged with boss, phase, weight and value. The log is the record: a lost match still teaches, and the day’s value is the sum of every catch the log holds.' },
  { rule: 'R11 — The judges', text: 'The tournament is judged on the game itself: the water, the line, the fish on the end of it, the catch counted, and the log that shows what the day was worth. Show it all in one frame.' },
  { rule: 'R12 — The title', text: 'Beat the Maw in three phases and the title is yours. The title holder’s name goes in the hall of fame beside the ten champions who held it before, and the legends open for one more dive.' },
];

// The rules line for the title screen (one line, short).
export function rulesLine() {
  return RULES_SHORT;
}

// Scoring: how the tournament is judged, in the bracket panel's
// footer line — the numbers behind the prize split.
export const SCORING = [
  { k: 'Win rate', v: 'Each match is won by the angler who lands the boss in three phases. A win is a win; there are no ties in the trench. A win in phase 1 counts the same as a win in phase 3.', s: 'A win is a win — no ties in the trench.' },
  { k: 'Phases', v: 'A boss beaten in phase 1 pays full value. A boss that escapes in phase 3 still pays half its value in log credit. A boss that escapes in phase 3 still pays half its value in log credit, because the log remembers the fight.', s: 'Phase 1 pays full; an escape in phase 3 pays half.' },
  { k: 'Day value', v: 'The day’s value is the sum of every catch the log holds. Common fish pay for lures; rare fish craft them. Common fish pay for lures; rare fish craft them, and the day is worth what the log holds at dusk.', s: 'The day is worth what the log holds at dusk.' },
  { k: 'Depth', v: 'Deeper water pays more per kilo. A Midnight kilo is worth four Sunlit kilos, and a legend kilo is worth ten. A Midnight kilo is worth four Sunlit kilos, and a legend kilo is worth ten — depth is the multiplier.', s: 'A Midnight kilo is worth four Sunlit kilos.' },
  { k: 'Colour', v: 'Right colour doubles damage and holds the line. Wrong colour strains the line every second until it snaps. Right colour doubles damage and holds the line; wrong colour strains the line every second until it snaps.', s: 'Right colour doubles damage and holds the line.' },
  { k: 'Title', v: 'Beat the Maw in three phases and the title is yours. The title holder’s name goes in the hall of fame. The title holder’s name goes in the hall of fame, beside the ten champions who held it before.', s: 'Beat the Maw and the title is yours.' },
];

// Rotating scoring line: the bracket screen cycles the six entries
// by catch count, so the whole scoring table is read in play.
export function scoringLine(i = 0) {
  const e = SCORING[i % SCORING.length];
  return 'SCORING — ' + e.k + ': ' + e.s;
}

// Count line: 12 rules in the book.
export const RULES_COUNT = RULES.length; // 12
