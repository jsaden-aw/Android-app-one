// What a bigger team is up against, and what it earns. The game, the simulator and the danger rating all read these numbers.
import { MOB } from './data.js';
// for each follower: how many foes join (a share of the group, on top of one), how much more health and harder hits they all get (nothing now: two heroes should have it a little easier than one), and how much more health a boss gets
export const TEAM = { join: .35, hp: 0, pw: 0, boss: .8, max: 8 };
// what a win is worth for each follower: experience for everyone, coins, materials and gear chances
export const TEAMUP = .2;
// a follower far below the leader counts for less, but never under half
export const weight = (lv, crew, might) => crew.reduce((a, p) => a + Math.max(.5, Math.min(1, might(p.lv) / might(lv))), 0);
// k followers with weight w. pool: who may join in. Only a fight with followers changes
// full: the extra foes are standing on the map already, so nobody else turns up
export const joinIn = (mobs, k, pool = [], w = k, full = 0) => { if (!k) return mobs; const isB = q => MOB[q[0]].boss, base = mobs.filter(q => !isB(q)), n = Math.round(k + mobs.length * TEAM.join * k), L = mobs.map(q => [q[0], q[1], (q[2] || 1) * (1 + (isB(q) ? TEAM.boss : TEAM.hp) * w), q[3]]); for (let i = 0; i < n && !full && L.length < TEAM.max; i++) { const q = base[i % base.length]; if (!q) break; L.push([pool[Math.random() * pool.length | 0] || q[0], q[1], (q[2] || 1) * (1 + TEAM.hp * w), 0]); } return L; };
// how many extra foes a group of n gets for k followers
export const extras = (n, k) => k && n ? Math.max(0, Math.min(TEAM.max, n + Math.round(k + n * TEAM.join * k)) - n) : 0;
// The level a place is really for: where heroes in crafted gear of their own level win about half its fights on Auto, by the level of its monsters.
// Alone, or with a follower (more monsters turn up then). It can go past 100: those places are beyond any hero on Auto. Measured on 14,000 played-out fights; tools/ready.mjs checks it
const READY = [[[1, 1], [2.5, 3], [4.5, 7], [6.5, 10], [9, 14], [12, 20], [15, 23], [18.5, 28], [22.5, 36], [26.5, 40], [31, 46], [36, 55], [41.5, 60], [47, 69], [52, 71], [59, 74], [65, 86], [69.5, 91], [73.5, 96], [78, 102], [83, 105], [89, 110], [100, 121]], [[1, 1], [2.5, 3], [4.5, 7], [6.5, 10], [9, 14], [12, 19], [15, 22], [18.5, 26], [22.5, 33], [26.5, 37], [31, 45], [36, 53], [41.5, 57], [47, 67], [52, 69], [59, 72], [65, 84], [69.5, 88], [73.5, 92], [78, 99], [83, 102], [89, 108], [100, 119]]];
const along = (T, lv) => { const i = T.findIndex(q => q[0] >= lv); if (i < 0) return T.at(-1)[1]; if (!i) return T[0][1]; const [a, p] = T[i - 1], [b, q] = T[i]; return Math.round(p + (q - p) * (lv - a) / (b - a)); };
export const fitLv = (lv, k) => along(READY[k ? 1 : 0], lv);
// the same for a dungeon: where its boss is beaten half the time (4,800 played-out boss fights; past 80 it's an estimate). The giants' lairs keep their own level: nobody has beaten one on Auto
const READYD = [[[4, 6], [7, 12], [11, 22], [15, 27], [19, 32], [23, 43], [27, 50], [31, 59], [35, 67], [40, 75], [45, 78], [50, 81], [57, 84], [65, 99], [73, 103], [82, 107], [90, 113], [100, 123]], [[4, 5], [7, 12], [11, 20], [15, 26], [19, 30], [23, 40], [27, 47], [31, 55], [35, 61], [40, 65], [45, 69], [50, 78], [57, 80], [65, 97], [73, 100], [82, 105], [90, 111], [100, 121]]];
export const fitDun = (d, k) => d.lair ? d.lv : along(READYD[k ? 1 : 0], d.lv);
export const dunLv = (d, k) => d.lair ? `level ${d.lv}` : `for level ${fitDun(d, k)}`;
export const teamPw = w => 1 + TEAM.pw * w;
