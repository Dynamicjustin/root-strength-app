# the hand that holds the sword, for every pose: takes the open hand away, closes the Guardian's own fist round the grip
import cv2,json,sys,numpy as np
SP='oak poplar cedar ash spruce birch willow maple'.split();ST='seedling sapling ancient mystic'.split()
E4={'seedling':[(122,120,42),(113,127,20),(113,122,32),(117,124,30),(116,122,34),(113,123,26),(114,124,28),(115,124,31)],'sapling':[(119,124,34),(113,120,31),(113,122,28),(112,121,31),(118,120,31),(113,118,31),(115,118,29),(115,118,30)],'ancient':[(134,111,38),(126,111,38),(127,110,36),(127,110,38),(126,109,40),(126,109,38),(126,111,35),(122,108,36)],'mystic':[(128,120,36),(128,118,36),(128,119,36),(130,118,36),(132,120,36),(128,118,36),(128,118,36),(136,112,36)]}
RAISED={'oak_sapling_a2','poplar_sapling_a2','birch_sapling_a2','poplar_seedling_a2','ash_seedling_a2'};SKIP={'poplar_seedling_a1','oak_seedling_a1'}
S=480
def tile(k,A,w,t):
    im=cv2.imread(f'/root/g/pose/{k}.png');H,W=im.shape[:2];w=np.array(w)*[W,H]/100;t=np.array(t)*[W,H]/100;c=(w+t)/2;s=S/(.51*H);M=np.float32([[s,0,S/2-s*c[0]],[0,s,S/2-s*c[1]]]);o=cv2.warpAffine(im,M,(S,S),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);f=lambda p:M[:,:2]@p+M[:,2];return o,M,f(w),f(t),H,W
def cut(o,fg,pr):
    m=np.full(o.shape[:2],cv2.GC_BGD,np.uint8);m[pr>0]=cv2.GC_PR_FGD;m[fg>0]=cv2.GC_FGD;cv2.setRNGSeed(1);cv2.grabCut(o,m,None,np.zeros((1,65)),np.zeros((1,65)),5,cv2.GC_INIT_WITH_MASK);r=((m==1)|(m==3)).astype(np.uint8)
    n,l,s,_=cv2.connectedComponentsWithStats(r);r=(l==1+np.argmax(s[1:,4])).astype(np.uint8) if n>1 else r;return cv2.morphologyEx(r,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
def disc(c,r,s=1):m=np.zeros((S,S),np.uint8);cv2.circle(m,tuple(int(v) for v in c),int(r*s),1,-1);return m
REF=[]
def fist4(sp,st,A):
    a=A[f'{sp}_{st}_a4'];g=a['G1'];o,M,w,t,H,W=tile(f'{sp}_{st}_a4',A,g[2:4],g[4:6]);x,y,r=[2*v for v in E4[st][SP.index(sp)]];c=np.array([x,y],float);m=cut(o,disc(c,r,.62),disc(c,r,1.12));m=m*disc(c,r,1.12)
    if st=='ancient':
        FP=np.array([(25.5,30),(27,25),(29.5,20),(31,18.2),(34,19),(38,21),(39,24.2),(40,24.7),(40.6,26.3),(38.8,29.7),(34.8,33.2),(32.2,35.8),(28,35.8),(25.8,33.5)])*[W,H]/100
        if sp!='spruce':FP=REF[0]+c-REF[1]
        else:FP=(M[:,:2]@FP.T).T+M[:,2];REF[:]=[FP,c]
        pm=np.zeros((S,S),np.uint8);cv2.fillPoly(pm,[np.int32(FP)],1);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))*pm if sp!='maple' else pm;m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((11,11),np.uint8))
    u=c-w;u/=np.hypot(*u);return o,m,c,r,u
