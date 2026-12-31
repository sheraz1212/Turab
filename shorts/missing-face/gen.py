import sys, soundfile as sf
from kokoro_onnx import Kokoro
K='/tmp/claude-0/s/880036734469/scratchpad/kok/'
k = Kokoro(K+'kokoro-v1.0.onnx', K+'voices-v1.0.bin')
V = {'N':'am_puck','GIRL': 'af_sky','LEO':'am_michael','DRIVER':'am_onyx'}
sp = float(sys.argv[1]); tot = 0; only = sys.argv[2:] 
for i, l in enumerate(open('script.txt').read().strip().split('\n')):
    if only and str(i+1) not in only: continue
    w, txt = l.split('|', 1); a, sr = k.create(txt, voice=V[w], speed=sp, lang='en-us'); sf.write(f'vo/v{i+1:02d}.wav', a, sr); tot += len(a)/sr; print(i+1, round(len(a)/sr, 2))
print('total', round(tot, 1))
