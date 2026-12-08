"""Pepsi Jet short: con-man score + SFX stems (mix with mix.py)."""
import numpy as np, wave
SR = 48000; DUR = 45.5; N = int(DUR * SR); rng = np.random.default_rng(21)
def env(n, a=0.005, r=0.2): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def lpf(x, c): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def hpf(x, c): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def place(buf, sig, t0, g=1.0):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if 0 <= i < N and j > i: buf[i:j] += sig[: j - i] * g
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
def tone(f, dur, harm=5, bright=0.55, a=0.01, r=None, vib=0.0):
    n = int(dur * SR); t = np.arange(n) / SR; ph = 2 * np.pi * f * t + vib * np.sin(2 * np.pi * 5.5 * t)
    s = sum((bright ** k) * np.sin(ph * (k + 1)) for k in range(harm)); return (s * env(n, a, r or dur * 0.5)).astype(np.float32)
def pluck(f, d=0.5):  # twangy western guitar (Karplus-Strong)
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p).astype(np.float32); out = np.zeros(n, np.float32)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
    return out
kick = (lambda n: np.sin(2 * np.pi * np.cumsum(45 + 110 * np.exp(-np.arange(n) / SR * 35)) / SR) * np.exp(-np.arange(n) / SR * 8))(int(0.4 * SR)).astype(np.float32)
timp = (lambda n: (np.sin(2 * np.pi * np.cumsum(70 + 30 * np.exp(-np.arange(n) / SR * 8)) / SR) * np.exp(-np.arange(n) / SR * 3.5) + 0.2 * lpf(rng.standard_normal(n).astype(np.float32), 400) * np.exp(-np.arange(n) / SR * 12)))(int(1.2 * SR)).astype(np.float32)
snare = hpf((rng.standard_normal(int(0.2 * SR)) * np.exp(-np.arange(int(0.2 * SR)) / SR * 22)).astype(np.float32), 900)
hat = hpf((rng.standard_normal(int(0.05 * SR)) * np.exp(-np.arange(int(0.05 * SR)) / SR * 90)).astype(np.float32), 6000)
clop = (lambda n: lpf(hpf(rng.standard_normal(n).astype(np.float32), 300), 2200) * np.exp(-np.arange(n) / SR * 60))(int(0.08 * SR))
def pizz(f, d=0.35): n = int(d * SR); t = np.arange(n) / SR; return (sum((0.5 ** k) * np.sin(2 * np.pi * f * (k + 1) * t) for k in range(4)) * np.exp(-t * 14) * np.minimum(1, t / 0.003)).astype(np.float32)
def celesta(f, d=0.8): n = int(d * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 8)) * np.exp(-t * 4)).astype(np.float32)

