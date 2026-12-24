"""Back ('k') and side ('l') views. The right side is the left one flipped, so it is never stored.
Back pieces take their outline from the front piece, so they always match it, and their cloth from a turnaround picture.
Side pieces hang on the side body's own edges. Hair behind the head is drawn from the front hair's own strands."""
from turnart import *
import os
SRC = os.environ.get('RS_TURN', '')
YY, XX = np.mgrid[0:1500, 0:700].astype(np.float32)
flip = lambda a: cv2.warpAffine(a, np.float32([[-1, 0, 2 * CX], [0, 1, 0]]), (700, 1500))
def box(m): b = np.nonzero(m > .5); return b[0].min(), b[0].max() + 1, b[1].min(), b[1].max() + 1
def soften(r, a, s=13, amt=.85): # takes zips, pockets and laces out, leaves light and shadow
    k = smooth(a, s) + 1e-3; q = np.dstack([smooth(r[..., i] * a, s) for i in range(3)]) / k[..., None]; return r * (1 - amt) + q * amt
def body_edges(al, y0, y1): # outermost edges per row, gently smoothed
    E = np.zeros((1500, 2)); last = None
    for y in range(1500):
        x = np.nonzero(al[y] > .5)[0]
        if len(x): last = (x[0], x[-1] + 1)
        if last: E[y] = last
    E[:y0] = E[y0]; E[y1:] = E[y1]; return np.stack([np.convolve(np.pad(E[:, i], 9, 'edge'), np.ones(19) / 19, 'valid') for i in (0, 1)], 1)
@lru_cache(None)
def art(g, b, v): r, a = figure(SRC, g, b, {'k': 'back', 'l': 'left'}[v]); return r, a, parts(r, a)
def skin_of(g, r, ref): # this figure's skin moved to the app's skin colour
    return r * (np.array(MAN[g]['skin'], np.float32) / ref)[None, None]
@lru_cache(None)
def nude(g, v):
    """the body with no clothes' colours, plus (side view) where the near arm is"""
    r, a, (sk, bl, sh, cl) = art(g, 'lean', v); head = (YY < 230) & (sk > .9); ref = np.median(r[head], axis=0); q = skin_of(g, r, ref); sr = np.array(MAN[g]['skin'], np.float32)
    d = cv2.distanceTransform((a > .5).astype(np.uint8), 2, 5); l = r @ LUM; s = smooth(l * cl, 12) / (smooth(cl, 12) + 1e-3) / np.median(l[cl > .9]); shade = np.clip(1 + (s - 1) * .5, .8, 1.08) * (.80 + .20 * ramp(d, 0, 30))
    k = smooth(cv2.dilate(cl, np.ones((7, 7))) * (YY > 260), 1.2)[..., None]; q = q * (1 - k) + (sr * .97)[None, None] * shade[..., None] * k; arm = None
    if v == 'k':
        br, ba = bare(g, 'b'); br, ba = flip(br), flip(ba); w = B[g]['waist'][0] + 20; hands = (np.abs(XX - CX) > 172); low_ = ((YY > w) & ~hands).astype(np.float32); t = low_[..., None]; q = q * (1 - t) + br * t; a = a * (1 - low_) + ba * low_ * (1 - hands)
        a = a * (1 - (YY > 1000) * hands * (ba < .5))
    else:
        top = 302 if g == 'm' else 328; arm = sk * (YY > top) * (YY < 930); n, lab, st, _ = cv2.connectedComponentsWithStats((arm > .5).astype(np.uint8)); arm = arm * cv2.dilate((lab == 1 + st[1:, 4].argmax()).astype(np.uint8), np.ones((3, 3)))
        # legs: the slim jeans' outline, filled in as skin
        r2, a2, p2 = art(g, 'skinny', 'l'); w = B[g]['waist'][0] + 6; E = body_edges(a2 * (YY < 1345), 690, 1322); E0 = body_edges(a * (YY < 700), 300, w - 10); leg = np.zeros_like(a); t = ramp(np.arange(1500, dtype=np.float32), w, w + 90)
        L = E0[:, 0] * (1 - t) + (E[:, 0] + 3) * t; R = E0[:, 1] * (1 - t) + (E[:, 1] - 3) * t; ank = ramp(np.arange(1500, dtype=np.float32), 1240, 1330); L = L + 6 * ank; R = R - 6 * ank; leg = np.clip(XX - L[:, None] + .5, 0, 1) * np.clip(R[:, None] - XX + .5, 0, 1) * (YY > w) * (YY < 1392)
        u = (XX - L[:, None]) / np.maximum(R - L, 1)[:, None]; sd = (.74 + .28 * np.sin(np.clip(u * .9 + .06, 0, 1) * np.pi) ** .6) * (1 + .05 * np.exp(-((YY - 1105) / 28) ** 2) * (u < .35)); lr = (sr * .97)[None, None] * sd[..., None]
        keep = np.where(YY <= w, a, 0); q0 = q.copy(); q = np.where((YY > w)[..., None], lr, q); al = np.maximum(keep, leg); m = arm[..., None]; q = q * (1 - m) + q0 * m; a = np.maximum(al, arm)
    return q, a, arm
def put(ga, r, t, skin=None, kill=None): # a layer: cloth, near arm's skin, and body to hide behind it
    s = np.zeros_like(ga) if skin is None else skin; M = ga if kill is None else np.maximum(ga, kill); return r, M, s, np.full_like(ga, t) * (1 - s) if np.isscalar(t) else t, np.where(ga > .003, ga / np.maximum(M, .004), 0) if kill is not None else np.ones_like(ga)
def tidy(A, keep=.04): # hairlines and crumbs out, real parts and soft edges stay
    b = cv2.morphologyEx((A > .4).astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5))); n, lab, st, _ = cv2.connectedComponentsWithStats(b)
    if n < 2: return A
    big = st[1:, 4].max(); ok = np.isin(lab, [i for i in range(1, n) if st[i, 4] > big * keep]).astype(np.uint8); return A * cv2.dilate(ok, np.ones((7, 7)))
