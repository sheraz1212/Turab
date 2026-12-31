import soundfile as sf, numpy as np
D=66.0
a,sr=sf.read('voice.wav'); n=int(D*30); r=[]
for i in range(n):
    s=a[int(i*sr/30):int((i+1)*sr/30)]; r.append(float(np.sqrt(np.mean(s**2))) if len(s) else 0)
r=np.array(r); m=np.percentile(r[r>0.005],85)
open('web/lip.js','w').write('const LIP=['+','.join('2' if v>m*0.55 else '1' if v>m*0.2 else '0' for v in r)+'];\n')
