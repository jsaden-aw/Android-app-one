// What makes each class its own: one job in a team, one passive nobody else has, and team spells to match.
// Team spells also do something useful for a hero who's alone.
// how much likelier the Assassin is to crit from behind
export const BACKCRIT = 25;
export const TRAIT = {
  viking: { id: 'rage', role: 'Bruiser', n: 'Red Mist', t: 'The lower your health, the harder you hit: up to 40% more.' },
  nix: { id: 'rig', role: 'Saboteur', n: 'Rigged', t: 'Traps do 50% more damage to a foe who is pushed or pulled into one. They also grow 20% stronger each turn they wait, up to 60%.' },
  chief: { id: 'cinder', role: 'Curser', n: 'Cinders', t: 'Each fire hit leaves a cinder, up to 5 on a foe. Every cinder strips 3% resistance, for the whole team. When a foe falls, its cinders and your curses jump to others within 2 cells.' },
  gob: { id: 'over', role: 'Healer', n: 'Overflow', t: 'Healing somebody past full health turns the rest into a shield, up to 15% of their health. Your Boulder throws your own shield at people.' },
  captain: { id: 'kegs', role: 'Bomber', n: 'Powder Trail', t: 'Barrels have six tiers. Six of your spells raise them, and barrels within 2 cells set each other off for 25% more each. They never hurt your friends.' },
  squid: { id: 'crush', role: 'Mover', n: 'Pressure', t: 'Foes you slam into something take double the collision damage. Your pulls slam them into you, and being slammed leaves them winded: −1 AP.' },
  zombie: { id: 'soul', role: 'Summoner', n: 'Grave Goods', t: 'Everybody who falls leaves you a soul, up to 5. Each gives you and what you summon 6% more damage.' },
  mimic: { id: 'edge', role: 'Protector', n: 'House Edge', t: 'Whenever you roll a die, you and your friends gain 5 Power for each pip, for 2 turns. A 6 also gives you 2 AP, once a turn, and after a 1 your next roll is a 4 or better.' },
  assassin: { id: 'flank', role: 'Striker', n: 'Killer’s Rhythm', t: 'You’re 25% likelier to crit when you hit a foe from behind: its back square glows gold. You hit 25% harder when a friend, or your straw double, stands next to the target. Your first ambush each turn gives 1 AP. Finishing a foe readies Into Smoke and Shadow Step, and gives 2 MP.' },
  ranger: { id: 'far', role: 'Sharpshooter', n: 'Long Shot', t: '8% more damage for each cell past 3 between you and the target, up to 40%.' } };
