// ABYSSAL HOOK — abyssWorld.js
// One job: the world — state, rules and numbers. No drawing here.
// Screens: title -> dive (pick a zone) -> fishing (cast, bite, fight)
// -> catch (weight, value, log) -> bracket / guide / craft.
// The fight is the game: tension in the band, phase bar, telegraph,
// and the one mechanic — lure colour vs boss weakness (MU-F3).

import { CONFIG, LURE_TIERS } from './config.js';
import { mulberry32, clamp, pick, intIn, floatIn } from './random.js';
import { SPECIES, speciesInZone, speciesById, ZONES } from './depthZones.js';
import { BOSSES, bossById, phaseAt } from './bossPhases.js';
import { RECIPES, colourMatch } from './lureCraft.js';
import { upgradeMults } from './shopCatalog.js';
import { newTournament, recordMatch, dayValue, demoTournament } from './tournament.js';

export const SCREENS = ['title', 'dive', 'fishing', 'catch', 'bracket', 'guide', 'craft', 'shop'];

// A fresh world. seed drives every random choice, so a shot with a
// seed is the same frame every time it is taken.
export function newWorld(seed = 7) {
  const rng = mulberry32(seed);
  return {
    seed,
    rng,
    screen: 'title',
    time: 0,
    // Submersible: the player's boat under the water.
    sub: { x: 180, y: 300, depthM: 342 },
    // Zone + lure the player is using now.
    zoneId: 'midnight',
    lureTier: 3,
    lureColour: 'magenta',
    // Economy + collection.
    coins: 1840,
    upgrades: {}, // shop upgrades owned (shopCatalog.js)
    catches: [],
    caughtIds: {},
    parts: { 'Sunperch catch': 3, Glowscale: 1, 'Twilight catch': 2, Thornfin: 1 },
    tournament: demoTournament(),
    // Fishing state machine: idle -> sinking -> waiting -> bite -> fight -> done.
    fish: { state: 'idle', timer: 0, biteAt: 0, tension: 0.3, progress: 0, hp: 1 },
    // Current target: a species or a boss.
    target: null,
    targetKind: null, // 'species' | 'boss'
    // Ambient life: bubbles + plankton, seeded positions.
    bubbles: [],
    plankton: [],
    // Last message shown on the log line.
    message: 'Welcome to the Abyssal Hook tournament.',
    // Fight narration for the log.
    fightLog: [],
  };
}

// Seed the ambient field: plankton motes + bubbles, all seeded. Counts are tuned so every shot stays under the 256 KiB cap.
export function seedAmbient(world) {
  const rng = world.rng;
  world.plankton = [];
  for (let i = 0; i < CONFIG.planktonDots; i++) {
    world.plankton.push({
      x: rng() * CONFIG.stageWidth,
      y: rng() * CONFIG.stageHeight,
      r: 0.8 + rng() * 2.2,
      tw: rng() * Math.PI * 2,
      hue: pick(rng, ['#7dffc9', '#37f2ff', '#ffe9a8', '#ff9ad5']),
    });
  }
  world.bubbles = [];
  for (let i = 0; i < 50; i++) {
    world.bubbles.push({
      x: 60 + rng() * (CONFIG.stageWidth - 120),
      y: rng() * CONFIG.stageHeight,
      r: 2 + rng() * 5,
      speed: 18 + rng() * 30,
    });
  }
  return world;
}

// Pick a target in a zone: a boss if the bracket says so, else a species.
export function pickTarget(world, zoneId, wantBoss = false) {
  if (wantBoss) {
    const bosses = BOSSES.filter((b) => b.zone === zoneId);
    const boss = bosses.length ? pick(world.rng, bosses) : BOSSES[0];
    return { kind: 'boss', data: boss };
  }
  const list = speciesInZone(zoneId);
  return { kind: 'species', data: pick(world.rng, list) };
}

// Cast the line: lure sinks, bite window is scheduled.
export function cast(world) {
  const t = world.target || pickTarget(world, world.zoneId, false);
  world.target = t.data;
  world.targetKind = t.kind;
  world.fish.state = 'sinking';
  world.fish.timer = world.time;
  const mults = upgradeMults(world);
  world.fish.biteAt = world.time + CONFIG.castSeconds + (floatIn(world.rng, CONFIG.biteWaitMinMs, CONFIG.biteWaitMaxMs) * mults.waitMult) / 1000;
  world.fish.tension = 0.3;
  world.fish.progress = 0;
  world.fish.hp = 1;
  world.message = `Cast ${LURE_TIERS[world.lureTier - 1].name} — ${world.target.name} is near...`;
  return world;
}

