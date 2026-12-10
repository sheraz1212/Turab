import subprocess, json
L=[l.split('|',1) for l in open('/home/user/Turab/shorts/ammon-doc/script.txt').read().strip().split('\n')]
# extra pause (s) after dramatic lines (1-based index)
EXTRA={1:.5,7:.4,9:.6,10:.5,15:.3,16:.4,17:.3,23:.4,26:.3,28:.4,32:.5,33:.4,39:.6,42:.5,43:.4,44:.6,45:.5,46:.3,47:.3,51:.4,53:.4}
t=0.1; out=[]; words=[]; inputs=[]; flt=[]
LIP={}
import numpy as np, wave
for i,(who,txt) in enumerate(L):
    n=f'{i+1:02d}'; src=f'vo2/v{n}.mp3'; dst=f'vo/t/l{n}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',dst],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',dst]))
    if i>0: t+=(0.25 if who=='N' and L[i-1][0]=='N' else 0.4)+EXTRA.get(i,0)
    out.append({'i':i+1,'who':who,'s':round(t,3),'e':round(t+d,3),'txt':txt})
    open('work/_t.txt','w').write(txt)
    subprocess.run(['python3','timing.py',dst,'work/_t.txt','--out','work/_o'],check=True,capture_output=True)
    for w in json.load(open('work/_o/words.json')): words.append({'w':w['w'],'s':round(w['s']+t,3),'e':round(w['e']+t,3),'who':who})
    if who!='N':
        w=wave.open(dst); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768; sr=w.getframerate()
        for k in range(int(d*30)):
            seg=a[int(k*sr/30):int((k+1)*sr/30)]; r=np.sqrt((seg**2).mean()) if len(seg) else 0
            LIP[int(round((t+k/30)*30))]=0 if r<0.02 else (1 if r<0.08 else 2)
    inputs+=['-i',dst]; flt.append(f'[{i}]adelay={int(t*1000)}|{int(t*1000)}[a{i}]')
    t+=d
open('web/lip.js','w').write('const LIP = '+json.dumps({str(k):v for k,v in LIP.items()})+';\n'); json.dump(out,open('work/lines.json','w'),indent=0); json.dump(words,open('work/words.json','w'))
f=';'.join(flt)+';'+''.join(f'[a{i}]' for i in range(len(L)))+f'amix=inputs={len(L)}:normalize=0[o]'
subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',f,'-map','[o]','-ar','48000','voice.wav'],check=True)
for o in out: print(o['i'],o['who'],o['s'],o['e'],o['txt'][:60])
print('END',round(t,2))
