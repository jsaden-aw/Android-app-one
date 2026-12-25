#!/usr/bin/env python3
"""Adds the one-view characters (drawn from a single angle, looking right) to the sheets.
python3 -I tools/pack6.py <folder with one x_<id> folder for each pack> <Forest Ranger folder>"""
import sys, os, glob, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); D, FR = [p.rstrip('/') + '/' for p in sys.argv[1:3]]; sys.argv = ['pack.py', '/x/', '/x/', '/x/']
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
import pack as P
Q = '/PNG/PNG Sequences/'; C = {}
def add(n, d, h, att='Slashing', walk='Walking', idle='Idle', hurt='Hurt', die='Dying', lift=0): C[n] = (d, h, idle, walk, att, hurt, die, lift)
for i, h in ((1, 214), (2, 214), (3, 224)): add(f'ranger{i}' if i > 1 else 'ranger', f'{FR}Forest_Ranger_{i}{Q}', h, 'Slashing' if i == 3 else 'Shooting')
for n, d, h in (('zv', '938321338/Zombie_Villager', 212), ('mino', '938322584/Minotaur', 226), ('golem', '938324873/Golem', 232), ('sk', '938326882/Skeleton_Warrior', 212), ('cru', '938328202/Skeleton_Crusader', 216), ('ora', '938333650/Dark_Oracle', 224), ('necro', '938335205/Necromancer_of_the_Shadow', 224)):
    for i in (1, 2, 3): add(f'{n}{i}', f'{D}x_{d}_{i}{Q}', h, 'Throwing' if n in ('ora', 'necro') else 'Slashing')
for i in (1, 2, 3): add(f'calf{i}', f'{D}x_938337481/PNG/Minotaur_0{i}/PNG Sequences/', 196, 'Attacking')
for i, (n, h, up) in enumerate((('fly', 190, 34), ('hornet', 178, 40), ('bat', 170, 46), ('shriek', 196, 34), ('eye', 186, 40), ('jaw', 196, 0), ('horn', 204, 0), ('raptor', 200, 0), ('worm', 190, 0), ('ogre1', 208, 0)), 1): add(n, f'{D}x_938338269/Monster_{i}/PNG/PNG Sequences/', h, 'Attack', 'Fly' if up else 'Walking', 'Idle', None, 'Dying', up)
def find(d, s): return sorted(glob.glob(d + s + '/*.png'))
def pickn(L, n): return [L[i * len(L) // n] for i in range(min(n, len(L)))]
def one(n):
    d, H, idle, walk, att, hurt, die, lift = C[n]
    if not os.path.isdir(d): d = d.replace('PNG Sequences/', '')
    blink = next((b for b in ('Idle Blinking', 'Idle Blink') if find(d, b)), None)
    I = Image.open(find(d, idle)[0]).convert('RGBA'); b = I.getbbox(); k = H / (b[3] - b[1]); cx = (b[0] + b[2]) / 2; foot = b[3] + lift / k
    sets = [('li', find(d, idle), 9), ('lw', find(d, walk), 12), ('la', find(d, att), 12), ('lh', find(d, hurt) if hurt else find(d, die), 6 if hurt else 4), ('d', find(d, die)[-1:], 1)]
    if not hurt: sets[3] = ('lh', find(d, die)[:5], 5)
    if blink:
        # the blink cycle has the same poses as the idle one, so the frames with closed eyes can be dropped in
        L = find(d, blink); sets.append(('lk', L[:3:2], 2))
    ims, idx, meta = [], {}, []
    for key, fs, m in sets:
        assert fs, (n, key); fs = pickn(fs, m); idx[key] = [len(ims), len(fs)]
        for f in fs:
            im = Image.open(f).convert('RGBA'); q = im.getbbox() or (0, 0, 1, 1); s = P.small(im.crop(q).transpose(Image.FLIP_LEFT_RIGHT), k); ims.append(s); meta.append([round((q[2] - cx) * k, 1), round((foot - q[1]) * k, 1)])
    if 'lk' not in idx: idx['lk'] = idx['li']
    o, pos = P.pack(ims, 2040); o.save(f'{P.OUT}{n}.webp', quality=84, method=4)
    p = I.crop(b); p = P.small(p, min(1.4, 420 / p.height)); p.save(f'{P.OUT}p_{n}.webp', quality=88)
    return n, {'h': H + lift, 'one': 1, 'sets': idx, 'f': [[x, y, i.width, i.height, *m] for (x, y), i, m in zip(pos, ims, meta)], 'size': o.size}
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as ex: R = dict(ex.map(one, C))
    A = json.load(open(P.OUT + 'art.json')); A['ch'].update(R); json.dump(A, open(P.OUT + 'art.json', 'w'), separators=(',', ':')); print({k: v['size'] for k, v in R.items()})
