import subprocess, json, numpy as np, wave
L=[l.split('|',1) for l in open('script.txt').read().strip().split('\n')]
EXTRA={16:.35,17:.3,18:.25,21:2.2,28:.3}   # pause after line (1-based); 21 = conch blast
t=0.08; out=[]; words=[]; inputs=[]; flt=[]; LIP={}
for i,(who,txt) in enumerate(L):
    n=f'{i+1:02d}'; src=f'vo/v{n}.mp3'; dst=f'vo/t/l{n}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',dst],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',dst]))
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
    t+=d+0.12+EXTRA.get(i+1,0)
open('web/lip.js','w').write('const LIP = '+json.dumps({str(k):v for k,v in LIP.items()})+';\n'); json.dump(out,open('work/lines.json','w'),indent=0); json.dump(words,open('work/words.json','w'))
f=';'.join(flt)+';'+''.join(f'[a{i}]' for i in range(len(L)))+f'amix=inputs={len(L)}:normalize=0[o]'
subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',f,'-map','[o]','-ar','48000','voice.wav'],check=True)
for o in out: print(o['i'],o['who'],o['s'],o['e'],o['txt'][:70])
print('END',round(t,2))
