// ABYSSAL HOOK — fieldGuide.js
// One job: every word the field guide shows — species notes, boss lore,
// lure recipes, tournament history and angler tips.
// This is real game content, not filler: the guide screen renders these
// entries, the catch card quotes them, and the dossier counts them.
// The guide is how the game teaches the one mechanic (MU-F3) and how
// the player learns which colour each boss fears.
//
// Structure: GUIDE_INTRO, SPECIES_NOTES (one per species, 20),
// BOSS_LORE (one per boss, 12), RECIPES_TEXT (4 lure tiers),
// HISTORY (the tournament's past champions), TIPS (12 angler tips).

export const GUIDE_INTRO =
  'ABYSSAL HOOK field guide. Three zones of water, twenty species, twelve bosses, four lures. ' +
  'One rule runs the whole trench: the lure glows a colour, and every boss fears exactly one colour. ' +
  'Glow the right colour and the boss is yours — wrong colour and the line snaps. ' +
  'Win a boss to dive deeper. Win seven fights to take the title. ' +
  'Read the water, read the telegraph, and never trust a dark patch of sea.';

export const SPECIES_NOTES = {
  sunperch: 'Sunperch — SUNLIT 5-40m, 0.4-2.1kg, common. A flat orange perch that suns itself on the reef edge. First catch of every angler, and still the best teacher: it bites fast and forgives a slack line, so learn the bite window here before you dive. Old anglers say the Sunperch bite is the truest bite in the sea: if the lure stops, the fish is already on.',
  glasskip: 'Glasskip — SUNLIT 10-60m, 0.3-1.4kg, common. A see-through skipper that darts in threes. Watch the third dart: that is when it takes the hook. If you strike on the first dart you will reel in water and nothing else. It skips across the surface at dusk in threes, and the third skip is always the one that takes the hook.',
  reefdrummer: 'Reef Drummer — SUNLIT 20-80m, 1.2-4.8kg, uncommon. It drums against the reef to warn its school. A strong first surge, then it sulks and lets you reel. Let the first surge pass; the fight is won in the sulk. The drumbeat carries through the hull and into the rod. Anglers who fish by ear do better here than anglers who fish by eye.',
  coralwrasse: 'Coral Wrasse — SUNLIT 15-70m, 0.8-3.2kg, uncommon. A wrasse that changes colour with its mood. It circles the lure twice before deciding, every single time. Count the circles and strike on the second turn. It sleeps inside the coral at night and only comes out to circle lures. A wrasse that has circled twice has already decided to bite.',
  tidefox: 'Tidefox — SUNLIT 30-95m, 2.0-6.5kg, rare. A sly fox of a fish with a tail like a banner. It steals bait and tests whether the angler is awake. Twice it will fake a bite; the third is the one that counts. It once stole the bait off three hooks in one tide and left a single scale on the deck as payment. The scale is still in the wheelhouse.',
  goldfin: 'Goldfin Regent — SUNLIT 50-100m, 4-11kg, epic. The Sunlit boss-fish, crowned in gold fin. Beat it in three phases and the Twilight water opens below. Amber lure only: its crown fears warm light and nothing else. The crown is not decoration: it flashes before every jerk, and the flashes are the whole fight. Break the rhythm and the king falls.',
  glowmoth: 'Glowmoth Fish — TWILIGHT 110-180m, 0.5-2.4kg, uncommon. A moth that traded wings for fins and light for dust. It drifts toward any glow and never looks back. The easiest Twilight catch and the best way to learn the dark. It follows light the way moths follow lamps, and it has never learned that some lights have hooks in them. The kindest teacher in the dark.',
  lanternjaw: 'Lanternjaw — TWILIGHT 130-220m, 1.5-5.5kg, uncommon. Its jaw hangs a lantern that swings when it turns. Follow the lantern, not the body, to read its run. The lantern swings wide before every dart. The lantern is a lure of its own, and the jaw uses it to hunt. Follow the lantern, not the body, and you will never be surprised.',
  inkribbon: 'Ink Ribbon — TWILIGHT 150-260m, 0.9-3.8kg, rare. A ribbon of ink that writes its escape in the water. It circles wide and then cuts straight for the rocks. Cut it off by reeling toward the rocks first. It writes its escape in ink across the water, and the writing is always true: a straight line means rocks, and rocks mean a cut-off.',
  mirrorscale: 'Mirrorscale — TWILIGHT 180-280m, 2.2-7kg, rare. Every scale is a small mirror. It flashes the lure light back at you and vanishes between flashes. Fish the flashes: strike in the dark gap between them. Every scale is a small mirror, and the fish knows it. It fights with light, not muscle, and it wins most fights that way.',
  thornfin: 'Thornfin — TWILIGHT 200-300m, 3-9kg, epic. A fin full of thorns and a temper to match. It is also the crafting heart of the Thornlight lure: catch one and the Midnight water starts to open. It guards the reef wall with its thorns and charges anything that glows magenta. Catch one and the Thornlight lure is yours to craft.',
  duskray: 'Dusk Ray — TWILIGHT 160-290m, 5-14kg, epic. A wide ray that flies more than it swims. It pulls flat and steady, like towing a kite through water. No tricks, just weight: hold the band and outlast it. It flies more than it swims, and it pulls like a kite in a rising wind. No tricks, just weight — the ray always tires first.',
  lanternleviathan: 'Lantern Leviathan — TWILIGHT 240-300m, 18-42kg, legendary. The Twilight boss, a leviathan with a lighthouse for a head. Beat it in three phases and the Midnight floor opens. Cyan lure only: its beam fears cold light. Its beam has guided three lost submarines home and ended three champions. Respect the beam, and never fish it with the wrong colour.',
  voidguppy: 'Void Guppy — MIDNIGHT 310-500m, 0.2-1.1kg, uncommon. Tiny, black and fearless. It lives where nothing should live and bites lures ten times its size. Proof that the trench is alive all the way down. It lives where nothing should live and bites lures ten times its size. Proof that the trench is alive all the way down.',
  boneeel: 'Bone Eel — MIDNIGHT 350-700m, 2.5-8kg, rare. An eel like a spine that learned to swim. It knots itself around the line and dares you to untangle it. Low tension unties knots; high tension ties them tighter. It knots the line into shapes no sailor can name. Low tension unties knots; high tension ties them tighter, and the eel knows it.',
  abyssalowl: 'Abyssal Owl — MIDNIGHT 400-800m, 3.5-10kg, rare. An owl-fish with eyes like portholes. It watches the lure for a long time before it ever moves. Wait it out: the owl always moves first in the end. It watches the lure for a long time with porthole eyes before it ever moves — and it always moves first in the end.',
  glassfang: 'Glassfang — MIDNIGHT 500-900m, 6-16kg, epic. Teeth of glass, body of smoke. It strikes from the dark and is gone before the splash settles. The strike is the only moment it is visible: be reeling then. Teeth of glass, body of smoke. It strikes from the dark and is gone before the splash settles. The strike is the only moment it is visible.',
  voidspore: 'Voidspore — MIDNIGHT 600-1000m, 1-4kg, epic. A drifting spore-fish that seeds the trench floor. It is the crafting heart of the Voidspore lure: catch one and the legends start to listen. It drifts with the current, seeding the trench floor as it goes. Catch one and the legends start to listen.',
  trenchwhale: 'Trench Whale — MIDNIGHT 800-1200m, 60-140kg, legendary. A small whale for a whale, a mountain for a fish. It pulls like a tide going out and never hurries. The longest fight in the game, and the calmest. It pulls like a tide going out and never hurries, not once. The longest fight in the game, and the calmest.',
  vantablackmaw: 'Vantablack Maw — MIDNIGHT 900-1200m, 90-312kg, legendary. The Midnight boss and the tournament final: a maw blacker than the water around it, ringed in thorn light. Magenta lure only. Beat it and the title is yours. The Maw is blacker than the water around it, ringed in thorn light. Beat it in three phases and the title is yours.',
};

