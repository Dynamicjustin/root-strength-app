#!/usr/bin/env python3
"""Soft cut-outs for the Guardian action poses: guardians/gc_KEY.webp, one per gp_KEY.webp.
The poses have a patch of dark forest painted behind them. The cut-out keeps the Guardian, leaves, crystals and glow, and fades the patch away."""
import cv2, glob, os, sys, numpy as np
from PIL import Image
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'guardians')
E = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(r) * 2 + 1,) * 2)
S = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def cut(k):
    im = np.array(Image.open(f'{G}/gp_{k}.webp').convert('RGBA')).astype(np.float32); h, w = im.shape[:2]; f = 480 / w; W, H = 480, round(h * f)
    im = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA); a = im[..., 3] / 255; c = im[..., :3] * a[..., None]
    m = np.array(Image.open(f'{G}/gm_{k}.webp').convert('RGBA'))[..., 3].astype(np.float32) / 255; m = cv2.resize(m, (W, H))
    v = cv2.GaussianBlur(c.max(2), (0, 0), .8); warm = c[..., 0] - c[..., 2]
    key = np.maximum(S(52, 112, v), S(.45, .8, m))                       # bright parts are the Guardian; the backdrop is dim
    solid = (key > .55).astype(np.uint8); n, l, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(solid, cv2.MORPH_CLOSE, E(3)))
    big = np.isin(l, [i for i in range(1, n) if st[i, 4] > .012 * W * H]).astype(np.uint8)
    body = cv2.morphologyEx(cv2.copyMakeBorder(big, 40, 40, 40, 40, cv2.BORDER_CONSTANT), cv2.MORPH_CLOSE, E(26))[40:-40, 40:-40]   # dark gaps inside him stay
    cs, _ = cv2.findContours(body, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); body = cv2.drawContours(np.ascontiguousarray(body), cs, -1, 1, -1)  # no see-through holes
    near = cv2.GaussianBlur(cv2.dilate(body, E(2)).astype(np.float32), (0, 0), 3.2)
    o = np.maximum(np.maximum(near, key * .96), 0) * np.clip(a * 1.25, 0, 1)
    yy = np.arange(H)[:, None] / H; o *= 1 - .75 * S(.955, 1., yy)                                                            # feet melt into the ground
    xx = np.arange(W)[None] / W; o *= S(0, .05, xx) * S(0, .05, 1 - xx) * S(0, .045, yy)                                         # where the painting itself is cropped, no hard edge
    z = np.zeros((H, W, 4), np.uint8); z[..., 3] = (np.clip(o, 0, 1) * 255).astype(np.uint8)
    Image.fromarray(z).save(f'{G}/gc_{k}.webp', quality=60, method=6, alpha_quality=70)
if __name__ == '__main__':
    for k in sys.argv[1:] or sorted(os.path.basename(p)[3:-5] for p in glob.glob(G + '/gp_*.webp')): cut(k)
