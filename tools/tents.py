#!/usr/bin/env python3
"""The Deepcaller's tentacles: cuts the twelve poses off their white sheet, stands each on its own foot and packs them.
python3 -I tools/tents.py sheet.jpg"""
import sys, os, json
from collections import deque
import numpy as np
from PIL import Image
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'www', 'a') + '/'
a = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)
# the paper out of the edges, so no white fringe is left
al = np.clip(((255 - a.min(axis=2)) / 255 - .06) / .34, 0, 1); al[al < .05] = 0
rgb = np.where(al[..., None] > 0, (a - 255 * (1 - al[..., None])) / np.maximum(al[..., None], .01), 0).clip(0, 255)
H, W = al.shape; lab = np.zeros((H, W), int); n = 0; boxes = []
for y in range(H):
    for x in range(W):
        if al[y, x] <= .3 or lab[y, x]: continue
        n += 1; q = deque([(y, x)]); lab[y, x] = n; b = [x, y, x, y]; c = 0
        while q:
            v, u = q.popleft(); c += 1; b = [min(b[0], u), min(b[1], v), max(b[2], u), max(b[3], v)]
            for r in (v - 1, v, v + 1):
                for s in (u - 1, u, u + 1):
                    if 0 <= r < H and 0 <= s < W and al[r, s] > .3 and not lab[r, s]: lab[r, s] = n; q.append((r, s))
        if c > 800: boxes.append(b)
boxes.sort(key=lambda b: (round(b[3] / 240), b[0])); full = Image.fromarray(np.dstack([rgb, al * 255]).astype('uint8'), 'RGBA'); ims = []
for b in boxes:
    i = full.crop((b[0] - 2, b[1] - 2, b[2] + 3, b[3] + 3)); foot = np.asarray(i)[-16:, :, 3].sum(axis=0); m = float((foot * np.arange(i.width)).sum() / foot.sum())
    w = int(max(m, i.width - m)) * 2 + 2; o = Image.new('RGBA', (w, i.height)); o.paste(i, (int(w / 2 - m), 0)); ims.append(o)
assert len(ims) == 12, len(ims)
x = y = h = 0; pos = []
for i in ims:
    if x + i.width + 2 > 1100: x = 0; y += h + 2; h = 0
    pos.append((x, y)); x += i.width + 2; h = max(h, i.height)
o = Image.new('RGBA', (1100, y + h))
for i, p in zip(ims, pos): o.paste(i, p)
o.save(OUT + 'props5.webp', quality=92, method=4); A = json.load(open(OUT + 'art.json')); A['props'].update({f'tent{k}': [*p, *i.size, 5] for k, (p, i) in enumerate(zip(pos, ims))}); json.dump(A, open(OUT + 'art.json', 'w'), separators=(',', ':'))
print(o.size, [i.size for i in ims]); b = Image.new('RGB', o.size, (70, 110, 90)); b.paste(o, (0, 0), o)
if len(sys.argv) > 2: b.save(sys.argv[2])
