#!/usr/bin/env python3
"""Turns the raw art packs into the game's sprite sheets.  python3 -I tools/pack.py <packs folder> <folder with war/, orc/ and cave/: one PNG per pose in 840x720 cells> <folder with the unzipped towers>"""
import sys, glob, json, os
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
B, WAR, TOW = [p.rstrip('/') + '/' for p in sys.argv[1:4]]; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../www/a/')
CH = {  # folder, standing height in the sheet
 'viking': (WAR + 'war', 214), 'orc': (WAR + 'orc', 222), 'cave': (WAR + 'cave', 216), 'chief': (B + 'goblin/Chief Goblin', 225), 'nix': (B + 'goblin/Female Goblin', 215), 'gob': (B + 'goblin/Male Goblin', 210),
 'captain': (B + 'pirate/Pirate Leader', 250), 'zombie': (B + 'pirate/Pirate Zombie', 225), 'squid': (B + 'pirate/Squidman', 235) }
E = slice(None, None, 2); SETS = [(v + k, f'{n} - {q}', c) for v, n in (('f', 'Front'), ('b', 'Back'), ('l', 'Left')) for k, q, c in (('i', 'Idle', E), ('w', 'Walking', E), ('a', 'Attacking', slice(None) if v == 'l' else E), ('h', 'Hurt', E if v == 'l' else slice(0, 8, 2)))] + [('fk', 'Front - Idle Blinking', slice(0, 3, 2)), ('lk', 'Left - Idle Blinking', slice(0, 3, 2)), ('d', 'Dying', slice(0, 1))]
def pack(ims, W):
    x = y = h = 0; pos = []
    for im in ims:
        if x + im.width + 2 > W: x = 0; y += h + 2; h = 0
        pos.append((x, y)); x += im.width + 2; h = max(h, im.height)
    o = Image.new('RGBA', (W, y + h));
    for im, p in zip(ims, pos): o.paste(im, p)
    return o, pos
def small(im, k):  # resize with premultiplied alpha so outlines keep clean edges
    a = np.asarray(im.convert('RGBA')).astype(np.float32); a[..., :3] *= a[..., 3:] / 255; w, h = max(1, round(im.width * k)), max(1, round(im.height * k))
    c = [np.asarray(Image.fromarray(a[..., i]).resize((w, h), Image.LANCZOS)) for i in range(4)]; al = np.clip(c[3], 0, 255); m = np.maximum(al, 1) / 255
    return Image.fromarray(np.dstack([np.clip(c[i] / m, 0, 255) for i in range(3)] + [al]).round().astype(np.uint8), 'RGBA')
def char(n):
    d, H = CH[n]; one = n in ('viking', 'orc', 'cave'); ims = []; idx = {}; meta = []
    def frames(s, cut):
        if not one: return [Image.open(f).convert('RGBA') for f in sorted(glob.glob(f'{d}/PNG/PNG Sequences/{s}/*.png'))[cut]]
        if 'Walking' in s and not os.path.exists(f'{d}/{s}.png'): s = s.replace('Walking', 'Running'); cut = slice(None)
        flip = not os.path.exists(f'{d}/{s}.png'); a = Image.open(f'{d}/{s.replace("Left", "Right") if flip else s}.png').convert('RGBA')
        fr = [a.crop((x, y, x + 840, y + 720)) for y in range(0, a.height, 720) for x in range(0, a.width, 840)][cut]; return [f.transpose(Image.FLIP_LEFT_RIGHT) for f in fr] if flip else fr
    # every view stands on its own feet, so turning round doesn't make anyone hop
    at = {}
    for v, q in (('f', 'Front'), ('b', 'Back'), ('l', 'Left')): b = frames(f'{q} - Idle' if not one or q != 'Left' else 'Left - Walking', slice(0, 1))[0].getbbox(); at[v] = ((b[0] + b[2]) / 2, b[3], b[3] - b[1])
    stand = frames('Front - Idle', slice(0, 1))[0]; k = H / at['f'][2]; print(n, at)
    for key, s, step in SETS:
        fr = frames(s, step); cx, foot, _ = at['f' if key == 'd' else key[0]]
        if not fr: continue
        idx[key] = [len(ims), len(fr)]
        for im in fr:
            q = im.getbbox() or (0, 0, 1, 1); ims.append(small(im.crop(q), k)); meta.append([round((cx - q[0]) * k, 1), round((foot - q[1]) * k, 1)])
    o, pos = pack(ims, 2040); o.save(f'{OUT}{n}.webp', quality=88, method=4)
    q = stand.getbbox(); p = stand.crop(q); p = small(p, min(1.4, 520 / p.height)); p.save(f'{OUT}p_{n}.webp', quality=90)
    return n, {'h': H, 'sets': idx, 'f': [[x, y, i.width, i.height, *m] for (x, y), i, m in zip(pos, ims, meta)], 'size': o.size}
