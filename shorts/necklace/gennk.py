import sys, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro('kok/kokoro-v1.0.onnx', 'kok/voices-v1.0.bin'); V = {'N': 'am_puck', 'ME': 'am_puck', 'MAIL': 'am_adam', 'GIBBS': 'am_eric', 'GIRL': 'af_bella', 'DAD': 'am_michael', 'MOM': 'af_heart', 'BEN': 'am_michael', 'KNIGHT': 'am_fenrir'}; sp = float(sys.argv[1]); tot = 0
for i, l in enumerate(open('nk/script.txt').read().strip().split('\n')):
    w, txt = l.split('|', 1); a, sr = k.create(txt, voice=V[w], speed=sp, lang='en-us'); sf.write(f'nk/vo/v{i+1:02d}.wav', a, sr); tot += len(a) / sr; print(i + 1, round(len(a) / sr, 2))
print('total', round(tot, 1))
