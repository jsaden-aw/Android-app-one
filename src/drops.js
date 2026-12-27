// Where gear comes from and how rare it is. The game rolls these numbers and the Bestiary shows them, so the two can't disagree.
import { CHESTPCT, DROP, DROPPCT, DROPSTAR, DROPBOSS, PIECE, PARTPCT, STARPARTS } from './sets.js'; import { MOB, SETZ, SLOT, mkItem, dropItem, KEYDROP } from './data.js';
const KS = ['hat', 'ring', 'boots', 'weapon', 'belt', 'amulet', 'cloak'], R = () => Math.random();
// chance for each kind: common, fine, rare, legendary, mythic
export const MIX = { mob: [70, 25, 4.5, .5, 0], champ: [0, 0, 92, 8, 0], chest: [55, 38, 6.5, .5, 0], boss: [0, 65, 31, 4, 0], lair: [0, 0, 80, 20, 0], bounty: [0, 85, 14, 1, 0] };
export const GEAR1 = [2.5, 1.5], CHAMP = 25, CHEST = 15, BOUNTY = 20, SPOIL = 30;
export const kindOf = (mix, r = R()) => { let q = r * 100; for (let i = 0; i < mix.length; i++) if ((q -= mix[i]) < 0) return i; return mix.findIndex(n => n > 0); };
// every ordinary monster carries two kinds of gear, and between them a region's monsters cover all seven
export const carries = k => { const z = MOB[k].z, L = Object.keys(MOB).filter(m => MOB[m].z === z && !MOB[m].boss), i = L.indexOf(k), s = SETZ.indexOf(z) * 3; return i < 0 || s < 0 ? [] : [[KS[(i + s) % 7], GEAR1[0]], [KS[(i + L.length + s) % 7], GEAR1[1]]]; };
// one roll for each monster. up: challenges you met raise every chance
export const fromMob = (k, el, up = 0) => { const s = SETZ.indexOf(MOB[k].z); let r = R() * 100; for (const [slot, c] of carries(k)) if ((r -= c * (1 + up)) < 0) return mkItem(s, slot, kindOf(MIX.mob), el); return null; };
export const any = (z, mix, el) => mkItem(SETZ.indexOf(z), Object.keys(SLOT)[R() * 7 | 0], kindOf(mix), el);
export const highMix = t => { const m = 15 + t * 3; return [0, 0, 60 - t * 3, 25, m].map((n, i, a) => i === 2 ? 100 - a[3] - a[4] : n); };
export const keyPct = (i = 0) => KEYDROP[+i || 0] * 100;
// quests hand out a grade less than they used to, except where a long story ends
export const questKind = (q, last) => last ? q : Math.max(1, q - 1);
// parts for sets: a chance from everybody, three for certain from a starred one, and always one from a boss
export const partsOf = (k, champ, up = 0) => !PIECE[k] ? 0 : MOB[k].boss ? 1 : champ ? STARPARTS : (c => Math.floor(c) + (R() < c % 1))(PARTPCT / 100 * (1 + up));
// the found sets. Three ordinary monsters of each region carry one piece each, and the boss keeps the fourth
export const holders = z => DROP[z] ? [...Object.keys(MOB).filter(m => MOB[m].z === z && !MOB[m].boss).slice(0, 3), Object.keys(MOB).find(m => MOB[m].z === z && MOB[m].boss && !MOB[m].giant)] : [];
export const holds = k => { const z = MOB[k].z, i = holders(z).indexOf(k); return i < 0 ? null : DROP[z][3][i]; };
export const found1 = (k, h, champ, up = 0) => { const slot = holds(k); return slot && !MOB[k].boss && R() * 100 < (champ ? DROPSTAR : DROPPCT) * (1 + up) ? dropItem(MOB[k].z, slot, h) : null; };
export const chest4 = (z, h, up = 0) => DROP[z] ? R() * 100 < DROPBOSS * (1 + up) ? dropItem(z, DROP[z][3][3], h) : null : any(z, MIX.boss, null);
export const anyPiece = (z, h) => dropItem(z, DROP[z][3][R() * 4 | 0], h);
// what a treasure chest keeps for gear makers. t: the tier of its region
export const hoard = t => Object.fromEntries(Object.entries(CHESTPCT).filter(([, c]) => R() * 100 < c).map(([k]) => ['c_' + k + (t || ''), 1]));
// a handful of parts from a region's ordinary monsters
export const bits = (z, n) => { const L = Object.keys(MOB).filter(m => MOB[m].z === z && !MOB[m].boss), o = {}; for (let i = 0; i < n; i++) { const k = 'p_' + L[R() * L.length | 0]; o[k] = (o[k] || 0) + 1; } return o; };
