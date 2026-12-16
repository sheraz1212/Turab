import numpy as np, wave, json, sys
SR = 48000; rng = np.random.default_rng(11)
def lpf(x, c): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def hpf(x, c): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def bpf(x, lo, hi): return hpf(lpf(x, hi), lo)
def place(buf, sig, t0, g=1.0):
    i = int(t0 * SR); j = min(len(buf), i + len(sig))
    if 0 <= i < len(buf) and j > i: buf[i:j] += sig[: j - i] * g
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
def adsr(n, a, r, s=1.0):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)); rel = np.clip((n / SR - t) / max(r, 1e-4), 0, 1); return (e * rel * s).astype(np.float32)
def saw(f, n, ph0=0.0, vib=0.0, vr=5.2):
    t = np.arange(n) / SR; ph = 2 * np.pi * f * t + ph0 + vib * np.sin(2 * np.pi * vr * t + ph0)
    return sum(np.sin(ph * k) / k for k in range(1, 14) if f * k < 9000).astype(np.float32)
def strings(f, d, a=0.35, r=0.5, bright=2600, voices=5):  # ensemble: detuned saws with vibrato, warm low-pass
    n = int(d * SR); s = sum(saw(f * (1 + (v - voices // 2) * 0.0035), n, rng.uniform(0, 6), 0.012 * 2 * np.pi, 5 + v * 0.3) for v in range(voices)) / voices
    return lpf(s * adsr(n, a, r), bright)
def trem(f, d, a=0.2, r=0.3):  # tremolo strings
    n = int(d * SR); t = np.arange(n) / SR; return strings(f, d, a, r, 2200, 3) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7.5 * t))).astype(np.float32)
def brass(f, d, a=0.06, r=0.3, bright=1800):
    n = int(d * SR); t = np.arange(n) / SR; env = adsr(n, a, r); c = lpf(saw(f, n, 0, 0.004 * 2 * np.pi) + 0.6 * saw(f * 1.003, n, 1.0), bright * 0.6)
    return (c + 0.6 * lpf(saw(f, n), bright) * np.minimum(1, t / 0.15)) * env
def harp(f, d=1.6):
    n = int(d * SR); t = np.arange(n) / SR; return (sum((0.55 ** k) * np.sin(2 * np.pi * f * (k + 1) * t) for k in range(5)) * np.exp(-t * 2.6) * np.minimum(1, t / 0.002)).astype(np.float32)
def choir(f, d, a=0.6, r=0.8):  # 'aah' — formant-filtered ensemble
    n = int(d * SR); s = sum(saw(f * (1 + (v - 2) * 0.004), n, rng.uniform(0, 6), 0.02 * 2 * np.pi, 4.8) for v in range(5)) / 5
    return (bpf(s, 600, 1300) * 0.9 + bpf(s, 2300, 3200) * 0.35 + lpf(s, 500) * 0.4) * adsr(n, a, r)
def timp(f=55, d=1.4):
    n = int(d * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * np.cumsum(f + 25 * np.exp(-t * 9)) / SR) * np.exp(-t * 2.8)) + 0.25 * lpf(rng.standard_normal(n).astype(np.float32), 350) * np.exp(-t * 18)).astype(np.float32)
def cymbal(d=2.5, swell=False):
    n = int(d * SR); t = np.arange(n) / SR; e = (t / d) ** 2 if swell else np.exp(-t * 1.6); return (hpf(rng.standard_normal(n).astype(np.float32), 5000) * e * 0.5).astype(np.float32)
def celesta(f, d=1.0): n = int(d * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 8)) * np.exp(-t * 3.5)).astype(np.float32)
def marimba(f, d=0.6): n = int(d * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 30)) * np.exp(-t * 7)).astype(np.float32)
def piano(f, d=1.8):
    n = int(d * SR); t = np.arange(n) / SR; s = sum((0.5 ** k) * np.sin(2 * np.pi * f * (k + 1) * (1 + 0.0004 * k) * t) * np.exp(-t * (1.6 + k * 0.9)) for k in range(6))
    return (s * np.minimum(1, t / 0.004)).astype(np.float32)
