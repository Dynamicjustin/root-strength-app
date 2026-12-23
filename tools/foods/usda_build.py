# splits the pulled USDA list into small files the app can fetch one at a time: python3 usda_build.py IN.jsonl ../../foods/usda
#   p/N.json  products, CH in a row, shortest names first: [name, brand, "13 numbers per 100", serving words, serving size, 1 if ml, barcode]
#   b/N.json  barcode without leading zeros -> product number, split by barcode % NB
#   t/xx.json search words that start with xx -> product numbers, as base-36 steps from one to the next
import sys,os,re,json,shutil,unicodedata,collections
try: import orjson; loads=orjson.loads
except ImportError: loads=json.loads
CH,NB=100,512; src,out=sys.argv[1:3]; low={'with','and','of','in','the','a','an','or','for','de','la','&','to','on','from','by'}
def title(s):
    s=re.sub(r'\s+',' ',s).strip()
    if s!=s.upper(): return s
    w=s.lower().split(' '); return ' '.join(x if i and x in low else re.sub(r"(^|[(\-/&\"])([a-z])",lambda m:m[1]+m[2].upper(),x) for i,x in enumerate(w))
def name(s):
    p=[x.strip() for x in s.split(',') if x.strip()]; keep=[]; seen=''
    for x in p:
        if keep and all(w in seen.split() for w in x.lower().split()): continue
        keep.append(x); seen+=' '+x.lower()
    return title(', '.join(keep))[:110]
def brand(b,o):
    t=title(b or o); return re.sub(r',? (inc|llc|l\.l\.c|corp|corporation|company|co|ltd|limited|l\.p|lp)\b\.?,?$','',re.sub(r',? (inc|llc|l\.l\.c|corp|corporation|company|co|ltd|limited|l\.p|lp)\b\.?,?$','',t,flags=re.I),flags=re.I)[:40]
def num(x):
    if x is None: return ''
    x=round(x) if x>=100 else round(x,1) if x>=10 else round(x,2); return '%g'%x
def stem(w): return w[:-3]+'y' if len(w)>4 and w.endswith('ies') else w[:-2] if len(w)>4 and w.endswith('oes') else w[:-1] if len(w)>3 and re.search(r'[^s]s$',w) else w
def words(s):
    s=unicodedata.normalize('NFD',s.lower()); s=re.sub(r'[\u0300-\u036f\'\u2019]','',s); return {stem(w) for w in re.sub(r'[^a-z0-9]+',' ',s).split() if len(w)>1}-{'with','and','of','in','the','an','or','for','to','on','from','by'}
def b36(n):
    s=''
    while True:
        n,r=divmod(n,36); s='0123456789abcdefghijklmnopqrstuvwxyz'[r]+s
        if not n: return s
R=[]; st=collections.Counter()
for l in open(src,'rb'):
    g,d,bn,bo,sq,u,hh,v,mk,md,dc,fid=loads(l)
    if any(x is not None and x<0 for x in v) or v[0]>950 or any((v[i] or 0)>100.5 for i in (1,2,3,4,5,6,7)) or sum(v[i] or 0 for i in (1,2,3))>115: st['odd numbers']+=1; continue
    n=name(d); b=brand(bn,bo); u=u.lower(); ml=u in('ml','mlt'); ok=u in('g','grm','gm','ml','mlt') and sq and 0<sq<=1500
    if not n: st['no name']+=1; continue
    hh=re.sub(r'\bONZ\b','oz',hh); hh=re.sub(r'\bGRM\b','g',re.sub(r'\bOZA\b','fl oz',hh)).lower().strip()[:40]
    R.append((len(words(n+' '+b)),b.lower(),n.lower(),[n,b,','.join(num(x) for x in v).rstrip(','),hh if ok else '',float('%g'%sq) if ok else 0,1 if ml else 0,g]))
R.sort(key=lambda r:r[:3]); R=[r[3] for r in R]; print(len(R),dict(st))
shutil.rmtree(out,ignore_errors=True); [os.makedirs(f'{out}/{k}') for k in 'pbt']; J=lambda p,o:open(f'{out}/{p}.json','w',encoding='utf-8').write(json.dumps(o,ensure_ascii=False,separators=(',',':')))
for i in range(0,len(R),CH): J(f'p/{i//CH}',[[(int(x) if isinstance(x,float) and x==int(x) else x) for x in r] for r in R[i:i+CH]])
B=[{} for _ in range(NB)]; T=collections.defaultdict(list)
for i,r in enumerate(R):
    B[int(r[6])%NB][r[6]]=i
    for w in words(r[0]+' '+r[1]): T[w].append(i)
for i,b in enumerate(B): J(f'b/{i}',b)
F=collections.defaultdict(dict)
for w,ids in T.items():
    a=[]; p=0
    for i in ids: a.append(b36(i-p)); p=i
    F[w[:2]][w]=' '.join(a)
for k,o in F.items(): J(f't/{k}',o)
J('about',{'src':'USDA FoodData Central, Branded Foods, October 2026 (public domain)','n':len(R),'ch':CH,'nb':NB,'t':sorted(F)}); print('files',sum(len(f) for _,_,f in os.walk(out)))
