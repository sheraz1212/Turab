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
# ===== THE CORRUPTION score: music changes at every story turn
def static(d): n = int(d * SR); t = np.arange(n) / SR; return (bpf(noise(n), 1200, 6000) * (0.6 + 0.4 * (rng.random(n) > 0.5)) * 0.35 * np.minimum(1, np.minimum(t, d - t) / 0.1)).astype(np.float32)
def musicbox(f, d=1.2): n = int(d * SR); t = np.arange(n) / SR; return ((np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 6)) * np.exp(-t * 2.8)).astype(np.float32)
def knock(): return np.concatenate([thud() * 0.9, np.zeros(int(0.12 * SR), np.float32), thud() * 0.8, np.zeros(int(0.12 * SR), np.float32), thud()])
def squelch(d=0.8): n = int(d * SR); t = np.arange(n) / SR; return (lpf(noise(n), 600) * (0.5 + 0.5 * np.sin(2 * np.pi * (6 + 10 * t) * t)) * np.sin(np.pi * t / d) * 1.2 + bubbles(d) * 0.8).astype(np.float32)
def oar(): n = int(0.6 * SR); t = np.arange(n) / SR; return (bpf(noise(n), 300, 3000) * np.exp(-t * 6) * 0.5).astype(np.float32)
L = [0, 1.51, 5.33, 7.15, 9.75, 12.93, 15.79, 18.13, 18.97, 22.61, 24.58, 27.93, 29.7, 31.25, 32.6, 35.14, 37.85, 40.81, 41.69, 45.57, 48.3, 49.05, 52.16, 54.27, 56.0, 59.16, 62.7, 63.89]
# hook: monster hit
place(music, timp(36, 2.5) * 0.9, 0.0); place(music, cymbal(2.0) * 0.35, 0.0); place(music, brass(midi(38), 1.6, 0.01, 1.0) * 0.25, 0.0); place(music, brass(midi(39), 1.3, 0.01, 0.9) * 0.18, 0.05)
place(sfx, roar(1.1), 0.05, 0.9); place(sfx, squelch(1.0), 0.3, 0.6)
# eerie music box (D minor) 1.5 - 9.75
mel = [74, 77, 76, 74, 69, 70, 69, 65, 74, 77, 79, 77, 76, 73]
for k, m in enumerate(mel): place(music, musicbox(midi(m), 1.3) * 0.22, 1.5 + k * 0.55)
place(music, drone(midi(38), 8.4, 0.10), 1.45)
place(sfx, squelch(0.7), 4.6, 0.7); place(sfx, bubbles(2.0) * 0.6, 5.4)
place(music, brass(midi(37), 2.0, 0.05, 1.0) * 0.2, 7.15); place(sfx, groan(1.5, 85), 7.3, 0.7); place(sfx, roar(0.8), 8.4, 0.5); place(sfx, squelch(1.0), 8.3, 0.6)
# tension 9.75 - 15.8: tremolo + heartbeat
for t0, (r, q), d in chords(9.75, 15.75, [(50, 'm'), (51, 'M'), (50, 'm'), (49, 'M')], 0.5, 4): place(music, trem(midi(r + 12), d + 0.3) * 0.08, t0); place(music, drone(midi(r - 12), d + 0.3, 0.12), t0)
hb = 9.8; per = 0.85
while hb < 15.6: place(music, heart() * 0.4, hb); per = max(0.5, per * 0.95); hb += per
place(sfx, squelch(1.2), 11.2, 0.8); place(sfx, groan(1.2, 100), 12.0, 0.5)
for k in range(5): place(sfx, groan(1.0, 90 + k * 12) * 0.35, 13.0 + k * 0.4)
# mailman night 15.8 - 18.97
place(music, drone(midi(37), 3.4, 0.14), 15.79); place(music, trem(midi(73), 3.0) * 0.05, 15.79)
for k in range(2): place(sfx, knock(), 16.0 + k * 1.1, 0.9)
place(music, brass(midi(38), 0.9, 0.005, 0.7) * 0.25, 18.1); place(music, timp(38, 1.0) * 0.6, 18.1)
# careful / Gibbs 18.97 - 24.58: sneaky pizzicato
B = 60 / 108
for t0, (r, q), d in chords(18.97, 24.5, [(50, 'm'), (45, 'M'), (46, 'M'), (45, 'M')], B, 4):
    for k in range(8): place(music, pizz(midi(r + [0, 7, 12, 7][k % 4]), 0.3) * 0.13, t0 + k * B / 2)
    place(music, strings(midi(r - 12), d + 0.3, 0.3, 0.5, 1200, 3) * 0.05, t0)
for t0 in [22.61, 23.5, 24.1]: place(sfx, pop() * 0.35, t0)
# lighthouse hope 24.58 - 32.6: warm major strings + celesta, waves, radio static
for t0, (r, q), d in chords(24.58, 32.55, [(53, 'M'), (48, 'M'), (50, 'm'), (46, 'M')], 0.6, 3):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.6, 0.6, 0.8, 1600) * 0.09, t0); place(music, strings(midi(ch[2]), d + 0.6, 0.6, 0.8, 2200, 3) * 0.05, t0)
    for i in range(3): place(music, celesta(midi(ch[i] + 24), 1.2) * 0.07, t0 + i * 0.6)