def pizz(f, d=0.5): n = int(d * SR); t = np.arange(n) / SR; return lpf((saw(f, n) * np.exp(-t * 11)).astype(np.float32), 1800)

WD = json.load(open('work/words_est.json')); WS = [w['s'] for w in WD]
def W(i): return WS[min(i, len(WS) - 1)]
DUR = float(sys.argv[3]); N = int(DUR * SR)
def piano(f, d=1.8):
    n = int(d * SR); t = np.arange(n) / SR; s = sum((0.5 ** k) * np.sin(2 * np.pi * f * (k + 1) * (1 + 0.0004 * k) * t) * np.exp(-t * (1.6 + k * 0.9)) for k in range(6))
    return (s * np.minimum(1, t / 0.004)).astype(np.float32)
def pizz(f, d=0.5): n = int(d * SR); t = np.arange(n) / SR; return lpf((saw(f, n) * np.exp(-t * 11)).astype(np.float32), 1800)
def noise(n): return rng.standard_normal(n).astype(np.float32)
TRI = lambda r, q: [r, r + (3 if q == 'm' else 4), r + 7]
def chords(a, b, prog, beat, per=4):
    t, k = a, 0
    while t < b - 0.05: yield t, prog[k % len(prog)], min(per * beat, b - t); t += per * beat; k += 1
music = np.zeros(N + SR * 4, np.float32)
# A) wonder: two kingdoms (D dorian-ish, 96 bpm harp + strings + celesta)
B = 60 / 96
for t, (r, q), d in chords(0, W(33), [(50, 'm'), (48, 'M'), (55, 'M'), (50, 'm')], B, 4):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.4, 0.4, 0.6, 1600) * 0.10, t); place(music, strings(midi(ch[1] + 12), d + 0.4, 0.4, 0.6, 2200) * 0.05, t)
    for i in range(8): place(music, harp(midi([ch[0], ch[1], ch[2], ch[0] + 12][i % 4] + 12 + (12 if i >= 4 else 0)), 1.4) * 0.07, t + i * B / 2)
    place(music, celesta(midi(ch[2] + 24), 1.3) * 0.05, t + 2 * B)
place(music, timp(40, 2.0) * 0.6, 1.4); place(music, cymbal(2.2) * 0.35, 1.4); place(music, brass(midi(38), 1.6, 0.01, 1.0) * 0.18, 1.4)
place(music, timp(42, 1.2) * 0.4, W(24)); place(music, brass(midi(41), 0.9, 0.01, 0.6) * 0.14, W(24))
# B) the volcano: low drone + pulses
for t, (r, q), d in chords(W(33), W(49), [(38, 'm'), (37, 'M')], 60 / 70, 4):
    place(music, strings(midi(r), d + 0.5, 0.5, 0.6, 900) * 0.16, t); place(music, choir(midi(r + 24), d + 0.5, 0.6, 0.7) * 0.04, t)
for k in range(4): place(music, timp(36, 1.2) * 0.4, W(42) + k * (W(49) - W(42)) / 4)
# C) family + Mud Boy: sad-comic pizzicato (A minor 104 bpm)
B = 60 / 104
for t, (r, q), d in chords(W(49), W(79), [(45, 'm'), (41, 'M'), (43, 'M'), (40, 'M')], B, 4):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.2, 0.2, 0.3, 1500) * 0.08, t)
    for i in range(8): place(music, pizz(midi([ch[0], ch[2], ch[1] + 12, ch[2]][i % 4] + 12), 0.3) * 0.10, t + i * B / 2)
    place(music, piano(midi(ch[2] + 24), 1.4) * 0.05, t + B)
