// Saved game, preferences and small shared helpers.
import { CLS, sheet, MAXLV, XP } from './rules.js';
const K = 'bones.save.1', P = 'bones.prefs'; const get = (k, d) => { try { return JSON.parse(localStorage[k]) || d; } catch { return d; } };
export const prefs = { music: .7, sfx: .9, fast: 0, ...get(P, {}) }; export const savePrefs = () => { try { localStorage[P] = JSON.stringify(prefs); } catch { /* storage off */ } };
export const S = { g: null }; export const hasSave = () => get(K, null); export const save = () => { try { localStorage[K] = JSON.stringify(S.g); } catch { /* storage off */ } }; export const load = () => S.g = get(K, null);
export const fresh = hero => S.g = { v: 1, party: [hero], lv: 1, xp: 0, coin: 5, bag: { potion: 2, ether: 0, firepot: 0 }, trinkets: [], f: {}, q: 0, map: 'beach', pos: [6, 9], insp: 1, short: 2, like: {}, talks: {}, stats: { rolls: 0, n20: 0, n1: 0, fights: 0 } };
export const hero = () => S.g.party[0]; export const inParty = c => S.g.party.slice(1).find(p => p.cls === c); export const comps = () => ['gob', 'viking', 'nix', 'chief'].filter(c => c !== hero().cls);
export const full = () => { for (const c of S.g.party) { const s = sheet(c, S.g.lv); c.hp = s.max; c.sp = s.sp; } };
export function gainXp(n) { const g = S.g; g.xp += n; let up = 0; while (g.lv < MAXLV && g.xp >= XP[g.lv + 1]) { const was = g.party.map(c => sheet(c, g.lv)); g.lv++; up++; g.party.forEach((c, i) => { const s = sheet(c, g.lv); c.hp = Math.min(s.max, (c.hp ?? was[i].max) + s.max - was[i].max); c.sp = Math.min(s.sp, (c.sp ?? was[i].sp) + s.sp - was[i].sp); }); } return up; }
export const newChar = (cls, o = {}) => ({ cls, name: CLS[cls].who, tint: '', weapon: 0, trink: null, ...o });
export const sleep = ms => new Promise(r => setTimeout(r, ms / (window.__speed || 1))); export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
