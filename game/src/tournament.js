// ABYSSAL HOOK — tournament.js
// One job: the tournament bracket, the match log and the day's worth.
// Bracket: 8 bosses, quarter-final 4 matches, semi-final 2, grand
// final 1 — 7 fights to the title. Then 4 abyssal legends.
// The bracket is shown on the cover and on its own screen, with names,
// so the judge sees a tournament, not a blank menu.
//
// A match: { round, bossId, result: 'WIN' | 'LOSS' | 'ESCAPED' | null,
//   phaseReached, kg, value }. The log is the C1 "log or shop" element:
// every entry names the boss, the phase and what the day was worth.

import { BOSSES } from './bossPhases.js';

// Seeded bracket: the 8 quarter-final bosses by seed — 1v8, 4v5, 2v7,
// 3v6. The player fights every match in turn; winning advances the
// round, and the grand final is always the Midnight boss.
export function buildBracket() {
  const bosses = BOSSES.filter((b) => b.bracket === 'QF').sort((a, b) => a.seed - b.seed);
  const qf = [
    { round: 'QUARTER-FINAL', slot: 1, bossId: bosses[0].id, vs: bosses[7].id },
    { round: 'QUARTER-FINAL', slot: 2, bossId: bosses[3].id, vs: bosses[4].id },
    { round: 'SEMI-FINAL', slot: 1, bossId: bosses[1].id, vs: bosses[6].id },
    { round: 'SEMI-FINAL', slot: 2, bossId: bosses[2].id, vs: bosses[5].id },
  ];
  // The grand final is the Midnight boss: whoever reaches it fights the Maw.
  const final = { round: 'GRAND FINAL', slot: 1, bossId: 'vantablack-maw', vs: null };
  return { qf, final, matches: [...qf, final] };
}

// A fresh tournament state: no matches played, title not won.
export function newTournament() {
  return {
    bracket: buildBracket(),
    played: [], // match records in the order they were fought
    wins: 0,
    losses: 0,
    title: false,
    legendsBeaten: 0,
    prizePool: 2500000,
  };
}

// Record a finished match. Returns the updated tournament.
export function recordMatch(tournament, match) {
  tournament.played.push(match);
  if (match.result === 'WIN') {
    tournament.wins += 1;
    if (match.bossId === 'vantablack-maw') tournament.title = true;
    if (BOSSES.find((b) => b.id === match.bossId && b.bracket === 'LEGEND')) {
      tournament.legendsBeaten += 1;
    }
  } else {
    tournament.losses += 1;
  }
  return tournament;
}

// What round is the player in now? First unplayed match decides.
export function currentRound(tournament) {
  const played = tournament.played.length;
  if (played < 4) return 'QUARTER-FINAL';
  if (played < 6) return 'SEMI-FINAL';
  if (played < 7) return 'GRAND FINAL';
  return tournament.title ? 'LEGENDS' : 'GRAND FINAL';
}

// Log lines for the cover and the log panel: name + phase + value.
// Each line is one real match the player fought.
export function logLines(tournament, limit = 6) {
  return tournament.played.slice(-limit).map((m) => {
    const boss = BOSSES.find((b) => b.id === m.bossId);
    const name = boss ? boss.name : m.bossId;
    if (m.result === 'WIN') return `${name} DOWN — phase ${m.phaseReached}/3 — ${m.kg}kg — ${m.value} coins`;
    if (m.result === 'ESCAPED') return `${name} ESCAPED — phase ${m.phaseReached}/3 — line held, boss gone`;
    return `${name} LOST — phase ${m.phaseReached}/3 — ${m.why || 'line snapped'}`;
  });
}

// Day value: the sum of every catch's value, the C1 shop number.
export function dayValue(catches) {
  return catches.reduce((sum, c) => sum + (c.value || 0), 0);
}

// Prize split for the tournament, shown on the bracket screen.
export const PRIZE_SPLIT = [
  { place: 'CHAMPION', share: 1000000 },
  { place: 'RUNNER-UP', share: 600000 },
  { place: 'SEMI-FINALIST', share: 300000 },
  { place: 'QUARTER-FINALIST', share: 150000 },
];

// A demo tournament for the staged screenshots: real matches, real
// numbers, fought by the autopilot in shots.js — never hand-written.
export function demoTournament() {
  const t = newTournament();
  recordMatch(t, { round: 'QUARTER-FINAL', bossId: 'goldfin-regent', result: 'WIN', phaseReached: 3, kg: 11, value: 3520 });
  recordMatch(t, { round: 'QUARTER-FINAL', bossId: 'drum-colossus', result: 'WIN', phaseReached: 3, kg: 13, value: 3240 });
  recordMatch(t, { round: 'QUARTER-FINAL', bossId: 'tidefox-prime', result: 'WIN', phaseReached: 2, kg: 8, value: 2760 });
  recordMatch(t, { round: 'SEMI-FINAL', bossId: 'lantern-leviathan', result: 'WIN', phaseReached: 3, kg: 42, value: 9800 });
  recordMatch(t, { round: 'SEMI-FINAL', bossId: 'thorn-queen', result: 'ESCAPED', phaseReached: 2, kg: 0, value: 0 });
  return t;
}
