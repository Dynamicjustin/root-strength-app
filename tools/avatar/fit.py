"""Placement rules for the front view. Every rule works in the one 700 x 1500 world (see rig.py), so a piece is placed once and is
right in full body and portrait. The app then bends it to each build with the body shapes, so nothing here depends on the build."""
from rig import *
from functools import lru_cache
CX = 351
LUM = np.array([.3, .59, .11], np.float32)
def smooth(a, s): return cv2.GaussianBlur(a, (0, 0), s)
def ramp(x, a, b): return np.clip((x - a) / (b - a), 0, 1)
def runs(row, t=.5):
    d = np.diff(np.r_[0, (row > t).astype(int), 0]); return list(zip(np.nonzero(d == 1)[0], np.nonzero(d == -1)[0]))

# ---- body measures: where clothes hang. New bodies only need new numbers here ----
B = {
 'm': dict(waist=(668, 238), hem=1334, crotch=800, ankle=1322,
  sl=dict(NS=(286, 284), S=(180, 325), A1=(136, 405), E=(102, 500), F=(60, 590), CO=(29, 715), CI=(92, 722), EI=(172, 575), AP=(219, 480), W=(244, 575), H=(226, 690), HC=(351, 703), NC=(351, 325)),
  ss=dict(NS=(290, 283), S=(175, 322), A1=(126, 405), SO=(86, 520), SI=(200, 562), AP=(218, 480), W=(222, 600), H=(205, 742), HC=(351, 756), NC=(351, 322)),
  tk=dict(TO=(243, 291), TI=(288, 270), AM=(226, 380), AP=(221, 470), W=(244, 570), H=(225, 690), HC=(351, 703), NC=(351, 372)), crop=dict(B=(227, 545), H=(232, 572), HC=(351, 580)),
  hood=dict(NS=(232, 302), HS=(250, 262), HT=(351, 236), NC=(351, 333), W=(236, 575), H=(240, 604), HC=(351, 612)),
  skull=(351, 40, 198), eyes=((320.5, 143.3), (392, 143.3)), mouth=(354, 212), brow=115, ears=((271, 192), (438, 192)), wristL=(65, 692, 53), wristR=(636, 692, 53), finger=(657, 808), head=353.5, hand=(708, 800, 776), neck=(351, 300, 150), fore=85),
 'f': dict(waist=(640, 236), hem=1334, crotch=780, ankle=1322,
  sl=dict(NS=(298, 304), S=(210, 338), A1=(178, 410), E=(138, 500), F=(106, 590), CO=(71, 713), CI=(124, 722), EI=(206, 560), AP=(243, 460), W=(262, 570), H=(227, 655), HC=(351, 678), NC=(351, 340)),
  ss=dict(NS=(300, 303), S=(208, 338), A1=(168, 410), SO=(118, 512), SI=(226, 550), AP=(243, 470), W=(240, 590), H=(220, 715), HC=(351, 728), NC=(351, 342)),
  tk=dict(TO=(262, 317), TI=(301, 300), AM=(243, 390), AP=(244, 460), W=(263, 570), H=(228, 655), HC=(351, 678), NC=(351, 392)), crop=dict(B=(259, 528), H=(263, 550), HC=(351, 557)),
  hood=dict(NS=(240, 316), HS=(256, 278), HT=(351, 254), NC=(351, 345), W=(260, 548), H=(264, 572), HC=(351, 579)),
  skull=(351, 62, 188), eyes=((317, 163), (390, 163)), mouth=(352, 228), brow=134, ears=((281, 210), (423, 210)), wristL=(104, 692, 42), wristR=(593, 692, 42), finger=(614, 797), head=350, hand=(708, 786, 768), neck=(351, 318, 140), fore=104)}
def mir(P, cx): # left-hand points, doubled to the right
    out = []
    for p in P: out.append(p); (abs(p[0] - cx) > 1) and out.append((2 * cx - p[0], p[1]))
    return np.array(out, np.float64)

