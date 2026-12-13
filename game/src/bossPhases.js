// ABYSSAL HOOK — bossPhases.js
// One job: the twelve bosses and their three phases each.
// 8 bracket bosses fight in the tournament (quarter-final 4, semi-final
// 2, grand final 1 = 7 fights to the title) + 4 abyssal legends after
// the title. Counts: 12 bosses x 3 phases = 36 boss-phase encounters.
//
// A phase is a promise the player can read: a name, a telegraph (the
// warning the boss shows before it strikes), a pull (how hard the line
// is yanked) and a weakness colour. MU-F3, the one mechanic: the lure's
// glow colour IS the boss's weakness — right colour, the line holds and
// damage doubles; wrong colour, the line strains and can snap.
//
// Boss fields: id, name, zone, bracket (QF/SF/F/LEGEND), seed (bracket
// seed 1-8), kg, value (coins), weakness (lure colour), lore (>= 40
// chars, shown on the boss card), phases[3]: { name, telegraph, pull,
// hpFrom (phase starts at this HP fraction), tip }.

export const BOSSES = [
  // ---- QUARTER-FINALS (4) — Sunlit + Twilight ----
  {
    id: 'goldfin-regent', name: 'GOLDFIN REGENT', zone: 'sunlit', bracket: 'QF', seed: 1,
    kg: 11, value: 3520, weakness: 'amber',
    lore: 'The Sunlit boss-fish, crowned in gold fin. It rules the reef edge and opens the Twilight water to whoever beats it in three phases.',
    tactics: 'Tactics: amber lure, centre the band, count the crown flashes. Phase 1 patrols, phase 2 surges on the flare, phase 3 jerks three times with three pauses. Reel in the calm after each surge, never during a flash.',
    phases: [
      { name: 'CROWN PATROL', telegraph: 'Tail sweeps left — line pulls LEFT', pull: 0.45, hpFrom: 1.0,
        tip: 'Hold the middle of the tension band. Amber lure matches its crown.',
        counter: 'Counter: hold the middle of the band and let the crown come to you.' },
      { name: 'GOLDEN SURGE', telegraph: 'Fins flare gold — BIG PULL coming', pull: 0.7, hpFrom: 0.66,
        tip: 'Ease off the reel when the fins flare, then reel hard in the calm after.',
        counter: 'Counter: ease off when the fins flare, reel hard in the calm after.' },
      { name: 'REGENT WRATH', telegraph: 'Crown flashes — THREE fast jerks', pull: 0.9, hpFrom: 0.33,
        tip: 'Three jerks, three pauses. Match the rhythm and the crown breaks.',
        counter: 'Counter: three jerks, three pauses — match the rhythm, break the crown.' },
    ],
  },
  {
    id: 'coral-warlord', name: 'CORAL WARLORD', zone: 'sunlit', bracket: 'QF', seed: 8,
    kg: 9, value: 2980, weakness: 'amber',
    lore: 'A wrasse grown huge on coral wars. It hides in the reef and charges out, and its third phase is a charge nobody forgets.',
    tactics: 'Tactics: amber lure, follow the bubbles to find the hide. The charge comes from the right when the coral shakes — counter-reel, never yank. Suction in phase 3 drags toward the reef; reel steady and straight through it.',
    phases: [
      { name: 'REEF HIDE', telegraph: 'Vanishes into coral — watch the bubbles', pull: 0.4, hpFrom: 1.0,
        tip: 'Bubbles mark where it hides. Keep the lure glowing amber.',
        counter: 'Counter: bubbles mark the hiding place — keep the amber lure glowing.' },
      { name: 'CORAL CHARGE', telegraph: 'Coral shakes — CHARGE from the right', pull: 0.65, hpFrom: 0.66,
        tip: 'A charge pulls the line hard right. Counter-reel, do not yank.',
        counter: 'Counter: a charge pulls hard right — counter-reel, never yank.' },
      { name: 'WARLORD ROAR', telegraph: 'Mouth opens wide — SUCTION pull', pull: 0.85, hpFrom: 0.33,
        tip: 'Suction drags the lure toward the reef. Reel steady through it.',
        counter: 'Counter: suction drags toward the reef — reel steady straight through it.' },
    ],
  },
  {
    id: 'tidefox-prime', name: 'TIDEFOX PRIME', zone: 'sunlit', bracket: 'QF', seed: 4,
    kg: 8, value: 2760, weakness: 'cyan',
    lore: 'The slyest fish in the Sunlit water, grown prime on stolen bait. It fakes a bite twice before it ever truly strikes.',
    tactics: 'Tactics: cyan lure, never strike the first two nibbles. The third is the real bite. Tail whips go left then right — centre the band through both. The fox-fire dash is its last trick and the cyan light holds it.',
    phases: [
      { name: 'FOX FEINT', telegraph: 'Two fake nibbles — wait for the third', pull: 0.5, hpFrom: 1.0,
        tip: 'Do not strike on the first two nibbles. The third is the real one.',
        counter: 'Counter: never strike the first two nibbles — the third is the real bite.' },
      { name: 'TAIL WHIP', telegraph: 'Tail banners up — WHIP left then right', pull: 0.7, hpFrom: 0.66,
        tip: 'Whip left, whip right. Keep tension in the band through both.',
        counter: 'Counter: whip left, whip right — keep tension in the band through both.' },
      { name: 'FOX FIRE', telegraph: 'Eyes flash cyan — DASH for deep water', pull: 0.95, hpFrom: 0.33,
        tip: 'The dash is its last trick. Cyan lure holds it; any other colour snaps.',
        counter: 'Counter: the dash is its last trick — cyan lure holds it, any other snaps.' },
    ],
  },
  {
    id: 'drum-colossus', name: 'DRUM COLOSSUS', zone: 'sunlit', bracket: 'QF', seed: 5,
    kg: 13, value: 3240, weakness: 'amber',
    lore: 'A reef drummer grown to colossal size. Every beat of its drum shakes the line, and its rhythm is the fight itself.',
    tactics: 'Tactics: amber lure, let the drum set the pace. Reel between beats, rest on the beat. Double time means pairs of pulls. The thunder roll never stops — hold the band and let the amber light do the work.',
    phases: [
      { name: 'SLOW DRUM', telegraph: 'Drum beats slow — pull on each beat', pull: 0.5, hpFrom: 1.0,
        tip: 'Reel between beats, rest on the beat. The drum sets the pace.',
        counter: 'Counter: reel between beats, rest on the beat — the drum sets the pace.' },
      { name: 'DOUBLE TIME', telegraph: 'Drum doubles — beats come in pairs', pull: 0.75, hpFrom: 0.66,
        tip: 'Pairs of beats, pairs of pulls. Breathe with the drum.',
        counter: 'Counter: beats come in pairs, pulls come in pairs — breathe with the drum.' },
      { name: 'THUNDER ROLL', telegraph: 'Drum rolls without stop — HOLD ON', pull: 1.0, hpFrom: 0.33,
        tip: 'The roll never stops. Hold the band and let the amber light do the work.',
        counter: 'Counter: the roll never stops — hold the band and let amber light work.' },
    ],
  },
  // ---- SEMI-FINALS (2) — Twilight ----
  {
    id: 'lantern-leviathan', name: 'LANTERN LEVIATHAN', zone: 'twilight', bracket: 'QF', seed: 2,
    kg: 42, value: 9800, weakness: 'cyan',
    lore: 'The Twilight boss, a leviathan with a lighthouse for a head. Its beam sweeps the dark and its bite ends arguments.',
    tactics: 'Tactics: cyan lure, follow the beam — it shows where the strike lands. When the lantern dims, the lunge comes in the dark. The dive pulls for the trench; hold the band or the line goes with it.',
    phases: [
      { name: 'LIGHTHOUSE SWEEP', telegraph: 'Beam sweeps the water — follow the light', pull: 0.6, hpFrom: 1.0,
        tip: 'The beam shows where it will strike. Move the lure into the beam.',
        counter: 'Counter: the beam shows where it strikes — move the lure into the beam.' },
      { name: 'LANTERN LUNGE', telegraph: 'Lantern dims — LUNGE in the dark', pull: 0.85, hpFrom: 0.66,
        tip: 'When the lantern dims it lunges. Cyan glow is the only warning.',
        counter: 'Counter: when the lantern dims it lunges — cyan glow is the only warning.' },
      { name: 'LEVIATHAN DIVE', telegraph: 'Beam points DOWN — deep dive pull', pull: 1.0, hpFrom: 0.33,
        tip: 'The dive pulls for the trench. Hold the band or the line goes with it.',
        counter: 'Counter: the dive pulls for the trench — hold the band or the line goes.' },
    ],
  },
  {
    id: 'mirror-king', name: 'MIRROR KING', zone: 'twilight', bracket: 'QF', seed: 3,
    kg: 26, value: 8400, weakness: 'cyan',
    lore: 'A mirrorscale grown to kingship. It shows you your own lure, brighter, and dares you to tell the copy from the catch.',
    tactics: 'Tactics: cyan lure, strike the dimmer lure, never the brighter copy. Flash storms hide the pull, so watch the tension bar instead of the fish. The mirror phase gives no warning — centre the band and wait it out.',
    phases: [
      { name: 'MIRROR COPY', telegraph: 'A second lure appears — the fake glows', pull: 0.55, hpFrom: 1.0,
        tip: 'The fake lure glows brighter. Strike the dimmer, real one.',
        counter: 'Counter: the fake lure glows brighter — strike the dimmer, real one.' },
      { name: 'FLASH STORM', telegraph: 'Scales flash in waves — eyes off the glare', pull: 0.8, hpFrom: 0.66,
        tip: 'Flash waves hide the pull. Watch the tension bar, not the fish.',
        counter: 'Counter: flash waves hide the pull — watch the tension bar, not the fish.' },
      { name: 'KING REFLECTION', telegraph: 'The water turns to mirror — NO WARNING', pull: 1.0, hpFrom: 0.33,
        tip: 'No warning in the mirror phase. Keep the band centred and wait it out.',
        counter: 'Counter: no warning in the mirror — keep the band centred and wait it out.' },
    ],
  },
  {
    id: 'thorn-queen', name: 'THORN QUEEN', zone: 'twilight', bracket: 'QF', seed: 6,
    kg: 22, value: 7900, weakness: 'magenta',
    lore: 'The thornfin queen of the Twilight reefs. Her thorns carry the crafting heart of the Thornlight lure itself.',
    tactics: 'Tactics: magenta lure, keep tension low through the thorn wall so the line slides. Answer each thorn-rain pull with one short reel. The sting is one pull — magenta matches the crown thorn.',
    phases: [
      { name: 'THORN WALL', telegraph: 'Thorns rise — the line scrapes the wall', pull: 0.6, hpFrom: 1.0,
        tip: 'The wall scrapes the line. Keep tension low and let it slide.',
        counter: 'Counter: the wall scrapes the line — keep tension low and let it slide.' },
      { name: 'THORN RAIN', telegraph: 'Thorns fall like rain — short sharp pulls', pull: 0.85, hpFrom: 0.66,
        tip: 'Short sharp pulls, one per thorn. Answer each with a short reel.',
        counter: 'Counter: short sharp pulls, one per thorn — answer each with a short reel.' },
      { name: 'QUEEN STING', telegraph: 'Crown thorn glows magenta — ONE sting', pull: 1.0, hpFrom: 0.33,
        tip: 'One sting decides the fight. Magenta lure matches the crown thorn.',
        counter: 'Counter: one sting decides the fight — magenta matches the crown thorn.' },
    ],
  },
  {
    id: 'dusk-sovereign', name: 'DUSK SOVEREIGN', zone: 'twilight', bracket: 'QF', seed: 7,
    kg: 31, value: 9100, weakness: 'magenta',
    lore: 'A dusk ray wide as a doorway, sovereign of the evening water. It does not hurry, and it does not lose — except once.',
    tactics: 'Tactics: magenta lure, a slow heavy pull is still a pull — reel a little, always. The fold warns the dive by half a second. Slack then taut, slack then taut — reel the slack, hold the taut.',
    phases: [
      { name: 'WIDE GLIDE', telegraph: 'Wings spread — slow heavy pull', pull: 0.6, hpFrom: 1.0,
        tip: 'A slow heavy pull is still a pull. Reel a little, always.',
        counter: 'Counter: a slow heavy pull is still a pull — reel a little, always.' },
      { name: 'DUSK DIVE', telegraph: 'Wings fold — sudden dive', pull: 0.85, hpFrom: 0.66,
        tip: 'The fold is the warning. The dive follows half a second later.',
        counter: 'Counter: the fold is the warning — the dive follows half a second later.' },
      { name: 'SOVEREIGN FLIGHT', telegraph: 'It flies, not swims — the line goes slack then taut', pull: 1.0, hpFrom: 0.33,
        tip: 'Slack then taut, slack then taut. Reel the slack, hold the taut.',
        counter: 'Counter: slack then taut, slack then taut — reel the slack, hold the taut.' },
    ],
  },
  // ---- GRAND FINAL (1) — Midnight ----
  {
    id: 'vantablack-maw', name: 'VANTABLACK MAW', zone: 'midnight', bracket: 'F', seed: 1,
    kg: 312, value: 42000, weakness: 'magenta',
    lore: 'The Midnight boss and the tournament final: a maw blacker than the water around it, ringed in thorn light. Beat it and the title is yours.',
    tactics: 'Tactics: magenta lure, watch the sonar ring, not the water — darkness thickens before it comes. The thorn halo is the weakness made visible. In the descent everything pulls down at once; hold the middle of the band.',
    phases: [
      { name: 'BLACK APPROACH', telegraph: 'Darkness thickens — the maw is near', pull: 0.7, hpFrom: 1.0,
        tip: 'You cannot see it coming. Watch the sonar ring, not the water.',
        counter: 'Counter: you cannot see it coming — watch the sonar ring, not the water.' },
      { name: 'THORN HALO', telegraph: 'Thorn light rings the maw — magenta halo', pull: 0.9, hpFrom: 0.66,
        tip: 'The halo is the weakness made visible. Magenta lure, magenta halo.',
        counter: 'Counter: the halo is the weakness made visible — magenta lure, magenta halo.' },
      { name: 'MAW DESCENT', telegraph: 'The maw opens — the whole screen pulls down', pull: 1.0, hpFrom: 0.33,
        tip: 'Everything pulls down at once. This is the final minute of the final.',
        counter: 'Counter: everything pulls down at once — this is the final minute of the final.' },
    ],
  },
  // ---- ABYSSAL LEGENDS (4) — after the title ----
  {
    id: 'trench-whale-elder', name: 'TRENCH WHALE ELDER', zone: 'midnight', bracket: 'LEGEND', seed: 0,
    kg: 140, value: 26000, weakness: 'green',
    lore: 'A trench whale older than the tournament. It has seen every champion and remembers every lure ever lowered.',
    tactics: 'Tactics: green lure, an endless pull needs endless patience. Reel on the low notes of the whale song, rest on the high. The wake is the last test — green spore light calms the old whale.',
    phases: [
      { name: 'OLD TIDE', telegraph: 'The tide itself pulls — slow and endless', pull: 0.65, hpFrom: 1.0,
        tip: 'An endless pull needs endless patience. Small reels, no panic.',
        counter: 'Counter: an endless pull needs endless patience — small reels, no panic.' },
      { name: 'WHALE SONG', telegraph: 'Song vibrates the line — rhythm pulls', pull: 0.85, hpFrom: 0.66,
        tip: 'The song sets a rhythm. Reel on the low notes, rest on the high.',
        counter: 'Counter: the song sets a rhythm — reel on the low notes, rest on the high.' },
      { name: 'ELDER WAKE', telegraph: 'Its wake lifts the whole boat — HOLD', pull: 1.0, hpFrom: 0.33,
        tip: 'The wake is the last test. Green spore light calms the old whale.',
        counter: 'Counter: the wake is the last test — green spore light calms the old whale.' },
    ],
  },
  {
    id: 'bone-serpent', name: 'BONE SERPENT', zone: 'midnight', bracket: 'LEGEND', seed: 0,
    kg: 48, value: 19000, weakness: 'green',
    lore: 'A bone eel grown serpent-long. It knots the line into shapes no sailor can name and waits for the knot to win.',
    tactics: 'Tactics: green lure, keep tension low or the first knot forms. Three wraps, three pulls — unwind one wrap per calm moment. The creak is the warning; ease off before the bind snaps the line.',
    phases: [
      { name: 'FIRST KNOT', telegraph: 'The line loops — a knot is forming', pull: 0.6, hpFrom: 1.0,
        tip: 'A knot forms when tension spikes. Keep it low and the knot slips.',
        counter: 'Counter: a knot forms when tension spikes — keep it low and the knot slips.' },
      { name: 'COIL WRAP', telegraph: 'Coils wrap the line — three wraps', pull: 0.85, hpFrom: 0.66,
        tip: 'Three wraps, three pulls. Unwind one wrap per calm moment.',
        counter: 'Counter: three wraps, three pulls — unwind one wrap per calm moment.' },
      { name: 'SERPENT BIND', telegraph: 'The bind tightens — the line creaks', pull: 1.0, hpFrom: 0.33,
        tip: 'The creak is the warning. Ease off before the bind snaps the line.',
        counter: 'Counter: the creak is the warning — ease off before the bind snaps the line.' },
    ],
  },
  {
    id: 'glassfang-alpha', name: 'GLASSFANG ALPHA', zone: 'midnight', bracket: 'LEGEND', seed: 0,
    kg: 36, value: 21000, weakness: 'magenta',
    lore: 'The first glassfang, alpha of the smoke pack. Its teeth are glass and its patience is thinner than its body.',
    tactics: 'Tactics: magenta lure, blind strikes still shake the line — trust the tension bar. The glint is half a second of warning, so be reeling when it comes. The frenzy is fast and short; survive it.',
    phases: [
      { name: 'SMOKE DRIFT', telegraph: 'Smoke thickens — strikes come blind', pull: 0.65, hpFrom: 1.0,
        tip: 'Blind strikes still shake the line. Trust the tension bar.',
        counter: 'Counter: blind strikes still shake the line — trust the tension bar.' },
      { name: 'GLASS AMBUSH', telegraph: 'A glint in the smoke — AMBUSH', pull: 0.9, hpFrom: 0.66,
        tip: 'The glint is half a second of warning. Be reeling when it comes.',
        counter: 'Counter: the glint is half a second of warning — be reeling when it comes.' },
      { name: 'ALPHA FRENZY', telegraph: 'The whole pack circles — frenzy pulls', pull: 1.0, hpFrom: 0.33,
        tip: 'The frenzy is fast and short. Survive it and the alpha is yours.',
        counter: 'Counter: the frenzy is fast and short — survive it and the alpha is yours.' },
    ],
  },
];

// Lookups the world, the bracket and the guide share.
export function bossById(id) {
  return BOSSES.find((b) => b.id === id) || null;
}

export function bracketBosses() {
  return BOSSES.filter((b) => b.bracket !== 'LEGEND');
}

export function legendBosses() {
  return BOSSES.filter((b) => b.bracket === 'LEGEND');
}

// Phase of a boss at an HP fraction (1 = full health).
export function phaseAt(boss, hpFrac) {
  if (hpFrac > 0.66) return { index: 0, ...boss.phases[0] };
  if (hpFrac > 0.33) return { index: 1, ...boss.phases[1] };
  return { index: 2, ...boss.phases[2] };
}

// Counts for the cover and the guide: 12 bosses, 36 encounters.
export const BOSS_COUNT = BOSSES.length; // 12
export const BOSS_PHASE_COUNT = BOSSES.length * 3; // 36
