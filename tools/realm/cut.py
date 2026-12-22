import sys;sys.path.insert(0,'/root/g/up')
from sr import up4
import numpy as np,cv2,onnxruntime as ort,os,json
K=['oak','poplar','cedar','ash','spruce','birch','willow','maple'];ST=['mystic','ancient','sapling','seedling']
o=ort.SessionOptions();o.intra_op_num_threads=2
S=ort.InferenceSession('/root/g/up/isnet-general-use.onnx',o,providers=['CPUExecutionProvider']);IN=S.get_inputs()[0].name
def matte(bgr):
    h,w=bgr.shape[:2];n=max(h,w);p=np.zeros((n,n,3),np.uint8);p[(n-h)//2:(n-h)//2+h,(n-w)//2:(n-w)//2+w]=bgr
    x=cv2.resize(p,(1024,1024),interpolation=cv2.INTER_AREA)[...,::-1].astype(np.float32)/255-.5;m=S.run(None,{IN:x.transpose(2,0,1)[None]})[0][0,0]
    m=((m-m.min())/(m.max()-m.min()+1e-6)*255).astype(np.uint8);return cv2.resize(m,(n,n),interpolation=cv2.INTER_LINEAR)[(n-h)//2:(n-h)//2+h,(n-w)//2:(n-w)//2+w]
# windows in a 1536x1024 sheet
WX=[(22,262),(232,578),(536,940),(880,1240),(1212,1516)]
def sheet(k,st):
    im=cv2.imread(f'/root/g/sheet/{k}_{st}.jpg');h,w=im.shape[:2];s=h/1024;x0=(w-1536*s)/2;return im,s,x0
def top(im,s,x0):
    # the gold frame line above the action row
    a=im[int(380*s):int(440*s),int(x0+150*s):int(x0+500*s)].astype(int);g=(a[...,2]-a[...,0]).mean(1);return 380+int(np.argmax(g))/s
if __name__=='__main__':
    meta={}
    for st in ST:
        for k in K:
            im,s,x0=sheet(k,st);t=top(im,s,x0);t=t if 380<t<425 else 400
            mk=np.zeros(im.shape[:2],np.uint8)
            for q0,q1 in((526,648),(888,974)): mk[int((t+7)*s):int((t+22)*s),int(x0+q0*s):int(x0+q1*s)]=255
            im=cv2.inpaint(im,mk,3,cv2.INPAINT_TELEA)
            for i,(a,b) in enumerate(WX):
                y0=t+(5 if i!=2 else 28);y1=645
                c=im[int(y0*s):int(y1*s),int(x0+a*s):int(x0+b*s)];W,H=round((b-a)*4),round((y1-y0)*4)
                L=cv2.resize(c,(W,H),interpolation=cv2.INTER_LANCZOS4);U=up4(c[...,::-1].copy())[...,::-1];U=cv2.resize(U,(W,H),interpolation=cv2.INTER_AREA)
                out=cv2.addWeighted(U,.5,L,.5,0);n=f'{k}_{st}_a{i}';cv2.imwrite(f'/root/g/pose/{n}.png',out);cv2.imwrite(f'/root/g/pose/{n}_m.png',matte(out));meta[n]=[W,H,t]
            print(st,k,round(t,1),flush=True)
    json.dump(meta,open('/root/g/pose/meta.json','w'))
