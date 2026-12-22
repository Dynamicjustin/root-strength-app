# puts each crown on its own head, and the chest pieces on their own chest
import json,os
D='/root/g/';M=json.load(open(D+'cm2.json'));S=json.load(open(D+'sym.json'))
CH=dict(oak=50.3,poplar=52,cedar=52.2,ash=51.6,spruce=50.9,birch=51,willow=51.4,maple=51.8)
def mv(p,f):return [round(v,1) for v in f(p[0],p[1])]
def pts(d,keys,f):
    for k in keys:
        if k in d and d[k]:d[k]=[mv(q,f) for q in d[k]]
def ends(d,keys,f):
    for k in keys:
        if d.get(k):
            a=d[k];d[k]=[*mv(a[:2],f),*(mv(a[2:4],f) if len(a)>=4 and k=='nk' else a[2:])]
def apply(A):
    G={i:list(A[f'spruce_mystic_a{i}']['G2']) for i in(0,2,4) }
    for n,d in A.items():
        k,s,p=n.split('_');i=p[1]
        if p=='a1':
            if f'{k}_{s}' not in S:continue
            (h,_),(t,_)=S[f'{k}_{s}'];cr=d['CR'];c=(cr[0][0]+cr[2][0])/2
            if s=='mystic':h=.3*h+.7*CH[k];t=.5*t+.5*CH[k]
            dh=h-c if s=='mystic' else (h-c)*.72;dt=max(-1.2,min(1.6,t-d['AR'][0][0]));F=lambda x,y:(x+dh,y);T=lambda x,y:(x+dt,y);pts(d,['CR'],F);ends(d,['hd'],F);pts(d,['AR','CK'],T);ends(d,['ln'],T);m=d['nk'];z=(h if s=='mystic' else d['AR'][0][0]);w0=(m[0]+m[2])/2;w1=.5*z+.5*d['AR'][0][0];m[0]=round(m[0]+w1-w0,1);m[2]=round(m[2]+w1-w0,1)
        elif s=='mystic':
            q=M['head'][f'{k}_{i}'];b=M['body'][f'{k}_{i}'];F=lambda x,y:(q[1]*x+q[3],q[2]*y+q[4]);T=lambda x,y:(b[1]*x+b[3],b[2]*y+b[4])
            pts(d,['CR'],F);ends(d,['hd'],F);pts(d,['AR','CK'],T);ends(d,['nk','ln'],T)
            if d.get('G2') and i in'024':
                g=d['G2'];r=G[int(i)];d['SH'][0]=round(d['SH'][0]+(g[4]-r[4]),1);d['SH'][1]=round(d['SH'][1]+(g[5]-r[5]),1)
