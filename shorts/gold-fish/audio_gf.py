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

def W(i): return WS[min(i, len(WS) - 1)]
def noise(n): return rng.standard_normal(n).astype(np.float32)
def chords(a, b, prog, beat, per=4):
    t, k = a, 0
    while t < b - 0.05: yield t, prog[k % len(prog)], min(per * beat, b - t); t += per * beat; k += 1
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
def wr(p, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.89; y = np.int16(np.clip(x, -1, 1) * 32767)
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())

import json as _j
TRI = lambda r, q: [r, r + (3 if q == 'm' else 4), r + 7]
WS = [s for w, s in _j.load(open('work/wts.json'))]
def W(i): return WS[min(i, len(WS) - 1)]
DUR = float(sys.argv[3]); N = int(DUR * SR)
music = np.zeros(N + SR * 4, np.float32); sfx = np.zeros(N + SR * 4, np.float32)
def drone(f, d, g=1.0): n = int(d * SR); t = np.arange(n) / SR; return (strings(f, d, 0.8, 0.8, 900, 4) + 0.5 * np.sin(2 * np.pi * f / 2 * t) * adsr(n, 0.5, 0.8)) * g
def kick(): n = int(0.35 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (50 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 10)).astype(np.float32)
def snare(): n = int(0.25 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 900, 6000) * np.exp(-t * 18) * 0.7 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25) * 0.4).astype(np.float32)
def hat(): n = int(0.06 * SR); t = np.arange(n) / SR; return (hpf(noise(n), 7000) * np.exp(-t * 60) * 0.4).astype(np.float32)
def beep(d=0.16, f=1000): n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) * adsr(n, 0.005, 0.03)).astype(np.float32)
def heart(): return np.concatenate([kick() * 0.8, np.zeros(int(0.06 * SR), np.float32), kick() * 0.55])
def groan(d=1.4, f0=95):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (1 + 0.15 * np.sin(2 * np.pi * 0.7 * t) + 0.05 * rng.standard_normal() ) ; ph = 2 * np.pi * np.cumsum(f) / SR
    s = sum(np.sin(ph * k) / k for k in range(1, 18)); s = bpf(s.astype(np.float32), 250, 1400) + 0.3 * bpf(noise(n), 300, 1200)
    return (s * np.sin(np.pi * t / d) ** 0.7 * (0.75 + 0.25 * np.sin(2 * np.pi * 9 * t))).astype(np.float32)
def roar(d=0.9): return groan(d, 130) * 1.6 + lpf(noise(int(d * SR)), 900) * 0.3 * np.exp(-np.arange(int(d * SR)) / SR * 2)
def can_hit(): n = int(0.4 * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * 1850 * t) + np.sin(2 * np.pi * 2730 * t) * 0.7 + np.sin(2 * np.pi * 980 * t) * 0.6) * np.exp(-t * 14) * 0.5 + bpf(noise(n), 2000, 8000) * np.exp(-t * 40)).astype(np.float32)
def rip(d=0.5): n = int(d * SR); t = np.arange(n) / SR; return (bpf(noise(n), 1500, 7000) * (0.5 + 0.5 * (rng.random(n) > 0.6)) * np.exp(-t * 3)).astype(np.float32)
def crack(d=2.2): n = int(d * SR); t = np.arange(n) / SR; s = bpf(noise(n), 400, 6000) * (rng.random(n) > 0.85) * np.exp(-t * 1.2) * 2.0; return (s + lpf(noise(n), 120) * 2.0 * np.exp(-t * 1.0)).astype(np.float32)
# ===== WOODEN MASK score: music changes at every story turn
def static(d): n = int(d * SR); t = np.arange(n) / SR; return (bpf(noise(n), 1200, 6000) * (0.6 + 0.4 * (rng.random(n) > 0.5)) * 0.35 * np.minimum(1, np.minimum(t, d - t) / 0.1)).astype(np.float32)
def musicbox(f, d=1.2): n = int(d * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 6)) * np.exp(-t * 2.8)).astype(np.float32)
def knock(): return np.concatenate([thud() * 0.9, np.zeros(int(0.12 * SR), np.float32), thud() * 0.8, np.zeros(int(0.12 * SR), np.float32), thud()])
def squelch(d=0.8): n = int(d * SR); t = np.arange(n) / SR; return (lpf(noise(n), 600) * (0.5 + 0.5 * np.sin(2 * np.pi * (6 + 10 * t) * t)) * np.sin(np.pi * t / d) * 1.2 + bubbles(d) * 0.8).astype(np.float32)
def oar(): n = int(0.6 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 300, 3000) * np.exp(-t * 6) * 0.5).astype(np.float32)