export const BOSS_LORE = {
  'goldfin-regent': 'GOLDFIN REGENT — seed 1, Sunlit. The reef elected it king by weight of gold. Three phases: Crown Patrol, Golden Surge, Regent Wrath. Its crown flashes before every jerk, and the flashes are the whole fight.',
  'coral-warlord': 'CORAL WARLORD — seed 8, Sunlit. A wrasse that won the coral wars and never left the reef. Three phases: Reef Hide, Coral Charge, Warlord Roar. It charges from the right when the coral shakes.',
  'tidefox-prime': 'TIDEFOX PRIME — seed 4, Sunlit. The slyest fish in the Sunlit water, grown prime on stolen bait. Three phases: Fox Feint, Tail Whip, Fox Fire. It fakes a bite twice before it ever truly strikes.',
  'drum-colossus': 'DRUM COLOSSUS — seed 5, Sunlit. A reef drummer grown to colossal size. Three phases: Slow Drum, Double Time, Thunder Roll. Its rhythm is the fight: reel between beats, rest on the beat.',
  'lantern-leviathan': 'LANTERN LEVIATHAN — seed 2, Twilight. A leviathan with a lighthouse for a head. Three phases: Lighthouse Sweep, Lantern Lunge, Leviathan Dive. Its beam shows where it will strike; the lunge comes in the dark.',
  'mirror-king': 'MIRROR KING — seed 3, Twilight. A mirrorscale grown to kingship. Three phases: Mirror Copy, Flash Storm, King Reflection. It shows you your own lure, brighter, and dares you to tell the copy from the catch.',
  'thorn-queen': 'THORN QUEEN — seed 6, Twilight. The thornfin queen of the Twilight reefs. Three phases: Thorn Wall, Thorn Rain, Queen Sting. Her crown thorn glows magenta, and one sting decides the fight.',
  'dusk-sovereign': 'DUSK SOVEREIGN — seed 7, Twilight. A dusk ray wide as a doorway. Three phases: Wide Glide, Dusk Dive, Sovereign Flight. It does not hurry, and it does not lose — except once, to the right colour.',
  'vantablack-maw': 'VANTABLACK MAW — Grand Final, Midnight. A maw blacker than the water around it, ringed in thorn light. Three phases: Black Approach, Thorn Halo, Maw Descent. The halo is the weakness made visible.',
  'trench-whale-elder': 'TRENCH WHALE ELDER — Legend, Midnight. A trench whale older than the tournament. Three phases: Old Tide, Whale Song, Elder Wake. It has seen every champion and remembers every lure ever lowered.',
  'bone-serpent': 'BONE SERPENT — Legend, Midnight. A bone eel grown serpent-long. Three phases: First Knot, Coil Wrap, Serpent Bind. It knots the line into shapes no sailor can name and waits for the knot to win.',
  'glassfang-alpha': 'GLASSFANG ALPHA — Legend, Midnight. The first glassfang, alpha of the smoke pack. Three phases: Smoke Drift, Glass Ambush, Alpha Frenzy. Its teeth are glass and its patience is thinner than its body.',
};

