"""F1 short: synthesized driving music bed + SFX stems (mix with mix.py)."""
import numpy as np, wave, re
SR = 48000; DUR = 48.7; N = int(DUR * SR); rng = np.random.default_rng(11)
def env(n, a=0.005, r=0.2): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def lpf(x, c): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def hpf(x, c): X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 - 1 / (1 + (f / c) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)
def place(buf, sig, t0, g=1.0):
    i = int(t0 * SR); j = min(N, i + len(sig))
    if 0 <= i < N and j > i: buf[i:j] += sig[: j - i] * g
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
# ---------------- music: 120 bpm minor drive (kick/snare/hats, bass, pad, arpeggio) ----------------
music = np.zeros(N, np.float32); BPM = 120; beat = 60 / BPM
prog = [50, 46, 41, 45]  # Dm Bb F A (space mystery)
def tone(f, dur, harm=5, bright=0.55, a=0.01, r=None):
    n = int(dur * SR); t = np.arange(n) / SR; s = sum((bright ** k) * np.sin(2 * np.pi * f * (k + 1) * t) for k in range(harm))
    return (s * env(n, a, r or dur * 0.5)).astype(np.float32)
kick = (lambda n: np.sin(2 * np.pi * np.cumsum(45 + 110 * np.exp(-np.arange(n) / SR * 35)) / SR) * np.exp(-np.arange(n) / SR * 8))(int(0.4 * SR)).astype(np.float32)
snare = hpf((rng.standard_normal(int(0.2 * SR)) * np.exp(-np.arange(int(0.2 * SR)) / SR * 22)).astype(np.float32), 900)
hat = hpf((rng.standard_normal(int(0.05 * SR)) * np.exp(-np.arange(int(0.05 * SR)) / SR * 90)).astype(np.float32), 6000)
bars = int(DUR / (4 * beat)) + 1
for b in range(bars):
    root = prog[b % 4]; t0 = b * 4 * beat; calm = 12.5 < t0 < 17.5 or 17.5 < t0 < 24 or 41 < t0 < 46
    pad = sum(tone(midi(root + iv), 4 * beat, 3, 0.4, 0.3, 4 * beat) for iv in (0, 3, 7, 12)) / 4
    place(music, lpf(pad, 1400), t0, 0.35)
    for k in range(8): place(music, tone(midi(root - 12), beat / 2 * 0.9, 4, 0.6, 0.005, 0.12), t0 + k * beat / 2, 0.5 if not calm else 0.25)
    if not calm:
        for k in range(4): place(music, kick, t0 + k * beat, 0.9)
        for k in (1, 3): place(music, snare, t0 + k * beat, 0.45)
        for k in range(8): place(music, hat, t0 + k * beat / 2, 0.25)
        arp = [0, 7, 12, 15, 12, 7, 3, 7]
        for k in range(8): place(music, tone(midi(root + 12 + arp[k]), beat / 2, 4, 0.5, 0.003, 0.09), t0 + k * beat / 2, 0.22)
    else:
        for k in range(4): place(music, tone(midi(root + 24 + (0, 3, 7, 10)[k]), beat, 3, 0.4, 0.01, 0.4), t0 + k * beat, 0.18)
# finale swell at the championship
for k, m in enumerate([62, 65, 69, 74]): place(music, tone(midi(m), 3.0, 6, 0.6, 0.05, 1.5), 43.8 + k * 0.08, 0.18)
music = lpf(music, 9000)
# ---------------- SFX ----------------
sfx = np.zeros(N, np.float32)
def whoosh(d=0.35): n = int(d * SR); x = rng.standard_normal(n).astype(np.float32); x = lpf(hpf(x, 600), 3500); return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def engine(d, f0=140, f1=420, gain=1.0):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * (t / d) ** 0.6 + 6 * np.sin(2 * np.pi * 7 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    s = sum(np.sin((k + 1) * ph) / (k + 1) for k in range(10)) + 0.25 * rng.standard_normal(n); a = np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.25).clip(0)
    return lpf((s * a).astype(np.float32), 4000) * gain
def crowd(d): n = int(d * SR); x = lpf(hpf(rng.standard_normal(n).astype(np.float32), 300), 2500); a = np.minimum(1, np.arange(n) / SR / 0.3) * np.minimum(1, (d - np.arange(n) / SR) / 0.6).clip(0); return x * a * (0.8 + 0.2 * np.sin(np.arange(n) / SR * 9))
def crash():
    n = int(1.4 * SR); t = np.arange(n) / SR; x = rng.standard_normal(n).astype(np.float32) * np.exp(-t * 4); m = sum(np.sin(2 * np.pi * f * t) for f in (310, 470, 830, 1290)) * np.exp(-t * 6) * 0.5
    return (lpf(x, 5000) + m.astype(np.float32) + np.sin(2 * np.pi * 60 * t) * np.exp(-t * 7)).astype(np.float32)