place(sfx, ocean(5.5) * 0.9, 25.6); place(sfx, static(3.4), 27.93, 0.5); place(sfx, static(0.5), 29.6, 0.6); place(sfx, ocean(3.0) * 0.8, 29.7)
# dinner horror 32.6 - 37.85
place(music, timp(36, 2.0) * 0.8, 32.6); place(music, cymbal(1.0, True) * 0.3, 31.6)
place(sfx, squelch(1.4), 33.5, 1.0); place(sfx, splat(), 34.0, 0.8)
place(music, choir(midi(50), 5.0, 0.3, 1.0) * 0.1, 35.1); place(music, choir(midi(51), 5.0, 0.3, 1.0) * 0.08, 35.1); place(music, drone(midi(37), 5.2, 0.16), 32.6)
hb = 33.0; per = 0.8
while hb < 37.6: place(music, heart() * 0.45, hb); per = max(0.38, per * 0.92); hb += per
place(sfx, squelch(1.6), 35.3, 0.8); place(sfx, groan(1.3, 90), 36.4, 0.7)
# attic: near silence + creaks, whisper sting
place(sfx, whoosh(0.5) * 0.6, 37.7); steps(37.9, 39.0, 7)
place(music, drone(midi(38), 4.0, 0.08), 37.85); place(sfx, creak(0.8), 39.2, 0.7); place(sfx, creak(0.6), 40.2, 0.6)
place(music, strings(midi(87), 1.4, 0.01, 0.9, 4000, 3) * 0.1, 40.81); place(music, timp(37, 1.2) * 0.5, 40.81)
# run 41.69 - 45.57: drums + brass
B = 60 / 150; t = 41.69; k = 0
while t < 45.5:
    if k % 4 == 0: place(music, kick() * 0.6, t)
    if k % 4 == 2: place(music, snare() * 0.5, t)
    place(music, hat() * 0.45, t); t += B / 2; k += 1
for i, m in enumerate([38, 38, 41, 38, 43, 41, 38, 36, 38, 41]): place(music, brass(midi(m), B * 0.9, 0.01, 0.1) * 0.15, 41.69 + i * B)
place(sfx, thud(), 42.9, 0.8); steps(41.8, 45.4, 7); place(sfx, squelch(2.0) * 0.6, 43.6); place(sfx, groan(2.0, 75), 43.8, 0.5)
# beach, Mom 45.57 - 49.05: sad piano + waves
B = 60 / 70
for t0, (r, q), d in chords(45.57, 52.1, [(50, 'm'), (46, 'M'), (48, 'M'), (45, 'M')], B, 2):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.8, 0.5, 0.9, 1400) * 0.09, t0)
    for i in range(2): place(music, piano(midi([ch[0] + 12, ch[2] + 12][i]), 2.0) * 0.14, t0 + i * B)
place(sfx, ocean(6.5), 45.6, 1.0); place(sfx, squelch(1.0), 46.0, 0.6)
# rowing 49.05 - 52.16
for k in range(5): place(sfx, oar(), 49.3 + k * 0.6, 0.8)
place(music, strings(midi(62), 3.0, 0.8, 0.6, 2400) * 0.06, 49.1)
# stairs laughing 52.16 - 56: hopeful major
for t0, (r, q), d in chords(52.16, 56.0, [(53, 'M'), (48, 'M'), (50, 'm'), (46, 'M')], 0.48, 2):
    ch = TRI(r, q); place(music, strings(midi(ch[0]), d + 0.4, 0.2, 0.5, 2600) * 0.07, t0)
    for i in range(4): place(music, celesta(midi(ch[i % 3] + 24), 0.8) * 0.07, t0 + i * 0.24)
steps(52.2, 53.9, 6)
# turn reveal 56.0: cut + sting, the whole class groans
place(music, brass(midi(37), 1.6, 0.005, 1.2) * 0.3, 56.0); place(music, timp(36, 1.8) * 0.9, 56.0); place(music, strings(midi(88), 1.6, 0.01, 1.0, 4000, 3) * 0.12, 56.0)
place(music, choir(midi(49), 6.5, 0.4, 1.5) * 0.09, 56.4); place(music, drone(midi(37), 7.0, 0.15), 56.4)
for k in range(10): place(sfx, groan(1.6, 75 + k * 7) * 0.28, 57.6 + k * 0.12)
hb = 59.2; per = 0.8
while hb < 63.8: place(music, heart() * 0.5, hb); per = max(0.35, per * 0.9); hb += per
place(sfx, squelch(1.6), 59.3, 0.7)
# final: grab the mic, shout, radio burst
place(music, cymbal(1.2, True) * 0.45, 62.6); place(music, timp(38, 1.5) * 0.9, 63.85); place(music, brass(midi(38), 1.6, 0.01, 1.0) * 0.25, 63.85); place(music, brass(midi(45), 1.6, 0.01, 1.0) * 0.2, 63.85)
place(sfx, static(1.5), 64.7, 0.6)
cuts = []
music = music[:N]; sfx = sfx[:N]
wr(sys.argv[1], music); wr(sys.argv[2], sfx); print('ok', DUR)