music = np.zeros(N, np.float32)
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
SEC = [(0, 5.3, 'tense', 62), (5.3, 15.0, 'calm', 65), (15.0, 19.9, 'mystery', 62), (19.9, 23.9, 'reveal', 65), (23.9, 28.8, 'epic', 62), (28.8, 32.6, 'alarm', 62), (32.6, 38.6, 'tense', 60), (38.6, 43.3, 'mystery', 62), (43.3, DUR, 'reveal', 67)]
for (a, b, mode, root) in SEC:
    bpm = {'tense': 100, 'calm': 92, 'mystery': 70, 'alarm': 132, 'storm': 140, 'epic': 96, 'reveal': 120}[mode]; bt = 60 / bpm; t = a; k = 0
    minor = mode in ('tense', 'mystery', 'alarm', 'storm', 'epic'); prog = [0, 0, -4, -5] if minor else [0, 5, 7, 5]; tri = (0, 3, 7) if minor else (0, 4, 7)
    while t < b - 0.02:
        bar = k // 4; r = root + prog[bar % 4]; inb = k % 4
        if mode == 'tense':
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv - 24), bt * 4.2, 5, 0.55, 0.2, bt * 4, 0.03) for iv in (0, 7)) / 2, 900), t, 0.6); place(music, timp, t, 0.5)
            place(music, tone(midi(r + [0, 1, 0, 3][inb]), bt * 0.45, 4, 0.5, 0.005, 0.12), t, 0.25); place(music, tone(midi(r + [0, 1, 0, 3][inb]), bt * 0.45, 4, 0.5, 0.005, 0.12), t + bt / 2, 0.2)
        elif mode == 'calm':
            place(music, pluck(midi(r - 12 + [0, 7, 12, 7][inb]), 0.8), t, 0.45)
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv), bt * 4, 4, 0.4, 0.3, bt * 4) for iv in tri) / 3, 1600), t, 0.25)
            if inb == 2 and bar % 2: place(music, pluck(midi(r + 12 + 4), 0.6), t + bt * 0.5, 0.3)
        elif mode == 'mystery':
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv - 12), bt * 4, 4, 0.45, 0.4, bt * 4, 0.03) for iv in (0, 3, 6)) / 3, 1000), t, 0.4)
            if inb in (0, 2): place(music, celesta(midi(r + 12 + [0, 1][bar % 2] + (inb == 2) * 6), 1.2), t, 0.2)
            place(music, pizz(midi(r - 24), 0.4), t, 0.4)
        elif mode in ('alarm', 'storm'):
            place(music, kick, t, 0.7); place(music, snare, t + bt * 0.5, 0.3 if mode == 'alarm' else 0.4); place(music, hat, t + bt * 0.25, 0.15); place(music, hat, t + bt * 0.75, 0.15)
            place(music, tone(midi(r - 24), bt * 0.8, 5, 0.6, 0.004, 0.2), t, 0.5); place(music, tone(midi(r - 24), bt * 0.4, 5, 0.6, 0.004, 0.1), t + bt / 2, 0.4)
            place(music, tone(midi(r + [0, 3, 1, 6][inb] + 12), bt * 0.45, 4, 0.5, 0.004, 0.1), t, 0.22); place(music, tone(midi(r + [0, 3, 1, 6][inb] + 12), bt * 0.45, 4, 0.5, 0.004, 0.1), t + bt / 2, 0.2)
            if mode == 'storm' and inb == 0: place(music, timp, t, 0.6); place(music, lpf(sum(tone(midi(r + iv - 12), bt * 4, 7, 0.65, 0.05, bt * 3) for iv in (0, 3, 7)) / 3, 2400), t, 0.35)
        elif mode == 'epic':
            if inb == 0: place(music, timp, t, 0.8); place(music, lpf(sum(tone(midi(r + iv - 12), bt * 4, 8, 0.7, 0.1, bt * 4, 0.02) for iv in (0, 3, 7, 12)) / 4, 2600), t, 0.55)
            place(music, kick, t, 0.5 if inb in (0, 2) else 0.25); place(music, tone(midi(r - 24), bt * 0.9, 5, 0.6, 0.004, 0.3), t, 0.4)
        else:  # reveal: bright, relieved, cheeky
            place(music, kick, t, 0.6); place(music, snare, t + bt * 0.5, 0.25); place(music, hat, t + bt * 0.25, 0.15)
            place(music, tone(midi(r - 24), bt * 0.8, 5, 0.6, 0.004, 0.2), t, 0.45); place(music, pizz(midi(r + [0, 4, 7, 12][inb]), 0.3), t + bt * 0.5, 0.35)
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv), bt * 2, 7, 0.7, 0.02, bt * 1.5) for iv in (0, 4, 7, 12)) / 4, 3200), t, 0.4)
        t += bt; k += 1
sfx = np.zeros(N, np.float32)

def clink(f=None): n = int(0.35 * SR); tt = np.arange(n) / SR; f = f or rng.uniform(2800, 4200); return (sum(np.sin(2 * np.pi * f * m * tt) * np.exp(-tt * (18 + 6 * m)) for m in (1, 1.52, 2.31)) * 0.3 + hpf(rng.standard_normal(n).astype(np.float32), 5000) * np.exp(-tt * 80) * 0.3).astype(np.float32)
def whoosh(d=0.35): n = int(d * SR); x = rng.standard_normal(n).astype(np.float32); x = lpf(hpf(x, 600), 3500); return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def ding(f=1318): n = int(0.8 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) * np.exp(-t * 4) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 6)).astype(np.float32)
def knock(): n = int(0.25 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * (180 + 120 * np.exp(-tt * 40)) * tt) * np.exp(-tt * 25) + lpf(rng.standard_normal(n).astype(np.float32), 1800) * np.exp(-tt * 40) * 0.5).astype(np.float32)
def creak(): n = int(0.9 * SR); tt = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * (160 + 70 * np.sin(tt * 7)) * tt)) * np.exp(-tt * 2.5) * 0.15 * (0.5 + 0.5 * np.sin(tt * 70))).astype(np.float32)
def click(): n = int(0.12 * SR); tt = np.arange(n) / SR; return (hpf(rng.standard_normal(n).astype(np.float32), 2500) * np.exp(-tt * 70) + np.sin(2 * np.pi * 1800 * tt) * np.exp(-tt * 60) * 0.5).astype(np.float32)
def slide(d=0.6): n = int(d * SR); tt = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 900) * np.sin(np.linspace(0, np.pi, n)) * 0.6 + np.sin(2 * np.pi * (220 + 160 * tt / d) * tt) * 0.08).astype(np.float32)
def sparkle(): x = np.zeros(int(0.9 * SR), np.float32); [place_l(x, ding(f) * 0.4, i * 0.06) for i, f in enumerate((2093, 2637, 3136, 4186))]; return x
def place_l(buf, sig, t0): i = int(t0 * SR); j = min(len(buf), i + len(sig)); buf[i:j] += sig[: j - i]
def pop(): n = int(0.4 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (600 + 900 * np.exp(-t * 30)) * t) * np.exp(-t * 14)).astype(np.float32)
def bell(): n = int(1.6 * SR); t = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((2200, 3), (2950, 4), (3700, 5))).astype(np.float32) * 0.3
def scream_stab(): n = int(0.5 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (900 + 300 * np.sin(t * 40)) * t) * np.exp(-t * 5) * 0.4).astype(np.float32)