def bend(src, dst, W, H, sc, ox):
    """thin-plate bend: where each output pixel comes from in the picture"""
    n = len(dst); d = np.linalg.norm(dst[:, None] - dst[None], axis=2); K = np.where(d > 0, d * d * np.log(d + 1e-9), 0); P = np.c_[np.ones(n), dst]
    A = np.zeros((n + 3, n + 3)); A[:n, :n] = K + np.eye(n) * 40; A[:n, n:] = P; A[n:, :n] = P.T; w = np.linalg.solve(A, np.r_[src, np.zeros((3, 2))])
    s = 8; xs, ys = np.meshgrid(np.arange(0, W + s, s) / sc + ox, np.arange(0, H + s, s) / sc); q = np.stack([xs.ravel(), ys.ravel()], 1)
    r = np.linalg.norm(q[:, None] - dst[None], axis=2); u = np.where(r > 0, r * r * np.log(r + 1e-9), 0); m = (u @ w[:n] + np.c_[np.ones(len(q)), q] @ w[n:]).reshape(xs.shape + (2,)).astype(np.float32)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32) / s; return cv2.remap(m[..., 0], xx, yy, 1), cv2.remap(m[..., 1], xx, yy, 1)
def pull(P, mx, my): # P premultiplied
    k = max(1e-3, float(np.median(np.abs(np.diff(mx, axis=1)))))
    if k < .6: P = np.dstack([cv2.resize(P[..., i], None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC) for i in range(4)]).clip(0, 255); mx, my = mx * 2 + .5, my * 2 + .5
    return np.minimum(cv2.remap(P, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_LINEAR, borderValue=0), 255)
def spot(rgb, a, v, cx, cy, w, h=None, rot=0, pivot=(.5, .5)):
    """puts a picture so its pivot sits at (cx, cy) with width w (world units), turned by rot degrees"""
    H0, W0 = a.shape; k = w / W0; ky = (h or H0 * k) / H0; W, H, sc, ox = VIEW[v]; t = np.deg2rad(rot); c, s = np.cos(t), np.sin(t)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X = xx / sc + ox - cx; Y = yy / sc - cy; mx = (X * c + Y * s) / k + pivot[0] * W0; my = (-X * s + Y * c) / ky + pivot[1] * H0
    P = premul(rgb, a); z = k * sc
    if z < .7: P = cv2.GaussianBlur(P, (0, 0), .45 / z)
    return unpre(pull(P, mx, my))

# ---- the body without its clothes' colours: bare arms, middle, thighs and feet, for anything shorter than the built-in clothes ----
@lru_cache(None)
def bare(g, v):
    W, H, sc, ox = VIEW[v]; sr = np.array(MAN[g]['skin'], np.float32); base = blank(v); base = over(base, load(g, v, 'base')); al = base[1]
    T = load(g, v, 'tank'); r, a = over(base, T); fab = T[3] * T[1] * T[4]
    if v == 'b': F = load(g, v, 'shoe_flip'); r, a = over((r, a), F)
    lum = r @ LUM; ref = np.median(lum[fab > .9]); s = smooth(np.where(fab > .5, lum / ref, 1).astype(np.float32), 9 * sc); d = cv2.distanceTransform((a > .5).astype(np.uint8), 2, 5) / sc
    shade = np.clip(1 + (s - 1) * .55, .8, 1.1) * (.80 + .20 * ramp(d, 0, 26)); sk = np.median(r[(T[2] * T[1] * T[4] > .9) & (a > .9)], axis=0)[None, None] * .5 + sr[None, None] * .5; sk = sk * shade[..., None]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X = xx / sc + ox; Y = yy / sc
    if v == 'b':
        ny = 636 if g == 'm' else 606; dn = np.exp(-(((X - CX) / 3.2) ** 2 + ((Y - ny) / 5) ** 2)); mid = np.exp(-((X - CX) / 5) ** 2) * ramp(Y, 440, 520) * (1 - ramp(Y, ny - 22, ny - 8)); sk = sk * (1 - .38 * dn - .05 * mid)[..., None]
    fab = np.maximum(fab, ((load(g, v, 'base')[2] < .5) & (Y > B[g]['waist'][0] - 40) & (Y < 760) & (np.abs(X - CX) < 150) & (a > .5)).astype(np.float32)) if v == 'b' else fab
    fab = cv2.dilate(fab, np.ones((int(5 * sc) | 1,) * 2)) * (a > .5) * ((X > 200) & (X < 500) | (fab > .5))
    k = smooth(fab, 1.0 * sc)[..., None]; r = r * (1 - k) + sk * k
    if v == 'b': # thighs: the skin just under the shorts, carried up
        hem = 940 if g == 'm' else 858; top = B[g]['crotch'] - 96
        for y in range(top, hem + 6):
            ys = min(1499, int(hem + 8 + (hem + 6 - y) * .30)); A, Q = runs(al[y]), runs(al[ys]); legs = [q for q in Q if q[1] - q[0] > 40]
            if len(legs) != 2: continue
            K = runs(al[hem + 9]); K = [q for q in K if q[1] - q[0] > 40]; hy = [top, top + 70, B[g]['crotch'] + 30, hem + 6]; hw = 126 if g == 'm' else 134; w0 = CX - K[0][0]; w1 = K[1][1] - CX
            L = CX - np.interp(y, hy, [hw, w0 + 4, w0 + 4, w0]); R = CX + np.interp(y, hy, [hw, w1 + 4, w1 + 4, w1]); c = B[g]['crotch']; t = np.interp(y, [c - 10, c + 30, hem + 6], [0, .35, 1])
            tg = [(L, CX - (CX - K[0][1]) * t), (CX + (K[1][0] - CX) * t, R)]; r[y, 170:532] = 0; a[y, 170:532] = 0
            for (q0, q1), (t0, t1) in zip(legs, tg):
                x = np.arange(int(t0), int(np.ceil(t1))); u = q0 + 2 + (x - t0) / (t1 - t0) * (q1 - q0 - 5); i = np.clip(u.astype(int), 0, W - 2); f = (u - i)[:, None]; r[y, x] = r[ys, i] * (1 - f) + r[ys, i + 1] * f; a[y, x] = 1
    return r, a

