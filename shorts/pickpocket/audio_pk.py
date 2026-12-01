"""Gentleman Thief: sneaky pizzicato music bed + SFX stems (mix with mix.py)."""
import numpy as np, wave
SR = 48000; DUR = 66.0; N = int(DUR * SR); rng = np.random.default_rng(7)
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
def pluck(f, d=0.35): return tone(f, d, 6, 0.5, 0.002, 0.09)
# ---------------- music: sneaky 100 bpm minor pizzicato (tiptoe bass + plucks + soft brush), stops at the twist ----------------
music = np.zeros(N, np.float32); beat = 60 / 100; TWIST = 34.65; RESOLVE = 48.95
prog = [57, 57, 53, 52]  # Am Am F E (sneaky)
brush = hpf((rng.standard_normal(int(0.12 * SR)) * np.exp(-np.arange(int(0.12 * SR)) / SR * 30)).astype(np.float32), 3000)
kick = (lambda n: np.sin(2 * np.pi * np.cumsum(50 + 80 * np.exp(-np.arange(n) / SR * 30)) / SR) * np.exp(-np.arange(n) / SR * 10))(int(0.3 * SR)).astype(np.float32)
t0 = 0.0; b = 0
while t0 < DUR:
    root = prog[b % 4]
    in_twist = TWIST - 0.1 <= t0 < RESOLVE - 0.3
    if not in_twist:
        for k in range(8):  # tiptoe bass: root, fifth, octave walk
            iv = [0, 7, 12, 7, 0, 7, 10, 7][k]; place(music, pluck(midi(root - 24 + iv), 0.3), t0 + k * beat / 2, 0.55)
        mel = [12, None, 15, 14, None, 12, 10, None] if b % 2 == 0 else [7, None, 8, 7, None, 3, 5, None]
        for k, m in enumerate(mel):
            if m is not None: place(music, pluck(midi(root + m), 0.25), t0 + k * beat / 2, 0.28)
        for k in (0, 2): place(music, kick, t0 + k * beat, 0.5)
        for k in range(8): place(music, brush, t0 + k * beat / 2 + 0.01, 0.12 if k % 2 else 0.2)
    t0 += 4 * beat; b += 1
# twist: low drone + ticking clock from the Sunday night to "You see"
n = int((RESOLVE - TWIST) * SR); tt = np.arange(n) / SR
drone = (np.sin(2 * np.pi * 55 * tt) + 0.5 * np.sin(2 * np.pi * 82.4 * tt) + 0.3 * np.sin(2 * np.pi * 110.3 * tt)) * np.minimum(1, tt / 1.5) * np.minimum(1, (tt[-1] - tt) / 0.8)
place(music, lpf(drone.astype(np.float32), 600), TWIST, 0.5)
tick = hpf((rng.standard_normal(int(0.03 * SR)) * np.exp(-np.arange(int(0.03 * SR)) / SR * 200)).astype(np.float32), 2500)
for k in range(int((RESOLVE - TWIST) / 0.5)): place(music, tick, TWIST + k * 0.5, 0.35)
fade = np.ones(N, np.float32); fi = int((DUR - 1.2) * SR); fade[fi:] = np.linspace(1, 0, N - fi); music *= fade
# ---------------- SFX ----------------
sfx = np.zeros(N, np.float32)
def whoosh(d=0.35): n = int(d * SR); x = rng.standard_normal(n).astype(np.float32); x = lpf(hpf(x, 600), 3500); return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def rustle(d=0.5): n = int(d * SR); x = hpf(rng.standard_normal(n).astype(np.float32), 1800); return x * (0.4 + 0.6 * np.abs(np.sin(np.arange(n) / SR * 23))) * np.sin(np.linspace(0, np.pi, n))
def thunk(): n = int(0.4 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 95 * t) * np.exp(-t * 14) + 0.5 * lpf(rng.standard_normal(n).astype(np.float32), 900) * np.exp(-t * 25)).astype(np.float32)
def clink(f=2600): n = int(0.5 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) * np.exp(-t * 9) + 0.6 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 14) + 0.3 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 20)).astype(np.float32)
def sparkle(): n = int(0.7 * SR); t = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * t) * np.exp(-((t - d) .clip(0)) * 10) * (t >= d) for f, d in [(2093, 0), (2637, 0.06), (3136, 0.12), (4186, 0.18)]).astype(np.float32) * 0.5
def scribble(d): n = int(d * SR); return hpf(rng.standard_normal(n).astype(np.float32), 2500) * (0.5 + 0.5 * np.abs(np.sin(np.arange(n) / SR * 20)))
def laughs(d):
    n = int(d * SR); t = np.arange(n) / SR; ha = (np.sin(2 * np.pi * 5.5 * t) > 0.2).astype(np.float32); v = sum(np.sin(2 * np.pi * f * t) for f in (180, 360, 540, 720)) * ha
    return (lpf(v.astype(np.float32), 1800) * np.minimum(1, t / 0.1) * np.minimum(1, (d - t) / 0.4).clip(0) * 0.35).astype(np.float32)
