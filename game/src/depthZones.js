// ABYSSAL HOOK — depthZones.js
// One job: the three depth zones and the twenty species that live in them.
// Every species is real game data: the world spawns it, the guide shows
// it, the log prices it. Counts: 6 Sunlit + 7 Twilight + 7 Midnight = 20.
// Zone order is the progression: win a boss to dive deeper.
//
// Species fields: id, name, zone, depthMin/Max (metres), kgMin/Max,
// value (coins per kilo is applied in the world), rarity (1 common - 5
// legendary), lure (the colour that attracts it), pattern (how it moves
// on the line: steady / darting / surging / circling), desc (>= 40 chars,
// shown in the field guide and on the catch card).

export const ZONES = [
  {
    id: 'sunlit', name: 'SUNLIT', top: 0, bottom: 100,
    water: '#3fa8a0', light: 1.0,
    desc: 'Sunlit water, 0 to 100 metres. Warm light, quick fish, gentle fights. Every angler starts here, and every lure is tested here first.',
    unlock: 'Open from the first cast. No boss needed.',
  },
  {
    id: 'twilight', name: 'TWILIGHT', top: 100, bottom: 300,
    water: '#2f8f96', light: 0.85,
    desc: 'Twilight water, 100 to 300 metres. The sun is a rumour here and the fish glow back. Fights get longer and the line matters more.',
    unlock: 'Win the Sunlit boss GOLDFIN REGENT to dive here.',
  },
  {
    id: 'midnight', name: 'MIDNIGHT', top: 300, bottom: 1200,
    water: '#2a7d8c', light: 0.7,
    desc: 'Midnight water, 300 metres and deeper. No sun has ever reached this floor. Only lure light works here, and the bosses own the dark.',
    unlock: 'Win the Twilight boss LANTERN LEVIATHAN to dive here.',
  },
];

