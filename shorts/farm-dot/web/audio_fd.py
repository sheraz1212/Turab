"""Shared Space: bouncy city music bed + SFX stems (mix with mix.py)."""
import numpy as np, wave
SR = 48000; DUR = 59.2; N = int(DUR * SR); rng = np.random.default_rng(5)
def env(n, a=0.005, r=0.2): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def lpf(x, c): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def hpf(x, c): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def place(buf, sig, t0, g=1.0):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if 0 <= i < N and j > i: buf[i:j] += sig[: j - i] * g
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
def tone(f, dur, harm=5, bright=0.55, a=0.01, r=None):
    n = int(dur * SR); t = np.arange(n) / SR; s = sum((bright ** k) * np.sin(2 * np.pi * f * (k + 1) * t) for k in range(harm))
    return (s * env(n, a, r or dur * 0.5)).astype(np.float32)
# ---------------- music: 112 bpm, tense part (busy junction) -> warm major part (golden square, from 21.2 s) ----------------
music = np.zeros(N, np.float32); beat = 60 / 112; GOLD = 15.4
kick = (lambda n: np.sin(2 * np.pi * np.cumsum(48 + 100 * np.exp(-np.arange(n) / SR * 32)) / SR) * np.exp(-np.arange(n) / SR * 9))(int(0.35 * SR)).astype(np.float32)
snare = hpf((rng.standard_normal(int(0.18 * SR)) * np.exp(-np.arange(int(0.18 * SR)) / SR * 24)).astype(np.float32), 1200)
hat = hpf((rng.standard_normal(int(0.04 * SR)) * np.exp(-np.arange(int(0.04 * SR)) / SR * 100)).astype(np.float32), 6500)
t0 = 0.0; b = 0
while t0 < DUR:
    gold = t0 >= GOLD - 0.05
    prog = [60, 65, 67, 60] if gold else [57, 53, 55, 52]
    root = prog[b % 4]; third = 4 if gold else 3
    pad = sum(tone(midi(root + iv), 4 * beat, 3, 0.4, 0.2, 4 * beat) for iv in (0, third, 7, 12)) / 4
    place(music, lpf(pad, 1600 if gold else 1100), t0, 0.32)
    for k in range(8): place(music, tone(midi(root - 12 + (7 if k % 4 == 3 else 0)), beat / 2 * 0.9, 4, 0.6, 0.004, 0.11), t0 + k * beat / 2, 0.45)
    for k in range(4): place(music, kick, t0 + k * beat, 0.8)
    for k in (1, 3): place(music, snare, t0 + k * beat, 0.4)
    for k in range(8): place(music, hat, t0 + k * beat / 2, 0.2 if k % 2 else 0.12)
    mel = ([12, 16, 19, 16, 14, 12, 7, 12] if gold else [12, 15, 12, 10, 7, 10, 12, 15])
    for k in range(8): place(music, tone(midi(root + mel[k]), beat / 2, 4, 0.45, 0.004, 0.1), t0 + k * beat / 2, 0.2)
    t0 += 4 * beat; b += 1
fade = np.ones(N, np.float32); fi = int((DUR - 1.5) * SR); fade[fi:] = np.linspace(1, 0, N - fi); music *= fade
# ---------------- SFX ----------------
sfx = np.zeros(N, np.float32)
def whoosh(d=0.4): n = int(d * SR); x = lpf(hpf(rng.standard_normal(n).astype(np.float32), 500), 3500); return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def engine(d, f0=90, f1=160):
    n = int(d * SR); t = np.arange(n) / SR; f = np.linspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR
    return (lpf((np.sign(np.sin(ph)) * 0.4 + np.sin(ph * 2) * 0.3).astype(np.float32), 900) * np.sin(np.linspace(0, np.pi, n)) ** 0.6).astype(np.float32)