def under(g, v, rgb, ga, region, tint=None, kill=None, soft=0):
    """garment over the bare body inside region, garment alone outside it"""
    br, ba = bare(g, v); ba = ba if kill is None else ba * (1 - kill); reg = smooth(region, soft) if soft else region; f = (1 - ga) * ba
    al = ga + f; col = (rgb * ga[..., None] + br * f[..., None]) / np.maximum(al, .004)[..., None]; q = reg > .01
    al = np.where(q, al, 1.0 * (ga > .003)); col = np.where(q[..., None], col, rgb); M = np.maximum(reg, ga); d = np.maximum(al, .004)
    return col, M, np.where(q, f / d, 0).clip(0, 1), np.where(q, ga * (1 if tint is None else tint) / d, 1.0 if tint is None else tint).clip(0, 1), al

# ---- bottoms ----
def edges(a, n=6):
    """per row: left edge, inner left, inner right, right edge (inner ones meet in the middle above the crotch)"""
    H, W = a.shape; ys = [y for y in range(H) if (a[y] > .5).sum() > W * .12]; y0, y1 = ys[0], ys[-1]; E = np.zeros((H, 4)); cr = None
    for y in range(y0, y1 + 1):
        q = [z for z in runs(a[y]) if z[1] - z[0] > W * .05]
        if not q: E[y] = E[y - 1]; continue
        L, R = q[0][0], q[-1][1]; m = (L + R) / 2; gap = max(((q[i][1], q[i+1][0]) for i in range(len(q) - 1)), key=lambda z: z[1] - z[0], default=None)
        if gap and gap[1] - gap[0] > 3 and y > y0 + (y1 - y0) * .2 and abs(sum(gap) / 2 - W / 2) < W * .12: cr = cr or y; E[y] = [L, gap[0], gap[1], R]
        else: E[y] = [L, m, m, R] if not cr else [L, E[y-1][1], E[y-1][2], R]
    E[:y0] = E[y0]; E[y1:] = E[y1]
    return y0, y1, cr, np.stack([cv2.GaussianBlur(E[:, i:i+1], (1, 0), 0, sigmaY=n).ravel() if False else np.convolve(np.pad(E[:, i], n, 'edge'), np.ones(2*n+1)/(2*n+1), 'valid') for i in range(4)], 1)
@lru_cache(None)
def legs(g): # the bare legs' edges, row by row
    a = bare(g, 'b')[1]; E = np.zeros((1500, 4)); last = None
    for y in range(600, 1330):
        q = [z for z in runs(a[y]) if z[0] > 130 and z[1] < 575 and z[1] - z[0] > 30]
        if q: last = [q[0][0], q[0][1] if len(q) > 1 else CX, q[-1][0] if len(q) > 1 else CX, q[-1][1]]
        if last: E[y] = last
    E[:600] = E[600]; E[1330:] = E[1329]; return np.stack([np.convolve(np.pad(E[:, i], 8, 'edge'), np.ones(17) / 17, 'valid') for i in range(4)], 1)
