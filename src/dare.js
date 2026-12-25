// Fight challenges: small dares picked at the start of a fight. Each one met pays extra XP, coins and drops. They watch the fight engine from outside, so they hold however you play.
import { K, dist } from './fight.js';
const foes = F => F.u.filter(u => u.team && u.hp > 0 && !u.pal), mine = F => F.u.filter(u => u.hero), RANGED = ['chief', 'captain', 'squid', 'ranger', 'nix'], MELEE = ['viking', 'gob', 'mimic', 'assassin', 'zombie'], can = (F, f) => mine(F).some(u => u.sp.some(k => f(F.sp(u, k), u)));
// ok: which fights it can turn up in. Hooks return 1 when it's met and -1 when it's blown; whatever is still open when the fight is won is settled by last()
export const DARES = {
  whole: { n: 'Barely a Scratch', t: 'Win with every hero at 70% health or more.', k: .4, last: F => mine(F).every(u => u.hp >= u.max * .7) },
  quick: { n: 'Quick Work', k: .35, set: (F, d) => { d.max = 4 + Math.ceil(foes(F).length * .8) + (foes(F).some(u => u.boss) ? 5 : 0) + (mine(F).some(u => 'gob zombie'.includes(u.ch)) ? 3 : 0); }, t: d => `Win by the end of round ${d.max}.`, turn: (F, d) => F.round > d.max ? -1 : 0, last: () => 1 },
  clean: { n: 'Clean Boots', t: 'Nobody on your team ever steps on a glowing edge square, or gets pushed onto one.', k: .15, ok: F => F.rim.size, step: (F, d, u, x, y) => u.hero && F.rim.has(K(x, y)) ? -1 : 0, last: () => 1 },
  focus: { n: 'One at a Time', t: 'Once you hit an enemy, finish it before you hit another. Traps, barrels and followers count too.', k: .6, ok: F => foes(F).length > 1, hit: (F, d, L) => { const A = new Set(L); if (d.on?.hp > 0) A.add(d.on); const live = [...A].filter(u => u.hp > 0); if (d.on && d.on.hp > 0 && L.some(u => u !== d.on) || live.length > 1) return -1; d.on = live[0] || null; return 0; }, last: () => 1 },
  first: { n: 'Wanted', t: d => `The marked enemy (${d.who?.n}) has to fall first.`, k: .3, ok: F => foes(F).length > 1, set: (F, d) => { const L = foes(F); d.who = L[Math.random() * L.length | 0]; }, die: (F, d, u) => u === d.who ? 1 : -1 },
  final: { n: 'Save the Best', t: d => `The marked enemy (${d.who?.n}) has to fall last.`, k: .35, ok: F => foes(F).length > 1, set: (F, d) => { const L = foes(F), b = L.find(u => u.boss || u.champ); d.who = b || L[Math.random() * L.length | 0]; }, die: (F, d, u) => u === d.who ? foes(F).length ? -1 : 1 : 0, last: () => 1 },
  shove: { n: 'Over the Edge', t: 'Push, pull or throw an enemy onto a glowing edge square.', k: .3, ok: F => F.rim.size && can(F, s => s.push || s.pull || s.blast || s.suck), shove: (F, d, u, x, y) => F.rim.has(K(x, y)) ? 1 : 0 },
  show: { n: 'Showing Off', t: d => `Cast ${d.max} different spells. (${d.L?.size || 0} so far)`, k: .2, set: (F, d) => { d.L = new Set(); d.max = Math.min(6, Math.max(...mine(F).map(u => u.sp.length))); }, cast: (F, d, u, id) => { d.L.add(id); return d.L.size >= d.max ? 1 : 0; } },
  fresh: { n: 'No Repeats', t: 'Never cast the same spell twice in one turn.', k: .4, cast: (F, d, u, id) => (u.use[id] || 0) > 1 ? -1 : 0, last: () => 1 },
  close: { n: 'In Their Face', t: 'End every turn next to an enemy, from round two on.', k: .5, ok: F => mine(F).every(u => MELEE.includes(u.ch)), end: (F, d, u) => F.round > 1 && !foes(F).some(o => dist(o, u) === 1) ? -1 : 0, last: () => 1 },
  far: { n: 'Arm’s Length', t: 'Never end a turn right next to an enemy.', k: .35, ok: F => mine(F).every(u => RANGED.includes(u.ch)), end: (F, d, u) => foes(F).some(o => dist(o, u) === 1) ? -1 : 0, last: () => 1 },
  spend: { n: 'Nothing Wasted', t: 'End every turn with 1 AP or less.', k: .25, end: (F, d, u) => u.ap > 1 ? -1 : 0, last: () => 1 },
  double: { n: 'Two for One', t: 'Beat two enemies in the same turn.', k: .4, ok: F => foes(F).length > 1, turn: (F, d) => { d.c = 0; return 0; }, die: (F, d) => ++d.c > 1 ? 1 : 0 },
  brave: { n: 'All Hands', t: 'Nobody on your team is knocked out.', k: .25, ok: F => mine(F).length > 1, down: () => -1, last: () => 1 } };
