# Premium orchestral score (GM soundfont via fluidsynth) + synthesized SFX + stereo mix for "Why Did He Pay $1 Million for a Broken Clock?"
import pretty_midi as pm, numpy as np, subprocess, soundfile as sf, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; DUR = 63.9; OUT = 'aud'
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

CH.update({'Gm7': ['G', 'A#', 'F'], 'Cm': ['C', 'D#', 'G'], 'Eb': ['D#', 'G', 'A#'], 'Fm': ['F', 'G#', 'C'], 'Ab': ['G#', 'C', 'D#'], 'B': ['B', 'D#', 'F#'], 'F': ['F', 'A', 'C']})
HPS = 6
# A 0-3.93 grand auction: fanfare + gavel hit
pad('brs', BRS, ['D', 'G', 'A', 'D'], 0, 0.98, 3, 88, bass=('cb2', CB))
pad('str', STR, ['D', 'G', 'A', 'D'], 0, 0.98, 4, 80)
mel('trp', TRP, [('D5', .16), ('D5', .16), ('A5', .66), ('F#5', .33), ('A5', .33), ('D6', .98), ('C#6', .5), ('D6', .8)], 0.02, 100)
for p in ['D2', 'D3', 'A3', 'D4', 'F#4', 'A4', 'D5']: N('brs', BRS, nn(p), 0.33, 1.3, 112)
for k, t in enumerate([0.33, 1.95, 2.8, 3.4]): N('tim', TIM, nn('D2'), t, t + 0.4, 115 - k * 8)
N('tub', TUB, nn('D5'), 0.33, 2.0, 100); N('cho', CHO, nn('A4'), 1.95, 3.9, 70); N('cho', CHO, nn('D5'), 1.95, 3.9, 70)
mel('glk', GLK, [('A6', .1), ('D7', .1), ('F#7', .1), ('A7', .4)], 0.68, 90)
# B 3.93-7.28 the hall laughs: comic bassoon + pizzicato
for k in range(13): N('piz', PIZ, [nn('D3'), nn('A2'), nn('F3'), nn('A2')][k % 4], 3.95 + k * 0.26, 4.15 + k * 0.26, 90)
mel('bsn', BSN, [('D3', .26), ('F3', .26), ('A3', .26), ('G#3', .26), ('A3', .52), ('F3', .26), ('D3', .26), ('C#3', .26), ('D3', .26), ('E3', .26), ('F3', .52), (None, .26)], 3.95, 98)
mel('clr', 71, [('A4', .13), ('G#4', .13), ('G4', .13), ('F#4', .13), ('F4', .5)], 5.27, 85)
# C 7.28-11.97 Rex mocks: tuba waltz in G minor
for k in range(18):
    t = 7.3 + k * 0.26; c = ['Gm', 'Gm', 'D', 'D', 'Gm', 'Cm'][(k // 3) % 6]
    if k % 3 == 0: N('tuba', 58, notes(c, 2)[0], t, t + 0.24, 95)
    else:
        for p in notes(c, 4): N('piz2', PIZ, p, t, t + 0.18, 70)
mel('clr', 71, [('D5', .26), ('A#4', .26), ('G4', .52), ('F#4', .26), ('G4', .26), ('A4', .52), ('A#4', .26), ('A4', .26), ('G4', .26), ('F#4', .26), ('D4', .78)], 7.3, 82)
N('tim', TIM, nn('G2'), 9.55, 9.8, 100); for_ = None
pad('slw', SLW, ['Gm', 'D'], 9.55, 1.2, 3, 60)
# D 11.97-15.41 richest (brass + harp gliss) vs poorest (lonely piano)
pad('brs', BRS, ['G', 'D'], 11.97, 0.85, 3, 85)
mel('trp', TRP, [('G4', .2), ('B4', .2), ('D5', .2), ('G5', 1.0)], 11.97, 95)
for j in range(14): N('harp', HRP, nn('G4') + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31][j], 12.0 + j * 0.04, 12.8, 75)
mel('pno', PNO, [('E4', .5), ('D4', .5), ('C4', .7)], 13.67, 62); pad('slw', SLW, ['Am'], 13.67, 1.74, 3, 45)
# E 15.41-20.51 sold everything: sad strings + piano (D minor), stamps
E = ['Dm', 'Bb', 'Gm', 'A']
pad('slw', SLW, E, 15.41, 1.28, 4, 60, bass=('cb2', CB))
mel('pno', PNO, [('A4', .64), ('F4', .64), ('D5', 1.28), ('C5', .64), ('A#4', .64), ('A4', 1.28)], 15.45, 70)
mel('cello', 42, [('D3', 1.28), ('A#2', 1.28), ('G2', 1.28), ('A2', 1.28)], 15.41, 72)
# F 20.51-23.73 empty room: music box + celesta clock motif
pad('str', STR, ['Am', 'F', 'Am'], 20.51, 1.08, 4, 40)
mel('mbx', MBX, [('E6', .27), ('C6', .27), ('A5', .27), ('B5', .27), ('E5', .54), ('E6', .27), ('C6', .27), ('A5', .27), ('B5', .27), ('E5', .54)], 20.55, 72)
# G 23.73-26.48 the hands spin: tremolo crescendo, rising celesta, STOP hit, two chimes
for k in range(26): N('trem', 44, nn('A3') + (k // 6), 23.73 + k * 0.03, 24.55, 40 + k * 3)
arp('cel', CEL, ['Am', 'C', 'E', 'Am'], 23.73, 0.2, 0.05, 5, 70, pat=(0, 1, 2, 3))
for p in ['A2', 'E3', 'A3', 'C4', 'E4', 'A4']: N('brs', BRS, nn(p), 24.52, 25.0, 108)
N('tim', TIM, nn('A1'), 24.52, 25.0, 120)
N('tub', TUB, nn('E5'), 25.04, 26.4, 105); N('tub', TUB, nn('A4'), 25.54, 26.5, 105)
pad('cho', CHO, ['Am', 'E'], 25.04, 0.72, 4, 60)
# H 26.48-33.48 night square: tense low ostinato + harp
H = ['Dm', 'Dm', 'Bb', 'A', 'Dm', 'Dm', 'Bb', 'A']
for k in range(28):
    t = 26.5 + k * 0.25; c = H[(k // 4) % 8]; N('ost', STR, notes(c, 3)[0] + (12 if k % 2 else 0), t, t + 0.23, 75)
pad('slw', SLW, ['Dm', 'Bb', 'A'], 26.5, 1.0, 4, 50)
mel('flt', FLT, [('A5', 1.0), ('F5', .5), ('E5', .5), ('D5', 1.0)], 26.55, 60)
mel('bsn', BSN, [('D3', .25), ('D3', .25), ('F3', .25), ('A3', .25), ('G#3', .5), ('A3', .5), ('D3', .25), ('F3', .25), ('A3', .5), ('D4', .9)], 29.75, 95)
pad('brs', BRS, ['Dm'], 32.08, 1.3, 3, 80); N('tim', TIM, nn('D2'), 32.08, 32.4, 105)
# I 33.48-41.34 counting + digging: pizzicato counts, building timpani pulse
cnt = [33.52, 34.15, 34.36, 35.54, 35.75, 36.17, 36.71]
for k, t in enumerate([34.15, 34.36, 34.99]): N('glk', GLK, nn(['C6', 'E6', 'G6'][k]), t, t + 0.4, 95)
for k in range(9): N('glk', GLK, nn('C6') + [0, 2, 4, 5, 7, 9, 11, 12, 14][k], 35.54 + k * 0.12, 35.7 + k * 0.12, 85)
for k in range(30):
    t = 33.5 + k * 0.26; c = ['Dm', 'Bb', 'Gm', 'A'][(k // 8) % 4]; N('ost', STR, notes(c, 3)[0] + (12 if k % 2 else 7), t, t + 0.22, 70 + k)
    if k % 2 == 0: N('tim', TIM, nn('D2'), t, t + 0.2, 60 + k * 2)
pad('slw', SLW, ['Dm', 'Bb', 'Gm', 'A', 'Dm', 'A'], 36.71, 0.77, 4, 55)
mel('bsn', BSN, [('A3', .2), ('G#3', .2), ('G3', .2), ('F#3', .2), ('F3', .6)], 39.42, 95)
# J 41.34-43.05 CLANK: silence then hit
for p in ['D2', 'A2', 'D3', 'F3', 'A3', 'D4']: N('brs', BRS, nn(p), 41.84, 43.0, 115)
N('tim', TIM, nn('D2'), 41.84, 42.4, 127); N('tub', TUB, nn('D4'), 41.84, 43.0, 110)
# K 43.05-46.18 box mystery: choir + celesta
pad('cho', CHO, ['Dm', 'Bb', 'Gm', 'A'], 43.05, 0.78, 4, 70)
arp('cel', CEL, ['Dm', 'Bb', 'Gm', 'A'], 43.05, 0.78, 0.13, 5, 70, pat=(0, 1, 2, 3, 2, 1))
N('tub', TUB, nn('A4'), 45.03, 46.1, 95); N('glk', GLK, nn('A6'), 45.03, 45.6, 90)
# L 46.18-48.85 GOLD: full orchestra in D major
GD = ['D', 'G', 'A', 'D']
pad('str', STR, GD, 46.18, 0.67, 4, 95, bass=('cb2', CB)); pad('brs', BRS, GD, 46.18, 0.67, 3, 95); pad('cho', CHO, GD, 46.18, 0.67, 4, 85)
mel('trp', TRP, [('A4', .22), ('D5', .22), ('F#5', .22), ('A5', .67), ('B5', .33), ('A5', .33), ('D6', 1.0)], 46.2, 110)
for k in range(5): N('tim', TIM, nn('D2'), 46.18 + k * 0.67, 46.4 + k * 0.67, 110)
for j in range(16): N('glk', GLK, nn('D6') + [0, 4, 7, 12][j % 4] + 12 * (j // 8), 46.63 + j * 0.06, 47.2 + j * 0.06, 90)
N('tub', TUB, nn('D5'), 46.63, 48.5, 110)
# M 48.85-55.06 flashback: old harpsichord waltz (sepia)
FB = ['Am', 'Dm', 'E', 'Am', 'F', 'Dm', 'E', 'Am']
for k in range(24):
    t = 48.88 + k * 0.258; c = FB[(k // 3) % 8]
    if k % 3 == 0: N('hpsd', HPS, notes(c, 2)[0], t, t + 0.25, 80)
    else:
        for p in notes(c, 4): N('hpsd', HPS, p, t, t + 0.2, 62)
mel('hpsd2', HPS, [('E5', .258), ('A5', .516), ('C6', .258), ('B5', .516), ('A5', .258), ('G#5', .516), ('E5', .258), ('A5', .774), ('F5', .258), ('A5', .516), ('D6', .258), ('C6', .258), ('B5', .258), ('E5', .258), ('G#5', .516), ('A5', .774)], 48.88, 85)
pad('slw', SLW, ['Am', 'E', 'Am'], 51.82, 1.08, 3, 55)
N('tub', TUB, nn('E5'), 53.63, 55.0, 90); N('cel', CEL, nn('A6'), 53.83, 55, 80)
# N 55.06-59.58 Rex regret: slow minor strings + cello
pad('slw', SLW, ['Dm', 'Gm', 'Bb', 'A'], 55.06, 1.13, 4, 60, bass=('cb2', CB))
mel('cello', 42, [('F3', .56), ('E3', .56), ('D3', 1.13), ('D3', .56), ('C#3', .56), ('A2', 1.13)], 55.1, 82)
mel('ob', 68, [('A4', .56), ('A#4', .56), ('A4', .56), ('G4', .56), ('F4', 1.13)], 57.07, 72)
# O 59.58-63.9 "It was waiting." warm horn theme + triumphant resolve
pad('slw', SLW, ['D', 'Bm', 'G', 'A'], 59.58, 0.73, 4, 62, bass=('cb2', CB))
arp('harp', HRP, ['D', 'Bm', 'G', 'A'], 59.58, 0.73, 0.122, 4, 60)
mel('hrn', HRN, [('F#4', .37), ('A4', .37), ('D5', .73), ('C#5', .37), ('B4', .37), ('A4', .73)], 59.6, 85)
GE = ['D', 'G', 'D']
pad('str', STR, GE, 61.57, 0.78, 4, 85); pad('brs', BRS, GE, 61.57, 0.78, 3, 82); pad('cho', CHO, ['D'], 62.5, 1.4, 4, 80)
for p in ['D2', 'D3', 'A3', 'D4', 'F#4', 'A4', 'D5']: N('brs', BRS, nn(p), 62.5, 63.9, 100)
N('tub', TUB, nn('D5'), 62.5, 63.9, 105); N('tim', TIM, nn('D2'), 62.5, 62.9, 115); mel('glk', GLK, [('A6', .1), ('D7', .1), ('F#7', .1), ('A7', .5)], 62.6, 95)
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
# hall
murmur(0, 7.3, 0.04); gavel(0.33, 1.0); whoosh(0, 0.6, 0.35); sparkle(0.68, 0.2, 14); whoosh(1.9, 0.5, 0.3)
laugh(3.95, 3.0, 0.5, 20); laugh(5.3, 1.8, 0.4, 6); laugh(7.3, 1.2, 0.3, 4); tick(9.6, 0.4); tick(9.9, 0.4)
sparkle(11.97, 0.18, 14); whoosh(13.6, 0.5, 0.25, up=False)
whoosh(15.35, 0.5, 0.3); stamp(17.0); stamp(18.15); stamp(18.6); stamp(19.0, 0.4)
# room
ticks(20.5, 21.95, 0.5, 0.0); wind_up(21.95, 0.4); spin(23.73, 24.5, 0.35); thud(24.52, 0.6); sparkle(25.04, 0.18, 10); sparkle(25.54, 0.18, 10)
# square
water(26.48, 48.85, 0.045); water(55.06, 63.9, 0.045); wind(26.48, 48.85, 0.03); whoosh(26.4, 1.0, 0.35)
for k in range(11): foot(26.98 + k * 0.32, 0.35)
laugh(29.75, 2.0, 0.35, 6); laugh(32.1, 1.4, 0.4, 8)
for k in range(5): foot(33.55 + k * 0.36, 0.32)
for k in range(9): foot(35.55 + k * 0.12, 0.3)
for t in [36.75, 37.5, 38.25, 39.0, 39.8, 40.5, 41.1]: dig(t, 0.55)
murmur(38.26, 41.3, 0.06); laugh(39.45, 1.8, 0.45, 16)
dig(41.4, 0.5); clank(41.84, 1.0); whoosh(43.0, 0.6, 0.3)
creak(46.18, 1.0, 0.45); sparkle(46.4, 0.25, 30); sparkle(46.98, 0.22, 24); murmur(46.98, 48.85, 0.07)
# flashback
ticks(48.85, 55.0, 0.5, 0.12); whoosh(48.8, 1.2, 0.35, up=False); for_t = [50.6, 51.2]
for t in for_t: dig(t, 0.35)
creak(51.82, 0.8, 0.3); whoosh(55.0, 1.0, 0.35)
# end
ticks(59.6, 63.9, 0.5, 0.2); sparkle(60.4, 0.15, 10); whoosh(62.45, 1.2, 0.4); sparkle(62.6, 0.22, 24)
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
