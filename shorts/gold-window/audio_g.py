"""Gold Window short: sneaky pizzicato caper score + SFX stems (mix with mix.py)."""
import numpy as np, wave
SR = 48000; DUR = 58.5; N = int(DUR * SR); rng = np.random.default_rng(21)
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
# (t0, t1, mode, root): sneaky = minor pizzicato tiptoe, day = light major, alarm = hammer/tense, scary = drone+tremolo, mystery = sparse, reveal = bright major
SEC = [(0, 3.7, 'sneaky', 62), (3.7, 7.63, 'day', 65), (7.63, 20.85, 'sneaky', 62), (20.85, 23.37, 'gold', 62), (23.37, 28.7, 'alarm', 62), (28.7, 35.34, 'scary', 62), (35.34, 42.2, 'mystery', 62), (42.2, 47.3, 'sneaky', 62), (47.3, 53.27, 'reveal', 65), (53.27, DUR, 'sneaky', 62)]
for (a, b, mode, root) in SEC:
    bpm = {'sneaky': 112, 'day': 118, 'gold': 118, 'alarm': 126, 'scary': 84, 'mystery': 70, 'reveal': 120}[mode]; bt = 60 / bpm; t = a; k = 0
    prog = [0, 0, -4, -5] if mode in ('sneaky', 'scary', 'mystery', 'alarm') else [0, 5, 7, 5]
    tri = (0, 3, 7) if mode in ('sneaky', 'scary', 'mystery', 'alarm') else (0, 4, 7)
    while t < b - 0.02:
        bar = k // 4; r = root + prog[bar % 4]; inb = k % 4
        if mode == 'sneaky':  # tiptoe: bass pizz on beats, staccato melody on offbeats
            place(music, pizz(midi(r - 24), 0.4), t, 0.7 if inb in (0, 2) else 0.4)
            place(music, pizz(midi(r + [0, 3, 7, 6][inb]), 0.25), t + bt * 0.5, 0.35)
            if inb == 3: place(music, hat, t + bt * 0.75, 0.15)
            if inb == 0 and bar % 2: place(music, lpf(tone(midi(r - 1 + 12), bt * 0.4, 3, 0.4, 0.01, 0.1), 3000), t + bt * 3.5, 0.2)
        elif mode == 'day':
            place(music, pizz(midi(r - 24), 0.4), t, 0.6); place(music, celesta(midi(r + 12 + [0, 4, 7, 12][inb])), t, 0.25)
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv), bt * 4, 4, 0.4, 0.2, bt * 4) for iv in tri) / 3, 1800), t, 0.25)
        elif mode == 'gold':
            place(music, celesta(midi(r + 12 + [0, 4, 7, 11, 12, 7, 4, 7][k % 8]), 1.0), t, 0.3); place(music, celesta(midi(r + 24 + [7, 4][k % 2]), 1.0), t + bt * 0.5, 0.18)
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv - 12), bt * 4, 4, 0.5, 0.2, bt * 4) for iv in (0, 4, 7)) / 3, 1600), t, 0.35)
            place(music, pizz(midi(r - 24), 0.4), t, 0.5)
        elif mode == 'alarm':
            place(music, kick, t, 0.6); place(music, snare, t + bt * 0.5, 0.25); place(music, hat, t + bt * 0.25, 0.15)
            place(music, tone(midi(r - 24), bt * 0.8, 5, 0.6, 0.004, 0.2), t, 0.5); place(music, pizz(midi(r + [0, 3, 0, 6][inb]), 0.25), t, 0.35); place(music, pizz(midi(r + [0, 3, 0, 6][inb]), 0.25), t + bt * 0.5, 0.3)
        elif mode == 'scary':
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv - 24), bt * 4.2, 5, 0.55, 0.3, bt * 4, 0.04) for iv in (0, 6)) / 2, 900), t, 0.6)
            trem = tone(midi(r + [1, 0, 1, 3][inb]), bt, 3, 0.4, 0.01, bt) * (0.6 + 0.4 * np.sign(np.sin(np.arange(int(bt * SR)) / SR * 2 * np.pi * 12))); place(music, trem.astype(np.float32), t, 0.12)
            if inb == 0: place(music, timp, t, 0.4)
        elif mode == 'mystery':
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv - 12), bt * 4, 4, 0.45, 0.4, bt * 4, 0.03) for iv in (0, 3, 7)) / 3, 1100), t, 0.35)
            if inb in (0, 2): place(music, celesta(midi(r + 12 + [0, 1][bar % 2] + (inb == 2) * 6), 1.2), t, 0.2)
        else:  # reveal: bright brass + drums, cheeky
            place(music, kick, t, 0.7); place(music, snare, t + bt * 0.5, 0.3); place(music, hat, t + bt * 0.25, 0.18)
            place(music, tone(midi(r - 24), bt * 0.8, 5, 0.6, 0.004, 0.2), t, 0.45); place(music, pizz(midi(r + [0, 4, 7, 12][inb]), 0.3), t + bt * 0.5, 0.35)
            if inb == 0: place(music, lpf(sum(tone(midi(r + iv), bt * 2, 7, 0.7, 0.02, bt * 1.5) for iv in (0, 4, 7, 12)) / 4, 3200), t, 0.4)
        t += bt; k += 1
