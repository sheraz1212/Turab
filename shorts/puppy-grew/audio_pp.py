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
# HOOK 0-4.07: dark sting, giant wolf, empty kennel, posters
place(music, brass(midi(26), 1.6, 0.005, 0.9) * 0.35, 0.0); place(music, timp(36, 1.4) * 1.0, 0.0); place(music, choir(midi(50), 4.0, 0.2, 1.0) * 0.1, 0.0)
place(music, drone(midi(38), 4.2, 0.13), 0.0); place(sfx, growl(1.6, 50) * 0.7, 0.3); place(sfx, chainr(0.6), W(5), 0.5); place(music, celesta(midi(86), 1.2) * 0.2, W(5))
place(sfx, whoosh(0.4), W(9) - 0.2, 0.5); place(music, piano(midi(62), 1.6) * 0.25, W(9)); place(music, piano(midi(61), 1.6) * 0.22, W(9) + 0.5)
# 4.07-11.57 rain under the bridge: rain + sad piano (D minor), whimper, cute celesta on blue eyes
place(sfx, rain(LS[3] - LS[1] + 0.5), LS[1], 0.9); place(sfx, rumble(2.0) * 0.4, LS[1])
B = 60 / 80
for t0, (r, q), d in chords(LS[1], LS[3], [(50, 'm'), (46, 'M'), (41, 'M'), (45, 'M')], B, 2):
    for k, m in enumerate(TRI(r + 12, q)): place(music, piano(midi(m), d) * 0.16, t0 + k * 0.18)
    place(music, strings(midi(r - 12), d, 0.3, 0.4, 900, 3) * 0.08, t0)
place(sfx, whimper(1.4), W(18), 0.7); place(sfx, whimper(1.0), W(23) + 0.3, 0.5)
for k, m in enumerate([81, 86, 88, 93]): place(music, celesta(midi(m), 1.0) * 0.18, W(25) + k * 0.12)
# 11.57-15.51 the bed: warm playful pizzicato, then shock hit
B = 60 / 120
for i in range(int((W(38) - LS[3]) / B)):
    place(music, pizz(midi([62, 66, 69, 66][i % 4]), 0.4) * 0.25, LS[3] + i * B)
place(music, harp(midi(74), 1.2) * 0.15, LS[3]); place(sfx, pop(), W(38), 0.5); place(music, timp(40, 0.8) * 0.6, W(38)); place(music, brass(midi(38), 0.7, 0.01, 0.4) * 0.2, W(43))
for i in range(int((LS[4] - W(38)) / B)): place(music, pizz(midi([62, 61, 59, 57][i % 4]), 0.4) * 0.22, W(38) + i * B)
# 15.51-24.46 days: growing tension (pulse rises), kennel sting, bell
for day, a, b, root in [(2, LS[4], LS[5], 50), (3, LS[5], LS[6], 51)]:
    B = 60 / (110 + day * 10)
    for i in range(int((b - a) / B)):
        place(music, kick() * 0.25, a + i * B); place(music, pizz(midi(root + [0, 3, 7, 3][i % 4]), 0.4) * 0.2, a + i * B)
    place(music, strings(midi(root), b - a, 0.6, 0.5, 1200, 4) * 0.07, a)
place(sfx, chainr(0.5), W(57), 0.5); place(music, brass(midi(37), 0.9, 0.005, 0.6) * 0.25, W(62)); place(music, timp(36, 1.0) * 0.7, W(62))
place(sfx, groan(0.6, 300) * 0.3, LS[5] + 0.4)
place(music, brass(midi(38), 0.8, 0.005, 0.6) * 0.25, W(68)); place(sfx, tinkle(), W(70), 0.6); place(music, celesta(midi(90), 1.2) * 0.15, W(70) + 0.2)
# 24.46-28.37 neighbours blame the fox: murmurs, low strings
place(sfx, murmur(2.0), LS[6], 0.5); place(music, drone(midi(43), LS[7] - LS[6], 0.12), LS[6]); place(music, piano(midi(55), 1.5) * 0.2, W(84)); place(music, piano(midi(58), 1.5) * 0.18, W(84) + 0.4)
# 28.37-33.87 hunter: grab sting + ominous low brass
place(sfx, whoosh(0.4), LS[7] - 0.1, 0.6); place(music, timp(33, 1.2) * 1.0, LS[7] + 0.4); place(music, brass(midi(31), 1.2, 0.005, 0.7) * 0.3, LS[7] + 0.4)
place(music, drone(midi(31), LS[9] - LS[8], 0.14), LS[8]); place(music, trem(midi(55), LS[9] - LS[8]) * 0.05, LS[8])
place(music, brass(midi(30), 0.8, 0.005, 0.5) * 0.3, W(103)); place(music, timp(31, 1.0) * 0.8, W(103))
# 33.87-37.81 tender lap moment: soft piano + strings (F major)
for t0, (r, q), d in chords(LS[9], LS[10], [(53, 'M'), (48, 'M'), (50, 'm'), (46, 'M')], 60 / 76, 1.3):
    for k, m in enumerate(TRI(r + 12, q)): place(music, piano(midi(m), d + 0.4) * 0.15, t0 + k * 0.15)
    place(music, strings(midi(r), d, 0.4, 0.5, 1400, 4) * 0.07, t0)
