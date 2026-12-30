# Premium orchestral score (GM soundfont via fluidsynth) + synthesized SFX + stereo mix for "The Girl Who Must Never Wake Up"
import pretty_midi as pm, numpy as np, subprocess, soundfile as sf, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; DUR = 67.0; OUT = 'aud'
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
LUL = [('A5', .5), ('F5', .25), ('A5', .5), ('F5', .25), ('A5', .25), ('A#5', .25), ('A5', .25), ('G5', .5), ('E5', .25), ('G5', .5), ('E5', .25), ('F5', .75)]
# hook 0-3.1: music-box lullaby over a low dark choir, hit on 'disappears'
mel('mbx', MBX, LUL[:7], 0.0, 92); trem('cho', CHO, 'Dm', 0, 2.0, 3, 58); trem('slw', SLW, 'Dm', 0, 2.05, 2, 55); hit(2.05, 'Dm', 120); trem('trm', TRM, 'Dm', 2.2, 3.1, 3, 70)
# hush 3.1-9.4: tiptoe pizzicato + bassoon
stride('piz', PIZ, ['Dm', 'Gm', 'A7', 'Dm', 'Gm', 'A7'], 3.13, 0.26, 3, 72); mel('bsn', BSN, [('D3', .26), ('F3', .26), ('A3', .52), ('G#3', .26), ('A3', .78), ('A#3', .26), ('G3', .26), ('E3', .52), ('C#3', .52), ('D3', .52)], 4.17, 70)
# ritual 9.4-16.6: celesta waltz + strings
pad('slw', SLW, ['F', 'C', 'Dm', 'Bb', 'F', 'C'], 9.4, 1.2, 4, 52); arp('cel', CEL, ['F', 'C', 'Dm', 'Bb', 'F', 'C'], 9.4, 1.2, 0.2, 5, 74, (0, 1, 2, 3, 2, 1)); arp('hrp', HRP, ['F', 'C', 'Dm', 'Bb', 'F', 'C'], 9.4, 1.2, 0.4, 4, 62, (0, 2, 3))
# Leo 16.6-19.2 cheeky
stride('piz', PIZ, ['F', 'C7', 'F'], 16.6, 0.21, 3, 84); mel('clr', CLR, [('C5', .21), ('F5', .21), ('A5', .42), ('G5', .21), ('F5', .21), ('E5', .42), ('F5', .5)], 16.8, 74)
# lips 19.15-22.2 : silence, high tremolo, then a deep swell on 'Hey'
trem('trm', TRM, 'C#dim', 19.25, 20.2, 5, 46); N('tim', TIM, nn('A1'), 19.2, 19.8, 110); hit(20.24, 'C#dim', 100); trem('cho', CHO, 'Gm', 20.3, 22.2, 3, 70); trem('trm', TRM, 'A', 21.3, 22.2, 3, 68)
# new story 22.2-26.4 flute + harp
arp('hrp', HRP, ['Bb', 'F', 'Gm', 'C'], 22.25, 1.04, 0.13, 5, 78); pad('str', STR, ['Bb', 'F', 'Gm', 'C'], 22.25, 1.04, 4, 56); mel('flt', FLT, [('D5', .26), ('F5', .26), ('A#5', .52), ('A5', .26), ('G5', .26), ('F5', .52), ('G5', .26), ('A5', .26), ('A#5', .52), ('C6', .8)], 22.4, 84)
# morning 26.4-29.1 : full bright tutti
hit(26.42, 'F', 108); pad('str', STR, ['F', 'Bb', 'C'], 26.42, 0.9, 4, 82, ('cb', CB)); mel('hrn', HRN, [('C4', .3), ('F4', .3), ('A4', .6), ('C5', .6), ('A#4', .3), ('A4', .3), ('G4', .4)], 26.5, 98); arp('glk', GLK, ['F', 'Bb', 'C'], 26.42, 0.9, 0.15, 6, 80)
stride('piz', PIZ, ['F', 'Bb'], 28.05, 0.13, 3, 86); arp('glk', GLK, ['F'], 28.3, 0.7, 0.07, 6, 88)
# moon train 29.1-30.3, laughing 30.3-31.6
pad('cho', CHO, ['Bb', 'C'], 29.1, 0.6, 5, 76); arp('cel', CEL, ['Bb', 'C'], 29.1, 0.6, 0.075, 6, 82); hit(29.1, 'Bb', 95); stride('brk', TRB, ['F', 'C7', 'F'], 30.3, 0.11, 3, 86); trem('trm', TRM, 'C#dim', 31.0, 31.6, 4, 84)
# the eye 31.6-33.2 : near silence, heartbeat, hit
for t in (31.65, 31.85, 32.2, 32.38): N('tim', TIM, nn('D2'), t, t + .3, 104)
trem('trm', TRM, 'Dm', 31.65, 33.2, 5, 40); hit(32.45, 'C#dim', 127); trem('cho', CHO, 'C#dim', 32.45, 33.2, 4, 85)
# vanishing 33.2-38.3
for k in range(28): N('str', STR, nn(['D3', 'D3', 'F3', 'D3', 'G#3', 'A3', 'F3'][k % 7]), 33.25 + k * .18, 33.4 + k * .18, 94)
for k in range(14): N('tim', TIM, nn('D2'), 33.25 + k * .36, 33.5 + k * .36, 88)
trem('brl', BRS, 'Dm', 33.25, 34.7, 2, 78); trem('brl', BRS, 'Bb', 34.75, 36.5, 2, 82); trem('brl', BRS, 'A', 36.5, 38.2, 2, 90); trem('cho', CHO, 'Dm', 35.5, 38.2, 4, 70); hit(34.03, 'Dm', 116); hit(35.2, 'Gm', 116); hit(37.42, 'A', 105)
# the sky cracks 38.3, then wonder 39.3-43
hit(38.55, 'Dm', 127); N('tub', TUB, nn('D4'), 38.55, 41, 118); trem('cho', CHO, 'Bb', 39.3, 40.9, 4, 74); trem('slw', SLW, 'Bb', 39.3, 40.9, 4, 64); trem('slw', SLW, 'F', 40.9, 43.0, 4, 60); arp('hrp', HRP, ['Bb', 'F', 'C'], 39.4, 1.2, 0.15, 5, 72); N('cel', CEL, nn('A6'), 41.52, 42.4, 84)
# truth 43-49.7 : sad piano, then the lullaby again
arp('pno', PNO, ['Dm', 'Bb', 'F', 'C'], 43.0, 1.07, 0.267, 4, 66, (0, 1, 2, 3)); mel('pno2', PNO, [('A5', 1.0), ('G5', .5), ('F5', .57), ('E5', 1.0), ('D5', 1.2)], 43.05, 78); pad('slw', SLW, ['Dm', 'Bb', 'F', 'C'], 43.0, 1.07, 3, 46); mel('mbx', MBX, LUL[:8], 47.3, 88); trem('slw', SLW, 'F', 47.3, 49.6, 3, 46)
# countdown 49.7-53.5
for k in range(26): N('piz', PIZ, nn(['D4', 'A3', 'F4', 'A3'][k % 4]) + (k // 8), 49.72 + k * .145, 49.84 + k * .145, 78 + k)
trem('trm', TRM, 'Dm', 49.7, 51.0, 3, 66); trem('trm', TRM, 'Gm', 51.0, 52.2, 3, 78); trem('trm', TRM, 'A', 52.2, 53.45, 4, 92)
for k in range(13): N('tim', TIM, nn('A1'), 51.9 + k * .12, 52.0 + k * .12, 62 + k * 5)
hit(53.5, 'A', 124)
# gone 54.98 : one cold low note
trem('slw', SLW, 'Dm', 54.98, 56.3, 2, 62); N('pno2', PNO, nn('D5'), 55.45, 56.4, 74); hit(54.98, 'Dm', 84)
# night again 56.1-63.6 : lullaby, swelling into the full theme when the lights return
mel('mbx', MBX, LUL[:5], 56.15, 92); pad('slw', SLW, ['F', 'Bb'], 56.15, 0.75, 4, 56)
hit(57.85, 'F', 100); pad('str', STR, ['F', 'C', 'Dm', 'Bb', 'F', 'C'], 57.6, 1.0, 4, 80, ('cb', CB)); pad('cho', CHO, ['F', 'C', 'Dm', 'Bb', 'F', 'C'], 57.6, 1.0, 5, 62); arp('hrp', HRP, ['F', 'C', 'Dm', 'Bb', 'F', 'C'], 57.6, 1.0, 0.125, 5, 74)
mel('hrn', HRN, [('A4', .5), ('F4', .25), ('A4', .5), ('F4', .25), ('A4', .5), ('A#4', .25), ('A4', .25), ('G4', .75), ('A4', .5), ('A#4', .5), ('C5', 1.4)], 57.85, 92); hit(62.1, 'F', 100)
# last line 63.6-67 : lullaby loops into the opening
mel('mbx', MBX, [(None, .35)] + LUL[:9], 63.6, 90); trem('slw', SLW, 'F', 63.7, 65.3, 4, 48); trem('slw', SLW, 'C', 65.3, 66.9, 4, 44)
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
def ring(t0, t1, g=0.4):
    t = t0
    while t < t1: put(bell1(2900, 0.25), t, g); put(bell1(3350, 0.25), t + 0.028, g * 0.8); t += 0.056
def puff(t, g=0.3):
    m = int(0.35 * SR); tt = np.arange(m) / SR; x = sosfilt(butter(2, [300, 3500], 'band', fs=SR, output='sos'), rng.normal(size=m)) * np.minimum(1, tt / 0.03) * np.exp(-tt / 0.1) * 1.4; put(x, t, g)
def gbreath(t0, t1, g=0.2):
    m = int((t1 - t0) * SR); tt = np.arange(m) / SR; x = sosfilt(butter(2, [60, 420], 'band', fs=SR, output='sos'), rng.normal(size=(m, 2)), axis=0) * (np.sin(np.pi * tt / (t1 - t0)) ** 2)[:, None] * 2; put(x, t0, g)
def rumble(t0, t1, g=0.4):
    m = int((t1 - t0) * SR); tt = np.arange(m) / SR; x = sosfilt(butter(2, 110, 'low', fs=SR, output='sos'), rng.normal(size=(m, 2)), axis=0) * np.minimum(1, np.minimum(tt / 0.1, (t1 - t0 - tt) / 0.4))[:, None] * 5; put(x, t0, g)
def crackice(t, g=0.6):
    for j in range(14): tick(t + rng.random() ** 2 * 0.6, g * rng.uniform(0.4, 1), rng.uniform(1200, 4200))
def whale(t, g=0.3):
    m = int(1.3 * SR); tt = np.arange(m) / SR; f = 260 + 190 * np.sin(tt * 2.6) + 12 * np.sin(tt * 34); ph = 2 * np.pi * np.cumsum(f) / SR; x = (np.sin(ph) + .4 * np.sin(2 * ph)) * np.sin(np.pi * tt / 1.3) ** 2; x = x + 0.4 * np.roll(x, int(.17 * SR)); put(x, t, g)
gbreath(0, 1.9, 0.3); whoosh(0.0, 0.7, 0.35); whoosh(1.0, 0.35, 0.35); whoosh(1.95, 0.9, 0.5); sparkle(2.08, 0.35, 28)
for k in range(5): foot(3.25 + k * .3, 0.22)
whoosh(4.55, 0.4, 0.3); thud(4.95, 0.25); ding(5.05, 0.12); whoosh(6.3, 0.4, 0.3)
for k in range(4): puff(6.6 + k * .42, 0.25)
puff(8.64, 0.35); puff(8.95, 0.35); whoosh(9.35, 0.3, 0.25)
for k in range(5): knock(9.55 + k * .29, 0.22)
whoosh(10.9, 0.5, 0.3); scrape(11.85, 12.25, 0.06); gbreath(12.0, 14.4, 0.15)
for k in range(4): whoosh(13.3 + k * .29, 0.22, 0.28); tick(13.36 + k * .29, 0.3)
gbreath(14.5, 16.5, 0.35); whoosh(16.55, 0.35, 0.3); ding(17.3, 0.2); scrape(17.95, 18.6, 0.14); whoosh(18.0, 0.55, 0.3)
boom(19.18, 0.35); scrape(19.45, 20.1, 0.04); rumble(20.24, 22.1, 0.4); boom(20.28, 0.5); whoosh(20.5, 0.4, 0.35); whoosh(22.2, 0.35, 0.3); sparkle(22.95, 0.25, 14); whoosh(24.0, 0.35, 0.3); sparkle(24.3, 0.25, 18); whoosh(24.7, 0.7, 0.4); sparkle(24.9, 0.3, 26); whale(24.95, 0.3)
whoosh(26.38, 0.35, 0.35); murmur(26.5, 28.1, 0.07); whale(26.95, 0.4); whoosh(26.9, 1.0, 0.45); whoosh(28.0, 0.4, 0.35); sparkle(28.1, 0.3, 22); ding(28.5, 0.3); laugh(28.3, 0.9, 0.05, 6)
whoosh(29.05, 1.1, 0.45); sparkle(29.2, 0.25, 20)
for k in range(6): puff(29.15 + k * .18, 0.22)
laugh(30.35, 1.4, 0.16, 16); rumble(30.3, 31.6, 0.6); boom(30.4, 0.4); boom(30.95, 0.4)
gbreath(31.6, 32.4, 0.25); whoosh(31.9, 0.6, 0.4); boom(32.48, 0.8); whoosh(33.0, 0.5, 0.45)
rumble(33.2, 38.3, 0.35); whoosh(33.6, 1.0, 0.5); sparkle(33.8, 0.3, 30); boom(34.05, 0.5); whoosh(34.7, 0.7, 0.45); sparkle(34.85, 0.35, 26); whale(34.8, 0.25); whoosh(35.45, 0.4, 0.35); sparkle(36.4, 0.15, 12); whoosh(36.5, 0.4, 0.35); breath(36.6, 38.2, 0.12, 1.2)
crackice(38.3, 0.9); boom(38.42, 1.0); crackice(38.7, 0.7); rumble(38.3, 40.9, 0.7); whoosh(39.3, 1.5, 0.5); whoosh(40.75, 0.3, 0.4)
ticks(40.95, 43.0, 0.5, 0.35); whoosh(41.5, 0.3, 0.3); whoosh(42.95, 0.5, 0.25); gbreath(43.1, 44.8, 0.08); whoosh(44.1, 0.4, 0.25); sparkle(44.7, 0.1, 8); wind(45.85, 47.3, 0.08); whoosh(47.25, 0.9, 0.45); ticks(47.4, 48.3, 0.12, 0.2); whoosh(48.3, 0.3, 0.25); gbreath(48.4, 49.7, 0.08)
for t in (49.75, 50.65, 51.55, 52.45): tick(t, 0.9, 2300); thud(t, 0.35)
whoosh(50.7, 0.35, 0.4); rumble(50.7, 53.45, 0.35); scrape(51.85, 52.35, 0.25); scrape(52.45, 52.9, 0.25); scrape(53.0, 53.35, 0.25); crackice(52.6, 0.5)
ring(53.52, 54.95, 0.55); whoosh(54.25, 0.35, 0.35); breath(54.35, 54.9, 0.2, 1.8); whoosh(54.95, 1.0, 0.5); sparkle(55.0, 0.3, 30)
gbreath(56.2, 57.6, 0.12); whoosh(57.55, 0.9, 0.4)
for k in range(12): click(57.75 + k * .13, 0.22); ding(57.8 + k * .13, 0.09)
sparkle(58.3, 0.3, 30); whoosh(59.65, 0.35, 0.3); scrape(60.9, 61.3, 0.1); sparkle(61.4, 0.2, 14); whoosh(62.0, 0.5, 0.35); murmur(62.1, 63.6, 0.1); whale(62.3, 0.3); sparkle(62.3, 0.25, 20)
rumble(63.65, 64.1, 0.2); whoosh(63.95, 0.9, 0.3); gbreath(65.1, 67.0, 0.25); ding(65.05, 0.2)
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
