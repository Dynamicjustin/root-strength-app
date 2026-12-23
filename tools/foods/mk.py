# Builds foods/cnf.json: python3 mk.py CSV_FOLDER ../../foods/cnf.json
import csv,json,os,re,sys
D=sys.argv[1]+'/'; R=lambda f:csv.DictReader(open(D+f,encoding='utf-8-sig'))
N=[208,203,205,204,291,269,606,605,601,307,306,301,303]
V={}
for r in R('Nutrient_Amount.csv'):
    c=int(r['Nutrient_Code'])
    if c in N: V.setdefault(int(r['Food_Code']),{})[c]=float(r['Nutrient_Amount'] or 0)
M={int(r['Measure_Code']):r['Measure_Description_and_Unit_EN'].strip() for r in R('Measure_Name_corrected.csv' if 0 else 'Measure_Name.csv')}
W={}; T={}
for r in R('Measure_Weight_Conversion.csv'):
    t=int(r['Measure_Type_Code']); T[t]=T.get(t,0)+1; g=float(r['Measure_Weight_Conversion'] or 0)
    if t==3 or g<=0: continue
    W.setdefault(int(r['Food_Code']),[]).append((t,int(r['Measure_Code']),g))
print(T,len(V)); names=[]; idx={}; out=[]
rd=lambda x:(round(x) if x>=100 else round(x,1) if x>=10 else round(x,2))
miss=0
for r in R('Food_Name.csv'):
    c=int(r['Food_Code']); v=V.get(c,{})
    if 208 not in v: miss+=1; continue
    ms=[]; seen=set()
    for t,m,g in sorted(W.get(c,[]),key=lambda x:-x[0] if 0 else x[2]):
        l=re.sub(r'\s+',' ',M.get(m,'')).strip()
        if not l or l in seen or re.fullmatch(r'\d+ ?g',l) or 'raw whole bird' in l: continue
        if 'food guide' in l:
            l=l.split('=')[0].strip() if not l.startswith('1 food guide') else '75 g serving'
            if l in seen: continue
        seen.add(l)
        if l not in idx: idx[l]=len(names); names.append(l)
        ms+= [idx[l],rd(g)]
    a=(r['Alternate_Description_EN'] or '').strip(); n=re.sub(r'\s+',' ',r['Food_Description_EN']).strip()
    out.append([c,n,a,int(r['CNF_Food_Group_Code']),[(rd(v[k]) if k in v else None) for k in N],ms])
s=json.dumps({'src':'Canadian Nutrient File, Health Canada, 2026','m':names,'f':out},ensure_ascii=False,separators=(',',':')).replace('null','null')
open(sys.argv[2],'w').write(s); import gzip; print(len(out),'miss',miss,len(s),len(gzip.compress(s.encode())),len(names)); print(out[5],out[2000]); from collections import Counter; print(Counter(len(o[5])//2 for o in out))
by={o[0]:o for o in out}; pop=[]
for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pop.txt')):
    l=l.strip()
    if not l: continue
    c,r=l.split(' ',1); n,_,k=r.partition('|'); c=int(c); assert c in by,c; o=by[c]; pop.append([c,n]+([k] if k else [])); print(c,n,'<-',o[1][:60],'|',[f'{names[o[5][i]]}={o[5][i+1]}' for i in range(0,len(o[5]),2)][:7])
s=json.dumps({'src':'Canadian Nutrient File, Health Canada, 2026','m':names,'pop':pop,'f':out},ensure_ascii=False,separators=(',',':')); open(sys.argv[2],'w').write(s)
