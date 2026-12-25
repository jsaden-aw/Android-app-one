# Rolling Bones

A single-player, isometric tactics RPG for Android: nine heroes, one out at a time, two islands to roam, and turn-based fights on a grid.

![Exploring](docs/world.png)
![A fight](docs/fight.png)
![The map](docs/map.png)

## Install on a phone

1. On the phone, download [`dist/RollingBones.apk`](dist/RollingBones.apk).
2. Open it and allow installs from your browser when Android asks.
3. Play in landscape. It works offline and asks for no permissions.

Needs Android 7 or newer, with an up-to-date Android System WebView. Heroes from version 2 carry over. Older games (the version 1 party RPG and *Carillon*) are in this repository's history.

## What's in it

- **World:** two islands of open country, 187 areas in all, plus the rooms of 18 dungeons. The first is for levels 1 to 50, the Far Shore across the sea for 50 to 75. Waystones, a world map and automatic walking.
- **Classes:** Berserker, Trickster, Hexer, Mud Priest, Corsair, Deepcaller, Gravewalker, Mimic and Assassin, 14 spells each. Levels 1 to 75.
- **Story:** a 78-part main quest in 18 chapters, 12 long side stories, one-off errands and endless bounties. Bosses can be fought in any order.
- **Heroes:** one save holds all nine classes. Swap any time outside a fight. Bag, coins, jobs and quests are shared. Worn gear and boss dice belong to each hero, and each class has its own story.
- **Dungeons:** each is weak to one element and resists another, so every class has places it shines and places it struggles. One free visit a day each, then keys.
- **Soft caps:** a stat's first 100 cost 1 point each, the next 100 cost 2, and so on.
- **Boss dice:** 18 dungeons, each with a boss that can drop its own die. Every hero wins their own, and you unlock up to 7 slots.
- **Homestead:** a plot all your heroes share, with five buildings to raise and goods to collect each day.
- **Professions:** Woodcutter, Miner, Herbalist, Smith, Tailor, Cobbler, Alchemist, Cook and Runesmith, each to level 100.
- **Comfort:** follow a quest with an arrow, cast from the turn order, undo a move, danger view, auto-fight, auto-gather for mastered jobs, wear best, three difficulties.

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
node tools/play.mjs open viking squid       # plays the opening with real taps (needs Playwright)
node tools/play.mjs tale main               # plays the main story, or side stories by name
node tools/play.mjs dun 0 3 mimic           # plays dungeons 0 to 3
node tools/jobs.mjs                         # tries every profession
node tools/team.mjs                         # swapping heroes, dungeon keys, soft caps
node tools/track.mjs                        # quest arrows and turn-order portraits
node tools/extra.mjs errands|lose|save|sizes|half|far|dice
```

Characters, tiles and effects are from CraftPix packs. Fonts: Pirata One and Alegreya Sans (OFL).
