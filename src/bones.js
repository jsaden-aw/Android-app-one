// The Elder Bones. Giants gambled the world into being and the losers paid with their own bones. Eight are left, and there is only one of each in a whole game.
// Each lies with the giant it belongs to, in a lair of its own, and the giant uses its power on you first. i: index, bn: the power's key in fight.js
import { MOB } from './data.js';
export const BONES = [
  ['The Unpaid Heart', 'heart', '#ff5a6a', 'The first time you’d die in a fight, you get back up at half health'],
  ['The Heavy Jaw', 'jaw', '#e0a84a', 'Your pushes go twice as far, and crashes hurt half as much again'],
  ['The Hollow Eye', 'eye', '#ffd84a', '+2 Range, and your spells ignore line of sight. Charges still stop at walls'],
  ['The Cold Tooth', 'tooth', '#7ae0ff', 'Every enemy you hit loses 1 AP, up to 2 a round each'],
  ['The Thief’s Knuckle', 'knuckle', '#d8905a', 'Kill an enemy and you take another turn, once a round'],
  ['The Quiet Rib', 'rib', '#c08aff', 'You start every fight unseen, and nothing can hurt you in round one'],
  ['The Second Hand', 'hand', '#8a9aff', 'Your first attack or heal each turn is cast twice'],
  ['The Crown Bone', 'crown', '#fff0b0', '+2 AP']].map(([n, bn, col, t], i) => ({ i, n, bn, col, t }));
export const HAS = i => BONES[i].bn, CARRY = 3, boneChance = diff => diff === 2 ? 5 : 3;
const G = (n, ch, tint, z, hp, dm, mp, sp, bn, o) => ({ n, ch, tint, z, hp, dm, mp, sp: sp.split(' '), res: { e: 0, f: 0, w: 0, a: 0 }, boss: 1, giant: 1, bn: Object.fromEntries(bn.split(' ').map(k => [k, 1])), ...o });
Object.assign(MOB, {
  g_heart: G('Old Marrow', 'golem2', '', 'D', 8.7, 3.8, 3, 'stonef slamg rockf', 'heart', { sc: 1.75, ap: 8, tip: 'Kill him once and he gets up again at half health. Save something for the second time.' }),
  g_jaw: G('Loudmouth', 'jaw', '', 'I', 17, 5.6, 4, 'bite bullrush bellow', 'jaw', { sc: 1.75, ap: 8, tip: 'His pushes go twice as far. Don’t stand in front of a wall, or anywhere near the edge.' }),
  g_eye: G('Blind Ottoline', 'ogre1', '', 'Q', 12.5, 5.0, 3, 'omen wheel cudgel', 'eye', { sc: 1.8, ap: 8, far: 1, tip: 'She sees through walls, so there’s nowhere to hide. Get close and stay close.' }),
  g_tooth: G('Old Chatter', 'golem1', '', 'Y', 23, 7.0, 3, 'stonef frost slamg', 'tooth', { sc: 1.75, ap: 8, tip: 'Every hit costs you 1 AP, up to 2 a round. Keep something cheap in your bar.' }),
  g_knuckle: G('Light-Fingered Lum', 'mino2', '', 'a', 15, 4.3, 4, 'gore rally rockf', 'knuckle', { sc: 1.7, ap: 8, tip: 'Whenever anybody falls, even one of his own, he takes another turn. Once a round. Mind when you kill his friends.' }),
  g_rib: G('Hushabye', 'necro3', '', 'b', 12, 3.2, 3, 'wither cold sermon', 'rib', { sc: 1.8, ap: 9, far: 1, tip: 'Nothing can hurt her in round one, and she vanishes again every third round. Be ready when she comes back.' }),
  g_hand: G('Tock', 'ora3', '', 'c', 14.5, 3.35, 3, 'smite judge omen', 'hand', { sc: 1.8, ap: 8, tip: 'The first thing he does each turn happens twice.' }),
  g_crown: G('King Aught', 'sk2', '', 'c', 18.5, 2.95, 4, 'cudgel wheel shieldb rockf', 'crown', { sc: 1.8, ap: 9, tip: 'Two more AP than anybody has a right to. Slow him down, or take them off him.' }),
  g_last: G('The One Who Won', 'golem3', '', 'c', 7.6, 1.75, 3, 'stonef core wheel slamg', 'heart tooth hand', { sc: 2.1, ap: 9, tip: 'He gets up once, his hits cost you AP, and the first thing he does each turn happens twice.' }) });
