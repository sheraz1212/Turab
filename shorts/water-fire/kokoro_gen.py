import sys, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro('kok/kokoro-v1.0.onnx', 'kok/voices-v1.0.bin'); voice = sys.argv[1]; sp = float(sys.argv[2])
for i, l in enumerate(open('wf/script.txt').read().strip().split('\n')):
    txt = l.split('|', 1)[1]; a, sr = k.create(txt, voice=voice, speed=sp, lang='en-us'); sf.write(f'wf/vo/v{i+1:02d}.wav', a, sr); print(i + 1, round(len(a) / sr, 2))
