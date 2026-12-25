"""Turns pixel art into smooth cartoon shapes: every flat colour becomes its own curved region, then the whole thing gets a bold outline."""
import numpy as np
from PIL import Image, ImageFilter
def scale2x(p):
    q = np.pad(p, 1, mode='edge'); C = q[1:-1, 1:-1]; U, D, L, R = q[:-2, 1:-1], q[2:, 1:-1], q[1:-1, :-2], q[1:-1, 2:]; ok = (U != D) & (L != R); o = np.repeat(np.repeat(C, 2, 0), 2, 1)
    o[::2, ::2] = np.where(ok & (L == U), L, C); o[::2, 1::2] = np.where(ok & (U == R), R, C); o[1::2, ::2] = np.where(ok & (L == D), L, C); o[1::2, 1::2] = np.where(ok & (D == R), R, C); return o
def smooth(im, k=4, soft=1.0, merge=16, line=3, ink=(38, 24, 30)):
    """k = finished pixels for each pixel of the original"""
    im = im.convert('RGBA'); b = Image.new('RGBA', (im.width + 4, im.height + 4)); b.paste(im, (2, 2)); a = np.asarray(b).astype(int); al = a[..., 3] > 140
    U, inv, n = np.unique(a[al][:, :3], axis=0, return_inverse=True, return_counts=True); inv = inv.reshape(-1); to = np.arange(len(U)); order = np.argsort(-n)
    for i, c in enumerate(order):  # near-identical shades melt together
        for d in order[:i]:
            if to[d] == d and np.abs(U[c] - U[d]).max() < merge: to[c] = d; break
    p = np.zeros(al.shape, int); p[al] = to[inv] + 1; p = scale2x(scale2x(p)); f = 4; ks = [v for v in np.unique(p)]
    H, W = p.shape; F = 2 * k / 4; size = (int(W * F), int(H * F)); best = np.full(size[::-1], -1.0); win = np.zeros(size[::-1], int)
    for v in ks:
        m = np.asarray(Image.fromarray(((p == v) * 255).astype(np.uint8)).resize(size, Image.BICUBIC).filter(ImageFilter.GaussianBlur(soft * 2 * k / 4))).astype(float)
        t = m > best; best[t] = m[t]; win[t] = v
    pal = np.vstack([[ink], U]); rgb = pal[win]; A = (win > 0) * 255
    out = np.asarray(Image.fromarray(A.astype(np.uint8)).filter(ImageFilter.GaussianBlur(line)).point(lambda v: 255 if v > 26 else 0)) if line else A
    rgb = np.where((win > 0)[..., None], rgb, ink); o = Image.fromarray(np.dstack([rgb, np.maximum(A, out)]).astype(np.uint8), 'RGBA')
    pm = np.asarray(o).astype(float); pm[..., :3] *= pm[..., 3:] / 255; pm = Image.fromarray(pm.round().astype(np.uint8), 'RGBA').resize((o.width // 2, o.height // 2), Image.BOX); q = np.asarray(pm).astype(float); q[..., :3] = np.where(q[..., 3:] > 0, q[..., :3] * 255 / np.maximum(q[..., 3:], 1), 0)
    r = Image.fromarray(q.clip(0, 255).round().astype(np.uint8), 'RGBA'); return r.crop(r.getbbox())
