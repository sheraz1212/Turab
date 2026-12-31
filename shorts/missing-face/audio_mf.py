# Premium orchestral score (GM soundfont via fluidsynth) + synthesized SFX + stereo mix for "The Girl Who Must Never Wake Up"
import pretty_midi as pm, numpy as np, subprocess, soundfile as sf, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; DUR = 66.0; OUT = 'aud'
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
import json
WD = json.load(open('work/words_cap.json')); W = lambda i: WD[i]['s']
def hb(t0, t1, step=0.8, v=100):
    t = t0
    while t < t1 - 0.2: N('tim', TIM, nn('D2'), t, t + .25, v); N('tim', TIM, nn('D2'), t + .2, t + .45, v - 22); t += step
def ost(t0, t1, step, seq, name='str', prog=STR, v=88):
    k = 0; t = t0
    while t < t1 - 0.03: N(name, prog, nn(seq[k % len(seq)]), t, t + step * 0.9, v - (k % 2) * 10); k += 1; t += step
T = {k: W(i) for k, i in dict(spin=7, hair=11, voice=14, day7=17, face=21, sis=23, knock=28, knew=34, girl1=40, mom=46, hug=48, dad=51, sit=55, never=60, there=66, coat=70, push=74, splash=76, ran=78, glove=82, pull=86, miss=92, mirror=97, laugh=104, again=108, perf=111, see=115, irun=120, bec=122, wear=127, some=129, baker=135, sher=139, teach=143, nob=148, night=151, desk=153, foot=160, stop=163, wet=165, mg=171, drop=173, pier=176, move=179, turn=183, saw=190, lh=196, dark=198, seven=203, knock2=207, my=213).items()}
# hook: low choir + ticking pizz, clock-like celesta, big hit on each change
hit(0.0, 'Dm', 112); trem('cho', CHO, 'Dm', 0, T['spin'], 3, 70); ost(0.1, T['spin'], .19, ['D3', 'F3', 'A3', 'G#3'], 'piz', PIZ, 92); trem('slw', SLW, 'Bb', T['spin'], T['hair'], 2, 70); hit(T['spin'] + .4, 'C#dim', 122)
hit(T['hair'] + .42, 'Dm', 100); ost(T['hair'], T['day7'], .16, ['D3', 'D3', 'A3', 'G#3', 'F3', 'E3']); hit(T['voice'], 'Gm', 104); trem('trm', TRM, 'A7', T['day7'], T['face'], 4, 78); hit(T['face'], 'C#dim', 127); trem('cho', CHO, 'C#dim', T['face'], T['sis'] - .1, 4, 88)
# morning: music box, too sweet, over one wrong low note
mel('mbx', MBX, [('F5', .3), ('A5', .3), ('C6', .45), ('A5', .3), ('A#5', .3), ('A5', .3), ('G5', .3), ('E5', .3), ('F5', .5)], T['sis'], 88); trem('slw', SLW, 'F', T['sis'], T['knock'], 4, 48); N('cb', CB, nn('C#2'), T['knock'], T['girl1'], 88); trem('trm', TRM, 'C#dim', T['knew'], T['girl1'], 4, 66)
# girl home + parents: warm swelling strings with sad piano
hit(T['girl1'] - .1, 'F', 84); pad('str', STR, ['F', 'C'], T['girl1'], (T['mom'] - T['girl1']) / 2, 4, 62); d = (T['there'] - T['mom']) / 5
pad('str', STR, ['Dm', 'Bb', 'F', 'C', 'Bdim'], T['mom'], d, 4, 76, ('cb', CB)); arp('pno', PNO, ['Dm', 'Bb', 'F', 'C', 'Bdim'], T['mom'], d, d / 4, 4, 74, (0, 1, 2, 3)); mel('hrn', HRN, [('A4', d), ('F4', d), ('C5', d), ('G4', d), ('F4', d)], T['mom'], 72)
# pier: thriller ostinato, push hit, near silence after the splash, chase
ost(T['there'], T['push'], .15, ['D3', 'D3', 'F3', 'D3', 'G#3', 'A3', 'F3']); trem('brl', BRS, 'Dm', T['coat'], T['push'], 2, 84); hit(T['push'], 'C#dim', 127); hit(T['splash'], 'Dm', 124); N('tub', TUB, nn('D4'), T['splash'], T['splash'] + 2, 105)
ost(T['ran'], T['pull'] - .1, .12, ['D3', 'F3', 'A3', 'D4', 'C#4', 'A3', 'F3'], v=98); ost(T['ran'], T['pull'] - .1, .24, ['D2'], 'tim', TIM, 84); hit(T['glove'], 'Gm', 100)
# whisper: heartbeat + thin tremolo
hb(T['pull'], T['mirror'], .75, 108); trem('trm', TRM, 'C#dim', T['pull'], T['mirror'], 5, 44); trem('slw', SLW, 'Dm', T['pull'], T['mirror'], 2, 54)
# mirror: crooked waltz celesta that speeds up
arp('cel', CEL, ['Dm', 'C#dim', 'Dm'], T['mirror'], (T['again'] - T['mirror']) / 3, .2, 5, 80, (0, 1, 2)); stride('piz', PIZ, ['Dm', 'A7'], T['mirror'], (T['again'] - T['mirror']) / 8, 3, 66); ost(T['again'], T['perf'] + .5, .1, ['D5', 'F5', 'A5', 'G#5'], 'cel', CEL, 88); trem('trm', TRM, 'C#dim', T['perf'], T['see'], 5, 58); hit(T['see'], 'C#dim', 124); trem('cho', CHO, 'C#dim', T['see'], T['irun'] - .05, 4, 86)
# run through town: driving
e = T['baker']; ost(T['irun'], e, .13, ['D3', 'A3', 'D4', 'A3', 'F3', 'A3'], v=100); ost(T['irun'], e, .26, ['D2', 'D2', 'A1', 'D2'], 'tim', TIM, 92); trem('brl', BRS, 'Dm', T['irun'], T['bec'], 2, 76); trem('brl', BRS, 'Bb', T['bec'], T['wear'], 2, 78); hit(T['wear'], 'Gm', 112); trem('cho', CHO, 'Gm', T['wear'], e, 4, 72)
# doors: one hit per door, comic pizz between, then the floor drops out
for a, c in (('baker', 'F'), ('sher', 'Gm'), ('teach', 'A7')): hit(T[a], c, 98)
ost(T['baker'], T['nob'], .17, ['F3', 'A3', 'C4', 'A3', 'G3', 'A#3'], 'piz', PIZ, 92); hit(T['nob'], 'C#dim', 120); trem('slw', SLW, 'C#dim', T['nob'], T['night'], 3, 72)
# night: tremolo, heartbeat, silence at 'They stopped'
trem('slw', SLW, 'Dm', T['night'], T['foot'], 2, 64); hb(T['night'], T['stop'], .7, 96); trem('trm', TRM, 'Dm', T['desk'], T['foot'], 3, 58); trem('trm', TRM, 'C#dim', T['foot'], T['stop'], 4, 56)
N('cb', CB, nn('D2'), T['wet'], T['mg'], 78); trem('trm', TRM, 'Dm', T['wet'], T['mg'], 5, 44); hit(T['mg'] + .05, 'C#dim', 120); trem('cho', CHO, 'Dm', T['drop'], T['pier'], 3, 74); hit(T['pier'], 'Gm', 116); trem('brl', BRS, 'Gm', T['pier'], T['move'], 2, 80)
# desk moves: rising
for k, c in enumerate(['Dm', 'Bb', 'Gm', 'A7']): q = (T['saw'] - T['move']) / 4; trem('trm', TRM, c, T['move'] + k * q, T['move'] + (k + 1) * q, 3, 72 + k * 10)
ost(T['move'], T['saw'], .12, ['D3', 'D#3', 'F3', 'F#3', 'G#3', 'A3'], v=100); ost(T['saw'], T['lh'] - .25, .1, ['A1'], 'tim', TIM, 100)
# lighthouse is dark: everything stops, tubular bell + choir
hit(T['lh'], 'Dm', 127); N('tub', TUB, nn('D4'), T['lh'], T['lh'] + 3, 120); trem('cho', CHO, 'Dm', T['lh'], T['dark'], 4, 88); trem('cho', CHO, 'Bb', T['dark'], T['seven'], 4, 84); trem('slw', SLW, 'Dm', T['lh'], T['seven'], 2, 76); N('tub', TUB, nn('A3'), T['dark'], T['seven'], 108)
# seven days from now: the music box returns, then a last cut
mel('mbx', MBX, [('F5', .35), ('A5', .35), ('D6', .5), ('C#6', .35), ('A5', .35), ('G#5', .35), ('F5', .5)], T['seven'], 92); trem('slw', SLW, 'Dm', T['seven'], T['my'], 3, 58); hb(T['seven'], T['my'], .7, 100); hit(T['my'], 'C#dim', 127); trem('cho', CHO, 'C#dim', T['my'], 65.6, 4, 84)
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
def splash(t, g=0.9):
    m = int(1.5 * SR); tt = np.arange(m) / SR; x = sosfilt(butter(2, [250, 5000], 'band', fs=SR, output='sos'), rng.normal(size=(m, 2)), axis=0) * (np.minimum(1, tt / .015) * np.exp(-tt / .32))[:, None] * 2; put(x, t, g); thud(t, g * .7)
    for k in range(12): drip(t + .4 + rng.random() * .9, .18)
