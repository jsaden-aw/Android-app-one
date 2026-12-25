// Three colours to pick for every class. Each part of a sprite is found by its hue, saturation and brightness, then painted while keeping its shading.
// [name, hue from, hue to, saturation from, to, brightness from, to, the part's usual saturation and brightness]
export const PARTS = {
  viking: [['Hair', -14, 18, .5, 1, .1, 1, .72, .5], ['Outfit', 19, 44, .26, 1, .1, .47, .52, .34], ['Helmet', 180, 240, .04, .32, .25, 1, .12, .56]],
  nix: [['Hair', -35, 14, .3, 1, .15, 1, .58, .68], ['Outfit', 18, 48, .5, 1, .15, 1, .72, .62], ['Skin', 52, 100, .3, 1, .15, 1, .68, .68]],
  chief: [['Skin', 88, 155, .22, 1, .15, 1, .52, .6], ['Outfit', 14, 48, .42, 1, .15, 1, .72, .58], ['Bones', 0, 62, .02, .26, .5, 1, .12, .8]],
  gob: [['Skin', 64, 120, .3, 1, .12, 1, .64, .62], ['Outfit', 14, 48, .5, 1, .15, 1, .74, .55], ['Trinkets', 0, 62, .02, .26, .45, 1, .12, .8]],
  captain: [['Coat', -35, 9, .34, 1, .15, 1, .56, .42], ['Hair', 9, 33, .3, .74, .15, .5, .48, .36], ['Hat', 150, 250, .02, .6, .085, .5, .2, .24]],
  squid: [['Coat', 100, 175, .06, 1, .1, .7, .26, .34], ['Skin', 50, 98, .08, .8, .2, 1, .42, .56], ['Gold', 18, 49, .5, 1, .4, 1, .75, .85]],
  zombie: [['Stripes', -30, 12, .36, 1, .15, 1, .55, .42], ['Skin', 110, 170, .1, 1, .2, 1, .32, .72], ['Shirt', 18, 60, .06, .32, .5, 1, .2, .78]],
  mimic: [['Planks', -10, 27, .22, .575, .15, .84, .5, .6], ['Frame', 14, 50, .59, 1, .12, 1, .7, .8]],
  assassin: [['Suit', 197, 240, .24, 1, .1, 1, .42, .36], ['Leather', 5, 40, .3, 1, .13, .6, .42, .48], ['Mask', 140, 220, .02, .24, .42, 1, .1, .6]],
  ranger: [['Cloak', 52, 100, .3, 1, .12, 1, .74, .42], ['Leather', 14, 50, .68, 1, .12, .62, .8, .34]] };
// [name, hue, saturation, brightness]
export const PAINT = [['Crimson', 352, .74, .6], ['Scarlet', 6, .82, .82], ['Orange', 24, .86, .92], ['Gold', 42, .8, .95], ['Straw', 46, .48, .96], ['Olive', 66, .6, .5], ['Lime', 84, .7, .8], ['Forest', 130, .55, .46], ['Mint', 152, .4, .84], ['Teal', 178, .62, .6], ['Sky', 200, .55, .92], ['Royal blue', 220, .68, .68], ['Navy', 226, .55, .36], ['Violet', 268, .55, .66], ['Plum', 300, .5, .46], ['Pink', 332, .48, .94], ['Tan', 27, .42, .9], ['Brown', 22, .6, .42], ['Cream', 40, .16, .97], ['Silver', 214, .1, .74], ['Slate', 218, .22, .42], ['Black', 240, .16, .2]];
const L = 'abcdefghijklmnopqrstuv', css = ([, h, s, v]) => { const l = v * (1 - s / 2), q = l && l < 1 ? (v - l) / Math.min(l, 1 - l) : 0; return `hsl(${h} ${q * 100}% ${l * 100}%)`; };
export const paintCss = i => css(PAINT[i]);
// a look is a short code: '@' and a letter for each part, '-' for the colour it came with
export const read = t => t?.[0] === '@' ? [...t.slice(1)].map(c => L.indexOf(c)) : [], write = a => a.some(i => i >= 0) ? '@' + a.map(i => i < 0 ? '-' : L[i]).join('') : '';
export const random = cls => write(PARTS[cls].map(() => Math.random() < .2 ? -1 : Math.random() * PAINT.length | 0));
// Every pixel is scored against each part, then its neighbours get a say: one stray pixel in a beard follows the beard.
// Scores come from a table per class, and the finished map of the last few pictures is kept, so trying another colour is quick
const TAB = {}, MAPS = new Map();
function table(cls) { if (TAB[cls]) return TAB[cls]; const R = PARTS[cls].map(q => q.slice(1)), T = R.map(() => new Uint8Array(262144)), sat = new Uint8Array(262144), f = (x, a, b, e) => x < a ? 1 - (a - x) / e : x > b ? 1 - (x - b) / e : 1;
  for (let k = 0; k < 262144; k++) { const r = (k >> 12) * 4 + 2, G = (k >> 6 & 63) * 4 + 2, b = (k & 63) * 4 + 2, V = Math.max(r, G, b), m = V - Math.min(r, G, b); if (!m || V < 20) continue; const s = m / V, v = V / 255; let h = (V === r ? ((G - b) / m) % 6 : V === G ? (b - r) / m + 2 : (r - G) / m + 4) * 60; if (h < 0) h += 360; sat[k] = s * 255; for (let j = 0; j < R.length; j++) { const q = R[j], w = Math.min(f(q[0] < 0 && h > 180 ? h - 360 : h, q[0], q[1], 4), f(s, q[2], q[3], .07), f(v, q[4], q[5], .06)); if (w > 0) T[j][k] = w * 250; } } return TAB[cls] = { T, sat }; }
