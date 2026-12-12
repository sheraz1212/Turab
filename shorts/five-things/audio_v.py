"""5 Things I Wish I Knew: grand orchestral luxury score (strings, harp, brass, timpani, choir) + SFX.
Usage: python3 audio_v.py <timeline.json> <music.wav> <sfx.wav>
timeline.json: {"dur": float, "sec": [[a, b, mode, root], ...], "sfx": [[t, name, gain], ...]}"""
import numpy as np, wave, json, sys
SR = 48000; rng = np.random.default_rng(7)
TL = json.load(open(sys.argv[1])); DUR = TL['dur']; N = int(DUR * SR)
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

music = np.zeros(N + SR * 4, np.float32)
for (a, b, mode, root) in TL['sec']:
    L = b - a
    if mode == 'waltz':  # luxury grand waltz: oom-pah-pah strings, harp arpeggios, horn melody
        bt = 60 / 150; t = a; k = 0; prog = [0, 5, 7, 0, 9, 5, 7, 0]
        while t < b - 0.05:
            bar = k // 3; r = root + prog[bar % 8]; ib = k % 3; maj = (0, 4, 7) if prog[bar % 8] != 9 else (0, 3, 7)
            if ib == 0: place(music, strings(midi(r - 24), bt * 0.9, 0.02, 0.2, 1200), t, 0.55)
            else: place(music, sum(strings(midi(r + iv - 12), bt * 0.7, 0.02, 0.15, 2000, 3) for iv in maj) / 3, t, 0.32)
            place(music, harp(midi(r + 12 + [0, 4, 7][ib] + (bar % 2) * 12 * (ib == 2))), t, 0.18)
            if ib == 0 and bar % 2 == 0: place(music, strings(midi(r + 12 + maj[bar // 2 % 3]), bt * 3.0, 0.25, 0.5, 3200), t, 0.28)
            t += bt; k += 1
    elif mode == 'royal':  # fanfare: brass chords + timpani rolls + cymbal swell into the hit
        place(music, cymbal(min(1.2, L), True), a, 0.6); place(music, timp(midi(root - 36)), a, 0.9)
        for i, (iv, dd) in enumerate([((0, 4, 7), 0.0), ((0, 5, 9), 0.6), ((2, 7, 11), 1.2), ((0, 4, 7), 1.8)]):
            if a + dd < b: place(music, sum(brass(midi(root + x - 12), min(0.9, b - a - dd)) for x in iv) / 3, a + dd, 0.55); place(music, timp(midi(root - 36 + iv[0])), a + dd, 0.6)
        place(music, sum(strings(midi(root + x), L, 0.3, 0.6, 3000) for x in (0, 4, 7, 12)) / 4, a, 0.3)
    elif mode == 'sinister':  # low tremolo strings, dissonant harp, slow timpani heartbeat, choir 'aah' minor
        place(music, trem(midi(root - 24), L, 0.4, 0.5), a, 0.5); place(music, trem(midi(root - 23), L, 0.6, 0.5), a, 0.25); place(music, choir(midi(root), L, 0.8, 0.8), a, 0.22)
        t = a
        while t < b - 0.1: place(music, timp(midi(root - 36), 0.9), t, 0.55); place(music, timp(midi(root - 36), 0.7), t + 0.28, 0.35); t += 1.4
        t = a + 0.3
        while t < b - 0.2: place(music, harp(midi(root + 12 + [0, 1, 6, 3][int((t - a) / 0.7) % 4]), 1.2), t, 0.16); t += 0.7
    elif mode == 'tension':  # spiccato string ostinato + rising brass + timpani pulse
        bt = 60 / 132; t = a; k = 0
        while t < b - 0.05:
            r = root + [0, 0, 1, 0][(k // 8) % 4]; place(music, strings(midi(r - 12 + [0, 0, 3, 0, 7, 0, 3, 1][k % 8]), bt * 0.4, 0.005, 0.08, 2600, 3), t, 0.42)
            if k % 4 == 0: place(music, timp(midi(root - 36), 0.6), t, 0.5)
            if k % 8 == 0: place(music, brass(midi(r - 12 + (k // 8) * 2), bt * 7, 0.6, 0.3, 1400), t, 0.22)
            t += bt / 2; k += 1
    elif mode == 'reveal':  # full orchestral hit + choir + cymbal crash, ringing strings
        place(music, sum(brass(midi(root + x - 12), 1.2, 0.01, 0.8) for x in (0, 3, 7)) / 3, a, 0.7); place(music, timp(midi(root - 36), 2.0), a, 1.0); place(music, cymbal(3.0), a, 0.55)
        place(music, sum(choir(midi(root + x), L, 0.05, 1.0) for x in (0, 3, 7)) / 3, a, 0.45); place(music, sum(trem(midi(root + x - 12), L, 0.1, 0.8) for x in (0, 7)) / 2, a, 0.35)
    elif mode == 'beach':  # sunny: marimba + light strings + shaker, lazy major groove
        bt = 60 / 104; t = a; k = 0; prog = [0, 5, 7, 5]
        while t < b - 0.05:
            r = root + prog[(k // 8) % 4]; place(music, marimba(midi(r + [0, 7, 12, 16, 12, 7, 4, 7][k % 8])), t, 0.4)
            if k % 8 == 0: place(music, sum(strings(midi(r + x), bt * 4, 0.3, 0.6, 2400, 3) for x in (0, 4, 7)) / 3, t, 0.22)
            place(music, hpf(rng.standard_normal(int(0.06 * SR)).astype(np.float32) * np.exp(-np.arange(int(0.06 * SR)) / SR * 60), 5000), t, 0.06)
            t += bt / 2; k += 1
    elif mode == 'collapse':  # descending strings + low brass + choir, ends in a dark held chord
        for i in range(6):
            tt = a + i * L / 6; place(music, sum(strings(midi(root + 12 - i * 2 + x), L / 6 + 0.4, 0.1, 0.3, 2400, 3) for x in (0, 3)) / 2, tt, 0.4)
        place(music, brass(midi(root - 24), L, 0.5, 0.8, 900), a, 0.45); place(music, choir(midi(root - 12), L, 0.8, 1.2), a, 0.3); place(music, timp(midi(root - 36), 2.0), a, 0.7)
    elif mode == 'whisper':  # near-silence: celesta music-box + soft high strings
        place(music, strings(midi(root + 12), L, 0.8, 0.8, 3500, 3), a, 0.15); t = a
        while t < b - 0.2: place(music, celesta(midi(root + 24 + [0, 3, 7, 10, 7, 3][int((t - a) / 0.45) % 6])), t, 0.14); t += 0.45
music = music[:N]

sfx = np.zeros(N + SR * 4, np.float32)
def whoosh(d=0.45): n = int(d * SR); t = np.arange(n) / SR; return (bpf(rng.standard_normal(n).astype(np.float32), 400, 4000) * np.sin(np.pi * t / d) ** 2 * 0.6).astype(np.float32)
def cuffclick():
    n = int(0.35 * SR); t = np.arange(n) / SR; c = np.zeros(n, np.float32)
    for k, tt in enumerate([0, 0.05, 0.09, 0.12, 0.15, 0.17]): i = int(tt * SR); m = int(0.02 * SR); c[i:i + m] += hpf(rng.standard_normal(m).astype(np.float32), 3000) * np.exp(-np.arange(m) / SR * 300) * (1.0 - k * 0.1)
    return c + 0.4 * (np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 40)).astype(np.float32)
def siren(d=3.0): n = int(d * SR); t = np.arange(n) / SR; f = 700 + 300 * np.sin(2 * np.pi * 0.7 * t); return lpf((np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4).astype(np.float32), 2500) * np.minimum(1, t / 0.3)
def pop(): n = int(0.12 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (500 + 900 * t / 0.12) * t) * np.exp(-t * 30)).astype(np.float32)
def ding(): return celesta(midi(96), 1.2) + 0.5 * celesta(midi(103), 1.2)
def pills():
    n = int(0.5 * SR); c = np.zeros(n, np.float32)
    for k in range(9): i = int(rng.uniform(0, 0.4) * SR); m = int(0.015 * SR); c[i:i + m] += hpf(rng.standard_normal(m).astype(np.float32), 2500) * np.exp(-np.arange(m) / SR * 400)
    return c
def pen(): n = int(0.9 * SR); return (bpf(rng.standard_normal(n).astype(np.float32), 2000, 6000) * (0.4 + 0.6 * np.abs(np.sin(np.arange(n) / SR * 2 * np.pi * 6))) * 0.25).astype(np.float32)
def glass(): return celesta(midi(100), 1.0) * 0.7 + celesta(midi(107), 1.0) * 0.4
def beep(): n = int(0.18 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 1800 * t) * np.minimum(1, (0.18 - t) / 0.02) * 0.4).astype(np.float32)
def waves(d=4.0): n = int(d * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 900) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.18 * t) ** 2) * 0.35).astype(np.float32)
def gasp(): n = int(0.4 * SR); t = np.arange(n) / SR; return (bpf(rng.standard_normal(n).astype(np.float32), 700, 2600) * np.sin(np.pi * t / 0.4) * 0.35).astype(np.float32)
def stamp(): n = int(0.25 * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 600) * np.exp(-t * 25) + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 20)).astype(np.float32)
def heart(): n = int(0.8 * SR); t = np.arange(n) / SR; return (lpf((np.sin(2 * np.pi * 55 * t) * (np.exp(-t * 18) + 0.7 * np.exp(-np.maximum(0, t - 0.22) * 18) * (t > 0.22))).astype(np.float32), 200))
FX = {'whoosh': whoosh, 'cuffs': cuffclick, 'siren': siren, 'pop': pop, 'ding': ding, 'pills': pills, 'pen': pen, 'glass': glass, 'beep': beep, 'waves': waves, 'gasp': gasp, 'stamp': stamp, 'heart': heart, 'timp': lambda: timp(41, 1.6), 'cymbal': lambda: cymbal(2.5, True)}
for t0, name, g in TL['sfx']: place(sfx, FX[name](), t0, g)
sfx = sfx[:N]
def wr(p, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.89; y = np.int16(np.clip(x, -1, 1) * 32767)
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr(sys.argv[2], music); wr(sys.argv[3], sfx); print('ok', DUR)