def steps(t0, t1, st, g=.3):
    t = t0
    while t < t1: foot(t, g); t += st
def kn(t, g=.75, k=3):
    for j in range(k): knock(t + j * .19, g)
wind(0, T['sis'], .1); steps(0.05, T['spin'], .29, .5); whoosh(T['spin'] - .05, .8, .55); whoosh(T['hair'] + .25, .35, .4); sparkle(T['hair'] + .42, .15, 10); whoosh(T['voice'] - .1, .3, .3); whoosh(T['day7'] - .1, .3, .3); boom(T['face'], .8); whoosh(T['face'] - .2, .4, .5)
drip(T['sis'] + .2, .4); drip(T['sis'] + .6, .35); kn(T['knock'] + .05); drip(T['knock'] + .8, .3); whoosh(T['knew'] - .1, .3, .35); creak(T['girl1'] - .3, .7, .4); whoosh(T['girl1'], .5, .3)
steps(T['mom'], T['hug'], .19, .3); whoosh(T['hug'] - .1, .35, .35); thud(T['hug'] + .1, .3); whoosh(T['dad'] - .1, .3, .3); thud(T['sit'] + .15, .6); creak(T['sit'] + .15, .4, .25); whoosh(T['never'] - .1, .4, .3)
water(T['there'], T['pull'], .09); wind(T['there'], T['pull'], .1); whoosh(T['there'] - .1, .4, .4); steps(T['coat'], T['push'], .36, .55); creak(T['coat'] + .2, .5, .2); whoosh(T['push'], .35, .7); boom(T['push'] + .15, .5); splash(T['splash'] + .02, 1.1); steps(T['ran'], T['pull'] - .1, .15, .45); breath(T['ran'], T['pull'], .22, 1.9); puff(T['glove'] + .42, .4)
whoosh(T['pull'] - .05, .35, .4); breath(T['pull'] + .5, T['mirror'], .1, .7); whoosh(T['mirror'] - .1, .35, .3); creak(T['perf'], .6, .22); whoosh(T['see'] - .1, .3, .5); crackice(T['see'], .25)
if os.path.exists('vo/laugh.wav'):
    L, r_ = sf.read('vo/laugh.wav'); L = L if L.ndim == 1 else L.mean(1); from scipy.signal import resample_poly
    L = resample_poly(L, SR, r_); L = L / np.max(np.abs(L))
    for t in (T['mirror'] + 1.3, T['again'] + .1): put(L[:int(1.3 * SR)], t, .16, .2)
