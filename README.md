# Rolling Bones

A single-player, isometric tactics RPG for Android: ten heroes, up to three followers, three lands to roam, and turn-based fights on a grid.

![Exploring](docs/world.png)
![A fight](docs/fight.png)
![The map](docs/map.png)

## Install on a phone

1. On the phone, download [`dist/RollingBones.apk`](dist/RollingBones.apk).
2. Open it and allow installs from your browser when Android asks.
3. Play in landscape. It works offline and asks for no permissions.

Needs Android 7 or newer, with an up-to-date Android System WebView. Heroes from version 2 carry over. Older games (the version 1 party RPG and *Carillon*) are in this repository's history.

## Credits

The Deepcaller's tentacles: [Designed by Magnific](https://www.magnific.com), under its free licence. That licence doesn't allow sharing the picture itself, so `www/a/props5.webp` is not in this repository and a build from source needs its own. The APK has it.

## What's in it

- **World:** three lands of open country, 272 areas in all, plus the rooms of 24 dungeons. The Isle of Owing is for levels 1 to 50, the Far Shore for 50 to 75, and the Long Odds for 75 to 100. Nine waystones to travel between, three on each island, a world map and automatic walking.
- **Classes:** Berserker, Trickster, Hexer, Mud Priest, Corsair, Deepcaller, Gravewalker, Mimic, Assassin and Ranger, 16 spells each. Every spell has five ranks, and every rank changes what it does: further pushes, longer jumps, more range, lower costs, stronger curses. Levels 1 to 100.
- **Story:** a 104-part main quest in 24 chapters, 15 long side stories, a handful of errands worth remembering and one bounty a day. Bosses can be fought in any order.
- **Heroes:** one save holds all ten classes. Swap any time outside a fight. Bag, coins, jobs and quests are shared. Worn gear and boss dice belong to each hero, and each class has its own story.
- **Roles:** every class has its own job, a passive nobody else has, and team spells: a Bruiser, a Saboteur, a Curser, a Healer, a Bomber, a Mover, a Summoner, a Protector, a Striker and a Sharpshooter.
- **Followers:** a quest at level 25 lets another of your heroes fight beside you, and a second joins at 75. You play their turns or put them on Auto.
- **Recipes and Bestiary:** the Journal lists every recipe. Tap an ingredient to jump to the monster that drops it, or to see where it's gathered, made or found. The Bestiary says where each monster lives and shows it on the map.
- **Placement:** two groups of starting squares, left and right, with the foes between them.
- **Sets are the chase:** past the first region, each one has two. A **crafted set** of seven, made from parts that only its own monsters carry, the boss's part, refined goods and rare finds. And a **found set** of four that nobody can make: 2% from three particular monsters (12% if starred) and 20% from the boss. Wear a whole one and it wakes a power (`src/sets.js`). Hunt a set from the Journal and it stays on screen. The Bestiary lists every chance.
- **The market:** shops sell a few parts a day, dear, and buy your spares (`src/market.js`).
- **345 materials:** raw, refined at a bench, rare finds while gathering, and a part for every monster.
- **Foes spread out:** each group splits into random knots and starts anywhere on the field, a fair walk from you.
- **Teams have it a little easier:** every follower brings more foes, but no tougher ones (bosses get 80% more health), and 20% more experience, coins, materials and gear chance (`src/team.js`).
- **The High Tables:** at level 100, every dungeon again in ten steps, each harder, with new rules, Mythic gear, boss dice above six and six Grand Dice. Bring a third follower.
- **Dungeons:** each is weak to one element and resists another, so every class has places it shines and places it struggles. One free visit a day each, then keys.
- **Soft caps:** a stat's first 100 cost 1 point each, the next 100 cost 2, and so on.
- **Elder Bones:** eight bones, one of each in the whole game. Each lies in the lair of the giant it belonged to (levels 50, 60, 70, 80, 90 and three at 100), who uses its power on you. 3% a win, no pity. A hero can carry three. All eight wake the last giant. Every lair has its own story. The Smallest Bone, ten parts from level 15, opens the first; the other seven giants call from level 58 on, and each makes you fight the way its bone does (`src/attune.js`).
- **Boss dice:** 24 dungeons, each with a boss that can drop its own die. When one drops, everybody who's out gets it, and you unlock up to 9 slots.
- **Homestead:** a plot all your heroes share, with five buildings to raise and goods to collect each day.
- **On guard:** past level 3, monsters take 75% less from direct hits in round one, 50% less in round two and 25% less in round three. Melee hits lose only half of that. Traps, barrels, poison and burning ground ignore it.
- **Red squares:** heavy and ranged monsters mark the ground, and the blow lands at the start of their next turn.
- **Stats are bought:** a level gives 5 stat points and 1 spell point, and nothing else. Health and damage come from points and gear. AP and MP can’t be bought.
- **Edges:** stepping or being pushed onto the outermost squares costs health, MP or AP depending on the region. So does starting a turn there from round two. It works on monsters too.
- **Dodge and Lock:** walking away from somebody next to you is a d20 roll of your Dodge against their Lock. Fail and you lose half your MP and 1 AP. Jumps, dashes and invisibility always get away.
- **One difficulty:** every level between two fighters is worth 5% damage each way, and bosses are walls: gear up, or outplay them.
- **Combat log:** the last few spells and their damage show in the corner, with the whole fight behind the Log button.
- **Challenges:** most fights come with one or two dares, such as winning without touching the edge. Each one met pays extra XP, coins and drops.
- **Achievements:** 67 goals that pay coins and renown. Every 100 renown is 1% more XP and coins for every hero, and some give a title.
- **Hunting:** hares, grouse, foxes, deer and boars roam the wild. Shoot when the closing ring meets the gold one.
- **Lockpicking:** treasure chests are locked. Stop the light in the gold for each pin: three slips jam it until tomorrow. Chests lock again every day. Each has a 30% chance of a trim and a 10% chance of a relic, and crafted gear from the second set up needs them.
- **Danger:** Easy, Fair, Hard, Deadly or Hopeless is worked out from your gear, health, spells and followers against the foes’. It’s roughly your chance of winning on Auto: over 90%, 65%, 35%, 10%, or less.
- **Line of sight:** spells and charges stop at walls unless the spell says it goes over obstacles.
- **Dying:** your ghost wakes at the nearest waystone you’ve lit and walks back to your body, at half your usual speed.
- **Ambushes:** starred champions, and groups five or more levels above you, attack when you come within five squares. Anything eight or more levels below you leaves you alone.
- **Inspecting:** tap anybody in a fight, on any turn, for a side panel with their health, resistances and spells. Tap anywhere else to close it.
- **Colours:** three parts of every hero, 22 colours each, at creation or later from the Hero screen.
- **Professions:** Woodcutter, Miner, Herbalist, Fisher, Hunter, Lockpicker, Smith, Tailor, Cobbler, Alchemist, Cook and Runesmith, each to level 100. Handmade gear is much stronger than drops: in the two elements you pick, with a finish you choose and runes up to +8. Meals and elixirs go in the bag, and each lasts one fight. Settings can use them for you before every fight.
- **Auto-fight:** Aggressive, Balanced or Defensive, remembered for each hero.
- **Comfort:** follow a quest with an arrow, cast from the turn order, undo a move, danger view, auto-gather for mastered jobs, wear best.

