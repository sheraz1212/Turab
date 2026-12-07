import subprocess, json, os
L=[l.split('|',1) for l in open('/home/user/Turab/shorts/money-box/script.txt').read().strip().split('\n')]
t=0.12; out=[]; words=[]; inputs=[]; flt=[]
for i,(who,txt) in enumerate(L):
    n=f'{i+1:02d}'; src=f'vo/l{n}.mp3'; dst=f'vo/t/l{n}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',dst],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',dst]))
    if i>0: t+= 0.4 if (who!='N' or L[i-1][0]!='N') else 0.22
    t+={1:0.35,5:0.8,6:0.4,10:0.8,11:0.5,12:0.4}.get(i,0)
    out.append({'i':i+1,'who':who,'s':round(t,3),'e':round(t+d,3),'txt':txt})
    open('work/_t.txt','w').write(txt)
    subprocess.run(['python3','timing.py',dst,'work/_t.txt','--out','work/_o'],check=True,capture_output=True)
    for w in json.load(open('work/_o/words.json')): words.append({'w':w['w'],'s':round(w['s']+t,3),'e':round(w['e']+t,3),'who':who})
    inputs+=['-i',dst]; flt.append(f'[{i}]adelay={int(t*1000)}|{int(t*1000)}[a{i}]')
    t+=d
json.dump(out,open('work/lines.json','w'),indent=0); json.dump(words,open('work/words.json','w'))
f=';'.join(flt)+';'+''.join(f'[a{i}]' for i in range(len(L)))+f'amix=inputs={len(L)}:normalize=0[o]'
subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',f,'-map','[o]','-ar','48000','voice.wav'],check=True)
for o in out: print(o['i'],o['who'],o['s'],o['e'],o['txt'][:50])
print('END',round(t,2))