@lru_cache(None)
def front(g, n, file): # a front piece's cloth, turned round
    M2 = MAN if n in MAN[g]['b'] else {**{k: {**MAN[k], 'b': {**MAN[k]['b'], **EXTRA.get(k, {}).get('b', {})}} for k in MAN}}
    x, y, w, h = M2[g]['b'][n]; a = np.asarray(Image.open(f'{AV}/{g}b_{n}.webp').convert('RGB'), np.float32); m = np.asarray(Image.open(f'{AV}/{g}b_{n}_m.webp').convert('L'), np.float32) / 255; R = np.zeros((1500, 700, 3), np.float32); A = np.zeros((1500, 700), np.float32); R[y:y+h, x:x+w] = a; A[y:y+h, x:x+w] = m[:h] * m[2*h:3*h] * m[3*h:4*h]
    A[A < .06] = 0; return flip(R), flip(tidy(A))
EXTRA = {}

def rowmap(r, a, Es, ys, Ed, Yd, slack=0):
    """bends a picture row by row: its edges Es land on Ed; ys / Yd are matching rows (top, crotch, hem)"""
    mx = np.full((1500, 700), -99, np.float32); my = mx.copy(); xs = np.arange(700)
    for Y in range(max(0, int(Yd[0])), min(1500, int(np.ceil(Yd[-1])) + 1)):
        y = np.interp(Y, Yd, ys); i = int(np.clip(round(y), 0, len(Es) - 1)); e, T = Es[i], Ed[Y]; k = np.array(T, np.float64); u = np.array(e, np.float64); o = np.r_[True, np.diff(k) > .02]; k, u = k[o], u[o]
        if len(k) < 2: continue
        mx[Y] = np.where((xs > k[0] - 2) & (xs < k[-1] + 2), np.interp(xs, k, u, left=u[0] - 2, right=u[-1] + 2), -99); my[Y] = y
    return unpre(pull(premul(r, a), mx, my))
def tart(n, v): r, a = png(f"{SRC}/turnarounds/{n}_{ {'k': 'back', 'l': 'left', 'f': 'front'}[v]}.png"); y0, y1, x0, x1 = box(a); return r[y0:y1, x0:x1], a[y0:y1, x0:x1]
def refit(r, a, dst): # back cloth into the front piece's outline
    Y0, Y1, X0, X1 = box(dst); sy0, sy1, sc, Es = edges(a); dy0, dy1, dc, Ed = edges(dst[Y0:Y1, X0:X1]); Ed = Ed + X0; E = np.zeros((1500, 4)); E[Y0:Y1] = Ed; two = sc is not None and dc is not None
    ys = [sy0, sc, sy1] if two else [sy0, sy1]; Yd = [Y0 + dy0, Y0 + dc, Y0 + dy1] if two else [Y0 + dy0, Y0 + dy1]
    if not two: Es = Es.copy(); Es[:, 1] = Es[:, 2] = (Es[:, 0] + Es[:, 3]) / 2; E[:, 1] = E[:, 2] = (E[:, 0] + E[:, 3]) / 2
    q, k = rowmap(r, a, Es, ys, E, Yd); fill = smooth(q * k[..., None], 6) / np.maximum(smooth(k, 6), .02)[..., None]; q = np.where((k < .8)[..., None], fill, q); q = np.where((smooth(k, 6) < .05)[..., None], np.median(r[a > .9], axis=0), q); return q, dst
@lru_cache(None)
def hips(g): # the side body's hip and leg edges with jeans on
    r, a, p = art(g, 'lean', 'l'); E = body_edges(a * (YY < 1340), 662 if g == 'm' else 628, 1335); n = body_edges(nude(g, 'l')[1] * (YY < 1330), 600, 1325); return E, n
def bottom_back(g, it, n):
    r, a = front(g, n, 0); bk = it.get('back', 'mirror'); up = np.float32([[1, 0, 0], [0, 1, -26]]); r1, a1 = cv2.warpAffine(r, up, (700, 1500)), cv2.warpAffine(a, up, (700, 1500)) * (YY < 760) * middle(g); r = np.where((a < .5)[..., None], r1, r); a = np.maximum(a, a1) # it reaches up under the top
    if bk != 'mirror': r, a = refit(*tart(bk, 'k'), a)
    if it.get('plain') or bk == 'mirror' and it.get('soft', 1): r = soften(r, a, 5, .7)
    return put(a, r, 1.)
def bottom_side(g, it, n):
    fr, fa = front(g, n, 0); Y0, Y1, X0, X1 = box(fa); bk = it.get('back', 'mirror'); J, N = hips(g); E = np.zeros((1500, 2)); kind = it['rule']; y0, y1, cr, Fe = edges(fa[Y0:Y1, X0:X1])
    if bk == 'mirror': r, a = fr[Y0:Y1, X0:X1], fa[Y0:Y1, X0:X1]
    else: r, a = tart(bk, 'l')
    H0 = a.shape[0]; Es = body_edges(np.pad(a, ((0, 1500 - H0), (0, 700 - a.shape[1])))[:, :700], 2, H0 - 3)[:H0]
    if kind == 'skirt' and bk == 'mirror': h = int(H0 * .55); Es = Es.copy(); Es[h:, 0] = np.minimum.accumulate(Es[h:, 0]); Es[h:, 1] = np.maximum.accumulate(Es[h:, 1]); h = int((y0 + y1) * .55); Fe = Fe.copy(); Fe[h:, 0] = np.minimum.accumulate(Fe[h:, 0]); Fe[h:, 3] = np.maximum.accumulate(Fe[h:, 3])
    for Y in range(Y0, Y1):
        f = Fe[Y - Y0]; c = (J[Y][0] + J[Y][1]) / 2; hip = J[Y][1] - J[Y][0]; leg = N[Y][1] - N[Y][0]; whole = f[3] - f[0]; one = (f[1] - f[0] + f[3] - f[2]) / 2
        if kind == 'skirt' or cr is None: w = max(hip + 6, whole * .74); c = c + (4 if whole * .74 > hip else 0)
        else: t = float(ramp(np.float32(Y), Y0 + cr - 40, Y0 + cr + 60)); w = hip * (1 - t) * max(1, whole / 300) + t * max(leg + 8, one * (1.02 if kind == 'pants' else 1.18)); c = c * (1 - t) + t * ((N[Y][0] + N[Y][1]) / 2 * .6 + c * .4)
        E[Y] = [c - w / 2, c + w / 2]
    E[:Y0] = E[Y0]; E[Y1:] = E[Y1 - 1]; E = np.stack([np.convolve(np.pad(E[:, i], 10, 'edge'), np.ones(21) / 21, 'valid') for i in (0, 1)], 1); r, k = rowmap(r, a, Es, [2, H0 - 3], E, [Y0, Y1 - 1])
    if it.get('plain') or bk == 'mirror': r = soften(r, k, 5, .7)
    u = (XX - E[:, :1]) / np.maximum(E[:, 1:] - E[:, :1], 1); r = r * (.80 + .22 * np.sin(np.clip(u, 0, 1) * np.pi) ** .5)[..., None] if bk == 'mirror' else r
    return put(k, r, 1.)
