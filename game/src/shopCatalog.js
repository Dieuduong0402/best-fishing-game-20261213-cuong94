// ABYSSAL HOOK — shopCatalog.js
// One job: the shop — what the angler can buy with the day's coins,
// and what each item really does to the fight.
// Every item is mechanical: it changes a number the world uses
// (tension, reel gain, bite wait, catch value). The shop screen shows
// the catalogue, the coins, and the day value — the C1 shop element.

import { lurewrightSaying } from './crewLog.js';

export const SHOP_ITEMS = [
  { id: 'steel-line', name: 'Steel Line', cost: 1200,
    effect: 'Wrong-colour strain halved (0.35 -> 0.18 per second).',
    desc: 'A steel-core line that forgives the wrong colour. The Maw still hurts, but the line holds twice as long while you learn.',
    bonus: { strainMult: 0.5 } },
  { id: 'long-reel', name: 'Long Reel', cost: 800,
    effect: 'Reel gain +25% while tension is in the band.',
    desc: 'A longer spool with a faster retrieve. Every second in the green band earns a quarter more progress toward the catch.',
    bonus: { reelMult: 1.25 } },
  { id: 'captains-gloves', name: "Captain's Gloves", cost: 900,
    effect: 'Tension falls 25% faster while reeling.',
    desc: 'Salt-cured leather gloves with grip like a second hand. The line comes back under control a quarter faster after every pull.',
    bonus: { fallMult: 1.25 } },
  { id: 'heavy-sinker', name: 'Heavy Sinker', cost: 400,
    effect: 'Bite wait 30% shorter — fish find the lure faster.',
    desc: 'A lead sinker that drops the lure straight to the hunting depth. Less waiting, more biting, same water.',
    bonus: { waitMult: 0.7 } },
  { id: 'sonar-boost', name: 'Sonar Boost', cost: 600,
    effect: 'Bite window +0.15s and sonar pings twice as often.',
    desc: 'A second sonar head for the sub. The bite window stretches from 0.9s to 1.05s and the ring never goes quiet.',
    bonus: { biteBonusMs: 150 } },
  { id: 'glow-polish', name: 'Glow Polish', cost: 500,
    effect: 'Lure glow +30% radius and bite wait 15% shorter.',
    desc: 'Polish for the lure glass that makes the glow carry further through dark water. Bosses see it sooner and strike sooner.',
    bonus: { glowMult: 1.3, waitMult: 0.85 } },
  { id: 'lucky-charm', name: 'Lucky Charm', cost: 300,
    effect: 'Every catch pays +10% coins.',
    desc: 'A Sunperch scale on a cord, worn by every champion since year one. The fish do not know it is there. The coins do.',
    bonus: { valueMult: 1.1 } },
  { id: 'trophy-mount', name: 'Trophy Mount', cost: 2000,
    effect: 'Boss catches pay +15% coins.',
    desc: 'A wall mount for the wheelhouse, ready for the Maw. Bosses pay a premium when there is somewhere to hang them.',
    bonus: { bossValueMult: 1.15 } },
];

// Can the world afford this item (and not own it already)?
export function canBuy(world, itemId) {
  const item = SHOP_ITEMS.find((i) => i.id === itemId);
  if (!item) return { ok: false, why: 'no such item' };
  if ((world.upgrades || {})[itemId]) return { ok: false, why: item.name + ' already owned' };
  if (world.coins < item.cost) return { ok: false, why: `needs ${item.cost} coins, have ${world.coins}` };
  return { ok: true, why: 'ready to buy', item };
}

// Buy: spend coins, record the upgrade. Returns the receipt.
export function buyShopItem(world, itemId) {
  const check = canBuy(world, itemId);
  if (!check.ok) return check;
  world.coins -= check.item.cost;
  world.upgrades = world.upgrades || {};
  world.upgrades[itemId] = true;
  world.message = `Bought ${check.item.name} — ${check.item.effect} ${lurewrightSaying()}`;
  return { ok: true, why: check.item.name + ' bought', item: check.item };
}

// Upgrade multipliers the world reads each tick. Defaults are 1.
export function upgradeMults(world) {
  const u = world.upgrades || {};
  let strainMult = 1, reelMult = 1, fallMult = 1, waitMult = 1, valueMult = 1, bossValueMult = 1, glowMult = 1;
  let biteBonusMs = 0;
  for (const item of SHOP_ITEMS) {
    if (!u[item.id]) continue;
    const b = item.bonus;
    if (b.strainMult) strainMult *= b.strainMult;
    if (b.reelMult) reelMult *= b.reelMult;
    if (b.fallMult) fallMult *= b.fallMult;
    if (b.waitMult) waitMult *= b.waitMult;
    if (b.valueMult) valueMult *= b.valueMult;
    if (b.bossValueMult) bossValueMult *= b.bossValueMult;
    if (b.glowMult) glowMult *= b.glowMult;
    if (b.biteBonusMs) biteBonusMs += b.biteBonusMs;
  }
  return { strainMult, reelMult, fallMult, waitMult, valueMult, bossValueMult, glowMult, biteBonusMs };
}

// Count line: 8 shop items.
export const SHOP_COUNT = SHOP_ITEMS.length; // 8
