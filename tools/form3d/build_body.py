import numpy as np,json,re
V=[];F=[];G=[];g=''
for l in open('mh/base.obj'):
    if l[:2]=='v ':V.append([float(a) for a in l.split()[1:4]])
    elif l[:2]=='g ':g=l.split()[1]
    elif l[:2]=='f ':F.append([int(a.split('/')[0])-1 for a in l.split()[1:]]);G.append(g)
V=np.array(V);print(len(V),sorted(set(G))[:8],len(set(G)))
def tgt(f,k):
    for l in open('mh/'+f):
        p=l.split()
        if len(p)==4 and p[0].isdigit(): V[int(p[0])]+=k*np.array([float(a) for a in p[1:]])
tgt('caucasian-male-young.target',1);tgt('universal-male-young-maxmuscle-averageweight.target',1);tgt('male-young-maxmuscle-averageweight-idealproportions.target',1)
body=[f for f,q in zip(F,G) if q=='body'];used=sorted({i for f in body for i in f});print('body',len(body),len(used),V[used].min(0),V[used].max(0))
S=json.load(open('mh/default.mhskel'));W=json.load(open('mh/default_weights.mhw'))['weights']
J={k:V[v].mean(0) for k,v in S['joints'].items()}
bones={b:(J[d['head']],J[d['tail']],d['parent']) for b,d in S['bones'].items()}
for b,(h,t,p) in bones.items():
    if not re.search('oculi|orbic|levator|temporalis|risorius|oris|tongue|jaw|eye|special|toe[2-5]|finger[2-5]-[23]|metacarpal[2-4]',b): print(b,'<',p,np.round(h,2),np.round(t,2))
np.savez('mh.npz',V=V)
# ---- reduce the rig ----
def red(b):
    s=b[-2:] if b[-2:] in('.L','.R') else '';n=b[:-2] if s else b
    if n in('root','pelvis'): return 'hips'
    if n.startswith('spine'): return n
    if n=='breast': return 'spine01'
    if n.startswith('neck'): return 'neck'
    if n in('clavicle','shoulder01'): return 'clav'+s
    if n=='upperarm01': return 'uarmH'+s
    if n=='upperarm02': return 'uarm'+s
    if n=='lowerarm01': return 'larm'+s
    if n=='lowerarm02': return 'larm2'+s
    if n=='wrist' or n.startswith('metacarpal'): return 'hand'+s
    if n.startswith('finger'): return 'f'+n[6]+n[8]+s
    if n=='upperleg01': return 'thighH'+s
    if n=='upperleg02': return 'thigh'+s
    if n in('lowerleg01','lowerleg02'): return 'shin'+s
    if n=='foot': return 'foot'+s
    if n.startswith('toe'): return 'toes'+s
    return 'head'
H={'hips':(J[S['bones']['pelvis.L']['head']],None)}
def h(b): return bones[b][0]
par='hips'
for b in('spine05','spine04','spine03','spine02','spine01'): H[b]=(h(b),par);par=b
H['neck']=(h('neck01'),'spine01');H['head']=(h('head'),'neck')
for s in('.L','.R'):
    H['clav'+s]=(h('clavicle'+s),'spine01');sh=h('upperarm01'+s);H['uarmH'+s]=(sh,'clav'+s);H['uarm'+s]=(sh,'clav'+s)
    H['larm'+s]=(h('lowerarm01'+s),'uarm'+s);H['larm2'+s]=(h('lowerarm02'+s),'larm'+s);H['hand'+s]=(h('wrist'+s),'larm'+s)
    for i in range(1,6):
        p='hand'+s
        for k in range(1,4): H[f'f{i}{k}{s}']=(h(f'finger{i}-{k}{s}'),p);p=f'f{i}{k}{s}'
    hp=h('upperleg01'+s);H['thighH'+s]=(hp,'hips');H['thigh'+s]=(hp,'hips');H['shin'+s]=(h('lowerleg01'+s),'thigh'+s);H['foot'+s]=(h('foot'+s),'shin'+s);H['toes'+s]=(h('toe1-1'+s),'foot'+s)
names=list(H);ni={n:i for i,n in enumerate(names)}
N=len(used);rm={v:i for i,v in enumerate(used)}
D=np.zeros((N,len(names)))
for b,l in W.items():
    if b not in S['bones']: continue
    t=ni[red(b)]
    for v,w in l:
        if v in rm: D[rm[v],t]+=w
P=V[used].copy();Fq=np.array([[rm[i] for i in f] for f in body])
# ---- mannequin head: smooth the face away ----
nb=[set() for _ in range(N)]
for q in Fq:
    for a in range(4): nb[q[a]].add(q[(a+1)%4]);nb[q[(a+1)%4]].add(q[a])