# ---- tops ----
HOOD = {'m': [(262, 238), (450, 238), (480, 275), (458, 330), (402, 374), (351, 386), (300, 374), (247, 330), (226, 275)], 'f': [(262, 276), (440, 276), (472, 310), (452, 365), (402, 409), (351, 420), (300, 409), (250, 365), (230, 310)]}
@lru_cache(None)
def middle(g): # the body between the arms, seen from behind
    a = nude(g, 'k')[1]; m = np.zeros_like(a); ap = B[g]['sl']['AP']; w = CX - ap[0] + 6
    for y in range(ap[1] + 16, 780):
        q = [z for z in runs(a[y]) if z[0] < CX < z[1]]
        if q: m[y, max(q[0][0], int(CX - w - max(0, y - 600) * .4)):min(q[0][1], int(CX + w + max(0, y - 600) * .4))] = 1
    return m
def cloth_region(g, hem, ap): return middle(g) * (YY < hem)
def arms_region(g, y0, y1): a = nude(g, 'k')[1]; w = CX - B[g]['sl']['AP'][0]; return ((a > 0) & (YY > y0) & (YY < y1) & (middle(g) < .5) & ((np.abs(XX - CX) > w - 22) | (YY < B[g]['sl']['AP'][1]) & (np.abs(XX - CX) > 100))).astype(np.float32)
def cuff(a): y = np.nonzero(((a > .5) & (np.abs(XX - CX) > 190) & (YY < 760)).any(1))[0]; return int(y.max())
def top_back(g, it, n):
    b = B[g]; use = it['use']; ap = b['sl']['AP'][1]; crop = it.get('plus')
    if n in ('tank', 'hoodie'):
        r, a, p = art(g, 'lean' if n == 'tank' else 'athletic', 'k'); ga = p[3] * (YY < 760); ga = ga * (1 - (p[1] > .3)); k = cloth_region(g, b['sl']['H'][1] - 6, ap); k = np.maximum(k, arms_region(g, b['sl']['NS'][1] + 10, b['sl']['CO'][1] - 8)) if n == 'hoodie' else k; return put(ga, r, 1., None, np.maximum(ga, k))
    r, a = front(g, n, 0); med = np.median(r[a > .9], axis=0); ns = b['sl']['NS']; body = nude(g, 'k')[1]
    r = np.where(a[..., None] > .3, r, med); mid = smooth(((np.abs(XX - CX) < 104) & (YY > ns[1] - 70) & (YY < box(a)[1] - 26)).astype(np.float32), 6)[..., None]; r = r * (1 - mid) + soften(r, np.maximum(a, .001), 15, .92) * mid
    if n.startswith('robe'): # plain terry with the belt going round
        d = cv2.distanceTransform((a > .5).astype(np.uint8), 2, 5); z = np.random.default_rng(2).standard_normal((1500, 700)).astype(np.float32); z = smooth(z, 1.6); z /= z.std(); by = 612 if g == 'm' else 582; q = med[None, None] * ((.80 + .22 * ramp(d, 0, 46)) * (1 + .03 * z) * (1 - .05 * np.exp(-((XX - CX) / 7) ** 2) * (YY > by)))[..., None]; belt = np.abs(YY - by) < 15; q = q * (1 - .26 * (np.exp(-((np.abs(YY - by) - 15) / 2.2) ** 2)) + .05 * belt)[..., None]; w = smooth((np.abs(XX - CX) < np.where(YY < by + 30, 122, 400)).astype(np.float32), 5)[..., None]; r = r * (1 - w) + q * w
        a = np.maximum(a, cv2.morphologyEx((a > .4).astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (61, 61))).astype(np.float32)) # the cuffs' openings, seen from behind
        r = np.where((front(g, n, 0)[1] < .3)[..., None], med * .97, r)
    # close the neck: cloth right up to the back of the neck, with a ribbed edge
    if use == 'tk': xi, xo, yt, dp = abs(CX - b['tk']['TI'][0]), abs(CX - b['tk']['TO'][0]), b['tk']['TI'][1], 40
    else: xi, xo, yt, dp = abs(CX - ns[0]) - 3, abs(CX - ns[0]) + 6, ns[1], 12
    if it.get('collar'): yt -= 46; dp = 3; xi -= 6
    line = yt + dp * np.sqrt(np.clip(1 - ((XX - CX) / xi) ** 2, 0, 1)); fill = (np.abs(XX - CX) < xi + 1) * ramp(YY, line - .8, line + .8) * (YY < yt + 175); fill = fill * (body > .5) if not it.get('collar') else fill; ga = np.maximum(a, fill); r = np.where(((fill > .3) & (a < .6))[..., None], med * 1.0, r)
    rib = np.exp(-((YY - line - 13) / 1.5) ** 2) * (np.abs(XX - CX) < xi + 7) * (ga > .5); r = r * (1 - .22 * rib)[..., None]
    if n == 'x_racerback_workout_tank': # the cut-away shoulders
        for s in (-1, 1): e = ((XX - CX - s * 82) / 40) ** 2 + ((YY - yt - 92) / 78) ** 2; ga = ga * ramp(e, .94, 1.06)
    if crop == 'hood': m = np.zeros((1500, 700), np.float32); cv2.fillPoly(m, [np.int32(HOOD[g])], 1); m = smooth(m, 1); hr, ha, hp = art(g, 'athletic', 'k'); m = m * hp[3]; hr = hr * (med @ LUM / np.median((hr @ LUM)[m > .9])); r = r * (1 - m[..., None]) + hr * m[..., None]; ga = np.maximum(ga * (YY > yt - 4), m)
    kill = cloth_region(g, b[use if use == 'ss' and n != 'tee' else 'sl']['H'][1] - 10 if not crop else b[crop]['H'][1] - 4, ap) * (body > 0)
    if use == 'sl': kill = np.maximum(kill, arms_region(g, ns[1] + 6, cuff(a) - 10 if n.startswith('robe') else b['sl']['CO'][1] - 8))
    return put(ga, r, 1., None, np.maximum(ga, kill))
