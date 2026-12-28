# Premium orchestral score (GM soundfont via fluidsynth) + synthesized SFX + stereo mix for "Billionaire 1920"
import pretty_midi as pm, numpy as np, subprocess, soundfile as sf, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; DUR = 64.5; OUT = 'aud'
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
CH.update({'F7': ['F', 'A', 'D#'], 'C7': ['C', 'E', 'A#'], 'G7': ['G', 'B', 'F'], 'D7': ['D', 'F#', 'C'], 'Fmaj': ['F', 'A', 'C']})
TRM, CLO = 44, 42
RAG, CLR, NYL, STD, MAR, SAW, SYP, TRB = 3, 71, 24, 114, 12, 81, 88, 57
def stride(name, prog, chords, t0, beat, oct=3, vel=78):
    # oom-pah ragtime left hand: bass on 1/3, chord on 2/4
    for k, c in enumerate(chords):
        for b in range(4):
            a = t0 + (k * 4 + b) * beat
            if b % 2 == 0: N(name, prog, notes(c, oct - 1)[0 if b == 0 else 2], a, a + beat * 0.9, vel + 6)
            else:
                for p in notes(c, oct): N(name, prog, p, a, a + beat * 0.7, vel - 8)
B = 0.29  # beat ~ 103 bpm
# A 0-5.75 hook: soft wake shimmer, then ragtime kick + hit on 'billionaire?'
pad('slw', SLW, ['C', 'Am'], 0, 1.5, 4, 55); mel('cel', CEL, [('E6', .3), ('G6', .3), ('C7', .6)], 0.1, 70)
for t, v in [(0.94, 110)]: N('tim', TIM, nn('C2'), t, t + 0.4, v)
stride('rag', RAG, ['C', 'A7', 'Dm', 'G7'], 1.0, 0.18, 4, 74)
for p in ['C3', 'G3', 'C4', 'E4', 'G4', 'C5']: N('brs', BRS, nn(p), 4.21, 5.6, 118)
N('tim', TIM, nn('C2'), 4.21, 4.9, 125); arp('glk', GLK, ['C'], 4.21, 1.2, 0.07, 6, 85, (0, 1, 2, 3))
# B 5.75-9.69 corner store: gentle honky ragtime + clarinet
stride('rag', RAG, ['F', 'D7', 'Gm', 'C7'], 5.8, B * 0.85, 4, 66); mel('clr', CLR, [('A4', .25), ('C5', .25), ('F5', .5), ('E5', .25), ('D5', .25), ('C5', .75), (None, .2), ('A4', .25), ('G4', .25), ('F4', .8)], 6.0, 78)
# C 9.69-18.26 beach: nylon strum + steel drum melody, bright
for k in range(28):
    c = ['C', 'F', 'G', 'C', 'Am', 'F', 'G', 'C'][(k // 4) % 8]
    for j, p in enumerate(notes(c, 3)): N('nyl', NYL, p, 9.7 + k * B + j * 0.015, 9.7 + k * B + B * 0.9, 70 - (k % 2) * 12)
    N('cb', CB, notes(c, 2)[0], 9.7 + k * B, 9.7 + k * B + B * 0.8, 70 if k % 2 == 0 else 0)
mel('std', STD, [('E5', .29), ('G5', .29), ('C6', .58), ('A5', .29), ('G5', .29), ('E5', .58), ('F5', .29), ('A5', .29), ('G5', .87), (None, .29), ('E5', .29), ('D5', .29), ('C5', .29), ('E5', .29), ('G5', .58), ('C6', .87)], 10.0, 82)
mel('std', STD, [('G5', .29), ('A5', .29), ('C6', .29), ('E6', .58)], 16.3, 90)
for p in ['C4', 'E4', 'G4', 'C5']: N('brs', BRS, nn(p), 17.07, 18.1, 105)
# D 18.26-24.16 crossword craze: fast ragtime + trumpet stabs
stride('rag', RAG, ['G', 'E7' if 'E7' in CH else 'E', 'A7', 'D7', 'G', 'C', 'D7', 'G'], 18.26, 0.18, 4, 80)
for t in [18.3, 19.22, 20.14, 20.73, 22.11, 22.34]:
    for p in ['G4', 'B4', 'D5']: N('trp', TRP, nn(p), t, t + 0.16, 100)
mel('clr', CLR, [('D5', .18), ('E5', .18), ('G5', .18), ('B5', .36), ('A5', .18), ('G5', .18), ('E5', .36), ('D5', .54)], 20.8, 85)
# E 24.16-31.69 Miami: marimba tropical + strings, hit on 'double'
for k in range(26):
    c = ['F', 'Dm', 'Gm', 'C'][(k // 6) % 4]; ns = notes(c, 5)
    N('mar', MAR, ns[k % 3], 24.2 + k * 0.24, 24.4 + k * 0.24, 82); N('mar', MAR, notes(c, 3)[0], 24.2 + k * 0.24, 24.35 + k * 0.24, 60 if k % 2 == 0 else 0)
pad('str', STR, ['F', 'Dm', 'Gm', 'C'], 24.2, 1.5, 4, 55)
mel('glk', GLK, [('C6', .2), ('D6', .2), ('F6', .2), ('A6', .4)], 29.3, 80)
for p in ['F3', 'C4', 'F4', 'A4', 'C5']: N('brs', BRS, nn(p), 30.39, 31.5, 118)
N('tim', TIM, nn('F2'), 30.39, 31.0, 120)
# F 31.69-34.41 'you know what's coming': low tremolo, ticking build
pad('trm', TRM, ['Am', 'Am'], 31.69, 1.36, 3, 80, bass=('cb', CB))
for k in range(10): N('piz', PIZ, nn('A2') + (k % 2) * 12, 31.8 + k * 0.26, 31.95 + k * 0.26, 70 + k * 3)
# G 34.41-40.95 crash: brass hits, falling strings, then sly triumph
for t in [34.45, 35.21]: N('tim', TIM, nn('A1'), t, t + 0.5, 110)
for p in ['C#2', 'G2', 'C#3', 'G3', 'A#3']: N('brs', BRS, nn(p), 35.88, 37.0, 125)
N('tim', TIM, nn('D2'), 35.88, 36.6, 127)
for k in range(10): N('str', STR, nn('A5') - k * 2, 36.0 + k * 0.1, 36.12 + k * 0.1, 95)
pad('trm', TRM, ['Dm', 'Bdim'], 36.6, 0.95, 3, 78)
mel('bsn', BSN, [('D3', .25), ('F3', .25), ('A3', .5)], 37.05, 88)
for p in ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5']: N('brs', BRS, nn(p), 38.57, 40.6, 118)
N('tim', TIM, nn('D2'), 38.57, 39.2, 125); arp('glk', GLK, ['D', 'D'], 38.6, 0.8, 0.08, 6, 85, (0, 1, 2, 3))
# H 40.95-46.05 banks close (minor) -> sly bargain-buying bassoon walk + stingers
pad('slw', SLW, ['Am', 'Em'], 40.95, 1.0, 3, 65); N('tim', TIM, nn('A1'), 41.39, 41.9, 100)
for k in range(12): N('piz', PIZ, [nn('A2'), nn('C3'), nn('E3'), nn('G3')][k % 4], 42.0 + k * 0.29, 42.15 + k * 0.29, 85)
mel('bsn', BSN, [('A3', .29), ('C4', .29), ('E4', .29), ('D4', .29), ('C4', .58)], 42.1, 85)
for t, p in [(43.57, 'C5'), (44.12, 'E5'), (45.1, 'G5')]:
    for q in [p, nn(p) - 12]: N('trp', TRP, q if isinstance(q, int) else nn(q), t, t + 0.3, 110)
    N('tim', TIM, nn('C2'), t, t + 0.3, 105)
# I 46.05-49.28 1980: synth fanfare + party
for k in range(13):
    c = ['C', 'G', 'Am', 'F'][(k // 4) % 4]
    for p in notes(c, 4): N('syp', SYP, p, 46.05 + k * 0.25, 46.05 + k * 0.25 + 0.24, 70)
    N('cb', 38, notes(c, 2)[0], 46.05 + k * 0.25, 46.2 + k * 0.25, 95)
mel('saw', SAW, [('C5', .25), ('E5', .25), ('G5', .25), ('C6', .75), ('B5', .25), ('G5', .25), ('A5', .75), ('G5', 0.5)], 46.1, 92)
for p in ['C3', 'G3', 'C4', 'E4', 'G4']: N('brs', BRS, nn(p), 47.83, 49.2, 118)
N('tim', TIM, nn('C2'), 47.83, 48.4, 125)
# J 49.28-55.29 return to the old store: nostalgic music box of the store theme
mel('mbx', MBX, [('A5', .4), ('C6', .4), ('F6', .8), ('E6', .4), ('D6', .4), ('C6', 1.2), (None, .2), ('A5', .4), ('G5', .4), ('F5', 1.2)], 49.4, 80)
pad('slw', SLW, ['F', 'Dm', 'Gm', 'C', 'F'], 49.3, 1.2, 3, 52)
# K 55.29-59.48 sliding papers: rising tension strings
pad('trm', TRM, ['Dm', 'Bb', 'Gm', 'A'], 55.3, 1.05, 3, 70, bass=('cb', CB))
for k in range(8): N('cel', CEL, nn('A5') + k, 57.2 + k * 0.28, 57.4 + k * 0.28, 70)
# L 59.48-61.3 twist sting
for p in ['C#2', 'G2', 'C#3', 'E3', 'A#3']: N('brs', BRS, nn(p), 59.69, 61.0, 125)
N('tim', TIM, nn('C#2'), 59.69, 60.4, 127); pad('cho', CHO, ['C#dim'], 59.7, 1.5, 4, 80)
# M 61.3-64.5 comic tag: ragtime + glock
stride('rag', RAG, ['F', 'C7', 'F', 'F'], 61.4, 0.2, 4, 80); mel('glk', GLK, [('F6', .2), ('A6', .2), ('C7', .2), ('F7', .6)], 63.0, 85)
for p in ['F3', 'C4', 'F4', 'A4']: N('brs', BRS, nn(p), 63.8, 64.5, 110)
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
def ding(t, g=0.5):
    put(bell1(2350, 0.7), t, g); put(bell1(3520, 0.5), t + 0.01, g * 0.5)
def coins(t, g=0.3, k=8):
    for j in range(k): tick(t + j * 0.045 + rng.random() * 0.02, g * (0.6 + rng.random() * 0.5), 4200 + rng.random() * 2500)
def boom(t, g=0.6): thud(t, g); crackle(t + 0.05, t + 0.9, 0.12)
whoosh(0.0, 0.8, 0.35); sparkle(0.95, 0.15, 10); whoosh(3.0, 0.5, 0.4); sparkle(4.21, 0.25, 22); boom(3.6, 0.35); murmur(3.1, 5.6, 0.05)
ding(6.13, 0.55); foot(5.9, 0.2); coins(7.6, 0.25, 5); scrape(8.3, 8.8, 0.06); whoosh(9.6, 0.4, 0.3)
water(9.7, 18.2, 0.05); murmur(12.7, 18.0, 0.04); laugh(13.0, 1.5, 0.05, 6)
for t in [14.35, 14.6, 14.85]: coins(t, 0.2, 2)
coins(16.2, 0.35, 30); ding(17.07, 0.6); whoosh(18.1, 0.4, 0.35)
murmur(20.5, 24.0, 0.06); laugh(20.8, 1.8, 0.08, 10); for_ = None
for t in [19.2, 22.1, 22.35]: whoosh(t, 0.25, 0.2)
whoosh(24.1, 0.6, 0.4); water(24.2, 31.6, 0.03); stamp(27.56, 0.4); ticks(28.8, 30.2, 0.09, 0.12); ding(30.39, 0.55); coins(30.5, 0.3, 10)
ticks(31.7, 34.4, 0.26, 0.14); murmur(31.7, 34.4, 0.05)
whoosh(34.4, 0.5, 0.4); boom(35.88, 0.7); laugh(36.2, 2.4, 0.1, 14); scrape(36.0, 37.5, 0.08); ding(38.57, 0.5); coins(38.7, 0.35, 24); sparkle(38.6, 0.2, 16)
murmur(40.95, 43.4, 0.08); thud(41.39, 0.45); stamp(43.57, 0.35); stamp(44.12, 0.35); stamp(45.1, 0.35)
for k in range(9): boom(46.2 + k * 0.38, 0.28); sparkle(46.3 + k * 0.38, 0.08, 6)
murmur(46.0, 49.2, 0.07); laugh(47.0, 2.0, 0.08, 10)
foot(50.3, 0.2); foot(50.7, 0.2); foot(51.1, 0.2); creak(51.3, 1.0, 0.3); ding(51.6, 0.35)
coins(53.3, 0.3, 2); scrape(56.6, 58.3, 0.12); thud(58.4, 0.25)
whoosh(59.5, 0.5, 0.45); boom(59.69, 0.4); sparkle(61.5, 0.2, 14); ding(63.8, 0.5); coins(63.9, 0.3, 12)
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
