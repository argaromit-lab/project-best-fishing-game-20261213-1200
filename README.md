# Lumenwake

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![Rank](https://make.fun/badge/best-fishing-game-20261213-1200/argaromit-lab/project-best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![Reward](https://make.fun/badge/best-fishing-game-20261213-1200/argaromit-lab/project-best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

A sea of lost constellations and thirty luminous sea monsters. An original, entirely procedural fishing expedition for the make.fun bounty [Make the best fishing game](https://make.fun/bounty/best-fishing-game-20261213-1200).

## Play

Run `node serve.ts`, then open http://127.0.0.1:8080. No installation or build step. All playable files are under `game/`; any static HTTP server works. Node 22.18+ is needed only for the local server and competition packaging.

Hold **Space** or the cast button to charge. Release in the marked band for a perfect cast. Let the lure descend, or tap to choose its depth. Strike when the float flashes. Hold to reel, use **A/D** or arrows to lean against the pull, and release the reel during surges. Keep moderate tension: red breaks the line; prolonged slack loses the fish. Touch controls offer the same actions.

**B** field guide, **G** outfitter, **I** catch log, **M** sea chart, **Q** sonar, **E** stardust, **P/Escape** pause. Sound is opt-in. Browser-local progress saves automatically.

## Expedition

Thirty species in five rarity tiers and five seas. Seven fight behaviors, species-specific silhouettes, depth and weather affinities, weight records and lore. Four upgrade tracks with five levels each, four reusable lures, sonar and stardust supplies. Sell held fish to buy equipment; release fish for research and conservation grants. Discovery thresholds and vessel upgrades unlock deeper seas. Discover all thirty to restore the constellation, then pursue weight records.

Casting power chooses depth; matching depth, weather and lure changes encounter probabilities. Surges punish continuous reeling, countersteering reduces tension, and recovery windows reward timing. Gear affects actual simulation values. Day/night and clear/mist/rain cycles alter atmosphere and encounter weighting.

## make.fun starter kit integration

`main.ts` uses the mandatory unchanged `vendor/makefun-game.ts` from the official kit to copy `game/` and the real browser captures in `screenshots/` into the output directory and build the dossier. Run `$env:MAKEFUN_OUTPUT_DIR='out'; node main.ts` in PowerShell. The production runtime uses `/output`, standard library only, and no network. Game source, art and Web Audio effects are independently authored; no starter gameplay is used.

The official scorer is server-only. Local test evidence and limitations are recorded in `QA.md`; local verification is not an official score or a guarantee of placement.