def bottom(g, rgb, a, kind, hem=None, wide=1.0, high=0):
    b = B[g]; y0, y1, cr, E = edges(a); H0 = a.shape[0]; W, H = 700, 1500; Y0, ww = b['waist'][0] - high, b['waist'][1]; sw = E[y0 + 6][3] - E[y0 + 6][0]; S = ww / sw; Lg = legs(g)
    split = cr is not None and kind != 'skirt'
    if kind == 'skirt': h = int(y0 + (y1 - y0) * .55); E = E.copy(); E[h:, 0] = np.minimum.accumulate(E[h:, 0]); E[h:, 3] = np.maximum.accumulate(E[h:, 3]); E[h:, 1] = E[h:, 2] = (E[h:, 0] + E[h:, 3]) / 2 # pointed hems keep their width
    if kind == 'pants': Y1 = hem or b['hem']; Yc = b['crotch']; S = min(S, 1.34)
    elif kind == 'shorts': Yc = b['crotch'] if split else None; Y1 = hem or Y0 + (y1 - y0) * S * .98
    else: Y1 = hem or Y0 + (y1 - y0) * S * .98
    Y1 = int(Y1); mx = np.full((H, W), -9, np.float32); my = mx.copy(); xs = np.arange(W)
    for Y in range(int(Y0), Y1 + 1):
        if split: y = y0 + (Y - Y0) / (Yc - Y0) * (cr - y0) if Y < Yc else cr + (Y - Yc) / (Y1 - Yc) * (y1 - cr)
        else: y = y0 + (Y - Y0) / (Y1 - Y0) * (y1 - y0)
        i = min(H0 - 1, int(round(y))); e = E[i]; m = (e[0] + e[3]) / 2 if not split else (e[1] + e[2]) / 2; hv = float(ramp(np.float32(Y), Y0, Y0 + 60))
        if split:
            t = float(ramp(np.float32(Y), Y0 + 20, Yc)); l = Lg[Y]; cl, cr_ = (l[0] + l[1]) / 2, (l[2] + l[3]) / 2; pad = 3 + 3 * hv
            lo, ro = CX - (m - e[0]) * S * wide, CX + (e[3] - m) * S * wide # as cut
            if Y >= Yc:
                q = float(ramp(np.float32(Y), Yc, Yc + 60)); wl, wr = (e[1] - e[0]) * S * wide, (e[3] - e[2]) * S * wide; wl, wr = max(wl, l[1] - l[0] + 2 * pad), max(wr, l[3] - l[2] + 2 * pad)
                li, ri = min(cl + wl / 2, CX - 1.5 * q), max(cr_ - wr / 2, CX + 1.5 * q); li, ri = li * q + CX * (1 - q), ri * q + CX * (1 - q); L, R = li - wl, ri + wr; L = L * q + min(lo, l[0] - pad) * (1 - q); R = R * q + max(ro, l[3] + pad) * (1 - q)
            else: L, R, li, ri = min(lo, l[0] - pad * hv) , max(ro, l[3] + pad * hv), CX, CX
            T = [L, li, ri, R]
        else: T = [min(CX - (m - e[0]) * S * wide, Lg[Y][0] - 5 * hv), CX, CX, max(CX + (e[3] - m) * S * wide, Lg[Y][3] + 5 * hv)]; e = [e[0], m, m, e[3]]
        k = np.r_[T[0] - 40, T[0], T[1], T[2] + .01, T[3] + .02, T[3] + 40]; u = np.r_[e[0] - 40 / S, e[0], e[1], e[2] + .01, e[3] + .02, e[3] + 40 / S]
        mx[Y] = np.where((xs > T[0] - 8) & (xs < T[3] + 8), np.interp(xs, k, u), -99); my[Y] = y
    edge = [y for y in (Y0, Y1)];
    for j in range(1, 14): # keep the waist curve above and the hem's curve or fringe below
        up, dn = int(Y0) - j, Y1 + j; mx[up] = mx[int(Y0)]; my[up] = y0 - j / S; mx[dn] = mx[Y1]; my[dn] = y1 + j / S
    q, k = unpre(pull(premul(rgb, a), mx, my)); b = cv2.morphologyEx((k > .4).astype(np.uint8), cv2.MORPH_OPEN, np.ones((13, 3))); return q, k * cv2.dilate(b, np.ones((7, 7))) if kind == 'skirt' else k
@lru_cache(None)
def shorts_region(g):
    base = load(g, 'b', 'base')[4]; top = B[g]['waist'][0] + 14; hem = 952 if g == 'm' else 870; r = np.zeros_like(base); r[top:hem, 176:526] = 1; r[bare(g, 'b')[1] * 0 + base < 0] = 0
    lum = load(g, 'b', 'tank'); hands = np.zeros_like(r); hands[:, :176] = 1; hands[:, 526:] = 1
    return r * (1 - hands)
