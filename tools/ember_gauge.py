#!/usr/bin/env python3
"""Paints the sauna gauge's coals from a computed height map. Makes sauna/coal.webp (unlit coals with a cut-out), sauna/heat.webp (R heat, G light thrown on the coals, B flicker phase)
and sauna/lit.webp (a still of the glowing coals, for phones without WebGL)."""
import cv2, os, subprocess, numpy as np
from PIL import Image
T = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(T, '..', 'sauna'); os.makedirs(O, exist_ok=True)
subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-fopenmp', T + '/ember_gauge.c', '-o', '/tmp/eg', '-lm'], check=True); subprocess.run(['/tmp/eg', '/tmp/eg.raw'], check=True)
W, H, S = 2560, 1600, 8.; a = np.fromfile('/tmp/eg.raw', np.float32).reshape(H, W, 5); h, idn, ht, gr, cov = [a[..., i].copy() for i in range(5)]
B = lambda m, s: cv2.GaussianBlur(m, (0, 0), s * S) if s * S < 12 else cv2.resize(cv2.GaussianBlur(cv2.resize(m, (W // 8, H // 8), interpolation=cv2.INTER_AREA), (0, 0), s * S / 8), (W, H), interpolation=cv2.INTER_CUBIC)
ss = lambda p, q, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - p) / (q - p), 0, 1)); rng = np.random.default_rng(5)
def noise(cell, oc=5, sd=0):
    r = np.random.default_rng(sd); o = np.zeros((H, W), np.float32); am = 1; t = 0
    for i in range(oc):
        c = cell / 2 ** i * S; g = r.random((int(H / c) + 4, int(W / c) + 4), np.float32); M = np.float32([[1 / c, 0, 1], [0, 1 / c, 1]]); o += am * cv2.warpAffine(g, M, (W, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP); t += am; am *= .55
    return o / t
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); xx = (xx + .5) / S; yy = (yy + .5) / S; dx, dy = xx - 160, yy - 172; rr = np.hypot(dx, dy); sd = np.where(dy <= 0, rr - 128, np.hypot(np.abs(dx) - 128, dy)); D = np.abs(sd)   # distance from the middle of the band, round at both ends
hs = cv2.GaussianBlur(h, (0, 0), 1.1); gx = cv2.Sobel(hs, cv2.CV_32F, 1, 0, ksize=3) / 8 * S; gy = cv2.Sobel(hs, cv2.CV_32F, 0, 1, ksize=3) / 8 * S; k = .8; nz = 1 / np.sqrt(1 + k * k * (gx * gx + gy * gy)); nx, ny = -gx * k * nz, -gy * k * nz
cv = lambda s: (B(h, s) - h); c1, c2 = cv(.6), cv(2.4); ao = np.exp(-.55 * np.clip(c2, 0, 9)) * np.exp(-.8 * np.clip(c1, 0, 3))
edge = ss(.1, 1.1, -c1)                                                     # sharp ridges
n1, n2, n3, n4 = noise(5, 5, 1), noise(1.6, 5, 2), noise(22, 3, 3), noise(3, 5, 4)
# checking: the fine net of cracks burnt wood gets
def crack(cell, sd, w):
    r = np.random.default_rng(sd); q = 2; w2, h2 = W // q, H // q; pts = np.ones((h2, w2), np.uint8); n = int(W * H / (cell * S) ** 2); px, py = r.integers(0, w2, n), r.integers(0, h2, n); pts[py, px] = 0
    _, lab = cv2.distanceTransformWithLabels(pts, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); m = (cv2.morphologyEx(lab.astype(np.float32), cv2.MORPH_GRADIENT, np.ones((2, 2), np.uint8)) > 0).astype(np.uint8)
    d = cv2.distanceTransform(1 - m, cv2.DIST_L2, 5) * q / S; d = cv2.resize(d, (W, H), interpolation=cv2.INTER_CUBIC); ox, oy = (noise(2.2, 4, sd + 50) - .5) * 5 * S, (noise(2.2, 4, sd + 60) - .5) * 5 * S
    d = cv2.remap(d, (xx * S - .5 + ox).astype(np.float32), (yy * S - .5 + oy).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT); return np.exp(-(d / w) ** 2)
ck = np.maximum(crack(3.6, 11, .16) * ss(.4, .62, n4), .7 * crack(1.7, 12, .1) * ss(.5, .7, n1))
piece = ht; floor = (idn == 0) & (cov > 0)
glowface = ss(.44, .74, n1 * .62 + piece * .30 + n3 * .2 - .02)             # parts of a face that burn through
heat = .10 + .30 * piece * n3 * 1.6 + .27 * glowface + .34 * (n2 - .5) * (.4 + glowface) + .30 * ss(.6, 6.5, c2) + .26 * ss(.15, 1.6, c1) + .34 * ck + .07 * edge * piece - .20 * (1 - nz)
crust = ss(.5, .72, noise(3.2, 6, 21) * .8 + (1 - piece) * .28); heat = heat * (1 - .62 * crust * (1 - ck * .8)) - .14 * ss(-3, 6, h) * (1 - glowface)
heat[floor] = (.60 + .5 * (n2 - .5) + .25 * (n1 - .5) - .30 * ss(12, 18, D))[floor]; heat = np.clip(heat, 0, 1.05) * cov
ash = ss(.47, .74, noise(2.4, 6, 31) * .7 + .20 * ss(-.1, .7, -ny) + .14 * edge) * ss(.35, .9, nz) * cov; heat *= 1 - .42 * ash
alb = (.045 + .05 * gr + .03 * n2)[..., None] * np.float32([1, .96, .94]) * (1 - ash[..., None]) + ash[..., None] * (.30 + .28 * n2)[..., None] * np.float32([1, .95, .9])
key = np.clip(nx * -.45 + ny * -.68 + nz * .58, 0, 1); hx, hy, hz = -.27, -.41, .87; sp = np.clip(nx * hx + ny * hy + nz * hz, 0, 1) ** 26 * (1 - ash) * (.4 + gr)
cold = alb * (.10 + .95 * key)[..., None] * ao[..., None] * 1.15 + (sp * .13 * ao)[..., None] * np.float32([.92, .96, 1])
em = np.clip(heat, 0, 1) ** 2.4; bounce = (.5 * B(em, 1.2) + .75 * B(em, 3.5) + .5 * B(em, 8)) * (.35 + .65 * ao) ; bounce *= alb.mean(2) * 4.6 + .10
# two dark iron rails hold the coals
rail = np.zeros((H, W), np.float32); rn = np.zeros((H, W), np.float32); ro = np.zeros((H, W), np.float32)
cap = dy > 0; ex, ey = np.where(cap, np.abs(dx) - 128, 0), np.where(cap, dy, 0); eh = np.maximum(np.hypot(ex, ey), 1e-3); ux = np.where(cap, np.sign(dx) * ex / eh, dx / rr * np.sign(rr - 128)); uy = np.where(cap, ey / eh, dy / rr * np.sign(rr - 128))
if True:
    d = (D - 19.2) / 1.7; m = ss(1.0, .86, np.abs(d)); ang = np.clip(d, -1, 1); z = np.sqrt(np.clip(1 - ang * ang, 0, 1)); RX, RY = ang * ux, ang * uy
    l = np.clip(-.45 * RX - .68 * RY + .58 * z, 0, 1); s2 = np.clip(-.27 * RX - .41 * RY + .87 * z, 0, 1) ** 30; c = (.03 + .08 * l + .03 * (n2 - .5))[..., None] * np.float32([1, .97, .95]) + (s2 * .34)[..., None] * np.float32([.9, .95, 1])
    face = np.clip(-ang, 0, 1) ** 1.2; cold = cold * (1 - m[..., None]) + c * m[..., None]; heat = heat * (1 - m); bounce = bounce * (1 - m) + m * (face * .55 + .03) * (.5 + .9 * n1) * ss(.0, .16, B(em, 3)) * 1.5; rail = np.maximum(rail, m)
al = np.maximum(cv2.GaussianBlur(cov, (0, 0), 1.6) * ss(20.0, 18.6, D), rail)
def ramp(h_, b_): e = np.float32([1., .20, .022]) * (4.6 * h_ ** 2.7)[..., None] + np.float32([.8, .62, .30]) * (1.25 * h_ ** 7)[..., None] + np.float32([1., .24, .04]) * (1.5 * b_)[..., None]; return e
lit = 1 - np.exp(-(cold * 1.2 + ramp(np.clip(heat, 0, 1), np.clip(bounce, 0, 1))))
dn = lambda m: cv2.resize(m, (W // 2, H // 2), interpolation=cv2.INTER_AREA); u8 = lambda m: (np.clip(dn(m.astype(np.float32)), 0, 1) * 255 + .5).astype(np.uint8)
g = lambda c: np.clip(c, 0, 1) ** (1 / 2.0)
sv = lambda n, m, q: Image.fromarray(m).save(f'{O}/{n}.webp', quality=q, method=6)
sv('coal', np.dstack([u8(g(cold)), u8(al)]), 88); ph = (idn * .61803) % 1; sv('heat', np.dstack([u8(heat), u8(g(bounce)), u8(cv2.GaussianBlur(ph.astype(np.float32), (0, 0), 6) * .6 + n1 * .4)]), 90); sv('lit', np.dstack([u8(lit), u8(al)]), 88)
if __name__ == '__main__':
    A = al[..., None]; bg = np.float32([.045, .02, .018]); q = np.vstack([dn(lit * A + bg * (1 - A)), dn((1 - np.exp(-cold * 1.2)) * A + bg * (1 - A))]); Image.fromarray((np.clip(q, 0, 1) * 255).astype(np.uint8)).save('/tmp/eg.png')
