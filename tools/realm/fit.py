import cv2,numpy as np,json
P='/root/g/pose/';A='/root/g/acc/';AM=json.load(open(A+'meta.json'))
# joints in percent of the crop. See keys in place().
T={
'mystic_a0':dict(b=[43,13,62,17],s=[46,30,69,31],p=[63,51],g1=[41,43,37,64],g2=[72,44,81.5,65],f1=[46,73,39,96],f2=[66.5,75,74,97],sh=[82,60,46],bl=[37.5,60,8,88],ln=[52,60,17],ck=[57,25,50,96,1.0],nk=[58,26,61,36],hd=[54,17,11,11],rg=[40,59]),
'mystic_a1':dict(b=[42.5,14.5,57.5,14.5],s=[41,33,60.5,33],p=[51,55],g1=[37,49,48,62],g2=[65,49,54,62],f1=[37,67,53,81],f2=[65,67,49,81],sh=[84,68,46],bl=[17,42,15.5,92],ln=[29,86,20],ck=[51,27,51,84,1.35],nk=[51,28,51,38],hd=[50,20,7,10],rg=[47,60]),
'mystic_a2':dict(b=[52,21,68.5,29],s=[50,38,64,51],p=[45,60],g1=[54,64,62,95],g2=[70,65,82,95],f1=[39,70,22,96],f2=[36,78,33,96],sh=[78,70,50],bl=[16,40,14,92],ln=[45,86,18],ck=[57,38,29,74,.8],nk=[61,42,60,55],hd=[63,38,7,12],rg=[60,90]),
'mystic_a3':dict(b=[70.5,16,85,25],s=[68,29,81,44],p=[63,53],g1=[55,33,37,43],g2=None,f1=[50,72,34,93],f2=[84,64,60,86],sh=[89,50,38],bl=[39,40,4,38],ln=[61,60,15],ck=[76,29,28,56,.8],nk=[79,36,80,46],hd=[81,28,7,11],rg=[40,40]),
'mystic_a4':dict(b=[44,10.5,64,15.5],s=[51,27,75,33],p=[72,52],g1=[37.5,38,31,9],g2=[88,43,82.5,14.5],f1=[49,77,44,97],f2=[76,76,82,97],sh=[89,36,44],bl=[31.5,14,14,-34],ln=[63,60,16],ck=[62,23,48,94,1.0],nk=[63,23,68,34],hd=[56,16,11,9],rg=[29,13]),
}
def art(n,half=None): return cv2.imread(f'{A}{n}{"_"+half if half else ""}.png',-1)
def warp(im,src,dst,size):
    """3 point pairs -> affine"""
    M=cv2.getAffineTransform(np.float32(src),np.float32(dst));sc=np.sqrt(abs(np.linalg.det(M[:,:2])))
    p=im.astype(np.float32);a=p[...,3:]/255;p=np.dstack([p[...,:3]*a,a*255])
    if sc<.7: k=max(1,.5/sc);s=max(3,int(1/sc)|1);p=cv2.GaussianBlur(p,(0,0),.42/sc)
    return cv2.warpAffine(p,M,size,flags=cv2.INTER_LINEAR,borderValue=0)
def sim(im,s0,s1,d0,d1,size,wf=1.,flip=False):
    """art points s0,s1 (fractions) go to d0,d1; wf widens across"""
    h,w=im.shape[:2]
    if flip: im=im[:,::-1];s0=(1-s0[0],s0[1]);s1=(1-s1[0],s1[1])
    a=np.array([s0[0]*w,s0[1]*h]);b=np.array([s1[0]*w,s1[1]*h]);v=b-a;n=np.array([-v[1],v[0]]);d0=np.array(d0,float);d1=np.array(d1,float);D=d1-d0;N=np.array([-D[1],D[0]])*wf
    return warp(im,[a,b,a+n],[d0,d1,d0+N],size)
