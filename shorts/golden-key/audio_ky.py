# Premium orchestral score (GM soundfont via fluidsynth) + synthesized SFX + stereo mix for "Golden Key"
import pretty_midi as pm, numpy as np, subprocess, soundfile as sf, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; DUR = 53.0; OUT = 'aud'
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
ORG = 19
def trem(name, prog, ch, t0, t1, oct=3, vel=60):
    for p in notes(ch, oct): N(name, prog, p, t0, t1, vel)
def hit(t, ch='Dm', v=120):
    for o in (2, 3, 4): 
        for p in notes(ch, o): N('brs', BRS, p, t, t + 0.9, v)
    N('tim', TIM, nn('D2'), t, t + 0.6, 127)
# A 0-4.85 hook: magic shimmer + choir, timp on 'key'
pad('cho', CHO, ['Dm', 'Bb', 'Gm', 'A'], 0, 1.2, 4, 62); arp('cel', CEL, ['Dm', 'Bb', 'Gm', 'A'], 0, 1.2, 0.1, 6, 72, (0, 1, 2, 3))
N('tim', TIM, nn('D2'), 1.29, 1.9, 120); arp('hrp', HRP, ['D'], 1.25, 0.5, 0.04, 5, 80, (0, 1, 2, 3)); hit(3.22, 'D', 105)
# B 4.85-13.3 greedy montage, D major, pizz + strings + glock
stride('piz', PIZ, ['D', 'G', 'A', 'D', 'Bm', 'G', 'A', 'D', 'G', 'A', 'D'], 4.85, 0.19, 3, 82)
pad('str', STR, ['D', 'G', 'A', 'D', 'Bm', 'G', 'A', 'D', 'G', 'A', 'D'], 4.85, 0.76, 4, 58)
for t in [6.38, 7.81, 9.44]: arp('glk', GLK, ['D'], t, 0.5, 0.06, 6, 88, (0, 1, 2, 3))
hit(9.84, 'D', 118); hit(11.89, 'G', 115)
# C 13.3-19.2 silver creeping: tremolo D minor + celesta + chime on silver
trem('trm', TRM, 'Dm', 13.3, 16.0, 3, 62); trem('trm', TRM, 'Bb', 16.0, 19.2, 3, 66)
mel('cel', CEL, [('A5', .4), ('F5', .4), ('D5', .4), ('C#5', .8), ('A4', .6), ('D5', .4), ('F5', .4), ('E5', 1.0)], 13.4, 72)
for t in [14.41, 16.05]: N('tub', TUB, nn('A5'), t, t + 1.4, 105)
stride('piz', PIZ, ['Dm', 'Gm'], 17.1, 0.26, 3, 70)
# D 19.2-21.7 montage stabs
for t, c in [(19.43, 'D'), (20.02, 'G'), (20.94, 'Bb')]: hit(t, c, 112)
arp('str', STR, ['D', 'G', 'Bb'], 19.27, 0.62, 0.1, 4, 76, (0, 1, 2, 3))
# E 21.7-26 tension: tremolo rising + silver chime
trem('trm', TRM, 'Gm', 21.7, 23.5, 3, 70); trem('trm', TRM, 'A', 23.5, 26.0, 3, 80); N('tub', TUB, nn('D5'), 23.55, 25, 110); N('tim', TIM, nn('A1'), 23.55, 24.2, 115)
for k in range(10): N('tim', TIM, nn('A1'), 24.5 + k * 0.15, 24.6 + k * 0.15, 60 + k * 6)
# F 26-28.9 build + hit on 'disappears'
trem('trm', TRM, 'Bb', 26.0, 27.7, 3, 85); trem('cho', CHO, 'Dm', 26.0, 27.7, 4, 70); hit(27.7, 'Dm', 127); N('tub', TUB, nn('D4'), 27.7, 29.5, 120)
# G 28.9-35.3 dark alley: drone + slow pizz walk + low choir
trem('slw', SLW, 'Dm', 28.9, 35.3, 2, 55); trem('cho', CHO, 'Dm', 30.0, 35.3, 3, 45)
for k in range(16): N('piz', PIZ, nn(['D3', 'F3', 'A2', 'C#3'][k % 4]), 28.95 + k * 0.4, 29.25 + k * 0.4, 75)
N('cel', CEL, nn('D6'), 35.4, 36.2, 95); N('tim', TIM, nn('D2'), 35.4, 35.9, 110)
# H 35.4-42.2 the owner: sinister organ + bassoon
pad('org', ORG, ['Dm', 'Bb', 'Gm', 'A', 'Dm', 'C#dim'], 35.65, 1.1, 3, 58)
mel('bsn', BSN, [('D3', .55), ('F3', .55), ('A3', .55), ('G#3', .9), ('A3', .55), ('F3', .55), ('D3', .55), ('C#3', 1.1), ('D3', 1.5)], 36.0, 78)
# I 42.2-45.1 slam
hit(42.6, 'Dm', 127); trem('trm', TRM, 'Dm', 42.8, 45.1, 2, 75); N('tub', TUB, nn('D4'), 44.12, 45.5, 110)
# J 45.1-48.4 fingerprints: creepy celesta + tremolo
trem('trm', TRM, 'Bb', 45.1, 48.4, 3, 62); mel('cel', CEL, [('D6', .3), ('C#6', .3), ('D6', .3), ('F6', .3), ('E6', .6), ('A5', .6)], 45.3, 80); N('tub', TUB, nn('A5'), 46.73, 48, 100)
# K 48.4-53 police: brass ostinato + timpani, final hit
for k in range(14): N('brs', BRS, nn(['D3', 'D3', 'F3', 'D3', 'G#3', 'A3', 'D3'][k % 7]), 48.45 + k * 0.22, 48.6 + k * 0.22, 95)
for k in range(7): N('tim', TIM, nn('D2'), 48.45 + k * 0.44, 48.7 + k * 0.44, 100)
pad('str', STR, ['Dm', 'Bb', 'A'], 48.45, 1.0, 3, 70); hit(51.6, 'Dm', 127); N('cho', CHO, nn('D4'), 51.6, 53.0, 80)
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
def click(t, g=0.6): tick(t, g, 2600); tick(t + 0.05, g * 0.8, 1700); thud(t + 0.02, g * 0.3)
def knock(t, g=0.6): thud(t, g); tick(t, g * 0.4, 900)
def siren(t0, t1, g=0.05):
    L = int((t1 - t0) * SR); tt = np.arange(L) / SR; f = 700 + 250 * np.sin(2 * np.pi * 0.7 * tt); ph = 2 * np.pi * np.cumsum(f) / SR
    put(np.stack([np.sin(ph), np.sin(ph)], 1).mean(1) * np.minimum(1, tt / 0.5), t0, g, 0.3)
