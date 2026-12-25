#!/usr/bin/env python3
"""Ground colours for the Long Odds, graded from the green set.  python3 -I tools/tiles3.py"""
import os
import numpy as np
from PIL import Image
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../www/a/')
G = {'felt': (40, 1.02, .84), 'bone': (-8, .34, .92), 'vow': (-20, .4, 1.42), 'slate': (64, .36, .78), 'maze': (-44, .95, .92), 'night': (118, .62, .52)}
im = Image.open(A + 't_green.webp').convert('RGBA'); a = np.asarray(im); h0 = np.asarray(Image.fromarray(a[..., :3], 'RGB').convert('HSV')).astype(np.float32)
for n, p in G.items():
    h = h0.copy(); h[..., 0] = (h[..., 0] + p[0]) % 256; h[..., 1] *= p[1]; h[..., 2] *= p[2]
    c = np.asarray(Image.fromarray(np.clip(h, 0, 255).astype(np.uint8), 'HSV').convert('RGB')); Image.fromarray(np.dstack([c, a[..., 3]]), 'RGBA').save(f'{A}t_{n}.webp', lossless=True, quality=80, method=4)
