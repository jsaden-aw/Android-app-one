// Three classes built around one idea each. Mud Priest: water spells help your side, earth spells weaken theirs. Mimic: a tank who eats people.
// Gravewalker: raises four kinds of dead, and spends the souls of fallen foes.
export const KIT = {
  gob: ['club', 'mud', 'balm', 'bless', 'stone', 'mire', 'skin', 'well', 'boulder', 'bogdown', 'spring', 'surge', 'toads', 'mother', 'slide', 'weight'],
  mimic: ['chomp', 'coins', 'lid', 'swallow', 'tongue', 'bolt2', 'body', 'chairs', 'image', 'transf', 'slam', 'gather', 'bottom', 'eatlot', 'behindme', 'lunch'],
  zombie: ['claw', 'dirt', 'raise', 'offer', 'archer', 'runner', 'stinker', 'numb', 'lance', 'notdead', 'hole', 'rest', 'wear', 'frenzy', 'worse', 'wakeall'] };
// old spell → the one that took its place. Ranks, bar slots and Auto rules carry over
export const MOVED = { scald: 'grab', flood: 'surge', tide: 'slide', golem: 'bogdown', mossg: 'well', deluge: 'weight', gamble: 'chairs', hotc: 'bolt2', jackpot: 'image', glitter: 'transf', allin: 'gather', edge2: 'eatlot', double2: 'behindme', bankrupt: 'lunch', rot: 'archer', gas: 'runner', plague: 'stinker', feast: 'lance', bones: 'wear', family: 'frenzy' };
export const SP80 = {
  // ---- Mud Priest, earth
  club: { n: 'Bone Club', el: 'e', ap: 3, r: [1, 1], d: [11, 14], debuff: { pow: -25 }, bt: 2, per: 2, t: 'The target hits 25% weaker on its next turn.' },
  mud: { n: 'Mud Ball', el: 'e', ap: 3, r: [2, 5], los: 1, d: [8, 11], mpx: 1, per: 2, adj: 1, t: 'Removes 1 MP.' },
  mire: { n: 'Quagmire', el: 'e', ap: 3, r: [1, 5], any: 1, glyph: 3, d: [7, 10], mpx: 1, area: ['disc', 1], cd: 2, adj: 1, t: 'Sucking mud for 3 turns. Foes who start a turn in it take damage and lose 1 MP.' },
  boulder: { n: 'Boulder', el: 'e', ap: 4, r: [2, 6], los: 1, d: [18, 24], push: 1, per: 1, adj: 1, shd: 1.5, debuff: { res: -15 }, bt: 2, t: 'Adds one and a half times your shield to the damage and uses it up. Pushes 1 cell. The target takes 15% more damage for 2 turns.' },
  bogdown: { n: 'Bogged Down', el: 'e', ap: 3, r: [1, 6], los: 1, d: [16, 21], apx: 2, cd: 2, adj: 1, t: 'Up to the knees. The target loses 2 AP on its next turn.' },
  toads: { n: 'Rain of Toads', el: 'e', ap: 5, r: [1, 7], any: 1, d: [32, 42], area: ['disc', 2], mpx: 2, cd: 3, adj: 1, over: 1, t: 'Heavy, wet and confused. Everyone hit loses 2 MP.' },
  slide: { n: 'Landslide', el: 'e', ap: 6, r: [0, 0], self: 1, d: [46, 60], area: ['disc', 3], debuff: { pow: -30 }, bt: 2, cd: 4, t: 'Every foe within 3 cells hits 30% weaker on its next turn.' },
  weight: { n: 'The Weight of It All', el: 'e', ap: 6, r: [0, 0], self: 1, d: [72, 94], area: ['disc', 3], apx: 1, mpx: 1, debuff: { res: -25 }, bt: 2, cd: 4, t: 'Every foe within 3 cells loses 1 AP and 1 MP, and takes 25% more damage for 2 turns.' },
  // ---- Mud Priest, water
  balm: { n: 'Mud Balm', el: 'w', ap: 3, r: [0, 4], heal: [15, 19], ally: 2, cd: 2, t: 'Heals you or a friend.' },
  bless: { n: 'Good Mud', el: 'w', ap: 2, r: [0, 5], ally: 2, buff: { pow: 25, mend: 6 }, bt: 4, cd: 3, t: 'A friend, or you, gains 25 Power and heals 6% of their health at the start of each turn, for 3 turns.' },
  skin: { n: 'Mud Skin', el: 'w', ap: 2, r: [0, 4], ally: 2, buff: { shield: 20, res: 20 }, bt: 3, cd: 4, t: 'You or a friend get a shield worth 20% of their health and 20% resistance, for 3 turns.' },
  well: { n: 'Wellspring', el: 'w', ap: 3, r: [0, 5], ally: 2, buff: { ap: 2 }, bt: 2, cd: 4, t: 'You or a friend gain 2 AP on their next turn.' },
  spring: { n: 'Spring Rain', el: 'w', ap: 4, r: [0, 0], self: 1, crew: 5, heal: [26, 34], cd: 4, t: 'A big heal for you and every friend within 5 cells.' },
  surge: { n: 'High Water', el: 'w', ap: 4, r: [0, 0], self: 1, crew: 4, heal: [16, 21], buff: { mp: 2, pow: 20 }, bt: 2, cd: 4, t: 'You and friends within 4 cells are healed, and gain 2 MP and 20 Power, now and next turn.' },
  mother: { n: 'Mother Loam’s Arms', el: 'w', ap: 4, r: [0, 0], self: 1, crew: 4, heal: [44, 58], buff: { shield: 20 }, bt: 2, cd: 5, t: 'A very big heal and a shield worth 20% of their health, for you and every friend within 4 cells.' },
  // ---- Deepcaller
  grab: { n: 'Group Hug', el: 'w', ap: 4, r: [1, 6], los: 1, hug: 3, might: 1, cd: 3, t: 'Pick one of your tentacles. It drags in every foe within 3 cells and smashes them all right away. The tentacle isn’t hurt.' },
  // ---- Mimic
  chomp: { n: 'Chomp', el: 'a', ap: 3, r: [1, 1], d: [9, 12], steal: .2, per: 2, t: 'Heals you for a fifth of the damage.' },
  coins: { n: 'Spit Coins', el: 'a', ap: 3, r: [2, 6], los: 1, d: [8, 10], per: 2, adj: 1, t: 'Hard cash.' },
  swallow: { n: 'Swallow Whole', el: 'a', ap: 4, r: [1, 1], d: [11, 15], either: 1, eat: 1, steal: .4, cd: 4, t: 'Eats whoever’s next to you. A <b>foe</b> misses its turn, and you digest it at the start of yours: more damage, and it heals you. A <b>friend</b> is safe inside until their own turn, and comes out healed 15% with a shield. Bosses are too big: they just get bitten.' },
  spitout: { n: 'Spit Out', el: 'a', as: 'swallow', ap: 2, r: [1, 5], los: 1, free: 1, spit: 1, d: [13, 17], per: 1, t: 'Fires whoever’s inside you at an empty square. Hurts them if they’re a foe, and every foe next to where they land.' },
  bolt2: { n: 'Bolted Shut', el: 'f', ap: 2, r: [0, 0], self: 1, buff: { res: 20, lock: 8 }, bt: 3, cd: 5, t: '20% resistance and +8 Lock for 3 turns. Nobody leaves.' },
  chairs: { n: 'Musical Chairs', el: 'a', ap: 2, r: [1, 6], los: 1, either: 1, swap: 1, jeer: 1, cd: 3, t: 'Trade places with anybody, friend or foe. Foes next to where you land have to go for you.' },
  image: { n: 'Spitting Image', el: 'a', ap: 3, r: [1, 7], los: 1, copy: 50, bt: 2, cd: 4, t: 'Turn into a copy of a foe for 2 turns. Half the attacks the others aim at you hit the real one instead.' },
  transf: { n: 'Take Mine', el: 'f', ap: 3, r: [1, 5], ally: 1, cost: .15, heal: [30, 40], cd: 3, t: 'Costs 15% of your health. A big heal for a friend.' },
  slam: { n: 'Slam Shut', el: 'f', ap: 4, r: [0, 0], self: 1, d: [15, 20], area: ['disc', 2], push: 1, cd: 2, t: 'Hurts everyone within 2 cells and pushes them 1 cell.' },
  gather: { n: 'Come to Uncle', el: 'f', ap: 5, r: [0, 0], self: 1, d: [18, 24], area: ['disc', 4], pull: 3, taunt: 4, cd: 4, t: 'Drags every foe within 4 cells up to 3 cells towards you. They have to go for you on their next turn.' },
  bottom: { n: 'False Bottom', el: 'f', ap: 3, r: [0, 0], self: 1, heal: [30, 40], buff: { shield: 20 }, bt: 2, cd: 5, t: 'Heals you, with a shield worth 20% of your health. There was always more room in there.' },
  eatlot: { n: 'Lick the Plate', el: 'a', ap: 6, r: [1, 1], d: [50, 65], steal: .4, cd: 3, t: 'An enormous bite. Heals you for 40% of the damage.' },
  behindme: { n: 'Behind Me, All of You', el: 'f', ap: 4, r: [0, 0], self: 1, crew: 4, buff: { shield: 18, res: 10 }, bt: 2, taunt: 4, cd: 5, t: 'You and friends within 4 cells get a shield worth 18% of their health and 10% resistance. Foes within 4 cells have to go for you.' },
  lunch: { n: 'All You Can Eat', el: 'a', ap: 6, r: [0, 0], self: 1, d: [74, 96], area: ['disc', 3], pull: 2, steal: .2, cd: 4, t: 'Bites everyone within 3 cells and drags them in. Heals you for a fifth of the damage.' },
  // ---- Gravewalker. cap: how many of the dead can be up at once
  raise: { n: 'Shambler', el: 'e', ap: 3, r: [1, 2], free: 1, call: 'shambler', cap: 1, cd: 5, t: 'Raises a zombie. Lots of health and resistance, hits softly, and it’s very hard to walk away from.' },
  archer: { n: 'Bone Archer', el: 'e', ap: 3, r: [1, 2], free: 1, call: 'bonearcher', cap: 1, cd: 5, t: 'Raises a skeleton that keeps its distance and shoots. Falls over if you look at it.' },
  runner: { n: 'Bag of Guts', el: 'e', ap: 3, r: [1, 2], free: 1, call: 'gutbag', cap: 1, cd: 4, t: 'Raises somebody who runs in and blows up. Guts and bones hurt every foe within 2 cells.' },
  stinker: { n: 'Old Stinker', el: 'w', ap: 3, r: [1, 2], free: 1, call: 'stinker', cap: 1, cd: 5, t: 'Raises something ripe. It follows foes about, and any that start their turn within 2 cells of it are poisoned.' },
  lance: { n: 'Soul Spear', el: 'w', ap: 4, r: [1, 6], los: 1, d: [12, 16], souls: 9, soulx: .35, cd: 2, adj: 1, t: 'Spends all your souls. Each one adds 35% damage. Needs at least one.' },
  numb: { n: 'Nothing Hurts', el: 'e', ap: 2, r: [0, 0], self: 1, crew: 5, buff: { res: 25, pow: 15 }, bt: 3, cd: 5, t: '25% resistance and 15 Power for 3 turns, for you, your friends and everything you’ve raised within 5 cells.' },
  wear: { n: 'Wear Them', el: 'w', ap: 3, r: [0, 0], self: 1, crew: 5, souls: 3, soulsh: 8, bt: 3, cd: 4, t: 'Spends up to 3 souls. Each one gives you, your friends and everything you’ve raised within 5 cells a shield worth 8% of their health.' },
  frenzy: { n: 'One Last Dance', el: 'e', ap: 4, r: [0, 0], self: 1, crew: 5, buff: { pow: 40, mp: 2, ap: 1 }, bt: 3, cd: 5, t: 'You, your friends and everything you’ve raised within 5 cells gain 40 Power and 2 MP for 3 turns, and 1 AP on the turns after this one.' },
  offer: { n: 'Corpse Burst', el: 'w', ap: 2, r: [1, 7], offer: 1, d: [12, 16], area: ['disc', 1], cd: 2, over: 1, t: 'Bursts one of your own dead. Hurts every foe beside it and heals you for 12% of your health.' },
  // what the dead do
  boneshot: { n: 'Rib', el: 'e', ap: 3, r: [2, 7], los: 1, d: [6, 8], per: 2, shot: 1 },
  gutpop: { n: 'Guts Everywhere', el: 'e', ap: 3, r: [0, 0], self: 1, d: [18, 24], area: ['disc', 2], pop: 1 },
  stinkhit: { n: 'Hug', el: 'w', ap: 3, r: [1, 1], d: [4, 6], per: 1 },
  stink: { n: 'Old Stinker', el: 'w', ap: 0, r: [0, 2], d: [6, 8] },
  graspd: { n: 'Cold Grasp', el: 'e', ap: 3, r: [1, 1], d: [4, 6], per: 2 } };
