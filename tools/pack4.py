#!/usr/bin/env python3
"""Adds the second batch of art packs to the sheets made by pack.py, without needing the first batch of characters.
python3 -I tools/pack4.py <packs> <swamp> <crystal> <village> <resource> <fx folder with slash/ and smoke/> <characters folder with bandit/ tribal/ beast/>  [chars] [rest]"""
import sys, os, glob, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
a = [p.rstrip('/') + '/' for p in sys.argv[1:8]]; mode = sys.argv[8:] or ['chars', 'rest']; sys.argv = ['pack.py', a[0], '/x/', '/x/']
import numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
import pack as P
PK, SW, CR, VI, RE, FX, CH = a; OUT = P.OUT
P.CH = {'assassin': (CH + 'bandit/Assassin', 212), 'robber': (CH + 'bandit/Robber', 212), 'thug': (CH + 'bandit/Thug', 214), 'aztec': (CH + 'tribal/Aztec Leader', 232), 'maya': (CH + 'tribal/Maya Leader', 230), 'nordic': (CH + 'tribal/Nordic Leader', 238), 'boar': (CH + 'beast/Boar King', 238), 'devil': (CH + 'beast/Devil Leader', 238), 'shamank': (CH + 'beast/Shaman King', 236)}
def tilepng(d, i): return np.asarray(Image.open(glob.glob(f'{d}PNG/*Ground {i:02d}.png' if d != PK + 'summer/' else f'{d}PNG/*Ground*{i:02d}.png')[0]).convert('RGB').resize((128, 128), Image.LANCZOS))
def grade(x, p): h = P.hsv(x.astype(np.uint8)).copy(); h[..., 0] = (h[..., 0] + p[0]) % 256; h[..., 1] *= p[1]; h[..., 2] *= p[2]; return P.rgb(h)
def rest():
    A = json.load(open(OUT + 'art.json'))
    # the three ground packs number their tiles the same way, so one table fits them all
    T0 = {i: tilepng(PK + 'summer/', i) for i in range(1, 57)}; green = lambda q, x, y: int(q[y, x, 1]) > int(q[y, x, 0]); keys = {}
    for i in sorted(T0):
        if i in (19, 20, 21, 22, 24, 25, 26, 27, 48, 49, 50, 51, 53, 54, 55, 56, 43, 52): continue
        t = T0[i]; n, e, s, w = green(t, 64, 2), green(t, 125, 64), green(t, 64, 125), green(t, 2, 64); c = [green(t, 125, 2) and not n and not e, green(t, 125, 125) and not s and not e, green(t, 2, 125) and not s and not w, green(t, 2, 2) and not n and not w]
        keys.setdefault(sum(1 << j for j, v in enumerate([n, e, s, w, *c]) if v), i)
    order = [keys[k] for k in sorted(keys)]; assert {str(k): j for j, k in enumerate(sorted(keys))} == A['tiles']['key']
    T = {'sum': T0, 'swamp': {i: tilepng(SW, i) for i in range(1, 57)}, 'gem': {i: tilepng(CR, i) for i in range(1, 57)}}
    G = {'fen': ('swamp', (0, 1, .94)), 'shard': ('gem', (0, .92, .95)), 'mine': ('gem', (-32, .5, .5)), 'debt': ('gem', (14, 1.25, .62)), 'gold': ('sum', (-15, .9, 1.12)), 'tusk': ('sum', (-22, .72, .92)), 'toxic': ('sum', (-14, 1.35, 1.22))}
    S = {'fen': ('swamp', (0, .95, 1)), 'shard': ('gem', (0, .9, 1.1)), 'mine': ('gem', (-28, .42, .82)), 'debt': ('gem', (18, .85, .62)), 'tusk': ('sum', (-6, 1.05, .82))}
    for g, (src, p) in G.items():
        t = T[src]; ref = np.median(t[14].reshape(-1, 3), 0); o = Image.new('RGBA', (8 * 128, 7 * 128))
        for j, i in enumerate(order + [43, 52]):
            x = t[i].astype(np.float32); d = np.abs(x - ref).max(-1)
            al = np.ones((128, 128)) if i in (43, 52) else np.clip((d - 18) / 34, 0, 1)
            if i not in (43, 52):  # drop the pebbles that belong to the open ground, keep the fringe
                far = np.asarray(Image.fromarray((al * 255).astype(np.uint8)).resize((16, 16), Image.BOX).resize((128, 128), Image.BILINEAR)) / 255; al = np.where(far < .16, 0, al)
            o.paste(Image.fromarray(np.dstack([grade(x, p), al * 255]).round().astype(np.uint8), 'RGBA'), (j % 8 * 128, j // 8 * 128))
        o.save(f'{OUT}t_{g}.webp', lossless=True, quality=80, method=4)
    b = [k for k in A['tiles']['base'] if k not in S]; old = Image.open(OUT + 't_base.webp').convert('RGB').crop((0, 0, len(b) * 256, 128)); o = Image.new('RGB', ((len(b) + len(S)) * 256, 128)); o.paste(old, (0, 0))
    for j, (src, p) in enumerate(S.values()):
        for m, i in enumerate((14, 23)): o.paste(Image.fromarray(grade(T[src][i], p).round().astype(np.uint8)), ((len(b) + j) * 256 + m * 128, 0))
    o.save(OUT + 't_base.webp', lossless=True); A['tiles']['base'] = b + list(S)
    # rails are drawn flat on the ground
    o = Image.new('RGBA', (6 * 128, 128))
    for i in range(6): o.paste(P.small(Image.open(glob.glob(f'{CR}PNG/*Rail {i + 1:02d}.png')[0]).convert('RGBA'), .5), (i * 128, 0))
    o.save(OUT + 't_rail.webp', quality=92)
    nm = lambda f: os.path.basename(f)[:-4].split('_')[-1].lower().replace('prop - ', '').replace('(', '').replace(')', '').strip().replace(' ', '_')
    I = [(('s_' if d == SW else 'k_') + nm(f), f, .8) for d in (SW, CR) for f in sorted(glob.glob(d + 'PNG/*Prop*.png'))]
    k = {1: .8, 2: .82, 3: .72, 4: .6}; I += [('v_' + nm(f).replace('_-_level_', ''), f, k[int(f[-5])]) for d in (VI, RE) for f in sorted(glob.glob(d + 'PNG/*Level*.png'))]
    p2 = P.sheet('props2', I); old = {n: v for n, v in A['props'].items() if len(v) == 4}; A['props'] = {**old, **{n: v + [2] for n, v in p2.items()}}; print(list(p2.items()))
    N = {'gust': ('slash/Double Wind Slashes', .42), 'fires': ('slash/Fire Slash', .42), 'bolt': ('slash/Lightning Slash', .42), 'venom': ('slash/Poisonous Slashes', .42), 'ult': ('slash/Ultimate Slash', .5), 'waters': ('slash/Water Slash', .42), 'chem': ('smoke/Chemical Smoke', .42), 'ring': ('smoke/Poisonous Smoke', .42), 'blow': ('smoke/Smoke Blow', .42), 'boom': ('smoke/Smoke Explosion', .5), 'puff': ('smoke/Smoke', .42), 'curse': ('smoke/Smoke Spell', .42)}
    L = []; cnt = {}; meta = {}
    for n, (d, k) in N.items():
        fs = [f for f in sorted(glob.glob(f'{FX}{d}/PNG/*.png')) if Image.open(f).convert('RGBA').getbbox()]; cnt[n] = len(fs)
        for i, f in enumerate(fs): im = Image.open(f).convert('RGBA'); q = im.getbbox(); L.append((f'{n}{i}', f, k)); meta[f'{n}{i}'] = [round(((q[0] + q[2]) / 2 - im.width / 2) * k, 1), round(((q[1] + q[3]) / 2 - im.height / 2) * k, 1)]
    F = P.sheet('fx2', L); A['fx2'] = {n: v + meta[n] for n, v in F.items()}; A['fxn'] = cnt; json.dump(A, open(OUT + 'art.json', 'w'), separators=(',', ':')); print(cnt)
if __name__ == '__main__':
    if 'chars' in mode:
        with ProcessPoolExecutor(4) as ex: C = dict(ex.map(P.char, P.CH))
        A = json.load(open(OUT + 'art.json')); A['ch'].update(C); json.dump(A, open(OUT + 'art.json', 'w'), separators=(',', ':'))
    if 'rest' in mode: rest()
