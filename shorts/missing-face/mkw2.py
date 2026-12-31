import json, soundfile as sf, numpy as np, re
L=[l.split('|',1) for l in open('script.txt').read().strip().split('\n')]
GAP = 0.13; t=0; W=[]; starts=[]; chunks=[]; sr=None
def syl(w):
    w=re.sub('[^a-z]','',w.lower()) or 'a'; n=len(re.findall('[aeiouy]+',w)); return max(1,n-(1 if w.endswith('e') and n>1 else 0))
for i,(who,txt) in enumerate(L):
    a,sr=sf.read(f'vo/v{i+1:02d}.wav'); starts.append(round(t,3)); chunks.append(a)
    fr=int(sr*0.02); e=np.array([np.sqrt(np.mean(a[j:j+fr]**2)) for j in range(0,len(a)-fr,fr)]); on=np.where(e>e.max()*0.06)[0]
    s0=on[0]*0.02; s1=(on[-1]+1)*0.02; ws=txt.split(); wt=[syl(w)+(0.6 if re.search('[,.!?]$',w) else 0) for w in ws]; tot=sum(wt); c=s0
    for w,k in zip(ws,wt): W.append([w, round(t+c,3)]); c+=(s1-s0)*k/tot
    t+=len(a)/sr+GAP; chunks.append(np.zeros(int(GAP*sr)))
sf.write('voice.wav',np.concatenate(chunks),sr)
json.dump(W,open('work/wts.json','w')); print(len(W), round(t,2)); print(starts)
open('web/wt.js','w').write('const WTS=['+','.join(str(s) for _,s in W)+'];\nconst LST='+json.dumps(starts)+';\nconst WHO='+json.dumps([w for w,_ in L])+';\n')
E=[W[i+1][1]-0.02 if i+1<len(W) else t for i in range(len(W))]
json.dump([{'w':w,'s':st,'e':round(min(e,st+0.8),3)} for (w,st),e in zip(W,E)],open('work/words_cap.json','w'))
