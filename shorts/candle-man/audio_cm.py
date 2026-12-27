# Premium orchestral score (GM soundfont via fluidsynth) + synthesized SFX + stereo mix for "The Candle Man"
import pretty_midi as pm, numpy as np, subprocess, soundfile as sf, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; DUR = 64.7; OUT = 'aud'
M = pm.PrettyMIDI(initial_tempo=110)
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
CH.update({'Gm7': ['G', 'A#', 'F'], 'Cm': ['C', 'D#', 'G'], 'Eb': ['D#', 'G', 'A#'], 'Fm': ['F', 'G#', 'C'], 'Ab': ['G#', 'C', 'D#'], 'B': ['B', 'D#', 'F#'], 'F': ['F', 'A', 'C'], 'Bdim': ['B', 'D', 'F'], 'C#dim': ['C#', 'E', 'G']})
TRM, CEL2, CLO = 44, 8, 42
# A 0-3.85 hook: tremolo strings, choir, hits on 'Candle Man' + 'takes one of us'
pad('trm', TRM, ['Dm', 'Dm', 'Bb', 'A'], 0, 0.96, 3, 85, bass=('cb', CB)); pad('cho', CHO, ['Dm', 'Bb', 'A'], 0.2, 1.2, 4, 70)
for t, v in [(0.02, 110), (1.48, 120), (2.27, 125), (2.9, 100)]: N('tim', TIM, nn('D2'), t, t + 0.5, v)
for p in ['D2', 'A2', 'D3', 'F3', 'A3', 'D4']: N('brs', BRS, nn(p), 1.48, 2.2, 105)
for p in ['C#2', 'G2', 'C#3', 'E3', 'G3', 'A#3']: N('brs', BRS, nn(p), 2.27, 3.7, 112)
mel('glk', GLK, [('D6', .12), ('C#6', .12), ('A5', .5)], 1.5, 80)
# B 3.85-6.37 eerie music box
mel('mbx', MBX, [('A5', .3), ('D6', .3), ('F6', .3), ('E6', .3), ('D6', .3), ('C#6', .3), ('D6', .6), (None, .1)], 3.9, 80); pad('slw', SLW, ['Dm', 'Gm'], 3.85, 1.26, 3, 55)
N('tim', TIM, nn('A1'), 5.05, 5.6, 90)
# C 6.37-10.58 neighbor: pizzicato tension, stinger, sad morning
for k in range(9): N('piz', PIZ, [nn('D3'), nn('D#3'), nn('D3'), nn('A2')][k % 4], 6.4 + k * 0.13, 6.55 + k * 0.13, 88)
for p in ['C#3', 'G3', 'C#4', 'G4']: N('trm', TRM, nn(p), 7.57, 8.5, 100); N('tim', TIM, nn('D2'), 7.57, 8.0, 118)
mel('pno', PNO, [('A4', .45), ('F4', .45), ('E4', .45), ('D4', 1.0)], 8.6, 70); pad('slw', SLW, ['Dm', 'Bb'], 8.55, 1.02, 3, 55)
# D 10.58-16.02 breathing: low drone + heartbeat + cluster, wax door
for p in ['D2', 'D#2']: N('cb', CB, nn(p), 10.6, 16.0, 70)
for k in range(10): N('tim', TIM, nn('D2'), 10.7 + k * 0.54, 10.85 + k * 0.54, 85 + k * 2); N('tim', TIM, nn('D2'), 10.9 + k * 0.54, 11.0 + k * 0.54, 70)
pad('trm', TRM, ['C#dim'], 12.55, 1.5, 4, 70); pad('cho', CHO, ['Dm'], 14.09, 1.9, 4, 65); mel('cel', CEL, [('D6', .25), ('C#6', .25), ('C6', .25), ('B5', .25), ('A#5', .9)], 14.1, 70)
# E 16.02-20.91 flashback: harp + celesta mystery, then garage (comic-sad)
arp('hrp', HRP, ['Am', 'F', 'Dm', 'E'], 16.02, 0.62, 0.155, 4, 72); pad('cho', CHO, ['Am', 'F'], 16.02, 1.25, 4, 60); mel('cel', CEL, [('E6', .3), ('A6', .3), ('C7', .6), ('B6', .3), ('A6', 1.0)], 16.1, 75)
for p in ['A2', 'E3', 'A3', 'C4', 'E4']: N('brs', BRS, nn(p), 17.28, 18.5, 95); N('tim', TIM, nn('A1'), 17.28, 17.8, 110)
for k in range(8): N('piz', PIZ, [nn('A3'), nn('E3'), nn('F3'), nn('C3')][k % 4], 18.55 + k * 0.28, 18.7 + k * 0.28, 85)
mel('bsn', BSN, [('A3', .28), ('G#3', .28), ('G3', .28), ('F#3', .9)], 19.1, 85)
# F 20.91-24.04 Dad at the table: cello + soft strings
pad('slw', SLW, ['Dm', 'Bb', 'Gm', 'A'], 20.91, 0.78, 3, 60); mel('clo', CLO, [('D3', .6), ('F3', .4), ('A3', .8), ('G3', .4), ('E3', .9)], 21.0, 82)
# G 24.04-27.58 sled joy -> lamps die one by one
arp('glk', GLK, ['D', 'G', 'A'], 24.04, 0.49, 0.122, 5, 80); for_ = [N('piz', PIZ, nn(p), 24.04 + k * 0.245, 24.2 + k * 0.245, 85) for k, p in enumerate(['D3', 'A3', 'F#3', 'A3', 'G3', 'B3'])]
for k, t in enumerate([25.55, 25.85, 26.15, 26.45, 26.75, 27.05]): N('pno', PNO, nn('A5') - k * 2, t, t + 0.25, 80)
pad('trm', TRM, ['Dm'], 25.51, 2.07, 3, 70)
# H 27.58-32.65 crash + grab + chase
for p in ['D2', 'A2', 'D3', 'F3', 'G#3']: N('brs', BRS, nn(p), 28.0, 29.0, 120)
for t in [28.0, 29.6, 30.56]: N('tim', TIM, nn('D2'), t, t + 0.5, 122)
for k in range(28): N('trm', TRM, [nn('D4'), nn('F4'), nn('E4'), nn('A3')][k % 4], 29.05 + k * 0.125, 29.17 + k * 0.125, 95)
pad('brs', BRS, ['Dm', 'C#dim'], 30.56, 1.05, 3, 100, bass=('cb', CB))
# I 32.65-35.47 sad morning piano
mel('pno', PNO, [('F5', .5), ('E5', .5), ('D5', .5), ('C#5', .5), ('D5', .8)], 32.7, 70); pad('slw', SLW, ['Dm', 'Gm', 'A'], 32.65, 0.94, 3, 55)
# J 35.47-41.29 resolve: march with horns rising
for k in range(23): N('tim', TIM, nn('D2') if k % 2 == 0 else nn('A1'), 35.5 + k * 0.25, 35.65 + k * 0.25, 95 if k % 4 == 0 else 70)
pad('hrn', HRN, ['Dm', 'Bb', 'C', 'A'], 35.47, 1.45, 3, 85); mel('trp', TRP, [('D5', .5), ('F5', .5), ('A5', 1.0), ('G5', .5), ('F5', .5), ('E5', 1.2)], 37.14, 88)
pad('str', STR, ['Dm', 'F', 'A'], 37.14, 1.38, 4, 70)
# K 41.29-44.17 battle tutti, cut at black
pad('brs', BRS, ['Dm', 'Bb', 'C', 'A'], 41.29, 0.72, 3, 112, bass=('cb', CB)); pad('str', STR, ['Dm', 'Bb', 'C', 'A'], 41.29, 0.72, 4, 100)
for k in range(12): N('tim', TIM, nn('D2'), 41.3 + k * 0.24, 41.42 + k * 0.24, 110 + (k % 2) * 10)
for p in ['A1', 'A2', 'C#3', 'E3', 'A3']: N('brs', BRS, nn(p), 43.4, 44.1, 125)
# L 45.27-47.71 cheer -> breathing
for p in ['D3', 'F#3', 'A3', 'D4', 'F#4']: N('brs', BRS, nn(p), 45.3, 46.1, 105)
mel('glk', GLK, [('D6', .12), ('F#6', .12), ('A6', .12), ('D7', .4)], 45.32, 85)
for p in ['D2', 'D#2']: N('cb', CB, nn(p), 46.14, 47.7, 75)
# M 47.71-52.69 the mouth: dissonant choir, low brass, recoil hit + shimmer
for p in ['D3', 'D#3', 'A3', 'G#3']: N('cho', CHO, nn(p), 47.71, 50.2, 85)
for p in ['D1', 'D2', 'G#2']: N('brs', BRS, nn(p), 48.4, 50.2, 105)
N('tim', TIM, nn('D2'), 47.8, 48.3, 110); N('tim', TIM, nn('D2'), 50.19, 50.7, 125)
for p in ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5']: N('str', STR, nn(p), 50.19, 52.6, 95)
for j in range(14): N('hrp', HRP, nn('D4') + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31][j], 50.25 + j * 0.04, 51.3, 80)
mel('cel', CEL, [('A6', .25), ('F#6', .25), ('D6', .5)], 51.4, 80)
# N 52.69-58.73 the reveal: emotional strings + piano
pad('str', STR, ['Dm', 'Bb', 'F', 'C', 'Dm', 'Gm', 'A'], 52.69, 0.86, 4, 75, bass=('cb', CB))
mel('pno', PNO, [('A5', .43), ('F5', .43), ('D5', .86), ('C5', .43), ('D5', .43), ('F5', .86), ('E5', .43), ('D5', .43), ('C#5', .86), ('D5', 1.2)], 52.75, 78)
# O 58.73-61.58 hope: celesta + harp + choir
arp('hrp', HRP, ['F', 'C', 'Dm', 'Bb'], 58.73, 0.71, 0.178, 4, 75); pad('cho', CHO, ['F', 'C'], 58.73, 1.42, 4, 68); mel('cel', CEL, [('C6', .35), ('F6', .35), ('A6', .7), ('G6', .35), ('F6', .9)], 58.8, 78)
# P 61.58-64.7 triumph
pad('str', STR, ['Bb', 'C', 'D'], 61.58, 0.38, 4, 95); pad('brs', BRS, ['Bb', 'C'], 61.58, 0.38, 3, 100)
for p in ['D2', 'D3', 'A3', 'D4', 'F#4', 'A4', 'D5']: N('brs', BRS, nn(p), 62.71, 64.6, 112)
pad('cho', CHO, ['D'], 62.71, 1.9, 4, 90); N('tub', TUB, nn('D5'), 62.71, 64.6, 105); N('tim', TIM, nn('D2'), 62.71, 63.2, 125); mel('glk', GLK, [('A6', .1), ('D7', .1), ('F#7', .1), ('A7', .6)], 62.75, 95)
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

