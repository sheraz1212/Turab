import json, subprocess, soundfile as sf, numpy as np, os, sys
L=[l.split('|',1) for l in open('script.txt').read().strip().split('\n')]
t=0; W=[]; starts=[]; chunks=[]; sr=None
for i,(who,txt) in enumerate(L):
    a,sr=sf.read(f'vo/v{i+1:02d}.wav'); starts.append(round(t,3)); chunks.append(a)
    os.makedirs('work/l',exist_ok=True); open('work/l/s.txt','w').write(txt)
    subprocess.run(['python3','timing.py',f'vo/v{i+1:02d}.wav','work/l/s.txt','--out','work/l'],capture_output=True)
    ws=json.load(open('work/l/words.json'))
    ws=ws['words'] if isinstance(ws,dict) else ws
    for w in ws: W.append([w['w'] if 'w' in w else w['word'], round(t+(w['s'] if 's' in w else w['start']),3)])
    t+=len(a)/sr
sf.write('voice.wav',np.concatenate(chunks),sr)
json.dump(W,open('work/wts.json','w')); print(len(W), round(t,2)); print(starts)
open('web/wt.js','w').write('const WTS=['+','.join(str(s) for _,s in W)+'];\nconst LST='+json.dumps(starts)+';\nconst WHO='+json.dumps([w for w,_ in L])+';\n')