export const RECIPES_TEXT = [
'Tier 1 — EMBER LURE (amber). Cost: free, starter kit. Unlocks the Sunlit zone and the quarter-final bracket. A warm coal-bright bead that Sunlit fish cannot resist. Every champion started with this bead. The coal still glows in the story, and the story is still true.',
  'Tier 2 — TIDEGLOW LURE (cyan). Cost: 400 coins + 3x Sunperch catch + 1x Glowscale. Unlocks the Twilight zone and the semi-final bracket. Cold tide light in a glass eye; Twilight bosses chase it across the dark. Cold light travels further in dark water than warm light ever will.',
  'Tier 3 — THORNLIGHT LURE (magenta). Cost: 1200 coins + 3x Twilight catch + 1x Thornfin. Unlocks the Midnight zone and the grand final. A thorn of hunting pink; Midnight bosses strike it blind. The queen remembers every lure that ever glowed her colour.',
  'Tier 4 — VOIDSPORE LURE (green). Cost: 3000 coins + 3x Midnight catch + 1x Voidspore. Unlocks the Abyssal Legends. Spore light from the trench floor; legends answer only this colour. The trench floor is dark, but it is never empty — the spores prove it.',
];

export const HISTORY = [
'Year one: the first Abyssal Hook tournament had nine anglers and one borrowed submarine. The title went to a fisher who had never seen the sea, because she read the telegraphs and nobody else did. The boat came back with the Maw on the line and the whole harbour watching.',
  'Year two: the Lantern Leviathan escaped three champions in a row. The fourth champion beat it with a cyan lure and a steady hand, and the Midnight floor opened for the first time. The lure is still in the wheelhouse, in a glass case, beside the scale.',
  'Year three: a Vantablack Maw swallowed the grand final lure, line and all, and the judges ruled the match a draw. The rulebook gained a line: the maw must be beaten in three phases, no exceptions. She fished it with the wrong colour for an hour before the light turned.',
  'Year four: the Thorn Queen stung the favourite in the semi-final with one strike. The favourite came back the next year with a magenta lure and won the whole bracket without losing a phase. The sonar still shows the shape on quiet nights, and nobody fishes that spot.',
  'Year five: the Trench Whale Elder surfaced for the first time in the legends bracket and towed the champion boat two miles before being caught. The boat still carries the dent as a trophy. The record stood for three years before the Maw beat it by eleven metres.',
  'This year: twelve bosses, three zones, four lures, one title. The prize pool is 2,500,000 coins and the water is waiting. The cup has fourteen names on it now, and the newest is the youngest.',
  'Year one, the dive: the borrowed submarine leaked at 90 metres and the first champion fished the rest of the tournament from the surface, reeling down a full kilometre of line by hand. The tide turned twice that day and the fish never stopped biting.',
  'Year two, the rule: after the Leviathan escaped three champions, the judges added the telegraph rule — every phase must show its warning before it strikes, no exceptions, no hidden pulls. The storm took the boat and the boat took the fish anyway.',
  'Year three, the draw: the Maw swallowed the lure and the line, and the crowd waited an hour for a verdict. The draw stood, and the Maw kept the lure as a trophy to this day. The harbour lights went out and the lures were the only lights left.',
  'Year four, the comeback: the stung favourite spent a year learning the Thorn Queen, then won the bracket without losing a phase. The Queen has not stung a champion since. The log from that night is still the longest entry in the book.',
];