def tick(t, g=0.18, f=3200):
    m = int(0.03 * SR); tt = np.arange(m) / SR; x = rng.normal(size=m) * np.exp(-tt / 0.003); x = sosfilt(butter(2, [f * 0.7, f * 1.4], 'band', fs=SR, output='sos'), x); put(x * 4, t, g)
def ticks(t0, t1, step=0.5, g=0.16):
    k = 0; t = t0
    while t < t1: tick(t, g, 3200 if k % 2 else 2600); t += step; k += 1
def gavel(t, g=0.9):
    m = int(0.6 * SR); tt = np.arange(m) / SR; x = (np.sin(2 * np.pi * 180 * tt) + 0.6 * np.sin(2 * np.pi * 420 * tt)) * np.exp(-tt / 0.05) + rng.normal(size=m) * np.exp(-tt / 0.008) * 0.8
    x += np.convolve(x, np.exp(-np.arange(int(0.3 * SR)) / (0.08 * SR)) * 0.002, 'full')[:m]; put(x, t, g)
def laugh(t0, L=2.2, g=0.3, voices=14):
    m = int(L * SR)
    for v_ in range(voices):
        f0 = rng.uniform(140, 320); rate = rng.uniform(4.5, 7); st = rng.uniform(0, 0.4); tt = np.arange(m) / SR
        e = np.clip(np.sin(2 * np.pi * rate * tt), 0, 1) ** 2 * np.exp(-np.maximum(tt - st, 0) / (L * 0.6)) * (tt > st)
        ph = 2 * np.cumsum(np.pi * f0 * (1 - 0.15 * tt / L) / SR * np.ones(m)); x = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph)) * e
        x = x + sosfilt(butter(2, [700, 2500], 'band', fs=SR, output='sos'), rng.normal(size=m)) * e * 0.5
        put(x * 0.1, t0, g, rng.uniform(-0.8, 0.8))
