// What makes each class its own: one job in a team, one passive nobody else has, and team spells to match.
// Team spells also do something useful for a hero who's alone.
export const TRAIT = {
  viking: { id: 'rage', role: 'Bruiser', n: 'Red Mist', t: 'The lower your health, the harder you hit: up to 40% more.' },
  nix: { id: 'rig', role: 'Saboteur', n: 'Rigged', t: 'Traps do 50% more damage to a foe who is pushed or pulled into one, whoever did the pushing.' },
  chief: { id: 'cinder', role: 'Curser', n: 'Cinders', t: 'Each fire hit leaves a cinder, up to 5 on a foe. Every cinder strips 3% resistance, for the whole team.' },
  gob: { id: 'over', role: 'Healer', n: 'Overflow', t: 'Healing somebody past full health turns the rest into a shield, up to 15% of their health.' },
  captain: { id: 'kegs', role: 'Bomber', n: 'Powder Trail', t: 'Barrels gain 30% power each turn, and set each other off for 25% more. They never hurt your friends.' },
  squid: { id: 'crush', role: 'Mover', n: 'Pressure', t: 'Foes you slam into something take double the collision damage.' },
  zombie: { id: 'soul', role: 'Summoner', n: 'Grave Goods', t: 'Everybody who falls leaves you a soul, up to 5. Each gives you and what you summon 6% more damage.' },
  mimic: { id: 'edge', role: 'Protector', n: 'House Edge', t: 'Whenever you roll a die, you and your friends gain 5 Power for each pip, for 2 turns.' },
  assassin: { id: 'flank', role: 'Striker', n: 'Two Against One', t: 'You hit 25% harder when a friend, or your straw double, stands next to the target.' },
  ranger: { id: 'far', role: 'Sharpshooter', n: 'Long Shot', t: '8% more damage for each cell past 3 between you and the target, up to 40%.' } };
// old spell → the one that took its place. Ranks and bar slots carry over
export const SWAPPED = { shove: 'warcry', swap: 'setup', shunt: 'kindle', blink: 'sharef', belch: 'bless', grip: 'offer', hop: 'body', marked: 'contract', bramble: 'quiver', tumble: 'fallb', hmark: 'prey' };
// crew: reaches every friend within that many cells, and you. ally 2: a friend, or yourself. either: friend or foe
export const SPR4 = {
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
  fade: { r: [0, 3], self: 0, ally: 2, t: 'You, or a friend, turn invisible with +1 MP for 2 turns. Attacking ends it.' },
  weak: { t: 'The target loses 30% resistance for 2 turns, whoever hits it.' },
  balm: { r: [0, 4], self: 0, ally: 2, t: 'Heals you or a friend.' }, skin: { r: [0, 4], self: 0, ally: 2, t: 'You or a friend gain 30% resistance for 3 turns.' }, stone: { t: 'A crystal that heals whoever on your side needs it most, 4 turns.' },
  spring: { crew: 5, t: 'A big heal for you and every friend within 5 cells.' }, mother: { crew: 4, t: 'A very big heal and a shield worth 20% of their health, for you and every friend within 4 cells.' },
  flood: { wash: [7, 10], t: 'A wave around you. Hurts and pushes foes back, and heals friends it touches.' }, tide: { push: 0, wash: [14, 19], t: 'Everything within 3 cells. Foes are hurt and lose 1 MP, friends are healed.' }, deluge: { wash: [30, 40], t: 'Everything within 3 cells. Foes are hurt and washed 2 cells away, friends are healed. Heals you for a fifth of the damage.' },
  orders: { crew: 5, buff: { pow: 30, mp: 1, ap: 1 }, t: 'You and friends within 5 cells gain 30 Power and 1 MP for 3 turns, and 1 AP on the turns after this one.' },
  reel: { either: 1, t: 'Drags the target 4 cells towards you. A friend is hauled out unhurt, with a shield worth 12% of their health.' }, tideswap: { either: 1, t: 'Trade places with the target. A friend isn’t hurt, and gets a shield worth 12% of their health.' },
  notdead: { revive: 35, cd: 5, t: 'Stands a fallen friend back up beside you with 35% of their health. If nobody’s down, heals you instead.' },
  lid: { taunt: 4, t: 'A shield worth 16% of your health. Foes within 4 cells go for you on their next turn.' },
  double: { t: 'A straw copy of you. It’s slow, but foes do hate it, and you hit harder at whatever it stands beside.' } };
export const UP4 = { warcry: 'pow10|crew2|leech8|cd1', setup: 'd15|venom4|cd1|mpx1', kindle: 'r1|d15|per1|ap1', sharef: 'pow10|bt1|cd1|ap1', bless: 'mend2|ap1|bres6|cd1', offer: 'd15|venom4|cd1|area1', body: 'shield5|r2|cd1|ap1', contract: 'r1|deb10|ap1|cd1', quiver: 'pow10|bt1|ap1|brng1', fallb: 'pow15|cd1|crew1|shield8', prey: 'r1|deb10|bt1|ap1', tide: 'mpx1|steal20|cd1|area1' };
// how a status reads on a fighter's card
export const STATUS = s => s.k === 'cinder' ? `${s.n} cinder${s.n > 1 ? 's' : ''}` : s.k === 'taunt' ? 'Provoked' : s.k === 'soul' ? `${s.n} soul${s.n > 1 ? 's' : ''}` : s.b?.prey ? `Fair game: +${s.b.prey}% critical against it` : s.pay ? 'Price on its head' : s.by && s.k === 'body' ? `Protected by ${s.by.n}` : s.b?.mend ? `Healing ${s.b.mend}% a turn` : s.b?.ignite ? 'Hits set fire' : s.b?.rng ? `+${s.b.rng} range` : '';
