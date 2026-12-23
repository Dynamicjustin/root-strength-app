"""Seamless strips for the Nutrition gauges. ember.webp: R coal shape, G heat, B heat phase (from the sauna gauge art).
   ice.webp: Justin's own ice picture, packed side by side. snow.webp: rendered snow grains."""
import cv2,numpy as np,sys
rng=np.random.default_rng(5)
def seam(a,W,b): # crossfade the ends so it repeats
    o=a[:,:W].copy().astype(np.float32); t=np.linspace(0,1,b)[None,:,None]; t=t*t*(3-2*t); o[:,:b]=a[:,:b]*t+a[:,W:W+b]*(1-t); return o
def ember():
    c,h=[cv2.imread(f'u_{n}.png')[24:276] for n in 'ch']; W=int(2048*252/256); g=cv2.cvtColor(c,cv2.COLOR_BGR2GRAY); hot=np.maximum(h[...,2],h[...,1]*.9); a=np.dstack([h[...,0],hot,cv2.createCLAHE(2,(4,16)).apply(g)]); return cv2.resize(seam(a,W,300),(2048,256),interpolation=cv2.INTER_AREA)
def ice():
    from psd_tools import PSDImage
    p=PSDImage.open('ice.psd'); L=[l for l in p.descendants() if l.name.startswith('Layer')][0]; im=np.array(L.topil().convert('RGBA'))[...,[2,1,0,3]]; al=im[...,3]
    n,lab,st,_=cv2.connectedComponentsWithStats((al>128).astype(np.uint8)); C=[im[y:y+h,x:x+w]*np.uint8(1) for x,y,w,h,ar in st[1:] if ar>60000]; print(len(C),[c.shape for c in C]); W,H=2048,256; o=np.zeros((H,W,3),np.float32); o[:]=(120,74,30)
    def put(c,cx,cy,s,r):
        h,w=c.shape[:2]; k=s/max(h,w); M=cv2.getRotationMatrix2D((w/2,h/2),r,k); S=int(s*1.45); M[:,2]+=[S/2-w/2,S/2-h/2]; q=cv2.warpAffine(cv2.GaussianBlur(c,(0,0),max(.1,.35/k)),M,(S,S),flags=cv2.INTER_AREA).astype(np.float32); a=q[...,3:]/255; sh=cv2.GaussianBlur(a,(0,0),7)[...,None]*.55
        for y in range(S):
            Y=int(cy-S/2+y); 
            if not 0<=Y<H: continue
            X=(np.arange(S)+int(cx-S/2))%W; o[Y,X]=o[Y,X]*(1-sh[y]); o[Y,X]=o[Y,X]*(1-a[y])+q[y,:,:3]*a[y]
    x=0;i=0
    for ly,(s,step) in enumerate(((270,80),(330,205))):
        x=rng.integers(0,80)
        while x<W-40: put(C[int(rng.integers(len(C)))],x,H*(.5+(.36 if ly==0 else .10)*np.sin(i*2.4+ly)),s*rng.uniform(.8,1.12),rng.uniform(0,360)); x+=step*rng.uniform(.8,1.2); i+=1
    f=o/255; l=f.mean(2,keepdims=True); f=np.clip((f-.42)*1.10+.43,0,1); f*=np.array([1.05,.99,.84]); return np.clip(f,0,1)*255
def fbm(W,H,f0,n,p=.5):
    o=np.zeros((H,W),np.float32);a=1;s=0
    for k in range(n): fx=f0*2**k; g=rng.random((max(2,int(H/W*fx)+3),fx)).astype(np.float32); g=np.hstack([g,g[:,:3]]); u=(np.arange(W)/W*fx).astype(np.float32); v=(np.arange(H)/W*fx).astype(np.float32); o+=a*cv2.remap(g,np.tile(u+.0,(H,1)),np.tile(v[:,None],(1,W)),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); s+=a; a*=p
    return o/s
def snow():
    W,H=4096,512; h=(fbm(W,H,14,6,.55)-.5)*260
    def balls(n,r0,r1,lift): # clumps and grains lying on the bed
        nonlocal h
        for _ in range(n):
            r=r0+(r1-r0)*rng.random()**2.5; x=rng.random()*W; y=rng.random()*H; R=int(r*1.3)+2; Y=np.arange(max(0,int(y-R)),min(H,int(y+R)+1)); X=np.arange(int(x-R),int(x+R)+1); dx=(X-x)[None]; dy=(Y-y)[:,None]; th=np.arctan2(dy,dx); e=r*(1+.18*np.sin(th*3+x)+.12*np.sin(th*5+y)+.07*np.sin(th*9+x*y)); d2=1-(dx*dx+dy*dy)/(e*e); m=np.sqrt(np.maximum(d2,0))*r*lift; base=h[int(y),int(x)%W]-r*.35; I=np.ix_(Y,X%W); h[I]=np.where(d2>0,np.maximum(h[I],base+m),h[I])
    balls(260,22,70,.8); balls(3500,8,24,.9); balls(26000,3,9,1.); balls(60000,1.6,4,1.)
    hs=cv2.GaussianBlur(h.astype(np.float32),(0,0),1.0); wr=lambda a:np.hstack([a[:,-64:],a,a[:,:64]]); q=wr(hs); gx=cv2.Sobel(q,5,1,0,ksize=3)/8; gy=cv2.Sobel(q,5,0,1,ksize=3)/8; nz=1/np.sqrt(1+gx*gx+gy*gy); lit=np.clip((-gx*-.45-gy*-.62*-1+0)*0+(gx*.42+gy*.62+.72)*nz,0,1.6)
    ao=sum(np.clip((cv2.GaussianBlur(q,(0,0),s)-q)/(s*k),-.5,1) for s,k in((4,1.3),(14,1.5),(45,1.6))); v=np.clip(.80+.36*(lit-.62)-.20*ao,0,1.1)[:,64:-64]
    big=wr((fbm(W,H,18,3,.5)-.5).astype(np.float32)); hill=cv2.Sobel(cv2.GaussianBlur(big,(0,0),24),5,0,1,ksize=3)[:,64:-64]; hill/=np.abs(hill).max(); v=.50*cv2.GaussianBlur(v,(0,0),1.6)+.50*cv2.GaussianBlur(wr(v.astype(np.float32)),(0,0),7)[:,64:-64]; v=v+.17*hill-.02; o=np.zeros((H,W,3),np.float32); T=np.array([[0,150,112,86],[.35,196,164,138],[.6,232,214,200],[.8,250,243,238],[1.1,255,255,255]]); 
    for c in range(3): o[...,c]=np.interp(v,T[:,0],T[:,c+1])
    sp=(rng.random((H,W))>.99955).astype(np.float32); sp=cv2.GaussianBlur(sp,(0,0),1.1)*9; o+=sp[...,None]*np.array([90,80,75.]); return cv2.resize(np.clip(o,0,255),(2048,256),interpolation=cv2.INTER_AREA)
if __name__=='__main__':
    for n,f in (('ember',ember),('ice',ice),('snow',snow)): 
        a=f().clip(0,255).astype(np.uint8); cv2.imwrite(n+'.png',a); cv2.imwrite(n+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,84])
    cv2.imwrite('t.png',np.vstack([cv2.imread(n+'.png') for n in('ember','ice','snow')]))