export const SPECIES = [
  // ---- SUNLIT 0-100m (6) ----
  { id: 'sunperch', name: 'Sunperch', zone: 'sunlit', depthMin: 5, depthMax: 40,
    kgMin: 0.4, kgMax: 2.1, value: 90, rarity: 1, lure: 'amber', pattern: 'steady',
    desc: 'A flat orange perch that suns itself on the reef edge. Quick to bite, quicker to forgive a slack line.',
    behaviour: 'Suns itself on the reef edge and bites the moment the lure stops moving.', bestTime: 'Morning, first light',
    habitat: 'Reef edge, sunlit ledges.' },
  { id: 'glasskip', name: 'Glasskip', zone: 'sunlit', depthMin: 10, depthMax: 60,
    kgMin: 0.3, kgMax: 1.4, value: 110, rarity: 1, lure: 'amber', pattern: 'darting',
    desc: 'A see-through skipper that darts in threes. Watch the third dart: that is when it takes the hook.',
    behaviour: 'Darts in threes and takes the hook on the third dart, never the first.', bestTime: 'Midday, flat water',
    habitat: 'Open sunlit water, surface film.' },
  { id: 'reefdrummer', name: 'Reef Drummer', zone: 'sunlit', depthMin: 20, depthMax: 80,
    kgMin: 1.2, kgMax: 4.8, value: 140, rarity: 2, lure: 'amber', pattern: 'surging',
    desc: 'It drums against the reef to warn its school. A strong first surge, then it sulks and lets you reel.',
    behaviour: 'Surges hard once, then sulks on the bottom while it decides.', bestTime: 'Afternoon, rising tide',
    habitat: 'Reef hollows and drum caves.' },
  { id: 'coralwrasse', name: 'Coral Wrasse', zone: 'sunlit', depthMin: 15, depthMax: 70,
    kgMin: 0.8, kgMax: 3.2, value: 160, rarity: 2, lure: 'cyan', pattern: 'circling',
    desc: 'A wrasse that changes colour with its mood. It circles the lure twice before deciding, every single time.',
    behaviour: 'Circles the lure twice, changes colour with its mood, then commits.', bestTime: 'Morning, clear water',
    habitat: 'Coral heads, colour-shifting cover.' },
  { id: 'tidefox', name: 'Tidefox', zone: 'sunlit', depthMin: 30, depthMax: 95,
    kgMin: 2.0, kgMax: 6.5, value: 210, rarity: 3, lure: 'cyan', pattern: 'darting',
    desc: 'A sly fox of a fish with a tail like a banner. It steals bait and tests whether the angler is awake.',
    behaviour: 'Fakes two bites, steals bait, and tests whether the angler is awake.', bestTime: 'Dusk, low light',
    habitat: 'Tide channels and bait drifts.' },
  { id: 'goldfin', name: 'Goldfin Regent', zone: 'sunlit', depthMin: 50, depthMax: 100,
    kgMin: 4.0, kgMax: 11.0, value: 320, rarity: 4, lure: 'amber', pattern: 'surging',
    desc: 'The Sunlit boss-fish, crowned in gold fin. Beat it in three phases and the Twilight water opens below.',
    behaviour: 'Patrols the reef edge in a slow crown circuit and surges at gold hour.', bestTime: 'Gold hour, sunset',
    habitat: 'Reef crown, gold hour patrol.' },
  // ---- TWILIGHT 100-300m (7) ----
  { id: 'glowmoth', name: 'Glowmoth Fish', zone: 'twilight', depthMin: 110, depthMax: 180,
    kgMin: 0.5, kgMax: 2.4, value: 180, rarity: 2, lure: 'cyan', pattern: 'steady',
    desc: 'A moth that traded wings for fins and light for dust. It drifts toward any glow and never looks back.',
    behaviour: 'Drifts toward any glow and never looks back, even at a hook.', bestTime: 'Night, new moon',
    habitat: 'Twilight drift, any glow.' },
  { id: 'lanternjaw', name: 'Lanternjaw', zone: 'twilight', depthMin: 130, depthMax: 220,
    kgMin: 1.5, kgMax: 5.5, value: 240, rarity: 2, lure: 'cyan', pattern: 'darting',
    desc: 'Its jaw hangs a lantern that swings when it turns. Follow the lantern, not the body, to read its run.',
    behaviour: 'Swings its jaw lantern wide before every dart; follow the lantern.', bestTime: 'Night, still water',
    habitat: 'Twilight rock ledges.' },
  { id: 'inkribbon', name: 'Ink Ribbon', zone: 'twilight', depthMin: 150, depthMax: 260,
    kgMin: 0.9, kgMax: 3.8, value: 260, rarity: 3, lure: 'magenta', pattern: 'circling',
    desc: 'A ribbon of ink that writes its escape in the water. It circles wide and then cuts straight for the rocks.',
    behaviour: 'Circles wide, then cuts straight for the rocks in one black line.', bestTime: 'Night, after rain',
    habitat: 'Twilight open water, rock edges.' },
  { id: 'mirrorscale', name: 'Mirrorscale', zone: 'twilight', depthMin: 180, depthMax: 280,
    kgMin: 2.2, kgMax: 7.0, value: 300, rarity: 3, lure: 'cyan', pattern: 'surging',
    desc: 'Every scale is a small mirror. It flashes the lure light back at you and vanishes between flashes.',
    behaviour: 'Flashes the lure light back and vanishes between flashes.', bestTime: 'Night, full moon',
    habitat: 'Twilight flash zones.' },
  { id: 'thornfin', name: 'Thornfin', zone: 'twilight', depthMin: 200, depthMax: 300,
    kgMin: 3.0, kgMax: 9.0, value: 380, rarity: 4, lure: 'magenta', pattern: 'surging',
    desc: 'A fin full of thorns and a temper to match. It is also the crafting heart of the Thornlight lure.',
    behaviour: 'Holds the reef wall and charges anything that glows magenta.', bestTime: 'Night, cold current',
    habitat: 'Twilight reef wall.' },
  { id: 'duskray', name: 'Dusk Ray', zone: 'twilight', depthMin: 160, depthMax: 290,
    kgMin: 5.0, kgMax: 14.0, value: 420, rarity: 4, lure: 'magenta', pattern: 'steady',
    desc: 'A wide ray that flies more than it swims. It pulls flat and steady, like towing a kite through water.',
    behaviour: 'Flies flat and steady like a kite; no tricks, only weight.', bestTime: 'Dusk, slack tide',
    habitat: 'Twilight sand flats.' },
  { id: 'lanternleviathan', name: 'Lantern Leviathan', zone: 'twilight', depthMin: 240, depthMax: 300,
    kgMin: 18.0, kgMax: 42.0, value: 650, rarity: 5, lure: 'cyan', pattern: 'surging',
    desc: 'The Twilight boss, a leviathan with a lighthouse for a head. Beat it in three phases and the Midnight floor opens.',
    behaviour: 'Sweeps its beam across the dark and lunges when the lantern dims.', bestTime: 'Deep night, 240m+',
    habitat: 'Twilight floor, lighthouse rock.' },
  // ---- MIDNIGHT 300m+ (7) ----
  { id: 'voidguppy', name: 'Void Guppy', zone: 'midnight', depthMin: 310, depthMax: 500,
    kgMin: 0.2, kgMax: 1.1, value: 300, rarity: 2, lure: 'green', pattern: 'darting',
    desc: 'Tiny, black and fearless. It lives where nothing should live and bites lures ten times its size.',
    behaviour: 'Bites lures ten times its size, fearless in water nothing should live in.', bestTime: 'Any hour, trench floor',
    habitat: 'Trench floor, cold seeps.' },
  { id: 'boneeel', name: 'Bone Eel', zone: 'midnight', depthMin: 350, depthMax: 700,
    kgMin: 2.5, kgMax: 8.0, value: 480, rarity: 3, lure: 'magenta', pattern: 'circling',
    desc: 'An eel like a spine that learned to swim. It knots itself around the line and dares you to untangle it.',
    behaviour: 'Knots itself around the line and waits for the knot to win.', bestTime: 'Night, cold seep',
    habitat: 'Midnight spine reefs.' },
  { id: 'abyssalowl', name: 'Abyssal Owl', zone: 'midnight', depthMin: 400, depthMax: 800,
    kgMin: 3.5, kgMax: 10.0, value: 540, rarity: 3, lure: 'green', pattern: 'steady',
    desc: 'An owl-fish with eyes like portholes. It watches the lure for a long time before it ever moves.',
    behaviour: 'Watches the lure for a long time with porthole eyes before it moves.', bestTime: 'Night, still trench',
    habitat: 'Midnight still water, trench walls.' },
  { id: 'glassfang', name: 'Glassfang', zone: 'midnight', depthMin: 500, depthMax: 900,
    kgMin: 6.0, kgMax: 16.0, value: 620, rarity: 4, lure: 'magenta', pattern: 'darting',
    desc: 'Teeth of glass, body of smoke. It strikes from the dark and is gone before the splash settles.',
    behaviour: 'Strikes from smoke and is gone before the splash settles.', bestTime: 'Night, smoke vents',
    habitat: 'Midnight smoke vents.' },
  { id: 'voidspore', name: 'Voidspore', zone: 'midnight', depthMin: 600, depthMax: 1000,
    kgMin: 1.0, kgMax: 4.0, value: 700, rarity: 4, lure: 'green', pattern: 'circling',
    desc: 'A drifting spore-fish that seeds the trench floor. It is the crafting heart of the Voidspore lure.',
    behaviour: 'Drifts with the current, seeding the trench floor as it goes.', bestTime: 'Any hour, spore bloom',
    habitat: 'Midnight spore blooms.' },
  { id: 'trenchwhale', name: 'Trench Whale', zone: 'midnight', depthMin: 800, depthMax: 1200,
    kgMin: 60.0, kgMax: 140.0, value: 900, rarity: 5, lure: 'green', pattern: 'steady',
    desc: 'A small whale for a whale, a mountain for a fish. It pulls like a tide going out and never hurries.',
    behaviour: 'Pulls like a tide going out and never hurries, not once.', bestTime: 'Dawn, trench mouth',
    habitat: 'Trench mouth, deep current.' },
  { id: 'vantablackmaw', name: 'Vantablack Maw', zone: 'midnight', depthMin: 900, depthMax: 1200,
    kgMin: 90.0, kgMax: 312.0, value: 1200, rarity: 5, lure: 'magenta', pattern: 'surging',
    desc: 'The Midnight boss and the tournament final: a maw blacker than the water around it, ringed in thorn light.',
    behaviour: 'Approaches in total darkness, ringed in thorn light, and opens the maw.', bestTime: 'Grand final, 900m',
    habitat: 'Midnight floor, 900m, thorn ring.' },
];

// Lookups the world and the guide both use.
export function speciesById(id) {
  return SPECIES.find((s) => s.id === id) || null;
}

export function speciesInZone(zoneId) {
  return SPECIES.filter((s) => s.zone === zoneId);
}

export function zoneById(zoneId) {
  return ZONES.find((z) => z.id === zoneId) || ZONES[0];
}

// Rarity stars as text, shown in the guide and on catch cards.
export function rarityStars(rarity) {
  return '★'.repeat(rarity) + '☆'.repeat(5 - rarity);
}

// Count line for the cover and the guide header: 20 species, 3 zones.
export const SPECIES_COUNT = SPECIES.length; // 20
export const ZONE_COUNT = ZONES.length; // 3