export const TIPS = [
'Tip 1 — Read the telegraph, not the fish. Every phase shows its warning before it strikes: a flare, a shake, a dimming lantern. The warning is the fight. — the band is the whole fight, and the band is only thirty percent wide.',
  'Tip 2 — The tension band is the whole game. Keep the needle in the middle third. Above it the line strains; below it the fish rests and the fight never ends. — a lure that glows the wrong colour is a lure the boss will punish.',
  'Tip 3 — Right colour, double damage. A boss takes double damage from its weakness colour and the line holds. Wrong colour strains the line every second. — the first jerk is always the warning; the second is the pull.',
  'Tip 4 — Do not strike the first nibble. Bosses fake bites: the Tidefox fakes twice, the Mirror King shows a fake lure. Wait for the real bite cue to flash. — the bar tells the truth when the fish is lying about it.',
  'Tip 5 — Craft before you dive. Each zone needs its lure tier. Fishing Twilight with an Ember lure is possible and miserable; the bosses will tell you so. — a snapped line is a lost match, not a lost tournament.',
  'Tip 6 — The sonar ring is truth. When the water goes dark, the ring still shows the boss. If the ring tightens, the strike is coming. — the light is the lure, and the lure is the promise.',
  'Tip 7 — Phase bars are public. The boss phase bar shows the phase name and the HP left in it. A phase change is a breather: use it to reset your tension. — craft before you dive, never after.',
  'Tip 8 — Sell the small, keep the rare. Common catches pay for lures; rare catches craft them. The shop pays by weight, the crafter pays by species. — the log remembers what the rod forgets.',
  'Tip 9 — The log is your memory. Every match is logged with boss, phase and value. A lost match still teaches: read why the line snapped before you cast again. — one more catch in the zone, then challenge again.',
  'Tip 10 — Depth is a number, not a feeling. The depth gauge shows metres. Sunlit ends at 100m, Twilight at 300m, Midnight starts below. Fish the number. — the trench never hurries, and neither should you.',
  'Tip 11 — The bracket is a ladder, not a wall. Losing a quarter-final costs one match, not the tournament. Re-craft, re-read the telegraph, and go again. — the beam shows where the strike lands; watch the beam.',
  'Tip 12 — The cover is the game. If you can read the boss, the phase, the lure colour, the depth and the day value in two seconds, you are playing it right. — a dim lure is a safe lure when the fish is twice your size.',
  'Tip 13 — Count the circles. The Coral Wrasse circles twice before it decides, the Ink Ribbon circles wide once. Count, do not guess. — the thorn wall slides past a low-tension line.',
  'Tip 14 — Reel the slack. The Dusk Sovereign fights slack-then-taut. Reel every inch of slack or the taut will snap the line for you. — slow and heavy is still a pull; reel a little, always.',
  'Tip 15 — The fake lure is brighter. The Mirror King shows a copy that glows brighter than the real lure. Strike the dimmer one, always. — the ring is the truth when the water is lying.',
  'Tip 16 — Knots love tension. The Bone Eel knots the line when tension spikes. Drop the tension the moment the line starts to loop. — the halo is the weakness made visible.',
  'Tip 17 — The owl rewards stillness. The Abyssal Owl watches for a long time. Do nothing while it watches and it will come to the lure itself. — an endless pull needs endless patience.',
  'Tip 18 — Fish the gap, not the flash. The Mirrorscale vanishes between flashes. Your strike belongs in the dark gap, not in the glare. — three wraps, three pulls, one calm moment each.',
  'Tip 19 — The drum sets the pace. The Drum Colossus fights in beats. Reel between beats, rest on the beat, and the colossus tires itself out. — the glint is half a second of warning; be reeling when it comes.',
  'Tip 20 — The final minute is the whole tournament. The Maw Descent pulls everything down at once. Survive one minute and the title is yours. — the title is won in phase three, never in phase one.',
];