def water(d, cut=900, lfo=0.6, depth=0.5): n = int(d * SR); tt = np.arange(n) / SR; return (lpf(noise(d), cut) * (1 - depth + depth * np.sin(2 * np.pi * lfo * tt) ** 2) * np.minimum(1, tt / 0.3) * np.minimum(1, (d - tt) / 0.3)).astype(np.float32)
def roar(d, cut=500): return water(d, cut, 0.25, 0.25) * 2.0
def splash(): n = int(1.0 * SR); tt = np.arange(n) / SR; return (hpf(noise(1.0), 400) * np.exp(-tt * 5) + lpf(noise(1.0), 300) * np.exp(-tt * 3) * 1.5).astype(np.float32)
def crack(): n = int(0.6 * SR); tt = np.arange(n) / SR; return (hpf(noise(0.6), 200) * np.exp(-tt * 12) * 1.5 + np.sin(2 * np.pi * 60 * tt) * np.exp(-tt * 6)).astype(np.float32)
def motor(d, f=95): n = int(d * SR); tt = np.arange(n) / SR; return (lpf(np.sign(np.sin(2 * np.pi * f * tt)).astype(np.float32), 1200) * 0.25 + lpf(noise(d), 600) * 0.3).astype(np.float32) * np.minimum(1, tt / 0.1).astype(np.float32)
def screech(d=1.0): n = int(d * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * (1400 + 400 * np.sin(tt * 23)) * tt) * 0.3 * np.exp(-tt * 1.5) + hpf(noise(d), 3000) * 0.2 * np.exp(-tt * 2)).astype(np.float32)
def siren(d): n = int(d * SR); tt = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * np.cumsum(600 + 250 * np.sin(2 * np.pi * 1.2 * tt)) / SR)) * 0.12).astype(np.float32)
def rocks(d=1.2): x = np.zeros(int(d * SR), np.float32); [place_l(x, knock() * rng.uniform(0.3, 1), rng.uniform(0, d - 0.3)) for _ in range(14)]; return x
import re
shots = [float(x) for x in re.findall(r'^shot\(([\d.]+)', open('web/shots_j.js').read(), re.M)]
for s_ in shots[1:]: place(sfx, whoosh(0.3), s_ - 0.15, 0.2)
def flutter(d=1.5):
    x = np.zeros(int(d * SR), np.float32)
    for _ in range(int(d * 14)): n = int(0.04 * SR); b = hpf(rng.standard_normal(n).astype(np.float32), 2500) * np.exp(-np.arange(n) / SR * 90); place_l(x, b * rng.uniform(0.3, 1), rng.uniform(0, d - 0.05))
    return x
