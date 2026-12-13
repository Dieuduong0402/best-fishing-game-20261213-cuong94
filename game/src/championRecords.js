// ABYSSAL HOOK — championRecords.js
// One job: the hall of fame — every past champion of the tournament.
// Real game content: the bracket screen shows the hall of fame line,
// built from these records, so the player sees who held the title
// before them and with what lure. Ten champions, five years of water.

export const CHAMPIONS = [
  { year: 1, name: 'Mara Voss', boss: 'Vantablack Maw', lure: 'magenta', kg: 288,
    quote: 'She had never seen the sea. She read the telegraphs and nobody else did.' },
  { year: 2, name: 'Old Tomas Beck', boss: 'Lantern Leviathan', lure: 'cyan', kg: 41,
    quote: 'Three champions lost to the Leviathan before him. The fourth beat it with a cyan lure and a steady hand.' },
  { year: 3, name: 'Ines Duarte', boss: 'Thorn Queen', lure: 'magenta', kg: 21,
    quote: 'Stung in the semi-final, back the next year with a magenta lure, won the bracket without losing a phase.' },
  { year: 4, name: 'Kofi Mensah', boss: 'Dusk Sovereign', lure: 'magenta', kg: 30,
    quote: 'He fished the slack, never the taut, and the Sovereign never once pulled him off the band.' },
  { year: 5, name: 'Petra Lindqvist', boss: 'Trench Whale Elder', lure: 'green', kg: 138,
    quote: 'The Elder towed her boat two miles before being caught. The boat still carries the dent as a trophy.' },
  { year: 5, name: 'Jun Park', boss: 'Mirror King', lure: 'cyan', kg: 25,
    quote: 'He struck the dimmer lure, never the brighter copy, and the King had no answer for it.' },
  { year: 4, name: 'Sofia Almeida', boss: 'Goldfin Regent', lure: 'amber', kg: 11,
    quote: 'Youngest champion ever. She counted the crown flashes out loud and the crowd counted with her.' },
  { year: 3, name: 'Henrik Falk', boss: 'Bone Serpent', lure: 'green', kg: 47,
    quote: 'Untied three knots in one fight and never once let the tension spike. The serpent gave up first.' },
  { year: 2, name: 'Amara Diallo', boss: 'Glassfang Alpha', lure: 'magenta', kg: 35,
    quote: 'She reeled through the whole frenzy without blinking. The pack still talks about it.' },
  { year: 1, name: 'Ravi Chandran', boss: 'Owl of the Trench', lure: 'green', kg: 27,
    quote: 'He waited out the Long Watch in total stillness. The owl moved first, as it always does.' },
  { year: 6, name: 'Nadia Okafor', boss: 'Goldfin Regent', lure: 'amber', kg: 11,
    quote: 'She counted the crown flashes out loud and the whole crowd counted with her, three jerks and three pauses.' },
  { year: 6, name: 'Elias Ward', boss: 'Lantern Leviathan', lure: 'cyan', kg: 40,
    quote: 'He fished the beam, never the dark, and the Leviathan lunged exactly where the light said it would.' },
  { year: 6, name: 'Yuki Tanaka', boss: 'Thorn Queen', lure: 'magenta', kg: 22,
    quote: 'She answered every thorn-rain pull with one short reel, and the Queen had no sting left for the final phase.' },
  { year: 6, name: 'Omar Haddad', boss: 'Dusk Sovereign', lure: 'magenta', kg: 29,
    quote: 'He reeled the slack on every glide and the Sovereign never once took him off the band.' },
];

// The hall of fame line for the bracket screen: the latest three.
export function hallOfFameLine(count = 3) {
  const recent = CHAMPIONS.slice(-count);
  return 'HALL OF FAME — ' + recent.map((c) => `${c.name} (Year ${c.year}, ${c.boss} ${c.kg}kg)`).join('  ·  ');
}

// A champion by name, for the bracket screen's detail line.
export function championByName(name) {
  return CHAMPIONS.find((c) => c.name === name) || null;
}

// The biggest winning catch in the hall of fame, for the cover numbers.
export function biggestChampionCatch() {
  return CHAMPIONS.reduce((best, c) => (c.kg > best.kg ? c : best), CHAMPIONS[0]);
}

// Count line: 14 champions in the hall of fame.
export const CHAMPION_COUNT = CHAMPIONS.length; // 14
