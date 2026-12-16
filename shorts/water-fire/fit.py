# place each voice line at its planned start (estimated W), speed up with atempo if it overruns its slot
import subprocess, json
L=[l.split('|',1) for l in open('script.txt').read().strip().split('\n')]
W=lambda i: 0.1+i*0.274
starts=[]; k=0
for who,txt in L: starts.append(W(k)); k+=len(txt.split())
END=W(k)+0.3
words=[]; inputs=[]; flt=[]
for i,(who,txt) in enumerate(L):
    n=f'{i+1:02d}'; src=f'vo/v{n}.wav'; raw=f'vo/t/r{n}.wav'; dst=f'vo/t/l{n}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse','-ar','48000','-ac','1',raw],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',raw]))
    slot=(starts[i+1] if i+1<len(L) else END)-starts[i]-0.08; tempo=max(1.0,d/slot)
    subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f'atempo={tempo:.4f}',dst],check=True)
    open('work/_t.txt','w').write(txt); subprocess.run(['python3','timing.py',dst,'work/_t.txt','--out','work/_o'],check=True,capture_output=True)
    for w in json.load(open('work/_o/words.json')): words.append({'w':w['w'],'s':round(w['s']+starts[i],3),'e':round(w['e']+starts[i],3),'who':who})
    t=starts[i]; inputs+=['-i',dst]; flt.append(f'[{i}]adelay={int(t*1000)}|{int(t*1000)}[a{i}]')
    print(i+1, round(starts[i],2), round(d,2), round(slot,2), round(tempo,3))
json.dump(words,open('work/words.json','w'))
json.dump([{'w':'x','s':W(j)} for j in range(k)],open('work/words_est.json','w'))
f=';'.join(flt)+';'+''.join(f'[a{i}]' for i in range(len(L)))+f'amix=inputs={len(L)}:normalize=0[o]'
subprocess.run(['ffmpeg','-v','error','-y',*inputs,'-filter_complex',f,'-map','[o]','-ar','48000','voice.wav'],check=True)
print('END',END)
