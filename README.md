# Rolling Bones

A solo, dice-driven party RPG for Android. Tabletop rules, side-view turn-based battles, and companions who remember what you did.

![Title](docs/title.png)
![A battle](docs/fight.png)

## Install on a phone

1. On the phone, download [`dist/RollingBones.apk`](dist/RollingBones.apk).
2. Open it and allow installs from your browser when Android asks.
3. Play in landscape. It works offline and asks for no permissions.

Needs Android 7 or newer, with an up-to-date Android System WebView. It installs beside *Carillon*, the earlier game, which is still in this repository's history.

## What's in it

- **Hero creation:** Berserker, Rogue, Hexer or Mud Priest, each with 5 skills, plus a name, colours, a past, and standard or rolled (4d6) abilities.
- **Tutorial:** walking, talking, a first skill check and a coached first fight.
- **Battles:** d20 against armour, saving throws, advantage, critical hits, death saves, and one action plus one bonus action a turn.
- **Story:** 5 places, 3 companions with approval, and choices settled by talking, dice or force. Three endings.

## Building

The art comes from licensed packs, so neither the packs nor the sheets made from them are stored here.

```
npm install
python3 tools/pack.py <packs> <axe-warrior frames> <unzipped towers PNG>   # writes www/a
node tools/build.mjs
KS=/path/to/your.keystore bash tools/apk.sh
```

`<packs>` needs folders named `goblin`, `pirate`, `water-and-fire` and `summer`, one per unzipped pack.

Checks (`NODE_PATH` must point to a Playwright install): `tools/bal.sh` for balance, `tools/maps.mjs` for reachability, `tools/play.mjs <class> <style>` for a full playthrough, and `tools/extra.mjs lose|sizes|screens`.

## Credits

Characters, tiles, towers and magic effects: CraftPix.net packs, under the [CraftPix licence](https://craftpix.net/file-licenses/). Fonts: Pirata One and Alegreya Sans, SIL Open Font License. Music and sounds are generated in code.
