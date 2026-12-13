// ABYSSAL HOOK — lureCraft.js
// One job: the four lure tiers, what they cost, what they unlock, and
// whether a catch can be crafted into the next tier.
// A lure is the game's one resource with two jobs (MU-F3): it attracts
// the boss AND it is the boss's weakness. Crafting is progression you
// can count: 4 tiers, each with a recipe the player can read.

import { LURE_TIERS } from './config.js';

export const TIER_COUNT = LURE_TIERS.length; // 4

// Recipe parts: each tier above 1 is crafted from catches + coins.
// craftFrom names the exact catch the recipe needs, so the player
// knows what to fish for next.
export const RECIPES = [
  { tier: 1, name: 'Ember Lure', colour: 'amber', cost: 0,
    needs: [{ item: 'starter kit', count: 1 }],
    makes: 'A warm coal-bright bead. Sunlit fish cannot resist it.',
    unlocks: 'SUNLIT zone (0-100m) and the quarter-final bracket.' },
  { tier: 2, name: 'Tideglow Lure', colour: 'cyan', cost: 400,
    needs: [{ item: 'Sunperch catch', count: 3 }, { item: 'Glowscale', count: 1 }],
    makes: 'Cold tide light in a glass eye. Twilight bosses chase it.',
    unlocks: 'TWILIGHT zone (100-300m) and the semi-final bracket.' },
  { tier: 3, name: 'Thornlight Lure', colour: 'magenta', cost: 1200,
    needs: [{ item: 'Twilight catch', count: 3 }, { item: 'Thornfin', count: 1 }],
    makes: 'A thorn of hunting pink. Midnight bosses strike it blind.',
    unlocks: 'MIDNIGHT zone (300m+) and the grand final.' },
  { tier: 4, name: 'Voidspore Lure', colour: 'green', cost: 3000,
    needs: [{ item: 'Midnight catch', count: 3 }, { item: 'Voidspore', count: 1 }],
    makes: 'Spore light from the trench floor. Legends answer only this.',
    unlocks: 'ABYSSAL LEGENDS: four legendary bosses after the title.' },
];

// Can this inventory craft this tier? Inventory is { coins, parts }.
export function canCraft(tier, inventory) {
  const recipe = RECIPES[tier - 1];
  if (!recipe) return { ok: false, why: 'no such tier' };
  if (inventory.coins < recipe.cost) {
    return { ok: false, why: `needs ${recipe.cost} coins, have ${inventory.coins}` };
  }
  for (const need of recipe.needs) {
    const have = inventory.parts[need.item] || 0;
    if (have < need.count) {
      return { ok: false, why: `needs ${need.count}x ${need.item}, have ${have}` };
    }
  }
  return { ok: true, why: 'ready to craft' };
}

// Craft tier: spend the cost and parts, return the new lure tier.
export function craft(tier, inventory) {
  const check = canCraft(tier, inventory);
  if (!check.ok) return { ok: false, why: check.why };
  const recipe = RECIPES[tier - 1];
  inventory.coins -= recipe.cost;
  for (const need of recipe.needs) {
    inventory.parts[need.item] = (inventory.parts[need.item] || 0) - need.count;
  }
  return { ok: true, lure: LURE_TIERS[tier - 1], why: `${recipe.name} crafted` };
}

// The weakness colour of a boss, and whether a lure colour matches it.
// Right colour: damage x2 and the line holds. Wrong colour: strain.
export function colourMatch(lureColour, bossWeakness) {
  return lureColour === bossWeakness;
}

// Human line for the cover: the mechanic in one sentence (MU-F3).
export const MECHANIC_LINE =
  'Glow the right colour and the boss is yours — wrong colour and the line snaps.';
