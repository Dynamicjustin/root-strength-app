import cv2,numpy as np,json,os,sys
from multiprocessing import Pool
from PIL import Image
import sys;sys.path.insert(0,'/root/g')
import cuts
D='/home/claude/root-strength-app/guardians/';GD='/home/claude/root-strength-app/gear/';os.makedirs(GD,exist_ok=True);cv2.setNumThreads(1)
K=['oak','poplar','cedar','ash','spruce','birch','willow','maple'];ST=['seedling','sapling','ancient','mystic']
def pose(n):
    b=cv2.imread(f'/root/g/pose/{n}.png');m=cv2.imread(f'/root/g/pose/{n}_m.png',0).astype(np.float32)/255;h,w=b.shape[:2];yy,xx=np.mgrid[0:h,0:w].astype(np.float32)
    t=.075 if n.startswith('oak_seedling') else .03
    e=np.clip(np.minimum.reduce([xx/(w*.20),(w-xx)/(w*.20),(yy-h*t*.6)/(h*.16),(h-yy)/(h*.09)]),0,1);e=e*e*(3-2*e)
    if n=='oak_seedling_a2': m[:int(h*.062)]=0
    if n.startswith('oak_seedling'): m[:int(h*.045)]=0
    # corner scraps of the sheet's frame and lettering
    m[:int(h*.13),:int(w*.07)]=0;e0=np.ones((h,w),np.float32);e0[:int(h*.13),:int(w*.07)]=0
    if n.endswith('_a3'): m[:int(h*.055),:int(w*.36)]=0;e0[:int(h*.055),:int(w*.36)]=0
    if n=='oak_seedling_a3': m[:int(h*.135),:int(w*.34)]=0;e0[:int(h*.135),:int(w*.34)]=0
    e=e*cv2.GaussianBlur(e0,(0,0),h*.012);m=np.ascontiguousarray(m)
    k=np.clip(np.minimum.reduce([(xx+w*.004)/(w*.02),(w-xx+w*.004)/(w*.02),(yy+2)/(h*.02),(h-yy)/(h*.02)]),0,1)
    a=np.maximum(e,np.clip(m*1.15,0,1)*k)
    im=np.dstack([b[...,::-1],(a*255+.5).astype(np.uint8)]);Image.fromarray(im).save(f'{D}gp_{n}.webp',quality=82,alpha_quality=80,method=5)
    q=cv2.resize((m*255).astype(np.uint8),(w//3,h//3),interpolation=cv2.INTER_AREA);z=np.zeros(q.shape+(4,),np.uint8);z[...,3]=q;Image.fromarray(z).save(f'{D}gm_{n}.webp',quality=40,alpha_quality=70,method=5)
    s=230/h;Image.fromarray(im).resize((round(w*s),230),Image.LANCZOS).save(f'{D}gt_{n}.webp',quality=74,alpha_quality=60,method=5)
    return n,w,h
def acc(id):
    f='/root/g/hi/'+id+'.png';hi=os.path.exists(f)
    im=cv2.imread(f if hi else '/root/g/acc/'+id+'.png',-1);h,w=im.shape[:2]
    def sv(q,o,mx,Q=84):
        H,W=q.shape[:2];s=min(1,mx/max(H,W));A=q[...,3:].astype(np.float32)/255;P=np.dstack([q[...,:3]*A,q[...,3].astype(np.float32)]);P=cv2.resize(P,(max(1,round(W*s)),max(1,round(H*s))),interpolation=cv2.INTER_AREA);a=P[...,3:]/255;P[...,:3]=np.where(a>.002,P[...,:3]/np.maximum(a,.002),0)
        P=P.clip(0,255).astype(np.uint8);Image.fromarray(P[...,[2,1,0,3]]).save(o,quality=Q,alpha_quality=88,method=5)
    sv(im,f'{GD}{id}.webp',1000);sv(im,f'{GD}t_{id}.webp',220,78)
    if 'gauntlets' in id or 'greaves' in id:
        for s in'LR':
            q=cv2.imread(f'/root/g/acc/{id}_{s}.png',-1)
            if hi: # same halves, cut from the sharper master
                full=cv2.imread(f'/root/g/acc/{id}.png',-1);ys,xs=None,None
                r=cv2.matchTemplate(full[...,3],q[...,3],cv2.TM_SQDIFF) if q.shape[0]<=full.shape[0] and q.shape[1]<=full.shape[1] else None
                if r is not None:
                    _,_,(x,y),_=cv2.minMaxLoc(r);c=im[y*2:(y+q.shape[0])*2,x*2:(x+q.shape[1])*2].copy();c[...,3]=cv2.resize(q[...,3],(c.shape[1],c.shape[0]),interpolation=cv2.INTER_CUBIC);q=c
            sv(cuts.apply(q,id),f'{GD}f_{id}_{s}.webp',720)
    else: sv(cuts.apply(im,id),f'{GD}f_{id}.webp',760 if not id.endswith('ring') else 300)
    return id
if __name__=='__main__':
    import cuts
    ids=[f'{k}_{s}' for k in K[:7] for s in['crown','armour','amulet','blade','shield','gauntlets','greaves','cloak','ring','lantern']]
    with Pool(2) as p:
        if 'pose' in sys.argv: r=p.map(pose,[f'{k}_{s}_a{i}' for k in K for s in ST for i in range(5)]);json.dump({n:[w,h] for n,w,h in r},open('/root/g/posesize.json','w'))
        if 'acc' in sys.argv: p.map(acc,ids)