def under(dst,l): a=l[...,3:]/255; return dst*(1-a)+l[...,:3]
MG=.30
def compose(img,tkey,load,extra=None):
    """load: slot -> species. returns the picture with a margin so tall gear is not cut"""
    b=cv2.imread(P+img+'.png').astype(np.float32);m=cv2.imread(P+img+'_m.png',0).astype(np.float32)/255;h,w=b.shape[:2];mg=int(h*MG);W,H=w+2*mg,h+2*mg;sz=(W,H)
    t=T[tkey] if isinstance(tkey,str) else tkey;Q=lambda x,y:(mg+x/100*w,mg+y/100*h);U=h/100
    fr=np.zeros((H,W,3),np.float32);yy,xx=np.mgrid[0:h,0:w];e=np.clip(np.minimum.reduce([xx/(w*.09),(w-xx)/(w*.09),(yy+h*.05)/(h*.09),(h-yy)/(h*.05)]),0,1);e=(e*e*(3-2*e))[...,None];bg=np.array([18,14,10.])
    base=np.full((H,W,3),bg,np.float32);base[mg:mg+h,mg:mg+w]=b*np.maximum(e,m[...,None]*np.clip(e*3,0,1))+bg*(1-np.maximum(e,m[...,None]*np.clip(e*3,0,1)))
    BM=np.zeros((H,W),np.float32);BM[mg:mg+h,mg:mg+w]=m;orig=base.copy();c=base
    def lay(l,mask=None,sh=.55,clip=True):
        nonlocal c
        if mask is not None:l=l*mask[...,None]
        s=cv2.GaussianBlur(l[...,3],(0,0),U*1.1)/255;s=np.roll(s,int(U*.9),0)*sh
        if clip:s=s*np.clip(BM+.25,0,1)
        c=c*(1-(s*(1-l[...,3]/255))[...,None]);c=under(c,l)
    def ell(x,y,rx,ry,f=.35):
        px,py=Q(x,y);Y,X=np.mgrid[0:H,0:W];d=np.sqrt(((X-px)/(rx*w/100))**2+((Y-py)/(ry*h/100))**2);return np.clip((1-d)/f+.5,0,1)
    G=lambda s:load.get(s)
    if G('cloak'):
        im=art(G('cloak')+'_cloak');x,y,x2,y2,wf=t['ck'];l=sim(im,(.5,.05),(.5,.97),Q(x,y),Q(x2,y2),sz,wf);lay(l,1-np.clip(BM*2.6-.15,0,1),sh=0)
    if G('blade'):
        im=art(G('blade')+'_blade');x,y,x2,y2=t['bl'];l=sim(im,(.87,.14),(.01,.97),Q(x,y),Q(x2,y2),sz);lay(l,clip=False,sh=.3)
    if G('greaves'):
        for q,hf in(('f1','L'),('f2','R')):
            if t.get(q):
                im=art(G('greaves')+'_greaves',hf);x,y,x2,y2=t[q];flip=(x2-x)<-3.;l=sim(im,(.40,.12),(.52,.96),Q(x,y),Q(x2,y2),sz,1.05,flip);lay(l)
    if G('armour'):
        im=art(G('armour')+'_armour');s=t['s'];l=warp(im,[(im.shape[1]*.235,im.shape[0]*.20),(im.shape[1]*.765,im.shape[0]*.20),(im.shape[1]*.5,im.shape[0]*.86)],[Q(s[0],s[1]),Q(s[2],s[3]),Q(*t['p'])],sz);lay(l)
    if G('amulet'):
        im=art(G('amulet')+'_amulet');x,y,x2,y2=t['nk'];l=sim(im,(.5,.02),(.5,.66),Q(x,y),Q(x2,y2),sz,1.);lay(l)
    # the face always stays in front of collar and chain
    if t.get('hd') and (G('armour') or G('amulet') or G('cloak')):
        k=ell(*t['hd'])*np.clip(BM*1.5-.25,0,1);c=c*(1-k[...,None])+orig*k[...,None]
    if G('lantern'):
        im=art(G('lantern')+'_lantern');x,y,z=t['ln'];l=sim(im,(.5,0),(.5,1),Q(x,y-z*.1),Q(x,y+z*.9),sz);lay(l)
    if G('gauntlets'):
        for q,hf in(('g1','L'),('g2','R')):
            if t.get(q):
                im=art(G('gauntlets')+'_gauntlets',hf);x,y,x2,y2=t[q];l=sim(im,(.5,.14),(.5 if hf=='L' else .5,.99),Q(x,y),Q(x2,y2),sz,.95);lay(l)
    if G('ring'):
        im=art(G('ring')+'_ring');x,y=t['rg'];l=sim(im,(.5,.0),(.5,1),Q(x,y-2.4),Q(x,y+2.4),sz);lay(l)
    if G('shield'):
        im=art(G('shield')+'_shield');x,y,z=t['sh'];l=sim(im,(.5,0),(.5,1),Q(x,y-z/2),Q(x,y+z/2),sz,.92);lay(l)
    if G('crown'):
        im=art(G('crown')+'_crown');x,y,x2,y2=t['b'];ex=.17;dx,dy=x2-x,y2-y;up=t.get('cu',2.6);l=sim(im,(.05,.80),(.95,.80),Q(x-dx*ex,y-dy*ex-up),Q(x2+dx*ex,y2+dy*ex-up),sz,1.12);lay(l)
    return c.clip(0,255).astype(np.uint8)
def sheet(items,out,H=640):
    R=[]
    for img,t,load in items: q=compose(img,t,load);R.append(cv2.resize(q,None,fx=H/q.shape[0],fy=H/q.shape[0],interpolation=cv2.INTER_AREA))
    return R
if __name__=='__main__':
    S=['crown','armour','amulet','blade','shield','gauntlets','greaves','cloak','ring','lantern'];full=lambda s:{k:s for k in S}
    a=sheet([(f'spruce_mystic_a{i}',f'mystic_a{i}',dict(crown='willow',gauntlets='ash',shield='oak',greaves='cedar')) for i in(0,1,4)],0);b=sheet([(f'spruce_mystic_a{i}',f'mystic_a{i}',dict(crown='willow',gauntlets='ash',shield='oak',greaves='cedar')) for i in(2,3)],0)
    c=sheet([(f'oak_mystic_a{i}',f'mystic_a{i}',full('spruce')) for i in(0,1,4)],0);d=sheet([(f'oak_mystic_a{i}',f'mystic_a{i}',full('spruce')) for i in(2,3)],0)
    def st(rs):
        rs=[np.hstack(r) for r in rs];W=max(r.shape[1] for r in rs);return np.vstack([np.pad(r,((0,4),(0,W-r.shape[1]),(0,0))) for r in rs])
    cv2.imwrite('/root/look/f1.jpg',st([a,b]));cv2.imwrite('/root/look/f2.jpg',st([c,d]))