sparkle(0.2, 0.2, 18); whoosh(0.0, 0.6, 0.3); sparkle(1.29, 0.3, 24); ding(1.29, 0.4); whoosh(2.1, 0.4, 0.3); whoosh(2.7, 0.5, 0.35); foot(2.9, 0.2); foot(3.3, 0.2)
whoosh(4.8, 0.3, 0.3); click(6.2, 0.4); creak(6.3, 0.8, 0.3); ding(6.5, 0.4); whoosh(7.0, 0.3, 0.3); whoosh(7.6, 0.3, 0.3); sparkle(8.7, 0.3, 20)
whoosh(9.2, 0.4, 0.35); click(9.3, 0.45); clank(9.5, 0.5); creak(9.6, 1.0, 0.3); coins(9.9, 0.3, 14); whoosh(10.9, 0.4, 0.3); coins(11.0, 0.3, 20); murmur(10.9, 13.2, 0.06); laugh(11.3, 1.6, 0.06, 8)
click(13.6, 0.55); click(14.4, 0.5); sparkle(14.45, 0.2, 10); whoosh(15.1, 0.3, 0.3); sparkle(16.05, 0.25, 12)
whoosh(17.1, 0.4, 0.3); creak(17.9, 1.0, 0.3); whoosh(19.2, 0.5, 0.4); whoosh(19.85, 0.4, 0.4); whoosh(20.45, 0.8, 0.5); whoosh(21.7, 0.4, 0.3)
sparkle(23.55, 0.2, 10); breath(24.5, 25.9, 0.1); click(26.6, 0.6); boom(27.7, 0.45); sparkle(27.75, 0.3, 26)
wind(28.9, 35.3, 0.06); whoosh(30.0, 0.6, 0.35); drip(30.8, 0.2); drip(32.4, 0.2)
for k in range(8): foot(31.9 + k * 0.45, 0.22)
drip(34.0, 0.2); click(35.4, 0.8); creak(35.7, 1.5, 0.4); whoosh(38.0, 0.4, 0.3); whoosh(39.9, 0.4, 0.3)
whoosh(42.2, 0.3, 0.4); clank(42.6, 1.0); boom(42.62, 0.5); whoosh(43.7, 0.4, 0.3); whoosh(45.1, 0.4, 0.3); sparkle(46.75, 0.2, 10)
siren(48.4, 53.0, 0.05)
for k in range(9): knock(48.6 + k * 0.45, 0.55)
whoosh(50.0, 0.4, 0.3); clank(51.6, 0.6)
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
