import asyncio,sys,json,base64,os,subprocess,re,glob,time
from playwright.async_api import async_playwright
# Demo clips of the gym athlete. First bundle main.clip.js to clip.js with esbuild (loaders: .glb .bin .png .jpg = binary), then: render.py outdir [lift names...]
# mirrors the way back of each rep so frames are drawn once
O=sys.argv[1]; W,H=1440,1080; FPS=24; os.makedirs(O,exist_ok=True); HERE=os.path.dirname(os.path.abspath(__file__)); BD=open(os.path.join(HERE,'clip.js')).read()
src=''.join(open(f).read() for f in sorted(glob.glob(os.path.join(HERE,'../form3d/more-*.src.js'))))
def info(n):
    i=src.index(f"'{n}': {{"); h=src[i:src.index('pose(',i)]; c=re.search(r'cyc: ([\d.]+)',h); return ('loop' if 'loop: 1' in h else 'alt' if 'alt: 1' in h else 'rep'),float(c.group(1)) if c else (4.6 if 'alt: 1' in h else 3.7),'hold: 1' in h
N=sys.argv[2:] or re.findall(r"^  '([a-z0-9-]+)': \{",src,re.M)
def plan(n):
    k,c,hold=info(n)
    if k=='loop':
        t=round(c*FPS); reps=1
        while t*reps<44: reps+=1
        return [i/t for i in range(t)],list(range(t))*reps
    c=c/2 if k=='alt' else c; up=round(c*FPS*.42); hd=round(c*FPS*(.25 if hold else .09)); rs=round(c*FPS*.08)
    f=lambda o:[o+(.42*i/up)*(.5 if k=='alt' else 1) for i in range(up)]+[o+.45*(.5 if k=='alt' else 1)]
    s=lambda b:[b+i for i in range(up)]+[b+up]*hd+[b+i for i in range(up-1,-1,-1)]+[b]*rs
    return (f(0)+f(.5),s(0)+s(up+1)) if k=='alt' else (f(0),s(0))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for n in N:
            if os.path.exists(f'{O}/{n}.mp4'): continue
            t0=time.time(); us,seq=plan(n); pg=await b.new_page(viewport={'width':W,'height':H}); pg.on('pageerror',lambda e:print('ERR',n,str(e)[:300],flush=True))
            await pg.set_content(f'<body style="margin:0;background:#000"><div id=h style="position:relative;width:{W}px;height:{H}px"></div></body>')
            await pg.evaluate("()=>{window.requestAnimationFrame=()=>0;const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){return g.call(this,t,/webgl/.test(t)?Object.assign({},o,{preserveDrawingBuffer:true}):o)}}")
            await pg.add_script_tag(content=BD); await pg.evaluate("async(l)=>{window.C=await CLIP(document.getElementById('h'),l);C.frame(0,null)}",n)
            F=[]
            for u in us: F.append(base64.b64decode((await pg.evaluate("(u)=>{C.frame(u,null);return document.querySelector('#h canvas').toDataURL('image/jpeg',.96)}",u)).split(',')[1]))
            await pg.close(); ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',str(FPS),'-i','-','-c:v','libx264','-preset','slow','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',f'{O}/{n}.tmp.mp4'],stdin=subprocess.PIPE,stderr=subprocess.DEVNULL)
            for i in seq: ff.stdin.write(F[i])
            ff.stdin.close(); ff.wait(); os.rename(f'{O}/{n}.tmp.mp4',f'{O}/{n}.mp4')
            k=info(n)[0]; pi={'loop':0,'alt':len(us)//2-1,'rep':len(us)-1}[k]; open(f'{O}/{n}.jpg','wb').write(F[pi]); print(n,len(us),len(seq),round(time.time()-t0),'s',os.path.getsize(f'{O}/{n}.mp4')//1024,'KB',flush=True)
        await b.close(); print('DONE',flush=True)
asyncio.run(main())