def murmur(t0, t1, g=0.05):
    m = int((t1 - t0) * SR); x = sosfilt(butter(2, [250, 1400], 'band', fs=SR, output='sos'), rng.normal(size=(m, 2)), axis=0); tt = np.arange(m) / SR
    x *= (0.6 + 0.4 * np.sin(tt * 3.1) * np.sin(tt * 1.3))[:, None] * np.minimum(1, np.minimum(tt, (t1 - t0) - tt) / 0.3)[:, None]; put(x, t0, g)
def water(t0, t1, g=0.05):
    m = int((t1 - t0) * SR); x = sosfilt(butter(2, [800, 6000], 'band', fs=SR, output='sos'), rng.normal(size=(m, 2)), axis=0); tt = np.arange(m) / SR
    x *= (0.75 + 0.25 * np.abs(np.sin(tt * 11)))[:, None] * np.minimum(1, np.minimum(tt, (t1 - t0) - tt) / 0.3)[:, None]; put(x, t0, g)
def dig(t, g=0.5):
    m = int(0.45 * SR); tt = np.arange(m) / SR; x = sosfilt(butter(2, [150, 1800], 'band', fs=SR, output='sos'), rng.normal(size=m)) * np.exp(-tt / 0.09) * 1.6
    x[:int(0.02 * SR)] += np.sin(2 * np.pi * 900 * tt[:int(0.02 * SR)]) * 0.5; put(x, t, g, rng.uniform(-0.3, 0.3))