import scipy.sparse as sp
r=[i for i in range(N) for _ in nb[i]];c=[j for i in range(N) for j in nb[i]];A=sp.csr_matrix((np.ones(len(r)),(r,c)),(N,N));A=sp.diags(1/np.maximum(1,A.sum(1).A1))@A
hw=D[:,ni['head']]/np.maximum(D.sum(1),1e-9);k=np.clip((hw-.25)/.4,0,1)[:,None]
O=P.copy();c0=np.array([0,8.42,.92]);R0=np.array([.80,1.06,1.0])
q0=(O-c0)/R0;d0=q0/np.maximum(np.linalg.norm(q0,axis=1,keepdims=True),1e-6)
tar=c0+d0*R0*(1+.10*np.clip(-d0[:,1:2]-.2,0,1)*0);kk=np.clip((O[:,1:2]-7.62-np.clip(O[:,2:3],-1,1.6)*-.18)/.55,0,1)*np.clip(k*1.6,0,1);kk=kk*kk*(3-2*kk)
P=O*(1-kk)+tar*kk;b2=np.clip(k*1.3,0,1)
for _ in range(26): P=P*(1-b2*.55)+(A@P)*b2*.55
ch=np.exp(-(((np.abs(P[:,0])-1.0)/.55)**2+((P[:,1]-4.65)/.5)**2))*(P[:,2]>0);ch=ch[:,None]
for _ in range(6): P=P*(1-ch*.6)+(A@P)*ch*.6
def normals(P):
    n=np.zeros_like(P);a=np.cross(P[Fq[:,2]]-P[Fq[:,0]],P[Fq[:,3]]-P[Fq[:,1]])
    for i in range(4): np.add.at(n,Fq[:,i],a)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
nr=normals(P)
# ---- muscle groups ----
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
X=np.abs(P[:,0]);Y=P[:,1];Z=P[:,2];nz=nr[:,2]
def el(c,r): return 1-sm(np.sqrt(((X-c[0])/r[0])**2+((Y-c[1])/r[1])**2+((Z-c[2])/r[2])**2),.72,1.12)
Q=np.stack([X,Y,Z],1)
def seg(a,b,t0,t1,w,dirv,rad):
    a,b=np.array(a),np.array(b);d=b-a;L=np.linalg.norm(d);d/=L;t=((Q-a)@d)/L;o=Q-a-np.outer((Q-a)@d,d);dirv=np.array(dirv,float);dirv-=dirv@d*d;dirv/=np.linalg.norm(dirv)
    return sm(t,t0-w,t0+w)*(1-sm(t,t1-w,t1+w))*sm((o@dirv)/np.maximum(np.linalg.norm(o,axis=1),1e-6),-.05,.45)*(np.linalg.norm(o,axis=1)<rad)
sh,eb,wr=H['uarm.L'][0],H['larm.L'][0],H['hand.L'][0];hp,kn,an=H['thigh.L'][0],H['shin.L'][0],H['foot.L'][0]
ant=(wr-eb)/np.linalg.norm(wr-eb);trunk=1-sm(X-(2.05+np.clip(5.9-Y,0,3)*.0),0,.35)
lats=el((1.35,4.05,-.55),(.75,1.75,1.05))*sm(-nz,-.35,.1)
M=[el((.95,5.05,1.0),(1.12,.82,1.05))*sm(nz,.05,.35),
 el((2.3,5.75,.2),(.78,.95,.95))*sm(X,1.5,1.85),
 seg(sh,eb,.22,.95,.1,-ant,1.3),seg(sh,eb,.32,.95,.1,ant,1.3),lats,
 el((.85,6.55,-.2),(1.15,.62,.85))*(1-sm(nz,.3,.7)),
 el((.75,5.35,-.9),(.95,.95,.9))*sm(-nz,.1,.4),
 el((0,3.0,1.),(.95,1.55,1.3))*sm(nz,.2,.5),
 el((.3,2.75,-.9),(.6,1.6,.9))*sm(-nz,.2,.5),
 el((.85,.55,-1.0),(1.05,1.0,1.2))*sm(-nz,-.15,.2),
 seg(hp,kn,.12,.93,.07,(0,0,1),1.6),seg(hp,kn,.25,.95,.07,(0,0,-1),1.6),
 seg(kn,an,.03,.6,.08,(0,0,-1),1.2),
 seg(eb,wr,.0,.8,.1,ant+np.array([0,.0,.0])+np.cross(ant,(0,1,0)),1.0)*0+seg(eb,wr,.0,.75,.1,(0,1,0),1.0)+seg(eb,wr,.0,.75,.1,(0,-1,0),1.0),
 (1-sm(Y,-7.55,-7.25)),
 np.clip((Y+1.98)/.54,0,1)*np.clip((2.0-Y)/.48,0,1)*(1-sm(X,2.5,2.6))]
M=np.clip(np.stack(M,1),0,1)
P=P+nr*(sm(M[:,15:16],.35,.65)*.11)
o=np.argsort(-D,1)[:,:4];w=np.take_along_axis(D,o,1);w/=w.sum(1,keepdims=True);wi=np.round(w*255).astype(int);wi[:,0]+=255-wi.sum(1)
T=np.concatenate([Fq[:,[0,1,2]],Fq[:,[0,2,3]]]).astype(np.uint16)
q=np.round(P/12*32767).astype(np.int16)
import struct
meta=json.dumps({'n':N,'t':len(T),'s':1.2,'bones':[[n,names.index(H[n][1]) if H[n][1] else -1]+[round(float(x)/10,5) for x in H[n][0]] for n in names]}).encode();meta+=b' '*(-len(meta)%4)
buf=struct.pack('<I',len(meta))+meta+q.tobytes()+b'\0'*(-q.nbytes%4)+T.tobytes()+b'\0'*(-T.nbytes%4)+o.astype(np.uint8).tobytes()+wi.astype(np.uint8).tobytes()+(M*255).astype(np.uint8).tobytes()
open('body.bin','wb').write(buf);print(len(buf),len(names),N)
for y,lab in((.6,'glute'),(2.6,'lumbar'),(5.4,'upback'),(4.8,'chest')):
    s=(abs(Y-y)<.25);print(lab,'zmin',Z[s].min().round(2),'zmax',Z[s&(X<2)].max().round(2))