## Building

```
npm install
node tools/build.mjs                        # bundles src/ into www/
KS=your.keystore KSPASS=... tools/apk.sh    # builds and signs dist/RollingBones.apk (needs the Android SDK tools)
```

Every creature has a resistance or a weakness for each element (`src/data.js`): ordinary ones within 50%, champions up to 75%, and bosses more the deeper you go. The Corsair's powder kegs are set down, climb through six tiers (up to tier three alone, further with priming spells), set off any other keg within two squares, can be shoved about, and are blown up with Light the Fuse or a gun (`kegs`, `chain` and `explode` in `src/fight.js`).

Towns also have a shop and an inn to walk into, and the homestead's house has an inside that grows with it (`src/rooms.js`, `src/inns.js`). `tools/furniture.py` draws the beds and counters, and `tools/house.mjs` uses every room with real taps.

The Isle of Owing (levels 1 to 50) is 731 screens. Each letter of `WORLD` there is a block of six, three across and two down: the first keeps the old id (`4,3`) and holds whatever people, dungeons and quests point at, the other five (`4.3,3` to `4.6,3.5`) are open country with monsters, gathering, fishing and hunting but no locked chests. `ZL` lists the lettered screens of a zone, `ZA` all of them.

A place's "for level" is where heroes in crafted gear win about half its fights on Auto, alone or with a follower, whichever you have with you (`fitLv` in `src/team.js`, checked by `tools/ready.mjs`). A dungeon's is where its boss is beaten half the time (`fitDun`). The giants' lairs keep their own level. The number over a group is its monsters' own levels added up.