def clink(): n = int(0.5 * SR); t = np.arange(n) / SR; return (sum(np.sin(2 * np.pi * f * t) * a for f, a in [(2300, 1), (3480, 0.6), (5120, 0.35), (1520, 0.4)]) * np.exp(-t * 11) * 0.5 + hpf(noise(n), 4000) * np.exp(-t * 60) * 0.3).astype(np.float32)
def rattle(d=1.5):
    out = np.zeros(int(d * SR) + SR, np.float32); t = 0.0
    while t < d: place_arr(out, clink() * (0.3 + 0.5 * rng.random()), t); t += 0.03 + rng.random() * 0.07
    return out[:int(d * SR)]
def place_arr(buf, sig, t0): i = int(t0 * SR); n = min(len(sig), len(buf) - i); buf[i:i + n] += sig[:n]
def growl(d=2.0, f0=55): return groan(d, f0) * 1.4 + lpf(noise(int(d * SR)), 300) * 0.8 * np.sin(np.pi * np.arange(int(d * SR)) / SR / d)
def whimper(d=1.6):
    n = int(d * SR); t = np.arange(n) / SR; f = 520 + 260 * np.sin(2 * np.pi * 2.2 * t) * np.exp(-t * 0.5) - 120 * t; ph = 2 * np.pi * np.cumsum(f) / SR
    return (bpf((np.sin(ph) + 0.4 * np.sin(2 * ph)).astype(np.float32), 300, 2500) * np.sin(np.pi * t / d) ** 0.6 * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * t)) * 0.5).astype(np.float32)
LS = [0, 4.02, 6.10, 10.76, 15.50, 19.22, 21.57, 24.27, 25.86, 27.70, 28.75, 32.60, 34.19, 35.22, 37.66, 38.65, 41.54, 45.41, 48.89, 49.80, 52.32, 55.34, 59.29, 61.77]
def saw_buzz(d=1.6): n = int(d * SR); t = np.arange(n) / SR; return (bpf(noise(n), 1200, 6000) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 5 * t))) * 0.6 + lpf(noise(n), 300) * 0.3).astype(np.float32)
def woodcrk(d=0.6): n = int(d * SR); t = np.arange(n) / SR; return (bpf(noise(n), 300, 3000) * (rng.random(n) > 0.9) * 2.0 * np.exp(-t * 3)).astype(np.float32)
def lockc(): n = int(0.25 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 2000, 8000) * np.exp(-t * 50) + np.sin(2 * np.pi * 1400 * t) * np.exp(-t * 40) * 0.4).astype(np.float32)
def gulp(): n = int(0.35 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (180 + 300 * t) * t) * np.exp(-t * 12) * 0.6).astype(np.float32)
def wingf(): n = int(0.3 * SR); t = np.arange(n) / SR; return (lpf(noise(n), 800) * np.sin(np.pi * t / 0.3) ** 2 * 0.8).astype(np.float32)
LS = [0, 3.109, 9.673, 12.675, 18.429, 23.074, 25.756, 28.011, 32.037, 33.61, 34.948, 36.926, 40.717, 43.954, 47.852, 54.758, 56.032, 58.885, 61.631]
def tap(): n = int(0.12 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 1500, 7000) * np.exp(-t * 70) + np.sin(2 * np.pi * 2100 * t) * np.exp(-t * 60) * 0.3).astype(np.float32)
def taps(t0, k=3, g=0.9):
    for i in range(k): place(sfx, tap(), t0 + i * 0.22, g)