function parts(cls, p, W, H) { const key = cls + W + 'x' + H, old = MAPS.get(key); if (old) return old; const { T } = table(cls), n = W * H, M = T.map(() => new Uint8Array(n)), who = new Uint8Array(n), how = new Uint8Array(n);
  for (let k = 0, i = 0; k < n; k++, i += 4) { if (p[i + 3] < 8) continue; const c = p[i] >> 2 << 12 | p[i + 1] >> 2 << 6 | p[i + 2] >> 2; for (let j = 0; j < T.length; j++) M[j][k] = T[j][c]; }
  const best = new Uint16Array(n), a = new Uint16Array(n); M.forEach((m, j) => { a.fill(0); for (let k = 2; k < n - 2; k++) a[k] = m[k - 2] + m[k - 1] + m[k] + m[k + 1] + m[k + 2]; for (let k = 2 * W; k < n - 2 * W; k++) { const t = a[k - 2 * W] + a[k - W] + a[k] + a[k + W] + a[k + 2 * W] + m[k] * 5; if (t > best[k]) { best[k] = t; who[k] = j; } if (m[k] > how[k]) how[k] = m[k]; } });
  const r = { who, how }; MAPS.set(key, r); while (MAPS.size > 3) MAPS.delete(MAPS.keys().next().value); return r; }
// the new colour for every saturation and brightness of one part
function ramp([, h1, S, V], rs, rv) { const L = new Uint8Array(65536 * 3); for (let a = 0; a < 256; a++) for (let b = 0; b < 256; b++) { const l = Math.max(.3, Math.min(1.6, b / 255 / rv)), q = Math.min(1, S * (.45 + .55 * Math.min(1.5, a / 255 / rs)) * (l > 1.15 ? .86 : 1)), w = Math.min(1, V * l + (l > 1 ? (l - 1) * .12 : 0)), C = w * q, z = h1 / 60, x = C * (1 - Math.abs(z % 2 - 1)), o = w - C, e = z | 0, t = e === 0 ? [C, x, 0] : e === 1 ? [x, C, 0] : e === 2 ? [0, C, x] : e === 3 ? [0, x, C] : e === 4 ? [x, 0, C] : [C, 0, x], k = (a << 8 | b) * 3; L[k] = (t[0] + o) * 255; L[k + 1] = (t[1] + o) * 255; L[k + 2] = (t[2] + o) * 255; } return L; }
export function repaint(c, cls, look) { const W = c.width, H = c.height, g = c.getContext('2d', { willReadFrequently: true }), D = g.getImageData(0, 0, W, H), p = D.data, { who, how } = parts(cls, p, W, H), { sat } = table(cls), col = read(look), L = PARTS[cls].map((q, j) => col[j] >= 0 ? ramp(PAINT[col[j]], q[7], q[8]) : null);
  for (let k = 0, i = 0, n = W * H; k < n; k++, i += 4) { const o = how[k]; if (!o) continue; const l = L[who[k]]; if (!l) continue; const r = p[i], G = p[i + 1], b = p[i + 2], v = r > G ? r > b ? r : b : G > b ? G : b, e = (sat[r >> 2 << 12 | G >> 2 << 6 | b >> 2] << 8 | v) * 3; if (o > 247) { p[i] = l[e]; p[i + 1] = l[e + 1]; p[i + 2] = l[e + 2]; } else { p[i] += (l[e] - r) * o / 250; p[i + 1] += (l[e + 1] - G) * o / 250; p[i + 2] += (l[e + 2] - b) * o / 250; } }
  g.putImageData(D, 0, 0); return c; }
