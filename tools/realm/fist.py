import cv2,numpy as np
from PIL import Image
from scipy.interpolate import CubicSpline
GD='/home/claude/root-strength-app/gear/'
def load(f):return np.array(Image.open(GD+f).convert('RGBA'))
def curve(P,n=900,smooth=True):
    P=np.array(P,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
    C=CubicSpline(d,P,bc_type='natural') if smooth and len(P)>2 else (lambda t:np.stack([np.interp(t,d,P[:,i]) for i in(0,1)],1))
    t=np.linspace(0,d[-1],n*4);q=C(t);s=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];t=np.interp(np.linspace(0,s[-1],n),s,t);q=C(t);g=np.gradient(q,axis=0);g/=np.hypot(*g.T)[:,None];return q,g,s[-1]
def rnd(P,r=.32): # softens a sharp knuckle without swinging wide
    P=[np.array(p,float) for p in P];o=[P[0]]
    for a,b,c in zip(P,P[1:],P[2:]):o+=[b+(a-b)*r,b+((a-b)+(c-b))*r*.22,b+(c-b)*r]
    return o+[P[-1]]
def wrap(shape,art,A,D,wa,wd,flip=False,ext=(0,0),shade=.55,crop=True):
    """paints art, followed along curve A (half width wa), on to curve D (half width wd at start,end)"""
    H,W=shape[:2];q,g,L=curve(rnd(D));a,ga,La=curve(A);wd=np.interp(np.linspace(0,1,len(q)),np.linspace(0,1,len(np.atleast_1d(wd))),np.atleast_1d(wd));m=wd.max()*2.4+max(ext)*L
    x0,y0=np.maximum(0,np.floor(q.min(0)-m)).astype(int);x1,y1=np.minimum([W,H],np.ceil(q.max(0)+m)).astype(int);yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);best=np.full(xx.shape,1e9,np.float32);idx=np.zeros(xx.shape,np.int32)
    for i in range(0,len(q),6):
        d=(xx-q[i,0])**2+(yy-q[i,1])**2;k=d<best;best[k]=d[k];idx[k]=i
    for st in(3,1):
        for j in(-st,st):
            I=np.clip(idx+j,0,len(q)-1);d=(xx-q[I,0])**2+(yy-q[I,1])**2;k=d<best;best=np.where(k,d,best);idx=np.where(k,I,idx)
    dx=xx-q[idx,0];dy=yy-q[idx,1];al=dx*g[idx,0]+dy*g[idx,1];pe=-dx*g[idx,1]+dy*g[idx,0];pe=-pe if flip else pe;u=pe/wd[idx];end=(idx==0)&(al<0)|(idx>=len(q)-2)&(al>0);al=np.where(end,al,0)
    sc=La/L;X=a[idx,0]+ga[idx,0]*al*sc-ga[idx,1]*u*wa;Y=a[idx,1]+ga[idx,1]*al*sc+ga[idx,0]*u*wa
    P=art.astype(np.float32).copy();P[...,:3]*=P[...,3:]/255;o=cv2.remap(P,X.astype(np.float32),Y.astype(np.float32),cv2.INTER_AREA if sc>1.4 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
    if sc>1.3: # fine detail shrinks: sample a softened copy
        P2=cv2.GaussianBlur(P,(0,0),sc*.42);o=cv2.remap(P2,X.astype(np.float32),Y.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
    if crop:
        k=np.clip((1.02-np.abs(u))/.10,0,1);e=np.where(al<0,np.clip(1+al/(ext[0]*L+1.5),0,1),np.where(al>0,np.clip(1-al/(ext[1]*L+1.5),0,1),1));o*=(k*e)[...,None]
    o[...,:3]*=(1-shade*np.clip(np.abs(u),0,1)**2.6)[...,None];O=np.zeros((H,W,4),np.float32);O[y0:y1,x0:x1]=o;return O
def over(b,l,sh=0,sz=6,off=(3,2)):
    a=l[...,3:]/255
    if sh:s=cv2.GaussianBlur(np.roll(a[...,0],off,(0,1)),(0,0),sz)[...,None];b=b*(1-sh*s)
    return b*(1-a)+l[...,:3]
def poly(shape,pts,soft=1.5):
    h,w=shape[:2];m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.array([(x*w/100,y*h/100) for x,y in pts],np.int32)],255,cv2.LINE_AA);return cv2.GaussianBlur(m,(0,0),soft).astype(np.float32)/255
# finger plates in the gauntlet art (left glove), fractions of its size: index..little, thumb, with half widths
FING=[([(.70,.555),(.785,.655),(.865,.775),(.945,.955)],.062),([(.595,.60),(.655,.70),(.715,.82),(.80,.975)],.062),([(.475,.62),(.53,.735),(.59,.85),(.685,.965)],.058),([(.365,.655),(.405,.77),(.46,.875),(.55,.945)],.052)]
THUMB=([(.83,.53),(.915,.63),(.965,.80)],.052)
def armour_fist(b,k,side,fist,wrist,fing,thumb,cuff,cw,fw,tone):
    """b: float BGR picture. side L: art as drawn, R: mirrored. All places in percent"""
    H,W=b.shape[:2];art=load(f'f_{k}_gauntlets_L.webp')[...,[2,1,0,3]];art=art if side=='L' else art[:,::-1];h,w=art.shape[:2];mx=(lambda p:(p[0]*w,p[1]*h)) if side=='L' else (lambda p:((1-p[0])*w,p[1]*h));Q=lambda P:[(x*W/100,y*H/100) for x,y in P]
    g=cv2.GaussianBlur(b,(0,0),1.2).max(2)/255;t=np.clip(g*1.05,0,1)[...,None];pal=np.array(tone,float);st=np.interp(t[...,0].ravel(),[0,.35,.7,1],range(4));base=np.stack([np.interp(st,range(4),pal[:,i]) for i in range(3)],1).reshape(b.shape);m=poly(b.shape,fist)[...,None];b=b*(1-m)+base*m
    cl=wrap(b.shape,art,[mx(p) for p in cuff[0]],Q(cuff[1]),cuff[2]*w,np.array(cw)*H/100,crop=False,shade=.25)
    yk=np.ones((h,w),np.float32);cut=int(h*.60);yk[cut:]=0;yk=cv2.GaussianBlur(yk,(0,0),h*.012);a2=art.astype(np.float32).copy();a2[...,3]*=yk;cl=wrap(b.shape,a2,[mx(p) for p in cuff[0]],Q(cuff[1]),cuff[2]*w,np.array(cw)*H/100,crop=False,shade=.25)
    def TH(b):
        P,hw=THUMB;return over(b,wrap(b.shape,art,[mx(p) for p in P],Q(thumb),hw*w,np.array([fw*1.12,fw*1.0])*H/100,ext=(.0,.10)),.6,5)
    for i in(3,2,1,0):
        P,hw=FING[i];b=over(b,wrap(b.shape,art,[mx(p) for p in P],Q(fing[i]),hw*w,np.array([fw,fw*1.03,fw*.92])*H/100,ext=(.03,.08)),.75,4)
    if thumb:b=TH(b)
    return over(b,cl,.6,7)