place(music, brass(midi(33), 0.7, 0.01, 0.4) * 0.22, W(70)); place(music, brass(midi(32), 0.9, 0.01, 0.6) * 0.18, W(70) + 0.35)
place(music, timp(45, 0.6) * 0.3, W(77))
# dinner: warm piano + strings (F major, 84 bpm)
for t, (r, q), d in chords(W(79), W(95), [(53, 'M'), (48, 'M'), (50, 'm'), (46, 'M')], 60 / 84, 4):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.6, 0.5, 0.7, 1500) * 0.09, t); place(music, strings(midi(ch[1] + 12), d + 0.6, 0.5, 0.7, 1900) * 0.04, t)
    for i, nn in enumerate([ch[0], ch[1], ch[2], ch[1]]): place(music, piano(midi(nn + 12), 1.8) * 0.08, t + i * 60 / 84)
# D) Great Battle: war drums (D minor 132 bpm)
B = 60 / 132
for t, (r, q), d in chords(W(95), W(113), [(50, 'm'), (46, 'M'), (48, 'M'), (45, 'M')], B, 4):
    ch = TRI(r, q); place(music, trem(midi(r - 12), d + 0.1, 0.03, 0.2) * 0.13, t); place(music, trem(midi(ch[2]), d + 0.1, 0.03, 0.2) * 0.07, t)
    for i in range(4): place(music, timp(42 if i % 2 == 0 else 50, 0.5) * 0.28, t + i * B)
    place(music, brass(midi(ch[0] + 12), B * 1.4, 0.02, 0.2) * 0.08, t); place(music, brass(midi(ch[2] + 12), B * 0.9, 0.02, 0.2) * 0.07, t + 2.5 * B)
place(music, cymbal(1.5) * 0.3, W(95))
# E) eruption: BOOM, chaos, hopeless
place(music, cymbal(2.5, True) * 0.2, W(118) - 2.5)
place(music, timp(30, 3.0) * 0.9, W(118)); place(music, brass(midi(26), 3.0, 0.01, 2.0) * 0.25, W(118)); place(music, cymbal(3.5) * 0.45, W(118))
for t, (r, q), d in chords(W(119), W(145), [(50, 'm'), (51, 'M'), (49, 'M'), (50, 'm')], 60 / 120, 4):
    ch = TRI(r, q); k = (t - W(119)) / (W(145) - W(119)); place(music, trem(midi(r - 12), d + 0.2, 0.05, 0.2) * (0.12 + 0.05 * k), t); place(music, choir(midi(ch[2] + 12), d + 0.3, 0.3, 0.4) * 0.06, t)
    place(music, timp(38, 0.7) * 0.28, t); place(music, timp(38, 0.5) * 0.16, t + 1.0); place(music, brass(midi(ch[0]), 0.5, 0.01, 0.2) * 0.1, t)
# F) realization: eerie choir + celesta
for t, (r, q), d in chords(W(145), W(162), [(45, 'm'), (41, 'M')], 60 / 70, 4):
    ch = TRI(r, q); place(music, choir(midi(ch[0] + 12), d + 0.6, 0.6, 0.8) * 0.08, t); place(music, strings(midi(r - 12), d + 0.6, 0.6, 0.8, 900) * 0.12, t)
    for i in range(4): place(music, celesta(midi(ch[i % 3] + 24), 1.2) * 0.06, t + i * 0.55)
place(music, timp(33, 2.0) * 0.6, W(158)); place(music, brass(midi(33), 1.6, 0.01, 1.0) * 0.18, W(158))
# G) hero: drums build, brass theme, wall swell
B = 60 / 140
for t, (r, q), d in chords(W(162), W(194), [(50, 'm'), (46, 'M'), (53, 'M'), (48, 'M')], B, 4):
    ch = TRI(r, q); k = (t - W(162)) / (W(194) - W(162)); place(music, trem(midi(r - 12), d + 0.1, 0.03, 0.2) * (0.10 + 0.06 * k), t); place(music, strings(midi(ch[1] + 12), d + 0.1, 0.05, 0.2, 2600) * 0.06, t)
    for i in range(4): place(music, timp(45 if i % 2 == 0 else 52, 0.45) * (0.22 + 0.12 * k), t + i * B)
    for i, nn in enumerate([ch[0], ch[2], ch[0] + 12]): place(music, brass(midi(nn + 12), B * 1.2, 0.02, 0.2) * (0.06 + 0.06 * k), t + i * B)
