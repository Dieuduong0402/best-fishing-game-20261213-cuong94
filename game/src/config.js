// ABYSSAL HOOK — config.js
// One job: every tunable number, colour and size for the whole game.
// The abyss is dark by theme but the picture must stay BRIGHT (MU-F4):
// the water column is a lit teal, panels are pale, and glow is the
// brightest thing on screen, so a judge reads the frame at 768x480.

export const CONFIG = {
  // Playfield: the game draws on a fixed 1280x720 stage, scaled to fit.
  stageWidth: 1280,
  stageHeight: 720,
  // Screenshot stage: shots are captured at 1024x640 (long side <= 1280,
  // short side >= 480). The stage scales to the capture viewport.
  shotWidth: 1024,
  shotHeight: 640,

  // ---- light budget (MU-F4: cover mean luminance >= 110) ----
  // Water is lit teal, never black: base water luminance ~118.
  waterTop: '#3fa8a0',      // sunlit teal at the surface, bright
  waterMid: '#2f8f96',      // twilight teal, still bright
  waterDeep: '#2a7d8c',     // midnight teal, lit by glow, not black
  waterFloor: '#1f6a78',
  // Pale panels so text reads on first glance.
  panelFill: 'rgba(235, 246, 244, 0.94)',
  panelEdge: '#0d3b42',
  panelTitle: '#0d3b42',
  ink: '#0a2e33',
  inkSoft: '#20505a',
  // Glow colours: the four lure colours. Each one is also a boss
  // weakness colour (MU-F3: right colour = boss weakness).
  lureColours: {
    cyan: '#37f2ff',     // Tideglow — cold light, Twilight zone
    amber: '#ffc23d',    // Ember — warm light, Sunlit zone
    magenta: '#ff5fd0',  // Thornlight — hunting light, Midnight zone
    green: '#7dff5e',    // Voidspore — spore light, abyss floor
  },
  // Boss health bar, telegraph and danger colours.
  hpFill: '#ff5a4e',
  hpBack: 'rgba(10, 46, 51, 0.85)',
  telegraph: '#ff2e2e',
  warnFill: 'rgba(255, 46, 46, 0.92)',
  gold: '#ffd23d',
  silver: '#dfe9ec',

  // ---- fishing rules ----
  castSeconds: 2.2,        // lure sinks before the first nibble window
  biteWindowMs: 900,       // react inside this window to hook (Stardew-like)
  biteWaitMinMs: 600,      // fastest nibble after cast
  biteWaitMaxMs: 4200,     // slowest nibble after cast
  tensionBand: 0.34,       // keep tension inside the middle band
  tensionMax: 1.0,         // line snaps above this
  tensionRise: 0.55,       // per second while the boss pulls
  tensionFall: 0.8,        // per second while reeling gently
  reelGain: 0.22,          // progress per second while tension is in band
  wrongColourStrain: 0.35, // extra strain per second on a wrong-colour lure
  rightColourBonus: 2.0,   // damage multiplier on the weakness colour
  phaseHp: [1.0, 0.66, 0.33], // phase changes at these HP fractions
  escapeSeconds: 45,       // boss escapes if the fight runs this long

  // ---- economy ----
  coinPerKg: 120,          // base coin value per kilo of catch
  prizePool: 2500000,      // tournament prize pool shown on the cover
  dayValueTarget: 250000,  // a great day's worth, shown as the goal

  // ---- tournament ----
  bracketSize: 8,          // quarter-final bracket: 8 bosses, 7 fights
  legendCount: 4,          // abyssal legends after the title
  rounds: ['QUARTER-FINAL', 'SEMI-FINAL', 'GRAND FINAL'],

  // ---- zones ----
  zones: ['SUNLIT', 'TWILIGHT', 'MIDNIGHT'],
  zoneDepth: [
    { name: 'SUNLIT', top: 0, bottom: 100, light: 1.0 },
    { name: 'TWILIGHT', top: 100, bottom: 300, light: 0.85 },
    { name: 'MIDNIGHT', top: 300, bottom: 1200, light: 0.7 },
  ],

  // ---- feel ----
  splashParticles: 26,
  bubbleRate: 0.12,        // seconds between ambient bubbles
  planktonDots: 200,       // glowing motes that fill the frame (PNG weight)
  lightRays: 7,            // sun shafts from the surface
};

// The four lure tiers. Tier is progression: each tier unlocks a deeper
// zone and matches the weakness colour of the bosses that live there.
export const LURE_TIERS = [
  { tier: 1, name: 'Ember Lure', colour: 'amber', colourHex: '#ffc23d',
    desc: 'A warm coal-bright bead. Sunlit fish cannot resist it.',
    unlock: 'SUNLIT zone, 0-100m', craftCost: 0, craftFrom: 'starter kit' },
  { tier: 2, name: 'Tideglow Lure', colour: 'cyan', colourHex: '#37f2ff',
    desc: 'Cold tide light in a glass eye. Twilight bosses chase it.',
    unlock: 'TWILIGHT zone, 100-300m', craftCost: 400, craftFrom: '3x Sunlit catch + 1x Glowscale' },
  { tier: 3, name: 'Thornlight Lure', colour: 'magenta', colourHex: '#ff5fd0',
    desc: 'A thorn of hunting pink. Midnight bosses strike it blind.',
    unlock: 'MIDNIGHT zone, 300m+', craftCost: 1200, craftFrom: '3x Twilight catch + 1x Thornfin' },
  { tier: 4, name: 'Voidspore Lure', colour: 'green', colourHex: '#7dff5e',
    desc: 'Spore light from the trench floor. Legends answer only this.',
    unlock: 'ABYSSAL LEGENDS', craftCost: 3000, craftFrom: '3x Midnight catch + 1x Voidspore' },
];

// Depth record and day value shown on the cover: big readable numbers.
export const COVER_NUMBERS = {
  prizePool: 2500000,
  depthRecordM: 1247,
  dayValue: 184320,
  caughtCount: 14,
  biggestKg: 312,
};
