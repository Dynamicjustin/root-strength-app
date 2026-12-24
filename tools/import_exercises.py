#!/usr/bin/env python3
"""Adds a pack of exercise GIFs to the library.

  python3 tools/import_exercises.py GIF_FOLDER tools/packs/NAME.json [--check]

NAME.json is a list, one entry per exercise (copy an older pack as a pattern):
  gif   file name without .gif          id    short unique id, never change it later (members' logs use it)
  g     muscle group (Library chips)    eq    equipment      ty  Compound, Isolation, Core, Power, Cardio or Mobility
  name, alt (extra search words), m (muscles), lvl, how (3 steps), body, bad (3 mistakes)
  c     'Core', 'Cardio' or 'Recovery' when it is not a strength lift     t  'sec' or 'min' for timed ones
It stops on duplicates, warns on look-alikes, makes the five clip files the app needs and rewrites packs/exercises.js.
--check only looks for duplicates. --words updates the text and keeps the clips. Needs ffmpeg, Pillow and node."""
import glob, json, os, re, subprocess, sys, tempfile
from PIL import Image
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
GROUPS = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Power', 'Cardio', 'Recovery']
EQ = ['Barbell', 'Dumbbell', 'Cable', 'Machine', 'Kettlebell', 'Band', 'Bench', 'Bodyweight', 'Other']
TY = ['Compound', 'Isolation', 'Core', 'Power', 'Cardio', 'Mobility']
NEED = ['gif', 'id', 'name', 'g', 'eq', 'ty', 'm', 'lvl', 'how', 'body', 'bad']

def library():
    js = ("global.window={};global.document={createElement(){return{}}};global.screen={width:400,height:800};"
          "const fs=require('fs');for(const f of ['packs/exercises.js','exercises.js'])if(fs.existsSync(f))(0,eval)(fs.readFileSync(f,'utf8'));"
          "console.log(JSON.stringify(window.RS_X.list.map(x=>[x.id,x.name,x.clip||''])))")
    return json.loads(subprocess.run(['node', '-e', js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)

norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower().replace('single-arm', 'one arm'))
words = lambda s: set(re.findall(r'[a-z]+', s.lower())) - {'the', 'with', 'barbell', 'standing'}

def make(gif, out):
    """square GIF -> 4:3 clip on black with soft edges, frames in between filled in so it moves smoothly"""
    im = Image.open(gif); n = im.n_frames; dur = 0
    for i in range(n): im.seek(i); dur += im.info['duration']
    dur /= 1000; w, h = im.size; k = f'min(1,min(X,W-1-X)/({w}*0.09))'
    with tempfile.TemporaryDirectory() as t:
        mid = os.path.join(t, 'm.mkv')
        # three turns of the loop go in and the middle one is kept, so the join is smooth too
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-stream_loop', '2', '-i', gif, '-vf', f'minterpolate=fps=25:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,trim=start={dur}:duration={dur},setpts=PTS-STARTPTS', '-c:v', 'ffv1', mid], check=True)
        soft = f"format=gbrp,geq=r='r(X,Y)*{k}':g='g(X,Y)*{k}':b='b(X,Y)*{k}'"
        for suf, H, crf in (('', 960, 21), ('_m', 810, 24), ('_s', 252, 27)):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mid, '-vf', f'{soft},scale=-2:{H}:flags=lanczos,pad={H*4//3}:{H}:(ow-iw)/2:0:black,format=yuv420p', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', str(crf), '-movflags', '+faststart', out + suf + '.mp4'], check=True)
        png = os.path.join(t, 'p.png')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(dur * .3), '-i', out + '.mp4', '-frames:v', '1', png], check=True)
        p = Image.open(png).convert('RGB'); p.resize((720, 540), 1).save(out + '.webp', quality=82); p.resize((264, 198), 1).save(out + '_t.webp', quality=74)

def main():
    src, meta = sys.argv[1:3]; pack = json.load(open(meta, encoding='utf-8')); mine = {e['id'] for e in pack}; bad = 0
    # exercises from this same pack are being updated, not duplicated
    lib = [x for x in library() if x[0] not in mine]
    for e in pack:
        miss = [k for k in NEED if not e.get(k)]
        if miss or e['g'] not in GROUPS or e['eq'] not in EQ or e['ty'] not in TY: print('FIX  ', e.get('id'), 'missing or unknown:', miss or (e['g'], e['eq'], e['ty'])); bad = 1; continue
        if not os.path.exists(os.path.join(src, e['gif'] + '.gif')): print('FIX  ', e['id'], 'no', e['gif'] + '.gif'); bad = 1
        for i, n, c in lib:
            if norm(n) == norm(e['name']) or c == e['gif']: print('DUPLICATE', e['name'], '=', n); bad = 1
            else:
                a, b = words(n), words(e['name'])
                if len(a & b) / len(a | b) >= .6: print('look-alike:', e['name'], '/', n, '(check that these are different moves)')
    if len(mine) < len(pack): print('FIX   the same id is used twice'); bad = 1
    if bad: sys.exit('Nothing was changed.')
    if '--check' in sys.argv: return print('No duplicates.')
    if '--words' not in sys.argv:
      for e in pack: make(os.path.join(src, e['gif'] + '.gif'), os.path.join(ROOT, 'exercises', e['gif'])); print('made', e['gif'])
    al = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'tools', 'packs', 'exercises_*.json'))):
        for e in json.load(open(f, encoding='utf-8')): e = dict(e); e['clip'] = e.pop('gif'); al.append(e)
    with open(os.path.join(ROOT, 'packs', 'exercises.js'), 'w', encoding='utf-8') as o:
        o.write('/* Made by tools/import_exercises.py from tools/packs/exercises_*.json. Edit those, not this. */\nwindow.RS_X_PACKS = ' + json.dumps(al, ensure_ascii=False, indent=1) + ';\n')
    print(len(al), 'exercises in packs/exercises.js. Now run tools/build.py.')
main()