def magic(d=1.4):
    out = np.zeros(int(d * SR), np.float32)
    for k, m in enumerate([84, 88, 91, 96, 100]): place_arr(out, celesta(midi(m), 0.9) * 0.4, k * 0.07)
    return out + hiss(d) * 0.15
def peel(d=0.7): return squelch(d) * 0.7 + rip(d) * 0.5
# ===== PUPPY THAT GREW score: music changes at every story turn
LS = [0, 4.069, 9.588, 11.566, 15.507, 20.45, 24.455, 28.374, 30.395, 33.866, 37.807, 41.022, 43.427, 48.285, 54.124, 56.465, 60.405]
def howl(d=2.6, f0=420, g=1.0):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 * (0.8 + 0.35 * np.sin(np.pi * np.minimum(t / (d * 0.55), 1)) - 0.25 * np.maximum(0, t - d * 0.6) / d) * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t)); ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
    return (bpf(s.astype(np.float32), 200, 3000) * np.sin(np.pi * t / d) ** 0.8 * 0.5 * g).astype(np.float32)
def chainr(d=0.6):
    out = np.zeros(int(d * SR) + SR, np.float32); t = 0.0
    while t < d: place_arr(out, clink() * (0.2 + 0.4 * rng.random()), t); t += 0.05 + rng.random() * 0.06
    return out[:int(d * SR)]
def tinkle(): n = int(1.4 * SR); t = np.arange(n) / SR; return (sum(np.sin(2 * np.pi * 2900 * m * t) * a for m, a in [(1, 1), (1.5, 0.5), (2.4, 0.3)]) * np.exp(-t * 4) * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * t)) * 0.4).astype(np.float32)
def murmur(d=3.0):
    out = np.zeros(int(d * SR), np.float32)
    for k in range(7): out += groan(d, 110 + 40 * rng.random()) * 0.18
    return out
def stomp(): return boom(1.2) * 0.8
# ===== GOLD FISH score: music changes at every story turn
LS = [0, 4.901, 9.737, 13.614, 17.875, 20.855, 26.161, 30.806, 36.197, 38.133, 42.671, 43.71, 46.179, 51.143, 53.591, 55.569]
def splash(s=1.0): n = int(1.0 * SR); t = np.arange(n) / SR; b = bpf(noise(n), 400, 6000) * np.exp(-t * 7) * 0.9 + lpf(noise(n), 500) * np.exp(-t * 4) * 0.6; bub = sum(np.sin(2 * np.pi * (500 + 300 * k + 900 * t) * t) * np.exp(-((t - 0.15 - k * 0.07) ** 2) / 0.0008) * 0.15 for k in range(5)); return ((b + bub) * s).astype(np.float32)
def waves(d): n = int(d * SR); t = np.arange(n) / SR; return (lpf(noise(n), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.18 * t) ** 2) * 0.35).astype(np.float32)
def gull(): n = int(0.5 * SR); t = np.arange(n) / SR; f = 1800 - 900 * t / 0.5; ph = 2 * np.pi * np.cumsum(f) / SR; return (bpf((np.sin(ph) + 0.5 * np.sign(np.sin(ph * 0.5))).astype(np.float32), 800, 4000) * np.sin(np.pi * t / 0.5) * 0.25).astype(np.float32)
def motor(d): n = int(d * SR); t = np.arange(n) / SR; f = 70 + 40 * np.minimum(1, t / 0.6); ph = 2 * np.pi * np.cumsum(f) / SR; return (lpf(((ph / np.pi) % 2 - 1).astype(np.float32), 1200) * np.sin(np.pi * t / d) ** 0.5 * 0.5 + bpf(noise(n), 800, 3000) * 0.15 * np.sin(np.pi * t / d)).astype(np.float32)
def ding(): n = int(1.2 * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * 2093 * t) + 0.5 * np.sin(2 * np.pi * 3136 * t)) * np.exp(-t * 3) * 0.5).astype(np.float32)
def chach(): n = int(0.25 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 2000, 7000) * np.exp(-t * 25) * 0.7).astype(np.float32)
def glint(): out = np.zeros(int(1.2 * SR), np.float32); [place_arr(out, celesta(midi(m), 0.8) * 0.35, k * 0.05) for k, m in enumerate([96, 100, 103, 108])]; return out
def bubs(d):
    out = np.zeros(int(d * SR) + SR, np.float32); t = 0.0
    while t < d: n = int(0.06 * SR); tt = np.arange(n) / SR; f = 400 + rng.random() * 900; place_arr(out, (np.sin(2 * np.pi * f * (1 + 6 * tt) * tt) * np.exp(-tt * 40) * 0.3).astype(np.float32), t); t += 0.03 + rng.random() * 0.12
    return out[:int(d * SR)]