// The bite window: true only inside biteWindowMs after biteAt.
export function biteIsOpen(world) {
  const bonus = upgradeMults(world).biteBonusMs / 1000;
  return world.fish.state === 'waiting' && world.time >= world.fish.biteAt &&
    world.time <= world.fish.biteAt + (CONFIG.biteWindowMs / 1000 + bonus);
}

// Strike: hook the fish if the bite window is open.
export function strike(world) {
  if (world.fish.state === 'waiting' && biteIsOpen(world)) {
    world.fish.state = 'fight';
    world.fish.timer = 0;
    world.message = `HOOKED — ${world.target.name}! Keep tension in the band!`;
    return { hooked: true, why: 'bite window hit' };
  }
  if (world.fish.state === 'waiting') {
    world.fish.state = 'idle';
    world.message = 'Too early — the fish stole the bait. Cast again.';
    return { hooked: false, why: 'struck before the bite' };
  }
  return { hooked: false, why: 'nothing to strike' };
}

// One fight tick: tension, progress, phase, escape. dt in seconds.
// reeling: true while the player holds reel (mouse down / Space).
// Returns an event: null | 'phase' | 'caught' | 'snapped' | 'escaped'.
export function tickFight(world, dt, reeling) {
  const f = world.fish;
  if (f.state !== 'fight') return null;
  f.timer += dt;
  const boss = world.targetKind === 'boss' ? world.target : null;
  const pull = boss ? phaseAt(boss, f.hp).pull : 0.45;
  const matched = boss ? colourMatch(world.lureColour, boss.weakness) : true;
  // Tension: boss pulls it up, reeling gently brings it down, and a
  // wrong-colour lure strains the line every second (MU-F3).
  // Shop upgrades bend these numbers: gloves, steel line, long reel.
  const mults = upgradeMults(world);
  f.tension += pull * CONFIG.tensionRise * dt;
  if (reeling) f.tension -= CONFIG.tensionFall * mults.fallMult * dt;
  if (boss && !matched) f.tension += CONFIG.wrongColourStrain * mults.strainMult * dt;
  f.tension = clamp(f.tension, 0, 1.2);
  // Progress: only while tension sits inside the band.
  const bandLo = 0.5 - CONFIG.tensionBand / 2;
  const bandHi = 0.5 + CONFIG.tensionBand / 2;
  const inBand = f.tension >= bandLo && f.tension <= bandHi;
  if (inBand) {
    const dmg = boss ? (matched ? CONFIG.rightColourBonus : 0.6) : 1;
    f.progress += CONFIG.reelGain * dmg * mults.reelMult * dt;
    if (boss) f.hp = clamp(1 - f.progress, 0, 1);
  }
  // Phase change event at the HP thresholds. The message carries the
  // counter for the new phase (bossPhases counter), so the player is
  // told how to beat what just arrived.
  const phaseNow = boss ? phaseAt(boss, f.hp).index : 0;
  if (boss && phaseNow !== (f.phase ?? 0)) {
    f.phase = phaseNow;
    world.message = `${boss.name} — PHASE ${phaseNow + 1}/3: ${boss.phases[phaseNow].name}! ${boss.phases[phaseNow].counter}`;
    world.fightLog.push(world.message);
  }
  if (f.tension >= CONFIG.tensionMax) {
    f.state = 'idle';
    world.message = `LINE SNAPPED — ${world.target.name} got away. Wrong colour strains the line.`;
    return 'snapped';
  }
  if (f.timer > CONFIG.escapeSeconds) {
    f.state = 'idle';
    world.message = `${world.target.name} ESCAPED after ${CONFIG.escapeSeconds}s — the fight ran too long.`;
    return 'escaped';
  }
  if (f.progress >= 1) {
    return landCatch(world);
  }
  return null;
}

