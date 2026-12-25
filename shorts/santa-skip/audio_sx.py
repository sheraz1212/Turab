# Premium orchestral score (GM soundfont via fluidsynth) + synthesized SFX + stereo mix for "Why Did Santa Skip Only ONE House?"
import pretty_midi as pm, numpy as np, subprocess, soundfile as sf, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; DUR = 64.4; OUT = 'aud'
M = pm.PrettyMIDI(initial_tempo=100)
INS = {}
def ins(name, prog, drum=False):
    if name not in INS: i = pm.Instrument(program=prog, is_drum=drum, name=name); INS[name] = i; M.instruments.append(i)
    return INS[name]
def N(name, prog, pitch, t0, t1, vel=80):
    ins(name, prog).notes.append(pm.Note(velocity=int(max(1, min(127, vel))), pitch=int(pitch), start=float(t0), end=float(t1)))
nn = pm.note_name_to_number
CH = {'D': ['D', 'F#', 'A'], 'Bm': ['B', 'D', 'F#'], 'G': ['G', 'B', 'D'], 'A': ['A', 'C#', 'E'], 'Em': ['E', 'G', 'B'], 'F#m': ['F#', 'A', 'C#'],
      'Dm': ['D', 'F', 'A'], 'Bb': ['A#', 'D', 'F'], 'Gm': ['G', 'A#', 'D'], 'A7': ['A', 'C#', 'G'], 'C': ['C', 'E', 'G'], 'E': ['E', 'G#', 'B'], 'C#m': ['C#', 'E', 'G#'], 'Am': ['A', 'C', 'E']}
def notes(ch, oct): return [nn(n + str(oct)) for n in CH[ch]]
def pad(name, prog, chords, t0, dt, oct=4, vel=60, bass=None):
    for k, c in enumerate(chords):
        a = t0 + k * dt
        for p in notes(c, oct): N(name, prog, p, a, a + dt * 1.02, vel)
        if bass: N(bass[0], bass[1], notes(c, 2)[0], a, a + dt * 0.98, vel + 10)
def arp(name, prog, chords, t0, dt, step, oct=5, vel=70, pat=(0, 1, 2, 3, 2, 1)):
    for k, c in enumerate(chords):
        ns = notes(c, oct); ns = ns + [ns[0] + 12]; a = t0 + k * dt; j = 0
        while a + j * step < t0 + (k + 1) * dt - 1e-3:
            N(name, prog, ns[pat[j % len(pat)]], a + j * step, a + j * step + step * 1.6, vel - (j % 2) * 10); j += 1
def mel(name, prog, seq, t0, vel=85, oct=0):
    t = t0
    for p, d in seq:
        if p: N(name, prog, nn(p) + 12 * oct, t, t + d * 0.95, vel)
        t += d
CEL, GLK, MBX, TUB, HRP, STR, SLW, PIZ, CHO, HRN, BRS, TRP, TIM, PNO, FLT, BSN, CB = 8, 9, 10, 14, 46, 48, 49, 45, 52, 60, 61, 56, 47, 0, 73, 70, 43
# A 0-12.8 magical Christmas Eve (D major)
A = ['D', 'Bm', 'G', 'A', 'D', 'Bm', 'G', 'A7']
pad('str', STR, A, 0, 1.6, 4, 58, bass=('cb', PIZ))
arp('harp', HRP, A, 0, 1.6, 0.2, 4, 62)
mel('cel', CEL, [('F#5', .4), ('A5', .4), ('D6', .8), ('C#6', .4), ('B5', .4), ('A5', .8), ('G5', .4), ('B5', .4), ('D6', .8), ('E6', .8), ('C#6', .8),
                 ('F#6', .4), ('E6', .4), ('D6', .8), ('B5', .4), ('C#6', .4), ('D6', .8), ('B5', .4), ('G5', .4), ('A5', .8), ('E6', .8), ('A6', .8)], 0, 92)
mel('flt', FLT, [('A5', 1.6), ('B5', 1.6), ('D6', 1.6), ('C#6', 1.6), ('F#6', 1.6), ('D6', 1.6), ('B5', 1.6), ('C#6', 1.6)], 0, 55)
pad('cho', CHO, ['D', 'G', 'D', 'A'], 6.4, 1.6, 4, 50)
for t in [5.84, 6.86, 7.5, 8.15, 9.69, 10.88]:
    for j, p in enumerate(['D6', 'F#6', 'A6', 'D7', 'F#7']): N('glk', GLK, nn(p), t + j * 0.05, t + j * 0.05 + 0.5, 85)
