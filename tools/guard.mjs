// On guard: ranged hits lose 75/50/25% in the first three rounds, melee hits half of that. node tools/guard.mjs
import { Fight, mkHero, mkMob, K } from '../src/fight.js'; import { SP, CLS } from '../src/data.js'; import { hero } from './sim.mjs';
const bad = [], ok = (n, v, x = '') => { console.log(v ? 'ok ' : 'BAD', n, x); if (!v) bad.push(n); };
const at = (cls, id, gap) => { const c = new Map(); for (let x = 0; x < 20; x++) for (let y = 0; y < 20; y++) c.set(K(x, y), 0); const u = mkHero(hero(cls, 95)); u.x = u.y = 8; const t = Object.assign(mkMob('hag', 95), { x: 8 + gap, y: 8 }), f = new Fight(c, [u, t]); f.order = [u, t]; f.i = 0; f.cur = u; return [1, 2, 3, 4].map(r => { f.round = r; return f.fresh(u, f.sp(u, id), t); }).join(); };
const R = '0.25,0.5,0.75,1', M = '0.625,0.75,0.875,1';
for (const [c, id, gap, want] of [['viking', 'chop', 1, M], ['viking', 'whirl', 1, M], ['viking', 'whirl', 2, R], ['viking', 'throwa', 3, R], ['viking', 'leap', 1, M], ['ranger', 'shoot', 1, R], ['ranger', 'shoot', 5, R], ['assassin', CLS.assassin.sp.find(k => SP[k].d && SP[k].r[1] === 1), 1, M]]) if (SP[id]) ok(`${SP[id].n} from ${gap}`, at(c, id, gap) === want, at(c, id, gap)); else ok('known spell ' + id, 0);
{ const c = new Map([[K(8, 8), 0], [K(9, 8), 0]]), u = mkHero(hero('viking', 95)), t = Object.assign(mkMob('hag', 95), { x: 9, y: 8 }); u.x = u.y = 8; const f = new Fight(c, [u, t]); f.round = 1; ok('heroes get no guard', f.fresh(t, SP.slash, u) === 1); }
console.log(bad.length ? 'BAD ' + bad.join(' | ') : 'guard ok'); process.exit(bad.length ? 1 : 0);