# ---------------- SFX ----------------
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
import re
shots = [float(x) for x in re.findall(r'^shot\(([\d.]+)', open('web/shots_g.js').read(), re.M)]
for s in shots[1:]: place(sfx, whoosh(0.3), s - 0.15, 0.22)
# coins: hook snatch, stacking, single coin, two/three, stack, bag pour, heap, final
for k in range(6): place(sfx, clink(), 0.3 + k * 0.18, 0.5)
place(sfx, slide(0.5), 3.75, 0.4); [place(sfx, clink(), 3.9 + k * 0.14, 0.45) for k in range(8)]; [place(sfx, clink(), 5.0 + k * 0.3, 0.5) for k in range(3)]
place(sfx, sparkle(), 9.0, 0.35); place(sfx, ding(1568), 10.7, 0.3)
place(sfx, clink(3300), 12.2, 0.7); place(sfx, sparkle(), 12.3, 0.25); place(sfx, clink(3600), 13.5, 0.7); place(sfx, sparkle(), 13.6, 0.25)
place(sfx, sparkle(), 14.3, 0.5); place(sfx, pop(), 14.3, 0.4)
for k in range(24): place(sfx, clink(), 15.4 + k * 0.075, 0.4)
place(sfx, slide(0.9), 17.4, 0.5)
for k in range(20): place(sfx, clink(), 21.0 + rng.uniform(0, 2.2), 0.3)
place(sfx, sparkle(), 20.9, 0.4); place(sfx, sparkle(), 22.4, 0.35)
for k in range(10): place(sfx, knock(), 23.5 + k * 0.34, 0.7 if k < 4 else 0.55)
for k in range(5): place(sfx, knock(), 24.95 + k * 0.4, 0.75)
place(sfx, pop(), 26.6, 0.4); place(sfx, scream_stab(), 28.8, 0.35)
place(sfx, creak(), 30.6, 0.9); place(sfx, creak(), 31.5, 0.7); place(sfx, scream_stab(), 31.0, 0.35)
for k in range(6): place(sfx, knock(), 32.5 + k * 0.27, 0.25)  # guards' boots
place(sfx, click(), 35.6, 0.8); place(sfx, ding(392), 36.8, 0.25); place(sfx, pop(), 41.0, 0.35)
place(sfx, bell(), 43.75, 0.6)
place(sfx, click(), 47.35, 0.9); place(sfx, sparkle(), 47.5, 0.45)
for k in range(8): place(sfx, click(), 48.3 + k * 0.1, 0.6)
for k in range(6): place(sfx, clink(), 49.9 + k * 0.12, 0.4)
place(sfx, pop(), 51.9, 0.35); place(sfx, sparkle(), 53.4, 0.35); place(sfx, slide(0.6), 55.3, 0.3); place(sfx, sparkle(), 55.6, 0.4); place(sfx, clink(), 57.2, 0.5)
def save(name, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(name, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
save("music.wav", music / (np.abs(music).max() + 1e-9) * 0.9); save("sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.9); print("ok")
