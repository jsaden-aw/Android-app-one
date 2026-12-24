# Rolling Bones

A single-player, isometric tactics RPG for Android: one hero, an open coast, and turn-based fights on a grid.

![Exploring](docs/world.png)
![A fight](docs/fight.png)

## Install on a phone

1. On the phone, download [`dist/RollingBones.apk`](dist/RollingBones.apk).
2. Open it and allow installs from your browser when Android asks.
3. Play in landscape. It works offline and asks for no permissions.

Needs Android 7 or newer, with an up-to-date Android System WebView. Version 2 replaces the party RPG that was version 1, which is still in this repository's history along with the earlier game, *Carillon*.

## What's in it

- **World:** 30 joined areas in 6 regions plus a village, open from the start. Waystones for fast travel.
- **Fights:** AP and MP, range, line of sight, area spells, pushing into obstacles, traps, burning ground, totems and invisibility.
- **Classes:** Berserker, Trickster, Hexer and Mud Priest, 8 spells each with 5 ranks. Level cap 30.
- **Loot:** 7 slots, 6 gear sets, 4 rarities, gathering and crafting.
- **To do in any order:** 5 dungeons with bosses, 11 errands, endless bounties, and a bestiary.

## Building

```
npm install
node tools/build.mjs                        # bundles src/ into www/
KS=your.keystore KSPASS=... tools/apk.sh    # builds and signs dist/RollingBones.apk (needs the Android SDK tools)
```

`tools/pack.py` makes the sheets in `www/a` from the original art packs.

## Checking

```
node tools/sim.mjs 40 field                 # win rates in ordinary fights
node tools/sim.mjs 40 dun                   # win rates in dungeons
node tools/world.mjs                        # every area is joined up and has room to fight
node tools/play.mjs viking start            # plays the opening with real taps (needs Playwright)
node tools/play.mjs viking 3                # plays a dungeon, 0 to 4
node tools/extra.mjs errands|lose|save|sizes
```

Characters, tiles and effects are from CraftPix packs. Fonts: Pirata One and Alegreya Sans (OFL).