@lru_cache(None)
def tee_side(g, b): # a clothed side figure moved onto the lean body: returns colour, cloth, arm skin
    r, a, p = art(g, b, 'l'); r0, a0, p0 = art(g, 'lean', 'l'); u = lambda al: body_edges(al * (YY > 300) * (YY < 700), 330, 690); e, t = u(a), u(a0); puff = 22 if b == 'athletic' else 0
    k = cv2.GaussianBlur(((e[:, 1] - e[:, 0]) / (t[:, 1] - t[:, 0] + puff))[:, None], (1, 0), 0, sigmaY=30) if False else np.convolve(np.pad((e[:, 1] - e[:, 0]) / (t[:, 1] - t[:, 0] + puff), 60, 'edge'), np.ones(121) / 121, 'valid')
    cs = np.convolve(np.pad(e.mean(1), 60, 'edge'), np.ones(121) / 121, 'valid'); ct = np.convolve(np.pad(t.mean(1), 60, 'edge'), np.ones(121) / 121, 'valid'); mx = cs[:, None] + (XX - ct[:, None]) * k[:, None]
    f = lambda z: cv2.remap(z, mx.astype(np.float32), YY, 1); r2, a2 = unpre(f(premul(r, a))); cl = f(tidy(p[3] * (YY > (232 if g == 'm' else 262)) * (YY < 780), .02)); head = (YY < 230) & (p[0] > .9); ref = np.median(r[head], axis=0); arm = f(p[0] * (YY > (302 if g == 'm' else 328)) * (YY < 930)); m = arm[..., None]; return r2 * (1 - m) + skin_of(g, r2, ref) * m, cl, arm
def top_side(g, it, n):
    b = B[g]; use = it['use']; crop = it.get('plus'); body, ba, arm0 = nude(g, 'l'); hem = b['sl']['H'][1]; ns = b['sl']['NS'][1]
    if n == 'hoodie' or crop == 'hood': r, cl, arm = tee_side(g, 'athletic')
    elif use == 'tk': r, a, p = art(g, 'lean', 'l'); cl = tidy(p[3] * (YY > 262) * (YY < 780), .02); arm = arm0; r = r * (1 - arm[..., None]) + body * arm[..., None]
    else: r, cl, arm = tee_side(g, 'skinny')
    med = np.median(r[cl > .9], axis=0); ap = b['sl']['AP'][1]; kill = cloth_region(g, hem - 8, ap) * (ba > 0)
    if crop: # shorter: the middle shows
        h = b[crop]['H'][1]; near = cv2.dilate(arm0, np.ones((45 if crop == 'hood' else 3,) * 2)) if crop == 'hood' else np.zeros_like(cl); cut = ramp(YY, h - 1, h + 1) * (1 - near); cl = cl * (1 - cut); r = r * (1 - .20 * np.exp(-((YY - h + 17) / 1.6) ** 2) * (1 - near) * (cl > .5))[..., None]; kill = kill * (YY < h - 6)
    if use == 'ss' and n != 'tee': # boxier, longer, sleeves to the elbow
        c = CX + 5; k = 1.13; my = np.where(YY > ap, ap + (YY - ap) * (hem - ap) / (b['ss']['H'][1] - ap), YY); q = cv2.remap(premul(r, cl), (c + (XX - c) / k).astype(np.float32), my.astype(np.float32), 1); r1, c1 = unpre(q); sl = cv2.dilate(arm, np.ones((19, 19))) * (YY < b['ss']['SO'][1] + 14) * (YY > ns + 20); sl = smooth(sl, 1.5); c2 = np.maximum(c1, sl); sh = (.82 + .2 * ramp(cv2.distanceTransform((sl > .5).astype(np.uint8), 2, 5), 0, 26))[..., None]; r1 = np.where((c1 < .5)[..., None], med, r1); r1 = np.where((sl > .5)[..., None], med * sh, r1); arm = arm * (1 - sl); r = r * arm[..., None] + r1 * (1 - arm[..., None]); cl = c2
    if use == 'sl' and n not in ('hoodie',) and crop != 'hood': # sleeves down to the wrist
        wr = cuff(front(g, n, 0)[1]) + 6 if n.startswith('robe') else 728; g2 = cv2.dilate(arm, np.ones((9, 9))) * (1 - ramp(YY, wr - 1, wr + 1)) * (YY > 330); g2 = smooth(g2, 1.2); sleeve = g2; l = r @ LUM; la = l * arm; s = smooth(la, 9) / np.maximum(smooth(arm, 9), .02) / max(1, np.median(l[arm > .9])); s = np.where(s > .3, s, 1); sr = med * (np.clip(s, .75, 1.12) * (.84 + .17 * ramp(cv2.distanceTransform((g2 > .5).astype(np.uint8), 2, 5), 0, 20)))[..., None]; sr = sr * (1 - .2 * np.exp(-((YY - wr + 22) / 1.5) ** 2))[..., None]; put_ = (g2 > .5) & (cl < .5); r = np.where(put_[..., None], sr, r); arm = arm * (1 - g2); cl = np.maximum(cl, g2)
        z = smooth(cv2.dilate(arm0, np.ones((25, 25))) * (YY > 350) * (YY < 570), 9)[..., None]; r = r * (1 - z) + soften(r, np.maximum(cl, 1e-3), 17, 1.) * z # the tee's own sleeve seam goes
    if it.get('collar'):
        e = body_edges(ba * (YY < ns + 12), 150, ns + 10); q = np.clip(XX - e[:, :1] + 6, 0, 1) * np.clip(e[:, 1:] + 6 - XX, 0, 1) * ramp(YY, ns - 40, ns - 38) * (YY < ns + 26); r = np.where(((q > .5) & (cl < .5))[..., None], med * (.86 + .16 * ramp(cv2.distanceTransform((q > .5).astype(np.uint8), 2, 5), 0, 18))[..., None], r); r = r * (1 - .2 * np.exp(-((YY - ns - 4) / 1.5) ** 2) * (q > 0))[..., None]; cl = np.maximum(cl, q)
    if n.startswith('robe'):
        fr, fa = front(g, n, 0); y1 = box(fa)[1]; y0 = hem - 90; J, N = hips(g); t = np.clip((YY - y0) / (y1 - y0), 0, 1); c = (J[:, :1] + J[:, 1:]) / 2; c = np.where(YY < 700, J[700].mean(), c) * .5 + J[750].mean() * .5; te = body_edges(np.maximum(cl, arm) * (YY > 480) * (YY < hem), 490, hem - 6); w0 = te[int(y0)]; t2 = t ** .8; c = (w0.mean()) * (1 - t2) + c * t2; w = (w0[1] - w0[0] + 6) * (1 - t2) + ((250 if g == 'm' else 240) if n == 'robe_l' else (228 if g == 'm' else 226)) * t2; q = np.clip(XX - c + w / 2, 0, 1) * np.clip(c + w / 2 - XX, 0, 1) * (YY > y0) * (1 - ramp(YY, y1 - 1, y1)); u = (XX - c) / w; sh = (.82 + .2 * np.cos(np.clip(u, -.5, .5) * np.pi) ** .6) * (1 + .035 * np.sin(u * 34 + YY * .004) * t); keep = np.maximum(arm, sleeve); q = q * (1 - (keep > .5)); r = np.where((q > .5)[..., None], med * sh[..., None], r); cl = np.maximum(cl, q); belt = np.exp(-((YY - hem + 74) / 13) ** 6) * (1 - (keep > .5)) * (cl > .5); r = r * (1 - .20 * belt)[..., None]
    s = arm * (arm > cl); ga = np.maximum(cl, arm); return put(ga, r, 1., s, np.maximum(ga, kill))
