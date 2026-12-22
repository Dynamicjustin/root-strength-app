# Victory: the sword leans on the shield that stands at the bottom left; held swords: see hold.py
import json,os
SZ=json.load(open('/root/g/posesize.json'))
def apply(A):
    H=json.load(open('/root/g/hold.json'))
    for k,d in A.items():
        if k in H and 'hn' not in d:
            h=H[k];b=list(h['bl']);W,Ht=SZ[k]
            if k.endswith('_a1') and b[3]>97.5:
                L=(((b[2]-b[0])*W)**2+((b[3]-b[1])*Ht)**2)**.5;dy=(97.5-b[1])*Ht;b[3]=97.5;b[2]=round(b[0]-max(0,L*L-dy*dy)**.5/W,2)
            d['bl']=b;d['HR']=h['HR'];d['GH']=h['GH']
        elif 'hn' in d and k.endswith('a2'):d['GH2']=1
        if k.endswith('_a4'):
            W,Ht=SZ[k];f=Ht/W*1.2016;x,y,h,r,w=d['SH'];s=h/39;b=y+h/2;P=(x+3.2*s*f,b-40.5*s);T=(x+18.6*s*f,b+1);d['bl']=[round(v,2) for v in(P[0]+.13*(T[0]-P[0]),P[1]+.13*(T[1]-P[1]),*T)];d['BG']=1
            L=((15.4*s*f/f*1.2016)**2+(41.5*s)**2)**.5;d['bu']=[round(v,2) for v in(x+4*f,b-L*.87,x+2*f,b+1)] # no shield: planted upright