place(music, timp(40, 1.0) * 0.6, W(172) + 0.1); place(music, cymbal(1.2) * 0.25, W(172) + 0.1)
place(music, cymbal(W(188) - W(180), True) * 0.3, W(180)); place(music, choir(midi(62), W(194) - W(180), 1.5, 0.6) * 0.08, W(180))
place(music, timp(33, 2.5) * 0.9, W(188)); place(music, brass(midi(38), 2.4, 0.01, 1.4) * 0.26, W(188)); place(music, brass(midi(45), 2.4, 0.01, 1.4) * 0.2, W(188)); place(music, cymbal(3.0) * 0.45, W(188))
# H) TSSS + awe -> stone
place(music, timp(30, 2.5) * 0.8, W(194))
for t, (r, q), d in chords(W(195), W(214), [(50, 'M'), (55, 'M'), (47, 'm'), (45, 'M')], 60 / 72, 4):
    ch = TRI(r, q); place(music, choir(midi(ch[1] + 12), d + 0.7, 0.7, 0.8) * 0.08, t); place(music, strings(midi(r - 12), d + 0.7, 0.6, 0.8, 1500) * 0.12, t); place(music, strings(midi(ch[2] + 12), d + 0.7, 0.6, 0.8, 2200) * 0.05, t)
place(music, celesta(midi(86), 1.6) * 0.1, W(212)); place(music, harp(midi(74), 1.6) * 0.1, W(212) + 0.15)
# I) happy ending: bright major (D major 116 bpm)
B = 60 / 116
for t, (r, q), d in chords(W(214), DUR, [(50, 'M'), (55, 'M'), (47, 'm'), (57, 'M')], B, 4):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.3, 0.1, 0.3, 2200) * 0.10, t); place(music, strings(midi(ch[1] + 12), d + 0.3, 0.1, 0.3, 2600) * 0.05, t)
    for i in range(8): place(music, harp(midi([ch[0], ch[1], ch[2], ch[0] + 12][i % 4] + 12 + (12 if i >= 4 else 0)), 1.2) * 0.07, t + i * B / 2)
    place(music, celesta(midi(ch[2] + 24), 1.0) * 0.05, t + B); place(music, timp(50, 0.4) * 0.12, t); place(music, timp(45, 0.4) * 0.1, t + 2 * B)
place(music, timp(38, 1.6) * 0.5, W(233)); place(music, cymbal(2.0) * 0.3, W(233)); place(music, brass(midi(50), 1.8, 0.02, 1.0) * 0.16, W(233))
music = music[:N]; fo = int(0.8 * SR); music[-fo:] *= np.linspace(1, 0, fo)
# ---------------- SFX ----------------
sfx = np.zeros(N + SR * 6, np.float32)

sfx = np.zeros(N + SR * 6, np.float32)
def ocean(d): n = int(d * SR); t = np.arange(n) / SR; return (lpf(noise(n), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.15 * t) ** 2) * 0.4 * np.minimum(1, np.minimum(t, d - t) / 0.5)).astype(np.float32)
def horn(d=2.6):
    n = int(d * SR); t = np.arange(n) / SR; s = sum(np.sin(2 * np.pi * f * t + k) for k, f in enumerate([87.3, 110.0, 130.8])); s = lpf((np.tanh(s * 1.5) * 0.5).astype(np.float32), 900)
    return s * adsr(n, 0.15, 0.6)
def step(): n = int(0.07 * SR); t = np.arange(n) / SR; return (lpf(noise(n), 1500) * np.exp(-t * 60) + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 40) * 0.5).astype(np.float32)
def steps(a, b, rate=5.2):
    t = a
    while t < b: place(sfx, step(), t, 0.5); t += 1 / rate