# ---- shoes ----
@lru_cache(None)
def sneaker(g, v): r, a, p = art(g, 'skinny', v); q = p[2] * (YY > 1318) * (1 - ramp(r[..., 0] - r[..., 2], 34, 50)); return r, tidy(q, .3)
def shoe_turn(g, it, n, v):
    r, a = sneaker(g, v); body, ba, _ = nude(g, v); med = np.median(r[a > .9], axis=0); s = np.zeros_like(a); y0 = 1322; sty = it.get('style', 'low')
    if v == 'k': a = np.where(np.abs(XX - CX) < 200, a, 0)
    if sty in ('boot', 'high'): h = 1262 if sty == 'boot' else 1296; q = cv2.dilate(ba, np.ones((1, 15))) * ramp(YY, h - 1, h + 1) * (YY < 1365); q = smooth(q, .8); d = cv2.distanceTransform((q > .5).astype(np.uint8), 2, 5); r = np.where(((q > .5) & (a < .5))[..., None], med * (.80 + .2 * ramp(d, 0, 18))[..., None], r); a = np.maximum(a, q)
    if sty in ('open', 'flat'): # the foot shows above a sole or a low edge
        line = 1436 if sty == 'open' else 1408; k = 1 - ramp(YY, line - 2, line + 1); s = a * k; sk = np.array(MAN[g]['skin'], np.float32) * .95; l = np.clip((r @ LUM) / np.median((r @ LUM)[a > .9]), .72, 1.05); l = smooth(l, 9); r = np.where((s > .5)[..., None], sk * l[..., None], r)
        if sty == 'open': st = np.exp(-(((XX - CX + (55 if v == 'l' else 0)) * .5 + (YY - 1398)) / 9) ** 4) * a if v == 'l' else np.exp(-((YY - 1400) / 7) ** 4) * a * 0; s = s * (1 - st); r = np.where((st > .5)[..., None], med * .95, r)
    t = np.ones_like(a) - s
    if it.get('keep') == 'white': w = np.maximum(ramp(YY, 1430, 1433), (ramp(XX, 236, 226) if v == 'l' else 0)); t = t * (1 - w); r = r * (1 - .35 * np.exp(-((YY - 1436) / 1.8) ** 2))[..., None]
    return r, np.maximum(a, 0), s, t, np.ones_like(a)
# ---- hair and hats ----
def strands(g, n, tone=1.): # the front hair's own strands, long enough to cover the back of the head
    fr, fa = front(g, n, 0); y0, y1, x0, x1 = box(fa); col = fa[y0:y1, x0:x1]; h = 24; best = None
    top = np.array([np.nonzero(col[:, i] > .8)[0][:1].tolist() or [0] for i in range(col.shape[1])]).ravel(); return fr, fa, (y0, y1, x0, x1), top
