"""Pistol Pete short: synthesized western score (intensity follows the scenes) + SFX stems (mix with mix.py)."""
import numpy as np, wave
SR = 48000; DUR = 44.3; N = int(DUR * SR); rng = np.random.default_rng(21)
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
music = np.zeros(N, np.float32)
# sections: (t0, t1, mode, root)  A minor / D minor western
SEC = [(0, 4.4, 'stadium', 57), (4.4, 10.85, 'gallop', 57), (10.85, 13.3, 'sad', 57), (13.3, 17.95, 'build', 62), (17.95, 25.0, 'march', 57), (25.0, 37.0, 'hunt', 57), (37.0, 39.5, 'hit', 57), (39.5, DUR, 'stadium', 60)]
for (a, b, mode, root) in SEC:
    bpm = {'stadium': 128, 'gallop': 138, 'sad': 70, 'build': 120, 'march': 112, 'hunt': 144, 'hit': 144}[mode]; bt = 60 / bpm; t = a; k = 0
    prog = [0, 0, -4, -5] if mode != 'stadium' else [0, 5, 7, 5]
    while t < b - 0.02:
        bar = k // 4; r = root + prog[bar % 4]; inb = k % 4
        if mode in ('gallop', 'hunt', 'build'):  # galloping 'ta-ka-ta' rhythm
            place(music, kick, t, 0.7 if inb in (0, 2) else 0.45); place(music, clop, t + bt * 0.5, 0.5); place(music, clop, t + bt * 0.75, 0.4)
            place(music, tone(midi(r - 24), bt * 0.9, 5, 0.6, 0.004, 0.15), t, 0.55)
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv - 12), bt * 4, 4, 0.5, 0.15, bt * 4, 0.02) for iv in (0, 3, 7)) / 3, 1600), t, 0.35)
            if mode != 'build' or t > 15.5: place(music, pluck(midi(r - 12 + [0, 7, 3, 7][inb]), bt), t + bt * 0.5, 0.35)
            if mode == 'hunt' and inb == 0: place(music, timp, t, 0.5)
            if mode == 'hunt' and inb == 2: place(music, lpf(tone(midi(r - 5), bt * 1.6, 6, 0.7, 0.02, bt), 2400), t, 0.25)  # brass stab
        elif mode == 'sad':
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv - 12), bt * 4, 4, 0.45, 0.4, bt * 4, 0.03) for iv in (0, 3, 7)) / 3, 1200), t, 0.4)
            place(music, tone(midi(r + [12, 10, 7, 3][inb]), bt * 0.95, 3, 0.4, 0.08, bt, 0.05), t, 0.18)  # lonely whistle
        elif mode == 'march':
            place(music, kick, t, 0.6); place(music, snare, t + bt * 0.5, 0.25 if inb % 2 else 0.12); place(music, hat, t + bt * 0.5, 0.2)
            place(music, tone(midi(r - 24), bt * 0.8, 5, 0.6, 0.004, 0.2), t, 0.5); place(music, pluck(midi(r - 12 + [0, 4, 7, 4][inb]), bt), t, 0.3)
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv), bt * 4, 4, 0.5, 0.1, bt * 4) for iv in (0, 4, 7)) / 3, 1800), t, 0.3)
        elif mode == 'hit':
            if k % 2 == 0: place(music, timp, t, 0.8)
            place(music, tone(midi(r - 24), bt, 6, 0.7, 0.003, 0.3), t, 0.6); place(music, snare, t, 0.4)
        else:  # stadium: drumline + brass fanfare
            place(music, kick, t, 0.8); place(music, snare, t + bt * 0.5, 0.35); place(music, snare, t + bt * 0.75, 0.2); place(music, hat, t + bt * 0.25, 0.2)
            place(music, tone(midi(r - 24), bt * 0.8, 5, 0.6, 0.004, 0.2), t, 0.45)
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv), bt * 2, 7, 0.7, 0.02, bt * 1.5) for iv in (0, 4, 7, 12)) / 4, 3200), t, 0.4)
        t += bt; k += 1