export const UP80 = {
  grab: 'r1|cd1|hug1|ap1',
  club: 'crit10|d15|enf10|per1', mud: 'r1|mpx1|d15|ap1', mire: 'turns1|mpx1|ap1|area1', boulder: 'push1|r1|deb10|d15', bogdown: 'r1|cd1|apx1|ap1', toads: 'mpx1|r1|cd1|deb20', slide: 'd10|enf10|cd1|area1', weight: 'd10|deb10|cd1|apx1',
  balm: 'heal15|ap1|clean|cd1', bless: 'pow10|ap1|mend2|cd1', skin: 'shield6|cd1|ap1|clean', well: 'r1|ap1|cd1|bap1', surge: 'heal15|crew1|cd1|bmp1', spring: 'heal15|clean|cd1|spow40', mother: 'heal15|shield8|clean|cd1',
  coins: 'r1|crit10|d15|ap1', swallow: 'd15|ap1|cd1|steal20', bolt2: 'bres5|ap1|cd1|bres10', chairs: 'r1|ap1|cd1|guard10', image: 'r1|cop10|cd1|cop15', transf: 'heal15|r1|cost5|cd1', slam: 'push1|mpx1|cd1|area1', gather: 'd10|pull1|cd1|apx1', bottom: 'shield6|heal15|cd1|clean', eatlot: 'd10|steal15|cd1|crit20', behindme: 'shield6|crew1|cd1|bres10', lunch: 'd10|steal10|cd1|apx1',
  raise: 'hp25|td25|cd1|hp25', archer: 'td20|hp25|cd1|td25', runner: 'td20|hp25|cd1|td25', stinker: 'td20|hp25|cd1|td25', lance: 'r1|steal20|cd1|soux10', numb: 'bres8|cd1|bt1|clean', wear: 'souh2|cd1|clean|souh2', frenzy: 'pow15|cd1|crew2|bap1' };
// the raised: share of your own health, damage, Lock and resistance
export const DEAD = { shambler: { hp: .7, mul: .6, lk: 9, res: 25 }, bonearcher: { hp: .25, mul: .8, lk: 0, res: 0 }, gutbag: { hp: .3, mul: .8, lk: 0, res: 0 }, stinker: { hp: .4, mul: .7, lk: 2, res: 10 } };