def trombone_down(): n = int(1.6 * SR); t = np.arange(n) / SR; f = 233 * 2 ** (-np.floor(t / 0.4) / 12 * 1.0) * (1 - 0.06 * (t > 1.2) * (t - 1.2) / 0.4); ph = 2 * np.pi * np.cumsum(f) / SR; return (lpf((np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph)).astype(np.float32), 1500) * (0.6 + 0.4 * np.sin(2 * np.pi * 5 * t)) * np.minimum(1, (1.6 - t) * 4) * 0.35).astype(np.float32)
# ambience: harbor waves + gulls (harbor scenes) / open sea
for a, b in [(0, 26.2), (30.8, 36.2), (51.1, 58.0)]: place(sfx, waves(b - a), a, 0.5)
for a, b in [(26.2, 30.8), (36.2, 43.0)]: place(sfx, waves(b - a), a, 0.55)
for tt in [0.6, 3.0, 6.5, 12.0, 19.0, 23.5, 27.0, 33.0, 52.5, 56.5]: place(sfx, gull(), tt, 0.45)
# HOOK 0-4.9: bright shanty pizzicato (D major, 6/8 feel) + splashes
B = 60 / 140
for i in range(int(LS[1] / B)): place(music, pizz(midi([50, 54, 57, 54, 57, 62][i % 6]), 0.35) * 0.3, i * B)
place(music, timp(38, 0.8) * 0.6, 0.0); place(music, brass(midi(62), 0.5, 0.005, 0.3) * 0.18, 0.0)
for k, m in enumerate([74, 78, 81, 86]): place(music, celesta(midi(m), 0.8) * 0.13, 0.35 + k * 0.12)
for tt, g in [(1.3, 0.9), (W(7) + 0.85, 0.8), (W(12) + 0.8, 0.8), (W(12) + 0.2, 0.0)]: place(sfx, splash(), tt, g)
place(sfx, whoosh(0.4), 0.3, 0.4); place(sfx, whoosh(0.4), W(7) + 0.1, 0.4); place(sfx, whoosh(0.4), W(12) + 0.05, 0.4)
# 4.9-9.7 market: money ding + mocking laugh
B = 60 / 120
for i in range(int((LS[2] - LS[1]) / B)): place(music, pizz(midi([43, 47, 50, 47][i % 4]), 0.4) * 0.25, LS[1] + i * B); place(music, kick() * 0.15, LS[1] + i * B)
place(sfx, chach(), W(20) - 0.15, 0.6); place(sfx, ding(), W(20), 0.7); place(music, glint() * 0.6, W(21))
place(sfx, murmur(LS[2] - W(22) - 0.1), W(22), 0.5)
for k in range(3): place(music, brass(midi([45, 44, 43][k]), 0.3, 0.005, 0.2) * 0.22, W(28) + k * 0.22)
# 9.7-13.6 Rex: swagger brass stabs (G minor)
B = 60 / 104
for i in range(int((LS[3] - LS[2]) / B)): place(music, kick() * 0.25, LS[2] + i * B); place(music, pizz(midi([31, 31, 34, 36][i % 4]), 0.45) * 0.3, LS[2] + i * B)
for tt, m in [(LS[2], 43), (W(33), 46), (W(35), 41)]: place(music, brass(midi(m), 0.7, 0.005, 0.4) * 0.28, tt); place(music, brass(midi(m + 7), 0.7, 0.005, 0.4) * 0.2, tt)
place(sfx, splash(0.6), W(35) + 0.75, 0.6)
# 13.6-17.9 rich Rex: flashy glitter, motor, watch glint, laugh
B = 60 / 128
for i in range(int((LS[4] - LS[3]) / B)): place(music, kick() * 0.2, LS[3] + i * B); place(music, pizz(midi([43, 47, 50, 55][i % 4]), 0.35) * 0.25, LS[3] + i * B)
place(music, cymbal(1.0, True) * 0.2, LS[3] - 0.9); place(sfx, rattle(0.8), LS[3] + 0.3, 0.35)
place(sfx, motor(1.2), W(46) - 0.1, 0.8); place(sfx, splash(0.8), W(46) + 0.2, 0.4); place(music, glint(), W(48), 0.9); place(music, brass(midi(55), 0.9, 0.005, 0.6) * 0.25, W(50))
# 17.9-20.9 poor Sam: sad piano (A minor)
for t0, (r, q), d in chords(LS[4], LS[5], [(57, 'm'), (53, 'M')], 60 / 70, 1.5):
    for k, m in enumerate(TRI(r, q)): place(music, piano(midi(m), d + 0.4) * 0.15, t0 + k * 0.18)
    place(music, strings(midi(r - 12), d, 0.4, 0.5, 1400, 4) * 0.07, t0)