def register(): x = np.zeros(int(1.2 * SR), np.float32); [place_l(x, click() * 0.8, k * 0.05) for k in range(4)]; place_l(x, ding(2093) * 0.6, 0.22); place_l(x, ding(2637) * 0.5, 0.24); place_l(x, slide(0.3) * 0.5, 0.3); return x
def tick(): n = int(0.05 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 2600 * tt) * np.exp(-tt * 150)).astype(np.float32)
def scratch(): n = int(0.5 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * np.cumsum(300 + 900 * np.abs(np.sin(tt * 18))) / SR) * 0.4 * np.exp(-tt * 4) + hpf(rng.standard_normal(n).astype(np.float32), 1500) * 0.3 * np.exp(-tt * 5)).astype(np.float32)
def shh(d=1.4): n = int(d * SR); tt = np.arange(n) / SR; return (lpf(hpf(rng.standard_normal(n).astype(np.float32), 3000), 7000) * np.sin(np.linspace(0, np.pi, n)) * 0.5).astype(np.float32)
def cuffs(): x = np.zeros(int(0.8 * SR), np.float32); [(place_l(x, click() * 0.9, k * 0.07), place_l(x, clink(3500) * 0.4, k * 0.07)) for k in range(5)]; return x
def laugh(d=1.2):
    x = np.zeros(int(d * SR), np.float32)
    for k in range(int(d / 0.16)):
        n = int(0.12 * SR); tt = np.arange(n) / SR; f = rng.uniform(220, 330)
        place_l(x, (lpf(np.sign(np.sin(2 * np.pi * f * tt)).astype(np.float32), 1400) * 0.4 + lpf(noise(0.12), 2500) * 0.3) * np.sin(np.linspace(0, np.pi, n)), k * 0.16)
    return x
def trombone(): x = np.zeros(int(2.4 * SR), np.float32); [place_l(x, lpf(tone(midi(m), 0.5 if i < 3 else 1.1, 7, 0.75, 0.03, 0.5 if i < 3 else 0.9, 0.04 if i == 3 else 0), 2200), i * 0.45) for i, m in enumerate((58, 57, 56, 55))]; return x
def jet(d): n = int(d * SR); tt = np.arange(n) / SR; return (roar(d, 700) + hpf(noise(d), 2500) * 0.25 + np.sin(2 * np.pi * np.cumsum(1800 + 200 * np.sin(tt * 1.3)) / SR) * 0.06).astype(np.float32)
def gavel(): x = np.zeros(int(0.9 * SR), np.float32); place_l(x, knock() * 1.0, 0); place_l(x, crack() * 0.5, 0); return x
place(sfx, jet(3.0), 0.0, 0.7); place(sfx, flutter(2.0), 0.3, 0.4); place(sfx, register(), 2.4, 0.7); place(sfx, pop(), 3.9, 0.4)
place(sfx, click(), 5.84, 0.6); place(sfx, ding(1318), 6.0, 0.35); place(sfx, pop(), 7.9, 0.35); place(sfx, jet(3.6), 9.95, 0.6); place(sfx, flutter(1.5), 10.5, 0.3); place(sfx, ding(1568), 13.2, 0.4)
place(sfx, laugh(1.2), 15.0, 0.6); place(sfx, slide(0.6), 16.2, 0.5); place(sfx, pop(), 17.4, 0.4)
for k in range(7): place(sfx, tick(), 18.3 + k * 0.17, 0.6)
place(sfx, ding(1760), 19.9, 0.4); place(sfx, pop(), 20.3, 0.4); place(sfx, scream_stab(), 22.0, 0.3)
place(sfx, motor(1.1, 45), 23.9, 0.3); place(sfx, sparkle(), 25.0, 0.4); place(sfx, sparkle(), 26.8, 0.4); place(sfx, register(), 27.65, 0.7); place(sfx, pop(), 27.9, 0.4)
place(sfx, whoosh(0.7), 28.8, 0.6); place(sfx, scream_stab(), 29.7, 0.4); place(sfx, flutter(1.0), 29.8, 0.3); place(sfx, knock(), 30.9, 0.9); place(sfx, pop(), 31.65, 0.4)
place(sfx, timp, 32.65, 0.6); place(sfx, gavel(), 37.68, 0.9); place(sfx, gavel(), 37.93, 0.7); place(sfx, pop(), 37.62, 0.4); place(sfx, ding(988), 35.8, 0.2)
place(sfx, trombone(), 38.62, 0.6); place(sfx, click(), 40.52, 0.5); place(sfx, ding(1046), 41.0, 0.35); place(sfx, timp, 42.72, 0.5); place(sfx, jet(1.4), 44.12, 0.5); place(sfx, pop(), 44.3, 0.4)
def save(name, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(name, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
save("music.wav", music / (np.abs(music).max() + 1e-9) * 0.9); sfx = np.tanh(sfx / (np.abs(sfx).max() * 0.22)).astype(np.float32); save("sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.9); print("ok")
