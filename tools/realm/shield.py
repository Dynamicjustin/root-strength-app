# sprint and roar: the shield stands on the ground at the bottom left. [centre x, bottom y, height, tilt, width]
S={'a3':{'seedling':(13,95,34,-9,.92),'sapling':(12,95,36,-9,.92),'ancient':(12,95,38,-9,.92),'mystic':(12,95,40,-9,.92)},
   'a4':{'seedling':(14,96,34,-8,.94),'sapling':(13,96,37,-8,.94),'ancient':(12,96,39,-8,.94),'mystic':(12,96,40,-8,.94)}}
def apply(A):
    for n,d in A.items():
        k,s,p=n.split('_')
        if p in S:x,b,h,r,w=S[p][s];d['SH']=[x,b-h/2,h,r,w];d['SG']=1
def L(a,b,t):return a+(b-a)*t
_first=apply
def apply(A):
    _first(A)
    for n,d in A.items():
        k,s,p=n.split('_')
        if p in S:continue
        g=d.get('G2');h1=d.get('G1');z=d['SH'];d.pop('SG',None)
        if not g: # Poplar Seedling's lunge hides both hands: the shield stands beside him
            d['SH']=[13,79,32,-9,.92];d['SG']=1;continue
        up=g[5]<g[1]-6
        if p=='a0':
            sz={'seedling':30,'sapling':32,'ancient':38,'mystic':42}[s];x=L(g[2],g[4],.55)+1.5;y=L(g[3],g[5],.5);d['SH']=[x,min(y,98-sz/2),sz,6,.88]
        elif p=='a1':
            if up: d['SH']=[L(g[0],g[2],.8)+2,L(g[1],g[3],.8),28,6,.85]          # boulder lift: on the raised forearm
            elif abs(g[4]-h1[4])<9:                                              # hands together: held in the lap with both hands
                c=(g[4]+h1[4])/2;y=(g[5]+h1[5])/2;sz={'seedling':25,'sapling':27,'ancient':30,'mystic':32}[s];d['SH']=[c,min(y+1.5,98-sz/2),sz,0,.95]
            else:
                sz={'seedling':28,'sapling':30,'ancient':32}[s];d['SH']=[L(g[2],g[4],.75)+1.5,min(L(g[3],g[5],.75),98-sz/2),sz,6,.9]
        else:
            if up: d['SH']=[L(g[2],g[4],.15)+1,L(g[3],g[5],.05),32,8,.85]
            elif g[4]<70 and h1[0]-h1[4]>7 and h1[5]<75:                         # one fist planted: the free arm carries the shield, the planted one the blade
                d['SH']=[L(h1[2],h1[4],.6),L(h1[3],h1[5],.6)+1,34,-10,.86];d['bl']=[g[4]+1,g[5]-6,g[4]+27,g[5]-13];d['hn']=[g[4],g[5]-7,4,6]
            elif s in('ancient','mystic'): d['SH']=[L(g[2],g[4],.25)+1,L(g[3],g[5],.05),36,-14,.82]
            else: d['SH']=[L(g[2],g[4],.6)+1,L(g[3],g[5],.6),30,-6,.86]
        d['SH']=[round(v,2) for v in d['SH']]
