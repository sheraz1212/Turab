"""The Ocean Pulls Back: original score in F# minor, ~92 bpm (wonder -> adventure -> unease -> chase -> BOOM -> warm resolve) + SFX.
Usage: python3 audio_o.py rmap.json music.wav sfx.wav"""
import numpy as np, wave, json, sys
SR = 48000; rng = np.random.default_rng(7)
RM = json.load(open(sys.argv[1])); DUR = 137.6; N = int(DUR * SR)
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
def R(rt):
    for i in range(1, len(RM)):
        if rt <= RM[i][0]: (a0, b0), (a1, b1) = RM[i - 1], RM[i]; return b0 + (b1 - b0) * (rt - a0) / (a1 - a0)
    return RM[-1][1]
def piano(f, d=1.8):
    n = int(d * SR); t = np.arange(n) / SR; s = sum((0.5 ** k) * np.sin(2 * np.pi * f * (k + 1) * (1 + 0.0004 * k) * t) * np.exp(-t * (1.6 + k * 0.9)) for k in range(6))
    return (s * np.minimum(1, t / 0.004)).astype(np.float32)
def pizz(f, d=0.5): n = int(d * SR); t = np.arange(n) / SR; return lpf((saw(f, n) * np.exp(-t * 11)).astype(np.float32), 1800)
music = np.zeros(N + SR * 4, np.float32)
B = 60 / 92  # one beat
# chord roots (midi) and qualities; F#m - D - A - E  /  wonder progression
PROG = [(54, 'm'), (50, 'M'), (57, 'M'), (52, 'M')]
TRI = lambda r, q: [r, r + (3 if q == 'm' else 4), r + 7]
T_ADV, T_UNE, T_CHASE, T_BOOM, T_RES = R(49.5), R(68.4), R(78.5), R(118.0), R(121.0)
def bar_chords(a, b, prog, per=4):
    t, k = a, 0
    while t < b: yield t, prog[k % len(prog)], min(per * B, b - t); t += per * B; k += 1
# 1) wonder: piano arpeggios + soft string pad + celesta sparkle
for t, (r, q), d in bar_chords(0, T_ADV, PROG):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.4, 0.8, 0.8, 1500) * 0.10, t); place(music, strings(midi(ch[1]), d + 0.4, 0.8, 0.8, 1800) * 0.06, t)
    for i in range(8):
        n = [ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1] + 12, ch[2] + 12, ch[1] + 12][i]; place(music, piano(midi(n + 12)) * 0.11, t + i * B / 2)
    place(music, piano(midi(r - 12), 3.0) * 0.12, t)
    if int(t / B) % 8 == 0: place(music, celesta(midi(ch[2] + 24), 1.4) * 0.05, t + 3 * B)
# 2) adventure: + pizzicato ostinato, marimba, soft kick/shaker
for t, (r, q), d in bar_chords(T_ADV, T_UNE, PROG):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.3, 0.4, 0.6, 1800) * 0.11, t); place(music, strings(midi(ch[2]), d + 0.3, 0.4, 0.6, 2200) * 0.06, t)
    for i in range(8):
        place(music, pizz(midi([ch[0], ch[2], ch[1] + 12, ch[2]][i % 4])) * 0.10, t + i * B / 2); place(music, piano(midi([ch[0], ch[1], ch[2], ch[1]][i % 4] + 24), 1.0) * 0.06, t + i * B / 2 + B / 4)
    for i in range(4): place(music, timp(48, 0.5) * 0.10, t + i * B); n = int(0.08 * SR); place(music, hpf(rng.standard_normal(n).astype(np.float32), 6000) * np.exp(-np.arange(n) / SR * 40) * 0.05, t + i * B + B / 2)
# 3) unease: F# pedal, tremolo strings rubbing F#m / G, slow low pulse, rising swell
for t, (r, q), d in bar_chords(T_UNE, T_CHASE, [(54, 'm'), (55, 'M')], 4):
    place(music, trem(midi(r - 12), d + 0.3, 0.6, 0.4) * 0.12, t); place(music, trem(midi(TRI(r, q)[1]), d + 0.3, 0.6, 0.4) * 0.07, t); place(music, strings(midi(42), d + 0.3, 0.5, 0.5, 600) * 0.12, t)
    for i in range(0, 4, 2): place(music, timp(46, 1.0) * 0.16, t + i * B)
place(music, cymbal(4.0, True) * 0.12, T_CHASE - 4.0)
# 4) chase: driving 8th tremolo ostinato, timpani on beats, brass stabs, builds to BOOM
CH = [(54, 'm'), (50, 'M'), (52, 'M'), (49, 'M')]
for t, (r, q), d in bar_chords(T_CHASE, T_BOOM, CH, 2):
    k = (t - T_CHASE) / (T_BOOM - T_CHASE); g = 0.7 + 0.6 * k; ch = TRI(r, q)
    place(music, strings(midi(r - 12), d + 0.2, 0.05, 0.2, 2200) * 0.13 * g, t); place(music, trem(midi(ch[2]), d + 0.2, 0.05, 0.2) * 0.08 * g, t)
    for i in range(int(d / (B / 2) + 0.01)): place(music, pizz(midi(ch[i % 3] + 12), 0.25) * 0.09 * g, t + i * B / 2)
    for i in range(2): place(music, timp(46 if i == 0 else 41, 0.6) * 0.20 * g, t + i * B)
    place(music, brass(midi(ch[0]), B * 0.8, 0.03, 0.2) * 0.05 * g, t); place(music, brass(midi(ch[2]), B * 0.8, 0.03, 0.2) * 0.04 * g, t)