// old spell → the one that took its place. Ranks and bar slots carry over
export const SWAPPED = { shove: 'warcry', swap: 'setup', shunt: 'kindle', blink: 'sharef', belch: 'bless', grip: 'offer', hop: 'body', marked: 'contract', bramble: 'quiver', tumble: 'fallb', hmark: 'prey' };
// crew: reaches every friend within that many cells, and you. ally 2: a friend, or yourself. either: friend or foe
export const SPR4 = {
  voodoo: { n: 'Voodoo Totem', el: 'f', ap: 3, r: [1, 7], los: 1, link: 3, cd: 5, lv: 5, t: 'Pick a foe. A totem tied to it rises near you for 3 turns. Whatever anyone on your side does to the totem happens to that foe instead: damage, curses, shoves and all. One at a time.' },
  rotc: { n: 'Creeping Rot', el: 'f', ap: 3, r: [1, 7], los: 1, d: [3, 4], poison: [1.2, 4], per: 1, adj: 1, lv: 10, t: 'A curse that eats at the target for 4 turns. Cast it again and the curses add up.' },
  infect: { n: 'Contagion', el: 'f', ap: 3, r: [1, 7], los: 1, d: [5, 7], infect: 3, cd: 2, adj: 1, lv: 25, t: 'Copies every curse and fire you’ve put on the target to all foes within 3 cells of it.' },
  doll: { n: 'Pins and Needles', el: 'f', ap: 3, r: [1, 7], los: 1, d: [3, 4], echo: 1.8, bt: 4, cd: 3, adj: 1, lv: 30, t: 'For 3 turns, every time the target is hurt, by anyone or anything, it’s hurt again.' },
  siphon: { n: 'Life Drain', el: 'f', ap: 4, r: [1, 5], los: 1, d: [12, 15], steal: .5, cd: 2, adj: 1, lv: 35, t: 'Heals you for half of the damage.' },
  longby: { n: 'The Long Goodbye', el: 'f', ap: 4, r: [1, 7], los: 1, d: [6, 8], poison: [3.2, 5], grow: 1.3, cd: 3, adj: 1, lv: 50, t: 'A curse that lasts 5 turns and gets 30% worse every turn.' },
  bait: { n: 'Bait and Switch', el: 'w', ap: 3, r: [1, 5], los: 1, swap: 1, leave: 'baitg', cd: 3, lv: 25, t: 'Leaves a glyph under your feet, then trades places with a foe. They start their turn standing in it.' },
  baitg: { n: 'Bait and Switch', el: 'w', ap: 3, r: [1, 5], glyph: 1, as: 'bait', d: [13, 17], area: ['disc', 1], lv: 25, t: '' },
  which: { n: 'Which One’s Me?', el: 'a', ap: 3, r: [2, 2], line: 1, free: 1, tp: 1, decoy: 40, cd: 4, lv: 35, t: 'Jump 2 cells in one of four directions and end your turn. A fake you appears in each of the other three, if the cell is free. Hit a fake and it throws back part of the damage, then they all vanish. They’re gone by your next turn.' },
  flip: { n: 'Mixed Pockets', el: 'a', ap: 2, r: [0, 6], los: 1, either: 1, flip: 1, cd: 3, lv: 50, t: 'Swaps somebody’s AP and MP for their next turn. Use it on yourself and it happens right now.' },
  warcry: { n: 'War Cry', el: 'e', ap: 2, r: [0, 0], self: 1, crew: 3, buff: { pow: 25, leech: 12 }, bt: 2, cd: 3, lv: 1, t: 'You and friends within 3 cells gain 25 Power, and heal for 12% of the damage they do, for 2 turns.' },
  setup: { n: 'Stage Management', el: 'w', ap: 3, r: [1, 6], any: 1, many: 1, trap: 1, d: [11, 15], cd: 3, lv: 8, t: 'Sets a hidden trap on each side of the chosen cell. Then somebody only has to give them a push.' },
  kindle: { n: 'Kindle', el: 'f', ap: 2, r: [1, 7], los: 1, d: [4, 6], burst: .4, per: 1, adj: 1, fx: 'fire_ball', lv: 1, t: 'Sets off every cinder on the target. Each one adds 40% damage.' },
  sharef: { n: 'Share the Fire', el: 'f', ap: 2, r: [0, 6], ally: 2, buff: { pow: 30, ignite: 15 }, bt: 3, cd: 4, lv: 8, t: 'A friend, or you, gains 30 Power for 3 turns, and everything they hit catches fire.' },
  bless: { n: 'Good Mud', el: 'e', ap: 2, r: [0, 5], ally: 2, buff: { res: 12, mend: 6 }, bt: 4, cd: 3, lv: 2, t: 'A friend, or you, gains 12% resistance and heals 6% of their health at the start of each turn, for 3 turns.' },
  offer: { n: 'Corpse Burst', el: 'w', ap: 2, r: [1, 7], offer: 1, d: [12, 16], area: ['disc', 1], cd: 2, lv: 1, t: 'Bursts one of your own summons. Hurts every foe beside it and heals you for 12% of your health.' },
  body: { n: 'In You Get', el: 'f', ap: 2, r: [0, 4], ally: 2, body: 1, buff: { shield: 14 }, bt: 3, cd: 3, lv: 8, t: 'A friend gets a shield worth 14% of their health, and you take half of what’s aimed at them, for 2 turns. On yourself, just the shield.' },
  contract: { n: 'Contract', el: 'e', ap: 2, r: [1, 7], los: 1, d: [6, 9], debuff: { res: -10 }, contract: 3, bt: 3, cd: 3, adj: 1, lv: 15, t: 'Puts a price on the target for 2 turns. Whoever finishes it gets 3 AP on the spot and 12% of their health back.' },
  quiver: { n: 'Shared Quiver', el: 'a', ap: 2, r: [0, 5], ally: 2, buff: { pow: 20, rng: 1 }, bt: 3, cd: 3, lv: 1, t: 'A friend, or you, gains 20 Power and 1 range on ranged spells for 3 turns.' },
  fallb: { n: 'Fall Back', el: 'a', ap: 1, r: [0, 0], self: 1, crew: 2, buff: { mp: 2 }, bt: 2, cd: 3, lv: 2, t: 'You and friends within 2 cells gain 2 MP, now and next turn.' },
  prey: { n: 'Fair Game', el: 'e', ap: 2, r: [1, 8], los: 1, d: [6, 9], debuff: { prey: 25 }, bt: 4, cd: 3, adj: 1, lv: 15, t: 'Everybody has 25% more critical chance against the target for 3 turns.' } };
