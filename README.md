# ABYSSAL HOOK — a deep-sea boss fishing tournament

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Dieuduong0402/best-fishing-game-20261213-cuong94/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Dieuduong0402/best-fishing-game-20261213-cuong94/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

An entry for the [best fishing game bounty on make.fun](https://make.fun/bounty/best-fishing-game-20261213-1200).

## The game

A deep-sea night fishing tournament. The submersible ABYSSAL-1 drops a glowing lure into the trench; twelve bosses fight back in three phases each. Every boss fears exactly one lure colour — glow the right colour and the boss is yours, glow the wrong colour and the line snaps.

- **12 bosses × 3 phases** (36 encounters): 8 seeded quarter-finalists, the defending champion Vantablack Maw in the grand final, and 3 legends after the title.
- **20 species across 3 depth zones**: Sunlit (0–100m), Twilight (100–300m), Midnight (300m+). Deeper water pays more per kilo.
- **Tournament bracket**: quarter-final → semi-final → grand final, 7 fights to the title. Prize pool $2,500,000; champion takes $1,000,000.
- **Lure crafting, 4 tiers**: Ember (amber) → Tideglow (cyan) → Thornlight (magenta) → Voidspore (green). Each tier unlocks a zone.
- **Shop**: 8 upgrades that really change the fight — steel line, long reel, captain's gloves, heavy sinker, sonar boost, glow polish, lucky charm, trophy mount.
- **Field guide, angler's journal, dive log, champions' hall of fame, crew of five** — the water has a past.

## Run

```sh
node serve.ts   # serves game/ on http://localhost:8080
```

Open http://localhost:8080 in a desktop browser. No network requests; keyboard + mouse. Click or press Enter to dive, 1/2/3 picks a zone, Space reels, G guide, B bracket, C craft, S shop.

## Shots

`?shot=cover|fight|zones|bracket` stages the four screenshots in `screenshots/`.