def clank(t, g=0.9):
    m = int(1.6 * SR); tt = np.arange(m) / SR; x = sum(np.sin(2 * np.pi * f * tt) * w * np.exp(-tt / d) for f, w, d in [(523, 1, 0.5), (1371, 0.6, 0.35), (2280, 0.4, 0.25), (3870, 0.25, 0.12)]) + rng.normal(size=m) * np.exp(-tt / 0.01)
    put(x, t, g)
def creak(t, L=1.2, g=0.35):
    m = int(L * SR); tt = np.arange(m) / SR; f = 90 + 60 * np.sin(tt * 2.3) ** 2; ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sign(np.sin(ph)) * (np.abs(np.sin(tt * 37)) > 0.3) * np.sin(np.pi * tt / L) * 0.4; x = sosfilt(butter(2, [200, 2500], 'band', fs=SR, output='sos'), x); put(x, t, g)
def wind_up(t, g=0.3):
    for k in range(10): tick(t + k * 0.06, g * 0.8, 4500)
def spin(t0, t1, g=0.2):
    m = int((t1 - t0) * SR); tt = np.arange(m) / SR; ph = 2 * np.pi * np.cumsum(30 + 50 * tt / (t1 - t0)) / SR; x = (np.sin(ph) > 0.95) * 1.0
    x = sosfilt(butter(2, [1500, 6000], 'band', fs=SR, output='sos'), x) * 3; put(x, t0, g)
def foot(t, g=0.3):
    m = int(0.12 * SR); tt = np.arange(m) / SR; x = sosfilt(butter(2, [80, 900], 'band', fs=SR, output='sos'), rng.normal(size=m)) * np.exp(-tt / 0.025) * 2; put(x, t, g, rng.uniform(-0.2, 0.2))
def stamp(t, g=0.6): thud(t, g); whoosh(t - 0.25, 0.3, 0.25)
def breath(t0, t1, g=0.12, rate=0.55):
    m = int((t1 - t0) * SR); tt = np.arange(m) / SR; x = sosfilt(butter(2, [250, 1800], 'band', fs=SR, output='sos'), rng.normal(size=m))
    e = np.clip(np.sin(2 * np.pi * rate * tt), 0, 1) ** 1.5 + 0.6 * np.clip(-np.sin(2 * np.pi * rate * tt), 0, 1) ** 2
    wet = sosfilt(butter(2, [120, 500], 'band', fs=SR, output='sos'), rng.normal(size=m)) * (rng.random(m) < 0.002).astype(float) * 30
    x = (x * e + np.convolve(wet, np.exp(-np.arange(800) / 120), 'same') * e) * np.minimum(1, np.minimum(tt, (t1 - t0) - tt) / 0.4); put(x, t0, g)
def drip(t, g=0.25):
    m = int(0.12 * SR); tt = np.arange(m) / SR; f = 700 + 900 * np.exp(-tt / 0.02); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.03); put(x, t, g, rng.uniform(-0.4, 0.4))
