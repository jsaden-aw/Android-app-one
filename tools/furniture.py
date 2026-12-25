#!/usr/bin/env python3
"""Beds and counters for the houses, which no art pack has: drawn as solid shapes on the game's own grid with the same bold ink line. python3 -I tools/furniture.py <preview.png>"""
import sys, os, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image, ImageDraw
PRE = sys.argv[1]; sys.argv[1:] = ["", "", ""]; import pack as P
Z, INK = 4, (38, 24, 30, 255); N = 640
class Pic:
    """x runs down to the right, y down to the left, z up. One square is 1 by 1."""
    def __init__(s): s.im = Image.new('RGBA', (N * Z, N * Z)); s.d = ImageDraw.Draw(s.im)
    def p(s, x, y, z=0): return ((N / 2 + (x - y) * 64) * Z, (N * .7 + (x + y) * 32 - z * 64) * Z)
    def poly(s, L, c, w=2.6):
        s.d.polygon(L, fill=c)
        if w: s.d.line([*L, L[0], L[1]], fill=INK, width=int(w * Z), joint='curve')
    def line(s, a, b, c=INK, w=1.4): s.d.line([s.p(*a), s.p(*b)], fill=c, width=int(w * Z))
    def box(s, x0, y0, z0, x1, y1, z1, top, left, right):
        s.poly([s.p(x0, y1, z1), s.p(x1, y1, z1), s.p(x1, y1, z0), s.p(x0, y1, z0)], left); s.poly([s.p(x1, y1, z1), s.p(x1, y0, z1), s.p(x1, y0, z0), s.p(x1, y1, z0)], right); s.poly([s.p(x0, y0, z1), s.p(x1, y0, z1), s.p(x1, y1, z1), s.p(x0, y1, z1)], top)
    def pillow(s, x, y, z, c, dk):
        a, b = s.p(x, y, z); s.d.ellipse([a - 30 * Z, b - 13 * Z, a + 30 * Z, b + 17 * Z], fill=INK); s.d.ellipse([a - 27 * Z, b - 10 * Z, a + 27 * Z, b + 14 * Z], fill=dk); s.d.ellipse([a - 26 * Z, b - 10 * Z, a + 24 * Z, b + 9 * Z], fill=c)
    def mug(s, x, y, z, c='#d8a24a', foam='#fff4d8'):
        a, b = s.p(x, y, z); e = lambda q, col: s.d.ellipse([(v * Z) + (a if i % 2 == 0 else b) for i, v in enumerate(q)], fill=col); e((4, -15, 15, -3), INK); e((6.5, -12.5, 12.5, -5.5), '#5a3a30'); s.d.rectangle([a - 9 * Z, b - 17 * Z, a + 8 * Z, b], fill=INK); e((-9, -5, 8, 4), INK); s.d.rectangle([a - 6.6 * Z, b - 16 * Z, a + 5.6 * Z, b], fill=c); e((-6.6, -4, 5.6, 1.8), c); e((-10, -23, 9, -11), INK); e((-7.6, -20.6, 6.6, -13.4), foam)
    def coins(s, x, y, z, n=3):
        a, b = s.p(x, y, z)
        for i in range(n): s.d.ellipse([a - 9 * Z, b - (6 + i * 4) * Z, a + 9 * Z, b + (3 - i * 4) * Z], fill=INK); s.d.ellipse([a - 6.8 * Z, b - (4.4 + i * 4) * Z, a + 6.8 * Z, b + (1.2 - i * 4) * Z], fill='#ffcf4a')
    def bottle(s, x, y, z, c):
        a, b = s.p(x, y, z); s.d.rectangle([a - 4.6 * Z, b - 32 * Z, a + 4.6 * Z, b - 12 * Z], fill=INK); s.d.ellipse([a - 10 * Z, b - 21 * Z, a + 10 * Z, b + 3 * Z], fill=INK); s.d.rectangle([a - 2.2 * Z, b - 27 * Z, a + 2.2 * Z, b - 12 * Z], fill=c); s.d.ellipse([a - 7.6 * Z, b - 18.6 * Z, a + 7.6 * Z, b + .6 * Z], fill=c); s.d.rectangle([a - 2.4 * Z, b - 30 * Z, a + 2.4 * Z, b - 26 * Z], fill='#c89a62'); s.d.ellipse([a - 5 * Z, b - 14 * Z, a - 1 * Z, b - 8 * Z], fill='#ffffff')
    def out(s):
        im = s.im.resize((N, N), Image.LANCZOS); x0, y0, x1, y1 = im.getbbox(); m = max(N // 2 - x0, x1 - N // 2); return im.crop((N // 2 - m, y0, N // 2 + m, y1))
def bed(cover, shade, trim):
    s = Pic(); y0 = -1.42; W = ('#b9824e', '#7b4d34', '#94613f'); s.box(-.44, y0, 0, .44, y0 + .12, 1.0, *W); s.box(-.44, y0 + .12, .12, .44, .36, .36, *W); s.box(-.4, y0 + .13, .36, .4, .33, .54, '#fff6e2', '#cdbfae', '#e4d8c4'); s.pillow(0, y0 + .42, .58, '#ffffff', '#d2cadb')
    s.box(-.43, y0 + .72, .3, .43, .35, .6, cover, shade, shade); s.poly([s.p(-.43, y0 + .72, .6), s.p(.43, y0 + .72, .6), s.p(.43, y0 + .92, .6), s.p(-.43, y0 + .92, .6)], '#fff6e2'); s.poly([s.p(.43, y0 + .72, .6), s.p(.43, y0 + .92, .6), s.p(.43, y0 + .92, .3), s.p(.43, y0 + .72, .3)], '#e4d8c4')
    for q in (.3, .62): s.line((-.42, y0 + .92 + q, .6), (.42, y0 + .92 + q, .6), trim, 3.4); s.line((.43, y0 + .92 + q, .6), (.43, y0 + .92 + q, .31), trim, 3.4)
    s.box(-.44, .36, 0, .44, .44, .62, *W); return s.out()
def counter(kind):
    s = Pic(); s.box(-1.36, -.24, 0, 1.36, .2, .74, '#a8713f', '#7b4d34', '#94613f')
    for i in range(1, 9): x = -1.36 + i * .302; s.line((x, .2, .72), (x, .2, .02), (74, 42, 34, 255), 1.6)
    s.box(-1.44, -.32, .74, 1.44, .3, .86, '#d9a066', '#8a5836', '#a8713f')
    if kind == 'bar': s.mug(-1.1, 0, .86); s.mug(-.8, .06, .86); s.bottle(.55, -.06, .86, '#5ab86a'); s.bottle(.85, .02, .86, '#d8553a'); s.mug(1.15, .08, .86)
    else: s.bottle(-1.12, -.02, .86, '#e8483a'); s.bottle(-.84, .04, .86, '#e8483a'); s.coins(.1, .08, .86, 4); s.coins(.38, .02, .86, 2); s.bottle(1.05, .02, .86, '#5a9ae0')
    return s.out()
def mirror():
    s = Pic(); W = ('#d9a066', '#8a5836', '#a8713f'); s.box(-.34, -.5, 0, .2, -.38, .12, *W); s.box(-.34, .38, 0, .2, .5, .12, *W); s.box(-.16, -.46, .1, -.02, .46, 1.92, '#ffcf5a', '#9a5a2a', '#c9853f')
    q = lambda y, z: s.p(-.02, y, z); s.poly([q(-.34, .26), q(-.34, 1.76), q(.34, 1.76), q(.34, .26)], '#9fd0ea', 2.2); s.poly([q(.3, .3), q(.3, .82), q(-.3, 1.3), q(-.3, .3)], '#83b8dc', 0); s.poly([q(.24, 1.1), q(.24, 1.34), q(-.08, 1.68), q(-.24, 1.68)], '#e8f8ff', 0)
    a, b = s.p(-.09, 0, 2.0); s.d.ellipse([a - 11 * Z, b - 9 * Z, a + 11 * Z, b + 9 * Z], fill=INK); s.d.ellipse([a - 8 * Z, b - 6.4 * Z, a + 8 * Z, b + 6.4 * Z], fill='#e8483a'); s.d.ellipse([a - 5 * Z, b - 4.6 * Z, a, b - 1 * Z], fill='#ffb0a0'); return s.out()
L = {'j_mirror': mirror(), 'j_bed': bed('#c8453a', '#8f2f38', '#ffcf5a'), 'j_bed2': bed('#3f78b8', '#2c5288', '#d8ecff'), 'j_bed3': bed('#4a9a5a', '#2f6b46', '#ffe9b0'), 'j_bar': counter('bar'), 'j_counter': counter('shop')}
o, pos = P.pack(list(L.values()), 700); o.save(P.OUT + 'props4.webp', quality=92, method=4); A = json.load(open(P.OUT + 'art.json')); A['props'].update({k: [*p, *i.size, 4, 10 if 'bed' in k or 'mir' in k else 38] for (k, i), p in zip(L.items(), pos)}); json.dump(A, open(P.OUT + 'art.json', 'w'), separators=(',', ':'))
b = Image.new('RGB', o.size, (150, 120, 90)); b.paste(o, (0, 0), o); b.save(PRE); print(o.size, {k: i.size for k, i in L.items()})