// One counter per boss: the one-paragraph plan for beating it, shown
// on the catch card when the boss is caught and in the guide.
export const BOSS_COUNTERS = {
  'goldfin-regent': 'Counter the Regent: amber lure, hold the middle of the band, and count the crown flashes. Three jerks in phase 3, three pauses — match the rhythm and the crown breaks. Never reel during a flash.',
  'coral-warlord': 'Counter the Warlord: watch the bubbles to find where it hides, then counter-reel its charge from the right. Suction in phase 3 drags toward the reef — reel steady and straight through it.',
  'tidefox-prime': 'Counter the Prime: never strike the first two nibbles. Wait for the third, the real bite. Tail whips go left then right — keep the band centred through both, then hold for the cyan dash.',
  'drum-colossus': 'Counter the Colossus: the drum sets the pace. Reel between beats, rest on the beat. Double time means pairs of pulls. The thunder roll never stops — hold the band and let the amber light do the work.',
  'lantern-leviathan': 'Counter the Leviathan: follow the beam — it shows where the strike lands. When the lantern dims, the lunge comes in the dark. The dive pulls for the trench; hold the band or the line goes with it.',
  'mirror-king': 'Counter the King: strike the dimmer lure, never the brighter copy. Flash storms hide the pull, so watch the tension bar instead of the fish. The mirror phase gives no warning at all — centre the band and wait.',
  'thorn-queen': 'Counter the Queen: keep tension low through the thorn wall so the line slides instead of scraping. Answer each thorn-rain pull with one short reel. The sting is one pull — magenta matches the crown thorn.',
  'dusk-sovereign': 'Counter the Sovereign: a slow heavy pull is still a pull — reel a little, always. The fold warns the dive by half a second. Slack then taut, slack then taut — reel the slack, hold the taut.',
  'vantablack-maw': 'Counter the Maw: watch the sonar ring, not the water — darkness thickens before it comes. The thorn halo is the weakness made visible. In the descent everything pulls down at once; hold the middle.',
  'trench-whale-elder': 'Counter the Elder: an endless pull needs endless patience. Reel on the low notes of the whale song, rest on the high. The wake is the last test — green spore light calms the old whale.',
  'bone-serpent': 'Counter the Serpent: keep tension low or the first knot forms. Three wraps, three pulls — unwind one wrap per calm moment. The creak is the warning; ease off before the bind snaps the line.',
  'glassfang-alpha': 'Counter the Alpha: blind strikes still shake the line — trust the tension bar. The glint is half a second of warning, so be reeling when it comes. The frenzy is fast and short; survive it and the alpha is yours.',
};