def horn(d=0.35, f=420): n = int(d * SR); t = np.arange(n) / SR; return (lpf((np.sign(np.sin(2 * np.pi * f * t)) + np.sign(np.sin(2 * np.pi * f * 1.26 * t))).astype(np.float32) * 0.3, 2500) * np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.03)).astype(np.float32)
def crash(): n = int(1.2 * SR); t = np.arange(n) / SR; x = rng.standard_normal(n).astype(np.float32); return (lpf(x, 3000) * np.exp(-t * 5) * 1.4 + np.sin(2 * np.pi * 55 * t) * np.exp(-t * 7) + hpf(x, 4000) * np.exp(-t * 2) * 0.4).astype(np.float32)
def screech(d=0.6): n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (2400 + 300 * np.sin(t * 40)) * t) * 0.4 * np.sin(np.linspace(0, np.pi, n))).astype(np.float32)
def rip(): n = int(0.6 * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 1500) * np.exp(-t * 6) + np.sin(2 * np.pi * (300 - 250 * t) * t) * np.exp(-t * 5) * 0.6).astype(np.float32)
def boom(): n = int(1.0 * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 900) * np.exp(-t * 6) + np.sin(2 * np.pi * 70 * t) * np.exp(-t * 6) + hpf(rng.standard_normal(n).astype(np.float32), 3000) * np.exp(-t * 3) * 0.3).astype(np.float32)
def pop(): n = int(0.3 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (900 - 600 * t) * t) * np.exp(-t * 18)).astype(np.float32)
def chime(): n = int(1.2 * SR); t = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * t) * np.exp(-((t - d).clip(0)) * 5) * (t >= d) for f, d in [(1046, 0), (1318, 0.08), (1568, 0.16), (2093, 0.24)]).astype(np.float32) * 0.5
def crowd(d): n = int(d * SR); x = lpf(hpf(rng.standard_normal(n).astype(np.float32), 300), 2500); t = np.arange(n) / SR; return x * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.5).clip(0) * (0.7 + 0.3 * np.sin(t * 7))
def bell(): n = int(0.4 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 12) + np.sin(2 * np.pi * 2200 * t) * np.exp(-((t - 0.12).clip(0)) * 12) * (t > 0.12)).astype(np.float32) * 0.6
def click(): n = int(0.06 * SR); t = np.arange(n) / SR; return (hpf(rng.standard_normal(n).astype(np.float32), 2000) * np.exp(-t * 120)).astype(np.float32)
def scrape(d=0.8): n = int(d * SR); return lpf(hpf(rng.standard_normal(n).astype(np.float32), 200), 1200) * (0.5 + 0.5 * np.abs(np.sin(np.arange(n) / SR * 30))) * np.sin(np.linspace(0, np.pi, n))
city = lambda d: lpf(hpf(rng.standard_normal(int(d * SR)).astype(np.float32), 150), 1200) * 0.2
def siren(d): n = int(d * SR); t = np.arange(n) / SR; f = 700 + 250 * np.sin(2 * np.pi * 0.9 * t); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3 * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.4)).astype(np.float32)
def knock(): n = int(0.5 * SR); out = np.zeros(n, np.float32); [out.__setitem__(slice(int(k * 0.15 * SR), int(k * 0.15 * SR) + 3000), out[int(k * 0.15 * SR):int(k * 0.15 * SR) + 3000] + (lpf(rng.standard_normal(3000).astype(np.float32), 600) * np.exp(-np.arange(3000) / SR * 60))) for k in range(3)]; return out
def quack(): n = int(0.35 * SR); t = np.arange(n) / SR; return (lpf(np.sign(np.sin(2 * np.pi * (520 - 300 * t) * t)).astype(np.float32), 1800) * np.exp(-t * 6) * 0.5).astype(np.float32)
def dig(): n = int(0.4 * SR); return lpf(rng.standard_normal(n).astype(np.float32), 900) * np.exp(-np.arange(n) / SR * 9)
def gavel(): n = int(0.4 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 180 * t) * np.exp(-t * 25) + lpf(rng.standard_normal(n).astype(np.float32), 1500) * np.exp(-t * 40)).astype(np.float32)
cues = [(0.0, siren(5.5), 0.5), (0.2, knock(), 0.9), (3.4, whoosh(0.4), 0.5), (5.2, rip(), 0.6), (5.6, boom(), 0.4), (6.0, rip(), 0.5), (7.0, whoosh(0.3), 0.2), (10.2, click(), 0.6), (12.9, chime(), 0.6), (13.4, pop(), 0.4),
  (15.4, whoosh(0.5), 0.4), (16.4, engine(1.4, 90, 220), 0.8), (17.7, screech(0.4), 0.5), (18.8, crash(), 0.35), (22.3, pop(), 0.3), (23.9, crowd(1.8), 0.6), (25.6, boom(), 0.25), (26.2, boom(), 0.25),
  (27.8, click(), 0.4), (29.0, crowd(2.0), 0.4), (31.3, click(), 0.5), (31.5, click(), 0.5), (31.7, click(), 0.5), (33.4, chime(), 0.45), (35.3, dig(), 0.8), (35.8, dig(), 0.8), (36.3, dig(), 0.7), (36.6, pop(), 0.35),
  (37.6, whoosh(0.5), 0.4), (38.5, chime(), 0.5), (39.9, gavel(), 0.8), (41.8, chime(), 0.4), (42.7, pop(), 0.4), (43.8, whoosh(0.5), 0.5), (45.0, pop(), 0.25), (45.6, pop(), 0.25), (46.2, pop(), 0.25), (48.5, whoosh(0.6), 0.5), (49.8, chime(), 0.5),
  (51.0, whoosh(0.4), 0.4), (52.0, scrape(2.2), 0.5), (54.6, boom(), 0.5), (55.3, siren(2.0), 0.4), (56.9, quack(), 0.9), (57.4, quack(), 0.8), (58.0, quack(), 0.9)]
for t, s, g in cues: place(sfx, s, t, g)
def save(name, x):
    x = x / max(1e-6, np.abs(x).max()) * 0.9; w = wave.open(name, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
save('music.wav', music); save('sfx.wav', sfx); print('ok')
