#!/usr/bin/env python3
"""Adds a pack of avatar pictures to the wardrobe.

  python3 tools/import_avatar.py ASSET_FOLDER tools/packs/avatar_NAME.json [--front | --turn | --bodies] [id id ...]

The JSON is a list, one entry per picture (copy an older pack as a pattern):
  id, file, name    slot  where it goes: bot top shoe hair eyes lips lash ear watch glove neck wrist ring band
  rule              how it is placed; the rules live in tools/avatar/fit.py (front) and tools/avatar/turn.py (back and sides)
  tint              which colour the member picks for it (left out = it keeps its own colours)
  group             Jeans, Pants, Shorts or Skirts      only  'm' or 'f'
  back              which turnaround garment gives it a back and sides, or 'mirror'
--bodies redraws the back and side bodies and the older clothes' back and sides. Only the ids named are redone; with none, the whole pack. Then run tools/build.py. Needs numpy, OpenCV and Pillow."""
import base64, glob, io, json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'avatar'))
from fit import *
OUT = os.path.join(ROOT, 'packs', 'avatar.js'); args = [a for a in sys.argv[1:] if a[0] != '-']; SRC, PACK = args[:2]; WANT = set(args[2:])
JS = 'window.RS_AV_PACKS = '
D = json.loads(open(OUT, encoding='utf-8').read().split(JS, 1)[1].rstrip().rstrip(';')) if os.path.exists(OUT) else {'man': {}, 'ref': {}, 'items': [], 'th': {}}
def tintmask(it, rgb, a): # what takes the member's colour. Strong colours and, on canvas shoes, the white parts stay
    t = np.ones_like(a); l = rgb @ LUM; sat = rgb.max(2) - rgb.min(2)
    if it['rule'] == 'shoes': t *= 1 - ramp(sat, 26, 46)
    if it.get('keep') == 'white': t *= 1 - ramp(l, 128, 160)
    return t
def layers(it, g):
    rgb, a = png(os.path.join(SRC, it['file'])); R = it['rule']; ref = None; own = None; tin = 1. if it.get('tint') else 0.; i = 0 if g == 'm' else 1
    if it['id'].endswith('_skort') or it['id'].endswith('_shorts') and 'turn' in it['file'] or it['file'].startswith('turnarounds'): b = np.nonzero(a > .3); a = a[b[0].min():b[0].max()+1, b[1].min():b[1].max()+1]; rgb = rgb[b[0].min():b[0].max()+1, b[1].min():b[1].max()+1]
    out = {}
    if R in ('pants', 'shorts', 'skirt'): r, k = bottom(g, rgb, a, R, it.get('hem'), it.get('wide', 1.0)); out['b'] = under(g, 'b', r, k, shorts_region(g))
    elif R == 'top': out = {v: top(g, v, rgb, a, it) for v in 'bh'}
    elif R == 'shoes':
        t = tintmask(it, rgb, a); C, M, s, tt, al = shoes(g, rgb, a, 1, it.get('open')); q = tintmask(it, C, al); out['b'] = (C, M, s, tt * q, al)
    elif R == 'hair': out = {v: plain(*hair(g, v, rgb, a, it['width'], it.get('line'), it.get('mid', .5)), 1.) for v in 'bh'}
    elif R == 'eyes':
        for v in 'bh': out[v], ref, c = eyes(g, v, rgb, a)
        own = '#%02X%02X%02X' % tuple(int(x) for x in np.clip(c * 1.0, 0, 255))
    elif R == 'mouth': out = {v: mouth(g, v, rgb, a) for v in 'bh'}
    elif R == 'lashes': out = {v: lashes(g, v, rgb, a) for v in 'bh'}
    elif R == 'earrings': out = {v: earrings(g, v, rgb, a, it['width'], it['hang']) for v in 'bh'}
    elif R == 'necklace': out = {v: necklace(g, v, rgb, a, it['width'][i], it['y'][i], it['deep']) for v in 'bh'}
    elif R == 'headband': out = {v: plain(*headband(g, v, rgb, a), 1.) for v in 'bh'}
    elif R == 'watch': out['b'] = watch(g, rgb, a)
    elif R == 'ring': out['b'] = ring(g, rgb, a)
    elif R == 'bracelet': out['b'] = plain(*bracelet(g, rgb, a), tin)
    elif R == 'gloves': out['b'] = plain(*gloves(g, rgb, a, it['full'], it['cuff'], it['web']), 1.)
    if ref is None and tin: L = out['b']; m = (L[3] > .8) & (L[1] > .8); ref = float(np.median((L[0] @ LUM)[m]))
    return out, ref, own
def thumb(it):
    rgb, a = png(os.path.join(SRC, it['file'])); b = np.nonzero(a > .1); im = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8)).crop((b[1].min(), b[0].min(), b[1].max() + 1, b[0].max() + 1)); im.thumbnail((104, 104), 1); o = Image.new('RGBA', (112, 112)); o.paste(im, ((112 - im.width) // 2, (112 - im.height) // 2)); f = io.BytesIO(); o.save(f, 'WEBP', quality=72, method=6); return base64.b64encode(f.getvalue()).decode()
KEEP = ('id', 'slot', 'name', 'group', 'tint', 'only', 'plus', 'own')
if __name__ == '__main__':
    pack = json.load(open(PACK, encoding='utf-8')); ids = [p['id'] for p in pack]; assert len(set(ids)) == len(ids), 'the same id twice'
    TH = os.path.join(AV, 't_x.json'); T = json.load(open(TH)) if os.path.exists(TH) else {}
    if '--bodies' in sys.argv: import turn; turn.base(D, SRC) # needs the body_turnarounds and turnarounds folders
    for it in pack:
        if '--bodies' in sys.argv: break
        if WANT and it['id'] not in WANT: continue
        n = 'x_' + it['id']
        if '--turn' not in sys.argv:
            for g in it.get('only', 'mf'):
                L, ref, own = layers(it, g)
                for v, l in L.items():
                    if (np.minimum(l[1], l[4]) > .02).any(): save(D['man'], g, v, n, *l)
                if ref: D['ref'].setdefault(g, {})[n] = round(ref, 1)
                if own: it['own'] = own
            T[n] = thumb(it)
            row = {k: it[k] for k in KEEP if k in it}; row['id'] = n; at = [i for i, q in enumerate(D['items']) if q['id'] == n]
            if at: D['items'][at[0]] = row
            else: D['items'].append(row)
        if '--front' not in sys.argv:
            import turn; turn.piece(D, it, n, SRC)
        print('.', end='', flush=True)
    json.dump(T, open(TH, 'w'), separators=(',', ':')); D.pop('th', None)
    open(OUT, 'w', encoding='utf-8').write('/* Made by tools/import_avatar.py from tools/packs/avatar_*.json. Edit those, not this. */\n' + JS + json.dumps(D, separators=(',', ':'), ensure_ascii=False) + ';\n'); print('\n', len(D['items']), 'pieces')