steps(T['irun'], T['baker'], .15, .45); breath(T['irun'], T['baker'], .15, 1.9); creak(T['irun'] - .05, .3, .3); whoosh(T['irun'], .4, .5); whoosh(T['bec'] - .1, .4, .4); whoosh(T['wear'] - .1, .3, .4); whoosh(T['some'] - .1, .6, .5)
for a in ('baker', 'sher', 'teach'): whoosh(T[a] - .12, .3, .4); kn(T[a] - .1, .5, 2); creak(T[a] + .08, .3, .3); ding(T[a] + .1, .16)
whoosh(T['nob'] - .1, .5, .45); wind(T['night'], T['wet'], .12); scrape(T['desk'] + .05, T['desk'] + 1.0, .3); thud(T['desk'] + 1.0, .7)
foot(T['foot'] + .1, 1.0); creak(T['foot'] + .12, .3, .2); foot(T['foot'] + .75, 1.0); foot(T['stop'] - .15, 1.1); breath(T['stop'], T['wet'], .2, 1.3)
scrape(T['wet'] + .1, T['wet'] + .95, .12); drip(T['wet'] + .5, .35); drip(T['wet'] + .9, .35); whoosh(T['mg'] - .1, .3, .4); drip(T['mg'] + .3, .35); creak(T['drop'] - .1, .9, .4); whoosh(T['pier'] - .1, .3, .45); water(T['pier'], T['move'], .1)
scrape(T['move'], T['turn'] + .3, .32); creak(T['move'], 1.0, .35); rumble(T['move'], T['saw'], .3); steps(T['turn'], T['turn'] + .8, .16, .4); whoosh(T['turn'] - .1, .4, .4); breath(T['saw'], T['lh'], .25, 1.6); whoosh(T['lh'] - .25, 1.0, .5); boom(T['lh'], .9); wind(T['lh'], 66, .2)
steps(T['seven'], T['knock2'] - .1, .34, .5); kn(T['knock2'] + .05, .95); kn(T['knock2'] + .95, .95); whoosh(T['my'] - .05, .4, .6); boom(T['my'] + .1, .8)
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
