// ABYSSAL HOOK — crewLog.js
// One job: the crew of the submersible ABYSSAL-1.
// Five people, five jobs, one boat. The fishing screen shows the crew
// names under the submersible, so the boat is never an empty machine.

export const CREW = [
  { name: 'Mara Voss', role: 'Captain', years: 12,
    bio: 'Captain Mara Voss has dived the trench eleven times and surfaced eleven times. She reads sonar the way other people read faces, and she has never once lost a boat. She won the first Abyssal Hook title with a lure she made from a beach coal.',
    station: 'Helm — holds the boat steady while the line is out.',
    saying: 'The boat goes where the sonar says, and the sonar never lies twice.' },
  { name: 'Tomas Beck', role: 'Sonar', years: 9,
    bio: 'Sonar operator Tomas Beck hears the trench before he sees it. He called the Lantern Leviathan’s lunge three seconds early in year two, and the crew still talks about it. He trusts the ring more than his own eyes.',
    station: 'Sonar — calls every telegraph before it shows.',
    saying: 'Trust the ring. Your eyes are for the surface.' },
  { name: 'Ines Duarte', role: 'Lurewright', years: 7,
    bio: 'Lurewright Ines Duarte crafts every lure the boat carries. She set the first Thornlight thorn in resin while it still glowed, and her hands still carry the pink stain. She says a lure is a promise, and a promise must glow.',
    station: 'Lure bench — crafts, repairs and matches colours.',
    saying: 'A lure is a promise, and a promise must glow.' },
  { name: 'Kofi Mensah', role: 'Linehand', years: 10,
    bio: 'Linehand Kofi Mensah has never snapped a line in ten years. He reels the slack on every glide and holds the band through every surge. The Dusk Sovereign once towed him across the deck and he laughed the whole way.',
    station: 'Reel — tension, band, and the long calm fights.',
    saying: 'Reel the slack, hold the band, laugh at the surge.' },
  { name: 'Petra Lindqvist', role: 'Dive lead', years: 8,
    bio: 'Dive lead Petra Lindqvist made the deepest dive ever, 1,180 metres, solo, and came back with the Trench Whale Elder on the line. Her boat still carries the dent as a trophy. She dives first and argues never.',
    station: 'Dive — picks the zone, calls the depth, goes first.',
    saying: 'I dive first. The trench can argue with the boat.' },
];

// Crew names for the submersible label on the fishing screen.
export function crewNames() {
  return CREW.map((c) => c.name.split(' ')[0]).join(' · ');
}

// The captain, for the journal byline.
export function captain() {
  return CREW[0];
}

// The lurewright's saying, for the shop receipt line.
export function lurewrightSaying() {
  return CREW.find((c) => c.role === 'Lurewright').saying;
}

// Count line: 5 crew on ABYSSAL-1.
export const CREW_COUNT = CREW.length; // 5