def hsv(a): return np.asarray(Image.fromarray(a, 'RGB').convert('HSV')).astype(np.float32)
def rgb(h): return np.asarray(Image.fromarray(np.clip(h, 0, 255).astype(np.uint8), 'HSV').convert('RGB')).astype(np.float32)
def tiles():
    T = {}
    for f in glob.glob(B + 'summer/PNG/*Ground*.png'): T[int(f[-6:-4])] = np.asarray(Image.open(f).convert('RGB').resize((128, 128), Image.LANCZOS))
    green = lambda a, x, y: int(a[y, x, 1]) > int(a[y, x, 0]); keys = {}
    for i in sorted(T):
        if i in (19, 20, 21, 22, 24, 25, 26, 27, 48, 49, 50, 51, 53, 54, 55, 56, 43, 52): continue
        a = T[i]; n, e, s, w = green(a, 64, 2), green(a, 125, 64), green(a, 64, 125), green(a, 2, 64); c = [green(a, 125, 2) and not n and not e, green(a, 125, 125) and not s and not e, green(a, 2, 125) and not s and not w, green(a, 2, 2) and not n and not w]
        keys.setdefault(sum(1 << j for j, v in enumerate([n, e, s, w, *c]) if v), i)
    want = {sum(1 << j for j, v in enumerate(b) if v) for b in [[(m >> j) & 1 for j in range(8)] for m in range(256)] if all(not (b[4 + j] and (b[[1, 1, 3, 3][j]] or b[[0, 2, 2, 0][j]])) for j in range(4))}
    miss = sorted(want - set(keys)); print('tiles', len(keys), 'missing', miss)
    ks = sorted(keys); order = [keys[k] for k in ks]
    G = {'green': (0, 1, 1), 'forest': (32, .85, .74), 'sea': (76, .92, 1.12), 'moor': (112, .42, .58), 'marsh': (-14, .72, .62), 'deep': (95, .8, .5),
         'autumn': (-39, .9, 1.12), 'dune': (-27, .62, 1.32), 'jungle': (24, 1.2, .66), 'snow': (76, .13, 1.55), 'crystal': (122, .55, .74), 'ash': (150, .16, .42), 'ice': (74, .42, 1.42), 'lava': (-52, 1.5, 1.5), 'murk': (44, .75, .5)}; S = {'sand': (0, 1, 1), 'dirt': (-4, .95, .72), 'stone': (118, .22, .74), 'dusk': (-22, .5, .7), 'clay': (-7, 1.12, .92), 'frost': (124, .16, .98), 'cinder': (-10, .4, .4), 'loam': (4, .8, .6), 'gem': (176, .34, .92)}
    def grade(a, p): h = hsv(a.astype(np.uint8)).copy(); h[..., 0] = (h[..., 0] + p[0]) % 256; h[..., 1] *= p[1]; h[..., 2] *= p[2]; return rgb(h)
    def soft(a):  # 1 on grass, its rim and the ink line; 0 on open sand
        a = a.astype(np.float32); d = np.abs(a - np.array([231, 184, 115])).max(-1); sandy = (a[..., 0] - a[..., 1] > 22) & (a[..., 0] > 190); return np.where(sandy, 0, np.clip((d - 18) / 50, 0, 1))
    cols = 8
    for g, p in G.items():
        o = Image.new('RGBA', (cols * 128, 7 * 128))
        for j, i in enumerate(order + [43, 52]):
            a = T[i]; al = np.ones((128, 128)) if i in (43, 52) else soft(a); o.paste(Image.fromarray(np.dstack([grade(a, p), al * 255]).round().astype(np.uint8), 'RGBA'), (j % cols * 128, j // cols * 128))
        o.save(f'{OUT}t_{g}.webp', lossless=True, quality=80, method=4)
    o = Image.new('RGB', (len(S) * 256, 128))
    for j, p in enumerate(S.values()):
        for m, i in enumerate((14, 23)): o.paste(Image.fromarray(grade(T[i], p).round().astype(np.uint8)), (j * 256 + m * 128, 0))
    o.save(OUT + 't_base.webp', lossless=True); return {'key': {str(k): j for j, k in enumerate(ks)}, 'full': [len(ks), len(ks) + 1], 'base': list(S)}
def sheet(name, items, W=2040):
    ims = []; m = {}
    for key, f, k in items: im = Image.open(f).convert('RGBA'); q = im.getbbox(); ims.append(small(im.crop(q), k)); m[key] = [0, 0, *ims[-1].size]
    o, pos = pack(ims, W); o.save(f'{OUT}{name}.webp', quality=90, method=4)
    for (key, *_), p in zip(items, pos): m[key][:2] = p
    return m
if __name__ == '__main__':
    if 'tiles' in sys.argv: A = json.load(open(OUT + 'art.json')); A['tiles'] = tiles(); json.dump(A, open(OUT + 'art.json', 'w'), separators=(',', ':')); sys.exit()
    os.makedirs(OUT, exist_ok=True)
    with ProcessPoolExecutor(4) as ex: C = dict(ex.map(char, CH))
    if 'chars' in sys.argv: A = json.load(open(OUT + 'art.json')); A['ch'] = C; json.dump(A, open(OUT + 'art.json', 'w'), separators=(',', ':')); print({k: v['size'] for k, v in C.items()}); sys.exit()
    P = [(os.path.basename(f).split('_')[-1][:-4].replace('Prop - ', '').replace('prop - ', '').lower().replace(' ', '_'), f, .8) for f in sorted(glob.glob(B + 'summer/PNG/*rop - *.png'))]
    P += [(k + str(l), f'{TOW}Watchtower and Magic Tower_{n} - Level {l}.png', .8) for k, n in (('curse', 'Debuff Magic Tower'), ('heal', 'Heal Magic Tower'), ('brick', 'Brick Watchtower'), ('wood', 'Wooden Watchtower')) for l in (2, 3, 4)]
    F = [(f'{a.lower()}_{b.lower()}{i}', f, .42) for a in ('Fire', 'Water') for b in ('Arrow', 'Ball', 'Spell') for i, f in enumerate(sorted(glob.glob(f'{B}water-and-fire/{a} {b}/PNG/*.png'))[:8])] + [(f'i_{a.lower()}_{b.lower()}', f'{B}water-and-fire/Icons/PNG/Icons_{a} {b}.png', .2) for a in ('Fire', 'Water') for b in ('Arrow', 'Ball', 'Spell')]
    json.dump({'ch': C, 'tiles': tiles(), 'props': sheet('props', P), 'fx': sheet('fx', F)}, open(OUT + 'art.json', 'w'), separators=(',', ':')); print({k: (v['size'], v['sets']) for k, v in C.items()})