def splash(): n = int(0.3 * SR); return lpf(rng.standard_normal(n).astype(np.float32), 2500) * np.exp(-np.arange(n) / SR * 12)
def slam(): n = int(0.5 * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 700) * np.exp(-t * 12) * 1.4 + np.sin(2 * np.pi * 60 * t) * np.exp(-t * 9)).astype(np.float32)
def chalk(d=0.4): n = int(d * SR); return hpf(rng.standard_normal(n).astype(np.float32), 3500) * (np.sin(np.arange(n) / SR * 60) > 0).astype(np.float32) * 0.6
def bell(f=220): n = int(3.5 * SR); t = np.arange(n) / SR; return (sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) for a, m, k in [(1, 1, 0.9), (0.6, 2.0, 1.2), (0.4, 2.4, 1.6), (0.3, 3.0, 2.0), (0.2, 4.2, 3)])).astype(np.float32)
def click(): n = int(0.08 * SR); t = np.arange(n) / SR; return (hpf(rng.standard_normal(n).astype(np.float32), 2000) * np.exp(-t * 90) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 60) * 0.5).astype(np.float32)
def creak(d=0.9): n = int(d * SR); t = np.arange(n) / SR; f = 180 + 60 * np.sin(t * 7); return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.25 * np.sin(np.linspace(0, np.pi, n))).astype(np.float32) * (0.6 + 0.4 * rng.random(n)).astype(np.float32)
def gasp(): n = int(0.5 * SR); return lpf(hpf(rng.standard_normal(n).astype(np.float32), 800), 4000) * np.sin(np.linspace(0, np.pi, n)) ** 0.5 * np.linspace(1, 0.3, n)
def squish(): n = int(0.45 * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 900) * np.exp(-t * 8) + np.sin(2 * np.pi * (300 - 200 * t) * t) * np.exp(-t * 10) * 0.5).astype(np.float32)
def jingle(d=1.0):
    out = np.zeros(int(d * SR), np.float32)
    for k in range(14): s = clink(2200 + rng.random() * 2200); i = int(rng.random() * (len(out) - len(s) // 2)); j = min(len(out), i + len(s)); out[i:j] += s[: j - i] * (0.3 + 0.4 * rng.random())
    return out
def sting(): n = int(1.6 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 41 * t) * np.exp(-t * 1.5) * 1.2 + lpf(rng.standard_normal(n).astype(np.float32), 300) * np.exp(-t * 4)).astype(np.float32)
street = lambda d: lpf(hpf(rng.standard_normal(int(d * SR)).astype(np.float32), 200), 1500) * 0.12
cues = [
    (0.0, street(1.8), 0.6), (1.1, whoosh(0.3), 0.5), (1.85, rustle(0.6), 0.9), (2.3, clink(2400), 0.25),
    (2.55, street(1.0), 0.4), (3.0, whoosh(0.3), 0.35), (4.05, thunk(), 0.9),
    (4.85, clink(2600), 0.6), (5.1, clink(3100), 0.45), (5.0, sparkle(), 0.35), (6.05, sparkle(), 0.35), (7.1, sparkle(), 0.35), (7.0, rustle(0.4), 0.4),
    (8.35, scribble(0.8), 0.35), (9.2, rustle(0.7), 0.6),
    (12.5, rustle(0.5), 0.7), (13.9, whoosh(0.4), 0.5), (14.0, rustle(0.6), 0.6),
    (16.1, laughs(1.6), 0.8), (17.8, splash(), 0.7), (17.7, laughs(2.0), 0.9), (21.4, laughs(1.4), 0.8), (22.9, slam(), 0.8), (22.85, laughs(2.2), 1.0),
    (25.1, street(4.0), 0.5), (28.0, sparkle(), 0.3), (29.3, rustle(0.5), 0.6), (29.6, sparkle(), 0.35),
    (30.65, chalk(0.5), 0.6), (32.4, chalk(0.5), 0.6), (33.55, chalk(0.5), 0.6),
    (34.7, bell(196), 0.9), (36.6, whoosh(0.8), 0.4), (38.6, bell(147), 0.6),
    (42.7, click(), 1.0), (43.2, creak(1.0), 0.6), (43.4, sparkle(), 0.3),
    (44.3, creak(0.8), 0.4), (47.0, sting(), 0.9), (48.35, gasp(), 0.8),
    (49.5, jingle(0.8), 0.35), (51.5, sparkle(), 0.35), (53.2, clink(3000), 0.5), (53.2, sparkle(), 0.35),
    (55.8, squish(), 0.9), (57.0, sparkle(), 0.4), (58.1, whoosh(0.3), 0.3), (58.4, thunk(), 0.8),
    (60.0, rustle(0.5), 0.5), (61.0, clink(2600), 0.4), (62.1, jingle(1.2), 0.6), (63.4, jingle(1.0), 0.6), (64.55, sting(), 0.7),
]
for t, s, g in cues: place(sfx, s, t, g)
def save(name, x):
    x = x / max(1e-6, np.abs(x).max()) * 0.9; w = wave.open(name, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
save('music.wav', music); save('sfx.wav', sfx); print('ok')