# B 12.8-19.5 the skip: sad D minor
B = ['Dm', 'Bb', 'Gm', 'A']
pad('slw', SLW, B, 12.85, 1.62, 4, 62, bass=('cb2', CB))
mel('pno', PNO, [('A4', .8), ('F4', .8), ('D5', 1.6), ('C5', .8), ('A#4', .8), ('A4', 1.6), ('F4', .8), ('E4', .8), ('D4', 1.6)], 13.0, 70)
pad('slw', SLW, ['Dm'], 19.33, 0.25, 4, 50)
N('tub', TUB, nn('D4'), 12.85, 15, 70)
# C 19.5-22.7 morning (gentle G) / 22.7-26.2 tease / 26.2-28.7 lonely
pad('str', STR, ['G', 'Em', 'C', 'D'], 19.53, 0.8, 4, 48, bass=('cb', PIZ))
arp('glk2', MBX, ['G', 'Em', 'C', 'D'], 19.53, 0.8, 0.2, 5, 60)
mel('bsn', BSN, [('D3', .25), ('D3', .25), ('B2', .25), ('E3', .25), ('D3', .5), ('B2', .5), ('D3', .25), ('D3', .25), ('B2', .25), ('E3', .25), ('D3', .5), ('B2', .5),
                 ('G3', .25), ('F#3', .25), ('E3', .25), ('D3', .25), ('C#3', .5), ('C3', .6)], 22.75, 95)
for k in range(14): N('piz', PIZ, [nn('G3'), nn('D3')][k % 2], 22.75 + k * 0.25, 22.95 + k * 0.25, 85)
pad('slw', SLW, ['Em', 'C'], 26.21, 1.26, 4, 45)
mel('pno', PNO, [('B4', .6), ('G4', .6), ('E4', 1.3)], 26.4, 60)
# D 28.7-32.1 the star (mystery shimmer)
arp('cel', CEL, ['E', 'C#m', 'A', 'E'], 28.73, 0.85, 0.106, 5, 70, pat=(0, 1, 2, 3))
pad('cho', CHO, ['E', 'C#m', 'A', 'E'], 28.73, 0.85, 4, 55)
N('tub', TUB, nn('E5'), 30.47, 32, 80); N('tub', TUB, nn('B4'), 31.14, 32.1, 70)
# E 32.1-38.2 the bells return: ostinato build, landing hit
E2 = ['D', 'G', 'Em', 'A', 'D', 'G', 'A']
arp('str2', STR, E2, 32.06, 0.67, 0.1675, 4, 72, pat=(0, 2, 1, 2))
pad('brs', BRS, ['D', 'G', 'Em', 'A', 'D', 'G', 'A'], 32.06, 0.67, 3, 55)
for k in range(28): N('tim', TIM, nn('D2') if k % 4 < 2 else nn('A1'), 32.06 + k * 0.167, 32.2 + k * 0.167, 50 + k * 2)
mel('trp', TRP, [('A4', .67), ('B4', .67), ('D5', .67), ('E5', .67), ('F#5', .67), ('G5', .67), ('A5', .7)], 32.06, 80)
for p in ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5']: N('brs', BRS, nn(p), 36.8, 38.1, 105)
N('tub', TUB, nn('D5'), 36.8, 38.2, 100)
# F 38.2-48.6 Santa: warm horn theme
F = ['D', 'F#m', 'G', 'D', 'Bm', 'G', 'Em', 'A']
pad('slw', SLW, F, 38.22, 1.3, 4, 55, bass=('cb2', CB))
arp('harp', HRP, F, 38.22, 1.3, 0.217, 4, 55)
mel('hrn', HRN, [('F#4', .65), ('A4', .65), ('A4', .65), ('C#5', .65), ('B4', 1.3), ('A4', .65), ('F#4', .65), ('D5', .65), ('C#5', .65), ('B4', 1.3), ('G4', .65), ('B4', .65), ('A4', 1.3)], 38.22, 78)
mel('cel', CEL, [('D6', .325), ('F#6', .325), ('A6', .65)] * 2, 46.59, 70)
# G 48.6-57.6 flight: triumphant
G2 = ['D', 'A', 'Bm', 'G', 'D', 'A', 'G', 'A']
pad('str', STR, G2, 48.64, 1.12, 4, 80, bass=('cb2', CB))
pad('brs', BRS, G2, 48.64, 1.12, 3, 75)
pad('cho', CHO, G2, 48.64, 1.12, 4, 72)
arp('harp', HRP, G2, 48.64, 1.12, 0.14, 5, 68)
mel('trp', TRP, [('A4', .56), ('D5', .56), ('E5', .56), ('F#5', .56), ('D5', .56), ('F#5', .56), ('G5', .56), ('A5', .56), ('A5', .56), ('B5', .56), ('A5', .56), ('F#5', .56), ('G5', .56), ('E5', .56), ('A5', 1.12)], 48.64, 92)
for k in range(9): N('tim', TIM, nn('D2'), 48.64 + k * 1.12, 48.9 + k * 1.12, 95)
mel('glk', GLK, [('A6', .14), ('D7', .14), ('F#7', .14), ('A7', .3)], 48.64, 90)
# H 57.6-64.4 tender ending
H = ['G', 'D', 'Em', 'C', 'G', 'A', 'D']
pad('slw', SLW, H[:6], 57.6, 0.88, 4, 55, bass=('cb2', CB))
mel('mbx', MBX, [('B5', .44), ('D6', .44), ('A5', .88), ('G5', .44), ('B5', .44), ('E5', .88), ('G5', .44), ('A5', .44), ('B5', .88), ('A5', .88), ('F#5', .88)], 57.6, 85)
for p in ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5']: N('slw', SLW, nn(p), 62.88, 64.4, 70)
N('tub', TUB, nn('D5'), 62.88, 64.4, 85); N('cel', CEL, nn('D7'), 63.16, 64.4, 80); N('cel', CEL, nn('A6'), 63.36, 64.4, 70)
os.makedirs(OUT, exist_ok=True); M.write(f'{OUT}/score.mid')
subprocess.run(['fluidsynth', '-ni', '-g', '0.5', '-r', str(SR), '-F', f'{OUT}/score.wav', '-o', 'synth.reverb.active=1', '-o', 'synth.reverb.room-size=0.75', '-o', 'synth.reverb.level=0.6', '-o', 'synth.chorus.active=1',
                '/usr/share/sounds/sf2/FluidR3_GM.sf2', f'{OUT}/score.mid'], check=True, capture_output=True)