def make(k,A,cache={}):
    sp,st,p=k.split('_');a=A[k]
    if k in SKIP or 'G1' not in a:return None
    i=int(p[1]);g=a['G1'];o,M,w,t,H,W=tile(k,A,g[2:4],g[4:6]);L=np.hypot(*(t-w));d=(t-w)/L
    og=np.array(a['bl'][:2])*[W,H]/100;ot=np.array(a['bl'][2:])*[W,H]/100;bv=(ot-og)
    if st=='ancient' and not REF:fist4('spruce',st,A)
    if (sp,st) not in cache:cache[sp,st]=fist4(sp,st,A)
    fo,fm,fc,fr,fu=cache[sp,st];raised=k in RAISED
    if i==1:bv=np.array([-.77,.64])*np.hypot(*bv)*.96
    if raised:bv=np.array([-.74,-.67])*np.hypot(*bv)
    if i==2 and not raised:bv=np.array([-.94,.34 if st in('seedling','sapling') else .05])*np.hypot(*bv)
    b=bv/np.hypot(*bv);c=w+d*L*(.5 if not raised else .62);q=.62*b+.38*d;q/=np.hypot(*q)
    if raised:q=d;b0=1
    r=.46*L*(1.06 if i==0 else 1)
    if st=='mystic' and i in(0,3):r*=.92
    if i==1:r*=.9
    s=r/fr
    # rotate (and mirror) his Victory fist on to this wrist
    R0=np.array([[fu[0],fu[1]],[-fu[1],fu[0]]])  # fist frame: along, across
    mir=1 if raised else -1;T=np.array([[q[0],-q[1]*mir],[q[1],q[0]*mir]])@R0*s;MT=np.c_[T,c-T@fc].astype(np.float32)
    F=cv2.warpAffine(fo,MT,(S,S),flags=cv2.INTER_AREA if s<.6 else cv2.INTER_LINEAR);FM=cv2.warpAffine(cv2.GaussianBlur(fm.astype(np.float32),(0,0),1.6),MT,(S,S))
    cap=np.zeros((S,S),np.uint8);cv2.line(cap,tuple(int(v) for v in w+d*L*.22),tuple(int(v) for v in w+d*L*.86),1,int(L*.20));pr=np.zeros((S,S),np.uint8);cv2.line(pr,tuple(int(v) for v in w+d*L*.28),tuple(int(v) for v in w+d*L*.88),1,int(L*.86))
    hm=cut(o,cap,pr)*pr;yy,xx=np.mgrid[0:S,0:S];al=(xx-w[0])*d[0]+(yy-w[1])*d[1]
    if raised:
        rm=cut(o,disc(c,L*.42,.6),disc(c,L*.42,1.2))*disc(c,L*.42,1.15);F=o.copy();FM=cv2.GaussianBlur(rm.astype(np.float32),(0,0),1.6)
    # match the light on the wood
    ref=o[(hm>0)&(o.max(2)>90)].astype(float);src=F[(FM>.8)&(F.max(2)>90)].astype(float);k2=1 if raised else np.clip(ref.mean(0)/src.mean(0),.6,1.35) if len(ref)>50 and len(src)>50 else 1;k2=np.mean(k2)*.75+np.array(k2)*.25;F=np.clip(F*(1+(k2-1)*.7),0,255).astype(np.uint8)
    E=np.zeros((S,S,4),np.uint8)
    if i!=1 and not raised:
        em=(hm>0)&(al>L*.12);em=cv2.dilate(em.astype(np.uint8),cv2.getStructuringElement(2,(23,23)));em[al<L*.10]=0
        sm=cv2.resize(o,(S//3,S//3),interpolation=cv2.INTER_AREA);se=(cv2.resize(em,(S//3,S//3))>0).astype(np.uint8);arm=((al<L*.10)).astype(np.uint8)
        am=np.zeros((S,S),np.uint8);cv2.line(am,tuple(int(v) for v in w-d*L*.7),tuple(int(v) for v in w+d*L*.2),1,int(L*.8));woo=((sm.max(2)>110)&((sm.max(2).astype(int)-sm.min(2))<.42*sm.max(2))).astype(np.uint8);near=cv2.dilate(se,np.ones((15,15),np.uint8));mk=((se>0)|(cv2.resize(am,(S//3,S//3))>0)|((woo>0)&(near>0))).astype(np.uint8);fill=cv2.inpaint(sm,mk,5,cv2.INPAINT_TELEA);ring=(cv2.dilate(se,np.ones((17,17),np.uint8))>0)&(mk==0);rp=sm[ring].astype(float) if ring.sum()>30 else sm.reshape(-1,3).astype(float);lu=rp.max(1);p0=np.median(rp[lu<=np.percentile(lu,55 if i==0 else 85)],0);ff=fill.astype(float);w0=np.clip((ff.max(2)-p0.max())/(p0.max()*.8+12),0,1)[...,None]*(.85 if i==0 or (i==2 and st in('seedling','sapling')) else .35);fill=(ff*(1-w0)+p0*w0).astype(np.uint8);fb=cv2.GaussianBlur(fill,(0,0),3);fill=np.where(se[...,None]>0,fb,fill).astype(np.uint8);fill=cv2.resize(fill,(S,S),interpolation=cv2.INTER_CUBIC);E[...,:3]=fill;E[...,3]=(cv2.GaussianBlur(em.astype(np.float32),(0,0),3)*255).clip(0,255)
    G=np.dstack([F,(FM*255).clip(0,255).astype(np.uint8)])
    inv=lambda v:(v-M[:,2])/M[0,0]/np.array([W,H])*100
    ys,xs=np.nonzero((E[...,3]>4)|(G[...,3]>4));x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;p0,p1=inv(np.array([x0,y0])),inv(np.array([x1,y1]))
    cc=inv(c);tp=cc+bv/np.array([W,H])*100;tt=inv(c+q*r*1.05);rd=lambda v:[round(float(z),2) for z in v]
    return dict(patch=np.hstack([E[y0:y1,x0:x1],G[y0:y1,x0:x1]]),HR=rd([p0[0],p0[1],p1[0]-p0[0],p1[1]-p0[1]]),bl=rd([*cc,*tp]),G1=[*g[:4],*rd(tt),g[6],g[7],0],px=M[0,0])
if __name__=='__main__':
    from PIL import Image
    import os
    A=json.load(open('/root/g/anchors_base.json' if os.path.exists('/root/g/anchors_base.json') else '/root/g/anchors.json'));O=json.load(open('/root/g/hold.json')) if len(sys.argv)>1 else {};n=0
    for st in ST:
        for sp in SP:
            for i in (0,1,2,3):
                k=f'{sp}_{st}_a{i}'
                if len(sys.argv)>1 and k not in sys.argv[1:]:continue
                r=make(k,A)
                if not r:continue
                q=r['patch'];gp=Image.open(f'/home/claude/root-strength-app/guardians/gp_{k}.webp').size[1]*.51/S;f=min(1,gp*1.15);im=Image.fromarray(q[...,[2,1,0,3]]);h=max(8,round(q.shape[0]*f));w2=max(8,round(q.shape[1]/2*f));L,Rr=im.crop((0,0,q.shape[1]//2,q.shape[0])),im.crop((q.shape[1]//2,0,q.shape[1],q.shape[0]));o=Image.new('RGBA',(w2*2,h));o.paste(L.resize((w2,h),Image.LANCZOS),(0,0));o.paste(Rr.resize((w2,h),Image.LANCZOS),(w2,0));fn=f'/home/claude/root-strength-app/guardians/gh_{k}.webp';o.save(fn,quality=84,method=6);n+=os.path.getsize(fn);O[k]={'HR':r['HR'],'bl':r['bl'],'GH':r['G1']}
    json.dump(O,open('/root/g/hold.json','w'));print(len(O),n//1024,'KB')