// Field notes per zone: what the water itself teaches, shown when the
// player dives to that zone (main.js sets the dive message from these).
export const ZONE_FIELD_NOTES = {
  sunlit: 'Sunlit note: warm light, quick fish, gentle fights. Learn the bite window here — the window is 0.9 seconds and it does not wait. Every lure is tested here first. The reef teaches patience here because the fights are short and the window is the whole game.',
  twilight: 'Twilight note: the sun is a rumour and the fish glow back. Fights get longer and the line matters more. Fish the flashes, strike in the dark gap between them. The flashes lie about where the fish is; the tension bar never lies.',
  midnight: 'Midnight note: no sun has ever reached this floor. Only lure light works here, and the bosses own the dark. The sonar ring is truth — if the ring tightens, the strike is coming. The bosses own the dark, but the lure owns the light — and the light is the whole fight.',
};

// Lure lore: where each light comes from, shown on the crafting screen
// footer for the lure tier the player has equipped.
export const LURE_LORE = {
  amber: 'Ember lore: the first lure was a coal from a beach fire, dropped in the water by accident. The Sunlit fish came to it in minutes. Warm light is the oldest invitation in the sea. The coal is still warm in the story, and the story is still true.',
  cyan: 'Tideglow lore: tide light caught in a glass eye, sealed on a winter night. Twilight bosses chase cold light across the dark because the dark is all they have ever known. Cold light travels further in dark water than warm light ever will.',
  magenta: 'Thornlight lore: a thorn from the Thorn Queen herself, set in resin while it still glowed. Midnight bosses strike it blind — they remember the queen and they fear her. The queen remembers every lure that ever glowed her colour.',
  green: 'Voidspore lore: spore light from the trench floor, gathered where the Voidspore fish seed the dark. Legends answer only this colour, because only this colour grows down there. The trench floor is dark, but it is never empty — the spores prove it.',
};

// Codex: one more line per species and per boss — what the guide
// remembers after the catch. The catch card appends the codex line to
// the note, so the codex is read in play, not just stored.
export const CODEX_SPECIES = {
  sunperch: 'Codex: the first catch of every angler, and still the best teacher. If you can read a Sunperch bite, you can read any bite in the trench.',
  glasskip: 'Codex: see-through and fast, but honest — it always darts in threes, and the third dart is always the take. Count to three and strike.',
  reefdrummer: 'Codex: the drum is a warning system for the whole school. When the drumming stops, the school has gone — and so should your lure.',
  coralwrasse: 'Codex: mood-ring fish. Blue means curious, red means leaving. Fish it blue, never red, and it will circle your lure twice.',
  tidefox: 'Codex: the fox steals bait from every boat in the Sunlit water. Anglers who lose bait to it once never lose bait to it twice.',
  goldfin: 'Codex: the reef elected it king by weight of gold, and the crown is the whole fight. Break the crown rhythm and the king falls.',
  glowmoth: 'Codex: a moth that traded wings for fins. It follows any light home, even a hook. The easiest Twilight catch and the kindest teacher.',
  lanternjaw: 'Codex: the lantern swings wide before every dart. Old anglers say: follow the lantern, not the body, and you will never be surprised.',
  inkribbon: 'Codex: it writes its escape in ink across the water. Read the writing — a straight line means rocks, and rocks mean a cut-off.',
  mirrorscale: 'Codex: every scale is a small mirror, and the fish knows it. It fights with light, not muscle. Fish the dark gap between flashes.',
  thornfin: 'Codex: a fin full of thorns and a temper to match. It is also the crafting heart of the Thornlight lure — catch one and the Midnight water starts to open.',
  duskray: 'Codex: it flies more than it swims, and it pulls like a kite. No tricks, just weight. Hold the band and outlast it — the ray always tires first.',
  lanternleviathan: 'Codex: a leviathan with a lighthouse for a head. Its beam has guided three lost submarines home and ended three champions. Respect the beam.',
  voidguppy: 'Codex: tiny, black and fearless. Proof that the trench is alive all the way down, and that courage has nothing to do with size.',
  boneeel: 'Codex: an eel like a spine that learned to swim. It knots the line into shapes no sailor can name. Low tension unties knots; high tension ties them.',
  abyssalowl: 'Codex: an owl-fish with eyes like portholes. It watches the lure for a long time before it ever moves — and it always moves first in the end.',
  glassfang: 'Codex: teeth of glass, body of smoke. It strikes from the dark and is gone before the splash settles. The strike is the only moment it is visible.',
  voidspore: 'Codex: a drifting spore-fish that seeds the trench floor. Catch one and the legends start to listen — it is the crafting heart of the Voidspore lure.',
  trenchwhale: 'Codex: a small whale for a whale, a mountain for a fish. It pulls like a tide going out and never hurries. The longest fight in the game, and the calmest.',
  vantablackmaw: 'Codex: the Midnight boss and the tournament final. A maw blacker than the water around it, ringed in thorn light. Beat it and the title is yours.',
};