mus, sr = sf.read(f'{OUT}/score.wav'); assert sr == SR
n = int(DUR * SR); mus = np.pad(mus, ((0, max(0, n - len(mus))), (0, 0)))[:n]
# ---------------- SFX (stereo) ----------------
rng = np.random.default_rng(7); sfx = np.zeros((n, 2))
def put(x, t, g=1.0, pan=0.0):
    i = int(t * SR); x = x if x.ndim == 2 else np.stack([x * (1 - max(0, pan)), x * (1 + min(0, pan))], 1)
    e = min(n, i + len(x)); sfx[i:e] += x[:e - i] * g
def env(L, a=0.005, r=0.3):
    t = np.arange(L) / SR; return np.minimum(1, t / a) * np.exp(-t / r)
def bell1(f, L=0.35):
    t = np.arange(int(L * SR)) / SR; x = sum(np.sin(2 * np.pi * f * m * t) * w for m, w in [(1, 1), (2.76, 0.5), (5.4, 0.25), (8.9, 0.12)]); return x * env(len(t), 0.001, 0.06)
def sleigh(t0, t1, g=0.25, pan=0):
    t = t0
    while t < t1:
        for k in range(3):
            put(bell1(rng.uniform(4200, 6800)), t + k * 0.012 + rng.uniform(0, 0.01), g * (1 if int(t / 0.125) % 2 == 0 else 0.55) * rng.uniform(0.6, 1), pan + rng.uniform(-0.3, 0.3))
        t += 0.125
def whoosh(t, L=1.2, g=0.5, up=True):
    m = int(L * SR); x = rng.normal(size=m); tt = np.arange(m) / m
    out = np.zeros(m)
    for k in range(0, m, 1024):
        fc = 300 + 2500 * (tt[k] if up else 1 - tt[k]) ** 1.5; sos = butter(2, [max(100, fc * 0.6), min(SR / 2 - 100, fc * 1.6)], 'band', fs=SR, output='sos'); out[k:k + 1024] = sosfilt(sos, x[k:k + 1024])
    out *= np.sin(np.pi * tt) ** 2; put(np.stack([out * (1 - tt), out * tt], 1), t, g)
def sparkle(t, g=0.18, k=10):
    for j in range(k): put(bell1(rng.uniform(2500, 7000), 0.5), t + j * 0.035 + rng.uniform(0, 0.02), g * (1 - j / k * 0.5), rng.uniform(-0.8, 0.8))