# 20.9-26.2 curious: harp + celesta mystery (E minor)
place(music, harp(midi(52), 1.4) * 0.2, LS[5]); B = 60 / 96
for i in range(int((LS[6] - LS[5]) / B)): place(music, celesta(midi([76, 79, 83, 79, 78, 76, 74, 71][i % 8]), 0.7) * 0.11, LS[5] + i * B)
place(music, strings(midi(40), LS[6] - LS[5], 0.8, 0.6, 1400, 4) * 0.07, LS[5]); place(sfx, splash(0.6), LS[5] + 1.0, 0.6)
# 26.2-30.8 suspense: drone + tremolo, sting on "black water"
place(music, drone(midi(38), LS[7] - LS[6], 0.12), LS[6]); place(music, trem(midi(50), LS[7] - LS[6]) * 0.05, LS[6])
place(music, brass(midi(26), 1.6, 0.005, 0.9) * 0.35, W(84)); place(music, timp(33, 1.2) * 0.9, W(84))
for k in range(4): place(sfx, heart(), W(84) + 0.3 + k * 0.6, 0.4)
# 30.8-36.2 hope: tender harp arpeggios (G major)
for t0, (r, q), d in chords(LS[7], LS[8], [(55, 'M'), (52, 'm'), (48, 'M'), (50, 'M')], 60 / 84, 1.4):
    for k, m in enumerate(TRI(r + 12, q) + [r + 24]): place(music, harp(midi(m), 1.2) * 0.12, t0 + k * 0.12)
    place(music, strings(midi(r), d, 0.4, 0.5, 1800, 4) * 0.06, t0)
