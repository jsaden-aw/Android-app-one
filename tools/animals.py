#!/usr/bin/env python3
"""The hunting pack (pixel art animals) redrawn as smooth cartoons, one sheet for all five: python3 -I tools/animals.py <folder with PNG/Without_shadow> [preview.png]"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
A0 = sys.argv[1:]; sys.argv[1:] = ['', '', '']; import pack as P
from smooth import smooth
# game name: (pack name, {pose: file ending})
L = {'hare': ('Hare', {'i': 'Idle', 'w': 'Walk', 'r': 'Run', 'd': 'Death'}), 'grouse': ('Black_grouse', {'i': 'Idle', 'w': 'Walk', 'r': 'Flight', 'd': 'Death'}), 'fox': ('Fox', {'i': 'Idle', 'w': 'walk', 'r': 'Run', 'd': 'Death'}),
     'deer': ('Deer', {'i': 'Idle', 'w': 'Walk', 'r': 'Run', 'd': 'Death'}), 'boar': ('Boar', {'i': 'Idle', 'w': 'Walk', 'r': 'Run', 'd': 'Death', 'a': 'Attack'})}
K = 5
def one(j):
    f, x, r = j; c = Image.open(f).convert('RGBA').crop((x, r * 32, x + 32, r * 32 + 32)); b = c.getchannel('A').point(lambda v: 255 if v > 140 else 0).getbbox()
    if not b: return None
    s = smooth(c, K, line=4, merge=12); return s, b
if __name__ == '__main__':
    jobs = []; keys = []
    for n, (d, S) in L.items():
        for p, q in S.items():
            f = f'{A0[0]}/PNG/Without_shadow/{d}/{d}_{q}.png'; w = Image.open(f).width // 32
            for r, v in enumerate('fbl'):  # front, back, left. Right is left, mirrored
                for i in range(w): jobs.append((f, i * 32, r)); keys.append((n, v + p, i))
    with ProcessPoolExecutor(4) as X: out = list(X.map(one, jobs, chunksize=8))
    foot = {}
    for (n, s, i), o in zip(keys, out):
        if o and s[1] == 'i': foot[n, s[0]] = max(foot.get((n, s[0]), 0), o[1][3])
    good = [(k, o) for k, o in zip(keys, out) if o]; sheet, pos = P.pack([o[0] for _, o in good], 1400); M = {n: {'sets': {}, 'f': []} for n in L}
    for ((n, s, i), (im, b)), p in zip(good, pos):
        F = M[n]['f']; S = M[n]['sets'].setdefault(s, [len(F), 0]); S[1] += 1; pad = (im.width - (b[2] - b[0]) * K) / 2
        F.append([*p, *im.size, round((16 - b[0]) * K + pad), round((foot[n, s[0]] - b[1]) * K + (im.height - (b[3] - b[1]) * K) / 2)])
    for n in M: M[n]['h'] = max(M[n]['f'][a][3] for k, (a, c) in M[n]['sets'].items() if k == 'li')
    sheet.save(P.OUT + 'game.webp', quality=88, method=4); A = json.load(open(P.OUT + 'art.json')); A['game'] = M; json.dump(A, open(P.OUT + 'art.json', 'w'), separators=(',', ':'))
    print(sheet.size, os.path.getsize(P.OUT + 'game.webp'), {n: (M[n]['h'], M[n]['sets']) for n in M})
    if len(A0) > 1: b = Image.new('RGB', sheet.size, (110, 165, 90)); b.paste(sheet, (0, 0), sheet); b.thumbnail((1400, 1800)); b.save(A0[1])