Fights happen on a bigger field: the screen you're on with the land around it opened up, 19 by 28 squares (`arena` in `src/gen.js`), seen through a camera (`view` in `src/iso.js`, `cam` in `src/battle.js`). It follows whose turn it is; drag to look around, pinch to zoom. Only the very first fight, Pim's lesson, stays on the plain screen.

Towns are as big as they need to be: Mudwick is two screens, Port Tarry and Hearthhold three, Newpenny and Lastlight four (`QUARTER` in `src/gen.js`). The six workshops stand along those streets, and each is a building to walk into (`src/rooms.js`; ids like `h1,4:smith`). `tools/pack7.py` turns the pixel art furniture into smooth cartoon props with `tools/smooth.py`, and `tools/row.mjs` walks every street and into every workshop.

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
node tools/buy.mjs [folder]                  # levels give points only; the dungeon box
node tools/crowd.mjs [folder]                # what stands on the map is what you fight
node tools/tent.mjs [folder]                 # the Deepcaller's tentacles
node tools/chests.mjs [folder]               # materials only chests hold
node tools/tricks.mjs [folder]               # the Trickster's three tricks
node tools/refund.mjs                       # points once spent on AP and MP come back
node tools/guard.mjs                        # how much On guard takes off ranged and melee hits
node tools/kits.mjs                         # the Mud Priest, Mimic and Gravewalker
node tools/blood.mjs                        # what the Berserker's spells cost him
node tools/mend.mjs                         # followers heal at the hero's pace
node tools/hex.mjs [folder]                  # the Hexer's curses
node tools/behind.mjs [folder]               # facing, and the Assassin's crits from behind
node tools/lock.mjs [folder]                 # lockpicking, and the ghost's pace
node tools/risk.mjs field|boss [seconds]     # does the danger rating match played-out fights?
node tools/team.mjs                         # swapping heroes, dungeon keys, soft caps
node tools/duo.mjs quest|ambush|old            # the level 25 quest, ambushes, older saves
node tools/calm.mjs                           # when fierce monsters attack, and waystone areas without any
node tools/craft.mjs                          # gear in any two elements
node tools/score.mjs sums|page                # the numbers on the victory screen
node tools/attune.mjs rules|play N|door|saves  # the giants' own stories
node tools/gather.mjs [folder]                  # every wood, stone, herb and fish, on the map and in the bag
node tools/share.mjs [folder] [small]           # a die drops for everybody who's out; weak monsters leave you alone
node tools/drops.mjs odds|book               # how rare gear is, and the Bestiary
node tools/recipes.mjs                       # the Recipes tab, its links, and where monsters live
node tools/flanks.mjs                        # starting squares: a group on each side
node tools/sets.mjs odds|play [folder]        # set powers, parts, the market and hunting a set
node tools/old72.mjs                         # a save from before 7.2
node tools/edge.mjs                           # nobody starts on the edge, Auto keeps off it
node tools/bare.mjs                           # the eye button that hides the buttons
node tools/faces.mjs                          # every hero on one Hero screen
node tools/apart.mjs                          # foes start in separate spots, never the same way twice
node tools/crowd.mjs [folder]                  # a team meets more foes, for better pay
node tools/place.mjs                          # placing followers before a fight
node tools/ear.mjs start|story|saves          # the story that opens the lairs
node tools/bones.mjs lair|shrine|lose        # giants' lairs, carrying bones, the last table
node tools/late.mjs crew|sea|high           # followers, the third land, the High Tables
node tools/auto.mjs 10 all bold,even,safe   # how each class fights on Auto
node tools/style.mjs                        # auto-fight styles, handmade gear, the spell bar
node tools/track.mjs                        # quest arrows and turn-order portraits
node tools/extra.mjs errands|lose|save|sizes|half|far|dice
```

Characters, tiles and effects are from CraftPix packs. Fonts: Pirata One and Alegreya Sans (OFL).

Growth: 5 stat points and 1 spell point a level, ten spell points to take a spell to rank 5, and gear whose best stat stays within `topStat` in `src/data.js` (10 up to level 20, under 30 until level 60). `SPELLAT` says when spells arrive, while monsters keep their full strength: groups at a hero's own level are meant to need good gear and careful play. `tools/lean.mjs` checks all of it and that older saves convert.

My rules: players can write their own orders for Auto, as in "A friend is under 50% → Mud Balm". `src/gambit.js` holds the tests a rule can make, `src/rules.js` is the editor, and `plan()` in `src/brain.js` tries the rules from the top before falling back on a style. `tools/rules.mjs` checks them.
