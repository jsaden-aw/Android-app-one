// What each rank of a spell gives. Every rank also adds 10% to damage, healing and shields, but the point is the second thing it does.
// Four upgrades for each spell, for ranks 2 to 5, split by "|". A rank can hold several, split by a space. See RULE for what the words mean.
export const UP = {
  // Berserker
  chop: 'crit10|steal15|d15|per1', leap: 'r1|guard8|cd1|ap1', shove: 'push1|ap1|deb15|push1 mpx1', price: 'pow20|cost3|bt1|bap1', cleave: 'd10|steal20|per1|area:disc2', throwa: 'r1|mpx1|per1|ap1', skull: 'shield5|spow20|cd1|clean bt1', whirl: 'd10|mpx1|steal20|ap1',
  quake: 'push1|deb15|cd1|area1', wind2: 'heal15|clean|cd1|spow40', meteor: 'r2|burn4|cd1|area1', last: 'shield6|bmp1|cd1|bap1', split: 'd10|deb15|cd1|cone1', bloodb: 'steal10|burn5|cd1|area1', kin: 'hp25|max1|cd2|hp25', worldax: 'r2|exec|cd1|area1',
  // Trickster
  stab: 'crit10|steal10|d15|per1', knife: 'r1|crit10|d15|ap1', snare: 'r1|venom4|mpx1|per1 ap1', hook: 'r1|pull2|cd1|line0', fade: 'bmp1|ap1|cd1|bt1', venom: 'poi30|r1|poit1|cd1', swap: 'r2|ap1|cd1|guard10', lights: 'crit15|r1|refund2|cd1',
  smoke: 'r1|deb15|cd1|area1', rain: 'd10|r1|mpx1|cd1', cloud: 'turns1|mpx1|cd1|area1', mark1: 'crit15|r2|cd1|refund3', fount: 'poi25|mpx1|cd1|poit1', finale: 'mpx1|d15|cd1|area1', hat3: 'max1|hp25|cd2|hp25', heist: 'steal15|crit15|cd1|refund3',
  // Hexer
  arrow: 'r1|burn2|d15|ap1', shunt: 'push1|r1|push1|ap1', cinder: 'turns1|r1|ap1|area1', totem: 'life1|td25|cd1|life2 td25', bolt: 'r1|push1|per1|line0', slow: 'mpx1|r1|apx1|ap1', blink: 'r1|cd1|spow25|ap1', ball: 'd10|safe|cd1|burn4',
  weak: 'deb10|bt1|ap1|cd1', wild: 'turns1|mpx1|cd1|area1', gust: 'push1|guard10|cd1|area1', comet: 'd10|burn5|cd1|area1', thunder: 'crit15|apx1|cd1|area:disc1', sun: 'd10|deb20|cd1|burn6', effigy: 'deb10|r2|cd1|bt1', starfall: 'd10|mpx2|cd1|area1',
  // Mud Priest
  club: 'crit10|steal15|d15|per1', mud: 'r1|mpx1|d15|ap1', balm: 'heal15|ap1|clean|cd1', belch: 'push1|r1|deb15|ap1', stone: 'life1|td25|cd1|life2 td25', mire: 'turns1|mpx1|ap1|area1', skin: 'bres8|cd1|bt1|clean', flood: 'mpx1|push1|cd1|steal25',
  boulder: 'push1|r1|mpx1|per1', golem: 'hp25|td25|cd2|max1', spring: 'heal15|clean|cd1|spow40', tide: 'push1|steal20|cd1|area1', toads: 'mpx1|r1|cd1|deb20', mother: 'heal15|shield8|clean|cd1', mossg: 'hp25|td25|cd2|hp25', deluge: 'd10|steal15|cd1|push2',
  // Corsair
  cut1: 'crit10|mpgain1|d15|per1', pistol: 'r1|crit10|d15|ap1', boot: 'push1|ap1|mpx1|push1', swing: 'r1|spow20|cd1|ap1', keg: 'd15|max1|r1 mpx1|area1', grape: 'push1|r1|per1|area1', orders: 'pow20|bmp1|cd1|bap1', volley: 'd10|push1|cd1|line0',
  flash: 'apx1|deb10|cd1|area:disc1', hire: 'hp25|td25|cd2|max1', chain: 'd10|r1|cd1|area1', cannon: 'd10|r2|cd1|area1', board: 'steal25|push1|crit15|cd1', fleet: 'd10|push2|cd1|r2', parrots: 'd10|deb20|cd1|apx1', broad: 'push1|burn6|cd1|crit20',
  // Deepcaller
  lash: 'r1|steal15|d15|per1', inkb: 'r1|mpx1|d15|ap1', reel: 'r1|pull2|cd1|line0', scald: 'r1|burn3|per1|area1', fog: 'r1|apx1|deb15|ap1', jet2: 'push1|r1|per1|line0', tideswap: 'r2|ap1|cd1|guard10', whirlp: 'suck1|mpx1|cd1|area1',
  spawn: 'hp25|td25|cd1|max1', vent: 'turns1|mpx1|cd1|area1', hearts: 'heal15|clean|cd1|spow40', kraken: 'd10|suck1|cd1|area1', black: 'turns1|r1|cd1|area1', abyssal: 'd10|suck1|cd1|mpx2', maw: 'suck1|steal20|cd1|apx1', drown: 'd10|poit1|cd1|area1',
  // Gravewalker
  claw: 'crit10|steal10|d15|per1', dirt: 'r1|mpx1|d15|ap1', grip: 'r1|pull2|cd1|line0', rot: 'poi30|r1|poit1|cd1', raise: 'hp25|td25|cd1|max1', gas: 'venom4|apx1|per1|area:disc2', numb: 'bres8|cd1|bt1|clean', feast: 'steal15|d10|cd1|refund2',
  hole: 'turns1|r1|mpx1|area1', notdead: 'heal15|clean|cd1|guard12', plague: 'poi25|r1|poit1|cd1', rest: 'd10|steal15|cd1|mpx2', bones: 'mpx1|venom8|cd1|cone1', worse: 'poi25|steal10|cd1|area1', family: 'hp25|max1|cd2|td25', wakeall: 'd10|steal10|cd1|apx1',
  // Mimic
  chomp: 'crit10|steal15|d15|per1', coins: 'r1|low|d15|ap1', lid: 'shield4|spow20|cd1|clean', tongue: 'r1|pull2|cd1|line0', hotc: 'r1|burn3|per1|area1', gamble: 'luck1|cd1|luck1|luck1 bonus', hop: 'r1|guard10|cd1|ap1', jackpot: 'r1|low|cd1|crit20',
  glitter: 'r1|deb15|cd1|area1', slam: 'push1|mpx1|cd1|area1', swallow: 'steal20|crit15|cd1|refund3', allin: 'd10|low|cd1|area1', bottom: 'shield6|pow20|cd1|bap1', edge2: 'r2|low|cd1|refund3', double2: 'shield6|bmp1|cd1|bap1', bankrupt: 'd10|low|cd1|apx1',
  // Assassin
  step2: 'r1|spow15|ap1|cd1', kris: 'crit10|steal15|d15|per1', dart: 'r1|venom2|d15|ap1', cross: 'crit10|deb15|per1|ap1', pounce: 'r1|steal20|cd1|refund2', bolas: 'r1|mpx1|line0|cd1', veil: 'bmp1|ap1|cd1|bt1', fan: 'd10|venom4|cd1|ap1',
  marked: 'deb10|bt1|ap1|cd1', double: 'hp25|max1|cd1|hp25', nerve: 'crit10|apx1|cd1|ap1', lastsh: 'r1|steal20|cd1|refund3', cuts: 'd10|venom8|cd1|cone1', nobody: 'r2|crit15|cd1|refund3', moonless: 'pow25|bmp1|cd1|bap1', thousand: 'd10|crit15|cd1|refund3',
  // Ranger
  shoot: 'r1|crit10|d15|ap1', bramble: 'r1|venom3|mpx1|per1 ap1', repel: 'push1|r1|deb15|ap1', tumble: 'r1|spow20|cd1|bmp1', frosta: 'r1|mpx1|per1|ap1', pierce: 'd10|len2|deb15|per1', steady: 'pow15|bcrit10|cd1|bap1', arain: 'd10|r1|cd1|area1',
  hmark: 'deb10|bt1|ap1|cd1', pet: 'hp25|td25|cd2|hp25', nettle2: 'turns1|poi30|cd1|area1', heart: 'crit15|r2|cd1|refund3', storm3: 'push1|d10|cd1|cone1', winter: 'd10|r1|cd1|deb20', forest: 'turns1|mpx1|cd1|area1', antler: 'd10|len3|cd1|exec' };
