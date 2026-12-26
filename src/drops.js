// Where gear comes from and how rare it is. The game rolls these numbers and the Bestiary shows them, so the two can't disagree.
import { MOB, SETZ, SLOT, mkItem, KEYDROP } from './data.js';
const KS = ['hat', 'ring', 'boots', 'weapon', 'belt', 'amulet', 'cloak'], R = () => Math.random();
// chance for each kind: common, fine, rare, legendary, mythic
export const MIX = { mob: [70, 25, 4.5, .5, 0], champ: [0, 0, 92, 8, 0], chest: [55, 38, 6.5, .5, 0], boss: [0, 65, 31, 4, 0], lair: [0, 0, 80, 20, 0], bounty: [0, 85, 14, 1, 0] };
export const GEAR1 = [2.5, 1.5], CHAMP = 25, CHEST = 15, BOUNTY = 20, SPOIL = 75;
export const kindOf = (mix, r = R()) => { let q = r * 100; for (let i = 0; i < mix.length; i++) if ((q -= mix[i]) < 0) return i; return mix.findIndex(n => n > 0); };
// every ordinary monster carries two kinds of gear, and between them a region's monsters cover all seven
export const carries = k => { const z = MOB[k].z, L = Object.keys(MOB).filter(m => MOB[m].z === z && !MOB[m].boss), i = L.indexOf(k), s = SETZ.indexOf(z) * 3; return i < 0 || s < 0 ? [] : [[KS[(i + s) % 7], GEAR1[0]], [KS[(i + L.length + s) % 7], GEAR1[1]]]; };
// one roll for each monster. up: challenges you met raise every chance
export const fromMob = (k, el, up = 0) => { const s = SETZ.indexOf(MOB[k].z); let r = R() * 100; for (const [slot, c] of carries(k)) if ((r -= c * (1 + up)) < 0) return mkItem(s, slot, kindOf(MIX.mob), el); return null; };
export const any = (z, mix, el) => mkItem(SETZ.indexOf(z), Object.keys(SLOT)[R() * 7 | 0], kindOf(mix), el);
export const highMix = t => { const m = 15 + t * 3; return [0, 0, 60 - t * 3, 25, m].map((n, i, a) => i === 2 ? 100 - a[3] - a[4] : n); };
export const keyPct = champ => KEYDROP[champ ? 1 : 0] * 100;
// quests hand out a grade less than they used to, except where a long story ends
export const questKind = (q, last) => last ? q : Math.max(1, q - 1);
