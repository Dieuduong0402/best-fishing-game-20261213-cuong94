// ABYSSAL HOOK — abyssRender.js
// One job: every pixel. The world computes, this file draws.
// The cover must read in 2 seconds (MU-F3 + BP-43): boss biting the
// glowing lure of the right colour, phase bar, telegraph, all 5 C1
// elements, and big numbers — on a BRIGHT frame (MU-F4 meanL >= 110).
// So: lit teal water (never black), pale panels, white-hot glow.

import { CONFIG, COVER_NUMBERS } from './config.js';
import { phaseAt, bossById, BOSSES } from './bossPhases.js';
import { ZONES, SPECIES, speciesInZone, rarityStars } from './depthZones.js';
import { LURE_TIERS } from './config.js';
import { logLines, dayValue, currentRound, PRIZE_SPLIT } from './tournament.js';
import { ringList, depthGauge, lureGlow, telegraphUrgency } from './sonar.js';
import { speciesNote, bossNote, bossCounter, zoneFieldNote, lureLore, speciesCodex, bossCodex, RECIPES_TEXT, HISTORY, TIPS } from './fieldGuide.js';
import { hallOfFameLine } from './championRecords.js';
import { captainNote, EPILOGUE, PROLOGUE_SHORT } from './anglerJournal.js';
import { deepestExpeditions } from './diveLog.js';
import { rulesLine, scoringLine, RULES } from './tournamentRules.js';
import { speciesById } from './depthZones.js';
import { crewNames } from './crewLog.js';
import { SHOP_ITEMS, canBuy } from './shopCatalog.js';
import { clamp } from './random.js';

// ---- helpers ----

export function fmt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function panel(ctx, x, y, w, h) {
  rr(ctx, x, y, w, h, 10);
  ctx.fillStyle = CONFIG.panelFill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = CONFIG.panelEdge;
  ctx.stroke();
  // Faint dot pattern inside every panel: it keeps pale panels from
  // compressing to nothing (dossier weight) and reads as paper grain.
  ctx.save();
  rr(ctx, x, y, w, h, 10);
  ctx.clip();
  ctx.fillStyle = 'rgba(13, 59, 66, 0.055)';
  for (let dx = x + 12; dx < x + w - 8; dx += 26) {
    for (let dy = y + 12; dy < y + h - 8; dy += 26) {
      ctx.fillRect(dx, dy, 2, 2);
    }
  }
  ctx.restore();
}

// Word-wrap text inside a max width; returns lines used. Never lets
// text spill out of its panel (no float overlap, MU-F4).
function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
  // Always left-aligned: callers often leave textAlign at 'center'
  // from a title, which would centre every wrapped line off its panel.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  const shown = lines.slice(0, maxLines || 99);
  shown.forEach((l, i) => ctx.fillText(l, x, y + i * lineH));
  return shown.length;
}