def hair_turn(g, it, n, v):
    fr, fa, (y0, y1, x0, x1), _ = strands(g, n); r, a, _ = nude(g, v); kind = it.get('turn', 'short'); H = B[g]['head']; T = TOPY[g]; nape = 236 if g == 'm' else 244; ear = 172 if g == 'm' else 186
    skull = a * (YY < nape + 20); med = np.median(fr[fa > .9], axis=0); th = max(3, min(46, T - y0)); long_ = kind in ('long', 'curls'); by = y1 - 8 if long_ or kind == 'braids' else nape
    if v == 'k':
        cx = CX; e = body_edges(skull, T + 2, nape); hw = (e[:, 1] - e[:, 0]) / 2; wide = (x1 - x0) / 2
        base = cv2.dilate((skull > .5).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * min(th, 14) + 1,) * 2)).astype(np.float32); ears = (np.abs(XX - cx) < (84 if g == 'm' else 80)); bot = nape - 6 - 26 * (1 - np.sqrt(np.clip(1 - ((XX - cx) / 82) ** 2, 0, 1))); m = base * ears * (YY < bot); m = cv2.morphologyEx(m.astype(np.float32), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (41, 41))); m = np.maximum(m, (fa > .5) * (YY < (ear if not long_ else 9999)) * 1.)
        if long_ or kind == 'braids': # everything between the front hair's outer edges, down to its ends
            E = body_edges(fa, y0 + 2, y1 - 2); q = (XX > E[:, :1]) * (XX < E[:, 1:]) * (YY > y0) * (YY < y1 - 10 + 9 * np.sin(XX * .21) + 5 * np.sin(XX * .53)); m = np.maximum(m, q)
    else:
        e = body_edges(skull, T + 2, nape); fx = 262 if g == 'm' else 262; line = (74 if g == 'm' else 98); hair_l = e[:, :1] + np.interp(YY[:, :1], [T, line, line + 18, ear - 26, ear + 6, nape], [0, 4, 46, 92, 124, 128]) # hairline: forehead, temple, over the ear, nape
        tk = min(th, 34) if kind != 'round' else 34; k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * int(tk * (.5 if kind != 'round' else .9)) + 1, 2 * int(tk) + 1)); base = cv2.dilate((skull > .5).astype(np.uint8), k).astype(np.float32); m = base * ((XX > hair_l) | (YY < line)) * (YY < nape - 4); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (41, 41)))
        if long_ or kind == 'braids':
            cxs = 392 if g == 'm' else 398; w = np.interp(YY, [ear - 40, ear + 40, by], [84, 80, 62 if kind != 'curls' else 92]); q = (XX > np.interp(YY, [ear - 60, ear - 20, ear + 30, by], [322, 334, 344, 352 if kind != 'curls' else 334])) * (XX < cxs + np.interp(YY, [ear - 40, ear + 40, by - 40, by], [84, 82, 84 if kind != 'curls' else 104, 60])) * (YY > ear - 60) * (YY < by + 6 * np.sin(XX * .2)); m = np.maximum(m, q)
    m = m.astype(np.float32)
    def ball(x, y, rx, ry): return ((((XX - x) / rx) ** 2 + ((YY - y) / ry) ** 2) < 1).astype(np.float32)
    add = np.zeros_like(m)
    if kind == 'buns': add = np.maximum(ball(CX - 74, T + 2, 40, 38), ball(CX + 74, T + 2, 40, 38)) if v == 'k' else ball(384, T - 2, 41, 39)
    if kind == 'bun': add = ball(CX if v == 'k' else 430, T + (-14 if it.get('high') else 26), 36, 33)
    if kind == 'pony': add = np.maximum(ball(CX if v == 'k' else 446, T + 34, 26, 24), ((np.abs(XX - (CX + 5 * np.sin(YY * .03) if v == 'k' else 462 + 26 * np.sin((YY - T) / 190 * 1.6))) < (38 if it.get('coil') else 30) - 18 * ramp(YY, max(y1, T + 260) - 80, max(y1, T + 260))) * (YY > T + 34) * (YY < max(y1, T + 260))).astype(np.float32))
    al = smooth(np.maximum(m, add), 1.1); al = np.where(al > .5, np.minimum(1, (al - .5) * 6 + .5), al * 1.0) * (al > .12)
    # paint: strands flowing down and round, light on the crown, dark at the edges and the nape
    d = cv2.distanceTransform((np.maximum(m, add) > .5).astype(np.uint8), 2, 5); rng = np.random.default_rng(7); no = lambda sx, sy: cv2.GaussianBlur(rng.standard_normal((1500, 700)).astype(np.float32), (0, 0), sigmaX=sx, sigmaY=sy)
    cx = CX if v == 'k' else 392; rr = np.hypot((XX - cx), (YY - T - 26) * .9); tex = no(1.1, 26); tex = tex / tex.std(); an = np.arctan2(YY - T - 20, XX - cx); pol = cv2.remap(tex, ((an / np.pi * 260 + 350) % 699).astype(np.float32), (rr * 1.0 + 200).astype(np.float32), 1); w = ramp(YY, ear - 10, ear + 60); st = pol * (1 - w) + tex * w
    if kind in ('round', 'curls') or it.get('coil'): z = no(3.2, 3.2); st = z / z.std() * 1.5
    if it.get('stub'): z = no(.9, 2); st = z / z.std() * .8
    sh = (.70 + .30 * ramp(d, 0, 22)) * (1 + .055 * st) * (1.10 - .16 * ramp(YY, T, nape + 60)); sh = sh * (1 - .15 * np.exp(-(cv2.distanceTransform((add > .5).astype(np.uint8), 2, 5) - 1) ** 2 / 30) * (add > .5)); c = med[None, None] * sh[..., None]
    if kind == 'braids':
        u1 = XX + 2.2 * np.sin(YY * .045 + np.floor(XX / 15) * 1.7); u2 = an * 46; rope = lambda u: np.abs(np.sin(u / 15 * np.pi)) ** .55; z = rope(u2) * (1 - w) + rope(u1) * w; tw = 1 + .07 * np.sin(YY * .55 + XX * .42); c = c * ((.50 + .56 * z) * tw)[..., None]
    if it.get('stub'): al = al * ramp(nape + 2 - YY, 0, 46)
    return put(al, c, 1.)
def beard_side(g, n): # side only: the jaw in front of the ear
    r, a, _ = nude(g, 'l'); e = body_edges(a * (YY < 262), 60, 255); full = n == 'full'; lo = 262 if full else 252; L = e[:, :1] + np.interp(YY[:, :1], [150, 188, 199, 206, 222, 262], [104, 62, 22, 30, 4, 2]); R = e[:, :1] + np.interp(YY[:, :1], [150, 200, 240, 262], [118, 112, 74, 40]); m = ((XX > L) & (XX < R) & (YY > 150) & (YY < lo)).astype(np.float32) * cv2.dilate(a, np.ones((9, 9) if full else (1, 1))); m = smooth(m, 2.2)
    fr, fa = front(g, n, 0); med = np.median(fr[fa > .6], axis=0); z = np.random.default_rng(3).standard_normal((1500, 700)).astype(np.float32); z = smooth(z, .9); return put(m * (1 if full else .88), med[None, None] * (1 + .07 * z / z.std())[..., None], 1.)
def hat_turn(g, n, v):
    fr, fa = front(g, n, 0); y0, y1, x0, x1 = box(fa); med = np.median(fr[fa > .9], axis=0)
    if n == 'hat_sauna':
        if v == 'k': return put(fa, soften(fr, fa, 10, .8), 1.)
        k = .98; q = cv2.warpAffine(premul(fr, fa), np.float32([[k, 0, 362 - CX * k], [0, 1, 0]]), (700, 1500)); r, a = unpre(q); return put(a, soften(r, a, 10, .8), 1.)
    T = TOPY[g]; line = (112 if g == 'm' else 132); a = nude(g, v)[1] * (YY < line + 40); cx = CX if v == 'k' else 368; w = 90 if v == 'k' else 100; top_ = T - 14; dome = ((np.abs((XX - cx) / w) ** 2.4 + np.abs(np.minimum(YY - line, 0) / (line - top_)) ** 2.4) < 1) & (YY < line + (10 if v == 'l' else 14)); m = smooth(dome.astype(np.float32), 1); d = cv2.distanceTransform(dome.astype(np.uint8), 2, 5); r = med[None, None] * ((.72 + .30 * ramp(d, 0, 34)) * (1 - .16 * np.exp(-((XX - cx) / 1.4) ** 2) * (YY < line - 6)) * (1 - .14 * np.exp(-((YY - line + 4) / 1.5) ** 2)))[..., None]
    if v == 'k': hole = (((XX - cx) / 30) ** 2 + ((YY - line - 2) / 20) ** 2 < 1) & (YY < line + 3); m = m * (1 - smooth(hole.astype(np.float32), 1))
    else: fl = 'flat' in n; L = 182 if fl else 190; t = np.clip((cx - 62 - XX) / (cx - 62 - L), 0, 1); yb = line - 3 + (4 if fl else 20) * t ** 2; b = (XX > L) & (XX < cx - 50) & (np.abs(YY - yb) < 6.5 - 3 * t); bs = smooth(b.astype(np.float32), .8); r = np.where((bs > m)[..., None], med * .82, r); m = np.maximum(m, bs)
    return put(m, r, 1.)