// spells that keep their place but now look after the team as well
export const TWEAK = {
  slow: { n: 'Enfeeble', debuff: { pow: -20 }, bt: 2, t: 'Removes 2 MP, and the target hits 20% weaker on its next turn.' },
  fade: { r: [0, 3], self: 0, ally: 2, t: 'You, or a friend, turn invisible with +1 MP for 2 turns. Attacking ends it.' },
  weak: { t: 'The target loses 30% resistance for 2 turns, whoever hits it.' },
  balm: { r: [0, 4], self: 0, ally: 2, t: 'Heals you or a friend.' }, skin: { r: [0, 4], self: 0, ally: 2, t: 'You or a friend gain 30% resistance for 3 turns.' }, stone: { t: 'A crystal that heals whoever on your side needs it most, 4 turns.' },
  spring: { crew: 5, t: 'A big heal for you and every friend within 5 cells.' }, mother: { crew: 4, t: 'A very big heal and a shield worth 20% of their health, for you and every friend within 4 cells.' },
  flood: { wash: [7, 10], t: 'A wave around you. Hurts and pushes foes back, and heals friends it touches.' }, tide: { push: 0, wash: [14, 19], t: 'Everything within 3 cells. Foes are hurt and lose 1 MP, friends are healed.' }, deluge: { wash: [30, 40], t: 'Everything within 3 cells. Foes are hurt and washed 2 cells away, friends are healed. Heals you for a fifth of the damage.' },
  orders: { prime: 1, crew: 5, buff: { pow: 30, mp: 1, ap: 1 }, t: 'You and friends within 5 cells gain 30 Power and 1 MP for 3 turns, and 1 AP on the turns after this one. Your barrels there go up a tier.' },
  notdead: { revive: 35, cd: 5, t: 'Stands a fallen friend back up beside you with 35% of their health. If nobody’s down, heals you instead.' },
  lid: { taunt: 4, t: 'A shield worth 16% of your health. Foes within 4 cells go for you on their next turn.' },
  double: { t: 'A straw copy of you. It’s slow, but it holds on to foes, and you hit harder at whatever it stands beside.' },
  // Trickster: lay it, shove them in, or set the whole lot off
  venom: { n: 'Trigger', el: 'w', ap: 2, r: [0, 0], self: 1, los: 0, d: 0, poison: 0, snap: 1, cd: 2, t: 'Sets off every trap you’ve laid, wherever they are. Each trap after the first makes all of them 25% stronger.' },
  smoke: { apx: 0, blast: 2, t: 'Blows everyone 2 cells outwards from the middle and removes 1 MP. Lay a few traps around it first.' },
  cloud: { n: 'Pit of Teeth', any: 0, free: 1, glyph: 0, trap: 1, d: [24, 31], poison: [6, 2], cd: 3, adj: 0, t: 'One enormous hidden trap. Hurts and poisons everyone within 2 cells of it.' },
  fount: { n: 'Down the Drain', suck: 2, poison: [12, 3], t: 'Drags everyone 2 cells towards the middle, over whatever you’ve hidden there, and poisons them for 3 turns.' },
  finale: { snap: 1, mpx: 0, t: 'Hurts everyone within 2 cells, then sets off every trap you’ve laid. Half again as hard from invisibility.' },
  // Hexer: build cinders, pass them round, burst them
  gust: { n: 'Fan the Flames', push: 3, fan: 1, t: 'Pushes everyone near you back 3 cells, and spreads their cinders and curses to anyone within 2 cells of them.' },
  starfall: { burst: .15, t: 'Lightning on everything within 2 cells. Sets off their cinders: 15% more damage for each.' },
  totem: { t: 'A tower that shoots the nearest foe for 4 turns, and leaves cinders.' },
  // Mud Priest: too much healing becomes a shield, and a shield becomes a boulder
  mire: { tend: 6, t: 'Sucking mud for 3 turns. Foes take damage and lose 1 MP. Friends who start a turn in it heal 6% of their health.' },
  boulder: { shd: 1.5, t: 'Packs your shield into the rock and throws the lot. Adds one and a half times your shield to the damage and uses it up. Pushes 1 cell.' },
  // Deepcaller: everything moves somebody
  lash: { push: 1, t: 'Reaches two cells and pushes 1 cell. Into something, preferably.' },
  reel: { either: 1, t: 'Drags the target 4 cells towards you and slams it into you, or whatever’s in the way. A friend is hauled out unhurt, with a shield worth 12% of their health.' },
  tideswap: { either: 1, splash: 2, t: 'Trade places with the target, and knock back every foe next to where you land by 2 cells. A friend isn’t hurt, and gets a shield worth 12% of their health.' },
  vent: { drag: -2, t: 'Boiling water for 3 turns. Whoever starts a turn in it is hurt and blown 2 cells outwards.' },
  black: { drag: 2, t: 'A whirling pool for 3 turns. Damage, −1 MP, and it drags whoever starts a turn in it 2 cells towards the middle.' },
  // Gravewalker: the dead do the work
  gas: { echo: 1, t: 'Everyone next to you loses 1 AP and their appetite. It comes off everyone you’ve raised, too.' },
  numb: { brood: 1, buff: { res: 25, pow: 15 }, t: '25% resistance and 15 Power for 3 turns, for you and everyone you’ve raised.' },
  hole: { bury: 1, t: 'Hands come up for 3 turns. Damage and −1 MP. A foe who dies in it gets up again as your Shambler.' },
  rest: { n: 'Everybody Up', steal: .1, risen: 3, cd: 5, t: 'The ground opens within 3 cells. Then spends up to 3 of your souls, and a Shambler climbs out for each one.' },
  wakeall: { echo: 1, t: 'Hands, from everywhere, within 3 cells of you and of everyone you’ve raised. −1 MP, and it feeds you.' },
  // Mimic: more dice
  hotc: { roll: 1, d: [8, 11], t: 'Rolls a die, in a small splash. A 1 does half damage, a 6 nearly double.' },
  glitter: { roll: 1, d: [9, 12], t: 'Rolls a die. Everyone scrabbles for it: they lose 1 AP and 1 MP.' },
  slam: { roll: 1, rp: 1, t: 'Rolls a die. Hurts everyone within 2 cells and pushes them as many cells as you rolled, and 2 at the least.' },
  // Assassin: in, out, and gone
  cross: { n: 'Cut and Run', ap: 3, cd: 3, hide: 1, t: 'Two cuts. If it’s an ambush it hits 40% harder, and you <b>vanish again</b>.' },
  bolas: { n: 'Quick Feet', el: 'a', ap: 1, r: [0, 0], self: 1, line: 0, los: 0, d: 0, mpx: 0, buff: { mp: 2, dodge: 6 }, bt: 2, cd: 3, t: '+2 MP and +6 Dodge, now and next turn.' },
  veil: { buff: { inv: 1, mp: 2 }, t: 'Invisible with +2 MP for 2 turns, or until you attack. Finishing a foe makes it ready again.' },
  step2: { t: 'Be in a different shadow. Sets up an <b>ambush</b> this turn, and nobody can hold you back.' },
  moonless: { ready: ['veil', 'step2', 'pounce', 'cross', 'bolas'], t: 'Invisible, with 40 Power, for 2 turns or until you attack. Makes Into Smoke, Shadow Step, Pounce, Cut and Run and Quick Feet ready again.' },
  // holding on, and getting away
  skull: { buff: { shield: 22, lock: 6 }, t: 'A shield worth 22% of your health, and +6 Lock.' },
  fallb: { buff: { mp: 2, dodge: 6 }, t: 'You and friends within 2 cells gain 2 MP and 6 Dodge, now and next turn.' } };
