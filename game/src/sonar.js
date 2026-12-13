// ABYSSAL HOOK — sonar.js
// One job: the sonar model — pings, rings, glow and the depth gauge.
// The sonar is how the player reads a dark trench: it never lies, and
// it is the brightest ring on screen (MU-F4). The render file draws
// what this file computes; this file never touches the canvas.

import { clamp, smoothstep } from './random.js';

// A sonar ping: a ring that expands from the submersible and fades.
// pings: [{ t (0..1 progress), x, y, strength }].
export function newSonar() {
  return { pings: [], time: 0, rangeM: 1200 };
}

// Advance the sonar clock; spawn a ping every 1.6 seconds.
export function tickSonar(sonar, dt, x, y) {
  sonar.time += dt;
  sonar.pings.push({ t: 0, x, y, strength: 1 });
  // Keep at most 3 live rings; older ones are removed by age in ringList.
  for (const p of sonar.pings) p.t += dt / 1.6;
  sonar.pings = sonar.pings.filter((p) => p.t < 1);
  return sonar;
}

// Rings the renderer draws: radius grows with t, alpha fades with t.
export function ringList(sonar, maxRadius) {
  return sonar.pings.map((p) => ({
    x: p.x,
    y: p.y,
    radius: 24 + p.t * maxRadius,
    alpha: (1 - p.t) * 0.85,
    width: 3 - p.t * 2,
  }));
}

// How strongly does the sonar see a target at distance d (pixels)?
// Inside the ring: 1. Outside: fades to 0.25 (never blind).
export function sonarVisibility(distancePx, maxRadius) {
  return clamp(1.15 - distancePx / maxRadius, 0.25, 1);
}

// Depth gauge model: metres -> gauge fraction + zone name.
export function depthGauge(depthM) {
  const frac = clamp(depthM / 1200, 0, 1);
  const zone = depthM < 100 ? 'SUNLIT' : depthM < 300 ? 'TWILIGHT' : 'MIDNIGHT';
  const zoneFrac = depthM < 100 ? depthM / 100 : depthM < 300 ? (depthM - 100) / 200 : (depthM - 300) / 900;
  return { frac, zone, zoneFrac, metres: Math.round(depthM) };
}

// Glow pulse for a lure: brightness breathes with time so the lure is
// the brightest moving thing on screen. Returns 0.75..1.
export function lureGlow(timeSec) {
  return 0.82 + 0.18 * Math.sin(timeSec * 3.1);
}

// Telegraph urgency: 0 = calm, 1 = strike now. Rises in the last
// 0.5 seconds before the boss strikes, so the warning reads first.
export function telegraphUrgency(timeToStrikeSec) {
  return smoothstep(1 - clamp(timeToStrikeSec, 0, 1.2) / 1.2);
}

// Boss distance ring: how far the boss is from the lure, in pixels,
// as a 0..1 closeness the renderer turns into a shrinking ring.
export function bossCloseness(bossX, bossY, lureX, lureY, maxDist) {
  const dx = bossX - lureX;
  const dy = bossY - lureY;
  const d = Math.sqrt(dx * dx + dy * dy);
  return { dist: d, close: clamp(1 - d / maxDist, 0, 1) };
}