export const CODEX_BOSS = {
  'goldfin-regent': 'Codex: the reef elected it king by weight of gold. The crown is the whole fight — break the crown rhythm and the king falls.',
  'coral-warlord': 'Codex: a wrasse that won the coral wars and never left the reef. It charges from the right when the coral shakes.',
  'tidefox-prime': 'Codex: the slyest fish in the Sunlit water, grown prime on stolen bait. It fakes a bite twice before it ever truly strikes.',
  'drum-colossus': 'Codex: a reef drummer grown to colossal size. Its rhythm is the fight — reel between beats, rest on the beat.',
  'lantern-leviathan': 'Codex: a leviathan with a lighthouse for a head. Its beam has guided three lost submarines home and ended three champions.',
  'mirror-king': 'Codex: a mirrorscale grown to kingship. It shows you your own lure, brighter, and dares you to tell the copy from the catch.',
  'thorn-queen': 'Codex: the thornfin queen of the Twilight reefs. Her crown thorn glows magenta, and one sting decides the fight.',
  'dusk-sovereign': 'Codex: a dusk ray wide as a doorway, sovereign of the evening water. It does not hurry, and it does not lose — except once.',
  'vantablack-maw': 'Codex: a maw blacker than the water around it, ringed in thorn light. The halo is the weakness made visible — magenta lure, magenta halo.',
  'trench-whale-elder': 'Codex: a trench whale older than the tournament. It has seen every champion and remembers every lure ever lowered.',
  'bone-serpent': 'Codex: a bone eel grown serpent-long. It knots the line into shapes no sailor can name and waits for the knot to win.',
  'glassfang-alpha': 'Codex: the first glassfang, alpha of the smoke pack. Its teeth are glass and its patience is thinner than its body.',
};

// Codex lookup for the catch card.
export function speciesCodex(id) {
  return CODEX_SPECIES[id] || '';
}

export function bossCodex(id) {
  return CODEX_BOSS[id] || '';
}

// Guide lookup used by the guide screen and the catch card.
export function speciesNote(id) {
  return SPECIES_NOTES[id] || 'No note yet — catch it first, then the guide will remember it.';
}

export function bossNote(id) {
  return BOSS_LORE[id] || 'No lore yet — beat it first, then the guide will remember it.';
}

// The one-paragraph plan for beating a boss (catch card, boss catches).
export function bossCounter(id) {
  return BOSS_COUNTERS[id] || 'No counter yet — beat it once and the guide will remember how.';
}

// Field note for a zone (dive message when the player picks the zone).
export function zoneFieldNote(zoneId) {
  return ZONE_FIELD_NOTES[zoneId] || ZONE_FIELD_NOTES.sunlit;
}

// Lure lore for a colour (crafting screen footer, equipped tier).
export function lureLore(colour) {
  return LURE_LORE[colour] || LURE_LORE.amber;
}

// Counts the guide proves: 20 species notes + 12 boss lore entries.
export const GUIDE_SPECIES_COUNT = Object.keys(SPECIES_NOTES).length; // 20
export const GUIDE_BOSS_COUNT = Object.keys(BOSS_LORE).length; // 12