place(music, cymbal(5.0, True) * 0.2, T_BOOM - 5.0)
# BOOM: hit then near silence
place(music, timp(36, 3.0) * 0.6, R(118.12)); place(music, cymbal(3.5) * 0.4, R(118.12)); place(music, brass(midi(42), 2.2, 0.02, 1.6) * 0.18, R(118.12))
# 5) warm resolve: D - A - E - F# major, strings + harp + soft choir, end on F# major
RES = [(50, 'M'), (57, 'M'), (52, 'M'), (54, 'M')]
for t, (r, q), d in bar_chords(T_RES, DUR, RES):
    ch = TRI(r, q); place(music, strings(midi(r - 12), d + 0.8, 1.0, 1.0, 1800) * 0.12, t); place(music, strings(midi(ch[1]), d + 0.8, 1.0, 1.0, 2200) * 0.07, t); place(music, choir(midi(ch[2]), d + 0.8, 1.0, 1.0) * 0.05, t)
    for i in range(8): place(music, harp(midi([ch[0], ch[1], ch[2], ch[0] + 12][i % 4] + 12)) * 0.10, t + i * B / 2)
music = music[:N]; fo = int(2.5 * SR); music[-fo:] *= np.linspace(1, 0, fo)
# ---------------- SFX ----------------
sfx = np.zeros(N + SR * 6, np.float32)
def waves(d=4.0): n = int(d * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 900) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.18 * t) ** 2) * 0.35 * np.minimum(1, np.minimum(t, d - t) / 0.6)).astype(np.float32)
def gull():
    d = 0.55; n = int(d * SR); t = np.arange(n) / SR; f = 1900 - 900 * (t / d) + 250 * np.sin(2 * np.pi * 9 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    return bpf((np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)).astype(np.float32), 800, 5000) * np.sin(np.pi * t / d) ** 0.6 * 0.4
def chime(): return celesta(midi(90), 1.6) * 0.6 + celesta(midi(97), 1.6) * 0.4 + celesta(midi(102), 1.6) * 0.25
def creak(): n = int(0.7 * SR); t = np.arange(n) / SR; f = 180 + 120 * t; return bpf((np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3).astype(np.float32), 300, 2000) * np.sin(np.pi * t / 0.7) * 0.4
def rumble(d): n = int(d * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 120) * 2.5 * (t / d) * np.minimum(1, (d - t) / 0.3)).astype(np.float32)
def conch(d=2.4):
    n = int(d * SR); t = np.arange(n) / SR; f = midi(42) * (1 + 0.04 * np.minimum(1, t / 0.25) - 0.04) * (1 + 0.006 * np.sin(2 * np.pi * 5 * t)); ph = 2 * np.pi * np.cumsum(f) / SR
    s = sum(np.sin(ph * k) * (0.8 ** k) for k in range(1, 12)); br = bpf(rng.standard_normal(n).astype(np.float32), 500, 3000) * 0.15
    return (lpf((s * 0.35).astype(np.float32), 2400) + br) * adsr(n, 0.12, 0.5)
def whoosh(d=0.6): n = int(d * SR); t = np.arange(n) / SR; return (bpf(rng.standard_normal(n).astype(np.float32), 300, 3000) * np.sin(np.pi * t / d) ** 2 * 0.6).astype(np.float32)
def boom(): n = int(3.5 * SR); t = np.arange(n) / SR; return (lpf(rng.standard_normal(n).astype(np.float32), 400) * np.exp(-t * 1.6) * 1.4 + np.sin(2 * np.pi * (40 + 30 * np.exp(-t * 6)) * t) * np.exp(-t * 1.8) + hpf(rng.standard_normal(n).astype(np.float32), 1500) * np.exp(-t * 0.9) * 0.4).astype(np.float32)
def rain(d): n = int(d * SR); t = np.arange(n) / SR; return (bpf(rng.standard_normal(n).astype(np.float32), 1500, 8000) * 0.18 * np.minimum(1, np.minimum(t, d - t) / 1.0)).astype(np.float32)
place(sfx, waves(5.5), 0, 0.7); place(sfx, waves(4), R(4.0), 0.5)
for k in range(9): place(sfx, gull(), R(27.6) + k * 0.55 + rng.uniform(0, 0.3), 0.5 + 0.3 * rng.uniform())
place(sfx, creak(), R(19.5), 0.8); place(sfx, chime(), R(36.6), 0.35)
place(sfx, chime(), R(62.7), 0.6)
for k in range(6): place(sfx, chime(), R(63.6) + k * 0.45, 0.35)
place(sfx, rumble(R(78.5) - R(68.5)), R(68.5), 0.5); place(sfx, rumble(R(118.0) - R(78.5)), R(78.5), 0.7)
place(sfx, conch(), R(86.15), 1.0); place(sfx, whoosh(1.6), R(88.5), 0.8); place(sfx, rumble(2.5), R(88.5), 0.8)
for t in [R(100.5), R(103.0), R(116.0)]: place(sfx, whoosh(0.8), t - 0.2, 0.6)
place(sfx, boom(), R(118.12), 1.0); place(sfx, rain(R(124.0) - R(119.6)), R(119.6), 0.6)
sfx = sfx[:N]
def wr(p, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.89; y = np.int16(np.clip(x, -1, 1) * 32767)
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
wr(sys.argv[2], music); wr(sys.argv[3], sfx); print('ok', DUR)
