# Carillon: The Bell Isles

A solo, turn-based tactical adventure for Android. Every island hangs from the song of a great bell. Someone has stolen the clapper from Tintle's, and the island is sinking.

![Title screen](docs/title.png)
![A fight in the Hushwood](docs/fight.png)

## Install on a phone

1. On the phone, download [`dist/Carillon.apk`](dist/Carillon.apk).
2. Open it and allow installs from your browser when Android asks.
3. Play in landscape. It works offline and asks for no permissions.

Needs Android 7 or newer, with an up-to-date Android System WebView.

## What's in it

- **Hero creator:** 4 classes, 2 builds, 3 hairstyles, 10 hair colours, 8 skin tones, 6 eye colours, 8 outfits, and a name.
- **Clangor** (hammer brawler), **Thrum** (harp-bow archer), **Murmur** (twin-blade trickster), **Chime** (bell-staff mender). Each has 5 spells.
- **Guided opening:** an illustrated intro, a landing-field tutorial, and a coached first fight.
- **Four islands** with quests, a hat shop, a forge, wandering creatures and a boss.
- **Tactical fights:** action and movement points, line of sight, facing and back hits, pushes, poison, shields, summons.
- **Echo Rift:** an endless challenge that opens after the story.

## How it's made

Everything is original. The art is sculpted in code (`src/art4`), rendered offline into sprites, and recoloured at run time so any palette works on any hero. Music and sounds are synthesised while you play (`src/game/audio.js`).

| Folder | Contents |
| --- | --- |
| `src/data` | Classes, spells, creatures, maps, palettes |
| `src/game` | The game: world, fights, story, interface, audio |
| `src/art4`, `src/art3/sdf.js` | The sprite renderer and all models |
| `android` | The Android app that hosts the game |
| `www` | The built game, playable from any web server |
| `tools` | Build, art rendering and tests |

## Build

```sh
npm install
npm run build    # bundles the game into www/
npm run check    # story map and combat balance checks
npm run apk      # builds and signs dist/Carillon.apk
```

`npm run apk` needs `aapt`, `apksigner`, `zipalign`, `dalvik-exchange` and the android-23 platform (Debian or Ubuntu packages), plus a JDK. It creates `android/carillon.keystore` if there isn't one. Keep that file: updates only install over a version signed with the same key. It is ignored by git on purpose.

The play tests (`tools/fulltest.mjs`, `tools/misc.mjs`) and art rendering (`tools/assets.mjs`) also need Playwright with Chromium.

Fonts: Caprasimo and Alegreya Sans, under the SIL Open Font License (see `www/f`).
