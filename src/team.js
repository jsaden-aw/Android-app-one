// What a bigger team is up against, and what it earns. The game, the simulator and the danger rating all read these numbers.
import { MOB } from './data.js';
// for each follower: how many foes join (a share of the group, on top of one), and how much more health, harder hits and boss health they all get
export const TEAM = { join: .35, hp: .35, pw: .75, boss: 1.1, max: 8 };
// what a win is worth for each follower: experience for everyone, coins, materials and gear chances
export const TEAMUP = .2;
// a follower far below the leader counts for less, but never under half
export const weight = (lv, crew, might) => crew.reduce((a, p) => a + Math.max(.5, Math.min(1, might(p.lv) / might(lv))), 0);
// k followers with weight w. pool: who may join in. Only a fight with followers changes
// full: the extra foes are standing on the map already, so nobody else turns up
export const joinIn = (mobs, k, pool = [], w = k, full = 0) => { if (!k) return mobs; const isB = q => MOB[q[0]].boss, base = mobs.filter(q => !isB(q)), n = Math.round(k + mobs.length * TEAM.join * k), L = mobs.map(q => [q[0], q[1], (q[2] || 1) * (1 + (isB(q) ? TEAM.boss : TEAM.hp) * w), q[3]]); for (let i = 0; i < n && !full && L.length < TEAM.max; i++) { const q = base[i % base.length]; if (!q) break; L.push([pool[Math.random() * pool.length | 0] || q[0], q[1], (q[2] || 1) * (1 + TEAM.hp * w), 0]); } return L; };
// how many extra foes a group of n gets for k followers
export const extras = (n, k) => k && n ? Math.max(0, Math.min(TEAM.max, n + Math.round(k + n * TEAM.join * k)) - n) : 0;
export const teamPw = w => 1 + TEAM.pw * w;