export const dareText = d => typeof DARES[d.id].t === 'function' ? DARES[d.id].t(d) : DARES[d.id].t;
const make = (F, id) => { const d = { id, s: 0 }; DARES[id].set?.(F, d); return d; }, CLASH = [['first', 'final'], ['close', 'far']];
export const pickDares = (F, n, not = []) => { const o = []; let L = Object.keys(DARES).filter(k => !not.includes(k) && (!DARES[k].ok || DARES[k].ok(F))); const drop = k => { L = L.filter(q => q !== k && !CLASH.some(c => c.includes(q) && c.includes(k))); }; not.forEach(drop); while (o.length < n && L.length) { const id = L[Math.random() * L.length | 0]; o.push(make(F, id)); drop(id); } return o; };
// follows a fight: F.dares holds [{ id, s: 0 open, 1 met, -1 blown }]
export function watch(F, L) {
  F.dares = L; if (F.watched) return F; F.watched = 1; const tell = (k, ...a) => { for (const d of F.dares) if (!d.s && DARES[d.id][k]) d.s = DARES[d.id][k](F, d, ...a) || 0; };
  const around = f => { const was = F.u.filter(u => !u.pal).map(u => [u, u.hp, u.x, u.y]), ev = f(), hit = [], push = ev.filter(e => e.t === 'push').map(e => e.u); for (const [u, hp, x, y] of was) { if (u.team && u.hp < hp) hit.push(u); if (u.hp <= 0 && hp > 0) tell(u.team ? 'die' : u.hero ? 'down' : '-', u); if (u.x !== x || u.y !== y) { tell('step', u, u.x, u.y); if (u.team && push.includes(u)) tell('shove', u, u.x, u.y); } } for (const e of ev) if (e.t === 'move') for (const [x, y] of e.P) tell('step', e.u, x, y); if (hit.length) tell('hit', hit); return ev; };
  const cast = F.cast.bind(F), move = F.move.bind(F), next = F.next.bind(F);
  F.cast = (u, id, x, y) => around(() => { const ev = cast(u, id, x, y); if (u.hero) tell('cast', u, id); return ev; }); F.move = (u, p) => around(() => move(u, p));
  F.next = () => { const c = F.cur; if (c?.hero && c.hp > 0) tell('end', c); const ev = around(next); tell('turn'); return ev; }; return F; }
export const settle = (F, won) => { for (const d of F.dares || []) if (!d.s) d.s = won && DARES[d.id].last?.(F, d) ? 1 : -1; return (F.dares || []).filter(d => won && d.s === 1); };
export const bonus = L => L.reduce((a, d) => a + DARES[d.id].k, 0);