// how hard each class is to hold, and how hard it holds: [Dodge, Lock]
export const GRIP = { viking: [2, 4], nix: [6, 1], chief: [1, 0], gob: [1, 4], captain: [3, 2], squid: [2, 3], zombie: [0, 5], mimic: [0, 6], assassin: [7, 1], ranger: [2, 0] };
export const UP4 = { voodoo: 'r1|lnk1|ap1|cd1', rotc: 'r1|poi30|per1|ap1', infect: 'r1|inf1|cd1|ap1', doll: 'r1|ech30|cd1|bt1', siphon: 'r1|steal20|cd1|ap1', longby: 'r1|poi25|cd1|poit1', bait: 'r1|mpx1|cd1|ap1', baitg: 'r1|mpx1|cd1|ap1', which: 'mir15|cd1|ap1|mir15', flip: 'r1|ap1|cd1|r2', warcry: 'pow10|crew2|leech8|cd1', setup: 'd15|venom4|cd1|mpx1', kindle: 'r1|d15|per1|ap1', sharef: 'pow10|bt1|cd1|ap1', bless: 'mend2|ap1|bres6|cd1', offer: 'd15|venom4|cd1|area1', body: 'shield5|r2|cd1|ap1', contract: 'r1|deb10|ap1|cd1', quiver: 'pow10|bt1|ap1|brng1', fallb: 'pow15|cd1|crew1|shield8', prey: 'r1|deb10|bt1|ap1', tide: 'mpx1|steal20|cd1|area1', venom: 'ap1|spow20|cd1|guard10', smoke: 'r1|deb15|cd1|area1', cloud: 'r1|poi40|cd1|mpx2', fount: 'suck1|poi25|cd1|poit1', finale: 'd15|r1|cd1|area1', gust: 'push1|guard10|cd1|area1', cross: 'crit15|steal20|cd1|ap1', bolas: 'bmp1|guard8|cd1|spow20', glitter: 'r1|low|cd1|area1', hotc: 'r1|low|per1|area1', slam: 'push1|low|cd1|area1', lash: 'r1|push1|d15|per1', boulder: 'push1|r1|per1|d15', rest: 'd10|steal15|cd1|mpx2' };
// how a status reads on a fighter's card
export const STATUS = s => s.k === 'poison' && s.hex ? `${s.nm}: ${s.n} a turn, ${s.t} turn${s.t > 1 ? 's' : ''} left` : s.k === 'doll' ? `Pins and Needles: ${s.n} more each time it’s hurt` : s.b?.pow < 0 ? `Hits ${-s.b.pow}% weaker` : s.k === 'cinder' ? `${s.n} cinder${s.n > 1 ? 's' : ''}` : s.k === 'taunt' ? 'Provoked' : s.k === 'soul' ? `${s.n} soul${s.n > 1 ? 's' : ''}` : s.b?.prey ? `Fair game: +${s.b.prey}% critical against it` : s.pay ? 'Price on its head' : s.by && s.k === 'body' ? `Protected by ${s.by.n}` : s.b?.mend ? `Healing ${s.b.mend}% a turn` : s.b?.ignite ? 'Hits set fire' : s.b?.rng ? `+${s.b.rng} range` : s.b?.inv ? 'Invisible' : s.b?.dodge ? `+${s.b.dodge} Dodge` : s.b?.lock ? `+${s.b.lock} Lock${s.sh ? `, shield ${s.sh}` : ''}` : '';