def flame(t, L=0.9, g=0.4):
    m = int(L * SR); tt = np.arange(m) / SR; x = sosfilt(butter(2, [80, 900], 'band', fs=SR, output='sos'), rng.normal(size=m)) * np.sin(np.pi * tt / L) * 1.5; put(x, t, g); crackle(t, t + L, g * 0.3)
def growl(t0, t1, g=0.4):
    m = int((t1 - t0) * SR); tt = np.arange(m) / SR; ph = 2 * np.pi * np.cumsum(45 + 8 * np.sin(tt * 5)) / SR; x = (np.sign(np.sin(ph)) * 0.4 + sosfilt(butter(2, 300, 'low', fs=SR, output='sos'), rng.normal(size=m)) * 1.5) * (0.6 + 0.4 * np.sin(tt * 3.3))
    x = sosfilt(butter(2, 500, 'low', fs=SR, output='sos'), x) * np.minimum(1, np.minimum(tt, (t1 - t0) - tt) / 0.3); put(x, t0, g)
def scrape(t0, t1, g=0.1):
    m = int((t1 - t0) * SR); tt = np.arange(m) / SR; x = sosfilt(butter(2, [1500, 7000], 'band', fs=SR, output='sos'), rng.normal(size=(m, 2)), axis=0) * np.minimum(1, np.minimum(tt, (t1 - t0) - tt) / 0.2)[:, None]; put(x, t0, g)
# hook
wind(0, 10.5, 0.04); breath(0, 1.6, 0.1); flame(1.4, 1.0, 0.5); whoosh(1.4, 0.5, 0.3); foot(0.8, 0.4); foot(1.9, 0.45); thud(2.5, 0.6); laugh(2.5, 0.8, 0.25, 2); whoosh(2.2, 0.4, 0.3)
for k in range(4): foot(4.0 + k * 0.6, 0.3)
for k in range(5): drip(5.2 + k * 0.22, 0.25)
creak(6.4, 1.1, 0.4); flame(7.55, 0.8, 0.4); thud(7.6, 0.4); whoosh(8.5, 0.6, 0.25, up=False)
for k in range(6): drip(8.8 + k * 0.28, 0.25)
breath(10.6, 14.1, 0.16); breath(46.1, 54.0, 0.13, 0.45)
for k in range(14): drip(14.1 + k * 0.13, 0.22)
whoosh(15.9, 1.0, 0.3, up=False); sparkle(16.1, 0.12, 10); thud(17.3, 0.5); foot(17.4, 0.4); foot(18.0, 0.4)
crackle(20.9, 24.0, 0.05); scrape(24.04, 27.9, 0.1)
for t in [25.55, 25.85, 26.15, 26.45, 26.75, 27.05]: tick(t, 0.5, 1800)
thud(28.0, 0.9); whoosh(27.7, 0.4, 0.4); flame(29.5, 1.0, 0.5); crackle(29.6, 30.4, 0.25)
for k in range(8): foot(30.6 + k * 0.2, 0.35)
wind(32.6, 37.1, 0.05); murmur(37.1, 41.3, 0.05); flame(41.3, 1.2, 0.6); whoosh(41.25, 0.6, 0.35)
for k in range(16): thud(42.05 + k * 0.08 + rng.uniform(0, 0.05), 0.22); whoosh(42.0 + k * 0.08, 0.3, 0.08)
creak(42.7, 0.3, 0.5); thud(42.75, 0.7); thud(43.5, 0.5)
laugh(45.3, 1.0, 0.45, 18); murmur(45.3, 46.1, 0.08); sparkle(46.9, 0.15, 8)
growl(47.7, 50.2, 0.55); whoosh(49.9, 0.8, 0.5, up=False); growl(50.2, 51.0, 0.4); sparkle(50.25, 0.2, 20); flame(50.2, 0.8, 0.35)
whoosh(52.6, 0.8, 0.25)
for k in range(8): drip(54.3 + k * 0.18, 0.22)
for k in range(6): foot(55.9 + k * 0.25, 0.3)
crackle(57.4, 58.7, 0.08)
for k in range(12): sparkle(59.6 + k * 0.17, 0.07, 4)
whoosh(61.5, 1.1, 0.45); flame(61.9, 1.0, 0.5); sparkle(62.71, 0.22, 26); thud(62.71, 0.5)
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
