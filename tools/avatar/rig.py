"""Shared helpers for the avatar pieces: where the layers are, how they are stacked, and how pictures are bent to fit."""
import json, os, re
import numpy as np, cv2
from PIL import Image
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
AV = os.path.join(ROOT, 'av')
_s = open(os.path.join(ROOT, 'avatar.js'), encoding='utf-8').read()
MAN = json.JSONDecoder().raw_decode(_s[_s.index('const MAN=') + 10:])[0]
# One world for everything: 700 x 1500, feet at the bottom. 'h' is the head and shoulders of that same world, 3 times bigger.
VIEW = {'b': (700, 1500, 1, 0), 'h': (1050, 1170, 3, 180), 'k': (700, 1500, 1, 0), 'l': (700, 1500, 1, 0), 'r': (700, 1500, 1, 0)}
def load(g, v, n):
    """a layer as full-size arrays: colour (0-255), cover, skin, tint, alpha (0-1)"""
    W, H = VIEW[v][:2]; x, y, w, h = MAN[g][v][n]
    a = np.asarray(Image.open(f'{AV}/{g}{v}_{n}.webp').convert('RGB'), np.float32); m = np.asarray(Image.open(f'{AV}/{g}{v}_{n}_m.webp').convert('L'), np.float32) / 255
    out = [np.zeros((H, W, 3), np.float32)] + [np.zeros((H, W), np.float32) for _ in range(4)]
    out[0][y:y+h, x:x+w] = a
    for i in range(4): out[i+1][y:y+h, x:x+w] = m[i*h:(i+1)*h]
    return out
def save(man, g, v, n, rgb, cover, skin, tint, al, q=86):
    ys, xs = np.nonzero(cover > .004)
    if not len(ys): raise ValueError('empty layer ' + n)
    x, y, x2, y2 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1; c = lambda a: np.clip(a[y:y2, x:x2] * 255, 0, 255).astype(np.uint8)
    col = rgb[y:y2, x:x2].copy(); A = al[y:y2, x:x2]
    # colour is carried past the edge so shrinking or bending never picks up black
    inv = (A < .35).astype(np.uint8)
    if inv.any() and not inv.all():
        _, lab = cv2.distanceTransformWithLabels(inv, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); yy, xx = np.nonzero(inv == 0); lut = np.zeros((lab.max() + 1, 3), np.float32); lut[lab[yy, xx]] = col[yy, xx]; col = np.where(inv[..., None] == 1, lut[lab], col)
        col[cv2.erode(inv, np.ones((25, 25), np.uint8)) == 1] = 0
    Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).save(f'{AV}/{g}{v}_{n}.webp', quality=q, method=6)
    Image.fromarray(np.vstack([c(cover), c(skin), c(tint), c(al)])).save(f'{AV}/{g}{v}_{n}_m.webp', quality=70, method=6)
    man.setdefault(g, {}).setdefault(v, {})[n] = [int(x), int(y), int(x2 - x), int(y2 - y)]
def over(base, L):
    """paints a layer the way the app does (without colouring it)"""
    r, a = base; rgb, M, _, _, al = L; f = (M * al)[..., None]; return r * (1 - M[..., None]) + rgb * f, a * (1 - M) + M * al
def flat(L, bg=(90, 110, 130)): r, a = L; return (r + np.array(bg, np.float32) * (1 - a[..., None])).clip(0, 255).astype(np.uint8)
def blank(v): W, H = VIEW[v][:2]; return np.zeros((H, W, 3), np.float32), np.zeros((H, W), np.float32)
def png(p): im = np.asarray(Image.open(p).convert('RGBA'), np.float32); return im[..., :3].copy(), im[..., 3] / 255
def premul(rgb, a): return np.dstack([rgb * a[..., None], a * 255])
def unpre(p): a = p[..., 3] / 255; return np.where(a[..., None] > .003, p[..., :3] / np.maximum(a, .003)[..., None], 0), a.clip(0, 1)