# 37.81-41.02 the forest howls: howls stack up
place(music, drone(midi(26), LS[11] - LS[10] + 0.4, 0.14), LS[10])
place(sfx, howl(2.4, 430), LS[10] + 0.2, 0.9)
for k in range(9): place(sfx, howl(2.0 + rng.random(), 330 + rng.random() * 220, 0.4 + 0.3 * rng.random()), W(130) + k * 0.18, 0.6)
place(music, cymbal(1.3, True) * 0.3, W(133) - 1.1); place(music, choir(midi(50), 1.6, 0.05, 0.8) * 0.12, W(133))
# 41.02-48.29 he stands: giant booms, then growl at the door
place(sfx, stomp(), LS[11] + 0.6, 0.9); place(sfx, stomp(), LS[11] + 1.1, 0.8); place(music, timp(31, 1.4) * 1.0, W(137)); place(music, brass(midi(26), 1.6, 0.005, 0.9) * 0.35, W(137))
place(music, drone(midi(38), LS[13] - LS[12], 0.12), LS[12]); place(music, trem(midi(62), LS[13] - LS[12]) * 0.05, LS[12])
place(music, brass(midi(38), 1.2, 0.05, 0.6) * 0.25, W(150)); place(sfx, growl(2.2, 48), W(157) - 0.2, 0.9); place(music, timp(36, 1.0) * 0.8, W(157))
# 48.29-54.12 the cave: celesta warmth reveal
place(music, harp(midi(62), 1.4) * 0.2, W(169)); place(music, cymbal(1.0, True) * 0.15, W(169) - 0.9)
for k, m in enumerate([74, 78, 81, 86, 81, 78, 74, 78, 81, 86, 90]): place(music, celesta(midi(m), 1.2) * 0.14, W(169) + k * 0.34)
place(music, strings(midi(50), LS[14] - W(169), 0.6, 0.6, 1600, 5) * 0.08, W(169)); place(music, strings(midi(57), LS[14] - W(169), 0.6, 0.6, 1600, 5) * 0.06, W(169))
place(sfx, whimper(0.8), W(172) + 0.2, 0.4)
# 54.12-56.47 flashback: soft music box
for k, m in enumerate([74, 77, 81, 79, 77, 74]): place(music, musicbox(midi(m), 1.0) * 0.15, LS[14] + k * 0.38)
place(music, strings(midi(50), LS[15] - LS[14], 0.5, 0.4, 1200, 4) * 0.07, LS[14])
# 56.47-60.4 the mother: horror choir + giant steps
place(music, choir(midi(38), LS[16] - LS[15] + 0.3, 0.3, 0.5) * 0.14, LS[15]); place(music, drone(midi(26), LS[16] - LS[15], 0.16), LS[15])
place(sfx, stomp(), LS[15] + 0.3, 0.8); place(sfx, stomp(), LS[15] + 1.2, 0.8); place(sfx, growl(1.8, 38), W(193), 0.9); place(music, brass(midi(25), 1.4, 0.005, 0.8) * 0.35, W(193)); place(music, timp(30, 1.4) * 1.0, W(193))
# 60.4-end: heroic rise + final roar hit
B = 60 / 140
for i in range(int((W(206) - LS[16]) / B)): place(music, kick() * 0.35, LS[16] + i * B); place(music, snare() * 0.15, LS[16] + i * B + B / 2)
place(music, brass(midi(38), W(206) - LS[16], 0.3, 0.3) * 0.25, LS[16]); place(music, brass(midi(45), W(206) - LS[16], 0.3, 0.3) * 0.2, LS[16])
place(music, cymbal(1.2, True) * 0.3, W(206) - 1.1)
place(music, brass(midi(38), 2.4, 0.005, 1.2) * 0.4, W(206)); place(music, brass(midi(42), 2.4, 0.005, 1.2) * 0.3, W(206)); place(music, brass(midi(45), 2.4, 0.005, 1.2) * 0.3, W(206))
place(music, timp(36, 1.6) * 1.0, W(206)); place(music, cymbal(2.4) * 0.3, W(206)); place(sfx, roar(1.4) * 0.8, W(206) - 0.05); place(sfx, growl(1.6, 44), W(206) + 0.2, 0.7)
music = music[:N]; sfx = sfx[:N]
wr(sys.argv[1], music); wr(sys.argv[2], sfx); print('ok', DUR)