def small(g, it, n, v): # what sits on the arms and face, seen from behind or the side
    R = it['rule']; slot = it['slot']
    if v == 'k':
        if slot in ('eyes', 'lips', 'lash', 'neck'): return None
        return ('copy',)
    r, a, arm = nude(g, 'l'); ex, ey = (372, 192) if g == 'm' else (383, 212); rgb, al = png(os.path.join(SRC, it['file'])) if it.get('file') else (None, None)
    row = lambda y: runs(arm[y])[0]
    if slot == 'ear': h = halves(rgb, al)[0]; return plain(*spot(*h, 'l', ex, ey - (2 if it['hang'] else 0), it['width'], None, 0, (.5, .04 if it['hang'] else .5)))
    if slot == 'watch': y = 716; q = row(y); w = q[1] - q[0]; r2, k = spot(rgb, al, 'l', (q[0] + q[1]) / 2, y, al.shape[1] / al.shape[0] * (w + 12), None, 82, (.5, .5)); return plain(r2, k * cv2.dilate(arm, np.ones((5, 5))))
    if slot == 'wrist': y = 716; q = row(y); H0 = al.shape[0]; al = al * ramp(np.arange(H0, dtype=np.float32)[:, None], H0 * .30, H0 * .42); r2, k = spot(rgb, al, 'l', (q[0] + q[1]) / 2, y - 3, q[1] - q[0] + 7, None, 8, (.5, .55)); return plain(r2, k * cv2.dilate(arm, np.ones((7, 7))), 1. if it.get('tint') else 0.)
    if slot == 'glove':
        cut = 9999 if it['full'] else 828; m = arm * (YY > 728 - it['cuff']) * (1 - ramp(YY, cut - 1, cut + 1)); med = np.median(rgb[al > .9], axis=0); l = r @ LUM; s = np.clip(l / np.median(l[m > .9]), .55, 1.2); c = med * s[..., None]; h1, h0 = halves(rgb, al)[0]; h0 = h0[::-1, ::-1]; h1 = h1[::-1, ::-1]; q = row(740); pr, pa = spot(h1, h0, 'l', (q[0] + q[1]) / 2 - 4, 728 - it['cuff'], (q[1] - q[0]) * 1.55, 102 + it['cuff'] if not it['full'] else 170, 6, (.5, 0)); c = c * (1 - pa[..., None]) + pr * (.6 + .4 * s[..., None]) * pa[..., None]; m = m * (pa if it['web'] else 1); return plain(c, m, 1.)
    if slot == 'band': e = body_edges(a * (YY < 200), 60, 190); y = 92 if g == 'm' else 114; h = 15; t = XX - e[:, :1]; yc = y + 10 * np.sin(np.clip((XX - 260) / 190, 0, 1) * np.pi * .5); m = (np.abs(YY - yc) < h) * (XX > e[:, :1] - 5) * (XX < e[:, 1:] + 5); m = smooth(m.astype(np.float32), .9); med = np.median(rgb[al > .9], axis=0); z = np.random.default_rng(5).standard_normal((1500, 700)).astype(np.float32); return put(m, med[None, None] * ((1 + .06 * z) * (1.05 - .3 * np.abs(YY - yc) / h))[..., None], 1.)
    if slot == 'neck': # hangs in front of the chest
        w = 26; e = body_edges(a, 300, 600); y0 = B[g]['sl']['NS'][1] + 6; med = np.median(rgb[al > .9], axis=0); y1 = y0 + (92 if 'pendant' not in it['id'] else 74); t = np.clip((YY - y0) / (y1 - y0), 0, 1); xc = (352 if g == 'm' else 358) * (1 - t) ** 1.3 + (e[int(y1), 0] + 8) * (1 - (1 - t) ** 1.3); th = 3.4 if 'pendant' not in it['id'] else 1.2; m = (np.hypot(XX - xc, 0) < th * (1 + 1.2 * (1 - t))) * (YY > y0) * (YY < y1); c = med[None, None] * (1 + .25 * np.sin(YY * .9))[..., None]; m = smooth(m.astype(np.float32), .7)
        if 'pendant' in it['id']: k = np.abs(XX - e[int(y1), 0] - 7) / 5 + np.abs(YY - y1 - 6) / 9 < 1; m = np.maximum(m, smooth(k.astype(np.float32), .6)); c = np.where(k[..., None], np.float32([205, 208, 214]), c)
        return put(m, c, 0.)
    return None