# ---- tops ----
@lru_cache(None)
def low(g, v, n): # soft light and shadow of a built-in top, 1 = average
    L = load(g, v, n); sc = VIEW[v][2]; t = L[3] * L[1] * L[4]; l = L[0] @ LUM; k = smooth(t, 11 * sc) + 1e-3; q = smooth(l * t, 11 * sc) / k; return np.where(k > .05, q / np.median(l[t > .9]), 1).astype(np.float32)
def top(g, v, rgb, a, c, plus=None):
    """c: {'use': which body points, 'cx', 'src': the same points on the picture, 'hole': the neck opening}. Returns a finished layer."""
    W, H, sc, ox = VIEW[v]; use = c['use']; dst = dict(B[g][use]); crop = c.get('plus')
    if crop: [dst.pop(k, None) for k in ('W', 'H', 'HC')]; dst.update(B[g][crop])
    else: dst['H'] = (dst['H'][0], dst['H'][1] + 9); dst['HC'] = (dst['HC'][0], dst['HC'][1] + 9)
    k = [q for q in c['src'] if q in dst]; mx, my = bend(mir([c['src'][q] for q in k], c['cx']), mir([dst[q] for q in k], CX), W, H, sc, ox)
    if g == 'm' and use != 'ss': # the pictures are cut for a woman's chest; on the men's body the shading comes from the men's body
        l = rgb @ LUM; w = smooth(a, 16) + 1e-3; q = smooth(l * a, 16) / w; rgb = rgb * np.where(a > 0, (np.median(l[a > .9]) / np.maximum(q, 20)) ** .85, 1)[..., None]
    r, ga = unpre(pull(premul(rgb, a), mx, my)); hole = np.zeros(a.shape, np.float32); cv2.fillPoly(hole, [np.int32(np.array(c['hole']) * 16)], 1, cv2.LINE_AA, 4)
    pad = 60; hole = hole if crop == 'hood' else cv2.dilate(hole, np.ones((5, 5))); hp = np.pad(hole, pad); hole = cv2.remap(hp, mx.astype(np.float32) + pad, my.astype(np.float32) + pad, 1); body = bare(g, v)[1]; ga = ga * (1 - hole * body)
    if g == 'm' and use != 'ss': r = r * np.clip(low(g, v, {'sl': 'hoodie', 'ss': 'tee', 'tk': 'tank'}[use]), .82, 1.12)[..., None]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X = xx / sc + ox; Y = yy / sc; t = load(g, v, 'tee'); reg = cv2.dilate(((t[3] * t[4]) > .02).astype(np.uint8), np.ones((int(5 * sc),) * 2, np.uint8)).astype(np.float32)
    tor = np.abs(X - CX) < abs(CX - dst['AP'][0]) + 10; ap = dst['AP'][1]; arm = (X < 205) | (X > 497); kill = np.zeros((H, W), np.float32); free = hole > .5
    if use == 'sl': reg = np.maximum(reg, (arm & (Y > 280) & (Y < dst['CO'][1] - 2) & (body > 0)).astype(np.float32)); reg = np.maximum(reg, (cv2.dilate(ga, np.ones((3, 3))) > .5) * 1.); kill[(~free) & (Y > dst['NS'][1]) & (Y < dst['CO'][1] - 2) & ~((crop is not None) & tor & (Y > dst['W'][1]))] = 1
    elif use == 'ss': kill[((~free) & (Y < dst['A1'][1] + 60) & (Y > dst['NS'][1])) | (tor & (Y > ap))] = 1
    elif not crop: kill[tor & (Y > ap)] = 1
    if use == 'tk': tk = load(g, v, 'tank'); reg = np.maximum(reg, ((tk[1] > .5) & (arm | (Y < ap)) & (Y < 600)) * 1.)
    reg = (reg > .5).astype(np.float32); return under(g, v, r, ga, reg, None, kill, 0 if use == 'sl' else 1.6 * sc)
# ---- shoes: each one goes on its own foot ----
@lru_cache(None)
def feet(g):
    q = load(g, 'b', 'shoe_sneaker'); a = q[4] * (q[2] < .5); out = []
    for x0, x1 in ((100, 350), (350, 600)): m = a[1330:, x0:x1] > .5; xs = np.nonzero(m.any(0))[0]; ys = np.nonzero(m.any(1))[0]; out.append((x0 + xs.min(), x0 + xs.max(), 1330 + ys.max()))
    return out
