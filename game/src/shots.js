// ABYSSAL HOOK — shots.js
// One job: staged screenshots from the real rules, never hand-placed.
// ?shot=cover|fight|zones|bracket&seed=N builds the scene through
// demoWorld (the same world play uses), draws it twice, and sets
// window.__shotReady so the capture script knows the frame is final.
// Same seed = same frame. No compositing, no editing, no borrowed art.
//
// Shots (4, first by name is the cover):
//   1-cover.png — ?shot=cover   — Vantablack Maw phase 2, magenta lure in
//                                  its mouth, phase bar + telegraph + depth
//                                  gauge + prize pool + log. All 5 C1.
//   2-fight.png — ?shot=fight   — Lantern Leviathan phase 3, cyan lure,
//                                  tension band + bite cue + depth 268m.
//   3-zones.png — ?shot=zones   — depth zone select: 3 zones x species.
//   4-bracket.png — ?shot=bracket — tournament bracket + prize split + log.

import { demoWorld } from './abyssWorld.js';
import { drawGame } from './abyssRender.js';
import { CONFIG } from './config.js';

export const SHOT_SCENES = {
  cover: { seed: 7, scene: 'cover', file: '1-cover.png' },
  fight: { seed: 13, scene: 'fight', file: '2-fight.png' },
  zones: { seed: 11, scene: 'zones', file: '3-zones.png' },
  bracket: { seed: 7, scene: 'bracket', file: '4-bracket.png' },
};

// Read the scene from the URL: ?shot=cover&seed=7 (seed optional).
export function shotFromUrl(url) {
  const q = new URL(url, 'http://localhost').searchParams;
  const name = q.get('shot');
  if (!name || !SHOT_SCENES[name]) return null;
  const base = SHOT_SCENES[name];
  const seed = Number(q.get('seed') || base.seed);
  return { ...base, seed, name };
}

// Stage + draw a shot twice (the starter's rule: draw twice, then
// signal ready). Returns the world, for the main loop to keep.
export function stageShot(ctx, name, seed) {
  const base = SHOT_SCENES[name];
  const world = demoWorld(seed || base.seed, base.scene);
  // Let the water settle: advance the clock so bubbles, plankton and
  // sonar are mid-motion, the way a played frame looks.
  world.time = 6.5;
  drawGame(ctx, world);
  drawGame(ctx, world);
  if (typeof window !== 'undefined') window.__shotReady = true;
  return world;
}

// Shot list for shots.json: the four files, in cover order.
export const SHOT_LIST = Object.values(SHOT_SCENES).map((s) => s.file);
