// Classes, spells, creatures and gear. All numbers that matter live here.
// Spell: ap cost, r [min,max] range, los/line, area radius, dmg/heal ranges, per-turn use, cd turns, fx = how it looks
export const SPELLS = {
  pluck: { name: 'Pluck', ap: 3, r: [2, 7], los: 1, dmg: [9, 12], fx: 'arrow', col: '#ffd34a', tip: 'A single clean shot.' },
  recoil: { name: 'Recoil Chord', ap: 2, r: [1, 2], los: 1, dmg: [5, 7], push: 3, per: 1, fx: 'wave', col: '#7ec8f0', tip: 'Shoves the target 3 cells. Walls hurt.' },
  tremolo: { name: 'Tremolo', ap: 4, r: [3, 6], los: 1, area: 1, dmg: [8, 11], fx: 'arrow', boom: 1, col: '#ff8a5a', tip: 'Bursts across a small area.' },
  snare: { name: 'Snare Note', ap: 2, r: [1, 6], los: 1, dmg: [4, 6], mp: -2, per: 1, fx: 'arrow', col: '#a8f0a0', tip: 'The target loses 2 MP next turn.' },
  crescendo: { name: 'Crescendo', ap: 5, r: [2, 9], los: 1, line: 1, dmg: [23, 28], cd: 2, fx: 'arrow', boom: 1, col: '#ff5a86', tip: 'A huge shot, straight lines only.' },
  clang: { name: 'Clang', ap: 3, r: [1, 1], dmg: [12, 15], fx: 'smash', col: '#ffd34a', tip: 'Bell meets face.' },
  hook: { name: 'Tongue Hook', ap: 2, r: [2, 5], los: 1, line: 1, dmg: [4, 6], pull: 4, per: 1, fx: 'chain', col: '#ff8a5a', tip: 'Drags a target next to you.' },
  brace: { name: 'Brace', ap: 2, r: [0, 0], self: 1, shield: 15, cd: 2, fx: 'buff', col: '#7ec8f0', tip: 'Absorbs 15 damage for 2 turns.' },
  peal: { name: 'Ground Peal', ap: 4, r: [0, 0], self: 1, area: 1, dmg: [12, 14], push: 1, foesOnly: 1, fx: 'quake', col: '#ffb040', tip: 'Hits and pushes everything around you.' },
  lastword: { name: 'Last Word', ap: 5, r: [1, 1], dmg: [24, 30], apx: -2, cd: 2, fx: 'smash', boom: 1, col: '#ff5a86', tip: 'The target also loses 2 AP.' },
  nip: { name: 'Nip', ap: 2, r: [1, 1], dmg: [6, 8], back: 1.6, per: 3, fx: 'slash', col: '#c08af0', tip: 'Quick stab. +60% from behind.' },
  slip: { name: 'Slipstep', ap: 2, r: [1, 4], tele: 1, free: 1, cd: 1, fx: 'blink', col: '#c08af0', tip: 'Vanish, and reappear on a free cell.' },
  sour: { name: 'Sour Note', ap: 3, r: [1, 4], los: 1, dmg: [5, 6], poison: [5, 3], per: 1, fx: 'orb', col: '#a8f0a0', tip: 'Poisons for 5 damage over 3 turns.' },
  trade: { name: 'Trade Places', ap: 1, r: [1, 5], los: 1, swap: 1, cd: 1, unit: 1, fx: 'blink', col: '#ffd34a', tip: 'Swap positions. They turn their back.' },
  duet: { name: 'Duet', ap: 4, r: [1, 1], dmg: [17, 21], back: 1.6, cd: 1, fx: 'slash', boom: 1, col: '#ff5a86', tip: 'Both blades. +60% from behind.' },
  toll: { name: 'Toll', ap: 3, r: [1, 5], los: 1, dmg: [8, 11], fx: 'orb', col: '#ffd34a', tip: 'A ringing bolt of light.' },
  mend: { name: 'Mend', ap: 2, r: [0, 5], heal: [12, 15], per: 1, fx: 'heal', col: '#a8f0a0', tip: 'Heals you or a friend.' },
  dingling: { name: 'Call Dingling', ap: 3, r: [1, 3], free: 1, summon: 'dingling', cd: 3, fx: 'blink', col: '#7ec8f0', tip: 'Summons a small, brave bell.' },
  halo: { name: 'Halo', ap: 3, r: [0, 0], self: 1, area: 2, dmg: [8, 10], shield: 8, foesOnly: 1, cd: 1, fx: 'quake', col: '#fff0a8', tip: 'Hurts foes near you; shields friends for 8.' },
  grandtoll: { name: 'Grand Toll', ap: 5, r: [1, 5], los: 1, area: 2, dmg: [15, 19], cd: 3, foesOnly: 1, fx: 'orb', boom: 1, col: '#ff5a86', tip: 'The whole room hears this one.' },
  // creatures
  bite: { name: 'Snip', ap: 3, r: [1, 1], dmg: [5, 7], fx: 'slash', col: '#ffd34a' }, shell: { name: 'Shell Up', ap: 1, r: [0, 0], self: 1, shield: 5, cd: 2, fx: 'buff', col: '#7ec8f0' },
  butt: { name: 'Headbutt', ap: 3, r: [1, 1], dmg: [5, 8], push: 1, fx: 'smash', col: '#ff8a5a' }, spore: { name: 'Spore Puff', ap: 3, r: [1, 3], los: 1, dmg: [2, 3], poison: [3, 2], per: 1, fx: 'orb', col: '#c08af0' },
  thornshot: { name: 'Thorn Shot', ap: 3, r: [2, 6], los: 1, dmg: [5, 7], per: 1, fx: 'arrow', col: '#7fb060' }, lash: { name: 'Lash', ap: 3, r: [1, 1], dmg: [6, 8], per: 1, fx: 'slash', col: '#7fb060' },
  mute: { name: 'Mute', ap: 3, r: [1, 4], los: 1, dmg: [5, 7], apx: -1, per: 1, fx: 'orb', col: '#8060d0' }, ram: { name: 'Bonk', ap: 3, r: [1, 1], dmg: [5, 8], fx: 'smash', col: '#ffd34a' },
  sceptre: { name: 'Royal Decree', ap: 4, r: [1, 1], dmg: [9, 12], push: 2, per: 1, fx: 'smash', boom: 1, col: '#c08af0' }, rain: { name: 'Spore Rain', ap: 4, r: [2, 7], area: 1, dmg: [5, 8], per: 1, foesOnly: 1, fx: 'orb', boom: 1, col: '#c08af0' }, court: { name: 'Summon the Court', ap: 3, r: [1, 3], free: 1, summon: 'puff', cd: 5, fx: 'blink', col: '#ff8a5a' },
};
export const CLASSES = {
  clangor: { name: 'Clangor', role: 'Bell-hammer brawler', line: 'Hits hard, takes hits, drags foes in.', hp: 72, spells: ['clang', 'hook', 'brace', 'peal', 'lastword'], stats: [5, 2, 5, 2] },
  thrum: { name: 'Thrum', role: 'Harp-bow archer', line: 'Long range. Keep them away from you.', hp: 56, spells: ['pluck', 'recoil', 'tremolo', 'snare', 'crescendo'], stats: [4, 5, 2, 2] },
  murmur: { name: 'Murmur', role: 'Twin-fork trickster', line: 'Blink behind a foe and strike its back.', hp: 63, spells: ['nip', 'slip', 'sour', 'trade', 'duet'], stats: [5, 2, 3, 5] },
  chime: { name: 'Chime', role: 'Bell-staff mender', line: 'Heals, shields and calls little helpers.', hp: 58, spells: ['toll', 'mend', 'dingling', 'halo', 'grandtoll'], stats: [3, 4, 4, 3] },
};
export const STAT = ['Damage', 'Range', 'Toughness', 'Tricks'];
export const FOES = {
  bug: { name: 'Clatterbug', hp: 25, ap: 4, mp: 3, spells: ['bite', 'shell'], xp: 14, coin: [3, 6], drop: ['chitin', .75], h: 74 },
  puff: { name: 'Puffcap', hp: 27, ap: 3, mp: 3, spells: ['butt', 'spore'], xp: 16, coin: [3, 7], drop: ['cap', .7], h: 104 },
  thorn: { name: 'Bramblit', hp: 26, ap: 4, mp: 2, spells: ['thornshot', 'lash'], xp: 18, coin: [4, 8], drop: ['thorn', .7], h: 96 },
  hush: { name: 'Hushling', hp: 25, ap: 4, mp: 4, spells: ['mute'], xp: 20, coin: [5, 9], drop: ['echo', .7], h: 112 },
  baron: { name: 'Baron Morel', hp: 110, ap: 7, mp: 3, spells: ['sceptre', 'rain', 'court'], xp: 120, coin: [80, 80], drop: null, h: 188, boss: 1 },
  dingling: { name: 'Dingling', hp: 18, ap: 3, mp: 4, spells: ['ram'], h: 70, spr: 'pim' },
};
export const ITEMS = { chitin: { name: 'Blue chitin', col: '#3c86c8' }, cap: { name: 'Spotted cap', col: '#e2432f' }, thorn: { name: 'Bramble thorn', col: '#63ae3e' }, echo: { name: 'Caught echo', col: '#7d48c0' }, clapper: { name: 'The Great Clapper', col: '#f2a92e' } };
export const HATS = { topper: { name: 'Pock’s Second-Best Topper', price: 25, hp: 8, txt: '+8 health' }, wayfinder: { name: 'Wayfinder’s Point', price: 45, dmg: .1, txt: '+10% damage' }, bonnet: { name: 'Puffcap Bonnet', hp: 6, crit: .1, txt: '+6 health, +10% critical chance' }, crown: { name: 'Baron’s Crown', hp: 12, dmg: .1, crit: .05, txt: '+12 health, +10% damage, +5% critical chance' } };
export const CAKE = { ap: 1, heal: 22, price: 8, max: 5 };
export const xpFor = l => 22 + 26 * (l - 1), MAXLV = 8;
export const spellsAt = (cls, lv) => CLASSES[cls].spells.slice(0, Math.min(5, 2 + lv));
export const heroStats = h => { const hat = HATS[h.hat] || {}, C = CLASSES[h.cls]; return { hp: C.hp + 9 * (h.lv - 1) + (hat.hp || 0), mul: 1 + .08 * (h.lv - 1) + .12 * (h.forge || 0) + (hat.dmg || 0), crit: .06 + (hat.crit || 0), ap: h.lv >= 6 ? 7 : 6, mp: 3 }; };