def beep(f=880, d=0.18): n = int(d * SR); t = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * f * t)) * 0.4 * env(n, 0.002, d * 0.8)).astype(np.float32)
def click(): n = int(0.06 * SR); return hpf((rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 120)).astype(np.float32), 2000)
def pop(): n = int(0.5 * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 1500) * np.exp(-t * 7) + np.sin(2 * np.pi * 70 * t) * np.exp(-t * 10)).astype(np.float32)
def ding(f=1318): n = int(0.8 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) * np.exp(-t * 4) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 6)).astype(np.float32)
def scribble(d): n = int(d * SR); return hpf(rng.standard_normal(n).astype(np.float32), 2500) * (0.5 + 0.5 * np.abs(np.sin(np.arange(n) / SR * 20)))
src = open('web/shots_sp.js').read(); cuts = [float(x) for x in re.findall(r"^shot\(([\d.]+),", src, re.M)]
for c in cuts[1:]: place(sfx, whoosh(), c - 0.12, 0.35)
# cues for the space-flush short
def flush(d=1.3):
    n = int(d * SR); tt = np.arange(n) / SR; x = lpf(rng.standard_normal(n).astype(np.float32), 900 + 1200 * np.exp(-tt * 2).mean()); g = np.minimum(1, tt / 0.04) * np.exp(-tt * 2.2); sw = np.sin(2 * np.pi * (6 + 10 * tt) * tt) * 0.3 + 0.7
    return (x * g * sw * 1.4).astype(np.float32)
def siren(d, f0=620, f1=880):
    n = int(d * SR); tt = np.arange(n) / SR; f = f0 + (f1 - f0) * (0.5 + 0.5 * np.sin(2 * np.pi * 2.2 * tt)); ph = 2 * np.pi * np.cumsum(f) / SR; return (np.sign(np.sin(ph)) * 0.25 * np.minimum(1, (d - tt) / 0.1).clip(0)).astype(np.float32) * np.minimum(1, tt / 0.02)
def sparkle(d):
    out = np.zeros(int(d * SR), np.float32)
    for k in range(int(d * 14)):
        i = int(rng.random() * (len(out) - 4000)); f = 2600 + rng.random() * 3000; tt = np.arange(4000) / SR; out[i:i + 4000] += (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 40) * 0.35).astype(np.float32)
    return out
def hiss(d):
    n = int(d * SR); tt = np.arange(n) / SR; return (hpf(rng.standard_normal(n).astype(np.float32), 1800) * np.minimum(1, tt / 0.05) * np.minimum(1, (d - tt) / 0.2).clip(0) * 0.8).astype(np.float32)
def static(d):
    n = int(d * SR); x = rng.standard_normal(n).astype(np.float32); m = (rng.random(n // 400 + 1) > 0.5).repeat(400)[:n]; return lpf(hpf(x, 500), 4000) * (0.4 + 0.6 * m) * 0.7
def crack():
    n = int(0.5 * SR); tt = np.arange(n) / SR; return (hpf(rng.standard_normal(n).astype(np.float32), 1200) * np.exp(-tt * 25) + np.sin(2 * np.pi * 1800 * tt) * np.exp(-tt * 30) * 0.4).astype(np.float32)
def snore(d):
    n = int(d * SR); tt = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 400) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.6 * tt)) ** 2 * 0.8).astype(np.float32)
def thump(): n = int(0.35 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * (50 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 10)).astype(np.float32)
place(sfx, click(), 0.1, 0.9); place(sfx, thump(), 0.12, 0.9); place(sfx, siren(0.6), 0.14, 0.5); place(sfx, flush(1.0), 0.2, 0.6)
place(sfx, sparkle(3.0), 0.7, 0.5); place(sfx, pop(), 2.15, 0.6)
for k in range(3): place(sfx, beep(660, 0.12), 5.75 + k * 0.45, 0.35)
place(sfx, beep(1320, 0.3), 7.1, 0.3)
place(sfx, siren(1.4, 500, 700), 8.1, 0.45); place(sfx, thump(), 8.1, 0.7)
place(sfx, snore(1.4), 13.1, 0.45)
place(sfx, click(), 16.25, 0.9); place(sfx, flush(1.4), 16.3, 0.8); place(sfx, hiss(0.8), 16.95, 0.5); place(sfx, sparkle(0.8), 17.0, 0.4)
place(sfx, sparkle(4.0), 18.6, 0.45); place(sfx, ding(1046), 19.65, 0.35); place(sfx, pop(), 23.4, 0.4)
place(sfx, static(1.5), 24.3, 0.5); place(sfx, siren(1.2, 700, 1000), 25.85, 0.45)
place(sfx, flush(0.9), 30.1, 0.4); place(sfx, hiss(5.2), 31.1, 0.55); place(sfx, thump(), 32.3, 0.8); place(sfx, pop(), 35.1, 0.5)
place(sfx, crack(), 37.6, 0.8); place(sfx, crack(), 38.0, 0.6); place(sfx, thump(), 38.4, 0.6); place(sfx, sparkle(3.0), 38.4, 0.6); place(sfx, pop(), 40.1, 0.5)
place(sfx, beep(440, 0.25), 41.5, 0.3); place(sfx, beep(440, 0.25), 41.85, 0.3); place(sfx, ding(1568), 44.6, 0.4)
place(sfx, click(), 48.3, 0.6)
(sfx, ding(), t0, 0.3)
def save(name, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(name, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
save("music.wav", music / (np.abs(music).max() + 1e-9) * 0.9); save("sfx.wav", sfx / (np.abs(sfx).max() + 1e-9) * 0.9); print("ok")