def shoes(g, rgb, a, scale=1.0, open=None):
    n, lab, st, _ = cv2.connectedComponentsWithStats((a > .3).astype(np.uint8)); big = sorted(sorted(range(1, n), key=lambda i: -st[i][4])[:2], key=lambda i: st[i][0]); R = np.zeros((1500, 700, 3), np.float32); A = np.zeros((1500, 700), np.float32)
    for i, (fx0, fx1, fy) in zip(big, feet(g)):
        x, y, w, h = st[i][:4]; w0 = max(st[j][2] for j in big); c = premul(rgb, a)[y:y+h, x:x+w]; r, k = unpre(c); q, z = spot(r, k, 'b', (fx0 + fx1) / 2, fy + 1, (fx1 - fx0) * scale * w / w0, None, 0, (.5, 1)); R = R * (1 - z[..., None]) + q * z[..., None]; A = np.maximum(A, z)
    br, ba = bare(g, 'b'); inn = np.zeros((1500, 700), np.float32)
    if open: # a low-cut shoe: the top of the foot shows
        for (fx0, fx1, fy) in feet(g):
            m = A[:, max(0, fx0 - 25):fx1 + 25] > .5; ys = np.nonzero(m.any(1))[0]; y0, h = ys.min(), ys.max() - ys.min(); cv2.ellipse(inn, (int((fx0 + fx1) / 2 * 16), int((y0 + h * open[0]) * 16)), (int((fx1 - fx0) * open[1] * 8), int(h * open[2] * 16)), 0, 0, 360, 1, -1, cv2.LINE_AA, 4)
            row = br[y0 + 4, fx0:fx1][ba[y0 + 4, fx0:fx1] > .9]; sk = np.median(row, axis=0); yy, xx = np.mgrid[0:1500, 0:700]; near = np.abs(xx - (fx0 + fx1) / 2) < (fx1 - fx0) / 2 + 8; sh = 1.04 - .22 * np.abs(xx - (fx0 + fx1) / 2) / ((fx1 - fx0) * open[1] * .5); br = np.where((near & (inn > 0))[..., None], sk[None, None] * sh.clip(.7, 1.1)[..., None], br); ba = np.where(near & (inn > 0), 1, ba)
        A = A * (1 - inn)
    # the ankle: bare skin above the shoe's opening, nothing of the built-in shoe around it
    top = inn.copy() if open else np.zeros((1500, 700), np.float32)
    for (fx0, fx1, fy) in feet(g):
        m = A[:, max(0, fx0 - 25):fx1 + 25] > .5; ys = np.nonzero(m.any(1))[0]; ws = m.sum(1); op = np.nonzero(ws > ws.max() * .45)[0].min() + 12; top[:op, max(0, fx0 - 25):fx1 + 25] = 1; xs = np.arange(max(0, fx0 - 25), fx1 + 25); xs = xs[xs < 700]
    ank = ba * top; reg = np.zeros((1500, 700), np.float32); reg[B[g]['ankle'] - 5:] = 1; al = A + (1 - A) * ank * reg; col = (R * A[..., None] + br * ((1 - A) * ank)[..., None]) / np.maximum(al, .004)[..., None]
    M = np.maximum(reg, A); al = np.where(reg > .5, al, 1.0 * (A > .003)); s = np.where(reg > .5, (1 - A) * ank / np.maximum(al, .004), 0); t = np.where(reg > .5, A / np.maximum(al, .004), 1.0 * (A > .003)); return col, M, s, t, al

# ---- hair, face and small things ----
def hair(g, v, rgb, a, w, line=None, mid=.5):
    """width w of the whole piece; the hairline in the picture lands on the forehead hairline"""
    H0, W0 = a.shape; line = line or (76 if g == 'm' else 100); gx = W0 * mid
    col = a[:, int(np.clip(gx, 0, W0 - 1))] > .5; y0 = int(np.nonzero(col)[0].min()); hs = y0 + int(np.argmin(col[y0:])) if not col[y0:].all() else H0 * .5
    k = w / W0; ky = min(k * 1.05, (line - 4) / hs); return spot(rgb, a, v, B[g]['head'], line, w, H0 * ky, 0, (gx / W0, hs / H0))
