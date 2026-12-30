#!/usr/bin/env python3
"""The same coals as the sauna gauge (ember_gauge.c + ember_gauge.py), but as a full bed for the Sauna button on Home: sauna/bed_coal.webp + sauna/bed_heat.webp + sauna/bed_lit.webp"""
import os
T = os.path.dirname(os.path.abspath(__file__))
def R(s, a, b):
    assert s.count(a) >= 1, a; return s.replace(a, b)
c = open(T + '/ember_gauge.c').read()
c = R(R(c, '#define W 2560', '#define W 1536'), '#define H 1600', '#define H 1216')          # 192 x 152 units
c = R(c, 'float rr = R + v; c->x = CX + cosf(ang) * rr; c->y = CY + sinf(ang) * rr;', 'c->x = ang; c->y = v;')
a = c.index('  for (i = 0; i < 520'); b = c.index('  float *o = calloc')
c = c[:a] + '''  for (i = 0; i < 1150; i++) add(U() * 208 - 8, U() * 168 - 8, 2.2f + 1.8f * U(), -5 + 3 * U());
  for (i = 0; i < 420; i++) add(U() * 208 - 8, U() * 168 - 8, 4.4f + 2.4f * U(), -3 + 3.5f * U());
  for (i = 0; i < 15 * 12; i++) add((i % 15) * 14.f + (U() * 2 - 1) * 4.6f, (i / 15) * 14.f + (U() * 2 - 1) * 4.6f, 7.0f + 3.4f * U(), -1 + 3.4f * U());
''' + c[b:]
c = R(c, 'static Ch C[1400]', 'static Ch C[2400]'); c = R(c, 'D = dy <= 0 ? fabsf(rr - R) : hypotf(fabsf(dx) - R, dy);', 'D = 0; (void)rr;')
open('/tmp/ember_tile.c', 'w').write(c)
p = open(T + '/ember_gauge.py').read()
p = R(p, "T + '/ember_gauge.c'", "'/tmp/ember_tile.c'"); p = R(p, 'W, H, S = 2560, 1600, 8.', 'W, H, S = 1536, 1216, 8.')
p = R(p, 'D = np.abs(sd)', 'D = sd * 0'); p = R(p, 'if True:\n    d = (D - 19.2)', 'if False:\n    d = (D - 19.2)')
p = R(p, "sv('coal', np.dstack([u8(g(cold)), u8(al)]), 88)", "sv('bed_coal', u8(g(cold)), 84)"); p = R(p, "sv('heat'", "sv('bed_heat'"); p = R(p, "]), 90)", "]), 84)"); p = R(p, "sv('lit', np.dstack([u8(lit), u8(al)]), 88)", "sv('bed_lit', u8(lit), 80)")
exec(compile(p.split("if __name__ ==")[0], 'ember_tile', 'exec'), {'__file__': T + '/ember_gauge.py', '__name__': 'tile'})