STY = {'boot': 'boot', 'hitop': 'high', 'flip': 'open', 'sandal': 'open', 'heel': 'flat', 'x_chelsea_ankle_boots': 'boot', 'x_hiking_boots': 'boot', 'x_canvas_high_tops': 'high', 'x_ballet_flats': 'flat', 'x_slip_on_loafers': 'low'}
def piece(D, it, n, src=None):
    global SRC
    if src: SRC = src
    EXTRA.clear(); EXTRA.update(D['man'])
    for g in it.get('only', 'mf'):
        for v in 'kl':
            s = it['slot']; L = None
            if s == 'bot': L = (bottom_back if v == 'k' else bottom_side)(g, it, n)
            elif s == 'top': L = (top_back if v == 'k' else top_side)(g, {**it, **({'collar': 1} if 'jacket' in n else {})}, n)
            elif s == 'shoe': L = shoe_turn(g, {**it, 'style': STY.get(n.replace('shoe_', ''), 'low')}, n, v)
            elif s == 'hair': L = hair_turn(g, it, n, v)
            elif s == 'hat': L = hat_turn(g, n, v)
            elif s == 'beard': L = beard_side(g, n) if v == 'l' else None
            else: L = small(g, it, n, v)
            if L is None: continue
            if isinstance(L[0], str):
                x, y, w, h = D['man'][g]['b'][n]; a = Image.open(f'{AV}/{g}b_{n}.webp').convert('RGB'); m = Image.open(f'{AV}/{g}b_{n}_m.webp').convert('L'); R = np.zeros((1500, 700, 3), np.float32); R[y:y+h, x:x+w] = np.asarray(a, np.float32); q = np.asarray(m, np.float32) / 255; P = [np.zeros((1500, 700), np.float32) for _ in range(4)]
                for i in range(4): P[i][y:y+h, x:x+w] = q[i*h:(i+1)*h]
                L = [flip(R)] + [flip(p) for p in P]
            t = L[3] * L[1] * L[4]
            if it.get('tint') and (t > .8).any(): # same grey as the front piece, so the colour matches all the way round
                want = D['ref'].get(g, {}).get(n) or MAN[g]['ref'].get(n); have = float(np.median((L[0] @ LUM)[t > .8])); f = L[3][..., None]; L = (L[0] * (1 - f) + L[0] * (want / have) * f, *L[1:])
            if (np.minimum(L[1], L[4]) > .02).any(): save(D['man'], g, v, n, *L, q=82)
OLD = [dict(slot='bot', n='shorts', rule='shorts', back='basketball_shorts', plain=1), dict(slot='bot', n='joggers', rule='pants', back='baggy_jeans', plain=1), dict(slot='bot', n='leggings', rule='pants', back='slim_jeans', plain=1, only='f'), dict(slot='bot', n='skirt', rule='skirt', back='mirror', only='f')] + \
 [dict(slot='bot', n='jeans_' + a, rule='pants', back=b + '_jeans') for a, b in (('skinny', 'slim'), ('straight', 'straight'), ('tapered', 'tapered'), ('wide', 'baggy'))] + \
 [dict(slot='top', n='tee', use='ss'), dict(slot='top', n='tank', use='tk'), dict(slot='top', n='hoodie', use='sl'), dict(slot='top', n='robe_s', use='sl'), dict(slot='top', n='robe_l', use='sl')] + \
 [dict(slot='shoe', n='shoe_' + s, only='f' if s == 'heel' else 'mf') for s in 'sneaker flip boot clog hitop low runner sandal heel'.split()] + [dict(slot='hat', n='hat_' + s) for s in ('cap', 'flat', 'sauna')] + [dict(slot='beard', n=s, only='m') for s in ('boxed', 'full')] + \
 [dict(slot='hair', n=n, turn=t, only=o, **k) for n, t, o, k in (('fade', 'short', 'mf', {'stub': 1}), ('curltop', 'short', 'mf', {'coil': 1}), ('locs', 'braids', 'mf', {}), ('spiky', 'short', 'm', {}), ('sidepart', 'short', 'm', {}), ('fringe', 'short', 'mf', {}), ('manbun', 'bun', 'm', {}), ('wavy', 'long', 'f', {}), ('ponytail', 'pony', 'f', {}), ('straight', 'long', 'f', {}), ('gymbun', 'bun', 'f', {'high': 1}), ('braids', 'braids', 'f', {}), ('bob', 'long', 'f', {}), ('curls', 'curls', 'f', {}))]
def base(D, src):
    """the bodies, the pieces that were in the app before packs, and how each build changes the side view"""
    global SRC; SRC = src
    for g in 'mf':
        for v in 'kl':
            r, a, _ = nude(g, v); face = np.zeros_like(a)
            if v == 'l': raw = art(g, 'lean', 'l'); hd = (YY < 250) * (YY > 60) * raw[1]; q0 = smooth(raw[0], .8); ed = cv2.distanceTransform((raw[1] > .5).astype(np.uint8), 2, 5) > 3; face = hd * (1 - ramp(q0[..., 0] - q0[..., 2], 48, 78)) * ed * (XX < 360); face = smooth(cv2.dilate(face, np.ones((3, 3))), .8); r = r * (1 - face[..., None]) + raw[0] * face[..., None]
            save(D['man'], g, v, 'base', r, a, 1 - face, np.zeros_like(a), np.ones_like(a))
        E = {b: body_edges(art(g, b, 'l')[1] * (YY > 262) * (YY < 1330), 300, 1325) for b in FIG}; e0 = E['lean']; w, h = 117, 251
        for b in ('skinny', 'athletic', 'heavy'):
            e = E[b]; k = (e[:, 1] - e[:, 0]) / (e0[:, 1] - e0[:, 0]); c, c0 = e.mean(1), e0.mean(1); yy = np.arange(1500.); leg = np.interp(yy, [700, 860], [0, 1])
            lk = {'skinny': .96, 'athletic': 1.08, 'heavy': 1.30}[b]; ank = np.interp(yy, [1150, 1340], [lk, 1 + (lk - 1) * .35]); k = k * (1 - leg) + ank * leg
            if b == 'athletic': k = np.where(yy < 800, 1 + (k - 1) * .55, k) # his picture wears a thick hoodie
            c = c * (1 - leg) + (c0 + (np.interp(yy, [860, 1340], [6, 0]) if b == 'heavy' else 0)) * leg; nk = np.interp(yy, [215, 300], [0, 1]); k = 1 + (k - 1) * nk; c = c0 + (c - c0) * nk; sm = lambda z: np.convolve(np.pad(z, 45, 'edge'), np.ones(91) / 91, 'valid'); k, c = sm(k), sm(c); c0 = sm(c0)
            gx = np.arange(w) * 6.; gy = np.clip(np.arange(h) * 6, 0, 1499); d = np.zeros((h, w, 3)); d[..., 0] = ((c0[gy][:, None] + (gx[None] - c[gy][:, None]) / k[gy][:, None]) - gx[None]) * 200; d[..., 2] = 1e4; np.clip(d, -32000, 32000).astype('<i2').tofile(f'{AV}/{g}_l_{b}.bin'); D['man'].setdefault(g, {}).setdefault('sl', {})[b] = [w, h, 6]
    for it in OLD: it = {'tint': 1, 'only': 'mf', **it}; piece(D, it, it['n'], src); print('+', end='', flush=True)