// Land the catch: weight, value, log, tournament record.
export function landCatch(world) {
  const f = world.fish;
  f.state = 'done';
  const t = world.target;
  const isBoss = world.targetKind === 'boss';
  const kg = isBoss ? t.kg : +(t.kgMin + world.rng() * (t.kgMax - t.kgMin)).toFixed(1);
  const vm = upgradeMults(world);
  const value = Math.round(kg * (isBoss ? t.value / t.kg : t.value) * vm.valueMult * (isBoss ? vm.bossValueMult : 1));
  const caught = {
    id: t.id, name: t.name, kind: world.targetKind, kg, value,
    zone: world.zoneId, lure: world.lureColour, at: Math.round(world.time),
  };
  world.catches.push(caught);
  world.caughtIds[t.id] = (world.caughtIds[t.id] || 0) + 1;
  world.coins += value;
  const phaseReached = isBoss ? phaseAt(t, f.hp).index + 1 : 1;
  if (isBoss) {
    recordMatch(world.tournament, {
      round: 'TOURNAMENT', bossId: t.id, result: 'WIN',
      phaseReached: 3, kg, value,
    });
    world.message = `CAUGHT ${t.name} — ${kg}kg — ${value} coins! Tournament win recorded.`;
  } else {
    world.message = `CAUGHT ${t.name} — ${kg}kg — ${value} coins! Day value now ${dayValue(world.catches)}.`;
  }
  world.screen = 'catch';
  return 'caught';
}

// Advance the world clock: sinking -> waiting, ambient motion.
export function tickWorld(world, dt) {
  world.time += dt;
  const f = world.fish;
  if (f.state === 'sinking' && world.time >= f.timer + CONFIG.castSeconds) {
    f.state = 'waiting';
    f.timer = world.time;
  }
  // Missed the bite window: the fish leaves.
  if (f.state === 'waiting' && world.time > f.biteAt + CONFIG.biteWindowMs / 1000 + 1.2) {
    f.state = 'idle';
    world.message = 'The bite passed — the fish left. Cast again.';
  }
  for (const b of world.bubbles) {
    b.y -= b.speed * dt;
    if (b.y < -10) { b.y = CONFIG.stageHeight + 10; b.x = 60 + world.rng() * (CONFIG.stageWidth - 120); }
  }
  return world;
}

// Demo world for the staged screenshots: a real fight state, seeded,
// built by the same rules as play — never hand-placed pixels.
export function demoWorld(seed, scene) {
  const world = newWorld(seed);
  seedAmbient(world);
  world.screen = 'fishing';
  if (scene === 'cover') {
    world.zoneId = 'midnight';
    world.lureTier = 3;
    world.lureColour = 'magenta';
    world.target = bossById('vantablack-maw');
    world.targetKind = 'boss';
    world.fish.state = 'fight';
    world.fish.hp = 0.58; // phase 2 of 3: THORN HALO
    world.fish.phase = 1;
    world.fish.progress = 0.42;
    world.fish.tension = 0.52; // inside the band, mid-fight
    world.sub.depthM = 342;
    world.message = 'VANTABLACK MAW — PHASE 2/3: THORN HALO — magenta lure matches!';
  } else if (scene === 'fight') {
    world.zoneId = 'twilight';
    world.lureTier = 2;
    world.lureColour = 'cyan';
    world.target = bossById('lantern-leviathan');
    world.targetKind = 'boss';
    world.fish.state = 'fight';
    world.fish.hp = 0.28; // phase 3 of 3: LEVIATHAN DIVE
    world.fish.phase = 2;
    world.fish.progress = 0.72;
    world.fish.tension = 0.61;
    world.sub.depthM = 268;
    world.message = 'LANTERN LEVIATHAN — PHASE 3/3: LEVIATHAN DIVE — hold the band!';
  } else if (scene === 'zones') {
    world.screen = 'dive';
    world.zoneId = 'twilight';
    world.message = 'Pick a depth zone — 20 species across 3 zones.';
  } else if (scene === 'bracket') {
    world.screen = 'bracket';
    world.message = 'Tournament bracket — 7 fights to the title.';
  }
  return world;
}

// Counts the cover proves, for the guide header and the loop.
// 20 species + 36 boss-phase encounters + 4 lure tiers + 3 zones = 63.
export const CONTENT_UNITS = SPECIES.length + BOSSES.length * 3 + 4 + 3; // 63
