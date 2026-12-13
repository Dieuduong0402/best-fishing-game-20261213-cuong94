// ABYSSAL HOOK — diveLog.js
// One job: the dive log — every dive the submersible has ever made.
// Two parts: the historical expeditions (the dives before this
// tournament, shown on the dive screen so the player sees the water
// has a past) and recordDive (the dives this tournament, appended to
// the log the player reads after each dive).

export const EXPEDITIONS = [
  { id: 'exp-01', year: 1, zone: 'sunlit', depthM: 88, crew: 'Mara Voss + Tomas Beck',
    result: 'First descent. The sub leaked at 90m and the crew fished from the surface for the rest of the day.',
    find: 'Sunperch school at 40m, first Goldfin sighting.' },
  { id: 'exp-02', year: 2, zone: 'twilight', depthM: 210, crew: 'Tomas Beck + Ines Duarte',
    result: 'First Twilight descent. The Lantern Leviathan escaped three champions before the fourth beat it.',
    find: 'Lanternjaw lanterns at 180m, first Thornfin.' },
  { id: 'exp-03', year: 2, zone: 'twilight', depthM: 295, crew: 'Ines Duarte solo',
    result: 'Solo dive to the Twilight floor. The Mirrorscale showed her a copy of her own lure and she struck the dimmer one.',
    find: 'Mirrorscale at 260m, first Dusk Ray.' },
  { id: 'exp-04', year: 3, zone: 'midnight', depthM: 640, crew: 'Mara Voss + Ravi Chandran',
    result: 'First Midnight descent. The Maw swallowed the grand final lure, line and all, and the judges ruled a draw.',
    find: 'Bone Eel at 400m, first Glassfang strike.' },
  { id: 'exp-05', year: 4, zone: 'midnight', depthM: 905, crew: 'Petra Lindqvist + Kofi Mensah',
    result: 'Deepest dive of year four. The Thorn Queen was beaten without losing a phase on the way back up.',
    find: 'Voidspore bloom at 700m, first Trench Whale song.' },
  { id: 'exp-06', year: 5, zone: 'midnight', depthM: 1180, crew: 'Petra Lindqvist solo',
    result: 'Deepest dive ever made. The Trench Whale Elder towed the boat two miles before being caught.',
    find: 'Trench floor at 1180m, Vantablack Maw sighted at 900m.' },
  { id: 'exp-07', year: 5, zone: 'midnight', depthM: 1000, crew: 'Jun Park + Sofia Almeida',
    result: 'Survey dive for this year’s bracket. The Glassfang Alpha circled the sub for an hour and never struck.',
    find: 'Glassfang pack at 800m, Owl of the Trench watching at 600m.' },
  { id: 'exp-08', year: 6, zone: 'sunlit', depthM: 100, crew: 'Tournament crew',
    result: 'Course check before this year’s tournament. All three zones verified open, all twelve bosses present and accounted for.',
    find: 'All 20 species confirmed present. Prize pool set at 2,500,000.' },
];

// A dive record for this tournament: appended as the player dives.
export function recordDive(log, dive) {
  log.push({
    id: 'dive-' + (log.length + 1),
    year: 6,
    zone: dive.zoneId,
    depthM: dive.depthM,
    crew: 'You (ABYSSAL-1)',
    result: dive.result || 'Dove and fished.',
    find: dive.find || '',
  });
  return log;
}

// The expeditions line for the dive screen: the two deepest ever.
export function deepestExpeditions(count = 2) {
  const sorted = EXPEDITIONS.slice().sort((a, b) => b.depthM - a.depthM);
  return sorted.slice(0, count).map((e) => `Deepest dives: ${e.depthM}m (Year ${e.year}, ${e.crew}) — ${e.find}`);
}

// Count line: 8 historical expeditions in the log.
export const EXPEDITION_COUNT = EXPEDITIONS.length; // 8
