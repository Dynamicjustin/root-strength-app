import cv2,numpy as np
from scipy.ndimage import label
S7=['oak','poplar','cedar','ash','spruce','birch','willow']
# crown: everything under the front band (the far rim, hidden by the head). x,y of the band's lower edge, mirrored left/right
CR={k:[(.0,.86),(.085,.80),(.16,.775),(.28,.765),(.38,.775),(.44,.82),(.5,.90)] for k in S7}
def soft(m,s): return cv2.GaussianBlur(m,(0,0),s)
def crown(im,k):
    h,w=im.shape[:2];p=CR[k];top=[(x*w,y*h) for x,y in p]+[((1-x)*w,y*h) for x,y in p[::-1]];poly=np.array(top+[(w,h*1.02),(0,h*1.02)],np.int32);m=np.zeros((h,w),np.float32);cv2.fillPoly(m,[poly],1.);im[...,3]=(im[...,3]*(1-soft(m,h*.003))).astype(np.uint8);return im
def boot(im):
    # remove the inside of the shaft above the front rim, so the leg fills it
    h,w=im.shape[:2];g=cv2.GaussianBlur(cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2GRAY),(0,0),h*.004);a=im[...,3];cut=np.zeros(w);H=int(h*.22)
    for x in range(w):
        ys=np.where(a[:H,x]>60)[0]
        if len(ys)<4:continue
        t=ys[0];d=(g[t:H,x]<46)&(a[t:H,x]>60)
        # last dark run that starts within 9% of the top
        i=0;end=0;n=len(d)
        while i<n:
            if d[i]:
                j=i
                while j<n and d[j]:j+=1
                if j-i>h*.008 and i<h*.07:end=j
                i=j
            else:i+=1
        cut[x]=t+end if end else 0
    c=cut.copy();k=int(w*.03)|1;c=np.array([np.median(cut[max(0,i-k):i+k+1]) for i in range(w)]);c=cv2.GaussianBlur(c.astype(np.float32)[None],(0,0),w*.012)[0]
    yy=np.arange(h)[:,None];m=(yy<c[None]).astype(np.float32);im[...,3]=(a*(1-soft(m,h*.002))).astype(np.uint8);return im
AR=[(.345,-.02),(.352,.05),(.375,.10),(.42,.135),(.46,.175),(.5,.205)]
def armour(im):
    h,w=im.shape[:2];poly=np.array([(x*w,y*h) for x,y in AR]+[((1-x)*w,y*h) for x,y in AR[::-1]],np.int32);m=np.zeros((h,w),np.float32);cv2.fillPoly(m,[poly],1.)
    if h: im[:int(h*.075),int(w*.36):int(w*.64),3]=0
    # only the dark lining goes, not the gold collar edge
    g=cv2.GaussianBlur(cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2GRAY),(0,0),h*.006);m*=(g<74);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((int(h*.03)|1,)*2));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((int(h*.012)|1,)*2));im[...,3]=(im[...,3]*(1-soft(m,h*.003))).astype(np.uint8);return im
def clean(im):  # drop loose slivers left from splitting pairs
    l,n=label(im[...,3]>30);
    if n>1:
        c=np.bincount(l.ravel());c[0]=0;keep=c>=c.max()*.02;im[...,3][~keep[l]&(l>0)]=0
    return im
SL={'ash':[(.84,.78),(1.01,.78),(1.01,.92),(.955,.885),(.90,.83)],'willow':[(.83,.64),(1.01,.64),(1.01,.91),(.935,.89),(.865,.79)],'poplar':[(.77,.69),(.90,.69),(.90,.765),(.80,.77)],'cedar':[(.80,.73),(.95,.73),(.93,.80),(.86,.785)]}
def sliver(im,k):
    if k in SL:
        h,w=im.shape[:2];m=np.zeros((h,w),np.float32);cv2.fillPoly(m,[np.array([(x*w,y*h) for x,y in SL[k]],np.int32)],1.);im[...,3]=(im[...,3]*(1-soft(m,2))).astype(np.uint8)
    return im
def apply(im,id):
    k,s=id.split('_')[:2];im=im.copy()
    if s=='crown':im=crown(im,k)
    if s=='greaves':im=clean(boot(sliver(im,k)))
    if s=='gauntlets':im=clean(im)
    if s=='armour':im=armour(im)
    return im
if __name__=='__main__':
    R=[]
    for k in S7:
        r=[]
        for n in['crown','armour','greaves_L','greaves_R']:
            q=apply(cv2.imread(f'acc/{k}_{n}.png',-1),f'{k}_{n}');h,w=q.shape[:2];s=300/max(h,w);q=cv2.resize(q,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);a=q[...,3:]/255.;o=np.zeros((300,300,3));o[:]=(150,60,150);h,w=q.shape[:2];o[:h,:w]=q[...,:3]*a+o[:h,:w]*(1-a);r.append(o.astype(np.uint8))
        R.append(np.hstack(r))
    cv2.imwrite('/root/look/cut.jpg',np.hstack([np.vstack(R[:4]),np.vstack(R[4:]+[np.zeros_like(R[0])])]))
