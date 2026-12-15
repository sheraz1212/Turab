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
DUR = 54.1; N = int(DUR * SR)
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
# A) 0-12.2 mystery / awe on the giant ship: D minor, 76 bpm, piano arps + pad + celesta
B = 60 / 76; A_END = 12.2
for t, (r, q), d in chords(0, A_END, [(50, 'm'), (46, 'M'), (53, 'M'), (45, 'M')], B):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.5, 0.7, 0.8, 1500) * 0.10, t); place(music, strings(midi(ch[1]), d + 0.5, 0.7, 0.8, 1800) * 0.05, t)
    for i in range(8): place(music, piano(midi([ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1] + 12, ch[2] + 12, ch[1] + 12][i] + 12)) * 0.10, t + i * B / 2)
    place(music, celesta(midi(ch[2] + 24), 1.4) * 0.05, t + 3 * B)
# 'Titanic' sting
place(music, timp(38, 2.2) * 0.5, 9.33); place(music, brass(midi(38), 2.0, 0.02, 1.2) * 0.16, 9.33); place(music, cymbal(2.5) * 0.25, 9.33)
place(music, choir(midi(62), 2.6, 0.4, 1.2) * 0.05, 9.4)
# B) 12.2-27.6 urgent comic run: 138 bpm pizzicato + staccato strings, hit+stop on "Why?"
B = 60 / 138
def run_bed(a, b, g=1.0, brassy=False):
    for t, (r, q), d in chords(a, b, [(50, 'm'), (48, 'M'), (46, 'M'), (45, 'M')], B, 2):
        ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.1, 0.03, 0.12, 2400) * 0.10 * g, t)
        for i in range(int(d / (B / 2) + 0.01)): place(music, pizz(midi([ch[0], ch[2], ch[1] + 12, ch[2]][i % 4] + 12), 0.3) * 0.12 * g, t + i * B / 2)
        for i in range(2): place(music, timp(50 if i == 0 else 45, 0.4) * 0.14 * g, t + i * B); n = int(0.06 * SR); place(music, hpf(noise(n), 6000) * np.exp(-np.arange(n) / SR * 50) * 0.06 * g, t + i * B + B / 2)
        if brassy: place(music, brass(midi(ch[0] + 12), B * 0.6, 0.02, 0.15) * 0.05 * g, t); place(music, brass(midi(ch[2] + 12), B * 0.6, 0.02, 0.15) * 0.04 * g, t + B)
run_bed(12.2, 15.15); place(music, brass(midi(38), 0.5, 0.01, 0.3) * 0.2, 15.21); place(music, timp(38, 0.8) * 0.4, 15.21)
run_bed(15.75, 19.85, 1.0); place(music, cymbal(1.8, True) * 0.12, 18.0)
run_bed(19.85, 27.6, 1.15, True)
# C) 27.6-35.7 alarm: tremolo strings rising, brass stabs, timpani, ending in a swell
for t, (r, q), d in chords(27.6, 35.7, [(50, 'm'), (51, 'M'), (50, 'm'), (49, 'M')], 60 / 120, 2):
    k = (t - 27.6) / 8.1; ch = TRI(r, q); place(music, trem(midi(r - 12), d + 0.2, 0.05, 0.2) * (0.12 + 0.06 * k), t); place(music, trem(midi(ch[2]), d + 0.2, 0.05, 0.2) * 0.08, t)
    place(music, brass(midi(ch[0]), 0.4, 0.01, 0.2) * (0.08 + 0.05 * k), t); place(music, timp(42, 0.7) * 0.22, t); place(music, timp(42, 0.5) * 0.12, t + 0.5)
place(music, cymbal(3.0, True) * 0.18, 32.7)
# D) 35.7-45.3 tragic panic: slow D minor strings + choir, low pulse, collision hit at 43.81
for t, (r, q), d in chords(35.7, 43.8, [(50, 'm'), (46, 'M'), (43, 'm'), (45, 'M')], 60 / 70, 2):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.6, 0.3, 0.8, 1600) * 0.14, t); place(music, strings(midi(ch[1] + 12), d + 0.6, 0.3, 0.8, 2200) * 0.07, t); place(music, choir(midi(ch[2] + 12), d + 0.6, 0.5, 0.8) * 0.06, t)
    place(music, timp(38, 1.2) * 0.2, t)