def halves(rgb, a):
    c = int(np.argmin(smooth(a.sum(0)[None].astype(np.float32), 2)[0][int(a.shape[1] * .3):int(a.shape[1] * .7)]) + a.shape[1] * .3); out = []
    for sl in (slice(0, c), slice(c, None)):
        q = a[:, sl]; ys = np.nonzero((q > .2).any(1))[0]; xs = np.nonzero((q > .2).any(0))[0]; b = (slice(ys.min(), ys.max() + 1), slice(sl.start + xs.min(), sl.start + xs.max() + 1)); out.append((rgb[b], a[b]))
    return out
def merge(*L):
    R, A = L[0]
    for r, a in L[1:]: n = a + A * (1 - a); R = (r * a[..., None] + R * (A * (1 - a))[..., None]) / np.maximum(n, .004)[..., None]; A = n
    return R, A
def tone(g, v, r, ga, ring): # match the picture's skin to this face
    b = load(g, v, 'base')[0]; m = ring > .5; return r * (np.median(b[m], axis=0) / np.maximum(np.median(r[m], axis=0), 1))[None, None]
def eyes(g, v, rgb, a):
    H0, W0 = a.shape; l = smooth(rgb @ LUM + (1 - a) * 255, W0 * .012); y0, y1 = int(H0 * .48), int(H0 * .86); P = []
    for x0, x1 in ((int(W0 * .12), int(W0 * .42)), (int(W0 * .58), int(W0 * .88))): q = l[y0:y1, x0:x1]; i = np.unravel_index(q.argmin(), q.shape); P.append((x0 + i[1], y0 + i[0]))
    (ax, ay), (bx, by) = P; E = B[g]['eyes']; k = (E[1][0] - E[0][0]) / (bx - ax); yy, xx = np.mgrid[0:H0, 0:W0].astype(np.float32); A = smooth(a, 2) * ramp(yy, H0 * .27, H0 * .40); A = A * ramp(cv2.distanceTransform((a > .5).astype(np.uint8), 2, 5), 1, 12)
    r, ga = spot(rgb, A, v, (E[0][0] + E[1][0]) / 2, E[0][1], W0 * k, None, 0, ((ax + bx) / 2 / W0, (ay + by) / 2 / H0)); R0 = W0 * .062; ir = np.zeros((H0, W0), np.float32)
    for (x, y) in P: ir = np.maximum(ir, 1 - ramp(np.hypot(xx - x, yy - y), R0 * .86, R0 * 1.06))
    hi = ramp(rgb @ LUM, 165, 215); white = 1 - ramp(rgb.max(2) - rgb.min(2), 18, 42); lid = ramp(yy, ay - R0 * .75, ay - R0 * .45); ir = ir * (1 - hi) * lid; ref = float(np.median((rgb @ LUM)[ir > .8]))
    _, t = spot(rgb, ir, v, (E[0][0] + E[1][0]) / 2, E[0][1], W0 * k, None, 0, ((ax + bx) / 2 / W0, (ay + by) / 2 / H0)); _, sk = spot(rgb, (1 - white * ramp(rgb @ LUM, 70, 120)) * (1 - ir), v, (E[0][0] + E[1][0]) / 2, E[0][1], W0 * k, None, 0, ((ax + bx) / 2 / W0, (ay + by) / 2 / H0))
    r = r * (1 - sk[..., None]) + tone(g, v, r, ga, (ga > .4) & (ga < .9)) * sk[..., None]; c = np.median(rgb[(ir > .8)], axis=0); return (r, ga, (sk * (1 - t)).clip(0, 1), t.clip(0, 1), np.ones_like(ga)), ref, c
def mouth(g, v, rgb, a):
    d = cv2.distanceTransform((a > .5).astype(np.uint8), 2, 5); w = 94 if g == 'm' else 86; r, ga = spot(rgb, ramp(d, 2, 34) * a, v, *B[g]['mouth'], w, None, 0, (.5, .47)); sat = rgb.max(2) - rgb.min(2); teeth = ramp(rgb @ LUM, 150, 185) * (1 - ramp(sat, 30, 60)); dark = 1 - ramp(rgb @ LUM, 40, 75)
    _, tt = spot(rgb, np.maximum(teeth, dark), v, *B[g]['mouth'], w, None, 0, (.5, .47)); q = tone(g, v, r, ga, (ga > .3) & (ga < .8)); return q * (1 - tt[..., None]) + r * tt[..., None], ga, 1 - tt, np.zeros_like(ga), np.ones_like(ga)
