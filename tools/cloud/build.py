#!/usr/bin/env python3
"""Makes dist/ for app.rootstrength.ca out of the same files GitHub serves. The files outside this folder are only read."""
import hashlib, os, re, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.abspath(os.path.join(HERE, '..', '..')); OUT = os.path.join(HERE, 'dist')
shutil.rmtree(OUT, ignore_errors=True)
shutil.copytree(APP, OUT, ignore=lambda d, names: [n for n in names if n.startswith('.') or (d == APP and n in ('tools', 'README.md', '_headers'))])
rd = lambda f: open(os.path.join(OUT, f), encoding='utf-8').read()
def wr(f, s): open(os.path.join(OUT, f), 'w', encoding='utf-8').write(s)
def one(s, a, b, what):
    if s.count(a) != 1: raise SystemExit(f'{what}: expected one match, found {s.count(a)}')
    return s.replace(a, b)
md = lambda f: hashlib.md5(open(os.path.join(OUT, f), 'rb').read()).hexdigest()[:10]
old = {f: md(f) for f in ('nutrition.js', 'index.html')}
wr('nutrition.js', one(rd('nutrition.js'), "'https://root-strength-foods.dynamicjustin.workers.dev'", "location.origin + '/_srv/foods'", 'nutrition.js'))
SRV = "<script>window.RS_NEW=1;window.RS_MEMBERS=location.origin+'/_srv/members';window.RS_DOOR=location.origin+'/_srv/door'</script>"
for f in ('pass.html', 'move.html'): wr(f, one(rd(f), '<head>', '<head>' + SRV, f))
ix = one(rd('index.html'), '<head>', '<head>' + SRV + '<meta name="robots" content="noindex">', 'index.html').replace(old['nutrition.js'], md('nutrition.js'))
ASK = """<script>
/* new address only: a phone with nothing saved yet is offered its things from the old app */
(function () { try { if (window.RS_DEMO || localStorage.getItem('rootStrength.profile') || localStorage.getItem('rootStrength.moveAsked')) return; } catch (e) { return; }
  var b = document.createElement('div'); b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Bring your things over'); b.style.cssText = 'position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top));z-index:9998;max-width:420px;margin:0 auto;background:#16171B;border:1px solid #FF5A36;border-radius:18px;padding:14px;color:#F2F3F5;font:15px/1.4 Inter,system-ui,sans-serif;box-shadow:0 10px 40px #000c;display:flex;flex-direction:column;gap:10px';
  b.innerHTML = '<b>Did you use the old Root Strength app?</b><span style="color:#C4C8D0">Bring your points, workouts and avatar over.</span><span style="display:flex;gap:8px"><a href="move.html" style="flex:1;min-height:44px;border-radius:22px;background:#D8230F;color:#fff;font-weight:700;text-decoration:none;display:flex;align-items:center;justify-content:center">Bring my stuff</a><button type="button" style="flex:1;min-height:44px;border-radius:22px;border:1px solid #3A3C44;background:transparent;color:#F2F3F5;font:700 15px Inter,system-ui,sans-serif">I\\'m new here</button></span>';
  b.querySelector('button').onclick = function () { try { localStorage.setItem('rootStrength.moveAsked', '1'); } catch (e) {} b.remove(); }; document.body.appendChild(b); })();
</script>
</body>"""
ix = one(ix, '</body>', ASK, 'index.html end'); wr('index.html', ix)
sw = rd('sw.js').replace(old['nutrition.js'], md('nutrition.js'))
if old['index.html'] not in sw: raise SystemExit('sw.js does not list index.html')
wr('sw.js', sw.replace(old['index.html'], md('index.html')))
# the member page: the same account, bookings and tokens as the app, on any computer
shutil.copytree(os.path.join(HERE, 'memberpics'), os.path.join(OUT, 'memberpics'))
mp = open(os.path.join(HERE, 'member.html'), encoding='utf-8').read()
for f in ('guardians.js', 'packs/avatar.js', 'store.js', 'account.js', 'booking.js', 'avatar.js'): mp = one(mp, f'src="{f}"', f'src="{f}?v={md(f)}"', 'member.html')
wr('member.html', mp)
pg = open(os.path.join(HERE, 'pay.html'), encoding='utf-8').read()  # buying online
for f in ('store.js', 'account.js'): pg = one(pg, f'src="{f}"', f'src="{f}?v={md(f)}"', 'pay.html')
wr('pay.html', pg)
wr('_headers', '/*\n  X-Robots-Tag: noindex\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: same-origin\n/sw.js\n  Cache-Control: no-cache\n/version.json\n  Cache-Control: no-store\n/brand.js\n  Access-Control-Allow-Origin: *\n/brand/*\n  Access-Control-Allow-Origin: *\n'  # the website borrows the holiday logos
   )
wr('robots.txt', 'User-agent: *\nDisallow: /\n')
n = big = 0
for d, _, fs in os.walk(OUT):
    for f in fs:
        n += 1; s = os.path.getsize(os.path.join(d, f))
        if s > 25 * 1024 * 1024: raise SystemExit(f'too big for Cloudflare: {f}')
if n > 19500: raise SystemExit(f'{n} files: close to the free limit of 20,000')
print('dist ready:', n, 'files')