const up = (o, k, n) => { o[k] = (o[k] || 0) + n; }, buf = (o, k, n) => { o.buff = { ...o.buff }; up(o.buff, k, n); }, self = (o, k, n, t = 2) => { o.me = { ...o.me, [k]: (o.me?.[k] || 0) + n }; o.met = Math.max(t, o.met || 0); };
const s1 = n => n > 1 ? 's' : '';
// word → [change to the spell, how to say it]
export const RULE = {
  d: [(s, n) => { s.d = s.d.map(v => v * (1 + n / 100)); }, n => `+${n}% damage`], crit: [(s, n) => up(s, 'crit', n), n => `+${n}% critical chance with this`], steal: [(s, n) => up(s, 'steal', n / 100), (n, p) => `heals you for ${n}% ${p.steal ? 'more ' : ''}of the damage`],
  r: [(s, n) => { s.r = [s.r[0], s.r[1] + n]; }, n => `+${n} range`], ap: [(s, n) => { s.ap -= n; }, n => `costs ${n} AP less`], cd: [(s, n) => { s.cd -= n; }, n => `ready ${n} turn${s1(n)} sooner`], per: [(s, n) => { s.per += n; }, n => `${n} more use a turn`],
  push: [(s, n) => up(s, 'push', n), (n, p) => `pushes ${n} cell${s1(n)}${p.push ? ' further' : ''}`], pull: [(s, n) => up(s, 'pull', n), n => `pulls ${n} cells further`], suck: [(s, n) => up(s, 'suck', n), n => `drags ${n} cell further`], mpx: [(s, n) => up(s, 'mpx', n), (n, p) => `removes ${n} ${p.mpx ? 'more ' : ''}MP`], apx: [(s, n) => up(s, 'apx', n), (n, p) => `removes ${n} ${p.apx ? 'more ' : ''}AP`],
  area: [(s, n) => { s.area = isNaN(n) ? [n.slice(1, 5), +n.slice(5)] : [s.area[0] === 'ring' ? 'disc' : s.area[0], s.area[1] + +n]; }, n => isNaN(n) ? `now hits everything within ${n.slice(5)}` : 'wider area'], cone: [s => { s.area = ['cone', s.area[1] + 1]; }, () => 'one cell deeper'], len: [(s, n) => { s.area = ['line', s.area[1] + n]; }, n => `${n} cells longer`],
  deb: [(s, n) => { s.debuff = { res: (s.debuff?.res || 0) - n }; s.bt ||= 2; }, (n, p) => `target loses ${n}% ${p.debuff ? 'more ' : ''}resistance`], bt: [(s, n) => up(s, 'bt', n), n => `lasts ${n} turn longer`],
  burn: [(s, n) => { s.poison = [(s.poison?.[0] || 0) + n * .5, s.poison?.[1] || 2]; s.burn = 1; }, () => 'sets the target alight for 2 turns'], venom: [(s, n) => { s.poison = [(s.poison?.[0] || 0) + n * .5, s.poison?.[1] || 2]; }, () => 'poisons for 2 turns'], poi: [(s, n) => { s.poison = [s.poison[0] * (1 + n / 100), s.poison[1]]; }, n => `+${n}% poison damage`], poit: [(s, n) => { s.poison = [s.poison[0], s.poison[1] + n]; }, n => `poison lasts ${n} turn longer`],
  pow: [(s, n) => buf(s, 'pow', n), n => `+${n} more Power`], bres: [(s, n) => buf(s, 'res', n), n => `+${n}% more resistance`], bmp: [(s, n) => { if (s.buff) buf(s, 'mp', n); else self(s, 'mp', n); }, n => `+${n} MP`], bap: [(s, n) => buf(s, 'ap', n), n => `+${n} AP on the turns after`], bcrit: [(s, n) => buf(s, 'crit', n), n => `+${n}% critical chance while it lasts`], shield: [(s, n) => buf(s, 'shield', n), n => `shield worth ${n}% more of your health`],
  cost: [(s, n) => { s.cost -= n / 100; }, n => `costs ${n}% less health`], heal: [(s, n) => { s.heal = s.heal.map(v => v * (1 + n / 100)); }, n => `+${n}% healing`], clean: [s => { s.clean = 1; }, () => 'cures poison and curses on you'], guard: [(s, n) => self(s, 'shield', n), n => `also gives a shield worth ${n}% of your health`], spow: [(s, n) => self(s, 'pow', n, 2), n => `also gives +${n} Power for 2 turns`],
  turns: [(s, n) => { s.glyph += n; }, n => `lasts ${n} turn longer`], life: [(s, n) => up(s, 'life', n), n => `stands ${n} turn${s1(n)} longer`], td: [(s, n) => up(s, 'td', n), n => `it hits or heals ${n}% harder`], hp: [(s, n) => up(s, 'hp', n), n => `+${n}% health for it`], max: [(s, n) => up(s, 'max', n), n => `you can have ${n} more out at once`],
  line: [s => { s.line = 0; }, () => 'no longer needs a straight line'], exec: [s => { s.exec = 1; }, () => 'half again as hard under 40% health'], refund: [(s, n) => { s.refund = n; }, n => `finishing a foe gives back ${n} AP`], mpgain: [(s, n) => { s.mpgain = n; }, n => `each cut gives you ${n} MP`], safe: [s => { s.own = 0; }, () => 'no longer burns you or your friends'],
  low: [s => { up(s, 'low', 1); }, () => 'rolls twice and keeps the better die'], luck: [s => { up(s, 'low', 1); }, () => 'raises the lowest number you can roll by 1'], bonus: [s => { s.bonus = 1; }, () => 'and a 6 gives +2 AP as well'] };
const words = q => q.split(' ').map(w => { const m = /^([a-z]+?)(:[a-z]+\d|\d+)?$/.exec(w); return [m[1], m[2] === undefined ? 0 : m[2][0] === ':' ? m[2] : +m[2]]; });
const cache = {};
// a spell as it is at a given rank
export function ranked(SP, id, rk = 1) { const b = SP[id]; if (rk < 2 || !UP[id]) return b; const k = id + rk; if (cache[k]) return cache[k]; const s = { ...b }; for (const q of UP[id].split('|').slice(0, rk - 1)) for (const [w, n] of words(q)) RULE[w][0](s, n); s.ap = Math.max(1, s.ap); if (s.cd !== undefined) s.cd = Math.max(1, s.cd); return cache[k] = s; }
// what rank r of a spell adds, in words
export const perk = (SP, id, r) => { const q = UP[id]?.split('|')[r - 2], p = q && ranked(SP, id, r - 1); if (!q) return ''; const t = words(q).map(([w, n]) => RULE[w][1](n, p)).join(', '); return t[0].toUpperCase() + t.slice(1); };
