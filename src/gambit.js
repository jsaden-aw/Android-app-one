// "My rules": orders a player writes for Auto. Read from the top; the first one that can be carried out is. What isn't covered falls back on one of the three styles.
// A rule is { w: when, s: spell or AWAY, no: 1 if it means "don't", off: 1 if switched off }
export const AWAY = '~away', MAXRULES = 12, far = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const part = o => o.hp / o.max, pickOne = (L, f) => L.length ? [L.reduce((a, b) => f(b) < f(a) ? b : a)] : [];
// each test gets { F, u, foes, pals } and answers with false, true, or { on: [the fighters it's about] }. hit: also ask what the spell would do
export const WHEN = {
  any: { g: 'Me', n: 'Always', f: () => true },
  start: { g: 'Me', n: 'In the first round', f: q => q.F.round <= 1 },
  me75: { g: 'Me', n: 'I’m under 75% health', f: q => part(q.u) < .75 }, me50: { g: 'Me', n: 'I’m under 50% health', f: q => part(q.u) < .5 }, me30: { g: 'Me', n: 'I’m under 30% health', f: q => part(q.u) < .3 },
  well: { g: 'Me', n: 'I’m over 75% health', f: q => part(q.u) > .75 },
  beside: { g: 'Me', n: 'An enemy is beside me', f: q => ({ on: q.foes.filter(o => far(o, q.u) === 1) }) }, clear: { g: 'Me', n: 'No enemy within 3 squares', f: q => q.foes.every(o => far(o, q.u) > 3) },
  pal75: { g: 'Friends', n: 'A friend is under 75%', f: q => ({ on: q.pals.filter(o => part(o) < .75).sort((a, b) => part(a) - part(b)), pal: 1 }) }, pal50: { g: 'Friends', n: 'A friend is under 50%', f: q => ({ on: q.pals.filter(o => part(o) < .5).sort((a, b) => part(a) - part(b)), pal: 1 }) }, pal30: { g: 'Friends', n: 'A friend is under 30%', f: q => ({ on: q.pals.filter(o => part(o) < .3).sort((a, b) => part(a) - part(b)), pal: 1 }) },
  down: { g: 'Friends', n: 'A friend is knocked out', f: q => q.F.u.some(o => o.hero && o.team === q.u.team && o.hp <= 0) },
  near: { g: 'Enemies', n: 'The nearest enemy', f: q => ({ on: pickOne(q.foes, o => far(o, q.u)) }) }, weak: { g: 'Enemies', n: 'The enemy with least health', f: q => ({ on: pickOne(q.foes, o => o.hp) }) }, strong: { g: 'Enemies', n: 'The enemy with most health', f: q => ({ on: pickOne(q.foes, o => -o.hp) }) },
  boss: { g: 'Enemies', n: 'A boss or starred enemy', f: q => ({ on: q.foes.filter(o => o.boss || o.champ) }) },
  foe50: { g: 'Enemies', n: 'An enemy under 50%', f: q => ({ on: q.foes.filter(o => part(o) < .5) }) }, foe30: { g: 'Enemies', n: 'An enemy under 30%', f: q => ({ on: q.foes.filter(o => part(o) < .3) }) },
  clean: { g: 'Enemies', n: 'An enemy without this effect', f: (q, id) => ({ on: q.foes.filter(o => !o.st.some(e => e.k === id)) }) },
  many: { g: 'Enemies', n: '3 or more enemies left', f: q => q.foes.length >= 3 }, last: { g: 'Enemies', n: 'Only one enemy left', f: q => q.foes.length === 1 },
  kill: { g: 'The spell', n: 'It would finish an enemy', hit: 1, f: () => true }, two: { g: 'The spell', n: 'It would hit 2 or more', hit: 1, f: () => true }, three: { g: 'The spell', n: 'It would hit 3 or more', hit: 1, f: () => true },
  keg3: { g: 'Barrels', n: 'I have a tier 3+ barrel', cls: 'captain', f: q => q.F.kegs(q.u).some(k => k.age >= 2) }, keg5: { g: 'Barrels', n: 'I have a tier 5+ barrel', cls: 'captain', f: q => q.F.kegs(q.u).some(k => k.age >= 4) }, nokeg: { g: 'Barrels', n: 'I have no barrels out', cls: 'captain', f: q => !q.F.kegs(q.u).length } };
// a sensible set to start from, made out of whatever the hero knows
export function starter(L, SP, cls) { const R = [], S = L.map(k => ({ ...SP[k], id: k })), find = f => S.filter(f).sort((a, b) => b.lv - a.lv)[0]?.id, add = (w, s) => { if (s && R.length < 8 && !R.some(r => r.s === s && r.w === w)) R.push({ w, s }); };
  add('down', find(s => s.revive)); const own = find(s => s.heal && (s.self || s.ally)), oth = find(s => s.heal && s.ally); add('me50', own); add('pal50', oth); add('start', find(s => s.buff?.pow && (s.self || s.ally) && !s.heal) || find(s => s.buff && (s.self || s.ally) && !s.heal)); add('beside', find(s => s.self && s.buff && (s.buff.shield || s.buff.res)));
  if (cls === 'captain') { add('nokeg', S.find(s => s.id === 'keg')?.id); } add('clean', find(s => s.debuff && s.lv > 1)); add('two', find(s => s.area && s.d && !s.trap && !s.glyph && !s.keg)); if (!R.length) add('near', L[0]); return R; }