def thud(t, g=0.5):
    m = int(0.35 * SR); tt = np.arange(m) / SR; x = np.sin(2 * np.pi * (90 - 40 * tt / 0.35) * tt) * np.exp(-tt / 0.08) + sosfilt(butter(2, 900, 'low', fs=SR, output='sos'), rng.normal(size=m)) * np.exp(-tt / 0.03) * 0.6
    put(x, t, g, rng.uniform(-0.4, 0.4))
def crackle(t0, t1, g=0.12):
    m = int((t1 - t0) * SR); x = sosfilt(butter(2, 300, 'low', fs=SR, output='sos'), rng.normal(size=m)) * 0.3
    for _ in range(int((t1 - t0) * 14)): i = rng.integers(0, m - 400); x[i:i + 400] += rng.normal(size=400) * np.exp(-np.arange(400) / 60) * rng.uniform(0.5, 2)
    put(x, t0, g)
def wind(t0, t1, g=0.08):
    m = int((t1 - t0) * SR); x = sosfilt(butter(2, [200, 900], 'band', fs=SR, output='sos'), rng.normal(size=(m, 2)), axis=0); tt = np.arange(m) / SR
    x *= (0.6 + 0.4 * np.sin(tt * 0.9))[:, None] * np.minimum(1, np.minimum(tt, (t1 - t0) - tt) / 0.5)[:, None]; put(x, t0, g)
wind(0, 64.4, 0.05)
sleigh(0, 12.8, 0.22); whoosh(0.0, 1.0, 0.45); whoosh(3.3, 1.0, 0.35); whoosh(12.85, 1.6, 0.4, up=False)
for t in [1.6, 3.9, 6.4, 15.2]: sparkle(t, 0.16, 14)
for t in [6.6, 6.9, 7.2, 7.55, 7.9, 8.3]: thud(t + 0.9, 0.35)
sparkle(9.69, 0.18, 18); sparkle(10.88, 0.15, 12)
sleigh(32.0, 36.9, 0.28); whoosh(33.7, 1.2, 0.45); whoosh(35.4, 1.2, 0.4); thud(36.8, 0.6); sparkle(36.8, 0.2, 16)
sparkle(30.4, 0.2, 20); whoosh(38.3, 0.9, 0.3, up=False); crackle(38.9, 48.6, 0.1)
sparkle(46.6, 0.15, 12); whoosh(48.64, 1.6, 0.6); sleigh(48.64, 57.0, 0.25)
sparkle(55.2, 0.22, 24); sparkle(57.6, 0.12, 10); sparkle(60.9, 0.14, 14)
sf.write(f'{OUT}/sfx.wav', sfx.astype(np.float32), SR); sf.write(f'{OUT}/music.wav', mus.astype(np.float32), SR)
# ---------------- mix ----------------
def grms(x):
    b, h = int(0.4 * SR), int(0.1 * SR); p = np.array([np.mean(x[i:i + b] ** 2) for i in range(0, len(x) - b, h)]); p = p[p > 1e-6]; p = p[p > p.mean() * 0.01]; return np.sqrt(p.mean())
v = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'voice.wav', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
v = np.frombuffer(v, np.float32).astype(np.float64); v = np.pad(v, (0, max(0, n - len(v))))[:n]
# gentle voice polish: high-pass + presence lift
v = sosfilt(butter(2, 80, 'high', fs=SR, output='sos'), v); pres = sosfilt(butter(2, [2500, 6000], 'band', fs=SR, output='sos'), v); v = v + 0.25 * pres
rv = grms(v); mm = mus.mean(1); gm = rv * 10 ** (-6.0 / 20) / grms(mm)
# light sidechain duck of the music under speech (keeps the -6 dB average bed, words stay clear)
ev = np.sqrt(np.convolve(v ** 2, np.ones(4800) / 4800, 'same')); duck = 1 - 0.3 * np.clip(ev / (rv + 1e-9), 0, 1); duck = np.convolve(duck, np.ones(9600) / 9600, 'same')
gs = rv * 10 ** (-8.0 / 20) / max(grms(sfx.mean(1)), 1e-9)
mix = np.stack([v, v], 1) + mus * gm * duck[:, None] / duck.mean() + sfx * gs
mix *= 0.89 / np.max(np.abs(mix))
sf.write('mix_raw.wav', mix.astype(np.float32), SR)
print('music vs voice dB', 20 * np.log10(grms(mm * gm) / rv), 'sfx dB', 20 * np.log10(grms(sfx.mean(1) * gs) / rv))