def crash():
    n = int(1.4 * SR); t = np.arange(n) / SR; s = hpf(noise(n), 2500) * np.exp(-t * 4) * 0.6
    for k in range(9): s += (np.sin(2 * np.pi * rng.uniform(2500, 6000) * t) * np.exp(-np.maximum(0, t - k * 0.05) * 25) * (t > k * 0.05) * 0.25).astype(np.float32)
    return s + lpf(noise(n), 300) * np.exp(-t * 12)
def thud(): n = int(0.5 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (70 + 60 * np.exp(-t * 20)) * t) * np.exp(-t * 9) + lpf(noise(n), 500) * np.exp(-t * 20) * 0.5).astype(np.float32)
def bell(): n = int(1.2 * SR); t = np.arange(n) / SR; return (sum(np.sin(2 * np.pi * 880 * m * t) * a for m, a in [(1, 1), (2.76, 0.5), (5.4, 0.25)]) * np.exp(-t * 3.5) * 0.5).astype(np.float32)
def creak(d=0.7): n = int(d * SR); t = np.arange(n) / SR; f = 160 + 140 * t / d; return bpf((np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3).astype(np.float32), 300, 2200) * np.sin(np.pi * t / d) * 0.5
def scream(d=1.2, f0=700):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (1 + 0.15 * np.sin(np.pi * t / d)) * (1 + 0.02 * np.sin(2 * np.pi * 6 * t)); ph = 2 * np.pi * np.cumsum(f) / SR
    s = sum(np.sin(ph * k) / k for k in range(1, 8)); return bpf((s * 0.3).astype(np.float32), 600, 3500) * np.sin(np.pi * t / d) ** 0.5 * 0.5
def splash(): n = int(1.2 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 400, 6000) * np.exp(-t * 3.5) * 0.8 + lpf(noise(n), 200) * np.exp(-t * 8)).astype(np.float32)
def scrape(d): n = int(d * SR); t = np.arange(n) / SR; return (bpf(noise(n), 200, 2500) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * t)) * np.minimum(1, (d - t) / 0.4) + lpf(noise(n), 90) * 2.0).astype(np.float32) * 0.6
def whoosh(d=0.6): n = int(d * SR); t = np.arange(n) / SR; return (bpf(noise(n), 300, 3000) * np.sin(np.pi * t / d) ** 2 * 0.6).astype(np.float32)
def pop(): n = int(0.6 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 800, 5000) * np.exp(-t * 9) + np.sin(2 * np.pi * 160 * t) * np.exp(-t * 14)).astype(np.float32) * 0.6
def rustle(): n = int(0.5 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 2000, 8000) * (0.5 + 0.5 * np.sin(2 * np.pi * 23 * t)) * np.sin(np.pi * t / 0.5) * 0.35).astype(np.float32)

def fwoosh(d=1.0): n = int(d * SR); t = np.arange(n) / SR; return (bpf(noise(n), 150, 2500) * np.sin(np.pi * t / d) ** 1.5 * 0.8 + lpf(noise(n), 180) * np.sin(np.pi * t / d) * 0.6).astype(np.float32)
def boom(d=2.5): n = int(d * SR); t = np.arange(n) / SR; return (lpf(noise(n), 160) * np.exp(-t * 1.6) * 2.2 + np.sin(2 * np.pi * (45 + 40 * np.exp(-t * 6)) * t) * np.exp(-t * 2) + bpf(noise(n), 500, 4000) * np.exp(-t * 6) * 0.5).astype(np.float32)
def hiss(d=2.0): n = int(d * SR); t = np.arange(n) / SR; return (hpf(noise(n), 3500) * np.minimum(1, t / 0.08) * np.exp(-t * 1.0) * 0.7).astype(np.float32)
def rumble(d=3.0): n = int(d * SR); t = np.arange(n) / SR; return (lpf(noise(n), 90) * 2.5 * np.sin(np.pi * t / d) * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * t))).astype(np.float32)
def splat(): n = int(0.5 * SR); t = np.arange(n) / SR; return (lpf(noise(n), 900) * np.exp(-t * 14) * 1.2 + np.sin(2 * np.pi * (180 - 120 * t) * t) * np.exp(-t * 16) * 0.6).astype(np.float32)
def bubbles(d=2.0):
    n = int(d * SR); s = np.zeros(n, np.float32)
    for k in range(int(d * 14)):
        i = int(rng.uniform(0, d - 0.1) * SR); m = int(0.06 * SR); tt = np.arange(m) / SR; f = rng.uniform(300, 900); s[i:i + m] += (np.sin(2 * np.pi * f * (1 + tt * 8) * tt) * np.exp(-tt * 60) * 0.3).astype(np.float32)[: n - i]
    return s
