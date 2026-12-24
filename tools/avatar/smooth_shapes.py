"""Takes the noise out of the body shapes inside the body, so seams, zips and stripes stay straight on every build.
The outline (where the shape matters) is kept as it was. Run once on new shapes: python3 tools/avatar/smooth_shapes.py"""
from rig import *
for g in 'mf':
    base = blank('b')
    for n in ('base', 'jeans_straight', 'tee'): base = over(base, load(g, 'b', n))
    A = cv2.copyMakeBorder(base[1], 0, 6, 0, 2, cv2.BORDER_CONSTANT, value=0)
    for b in MAN[g]['s']:
        w, h, s = MAN[g]['s'][b]; f = np.fromfile(f'{AV}/{g}_{b}.bin', '<i2').reshape(h, w, 3).astype(np.float32); D = f[..., :2] / 200
        # where this build's own outline falls on the grid
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32) * s; src = cv2.remap(A, xx + D[..., 0], yy + D[..., 1], 1); ins = (src > .5).astype(np.uint8); d = cv2.distanceTransform(np.pad(ins, 1), 2, 5)[1:-1, 1:-1]
        hold = (d <= 1.6) | (ins == 0); q = D.copy(); k = cv2.GaussianBlur(D, (0, 0), 1.2); q[~hold] = k[~hold]
        for _ in range(900): m = (np.roll(q, 1, 0) + np.roll(q, -1, 0) + np.roll(q, 1, 1) + np.roll(q, -1, 1)) / 4; q[~hold] = m[~hold]
        q = cv2.GaussianBlur(q, (0, 0), .8) * .6 + q * .4; head = np.clip((yy - 235) / 60, 0, 1)[..., None]; q = D * (1 - head) + q * head
        gain = cv2.GaussianBlur(f[..., 2], (0, 0), 1.6); f[..., 2] = f[..., 2] * (1 - head[..., 0]) + gain * head[..., 0]; f[..., :2] = q * 200; np.clip(np.round(f), -32768, 32767).astype('<i2').tofile(f'{AV}/{g}_{b}.bin'); print(g, b)