# ---------------- SFX ----------------
sfx = np.zeros(N, np.float32)
def gun():
    n = int(0.9 * SR); tt = np.arange(n) / SR; x = rng.standard_normal(n).astype(np.float32)
    return (lpf(x, 3500) * np.exp(-tt * 18) * 1.2 + lpf(x, 500) * np.exp(-tt * 4) * 0.8 + np.sin(2 * np.pi * (60 + 80 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9)).astype(np.float32)
def rico(): n = int(0.6 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * (2400 - 1500 * tt) * tt) * np.exp(-tt * 5) * 0.3).astype(np.float32)
def glass(): n = int(0.7 * SR); tt = np.arange(n) / SR; x = hpf(rng.standard_normal(n).astype(np.float32), 3000) * np.exp(-tt * 9); return (x + sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * 12) * 0.2 for f in (3100, 4300, 5700))).astype(np.float32)
def whoosh(d=0.35): n = int(d * SR); x = rng.standard_normal(n).astype(np.float32); x = lpf(hpf(x, 600), 3500); return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def crowd(d): n = int(d * SR); x = lpf(hpf(rng.standard_normal(n).astype(np.float32), 300), 2500); a = np.minimum(1, np.arange(n) / SR / 0.3) * np.minimum(1, (d - np.arange(n) / SR) / 0.6).clip(0); return x * a * (0.8 + 0.2 * np.sin(np.arange(n) / SR * 9))
def pop(): n = int(0.5 * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 1500) * np.exp(-t * 7) + np.sin(2 * np.pi * 70 * t) * np.exp(-t * 10)).astype(np.float32)
def ding(f=1318): n = int(0.8 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) * np.exp(-t * 4) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 6)).astype(np.float32)
def thump(): n = int(0.35 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * (50 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 10)).astype(np.float32)
def wind(d): n = int(d * SR); x = lpf(rng.standard_normal(n).astype(np.float32), 500); return x * (0.6 + 0.4 * np.sin(np.arange(n) / SR * 0.9))
def creak(): n = int(0.7 * SR); tt = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * (180 + 60 * np.sin(tt * 9)) * tt)) * np.exp(-tt * 3) * 0.15 * (0.5 + 0.5 * np.sin(tt * 70))).astype(np.float32)
def gallop(d, rate=2.6, g=1.0):
    out = np.zeros(int(d * SR), np.float32); t = 0
    while t < d: [place_local(out, clop, t + o, 0.7 * g) for o in (0, 0.07, 0.16)]; t += 1 / rate
    return out
def place_local(buf, sig, t0, g): i = int(t0 * SR); j = min(len(buf), i + len(sig)); (buf.__setitem__(slice(i, j), buf[i:j] + sig[: j - i] * g) if j > i else None)
def handclap(): return hpf((rng.standard_normal(int(0.1 * SR)) * np.exp(-np.arange(int(0.1 * SR)) / SR * 40)).astype(np.float32), 1200)
# crowd + mascot
place(sfx, crowd(4.4), 0, 0.5); place(sfx, crowd(4.8), 39.5, 0.55); place(sfx, whoosh(0.4), 1.1, 0.4); place(sfx, ding(), 2.6, 0.25); place(sfx, whoosh(0.5), 3.9, 0.5)
for k in range(10): place(sfx, handclap(), 0.2 + k * 0.42, 0.2); place(sfx, handclap(), 40 + k * 0.42, 0.2)
# farm attack
place(sfx, wind(6.5), 4.4, 0.18); place(sfx, pop(), 4.6, 0.4); place(sfx, gallop(1.3, 3.2, 1.2), 5.95); place(sfx, gun(), 7.72, 1.0); place(sfx, gun(), 8.15, 0.9); place(sfx, thump(), 8.45, 0.6); place(sfx, pop(), 8.55, 0.3); place(sfx, whoosh(0.3), 9.05, 0.35)
# neighbour, heavy gun, practice
place(sfx, thump(), 11.8, 0.25); place(sfx, whoosh(0.3), 13.25, 0.3)
for tt in (15.97, 16.77, 17.42, 17.69):
    place(sfx, gun(), tt, 0.7); place(sfx, glass(), tt + 0.12, 0.5)
# fort
place(sfx, pop(), 18.2, 0.35); place(sfx, whoosh(0.3), 18.9, 0.3)
for k in range(4): place(sfx, gun(), 22.0 + k * 0.22, 0.75); place(sfx, rico(), 22.1 + k * 0.22, 0.4)
place(sfx, ding(1568), 23.95, 0.4); place(sfx, handclap(), 23.6, 0.3)
# hunt
place(sfx, wind(9), 25.0, 0.15); place(sfx, gallop(1.2, 1.4, 0.8), 26.1); place(sfx, creak(), 27.3, 0.5); place(sfx, gun(), 27.73, 1.0); place(sfx, thump(), 27.95, 0.6); place(sfx, gun(), 28.2, 0.9); place(sfx, thump(), 28.5, 0.5)
place(sfx, gun(), 29.2, 0.8); place(sfx, thump(), 29.45, 0.5); place(sfx, pop(), 29.8, 0.3)
place(sfx, whoosh(0.25), 31.5, 0.4); place(sfx, gun(), 32.18, 1.0); place(sfx, gun(), 32.26, 0.8); place(sfx, thump(), 32.5, 0.5); place(sfx, thump(), 32.65, 0.5)
place(sfx, creak(), 32.95, 0.6)
for k in range(5): place(sfx, gun(), 37.02 + k * 0.18, 0.9)
place(sfx, thump(), 37.7, 0.6); place(sfx, thump(), 37.85, 0.5); place(sfx, thump(), 38.05, 0.5); place(sfx, whoosh(0.5), 39.3, 0.5)
def save(name, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(name, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
save("music.wav", music / (np.abs(music).max() + 1e-9) * 0.9); save("sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.9); print("ok")