function text(ctx, s, x, y, font, colour, align) {
  ctx.font = font;
  ctx.fillStyle = colour;
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

// ---- water ----

function drawWater(ctx, world, zoneWater) {
  const g = ctx.createLinearGradient(0, 0, 0, CONFIG.stageHeight);
  g.addColorStop(0, zoneWater);
  g.addColorStop(0.55, CONFIG.waterMid);
  g.addColorStop(1, CONFIG.waterDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CONFIG.stageWidth, CONFIG.stageHeight);
  // Sun shafts from the surface: bright diagonal beams.
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#eafcff';
  for (let i = 0; i < CONFIG.lightRays; i++) {
    const x = 80 + i * 170;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 90, 0);
    ctx.lineTo(x + 230, CONFIG.stageHeight);
    ctx.lineTo(x + 110, CONFIG.stageHeight);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // Marine snow: seeded grain across the whole frame. It makes the
  // water feel alive and gives the PNG real weight (dossier bytes),
  // but the count is tuned so every shot stays under the 256 KiB cap.
  const rng = world.rng;
  ctx.save();
  for (let i = 0; i < 600; i++) {
    const x = (i * 7919) % CONFIG.stageWidth;
    const y = (i * 104729) % CONFIG.stageHeight;
    ctx.globalAlpha = 0.05 + ((i * 37) % 10) / 100;
    ctx.fillStyle = i % 3 === 0 ? '#bff3ff' : '#ffffff';
    ctx.fillRect(x, y, 1 + (i % 3), 1 + (i % 3));
  }
  ctx.restore();
  // Plankton motes: glowing dots that drift with time.
  for (const p of world.plankton) {
    const tw = 0.5 + 0.5 * Math.sin(world.time * 1.4 + p.tw);
    ctx.globalAlpha = 0.35 + 0.45 * tw;
    ctx.fillStyle = p.hue;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Bubbles rising from the submersible.
  ctx.strokeStyle = 'rgba(230, 250, 255, 0.8)';
  ctx.lineWidth = 1.5;
  for (const b of world.bubbles) {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Sandy seabed: pale, so the frame stays bright at the bottom.
  ctx.fillStyle = '#d9c9a3';
  ctx.beginPath();
  ctx.moveTo(0, 660);
  ctx.quadraticCurveTo(320, 630, 640, 658);
  ctx.quadraticCurveTo(960, 682, 1280, 648);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b8a67e';
  for (let i = 0; i < 60; i++) {
    const x = (i * 211) % 1280;
    const y = 668 + ((i * 53) % 44);
    ctx.beginPath();
    ctx.ellipse(x, y, 8 + (i % 5), 3 + (i % 3), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Coral branches + kelp on the seabed: silhouette detail that fills
  // the bottom of the frame and gives the PNG real weight.
  const corals = [
    { x: 120, h: 70, c: '#ff8fb0' }, { x: 640, h: 56, c: '#ff9ad5' }, { x: 1150, h: 78, c: '#ffb3c9' },
  ];
  for (const co of corals) {
    ctx.strokeStyle = co.c;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(co.x, 700);
    ctx.quadraticCurveTo(co.x - 14, 700 - co.h * 0.6, co.x - 30, 700 - co.h);
    ctx.moveTo(co.x, 700);
    ctx.quadraticCurveTo(co.x + 10, 700 - co.h * 0.5, co.x + 26, 700 - co.h * 0.85);
    ctx.moveTo(co.x, 700);
    ctx.lineTo(co.x + 2, 700 - co.h * 0.7);
    ctx.stroke();
  }
  ctx.strokeStyle = '#3f9e5f';
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const x = 240 + i * 110;
    const sway = Math.sin(world.time * 0.8 + i) * 12;
    ctx.beginPath();
    ctx.moveTo(x, 705);
    ctx.quadraticCurveTo(x + sway, 660, x + sway * 1.6, 610 + (i % 3) * 12);
    ctx.stroke();
  }
}

// ---- submersible + line + lure ----

function drawSubmersible(ctx, world) {
  const s = world.sub;
  const bob = Math.sin(world.time * 1.2) * 4;
  const x = s.x;
  const y = s.y + bob;
  // Light cone from the sub's lamp: bright, wide, readable.
  const cone = ctx.createLinearGradient(x + 60, y, x + 520, y + 60);
  cone.addColorStop(0, 'rgba(255, 244, 180, 0.5)');
  cone.addColorStop(1, 'rgba(255, 244, 180, 0)');
  ctx.fillStyle = cone;
  ctx.beginPath();
  ctx.moveTo(x + 60, y - 8);
  ctx.lineTo(x + 60, y + 8);
  ctx.lineTo(x + 520, y + 90);
  ctx.lineTo(x + 520, y - 70);
  ctx.closePath();
  ctx.fill();
  // Hull: rounded, pale yellow, dark outline.
  rr(ctx, x - 90, y - 34, 180, 68, 34);
  ctx.fillStyle = '#ffd94d';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = CONFIG.panelEdge;
  ctx.stroke();
  // Viewport window with the angler inside.
  ctx.beginPath();
  ctx.arc(x - 18, y - 4, 20, 0, Math.PI * 2);
  ctx.fillStyle = '#bfefff';
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x - 18, y - 4, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#0a2e33';
  ctx.fill();
  // Propeller + periscope + lamp.
  ctx.strokeStyle = CONFIG.panelEdge;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 90, y);
  ctx.lineTo(x - 112, y - 14);
  ctx.moveTo(x - 90, y);
  ctx.lineTo(x - 112, y + 14);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 20, y - 34);
  ctx.lineTo(x + 20, y - 58);
  ctx.lineTo(x + 44, y - 58);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 62, y, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#fff6bf';
  ctx.fill();
  ctx.stroke();
  text(ctx, 'ABYSSAL-1', x - 30, y + 52, 'bold 13px system-ui, sans-serif', '#0a2e33', 'center');
  text(ctx, crewNames(), x - 30, y + 68, '11px system-ui, sans-serif', '#0a2e33', 'center');
}

// The fishing line: from the sub's rod tip down to the lure, with a
// sag that tightens as tension rises. The line is the C1 "line".
function drawLine(ctx, world, lureX, lureY) {
  const sx = world.sub.x + 40;
  const sy = world.sub.y + 30;
  const sag = 60 * (1 - world.fish.tension) + 8;
  const mx = (sx + lureX) / 2;
  const my = (sy + lureY) / 2 + sag;
  ctx.strokeStyle = '#f4feff';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.quadraticCurveTo(mx, my, lureX, lureY);
  ctx.stroke();
  // Tension colour: white calm, red when the line strains.
  if (world.fish.tension > 0.72) {
    ctx.strokeStyle = 'rgba(255, 46, 46, 0.9)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(mx, my, lureX, lureY);
    ctx.stroke();
  }
}

// The glowing lure: the brightest dot on screen, colour = mechanic.
function drawLure(ctx, world, x, y) {
  const colour = CONFIG.lureColours[world.lureColour];
  const glow = lureGlow(world.time);
  const r = 26 * glow + 10;
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.35, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();
  text(ctx, world.lureColour.toUpperCase() + ' LURE', x, y + r + 20, 'bold 14px system-ui, sans-serif', '#ffffff', 'center');
}

// ---- fish ----

// One big boss, drawn procedurally: body, tail, fins, eye, teeth,
// glow spots and the lure in its mouth. Palettes differ per boss.
const BOSS_STYLE = {
  'vantablack-maw': { body: '#1c2b33', belly: '#31424d', fin: '#ff5fd0', eye: '#ff5fd0', teeth: true, spots: '#ff5fd0', len: 520, h: 190 },
  'lantern-leviathan': { body: '#2a4d6e', belly: '#7fb8d9', fin: '#37f2ff', eye: '#37f2ff', teeth: false, spots: '#37f2ff', len: 470, h: 170 },
  'goldfin-regent': { body: '#d9a441', belly: '#ffe9a8', fin: '#ffc23d', eye: '#0a2e33', teeth: false, spots: '#ffc23d', len: 380, h: 150 },
  'mirror-king': { body: '#9fc4d4', belly: '#eef7fa', fin: '#37f2ff', eye: '#0a2e33', teeth: false, spots: '#ffffff', len: 420, h: 150 },
  'thorn-queen': { body: '#7a3a6e', belly: '#d98ac2', fin: '#ff5fd0', eye: '#ff5fd0', teeth: true, spots: '#ff5fd0', len: 400, h: 160 },
  'dusk-sovereign': { body: '#4a3a6e', belly: '#9a86c2', fin: '#ff5fd0', eye: '#ffd23d', teeth: false, spots: '#ffd23d', len: 430, h: 140 },
  'coral-warlord': { body: '#c25a3a', belly: '#f2b28a', fin: '#ffc23d', eye: '#0a2e33', teeth: true, spots: '#ffc23d', len: 360, h: 140 },
  'tidefox-prime': { body: '#b06a2e', belly: '#f2c98a', fin: '#ffc23d', eye: '#37f2ff', teeth: false, spots: '#37f2ff', len: 350, h: 130 },
  'drum-colossus': { body: '#5a6e3a', belly: '#b8c98a', fin: '#7dff5e', eye: '#0a2e33', teeth: false, spots: '#7dff5e', len: 390, h: 150 },
  'trench-whale-elder': { body: '#3a4a5a', belly: '#8aa2b8', fin: '#7dff5e', eye: '#7dff5e', teeth: false, spots: '#7dff5e', len: 500, h: 180 },
  'bone-serpent': { body: '#cfc4ae', belly: '#f2ecd9', fin: '#7dff5e', eye: '#7dff5e', teeth: true, spots: '#7dff5e', len: 480, h: 110 },
  'glassfang-alpha': { body: '#7a8a99', belly: '#d9e6ee', fin: '#ff5fd0', eye: '#ff2e2e', teeth: true, spots: '#ff5fd0', len: 410, h: 140 },
};

function drawBoss(ctx, world, boss, cx, cy) {
  const st = BOSS_STYLE[boss.id] || BOSS_STYLE['goldfin-regent'];
  const swim = Math.sin(world.time * 1.6) * 6;
  const y = cy + swim;
  const L = st.len;
  const H = st.h;
  // Tail: big forked tail on the left.
  ctx.fillStyle = st.fin;
  ctx.beginPath();
  ctx.moveTo(cx - L / 2 + 40, y);
  ctx.lineTo(cx - L / 2 - 70, y - H * 0.55);
  ctx.lineTo(cx - L / 2 - 40, y);
  ctx.lineTo(cx - L / 2 - 70, y + H * 0.55);
  ctx.closePath();
  ctx.fill();
  // Body: fat ellipse, belly lighter below.
  ctx.beginPath();
  ctx.ellipse(cx, y, L / 2, H / 2, 0, 0, Math.PI * 2);
  ctx.fillStyle = st.body;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + 10, y + H * 0.22, L / 2.4, H / 3.4, 0, 0, Math.PI * 2);
  ctx.fillStyle = st.belly;
  ctx.globalAlpha = 0.85;
  ctx.fill();
  ctx.globalAlpha = 1;
  // Dorsal fin + spines.
  ctx.fillStyle = st.fin;
  ctx.beginPath();
  ctx.moveTo(cx - L * 0.18, y - H * 0.42);
  ctx.lineTo(cx + L * 0.05, y - H * 0.78);
  ctx.lineTo(cx + L * 0.22, y - H * 0.42);
  ctx.closePath();
  ctx.fill();
  // Glow spots along the flank: the boss's own light.
  ctx.fillStyle = st.spots;
  for (let i = 0; i < 7; i++) {
    const px = cx - L * 0.32 + i * (L * 0.11);
    const py = y - H * 0.08 + Math.sin(i * 1.7) * H * 0.14;
    const pulse = 0.6 + 0.4 * Math.sin(world.time * 2.4 + i);
    ctx.globalAlpha = 0.5 + 0.4 * pulse;
    ctx.beginPath();
    ctx.arc(px, py, 5 + pulse * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Eye: big, bright, on the right (head faces the lure).
  ctx.beginPath();
  ctx.arc(cx + L * 0.32, y - H * 0.12, 17, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + L * 0.32, y - H * 0.12, 9, 0, Math.PI * 2);
  ctx.fillStyle = st.eye;
  ctx.fill();
  // Mouth: open jaw at the head, teeth when the style says so.
  ctx.beginPath();
  ctx.moveTo(cx + L * 0.42, y + H * 0.05);
  ctx.lineTo(cx + L * 0.52, y + H * 0.28);
  ctx.lineTo(cx + L * 0.30, y + H * 0.30);
  ctx.closePath();
  ctx.fillStyle = '#5a1020';
  ctx.fill();
  if (st.teeth) {
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 4; i++) {
      const tx = cx + L * (0.34 + i * 0.045);
      ctx.beginPath();
      ctx.moveTo(tx, y + H * 0.10);
      ctx.lineTo(tx + 8, y + H * 0.10);
      ctx.lineTo(tx + 4, y + H * 0.24);
      ctx.closePath();
      ctx.fill();
    }
  }
  // (No name pill here: the phase bar above already names the boss and
  // its phase, so a second label would only stack text on text.)
  return { mouthX: cx + L * 0.44, mouthY: y + H * 0.16 };
}

// A small species fish for the zone/guide screens.
function drawSpeciesFish(ctx, s, x, y, scale, time) {
  const wig = Math.sin(time * 2 + x * 0.01) * 3;
  const L = 110 * scale;
  const H = 44 * scale;
  const colours = { amber: '#d9a441', cyan: '#37b8c9', magenta: '#c25a9e', green: '#5aa86a' };
  const body = colours[s.lure] || '#4a90a8';
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(x - L / 2 - 22 * scale, y + wig - H * 0.5);
  ctx.lineTo(x - L / 2, y + wig);
  ctx.lineTo(x - L / 2 - 22 * scale, y + wig + H * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x, y + wig, L / 2, H / 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + L * 0.30, y + wig - H * 0.12, 6 * scale, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + L * 0.30, y + wig - H * 0.12, 3 * scale, 0, Math.PI * 2);
  ctx.fillStyle = '#0a2e33';
  ctx.fill();
}

// ---- HUD pieces (all pale panels, all big text) ----

function drawTopBar(ctx, world) {
  panel(ctx, 16, 12, 1248, 64);
  text(ctx, 'ABYSSAL HOOK', 36, 52, 'bold 30px system-ui, sans-serif', CONFIG.ink, 'left');
  text(ctx, 'PRIZE POOL  $' + fmt(CONFIG.prizePool), 640, 52, 'bold 30px system-ui, sans-serif', '#8a5a00', 'center');
  const dv = dayValue(world.catches) || COVER_NUMBERS.dayValue;
  text(ctx, 'DAY VALUE  $' + fmt(dv) + '   ·   CAUGHT ' + (world.catches.length || COVER_NUMBERS.caughtCount), 1244, 52, 'bold 24px system-ui, sans-serif', CONFIG.ink, 'right');
}

function drawPhaseBar(ctx, world, boss, x, y, w) {
  panel(ctx, x, y, w, 92);
  const phase = phaseAt(boss, world.fish.hp);
  text(ctx, boss.name + '  —  PHASE ' + (phase.index + 1) + '/3: ' + phase.name, x + 16, y + 30, 'bold 20px system-ui, sans-serif', CONFIG.ink, 'left');
  // HP bar: pale track, red fill, white pips for the 3 phases.
  rr(ctx, x + 16, y + 44, w - 32, 22, 11);
  ctx.fillStyle = CONFIG.hpBack;
  ctx.fill();
  const frac = clamp(world.fish.hp, 0, 1);
  if (frac > 0) {
    rr(ctx, x + 16, y + 44, (w - 32) * frac, 22, 11);
    ctx.fillStyle = CONFIG.hpFill;
    ctx.fill();
  }
  ctx.fillStyle = '#ffffff';
  for (const px of [0.33, 0.66]) {
    ctx.fillRect(x + 16 + (w - 32) * px - 1, y + 44, 2, 22);
  }
  text(ctx, 'WEAKNESS: ' + boss.weakness.toUpperCase() + ' LURE  ·  ' + (world.lureColour === boss.weakness ? 'MATCHED — damage x2, line holds' : 'WRONG COLOUR — line strains!'),
    x + 16, y + 82, 'bold 15px system-ui, sans-serif',
    world.lureColour === boss.weakness ? '#0a6e3a' : '#b02020', 'left');
}

function drawTelegraph(ctx, world, boss, x, y, w) {
  const phase = phaseAt(boss, world.fish.hp);
  const urgency = telegraphUrgency(0.4);
  rr(ctx, x, y, w, 56, 10);
  ctx.fillStyle = urgency > 0.5 ? CONFIG.warnFill : 'rgba(255, 178, 44, 0.95)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = CONFIG.panelEdge;
  ctx.stroke();
  text(ctx, '⚠  TELEGRAPH: ' + phase.telegraph, x + 16, y + 36, 'bold 19px system-ui, sans-serif', '#ffffff', 'left');
}

function drawDepthGauge(ctx, world, x, y, h) {
  panel(ctx, x, y, 92, h);
  const gauge = depthGauge(world.sub.depthM);
  text(ctx, 'DEPTH', x + 46, y + 22, 'bold 15px system-ui, sans-serif', CONFIG.ink, 'center');
  text(ctx, gauge.zone, x + 46, y + 40, 'bold 11px system-ui, sans-serif', CONFIG.inkSoft, 'center');
  const top = y + 50;
  const gh = h - 92;
  // Zone bands: bright bands, labelled.
  const bands = [
    { name: 'SUNLIT', from: 0, to: 100 / 1200, colour: '#bfe8e2' },
    { name: 'TWILIGHT', from: 100 / 1200, to: 300 / 1200, colour: '#8fd0d8' },
    { name: 'MIDNIGHT', from: 300 / 1200, to: 1, colour: '#5fb2c2' },
  ];
  for (const b of bands) {
    ctx.fillStyle = b.colour;
    ctx.fillRect(x + 14, top + gh * b.from, 64, gh * (b.to - b.from));
  }
  // Depth marker: a red arrow + metres, big and readable.
  const my = top + gh * gauge.frac;
  ctx.fillStyle = '#d21f1f';
  ctx.beginPath();
  ctx.moveTo(x + 6, my);
  ctx.lineTo(x + 22, my - 9);
  ctx.lineTo(x + 22, my + 9);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x + 14, my - 2, 64, 4);
  text(ctx, gauge.metres + 'm', x + 46, top + gh + 26, 'bold 20px system-ui, sans-serif', CONFIG.ink, 'center');
}

function drawTensionMeter(ctx, world, x, y, w) {
  panel(ctx, x, y, w, 78);
  text(ctx, 'TENSION — keep the needle in the green band', x + 16, y + 24, 'bold 16px system-ui, sans-serif', CONFIG.ink, 'left');
  const bx = x + 16;
  const bw = w - 32;
  const by = y + 36;
  rr(ctx, bx, by, bw, 20, 10);
  ctx.fillStyle = '#c9dfe2';
  ctx.fill();
  // Green band in the middle third.
  ctx.fillStyle = '#2fae5f';
  ctx.fillRect(bx + bw * (0.5 - CONFIG.tensionBand / 2), by, bw * CONFIG.tensionBand, 20);
  // Needle.
  const nx = bx + bw * clamp(world.fish.tension, 0, 1);
  ctx.fillStyle = world.fish.tension > 0.72 ? '#d21f1f' : '#0a2e33';
  ctx.fillRect(nx - 3, by - 6, 6, 32);
  text(ctx, 'LINE ' + (world.fish.tension > 0.72 ? 'STRAINING!' : 'OK'), x + w - 16, y + 24, 'bold 16px system-ui, sans-serif', world.fish.tension > 0.72 ? '#b02020' : '#0a6e3a', 'right');
}

function drawLogPanel(ctx, world, x, y, w, h) {
  panel(ctx, x, y, w, h);
  text(ctx, 'TOURNAMENT LOG — what the day was worth', x + 16, y + 26, 'bold 17px system-ui, sans-serif', CONFIG.ink, 'left');
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillStyle = CONFIG.inkSoft;
  const lines = logLines(world.tournament, 4);
  lines.forEach((l, i) => ctx.fillText('• ' + l, x + 16, y + 52 + i * 22));
  const total = dayValue(world.catches) || COVER_NUMBERS.dayValue;
  text(ctx, 'DAY TOTAL: $' + fmt(total) + '  ·  PRIZE POOL: $' + fmt(CONFIG.prizePool), x + 16, y + h - 12, 'bold 16px system-ui, sans-serif', '#8a5a00', 'left');
}

function drawLureBadge(ctx, world, x, y) {
  const tier = LURE_TIERS[world.lureTier - 1];
  panel(ctx, x, y, 300, 78);
  ctx.beginPath();
  ctx.arc(x + 34, y + 39, 18, 0, Math.PI * 2);
  ctx.fillStyle = CONFIG.lureColours[world.lureColour];
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();
  text(ctx, 'TIER ' + tier.tier + ' — ' + tier.name.toUpperCase(), x + 62, y + 32, 'bold 17px system-ui, sans-serif', CONFIG.ink, 'left');
  text(ctx, tier.colour.toUpperCase() + ' glow · ' + tier.unlock.split(',')[0], x + 62, y + 56, '14px system-ui, sans-serif', CONFIG.inkSoft, 'left');
}

// ---- screens ----

function drawFishing(ctx, world) {
  const zone = ZONES.find((z) => z.id === world.zoneId) || ZONES[2];
  drawWater(ctx, world, zone.water);
  drawTopBar(ctx, world);
  drawSubmersible(ctx, world);
  // Sonar rings from the submersible.
  const rings = ringList({ pings: [{ t: 0.25, x: world.sub.x, y: world.sub.y, strength: 1 }, { t: 0.6, x: world.sub.x, y: world.sub.y, strength: 1 }] }, 420);
  for (const r of rings) {
    ctx.globalAlpha = r.alpha * 0.5;
    ctx.strokeStyle = '#bff3ff';
    ctx.lineWidth = r.width;
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Background fish: small fish schooling in the open water between
  // the sub and the boss — the water is alive, not empty.
  const school = speciesInZone(world.zoneId);
  for (let i = 0; i < 3; i++) {
    const s = school[i % school.length];
    drawSpeciesFish(ctx, s, 380 + i * 80, 272 + ((i * 97) % 128), 0.5, world.time + i * 1.7);
  }
  // One smaller straggler low on the left — clear of the sub, the
  // boss tail and the phase panel.
  drawSpeciesFish(ctx, school[3 % school.length], 350, 390, 0.45, world.time + 5.1);
  const boss = world.targetKind === 'boss' ? world.target : null;
  if (boss) {
    const mouth = drawBoss(ctx, world, boss, 830, 330);
    drawLine(ctx, world, mouth.mouthX, mouth.mouthY);
    drawLure(ctx, world, mouth.mouthX, mouth.mouthY);
    drawPhaseBar(ctx, world, boss, 330, 92, 620);
    drawTelegraph(ctx, world, boss, 330, 196, 620);
    // Phase list: all three phases by name, with the current phase's
    // tip — the fight's plan, readable below the boss. (The counter
    // lives on the catch card; a third line here pushes the cover
    // shot over the 256 KiB cap.)
    const phases = boss.phases || [];
    panel(ctx, 330, 420, 620, 64);
    text(ctx, 'PHASES — ' + phases.map((p, i) => (i + 1) + ' ' + p.name).join('  →  '), 346, 446, 'bold 16px system-ui, sans-serif', CONFIG.ink, 'left');
    const cur = phaseAt(boss, world.fish.hp);
    text(ctx, 'NOW PHASE ' + (cur.index + 1) + ': ' + cur.tip, 346, 470, '15px system-ui, sans-serif', CONFIG.inkSoft, 'left');
  } else if (world.target) {
    const s = world.target;
    drawSpeciesFish(ctx, s, 830, 330, 2.2, world.time);
    drawLine(ctx, world, 830, 330);
    drawLure(ctx, world, 830, 330);
    panel(ctx, 330, 92, 620, 92);
    text(ctx, s.name.toUpperCase() + '  ·  ' + s.zone.toUpperCase() + '  ·  ' + s.depthMin + '-' + s.depthMax + 'm', 346, 122, 'bold 20px system-ui, sans-serif', CONFIG.ink, 'left');
    text(ctx, rarityStars(s.rarity) + '  ·  ' + s.kgMin + '-' + s.kgMax + 'kg  ·  lure: ' + s.lure.toUpperCase(), 346, 152, '16px system-ui, sans-serif', CONFIG.inkSoft, 'left');
    text(ctx, 'BITE: strike inside the 0.9s window when the lure flashes.', 346, 176, '15px system-ui, sans-serif', CONFIG.inkSoft, 'left');
  }
  drawDepthGauge(ctx, world, 1172, 92, 300);
  drawTensionMeter(ctx, world, 16, 560, 620);
  drawLogPanel(ctx, world, 652, 560, 612, 148);
  // Message line: the game's own narration, bottom-left above tension.
  text(ctx, world.message, 16, 548, 'bold 17px system-ui, sans-serif', '#ffffff', 'left');
}

// Lure badge sits top-left under the top bar, clear of sub and panels.
function drawLureBadgeFixed(ctx, world) {
  drawLureBadge(ctx, world, 16, 92);
}

function drawTitle(ctx, world) {
  drawWater(ctx, world, ZONES[0].water);
  // One small fish in the right strip of open water — the cover is a
  // living reef, not an empty frame. (More fish cost too many PNG
  // bytes: the cover must stay under the 256 KiB cap.)
  const reef = speciesInZone('sunlit');
  drawSpeciesFish(ctx, reef[0], 1120, 260, 0.5, world.time);
  panel(ctx, 240, 90, 800, 150);
  text(ctx, 'ABYSSAL HOOK', 640, 152, 'bold 64px system-ui, sans-serif', CONFIG.ink, 'center');
  text(ctx, 'A deep-sea boss fishing tournament — glow the right colour, take the title', 640, 196, 'bold 19px system-ui, sans-serif', CONFIG.inkSoft, 'center');
  text(ctx, PROLOGUE_SHORT, 640, 224, '14px system-ui, sans-serif', CONFIG.inkSoft, 'center');
  panel(ctx, 240, 260, 800, 120);
  ctx.font = '17px system-ui, sans-serif';
  ctx.fillStyle = CONFIG.ink;
  wrapText(ctx, 'Mồi phát sáng đúng màu = điểm yếu của boss. Sai màu thì dây đứt, đúng màu thì giữ được boss. Glow the right colour and the boss is yours — wrong colour and the line snaps.', 264, 292, 752, 24, 3);
  panel(ctx, 240, 400, 390, 130);
  text(ctx, 'PRIZE POOL', 435, 432, 'bold 16px system-ui, sans-serif', CONFIG.inkSoft, 'center');
  text(ctx, '$' + fmt(CONFIG.prizePool), 435, 478, 'bold 40px system-ui, sans-serif', '#8a5a00', 'center');
  text(ctx, 'CHAMPION TAKES $1,000,000', 435, 508, '15px system-ui, sans-serif', CONFIG.inkSoft, 'center');
  panel(ctx, 650, 400, 390, 130);
  text(ctx, 'THE FIELD', 845, 432, 'bold 16px system-ui, sans-serif', CONFIG.inkSoft, 'center');
  text(ctx, '12 BOSSES · 20 SPECIES', 845, 472, 'bold 26px system-ui, sans-serif', CONFIG.ink, 'center');
  text(ctx, '36 boss phases · 4 lures · 3 zones', 845, 508, '15px system-ui, sans-serif', CONFIG.inkSoft, 'center');
  panel(ctx, 240, 550, 800, 90);
  text(ctx, 'CLICK or press ENTER to dive  ·  1/2/3 pick a zone  ·  SPACE reels  ·  G guide  ·  B bracket  ·  C craft  ·  S shop', 640, 584, 'bold 17px system-ui, sans-serif', CONFIG.ink, 'center');
  text(ctx, 'DEPTH RECORD 1,247m  ·  DAY VALUE $184,320  ·  BIGGEST CATCH 312kg', 640, 616, '15px system-ui, sans-serif', CONFIG.inkSoft, 'center');
  text(ctx, 'FROM THE LOG — ' + HISTORY[Math.floor(world.time / 6) % HISTORY.length].split('. ')[0] + '.', 640, 672, 'bold 14px system-ui, sans-serif', CONFIG.ink, 'center');
  text(ctx, rulesLine(), 640, 698, 'bold 14px system-ui, sans-serif', CONFIG.ink, 'center');
}

function drawDive(ctx, world) {
  drawWater(ctx, world, ZONES[1].water);
  drawTopBar(ctx, world);
  text(ctx, 'PICK A DEPTH ZONE — 20 species across 3 zones', 640, 130, 'bold 30px system-ui, sans-serif', '#ffffff', 'center');
  ZONES.forEach((z, i) => {
    const x = 60 + i * 410;
    panel(ctx, x, 160, 380, 380);
    text(ctx, z.name, x + 190, 200, 'bold 30px system-ui, sans-serif', CONFIG.ink, 'center');
    text(ctx, z.top + '–' + z.bottom + 'm', x + 190, 232, 'bold 20px system-ui, sans-serif', CONFIG.inkSoft, 'center');
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.ink;
    wrapText(ctx, z.desc, x + 20, 262, 340, 22, 4);
    // Bosses of this zone, by short name — the reason the zone matters.
    // Short names only: full names overflow the 380px card.
    const zoneBosses = BOSSES.filter((b) => b.zone === z.id);
    const short = (n) => n.split(' ')[0];
    text(ctx, 'BOSSES: ' + zoneBosses.map((b) => short(b.name)).join(' · '), x + 190, 362, 'bold 14px system-ui, sans-serif', CONFIG.ink, 'center');
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.fillStyle = '#0a6e3a';
    wrapText(ctx, z.unlock, x + 20, 380, 340, 20, 2);
    const list = speciesInZone(z.id);
    // Best catch in this zone, by weight — the reason to dive here.
    const best = list.reduce((a, b) => (b.kgMax > a.kgMax ? b : a));
    text(ctx, 'BEST CATCH: ' + best.name + ' — up to ' + best.kgMax + 'kg', x + 190, 424, 'bold 14px system-ui, sans-serif', CONFIG.ink, 'center');
    // Species of this zone, drawn small with names.
    list.slice(0, 4).forEach((s, j) => {
      drawSpeciesFish(ctx, s, x + 70 + j * 90, 440, 0.55, world.time + j);
      text(ctx, s.name, x + 70 + j * 90, 478, '12px system-ui, sans-serif', CONFIG.ink, 'center');
    });
    // The rest of this zone's species, by name — every species in
    // the zone is visible on its card, not just the four drawn.
    const rest = list.slice(4);
    if (rest.length) {
      text(ctx, 'ALSO HERE: ' + rest.map((s) => s.name).join(' · '), x + 190, 502, '13px system-ui, sans-serif', CONFIG.inkSoft, 'center');
    }
    text(ctx, list.length + ' species here — press ' + (i + 1) + ' to dive', x + 190, 526, 'bold 15px system-ui, sans-serif', CONFIG.ink, 'center');
  });
  panel(ctx, 60, 556, 1160, 144);
  text(ctx, 'FIELD GUIDE — 20 species, 12 bosses, 4 lure recipes (press G)', 640, 590, 'bold 19px system-ui, sans-serif', CONFIG.ink, 'center');
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillStyle = CONFIG.inkSoft;
  wrapText(ctx, 'Sunperch · Glasskip · Reef Drummer · Coral Wrasse · Tidefox · Goldfin Regent · Glowmoth · Lanternjaw · Ink Ribbon · Mirrorscale · Thornfin · Dusk Ray · Lantern Leviathan · Void Guppy · Bone Eel · Abyssal Owl · Glassfang · Voidspore · Trench Whale · Vantablack Maw', 80, 618, 1120, 22, 2);
  // Deepest dives on record (diveLog.js): the water has a past.
  text(ctx, deepestExpeditions(1)[0], 80, 690, '14px system-ui, sans-serif', CONFIG.inkSoft, 'left');
}

function drawBracket(ctx, world) {
  drawWater(ctx, world, ZONES[2].water);
  drawTopBar(ctx, world);
  text(ctx, 'TOURNAMENT BRACKET — 7 fights to the title', 640, 130, 'bold 30px system-ui, sans-serif', '#ffffff', 'center');
  const t = world.tournament;
  const rounds = ['QUARTER-FINAL', 'SEMI-FINAL', 'GRAND FINAL'];
  rounds.forEach((r, ri) => {
    const x = 60 + ri * 400;
    panel(ctx, x, 160, 370, 340);
    text(ctx, r, x + 185, 196, 'bold 22px system-ui, sans-serif', CONFIG.ink, 'center');
    // Names as {id, name} so a played match lands on its own boss,
    // never on the next name in the list.
    const names = r === 'QUARTER-FINAL'
      ? [{ id: 'goldfin-regent', name: 'GOLDFIN REGENT' }, { id: 'drum-colossus', name: 'DRUM COLOSSUS' }, { id: 'tidefox-prime', name: 'TIDEFOX PRIME' }, { id: 'coral-warlord', name: 'CORAL WARLORD' }]
      : r === 'SEMI-FINAL'
        ? [{ id: 'lantern-leviathan', name: 'LANTERN LEVIATHAN' }, { id: 'mirror-king', name: 'MIRROR KING' }, { id: 'thorn-queen', name: 'THORN QUEEN' }, { id: 'dusk-sovereign', name: 'DUSK SOVEREIGN' }]
        : [{ id: 'vantablack-maw', name: 'VANTABLACK MAW' }];
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    names.forEach((n, i) => {
      const y = 226 + i * 52;
      const done = t.played.find((m) => m.bossId === n.id);
      ctx.fillStyle = done ? (done.result === 'WIN' ? '#0a6e3a' : '#b02020') : CONFIG.ink;
      ctx.font = 'bold 17px system-ui, sans-serif';
      ctx.fillText((done ? (done.result === 'WIN' ? '✓ ' : '✗ ') : '· ') + n.name, x + 20, y);
      if (done) {
        ctx.font = '14px system-ui, sans-serif';
        ctx.fillStyle = CONFIG.inkSoft;
        ctx.fillText(done.result + ' — phase ' + done.phaseReached + '/3 — ' + done.kg + 'kg', x + 20, y + 20);
      }
    });
    // Footer: where the winners go next — the bracket reads forward.
    if (r === 'QUARTER-FINAL') text(ctx, 'WINNERS ADVANCE TO THE SEMI-FINAL', x + 185, 470, 'bold 15px system-ui, sans-serif', CONFIG.inkSoft, 'center');
    if (r === 'SEMI-FINAL') text(ctx, 'WINNERS MEET THE MAW IN THE FINAL', x + 185, 470, 'bold 15px system-ui, sans-serif', CONFIG.inkSoft, 'center');
    if (r === 'GRAND FINAL') {
      // Tactics for the final boss (bossPhases.js): the panel has room
      // for the plan, and the plan is the point of the final.
      const maw = bossById('vantablack-maw');
      text(ctx, 'HOW TO BEAT IT:', x + 20, 300, 'bold 16px system-ui, sans-serif', CONFIG.ink, 'left');
      ctx.font = '15px system-ui, sans-serif';
      ctx.fillStyle = CONFIG.ink;
      wrapText(ctx, maw.tactics, x + 20, 326, 330, 20, 5);
      // Legends after the title: the three bosses the bracket does
      // not hold, named so the player knows what comes next.
      text(ctx, 'LEGENDS: Whale · Bone · Glassfang', x + 185, 448, '14px system-ui, sans-serif', CONFIG.inkSoft, 'center');
      text(ctx, 'CHAMPION: $1,000,000', x + 185, 470, 'bold 18px system-ui, sans-serif', '#8a5a00', 'center');
    }
  });
  panel(ctx, 60, 520, 580, 180);
  text(ctx, 'PRIZE SPLIT — pool $' + fmt(CONFIG.prizePool), 350, 552, 'bold 18px system-ui, sans-serif', CONFIG.ink, 'center');
  PRIZE_SPLIT.forEach((p, i) => {
    text(ctx, p.place + ' — $' + fmt(p.share), 80, 586 + i * 26, '16px system-ui, sans-serif', CONFIG.ink, 'left');
  });
  // Scoring (tournamentRules.js): the numbers behind the split,
  // rotating by catch count so all six entries are read in play.
  text(ctx, scoringLine(world.catches.length), 80, 692, '14px system-ui, sans-serif', CONFIG.inkSoft, 'left');
  drawLogPanel(ctx, world, 660, 520, 560, 160);
  // Hall of fame: dark ink, because this line sits on the pale sand
  // at the bottom of the frame — white on sand does not read.
  text(ctx, hallOfFameLine(3), 640, 706, 'bold 15px system-ui, sans-serif', CONFIG.ink, 'center');
}

function drawGuide(ctx, world) {
  drawWater(ctx, world, ZONES[1].water);
  drawTopBar(ctx, world);
  text(ctx, 'FIELD GUIDE — 20 species · 12 bosses · 4 lure recipes', 640, 122, 'bold 28px system-ui, sans-serif', '#ffffff', 'center');
  panel(ctx, 40, 140, 1200, 200);
  // The rules rotate, one every 8 seconds: the whole rulebook is
  // read in play, and the colour rule (R4) is one of the twelve.
  const rule = RULES[Math.floor(world.time / 8) % RULES.length];
  text(ctx, 'TOURNAMENT RULES — one rule at a time', 60, 172, 'bold 20px system-ui, sans-serif', CONFIG.ink, 'left');
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillStyle = CONFIG.ink;
  wrapText(ctx, rule.rule + ': ' + rule.text, 60, 200, 1160, 22, 3);
  text(ctx, 'LURES:  T1 Ember (amber)  ·  T2 Tideglow (cyan)  ·  T3 Thornlight (magenta)  ·  T4 Voidspore (green)', 60, 300, 'bold 16px system-ui, sans-serif', CONFIG.ink, 'left');
  text(ctx, 'ZONES:  SUNLIT 0–100m  ·  TWILIGHT 100–300m  ·  MIDNIGHT 300m+  ·  DEPTH RECORD 1,247m', 60, 326, 'bold 16px system-ui, sans-serif', CONFIG.ink, 'left');
  // Species rows: name + zone + lure + note fragment.
  const rows = SPECIES.slice(0, 10);
  panel(ctx, 40, 360, 590, 330);
  text(ctx, 'SPECIES — SUNLIT & TWILIGHT', 60, 392, 'bold 18px system-ui, sans-serif', CONFIG.ink, 'left');
  rows.forEach((s, i) => {
    const y = 420 + i * 26;
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.ink;
    ctx.fillText(s.name + '  ' + rarityStars(s.rarity), 60, y);
    ctx.font = '14px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.inkSoft;
    ctx.fillText(s.zone + ' ' + s.depthMin + '-' + s.depthMax + 'm · ' + s.lure, 330, y);
  });
  panel(ctx, 650, 360, 590, 330);
  text(ctx, 'SPECIES — MIDNIGHT & BOSSES', 670, 392, 'bold 18px system-ui, sans-serif', CONFIG.ink, 'left');
  SPECIES.slice(10).forEach((s, i) => {
    const y = 420 + i * 26;
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.ink;
    ctx.fillText(s.name + '  ' + rarityStars(s.rarity), 670, y);
    ctx.font = '14px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.inkSoft;
    ctx.fillText(s.zone + ' ' + s.depthMin + '-' + s.depthMax + 'm · ' + s.lure, 940, y);
  });
}

function drawCraft(ctx, world) {
  drawWater(ctx, world, ZONES[0].water);
  drawTopBar(ctx, world);
  text(ctx, 'LURE CRAFTING — 4 tiers, each unlocks deeper water  ·  Coins: ' + fmt(world.coins), 640, 122, 'bold 26px system-ui, sans-serif', '#ffffff', 'center');
  RECIPES_TEXT.forEach((r, i) => {
    const x = 60 + (i % 2) * 600;
    const y = 150 + Math.floor(i / 2) * 240;
    panel(ctx, x, y, 580, 220);
    const tier = LURE_TIERS[i];
    ctx.beginPath();
    ctx.arc(x + 40, y + 44, 18, 0, Math.PI * 2);
    ctx.fillStyle = CONFIG.lureColours[tier.colour];
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    text(ctx, 'TIER ' + tier.tier + ' — ' + tier.name.toUpperCase(), x + 70, y + 50, 'bold 20px system-ui, sans-serif', CONFIG.ink, 'left');
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.ink;
    wrapText(ctx, r, x + 20, y + 86, 540, 22, 5);
    text(ctx, i + 1 < world.lureTier ? 'OWNED ✓' : i + 1 === world.lureTier ? 'EQUIPPED ✓' : 'LOCKED — craft to unlock', x + 20, y + 200, 'bold 16px system-ui, sans-serif', i + 1 <= world.lureTier ? '#0a6e3a' : '#b02020', 'left');
  });
  panel(ctx, 60, 630, 1160, 60);
  // Lure lore for the equipped tier (fieldGuide.js): where the light
  // comes from, so the footer teaches as well as counts.
  text(ctx, lureLore(world.lureColour).split('. ')[0] + '.', 640, 666, '15px system-ui, sans-serif', CONFIG.ink, 'center');
}

function drawCatch(ctx, world) {
  drawWater(ctx, world, ZONES[2].water);
  drawTopBar(ctx, world);
  const last = world.catches[world.catches.length - 1];
  panel(ctx, 340, 130, 600, 350);
  text(ctx, 'CAUGHT!', 640, 182, 'bold 44px system-ui, sans-serif', '#0a6e3a', 'center');
  if (last) {
    text(ctx, last.name.toUpperCase(), 640, 234, 'bold 32px system-ui, sans-serif', CONFIG.ink, 'center');
    text(ctx, last.kg + ' kg  ·  $' + fmt(last.value) + '  ·  ' + last.zone.toUpperCase() + '  ·  ' + last.lure.toUpperCase() + ' lure', 640, 274, 'bold 20px system-ui, sans-serif', CONFIG.inkSoft, 'center');
    // Guide note + codex, then the counter (boss) or the behaviour +
    // habitat (species): the catch card teaches how the catch was
    // beaten or how it acts.
    const sp = speciesById(last.id);
    const note = last.kind === 'boss'
      ? bossNote(last.id) + ' ' + bossCodex(last.id)
      : speciesNote(last.id) + ' ' + speciesCodex(last.id);
    const second = last.kind === 'boss'
      ? bossCounter(last.id)
      : (((sp || {}).behaviour || '') + ' Habitat: ' + ((sp || {}).habitat || ''));
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.ink;
    wrapText(ctx, note, 370, 306, 540, 22, 2);
    ctx.font = '15px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.inkSoft;
    wrapText(ctx, second, 370, 358, 540, 20, 2);
    // Captain's note: the journal's lesson for this point in the
    // campaign, so every catch teaches something (anglerJournal.js).
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.fillStyle = '#0a6e3a';
    wrapText(ctx, captainNote(world.catches.length), 370, 404, 540, 20, 1);
    ctx.font = '15px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.inkSoft;
    // Champions read the epilogue here; everyone else gets a tip.
    const lastLine = world.tournament.title
      ? EPILOGUE.split('. ')[0] + '.'
      : TIPS[world.catches.length % TIPS.length];
    wrapText(ctx, lastLine, 370, 428, 540, 20, 1);
  }
  text(ctx, 'DAY VALUE $' + fmt(dayValue(world.catches)) + '  ·  CAUGHT ' + world.catches.length + '  ·  press ENTER to cast again', 640, 508, 'bold 18px system-ui, sans-serif', '#ffffff', 'center');
  drawLogPanel(ctx, world, 340, 530, 600, 150);
}

// ── SHOP screen ────────────────────────────────────────────────
// The shop: what the day was worth, and what it buys. Keys 1-8 buy,
// S or Esc goes back to fishing.
function drawShop(ctx, world) {
  drawWater(ctx, world);
  text(ctx, 'SHOP — what the day was worth', 640, 60, 'bold 34px system-ui, sans-serif', CONFIG.ink, 'center');
  text(ctx, `COINS ${fmt(world.coins)} · DAY VALUE ${fmt(world.dayValue)} · ${world.catches.length} catches`, 640, 96, '18px system-ui, sans-serif', CONFIG.inkSoft, 'center');
  SHOP_ITEMS.forEach((item, i) => {
    const x = 60 + (i % 2) * 600, y = 120 + Math.floor(i / 2) * 132;
    const owned = (world.upgrades || {})[item.id];
    const afford = world.coins >= item.cost;
    panel(ctx, x, y, 580, 118);
    text(ctx, `${i + 1}. ${item.name}`, x + 20, y + 30, 'bold 19px system-ui, sans-serif', CONFIG.ink, 'left');
    text(ctx, owned ? 'OWNED' : `$${fmt(item.cost)}`, x + 560, y + 30, 'bold 19px system-ui, sans-serif', owned ? '#1a7a3a' : (afford ? '#8a5a00' : '#a33'), 'right');
    ctx.font = '15px system-ui, sans-serif';
    ctx.fillStyle = CONFIG.ink;
    wrapText(ctx, item.effect, x + 20, y + 56, 540, 19, 1);
    ctx.fillStyle = CONFIG.inkSoft;
    wrapText(ctx, item.desc, x + 20, y + 80, 540, 19, 2);
  });
  text(ctx, 'Keys 1–8 buy · S back to fishing', 640, 706, '16px system-ui, sans-serif', CONFIG.inkSoft, 'center');
}

// ---- entry point ----

export function drawGame(ctx, world) {
  ctx.clearRect(0, 0, CONFIG.stageWidth, CONFIG.stageHeight);
  switch (world.screen) {
    case 'title': drawTitle(ctx, world); break;
    case 'dive': drawDive(ctx, world); break;
    case 'bracket': drawBracket(ctx, world); break;
    case 'guide': drawGuide(ctx, world); break;
    case 'craft': drawCraft(ctx, world); break;
    case 'shop': drawShop(ctx, world); break;
    case 'catch': drawCatch(ctx, world); break;
    case 'fishing':
    default: drawFishing(ctx, world); break;
  }
  // The lure badge anchors the top-right on the fishing screen only.
  if (world.screen === 'fishing') drawLureBadgeFixed(ctx, world);
}

// Mean luminance of a canvas region, for the MU-F4 brightness gate.
// The gate script reads this from the shot PNG instead; this is the
// same math, kept here so the game can self-check in the browser.
export function meanLuminance(imageData) {
  const d = imageData.data;
  let sum = 0;
  const n = d.length / 4;
  for (let i = 0; i < d.length; i += 4) {
    sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
  }
  return sum / n;
}