place(music, cymbal(1.6, True) * 0.2, 42.2)
place(music, timp(33, 3.0) * 0.7, 43.81); place(music, brass(midi(38), 2.4, 0.02, 1.6) * 0.2, 43.81); place(music, cymbal(3.0) * 0.4, 43.81)
# E) 45.3-49.4 sad: solo piano + soft strings
for t, (r, q), d in chords(45.3, 49.4, [(46, 'M'), (45, 'M'), (50, 'm')], 60 / 66, 2):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.8, 0.8, 0.9, 1400) * 0.10, t); place(music, strings(midi(ch[1] + 12), d + 0.8, 0.8, 0.9, 1800) * 0.05, t)
    for i, nn in enumerate([ch[2] + 12, ch[1] + 12, ch[0] + 12]): place(music, piano(midi(nn + 12), 2.2) * 0.10, t + i * 0.6)
# F) 49.42 wake-up sting, then an eerie music-box ending; hit on '1912'
place(music, timp(45, 0.8) * 0.4, 49.42); place(music, cymbal(1.2) * 0.2, 49.42)
for i, nn in enumerate([74, 77, 81, 79, 77, 74, 73, 74]): place(music, celesta(midi(nn + 12), 1.2) * 0.12, 50.3 + i * 0.42)
place(music, strings(midi(38), 4.2, 0.6, 1.0, 900) * 0.12, 50.0)
place(music, timp(36, 2.0) * 0.55, 53.48); place(music, brass(midi(38), 1.2, 0.01, 0.8) * 0.15, 53.48); place(music, cymbal(1.5) * 0.25, 53.48)
music = music[:N]; fo = int(0.8 * SR); music[-fo:] *= np.linspace(1, 0, fo)
# ---------------- SFX ----------------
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
place(sfx, ocean(12.2), 0, 0.6); place(sfx, horn(2.0), 0.0, 1.0); place(sfx, horn(), 2.25, 0.8); place(sfx, whoosh(0.4), 2.7, 0.5); place(sfx, whoosh(0.5), 5.05, 0.4); place(sfx, whoosh(0.5), 9.3, 0.5)
steps(6.6, 7.15, 5.5); steps(12.22, 13.7, 6); steps(19.86, 21.6, 3.5); steps(21.65, 24.4, 6.2)
place(sfx, whoosh(0.7), 23.25, 0.6); place(sfx, crash(), 24.71, 0.9); place(sfx, thud(), 24.8, 0.8); place(sfx, whoosh(0.5), 25.8, 0.5); place(sfx, thud(), 26.0, 0.9)
for k in range(5): place(sfx, bell(), 28.25 + k * 0.32, 0.6)
place(sfx, ocean(8), 29.0, 0.5); place(sfx, creak(1.2), 32.5, 0.7); place(sfx, creak(0.8), 33.3, 0.5)
for k in range(10): place(sfx, scream(rng.uniform(0.8, 1.4), rng.uniform(550, 950)), 35.8 + k * 0.6 + rng.uniform(0, 0.3), 0.35)
place(sfx, scream(1.0, 820), 36.9, 0.5); place(sfx, splash(), 37.45, 0.9); place(sfx, scream(1.3, 900), 37.7, 0.7); place(sfx, ocean(4), 36.8, 0.6)
place(sfx, creak(1.4), 38.7, 0.7); place(sfx, creak(1.0), 39.9, 0.5)
place(sfx, scrape(2.0), 43.81, 1.0); place(sfx, thud(), 43.81, 1.0)
place(sfx, ocean(4), 45.3, 0.4); place(sfx, pop(), 47.35, 0.6); place(sfx, ocean(2.5), 47.3, 0.4)
place(sfx, whoosh(0.4), 49.3, 0.7); place(sfx, rustle(), 50.85, 0.8)
sfx = sfx[:N]
def wr(p, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.89; y = np.int16(np.clip(x, -1, 1) * 32767)
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr(sys.argv[1], music); wr(sys.argv[2], sfx); print('ok', DUR)
