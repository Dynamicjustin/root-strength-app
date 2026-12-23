// Height map of a half ring packed with charcoal. Usage: ember_gauge OUT.raw  -> float32 W*H*5 (height, piece id, piece heat, grain, cover)
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define SS 8.0f
#define W 2560
#define H 1600
#define CX 160.0f
#define CY 172.0f
#define R 128.0f
#define HB 16.0f
typedef struct { float x, y, z, r, heat, ax, ay; int n; float p[18][4]; float id; } Ch;
static unsigned long long s = 88172645463325252ULL; static float U() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return (s >> 40) / 16777216.0f; }
static float hsh(int x, int y, int z) { unsigned h = x * 374761393u + y * 668265263u + z * 2147483647u; h = (h ^ (h >> 13)) * 1274126177u; return ((h ^ (h >> 16)) & 0xffffff) / 16777215.0f; }
static float vn(float x, float y, int z) { int i = floorf(x), j = floorf(y); float f = x - i, g = y - j; f = f * f * f * (f * (f * 6 - 15) + 10); g = g * g * g * (g * (g * 6 - 15) + 10); float a = hsh(i, j, z), b = hsh(i + 1, j, z), c = hsh(i, j + 1, z), d = hsh(i + 1, j + 1, z); return a + (b - a) * f + (c - a) * g + (a - b - c + d) * f * g; }
static float fb(float x, float y, int z, int o) { float v = 0, a = .5, t = 0; for (int i = 0; i < o; i++) { v += a * vn(x, y, z + i * 7); t += a; a *= .55; float q = x * 1.6f - y * 1.2f; y = x * 1.2f + y * 1.6f; x = q; } return v / t; }
static Ch C[1400]; static int N;
static void add(float ang, float v, float r, float z) {
  Ch *c = &C[N++]; float rr = R + v; c->x = CX + cosf(ang) * rr; c->y = CY + sinf(ang) * rr; c->z = z; c->r = r; c->heat = U(); c->id = N; c->n = 18; float t = U() * 6.283f, el = 1.0f + U() * .55f; c->ax = cosf(t); c->ay = sinf(t);
  for (int i = 0; i < 18; i++) { float nz = i < 8 ? .35f + .65f * U() : i < 14 ? U() * .5f - .25f : -.3f - .7f * U(), a = U() * 6.283f, q = sqrtf(1 - nz * nz), lx = cosf(a) * q, ly = sinf(a) * q, d = r * (.72f + .3f * U()) * sqrtf(lx * lx * el * el + (ly * ly + nz * nz) / el); c->p[i][0] = lx * c->ax - ly * c->ay; c->p[i][1] = lx * c->ay + ly * c->ax; c->p[i][2] = nz; c->p[i][3] = d; }
}
int main(int ac, char **av) {
  float PI = 3.14159265f; int i, k;
  for (i = 0; i < 520; i++) add(PI + (i + U()) / 520 * (PI + .26f) - .13f, (U() * 2 - 1) * (HB - 3), 2.0f + 1.6f * U(), -5 + 3 * U());
  for (i = 0; i < 230; i++) add(PI + (i + U()) / 230 * (PI + .26f) - .13f, (U() * 2 - 1) * (HB - 5), 4.0f + 2.0f * U(), -3 + 3.5f * U());
  for (i = 0; i < 74; i++) add(PI + (i + .3f + .4f * U()) / 74 * (PI + .26f) - .13f, ((i % 3) - 1) * 8.4f + (U() * 2 - 1) * 2.6f, 6.0f + 2.6f * U(), -1 + 3 * U());
  float *o = calloc((size_t)W * H * 5, 4);
  #pragma omp parallel for schedule(dynamic, 8) private(i, k)
  for (int py = 0; py < H; py++) for (int px = 0; px < W; px++) {
    float x = (px + .5f) / SS, y = (py + .5f) / SS, dx = x - CX, dy = y - CY, rr = sqrtf(dx * dx + dy * dy), D = dy <= 0 ? fabsf(rr - R) : hypotf(fabsf(dx) - R, dy); if (D > HB + 9) continue;
    float wx = (fb(x * .9f, y * .9f, 3, 3) - .5f) * 1.3f, wy = (fb(x * .9f, y * .9f, 31, 3) - .5f) * 1.3f, best = -99, id = 0, ht = 0, gr = 0, X = x + wx, Y = y + wy;
    for (i = 0; i < N; i++) { Ch *c = &C[i]; float ux = X - c->x, uy = Y - c->y; if (ux * ux + uy * uy > c->r * c->r * 4) continue; float f = 1e9, b = -1e9; int ok = 1;
      for (k = 0; k < c->n; k++) { float *p = c->p[k], m = p[3] - p[0] * ux - p[1] * uy; if (p[2] > .04f) { float z = m / p[2]; if (z < f) f = z; } else if (p[2] < -.04f) { float z = m / p[2]; if (z > b) b = z; } else if (m < 0) { ok = 0; break; } }
      if (!ok || f < b) continue; float lu = ux * c->ax + uy * c->ay, lv = -ux * c->ay + uy * c->ax, g = fb(lu * .55f + c->id * 13, lv * 3.1f, 60, 4), z = c->z + f + (g - .5f) * .75f + (fb(x * 2.4f, y * 2.4f, 90, 5) - .5f) * 1.1f;
      if (z > best) { best = z; id = c->id; ht = c->heat; gr = g; } }
    float *q = o + ((size_t)py * W + px) * 5; float fl = -7 + 2 * fb(x, y, 120, 4), in = D < HB + 2;
    if (best < -90 && in) { best = fl; id = 0; ht = 1; gr = .5; } if (best > -90) { q[0] = best; q[1] = id; q[2] = ht; q[3] = gr; q[4] = 1; } else q[0] = -9;
  }
  FILE *f = fopen(av[1], "wb"); fwrite(o, 4, (size_t)W * H * 5, f); fclose(f); return 0;
}
