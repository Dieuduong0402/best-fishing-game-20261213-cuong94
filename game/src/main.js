// ABYSSAL HOOK — main.js
// One job: the game loop and the screen flow. World computes, render
// draws, input reports — this file only wires them together and steps
// time at 1/60s, the way the starter's architecture does.
// Play: title -> dive (pick a zone) -> fishing (cast, wait, strike,
// fight) -> catch -> cast again. G guide, B bracket, C craft, T title.

import { CONFIG } from './config.js';
import { newWorld, seedAmbient, cast, strike, tickFight, tickWorld, pickTarget } from './abyssWorld.js';
import { drawGame } from './abyssRender.js';
import { bindInput, ZONE_CARDS, inside } from './input.js';
import { shotFromUrl, stageShot } from './shots.js';
import { tickSonar } from './sonar.js';
import { zoneFieldNote } from './fieldGuide.js';
import { buyShopItem, SHOP_ITEMS } from './shopCatalog.js';

// First sentence of a zone field note, for the one-line dive message.
function zoneNoteLine(zoneId) {
  return zoneFieldNote(zoneId).split('. ')[0] + '.';
}

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function fitCanvas() {
  const scale = Math.min(window.innerWidth / CONFIG.stageWidth, window.innerHeight / CONFIG.stageHeight);
  canvas.style.width = Math.floor(CONFIG.stageWidth * scale) + 'px';
  canvas.style.height = Math.floor(CONFIG.stageHeight * scale) + 'px';
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

// Staged shot? Build the scene through the real world and stop there:
// no loop, no input, just two draws and the ready flag.
const shot = shotFromUrl(window.location.href);
if (shot) {
  canvas.width = CONFIG.stageWidth;
  canvas.height = CONFIG.stageHeight;
  stageShot(ctx, shot.name, shot.seed);
} else {
  startGame();
}

function startGame() {
  canvas.width = CONFIG.stageWidth;
  canvas.height = CONFIG.stageHeight;
  const seed = (Date.now() % 100000) | 0;
  const world = newWorld(seed);
  seedAmbient(world);
  const sonar = { pings: [], time: 0, rangeM: 1200 };
  let reeling = false;
  let last = performance.now();

  function screenAction(action) {
    if (action === 'title') world.screen = 'title';
    if (action === 'guide') world.screen = 'guide';
    if (action === 'bracket') world.screen = 'bracket';
    if (action === 'craft') world.screen = 'craft';
    // Shop toggles: S opens it from anywhere, S again goes fishing.
    if (action === 'shop') world.screen = world.screen === 'shop' ? 'fishing' : 'shop';
    // Buying only works on the shop screen; zone keys are ignored there.
    if (action.startsWith('buy-') && world.screen === 'shop') {
      const n = Number(action.slice(4)) - 1;
      if (SHOP_ITEMS[n]) buyShopItem(world, SHOP_ITEMS[n].id);
    }
    // Zone keys are ignored on the shop screen (digits buy there).
    if ((action === 'zone-1' || action === 'zone-2' || action === 'zone-3') && world.screen !== 'shop') {
      const zones = ['sunlit', 'twilight', 'midnight'];
      world.zoneId = zones[Number(action.slice(-1)) - 1];
      world.screen = 'fishing';
      world.fish.state = 'idle';
      world.message = 'Dove to ' + world.zoneId.toUpperCase() + ' — ' + zoneNoteLine(world.zoneId) + ' Click to cast.';
    }
  }

  function castOrAdvance() {
    if (world.screen === 'title' || world.screen === 'dive') {
      world.screen = 'dive';
      return;
    }
    if (world.screen === 'catch') {
      world.screen = 'fishing';
      world.fish.state = 'idle';
      return;
    }
    if (world.screen === 'guide' || world.screen === 'bracket' || world.screen === 'craft' || world.screen === 'shop') {
      world.screen = 'fishing';
      return;
    }
    if (world.screen !== 'fishing') return;
    if (world.fish.state === 'idle' || world.fish.state === 'done') {
      // Boss fight when the bracket says so: every 4th cast in a zone
      // with an unbeaten boss challenges that boss.
      const wantBoss = world.catches.length > 0 && world.catches.length % 4 === 3;
      const t = pickTarget(world, world.zoneId, wantBoss);
      world.target = t.data;
      world.targetKind = t.kind;
      cast(world);
    } else if (world.fish.state === 'waiting') {
      strike(world);
    }
  }

  const input = bindInput(canvas, {
    onCast: castOrAdvance,
    onStrike: () => {
      if (world.screen === 'fishing' && world.fish.state === 'waiting') strike(world);
    },
    onReelStart: () => { reeling = true; },
    onReelEnd: () => { reeling = false; },
    onKey: screenAction,
  });

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CONFIG.stageWidth;
    const y = ((e.clientY - rect.top) / rect.height) * CONFIG.stageHeight;
    if (world.screen === 'dive') {
      for (const card of ZONE_CARDS) {
        if (inside(x, y, card)) {
          world.zoneId = card.zone;
          world.screen = 'fishing';
          world.fish.state = 'idle';
          world.message = 'Dove to ' + card.zone.toUpperCase() + ' — ' + zoneNoteLine(card.zone) + ' Click to cast.';
        }
      }
    }
  });

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    tickWorld(world, dt);
    if (world.screen === 'fishing' && world.fish.state === 'fight') {
      tickFight(world, dt, reeling || input.isReeling());
    }
    tickSonar(sonar, dt, world.sub.x, world.sub.y);
    drawGame(ctx, world);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