place(sfx, splash(0.6), W(101) + 0.55, 0.6)
# 36.2-38.1 rowing: adventure drums + oar strokes
B = 60 / 112
for i in range(int((LS[9] - LS[8]) / B) + 1): place(music, kick() * 0.3, LS[8] + i * B); place(music, timp(38 + (i % 2) * 5, 0.4) * 0.35, LS[8] + i * B + B / 2)
for k in range(4): place(sfx, oar(), LS[8] + 0.2 + k * 0.7, 0.7)
# 38.1-42.7 sunset: epic string swell, boom on "dark shape"
for t0, (r, q), d in chords(LS[9], LS[10], [(50, 'M'), (46, 'M'), (48, 'M')], 60 / 76, 1.6):
    for m in TRI(r, q): place(music, strings(midi(m), d, 0.3, 0.5, 2200, 5) * 0.07, t0)
place(music, choir(midi(50), 3.0, 0.5, 1.0) * 0.08, LS[9]); place(sfx, boom(1.5), W(119), 0.6); place(music, drone(midi(26), 2.0, 0.15), W(119))
# 42.7-43.7 dive
place(sfx, whoosh(0.5), LS[10], 0.6); place(sfx, splash(1.4), LS[10] + 0.55, 1.0)
# 43.7-46.2 underwater: choir + drone + bubbles
place(music, choir(midi(45), LS[12] - LS[11] + 0.5, 0.4, 1.0) * 0.1, LS[11]); place(music, drone(midi(33), LS[12] - LS[11], 0.13), LS[11]); place(sfx, bubs(7.0), LS[11], 0.5)
for k, m in enumerate([69, 72, 76, 81]): place(music, celesta(midi(m), 1.2) * 0.1, LS[11] + 0.3 + k * 0.5)
# 46.2-51.1 the treasure: magical glitter + coin rattle + cymbal swell
place(music, cymbal(1.4, True) * 0.25, LS[12] - 1.2); place(music, harp(midi(57), 1.6) * 0.2, LS[12])
for k, m in enumerate([81, 85, 88, 93, 88, 85, 81, 85, 88, 93, 97]): place(music, celesta(midi(m), 1.0) * 0.12, LS[12] + k * 0.42)
place(music, strings(midi(45), LS[13] - LS[12], 0.8, 0.5, 2200, 5) * 0.08, LS[12]); place(music, choir(midi(57), 2.4, 0.3, 1.0) * 0.12, W(146) - 0.2)
place(sfx, rattle(1.6), W(146), 0.5); place(music, glint(), W(147), 0.9)
# 51.1-53.6 back at the harbor: ding (Rex sells) then triumphant brass for Sam
place(sfx, chach(), LS[13] - 0.1, 0.5); place(sfx, ding(), LS[13] + 0.05, 0.5); place(sfx, murmur(1.6), W(155) + 0.2, 0.45)
place(music, timp(38, 1.0) * 0.9, W(155)); place(music, cymbal(1.2) * 0.2, W(155))
for m in [50, 54, 57]: place(music, brass(midi(m), 1.4, 0.01, 0.6) * 0.2, W(155))
place(sfx, rattle(1.0), W(155) + 0.3, 0.4)
# 53.6-55.6 Rex stunned: comic trombone
place(music, trombone_down(), LS[14] + 0.1, 1.0)
# 55.6-end: warm shanty resolution + final splash + final chord
B = 60 / 140
for i in range(int((58.0 - LS[15]) / B)): place(music, pizz(midi([50, 54, 57, 54, 57, 62][i % 6]), 0.35) * 0.25, LS[15] + i * B)
place(sfx, whoosh(0.4), LS[15] + 1.0, 0.4); place(sfx, splash(), LS[15] + 1.6, 0.8)
for m in [62, 66, 69, 74]: place(music, strings(midi(m), 1.6, 0.05, 0.8, 2400, 5) * 0.07, 56.6)
place(music, glint() * 0.6, 56.8)
music = music[:N]; sfx = sfx[:N]
wr(sys.argv[1], music); wr(sys.argv[2], sfx); print('ok', DUR)
