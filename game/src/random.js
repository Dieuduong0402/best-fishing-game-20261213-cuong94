// ABYSSAL HOOK — random.js
// One job: seeded randomness. Same seed = same frame, every time.
// mulberry32: small, fast, deterministic, no network, no Date in the
// draw path (the clock only advances the game loop, never the layout).

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick one item from an array with a seeded random.
export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

// Integer in [min, max] with a seeded random.
export function intIn(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

// Float in [min, max) with a seeded random.
export function floatIn(rng, min, max) {
  return min + rng() * (max - min);
}

// Shuffle a copy of an array with a seeded random (Fisher-Yates).
export function shuffle(rng, arr) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = out[i];
    out[i] = out[j];
    out[j] = t;
  }
  return out;
}

// Clamp a number into [min, max].
export function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

// Smoothstep helper for easing glow pulses and sink motion.
export function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}