// id, where the way in is, name, level, element it's weak to and tough against, what the giant says
export const LAIR = [
  ['13,8', 'D', 'The Beating Hill', 50, 'g_heart', 'f', 'e', 'Hear that? That’s mine. I lost everything else on one throw, but I never paid them the heart.'],
  ['23,7', 'I', 'The Grinding Hollow', 60, 'g_jaw', 'w', 'a', 'SPEAK UP. NO? THEN I’LL DO THE TALKING.'],
  ['23,3', 'Q', 'The Empty Socket', 70, 'g_eye', 'a', 'f', 'I put my eye on the table once. It never stopped looking. It’s looking at you now.'],
  ['32,2', 'Y', 'The Cold Kitchen', 80, 'g_tooth', 'f', 'w', 'C-c-come in. Shut the door. No. L-l-leave it. It makes no d-d-difference.'],
  ['36,4', 'a', 'The Light Fingers', 90, 'g_knuckle', 'e', 'a', 'I only ever cheated the once. Every turn. Sit down, mind my friends, and mind your pockets.'],
  ['40,6', 'b', 'The Held Breath', 100, 'g_rib', 'a', 'w', 'Shh.'],
  ['39,0', 'c', 'The Stopped Clock', 100, 'g_hand', 'w', 'f', 'You’ve been here before. You’ve been here before.'],
  ['40,1', 'c', 'The Last Seat', 100, 'g_crown', 'f', 'e', 'Kneel, or don’t. I have two more moves than you either way.'],
  [null, 'c', 'The First Table', 100, 'g_last', 'w', 'f', 'So that’s where they all went. Eight of my friends, in your pockets. I won, you know. I won all of it. And then there was nobody left to play with.']].map(([at, z, n, lv, boss, weak, tough, say], i) => ({ id: 40 + i, at, z, n, lv, boss, weak, tough, say, bone: i, lair: 1 }));
for (const d of LAIR) { const r = MOB[d.boss].res; for (const e in r) r[e] = e === d.weak ? -35 : e === d.tough ? 45 : 8 + d.bone * 2; }
export const LASTLAIR = 48, lairAt = id => id && LAIR.find(d => d.at === id);
// eight shapes, one for each: heart, jaw, eye, tooth, knuckle, rib, hand of a clock, crown. B is bone, C its colour, K the outline
const ART = [
  '<path d="M32 55Q9 39 9 24 9 11 20 11 28 11 32 19 36 11 44 11 55 11 55 24 55 39 32 55Z" fill="B"/><path d="M30 20 24 29 34 33 27 45" fill="none" stroke="C" stroke-width="4.5"/>',
  '<path d="M8 14Q10 46 32 54 54 46 56 14L45 12Q44 32 32 37 20 32 19 12Z" fill="B"/><path d="M19 25 25 20 26 33M45 25 39 20 38 33" fill="C"/><circle cx="13" cy="19" r="2.4" fill="K" stroke="none"/><circle cx="51" cy="19" r="2.4" fill="K" stroke="none"/>',
  '<path d="M5 32Q18 11 32 11 46 11 59 32 46 53 32 53 18 53 5 32Z" fill="B"/><circle cx="32" cy="32" r="13" fill="K"/><circle cx="32" cy="32" r="7.5" fill="C" stroke="none"/><path d="M14 20 9 12M50 20 55 12M32 11V4" fill="none"/>',
  '<path d="M14 11Q23 5 32 12 41 5 50 11 57 18 50 32 47 40 45 57 38 60 36 42 32 36 28 42 26 60 19 57 17 40 14 32 7 18 14 11Z" fill="B"/><path d="M20 19Q26 15 31 21M38 24 44 20" fill="none" stroke="C" stroke-width="4.5"/>',
  '<path d="M11 24Q9 10 22 11 28 5 35 11 48 8 50 21 60 27 53 38 56 52 41 53 33 60 24 53 10 54 11 41 4 32 11 24Z" fill="B"/><path d="M22 26H42L38 42H26Z" fill="C"/><circle cx="19" cy="19" r="2.6" fill="K" stroke="none"/><circle cx="45" cy="47" r="2.6" fill="K" stroke="none"/>',
  '<path d="M14 58Q3 30 24 10 34 2 50 8L47 18Q36 14 30 20 17 33 26 53Z" fill="B"/><path d="M34 58Q25 38 38 27 46 21 57 26L54 35Q48 33 44 37 37 43 45 54Z" fill="B"/><path d="M17 40Q15 29 23 21M37 47Q36 39 42 34" fill="none" stroke="C" stroke-width="4"/>',
  '<circle cx="32" cy="35" r="23" fill="B"/><path d="M32 35V18M32 35 45 42" fill="none" stroke="C" stroke-width="6" stroke-linecap="round"/><circle cx="32" cy="35" r="3.6" fill="K" stroke="none"/><path d="M26 12 28 5H36L38 12M32 15V16M12 35H14M52 35H50M32 55V53" fill="B"/>',
  '<path d="M8 50 5 19 19 31 32 8 45 31 59 19 56 50Q32 59 8 50Z" fill="B"/><path d="M12 43Q32 51 52 43" fill="none" stroke="C" stroke-width="5"/><circle cx="32" cy="9" r="4.5" fill="C"/><circle cx="6" cy="19" r="4" fill="C"/><circle cx="58" cy="19" r="4" fill="C"/>'];
export const boneSvg = (b, on = 1) => `<svg viewBox="-3 -2 70 68" stroke="#1a1026" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${on ? `<circle cx="32" cy="32" r="33" fill="${b.col}" opacity=".25" stroke="none"/>` : ''}${ART[b.i].replace(/"B"/g, on ? '"#fff3d8"' : '"#34345a"').replace(/"C"/g, on ? `"${b.col}"` : '"#4a4a74"').replace(/"K"/g, '"#1a1026"')}</svg>`;
// S.g.bones holds the ones found, and each hero's own list says who has them
export const found = (g, i) => !!g.bones?.[i], count = g => Object.keys(g.bones || {}).length, holder = (L, i) => L.find(h => h.bones?.includes(i));
export const clue = b => { const d = LAIR[b.i]; return `${MOB[d.boss].n} has it, in ${d.n}, level ${d.lv}`; };
