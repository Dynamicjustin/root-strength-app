# reads the USDA branded zip as a stream and keeps the label numbers: python3 pull.py ZIP OUT.jsonl
import sys,zipfile,orjson,collections
UN=[[1008,2047,2048],[1003],[1005],[1004],[1079],[2000,1063],[1258],[1257],[1253],[1093],[1092],[1087],[1089]]; WANT={i for u in UN for i in u}
z=zipfile.ZipFile(sys.argv[1]); st=collections.Counter(); best={}; bad=0
with z.open(z.namelist()[0]) as f:
    for n,l in enumerate(f):
        l=l.strip().rstrip(b',')
        if not l.startswith(b'{"foodClass"'): 
            st['skipline']+=1; continue
        try: o=orjson.loads(l)
        except Exception: bad+=1; continue
        st[o.get('marketCountry')]+=1; g=(o.get('gtinUpc') or '').strip(); g=''.join(c for c in g if c.isdigit()).lstrip('0')
        by={x['nutrient']['id']:x.get('amount') for x in o['foodNutrients'] if x.get('nutrient',{}).get('id') in WANT}
        v=[next((by[i] for i in u if by.get(i) is not None),None) for u in UN]
        if v[0] is None: st['nokcal']+=1; continue
        if not g: st['nogtin']+=1; continue
        r=[g,o.get('description') or '',o.get('brandName') or '',o.get('brandOwner') or '',o.get('servingSize'),o.get('servingSizeUnit') or '',o.get('householdServingFullText') or '',v,o.get('marketCountry') or '',o.get('modifiedDate') or '',o.get('discontinuedDate') or '',o['fdcId']]
        def key(d):
            p=d.split('/'); return (p[2]+p[0].zfill(2)+p[1].zfill(2)) if len(p)==3 else d
        k=(key(r[9]),r[11])
        if g in best: st['dup']+=1
        if g not in best or best[g][0]<k: best[g]=(k,r)
with open(sys.argv[2],'wb') as w:
    for _,r in best.values(): w.write(orjson.dumps(r)+b'\n')
print(len(best),'bad',bad,dict(st))
