"""The supplied turnaround figures, brought into the shared 700 x 1500 world."""
from fit import *
FIG = {'skinny': 'skinny_slim_jeans_tee', 'lean': 'lean_straight_jeans_tank', 'athletic': 'athletic_tapered_jeans_hoodie', 'heavy': 'heavy_baggy_jeans_tee'}
TOPY = {'m': 40, 'f': 62}; FEET = 1469
def figure(src, g, build, view):
    r, a = png(f"{src}/body_turnarounds/{'male' if g == 'm' else 'female'}_{FIG[build]}_{view}.png"); ys = np.nonzero((a > .5).any(1))[0]; y0, y1 = ys.min(), ys.max(); k = (FEET - TOPY[g]) / (y1 - y0)
    foot = a[int(y1 - (y1 - y0) * .03):y1]; hd = a[y0:int(y0 + (y1 - y0) * .10)]; xs = np.nonzero((a > .5)[int(y0 + (y1-y0)*.02):int(y0 + (y1-y0)*.13)].any(0))[0]; cx = (xs.min() + xs.max()) / 2
    M = np.float32([[k, 0, CX - cx * k], [0, k, TOPY[g] - y0 * k]]); P = cv2.warpAffine(premul(r, a), M, (700, 1500), flags=cv2.INTER_CUBIC); return unpre(np.clip(P, 0, 255))
def parts(r, a): # what is what in the picture: skin, denim, white shoes, grey cloth
    q = cv2.GaussianBlur(r, (0, 0), 1.2); R, G, Bc = q[..., 0], q[..., 1], q[..., 2]; sk = ramp(R - Bc, 28, 55) * a; bl = ramp(Bc - R, 4, 16) * a; yy = np.mgrid[0:1500, 0:700][0]; sh = a * (yy > 1300) * (1 - sk) * (1 - bl); return sk, bl, sh, a * (1 - sk) * (1 - bl) * (yy <= 1300)
