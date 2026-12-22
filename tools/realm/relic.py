# the Relic is never worn: it stands on the ground at the bottom right, clear of the shield
import json,math
SZ=json.load(open('/root/g/posesize.json'))
HT={'seedling':21,'sapling':22,'ancient':23,'mystic':24}
def apply(A):
    for n,d in A.items():
        k,s,p=n.split('_');w,h=SZ[n];ar=w/h;H=HT[s];bot=97;half=H*.70/ar/2;x=100-half-(1 if ar>1.2 else -3)
        if d.get('SH') and not d.get('SG'):   # keep a gap from a shield that is held on the same side
            sx,sy,sh,_,sw=d['SH'];b=sh/2;a=sh*.80*sw/ar/2;need=0
            for i in range(21):
                y=bot-H+H*i/20;v=(y-sy)/b
                if abs(v)<1:need=max(need,sx+a*math.sqrt(1-v*v))
            if need:x=max(x,need+1.2+half)
        x=min(x,100+9/ar-half);d['ln']=[round(x,2),round(bot-.9*H,2),H];d['LG']=1