def rain(d): n = int(d * SR); return (hpf(noise(n), 2500) * 0.25 * np.minimum(1, np.minimum(np.arange(n) / SR, d - np.arange(n) / SR) / 0.3)).astype(np.float32)
def crash_wave(): n = int(1.8 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 200, 5000) * np.exp(-t * 2.2) * 1.0 + lpf(noise(n), 250) * np.exp(-t * 4) * 0.8).astype(np.float32)
# hook
place(sfx, fwoosh(1.4), 0.0, 0.9); place(sfx, crash_wave(), 0.7, 0.7); place(sfx, boom(1.8), 1.4, 0.8); place(sfx, hiss(2.0), 1.45, 0.9)
for k in [5, 7, 10, 13, 21, 24, 27, 30, 33, 42, 49, 57, 66, 71, 79, 83, 87, 90]: place(sfx, whoosh(0.4), W(k) - 0.25, 0.35)
place(sfx, fwoosh(0.6), W(7) + 0.2, 0.5); place(sfx, rain(W(13) - W(10)), W(10) - 0.1, 0.8)
place(sfx, bubbles(W(24) - W(21) + 0.3), W(21) - 0.1, 0.9); place(sfx, hiss(1.0), W(21), 0.3)
place(sfx, thud(), W(24), 0.6)
for k in range(4): place(sfx, rumble(1.0), W(42) + k * (W(49) - W(42)) / 4, 0.7)
place(sfx, splat(), W(70), 1.0); place(sfx, pop(), W(77), 0.6)
place(sfx, hiss(1.2), W(83) + 0.6, 0.5); place(sfx, bubbles(1.5), W(87), 0.7)
# battle
place(sfx, rumble(3.0), W(95), 0.6); place(sfx, fwoosh(1.6), W(100) - 0.1, 1.0); place(sfx, fwoosh(1.4), W(100) + 0.5, 0.7)
place(sfx, crash_wave(), W(105), 1.0); place(sfx, boom(1.6), W(105) + 1.0, 0.7); place(sfx, hiss(2.0), W(105) + 1.05, 0.8)
place(sfx, rumble(W(118) - W(113)), W(113), 1.0); place(sfx, boom(3.5), W(118), 1.0)
place(sfx, rumble(5.0), W(119), 0.7)
for k in range(5): place(sfx, fwoosh(0.8), W(130) + k * 0.7, 0.6)
place(sfx, crash_wave(), W(141), 0.8); place(sfx, hiss(2.5), W(141) + 0.3, 1.0)
steps(W(162) - 0.1, W(166) - 0.1, 7)
place(sfx, scream(1.1, 880), W(166) + 0.05, 0.8)
place(sfx, splat(), W(172) + 0.1, 1.0); place(sfx, thud(), W(172) + 0.1, 0.8)
place(sfx, rumble(W(194) - W(180)), W(180), 1.2); place(sfx, rumble(2.0), W(188), 0.8)
place(sfx, hiss(3.5), W(194), 1.2); place(sfx, boom(2.0), W(194), 0.6)
place(sfx, hiss(2.0), W(208), 0.5)
for k in [214, 218, 227, 233]: place(sfx, whoosh(0.4), W(k) - 0.25, 0.35)
steps(W(218), W(227), 4); place(sfx, pop(), W(233), 0.5)
sfx = sfx[:N]
def wr(p, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.89; y = np.int16(np.clip(x, -1, 1) * 32767)
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr(sys.argv[1], music); wr(sys.argv[2], sfx); print('ok', DUR)