def plain(r, a, t=0.): return r, a, np.zeros_like(a), np.full_like(a, t), np.ones_like(a) # keeps its own colours, or tints fully
def lashes(g, v, rgb, a): return plain(*merge(*[spot(*h, v, x + s * 2.5, y - 4, 45, None, 0, (.5, .93)) for h, (x, y), s in zip(halves(rgb, a), B[g]['eyes'], (-1, 1))]))
def earrings(g, v, rgb, a, w, hang): return plain(*merge(*[spot(*h, v, x, y - (2 if hang else 0), w, None, 0, (.5, .04 if hang else .5)) for h, (x, y) in zip(halves(rgb, a), B[g]['ears'])]))
def arm_clip(g, a, grow=2): return a * cv2.dilate(bare(g, 'b')[1], np.ones((grow * 2 + 1,) * 2))
def round_(g, r, side): # darker toward the edges of the arm, so it wraps round
    x, y, w = B[g]['wristR' if side > 0 else 'wristL']; xx = np.arange(700, dtype=np.float32)[None, :, None]; return r * (1 - .45 * ramp(np.abs(xx - x), w * .34, w * .56))
def watch(g, rgb, a): x, y, w = B[g]['wristR']; r, q = spot(rgb, a, 'b', x, y, a.shape[1] / a.shape[0] * (w + 12), None, 77, (.5, .5)); return plain(round_(g, r, 1), arm_clip(g, q))
def bracelet(g, rgb, a): x, y, w = B[g]['wristL']; H0 = a.shape[0]; a = a * ramp(np.arange(H0, dtype=np.float32)[:, None], H0 * .30, H0 * .42) if H0 < a.shape[1] else a; r, q = spot(rgb, a, 'b', x, y - 4, w + 7, None, 13, (.5, .55)); return round_(g, r, -1), arm_clip(g, q, 3)
def ring(g, rgb, a): x, y = B[g]['finger']; return plain(*spot(rgb, a, 'b', x, y, 19 if g == 'm' else 16, None, 24))
def necklace(g, v, rgb, a, w, y0, deep):
    W, H, sc, ox = VIEW[v]; r, q = spot(rgb, a, v, CX, y0, w, None, 0, (.5, 0)); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X = xx / sc + ox; Y = yy / sc; n = 53 if g == 'm' else 42; back = (np.abs(X - CX) < n) & (Y < y0 + deep); return plain(r, q * (1 - smooth(back.astype(np.float32), .6 * sc)))
def headband(g, v, rgb, a):
    H0, W0 = a.shape; yy, xx = np.mgrid[0:H0, 0:W0].astype(np.float32); u = np.sqrt(np.clip(1 - ((xx / W0 - .5) / .5) ** 2, 0, 1)); a = a * ramp(yy / H0 - (.02 + .30 * u), -.01, .02) # only the front of the band
    m = g == 'm'; return spot(rgb, a, v, B[g]['head'], 74 if m else 97, 200 if m else 190, 50, 0, (.5, .5))
def gloves(g, rgb, a, fingers, cuff, openback=False):
    br, ba = bare(g, 'b'); lum = br @ LUM; yy, xx = np.mgrid[0:1500, 0:700].astype(np.float32); hy, fy, ty = B[g]['hand']; R = np.zeros((1500, 700, 3), np.float32); A = np.zeros((1500, 700), np.float32); mean = np.median(rgb[a > .9], axis=0)
    for i, (x, y, w) in enumerate((B[g]['wristL'], B[g]['wristR'])):
        s = -1 if i == 0 else 1; near = np.abs(xx - x) < 62; h = ba * near * (yy > hy - cuff); inner = (xx - x) * -s # + is the thumb side
        lim = np.where(inner > 12, ty, fy + inner * .25) if not fingers else 9999; z = h * (1 - ramp(yy, lim - 1, lim + 1)); r0, a0 = halves(rgb, a)[1 - i]; a0 = a0[::-1, ::-1]; r0 = r0[::-1, ::-1]; H0 = a0.shape[0]
        pr, pa = spot(r0, a0, 'b', x + s * 2, hy - cuff, w * 1.62, (fy - hy + cuff) * (1.03 if not fingers else 1.62), s * -7, (.5, 0)); sh = np.clip(lum / np.median(lum[(h > .9)]), .5, 1.2) ** .8
        c = pr * pa[..., None] + (mean * sh[..., None]) * (1 - pa[..., None]); c = c * (.55 + .45 * sh[..., None]); q = z * (pa if openback else 1); R = np.where((q > 0)[..., None], c, R); A = np.maximum(A, q)
    return R, A
