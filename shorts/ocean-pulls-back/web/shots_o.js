// THE OCEAN PULLS BACK — every shot copies the reference's camera angle + move; cut times = reference cuts mapped onto our voice.
const RMAP = [[0, 0.08], [1.0, 1.12], [1.75, 1.88], [3.0, 2.91], [4.5, 4.38], [5.75, 5.91], [6.38, 6.67], [7.88, 7.96], [8.25, 8.18], [9.25, 9.23], [9.75, 9.66], [10.38, 10.51], [11.12, 11.02], [12.12, 11.56], [12.62, 12.29], [13.25, 12.83], [14.25, 13.63], [14.75, 14.52], [15.12, 14.96], [15.88, 15.62], [17.62, 17.45], [18.62, 18.84], [19.25, 19.6], [20.38, 20.71], [21.5, 21.64], [22.0, 22.12], [22.62, 22.73], [23.5, 23.37], [24.12, 24.05], [24.88, 24.75], [25.25, 25.09], [25.88, 25.71], [26.25, 25.89], [26.75, 26.45], [27.62, 27.35], [28.25, 28.21], [28.75, 28.88], [29.38, 29.5], [29.75, 30.12], [30.25, 30.73], [30.62, 30.94], [32.12, 32.35], [32.5, 33.09], [34.62, 34.38], [35.25, 34.78], [35.75, 35.27], [36.12, 35.71], [38.88, 38.08], [39.25, 38.81], [40.12, 40.42], [40.75, 41.14], [41.38, 41.68], [41.75, 42.22], [42.25, 42.52], [42.75, 43.0], [43.38, 44.2], [44.38, 44.92], [44.88, 45.64], [45.38, 46.12], [46.0, 46.48], [46.62, 47.56], [48.12, 48.63], [49.88, 50.06], [50.75, 50.76], [51.25, 51.46], [51.88, 52.2], [52.25, 52.64], [53.5, 53.78], [54.0, 54.18], [54.5, 54.79], [54.88, 55.03], [55.25, 55.52], [56.0, 56.43], [56.38, 56.88], [56.75, 57.33], [57.5, 58.24], [58.25, 58.94], [58.62, 59.3], [59.75, 60.29], [60.25, 60.8], [60.75, 61.44], [62.75, 63.2], [66.75, 67.58], [67.25, 68.02], [68.38, 68.95], [68.88, 69.43], [70.62, 71.28], [71.0, 71.71], [71.5, 72.37], [72.12, 73.06], [72.5, 73.43], [73.12, 74.17], [73.88, 74.97], [74.25, 75.42], [74.75, 76.1], [75.38, 76.55], [76.88, 77.85], [77.25, 78.18], [78.25, 79.0], [79.5, 81.04], [79.88, 81.47], [80.5, 82.27], [81.25, 83.38], [81.75, 83.75], [82.38, 84.26], [82.88, 84.89], [83.25, 85.52], [83.62, 85.94], [84.0, 86.15], [84.75, 86.99], [85.38, 87.62], [86.12, 88.04], [88.5, 90.99], [88.88, 91.41], [89.38, 92.04], [89.88, 92.46], [90.62, 93.36], [91.12, 93.88], [92.5, 95.13], [93.5, 96.02], [94.38, 97.03], [95.0, 97.46], [95.75, 98.55], [96.62, 99.3], [97.0, 99.8], [97.75, 100.79], [98.38, 101.21], [98.75, 101.64], [99.12, 102.06], [100.62, 103.77], [101.62, 105.03], [102.12, 105.73], [102.75, 106.58], [103.38, 107.04], [104.38, 107.72], [104.75, 108.17], [105.12, 108.62], [106.38, 110.23], [106.88, 110.64], [108.75, 111.67], [109.12, 112.08], [110.0, 113.53], [111.62, 114.76], [112.12, 115.18], [112.88, 115.89], [114.12, 116.96], [114.5, 117.49], [116.12, 119.22], [117.12, 120.35], [118.12, 121.17], [119.0, 121.83], [121.5, 123.95], [121.88, 124.34], [122.5, 125.11], [123.5, 126.41], [124.25, 127.25], [124.75, 127.61], [125.12, 128.14], [126.12, 128.97], [127.0, 129.9], [127.5, 130.4], [128.5, 131.09], [128.88, 131.57], [129.25, 131.81], [129.88, 132.54], [130.75, 133.72], [131.25, 134.13], [132.62, 134.95], [133.0, 135.33], [133.38, 135.74], [134.0, 136.59], [134.5, 137.03]];
const R = (rt) => { for (let i = 1; i < RMAP.length; i++) if (rt <= RMAP[i][0]) { const [a0, b0] = RMAP[i - 1], [a1, b1] = RMAP[i]; return +(b0 + (b1 - b0) * (rt - a0) / (a1 - a0)).toFixed(2); } return RMAP[RMAP.length - 1][1]; };
const OQX = 130000, OCH = 28, ORM = 133000, HALL = ORM + 100, TOP = OCH + 0.15;
const A = (who, x, y, z, o, t, e = {}) => J(who, x, y, z, { L: 'down', R: 'down', ...o }, e.props || [], t, e);
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
const KS = 0.8;
const MI = (x, y, z, o, t, e = {}) => A('oMilo', x, y, z, o, t, { s: KS, ...e });
const GP = (x, y, z, o, t, e) => A('oGramps', x, y, z, o, t, e), MOM = (x, y, z, o, t, e) => A('oMom', x, y, z, o, t, e);
const SAT = [{ kind: 'satchel', hand: 0, s: 0.8 }];
const FOLK = ['oT1', 'oT2', 'oT3', 'oT4', 'oT5', 'oT6', 'oT7', 'oT8', 'oT9', 'oT10', 'oFinch', 'oT3', 'oT8', 'oT4'];
const KIDS = ['oT6', 'oT9', 'oT10', 'oT2'];
const hsh = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const crowd = (pts, y, t, o = {}, seed = 0) => pts.map(([x, z], i) => { const w = FOLK[(i * 5 + seed) % FOLK.length], kid = KIDS.includes(w); const ex = o.exprs ? o.exprs[(i + seed) % o.exprs.length] : 'smile';
  const arms = o.arms ? o.arms[(i + seed) % o.arms.length] : [o.L || 'down', o.R || 'down'];
  return A(w, x, y, z, { expr: ex, L: arms[0], R: arms[1], step: o.walk ? t * (o.sp || 3) + i * 0.37 : undefined, stride: o.walk ? (o.stride || 10) : undefined, tilt: o.tilt || 0, headTilt: o.ht ? (hsh(i, 3) - 0.5) * 16 : 0 }, t, { s: kid ? KS : 1 }); });
const line = (x0, x1, z, n, jz = 0, seed = 0) => Array.from({ length: n }, (_, i) => [x0 + (x1 - x0) * (i + 0.5) / n + (hsh(i + seed, 1) - 0.5) * 0.4, z + (hsh(i + seed, 2) - 0.5) * jz]);
const field = (cx, cz, w, d, n, seed = 0) => Array.from({ length: n }, (_, i) => [cx + (hsh(i + seed, 4) - 0.5) * w, cz + (hsh(i + seed, 5) - 0.5) * d]).sort((a, b) => a[1] - b[1]);
const LADX = (k) => OQX + k * 9 + (k % 3) * 0.7;
const LADZ = (x, y) => 4.2 + Math.sin(x * 0.013) * 2.2 - (y / (OCH + 1.4)) * (3.9 + Math.sin(x * 0.013) * 2.2);
const onLad = (k, y, who, o, t, s = 0.95) => { const x = LADX(k); return A(who, x, y, LADZ(x, y) + 0.4, { expr: 'stern', L: 'up', R: 'reach', ...o }, t, { s }); };
const SHZ = 900; const MAST = (d) => [OQX - Math.sin(1.0) * (2 + d), 2.2 + Math.cos(1.0) * (2 + d), SHZ - 1];
const NEST = MAST(24.1);
const MX = OQX + 28, MZ = 868, SIGNX = OQX + 60, WX = OQX + 64, WZ = 178, CHX = OQX - 36, CHZ = 212;
const WV = (z, h, o = {}) => ({ z, h, ...o });
const GOLD = ['#fff6d0', '#ffd860', '#c89020'], WHT = ['#ffffff', '#e8ecf4', '#8a96aa'];
const wav = (t, d, a, b) => a + (b - a) * ez(Math.min(1, t / d));
const RAILF = (x0, x1, n, seed, t, o) => crowd(line(x0, x1, -1.0, n, 0.5, seed), TOP, t, o, seed);
const PROM = (x0, x1, n, seed, t, o) => crowd(field((x0 + x1) / 2, -2.6, x1 - x0, 2.6, n, seed + 50), TOP, t, o, seed + 3);
const SEA = (cx, cz, w, d, n, seed, t, o) => crowd(field(cx, cz, w, d, n, seed), 0, t, o, seed);
const NF = { nofit: true };

// ===== 0–7.5  "Once every 100 years the ocean pulls back…" =====
// r0: behind the crowd at the rail, sunset, hero foreground right
shot(R(0), (t, d) => ({ preset: 'ocDawn', oc: { sea: 22 }, ...NF, cam: push(t, d, [OQX - 0.6, TOP + 2.9, -6.4], [OQX - 0.4, TOP + 2.8, -5.6]), look: [OQX + 1.5, TOP - 0.4, 30], fov: 55,
  actors: [MI(OQX + 1.1, TOP, -4.3, { expr: 'joy', headTilt: 6 }, t, { props: SAT }), ...RAILF(OQX - 7, OQX + 9, 18, 3, t, { exprs: ['smile', 'joy', 'calm'] }), ...PROM(OQX - 7, OQX + 9, 12, 3, t, { exprs: ['joy', 'smile'] })] }));
// r2: higher, along the promenade — lamp, bench, crowd lining the rail
shot(R(2.0), (t, d) => ({ preset: 'ocDawn', oc: { sea: wav(t, d, 21, 14) }, ...NF, cam: push(t, d, [OQX - 10, TOP + 4.2, -6.5], [OQX - 7, TOP + 4.0, -6.0]), look: [OQX + 20, TOP - 1, 3], fov: 55,
  actors: [...RAILF(OQX - 8, OQX + 34, 46, 7, t, { exprs: ['smile', 'joy', 'shock'] }), ...PROM(OQX - 6, OQX + 34, 30, 7, t, { exprs: ['joy', 'smile'] })] }));
// r3: crane out over the rail, looking down the cliff line, sea draining
shot(R(3.0), (t, d) => ({ preset: 'ocDawn', oc: { sea: wav(t, d, 12, 0.2), edge: wav(t, d, 60, 200) }, ...NF, cam: push(t, d, [OQX - 6, TOP + 6, 3.5], [OQX - 6, TOP + 9, 6]), look: [OQX + 30, TOP - 10, 3], fov: 58,
  actors: RAILF(OQX - 6, OQX + 30, 40, 9, t, { exprs: ['shock', 'joy'], R: 'point' }) }));
// r4: low over the water as it pulls away
shot(R(4.0), (t, d) => ({ preset: 'ocDawn', oc: { sea: 0.15, edge: wav(t, d, 90, 320) }, ...NF, cam: push(t, d, [OQX + 6, 6, 50], [OQX + 6, 4, 70]), look: [OQX + 6, 0, 260], fov: 55, actors: [] }));
// r5: from the seabed — town on top of tall cliffs, ladders hanging
shot(R(5.0), (t, d) => ({ preset: 'ocDawn', oc: { sea: 0.15, edge: 500 }, ...NF, cam: push(t, d, [OQX + 22, 3, 46], [OQX + 18, 4, 40]), look: [OQX - 4, 22, 0], fov: 55, actors: [] }));
shot(R(5.5), (t, d) => ({ preset: 'ocDawn', oc: { sea: 0.15, edge: 500 }, ...NF, cam: push(t, d, [LADX(0) + 5, 8, 15], [LADX(0) + 4, 6, 13]), look: [LADX(0), 14, 1], fov: 55, actors: [] }));
// r6: hero steps off the ladder onto the shells (camera low on the sand)
shot(R(6.0), (t, d) => ({ preset: 'ocDawn', oc: { sea: 0.15, edge: 500 }, ...NF, cam: push(t, d, [LADX(0) + 1.6, 0.6, LADZ(LADX(0), 0) + 4.6], [LADX(0) + 1.3, 0.55, LADZ(LADX(0), 0) + 3.6]), look: [LADX(0), 1.3, LADZ(LADX(0), 0)], fov: 55,
  actors: [MI(LADX(0) + 0.1 + Math.max(0, t - 0.7) * 0.5, Math.max(0, 0.9 - t * 1.0), LADZ(LADX(0), 0.5) + 0.35 + Math.max(0, t - 0.7) * 0.9, { expr: 'joy', L: t < 0.8 ? 'up' : 'down', R: t < 0.8 ? 'up' : 'wave', step: t > 0.8 ? t * 3 : undefined, stride: 8 }, t, { props: SAT })] }));

// ===== 7.5–11  the night before: ladders tied to the rail =====
shot(R(7.5), (t, d) => ({ preset: 'ocNight', oc: { sea: 23 }, ...NF, cam: push(t, d, [LADX(0) - 6, TOP + 4.5, -6.5], [LADX(0) - 4.5, TOP + 4.3, -6.0]), look: [LADX(0) + 2, TOP, -0.5], fov: 55,
  actors: [A('oT8', LADX(0) - 0.6, TOP - 0.45, -0.9, { expr: 'smile', L: 'reach', R: 'reach' }, t), A('oT4', LADX(1) + 0.6, TOP - 0.45, -0.9, { expr: 'calm', L: 'reach', R: 'reach' }, t), A('oT1', LADX(0) + 3.6, TOP, -1.8, { expr: 'smile', R: 'wave' }, t),
    A('oT3', LADX(-1) + 0.8, TOP - 0.45, -0.9, { expr: 'joy', L: 'reach', R: 'reach' }, t), A('oT9', LADX(0) + 5, TOP, -2.4, { expr: 'joy' }, t, { s: KS }), A('oT7', LADX(1) - 1.5, TOP, -2.8, { expr: 'smile', R: 'point' }, t), A('oT5', LADX(-1) - 1, TOP, -2.2, { expr: 'calm' }, t)] }));
// r9: looking straight down the cliff face, sea still in
shot(R(9.0), (t, d) => ({ preset: 'ocNight', oc: { sea: 14 }, ...NF, cam: push(t, d, [OQX + 6, TOP + 18, 16], [OQX + 4, TOP + 19, 15]), look: [OQX - 2, 2, 1], fov: 60,
  actors: [onLad(0, TOP - 4, 'oT3', {}, t), onLad(1, TOP - 7, 'oT8', {}, t)] }));
// r9.5: aerial along the cliff line — sea left, ladders, town on top
shot(R(9.5), (t, d) => ({ preset: 'ocNight', oc: { sea: 14 }, ...NF, cam: push(t, d, [OQX - 30, TOP + 18, 42], [OQX - 18, TOP + 18, 40]), look: [OQX + 70, TOP - 8, -4], fov: 55, actors: [] }));
// ===== 11–14  at sunrise the water just leaves =====
shot(R(11.0), (t, d) => ({ preset: 'ocDawn', oc: { sea: wav(t, d, 0.9, 0.14), edge: 400 }, ...NF, cam: push(t, d, [OQX + 6, 7, 38], [OQX + 6, 6.5, 40]), look: [OQX + 6, 0, 44], fov: 55, actors: [] }));
shot(R(12.0), (t, d) => ({ preset: 'ocDawn', oc: { sea: 0.15, edge: wav(t, d, 80, 1900) }, ...NF, cam: push(t, d, [OQX - 8, 1.3, 60], [OQX - 8, 1.3, 70]), look: [OQX - 8, 1.6, 600], fov: 55, actors: [] }));

// ===== 14–22.5  people between shipwrecks, coral, Finch's chest =====
shot(R(14.0), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [WX - 24, 1.7, WZ + 22], [WX - 23, 1.7, WZ + 20]), look: [WX - 6, 5, WZ - 40], fov: 58,
  actors: SEA(WX - 22, WZ - 8, 30, 34, 30, 2, t, { walk: true, exprs: ['smile', 'joy', 'smile', 'shock'] }) }));
shot(R(16.0), (t, d) => ({ preset: 'ocDay', oc: { glow: 0.3 }, ...NF, cam: push(t, d, [OQX + 50, 9, 70], [OQX + 51, 8.5, 72]), look: [OQX + 53, 2, 82], fov: 58,
  actors: [A('oT6', OQX + 51.6, 2.2, 77.5, { expr: 'joy', L: 'up', R: 'up' }, t, { s: KS }), A('oT10', OQX + 56.5, 1.2, 78.4, { expr: 'joy', R: 'up' }, t, { s: KS }), A('oT9', OQX + 47.5, 0, 77, { expr: 'smile', R: 'point' }, t, { s: KS }), A('oT2', OQX + 54, 0, 76, { expr: 'joy', L: 'up', R: 'reach' }, t, { s: KS })] }));
shot(R(17.0), (t, d) => ({ preset: 'ocDay', oc: { glow: 0.3 }, ...NF, cam: push(t, d, [OQX + 51, 5.5, 64], [OQX + 51, 5.2, 66]), look: [OQX + 51, 4, 78], fov: 58,
  actors: [A('oT6', OQX + 45.8, 5.2, 77.2, { expr: 'joy', L: 'up', R: 'wave' }, t, { s: KS }), A('oT10', OQX + 51.6, 2.2, 77.5, { expr: 'joy', L: 'up', R: 'up' }, t, { s: KS }), A('oT9', OQX + 56.5, 1.2, 78.4, { expr: 'joy', R: 'wave' }, t, { s: KS }), A('oT2', OQX + 49, 0, 80, { expr: 'smile', R: 'point' }, t, { s: KS })] }));
// r18.5: inside the whale ribs, Finch digging far off
shot(R(18.5), (t, d) => ({ preset: 'ocDay', oc: { lid: 0 }, ...NF, cam: push(t, d, [CHX + 4, 2.2, CHZ + 16], [CHX + 3, 2.0, CHZ + 13]), look: [CHX, 0.8, CHZ], fov: 55,
  actors: [A('oFinch', CHX - 1.0, 0, CHZ - 0.1, { expr: 'stern', L: 'reach', R: 'reach', tilt: 10 }, t)] }));
shot(R(19.5), (t, d) => ({ preset: 'ocDay', oc: { lid: wav(t, d, 0, 1.9) }, ...NF, cam: push(t, d, [CHX + 0.9, 0.9, CHZ + 2.6], [CHX + 0.7, 0.85, CHZ + 2.2]), look: [CHX - 0.4, 0.9, CHZ], fov: 55,
  actors: [A('oFinch', CHX - 1.0, 0, CHZ - 0.1, { expr: t < 0.6 ? 'shock' : 'joy', L: 'reach', R: 'reach' }, t)] }));
shot(R(20.5), (t, d) => ({ preset: 'ocDay', oc: { lid: 1.9 }, ...NF, cam: push(t, d, [CHX + 0.3, 1.7, CHZ + 1.3], [CHX + 0.25, 1.5, CHZ + 1.0]), look: [CHX, 0.55, CHZ - 0.05], fov: 50, actors: [] }));
shot(R(21.5), (t, d) => ({ preset: 'ocDay', oc: { lid: 1.9 }, ...NF, cam: push(t, d, [CHX - 0.6, 1.5, CHZ + 2.4], [CHX - 0.65, 1.5, CHZ + 2.0]), look: [CHX - 1.0, 1.35, CHZ - 0.1], fov: 50,
  actors: [A('oFinch', CHX - 1.0, 0, CHZ - 0.1, { expr: 'laugh', L: 'up', R: 'belly', tilt: Math.sin(t * 9) * 3 }, t), ...SEA(CHX + 2, CHZ + 9, 8, 3, 3, 6, t, { exprs: ['smile'] })] }));

// ===== 22.5–27.5  the one rule: the sign =====
shot(R(22.5), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [SIGNX, TOP + 1.7, -10.5], [SIGNX, TOP + 1.8, -9.0]), look: [SIGNX, TOP + 2.0, -2.2], fov: 52,
  actors: [...crowd(line(SIGNX - 9, SIGNX - 2.6, -1.4, 5, 0.6, 31), TOP, t, { exprs: ['smile', 'joy'] }, 31), ...crowd(line(SIGNX + 2.6, SIGNX + 9, -1.4, 5, 0.6, 33), TOP, t, { exprs: ['smile', 'joy'] }, 33)] }));
shot(R(24.0), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [SIGNX - 0.3, TOP + 2.3, -7.2], [SIGNX, TOP + 2.2, -4.9]), look: [SIGNX, TOP + 2.3, -2.2], fov: 52, actors: [] }));
shot(R(26.0), (t, d) => ({ preset: 'ocDay', oc: { sky: 'dawn' }, ...NF, cam: push(t, d, [SIGNX, TOP + 3.0, -5.6], [SIGNX, TOP + 7.0, -5.0]), look: [SIGNX, 2, 220], fov: 55, actors: [] }));

// ===== 27.5–33  seagulls flew inland =====
shot(R(27.5), (t, d) => ({ preset: 'ocDawn', oc: { gulls: { t0: R(27.5),  x: OQX + 4, y: TOP + 17, z: -32, dx: 0.4, dy: 0.2, dz: -7, n: 22, spread: 18, s: 2.6 } }, ...NF, cam: push(t, d, [OQX, TOP + 15, -24], [OQX, TOP + 19, -26]), look: [OQX + 8, TOP + 4, -60], fov: 58, actors: [] }));
shot(R(29.0), (t, d) => ({ preset: 'ocDawn', oc: { gulls: { t0: R(29.0),  x: OQX, y: TOP + 26, z: -40, dx: 0.3, dy: 0.2, dz: -7, n: 46, spread: 30 } }, ...NF, cam: push(t, d, [OQX, TOP + 14, -20], [OQX, TOP + 14.5, -21]), look: [OQX, TOP + 26, -40], fov: 62, actors: [] }));
shot(R(30.5), (t, d) => ({ preset: 'ocDawn', oc: { gulls: { t0: R(30.5),  x: OQX + 3, y: TOP + 16, z: -8, dx: 0, dy: 0, dz: -7, n: 20, spread: 18 } }, ...NF, cam: push(t, d, [OQX + 3.2, TOP + 1.0, -2.2], [OQX + 3.2, TOP + 1.1, -2.8]), look: [OQX + 2.6, TOP + 5.5, -12], fov: 58,
  actors: [A('oT8', OQX + 2.2, TOP, -6.2, { expr: 'shock', headTilt: -10, R: 'point' }, t), A('oT5', OQX + 3.8, TOP, -6.7, { expr: 'shock', headTilt: -8 }, t)] }));
shot(R(31.5), (t, d) => ({ preset: 'ocDawn', oc: { sea: 0.15, edge: 60 }, ...NF, cam: push(t, d, [OQX + 6, 1.4, 26], [OQX + 6, 1.3, 29]), look: [OQX + 6, 0.5, 60], fov: 52, actors: [] }));

// ===== 33–42  Milo and his shells =====
shot(R(33.0), (t, d) => ({ preset: 'ocRoom', ...NF, cam: push(t, d, [ORM + 0.35, 1.45, 1.05], [ORM + 0.3, 1.42, 0.9]), look: [ORM - 0.2, 1.25, 0], fov: 50,
  actors: [MI(ORM - 0.2, 0, 0, { expr: 'joy', R: 'lift' }, t, { props: [{ kind: 'shell', hand: 1, s: 1.2 }] })] }));
shot(R(34.0), (t, d) => ({ preset: 'ocRoom', ...NF, cam: push(t, d, [ORM + 2.4, 3.0, 2.8], [ORM + 3.0, 3.3, 3.4]), look: [ORM - 1.2, 0.8, -2.0], fov: 62,
  actors: [MI(ORM - 0.2, 0, 0, { expr: 'joy', R: 'lift' }, t, { props: [{ kind: 'shell', hand: 1, s: 1.2 }] })] }));
shot(R(36.0), (t, d) => ({ preset: 'ocRoom', oc: { rings: t > 1.6 ? [[ORM - 0.48, 1.25, 0.15, 0.08, 0.3]] : undefined }, ...NF, cam: push(t, d, [ORM - 0.1, 1.3, 1.0], [ORM - 0.15, 1.28, 0.8]), look: [ORM - 0.2, 1.22, 0], fov: 46,
  actors: [MI(ORM - 0.2, 0, 0, { expr: t > 1.2 ? 'joy' : 'calm', R: { to: [430, 300] }, headTilt: 8 }, t, { props: [{ kind: 'shell', hand: 1, s: 1.3, rot: -0.6 }] })] }));
shot(R(39.0), (t, d) => ({ preset: 'ocRoom', ...NF, cam: push(t, d, [ORM - 2.6, 2.0, -1.6], [ORM - 0.8, 2.0, -1.6]), look: [ORM - 1.4, 1.9, -3.8], fov: 52, actors: [] }));
shot(R(40.0), (t, d) => ({ preset: 'ocDay', oc: { sea: 0.15, edge: 60 }, ...NF, cam: push(t, d, [OQX + 3.4, 1.6, 27.6], [OQX + 3.4, 1.55, 26.8]), look: [OQX + 3.4, 1.0, 19], fov: 52,
  actors: [A('oT2', OQX + 1.6, 0, 19.4, { expr: 'mock', L: 'belly', R: 'point', tilt: 6 }, t, { s: KS }), A('oT6', OQX + 2.6, 0, 19.0, { expr: 'mockWink', L: 'belly', R: 'thumb' }, t, { s: KS }), A('oT10', OQX + 3.6, 0, 19.3, { expr: 'laugh', L: 'belly', R: 'belly' }, t, { s: KS }), MI(OQX + 5.1, 0, 19.8, { expr: 'sad', R: 'lift' }, t, { props: [{ kind: 'shell', hand: 1 }, ...SAT] })] }));
shot(R(41.5), (t, d) => ({ preset: 'ocDay', oc: { sea: 0.15, edge: 60 }, ...NF, cam: push(t, d, [OQX + 5.7, 1.0, 21.9], [OQX + 5.6, 1.0, 21.5]), look: [OQX + 5.1, 1.0, 19.8], fov: 50,
  actors: [MI(OQX + 5.1, 0, 19.8, { expr: 'sad', R: 'lift' }, t, { props: [{ kind: 'shell', hand: 1 }, ...SAT] })] }));

// ===== 42.5–49.5  Grandpa's conch + the Low Tide picture =====
shot(R(42.5), (t, d) => ({ preset: 'ocRoom', ...NF, cam: push(t, d, [ORM + 0.2, 1.5, 1.6], [ORM + 0.25, 1.5, 1.35]), look: [ORM + 0.7, 1.3, -0.1], fov: 52,
  actors: [MI(ORM + 0.35, 0, 0, { expr: 'shock', L: 'reach', R: 'reach' }, t), GP(ORM + 1.1, 0, -0.2, { expr: 'smile', R: 'reach' }, t, { props: [{ kind: 'conch', hand: 1, s: 1.1 }] })] }));
shot(R(43.5), (t, d) => ({ preset: 'ocRoom', ...NF, cam: push(t, d, [ORM - 1.6, 2.6, -2.4], [ORM + 0.2, 2.65, -2.4]), look: [ORM + 3.88, 2.7, -2.4], fov: 50, actors: [] }));
shot(R(46.0), (t, d) => ({ preset: 'ocRoom', ...NF, cam: push(t, d, [ORM - 0.15, 1.6, 1.3], [ORM + 0.0, 1.62, 1.1]), look: [ORM + 1.1, 1.65, -0.2], fov: 50,
  actors: [GP(ORM + 1.1, 0, -0.2, { expr: lip(R(46.0) + t, 'stern'), R: 'lift', talk: true }, t, { props: [{ kind: 'conch', hand: 1, s: 1.1 }] }), MI(ORM + 0.1, 0, 0.2, { expr: 'shock', L: 'belly', R: 'belly' }, t)] }));
shot(R(48.5), (t, d) => ({ preset: 'ocRoom', ...NF, cam: push(t, d, [ORM + 0.6, 1.4, 2.7], [ORM + 0.6, 1.4, 2.4]), look: [ORM + 0.6, 1.2, 0], fov: 52,
  actors: [MI(ORM + 0.1, 0, 0, { expr: 'joy', R: 'lift' }, t, { props: [{ kind: 'conch', hand: 1, s: 1.1 }] }), GP(ORM + 1.1, 0, -0.2, { expr: 'smile', L: 'belly' }, t)] }));

// ===== 49.5–58  at sunrise the whole town climbed down =====
shot(R(49.5), (t, d) => ({ preset: 'ocDawn', oc: { sea: 0.15, edge: 500 }, ...NF, cam: push(t, d, [OQX + 0.8, TOP + 1.4, 2.3], [OQX + 0.8, TOP + 1.4, 1.9]), look: [OQX + 0.7, TOP + 1.3, -1.5], fov: 50,
  actors: [MOM(OQX + 1.4, TOP, -1.2, { expr: 'smile', R: 'point' }, t), MI(OQX + 0.2, TOP, -1.0, { expr: 'joy' }, t, { props: SAT }), ...PROM(OQX - 5, OQX + 6, 8, 41, t, { exprs: ['joy', 'smile'] })] }));
shot(R(50.5), (t, d) => ({ preset: 'ocDay', oc: { sea: 0.15, edge: 500 }, ...NF, cam: push(t, d, [LADX(0) + 1.4, TOP + 3.6, 3.6], [LADX(0) + 1.2, TOP + 3.3, 3.0]), look: [LADX(0), TOP - 3, -3], fov: 58,
  actors: [onLad(0, TOP - 1.4 - t * 1.2, 'oT1', {}, t), onLad(0, TOP - 4.6 - t * 1.2, 'oT7', {}, t), A('oT5', LADX(0) - 0.4, TOP, -1.2, { expr: 'joy' }, t), A('oT9', LADX(0) + 0.6, TOP, -1.6, { expr: 'joy' }, t, { s: KS }), ...PROM(LADX(0) - 7, LADX(0) + 7, 14, 51, t, { exprs: ['joy', 'smile'] })] }));
shot(R(52.0), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [LADX(0) + 3, TOP - 7, 8], [LADX(0) + 2.6, TOP - 6, 7]), look: [LADX(0), TOP - 1, 0], fov: 58,
  actors: [onLad(0, TOP - 3, 'oT1', {}, t), onLad(0, TOP - 6.2, 'oT7', {}, t), onLad(1, TOP - 4.4, 'oT3', {}, t)] }));
shot(R(52.5), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [OQX - 46, TOP + 4, 34], [OQX - 40, TOP + 3, 33]), look: [OQX + 30, 12, 0], fov: 55,
  actors: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap((k, j) => [0, 1].map((q) => onLad(k, Math.max(0.3, OCH - 2 - ((t * 1.6 + j * 3.3 + q * 12) % (OCH - 2))), FOLK[(j * 2 + q) % FOLK.length], { expr: 'joy' }, t, 1.1))) }));
shot(R(53.5), (t, d) => ({ preset: 'ocDay', oc: { glow: 1 }, ...NF, cam: push(t, d, [OQX + 45.4, 1.3, 72.2], [OQX + 45.5, 1.3, 72.8]), look: [OQX + 46, 1.4, 77], fov: 55,
  actors: [MI(OQX + 45.6, 0, 75.0, { expr: 'joy', R: 'point' }, t, { props: SAT }), A('oT4', OQX + 46.8, 0, 75.6, { expr: 'joy' }, t)] }));
shot(R(54.0), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [OQX - 31, 0.9, 214], [OQX - 30.6, 0.9, 218]), look: [OQX - 29, 6.5, 236], fov: 64,
  actors: SEA(OQX - 30, 230, 7, 12, 9, 4, t, { walk: true, exprs: ['shock', 'joy', 'smile'], R: 'point' }) }));
shot(R(56.0), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [OQX + 16, 2.0, 866], [OQX + 12, 2.6, 872]), look: [OQX - 10, 7, 900], fov: 60, actors: [] }));

// ===== 58–68.5  three miles out, the shells sing =====
shot(R(58.0), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [MX + 0.6, 1.5, MZ - 8.2], [MX + 0.6, 1.5, MZ - 7.6]), look: [MX, 1.0, MZ - 3], fov: 52,
  actors: [MI(MX, 0, MZ - 5.6 + t * 0.7, { expr: 'smile', step: t * 3, stride: 10 }, t, { props: SAT })] }));
shot(R(58.5), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [MX + 0.6, 2.0, MZ - 9], [MX + 1, 14, MZ - 18]), look: [MX, 0, MZ + 4], fov: 55,
  actors: [MI(MX, 0, MZ - 4 + t * 0.6, { expr: 'smile', step: t * 3, stride: 10 }, t, { props: SAT, s: 1.1 })] }));
shot(R(61.0), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [MX + 1.0, 1.6, MZ + 1.6], [MX + 0.9, 1.5, MZ + 1.3]), look: [MX, 0.4, MZ], fov: 52,
  actors: [MI(MX, -0.25, MZ, { expr: 'smile', R: { to: [420, 760] } }, t, { props: [{ kind: 'shell', hand: 1, s: 1.2 }, ...SAT] })] }));
shot(R(61.5), (t, d) => ({ preset: 'ocDay', oc: { rings: t > 1.2 ? [[MX + 0.3, 1.0, MZ + 0.3, 0.1, 0.5]] : undefined }, ...NF, flash: Math.abs(t - 1.2) < 0.04 ? 0.25 : 0, cam: push(t, d, [MX + 0.3, 1.25, MZ + 1.5], [MX + 0.25, 1.2, MZ + 1.1]), look: [MX, 1.05, MZ], fov: 48,
  actors: [MI(MX, 0, MZ, { expr: t > 1.2 ? 'shock' : 'calm', R: 'lift' }, t, { props: [{ kind: 'shell', hand: 1, s: 1.3 }, ...SAT] })] }));
shot(R(63.5), (t, d) => ({ preset: 'ocDay', oc: { rings: [[MX + 0.3, 1.0, MZ + 0.3, 0.1, 0.5], ...[[MX - 2.5, MZ + 2], [MX + 2, MZ + 3], [MX - 3, MZ - 1]].slice(0, 1 + Math.floor(t * 2.6)).map(([x, z]) => [x, 0.25, z, 0.2, 1.2])] }, ...NF, cam: push(t, d, [MX + 2.2, 1.6, MZ + 3.2], [MX + 2.0, 1.7, MZ + 3.6]), look: [MX, 0.9, MZ], fov: 55,
  actors: [MI(MX, 0, MZ, { expr: 'shock', R: 'lift', headTilt: Math.sin(t * 4) * 10 }, t, { props: [{ kind: 'shell', hand: 1, s: 1.3 }, ...SAT] })] }));
shot(R(64.5), (t, d) => ({ preset: 'ocDay', oc: { rings: field(MX, MZ + 6, 50, 40, 16, 9).map(([x, z]) => [x, 0.3, z, 0.4, 3]) }, ...NF, cam: push(t, d, [MX + 3, 10, MZ - 14], [MX + 3, 11, MZ - 15]), look: [MX, 0, MZ + 4], fov: 58,
  actors: [MI(MX, 0, MZ, { expr: 'shock', R: 'lift' }, t)] }));
shot(R(65.5), (t, d) => ({ preset: 'ocDay', oc: { rings: field(MX - 10, MZ + 30, 50, 50, 18, 12).map(([x, z]) => [x, 0.3, z, 0.4, 3]) }, ...NF, cam: push(t, d, [MX - 10, 1.4, MZ + 4], [MX - 10, 1.3, MZ + 14]), look: [MX - 10, 0.6, MZ + 50], fov: 58, actors: [] }));
shot(R(67.0), (t, d) => ({ preset: 'ocDay', oc: { rings: [[MX + 0.3, 1.0, MZ + 0.3, 0.1, 0.5], [MX - 1.6, 0.3, MZ - 1, 0.3, 1.5], [MX + 2, 0.3, MZ + 1, 0.3, 1.5]] }, ...NF, cam: push(t, d, [MX + 0.1, 1.2, MZ + 1.5], [MX + 0.1, 1.2, MZ + 1.1]), look: [MX, 1.25, MZ], fov: 50,
  actors: [MI(MX, 0, MZ, { expr: 'shock', R: 'lift', headTilt: -6 }, t, { props: [{ kind: 'shell', hand: 1, s: 1.3 }, ...SAT] })] }));

// ===== 68.5–76  the horizon is rising — the wave =====
shot(R(68.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(2400, wav(t, d, 2, 7)) }, ...NF, cam: push(t, d, [MX + 0.25, 1.35, MZ - 1.0], [MX + 0.25, 1.35, MZ - 0.8]), look: [MX + 0.25, 2.0, MZ + 400], fov: 50,
  actors: [MI(MX, 0, MZ, { expr: 'shock' }, t)] }));
shot(R(70.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(wav(t, d, 2300, 1900), wav(t, d, 8, 34)) }, ...NF, cam: push(t, d, [MX + 4, 1.2, MZ + 5], [MX + 4, 1.2, MZ + 7]), look: [MX + 4, 3.5, 2200], fov: 34, actors: [] }));
// ===== 76–81.5  the whole town miles out; he screamed; nobody heard =====
shot(R(76.0), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [OQX - 22, 7, 122], [OQX - 22, 7.4, 119]), look: [OQX - 22, 0.5, 148], fov: 58,
  actors: SEA(OQX - 22, 148, 32, 20, 40, 5, t, { exprs: ['laugh', 'joy', 'smile', 'calm'], arms: [['belly', 'wave'], ['up', 'up'], ['down', 'point'], ['hip', 'thumb']] }) }));
shot(R(78.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1700, 38) }, shake: 0.008, ...NF, cam: push(t, d, [MX, 1.25, MZ - 2.0], [MX, 1.25, MZ - 1.7]), look: [MX, 1.25, MZ], fov: 50,
  actors: [MI(MX, 0, MZ, { expr: lip(R(78.5) + t, 'scream'), L: 'up', R: 'up', sweat: 1 }, t)] }));
shot(R(79.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1650, 39) }, ...NF, cam: push(t, d, [OQX - 22, 1.3, 141.5], [OQX - 22, 1.3, 142.3]), look: [OQX - 22, 1.4, 160], fov: 52,
  actors: SEA(OQX - 22, 147, 7, 2.5, 6, 8, t, { exprs: ['laugh', 'joy', 'smile'], arms: [['belly', 'wave'], ['up', 'up'], ['belly', 'belly']] }) }));

// ===== 80.5–88.5  the conch: up the mast to the crow's nest =====
shot(R(80.5), (t, d) => { const p = MAST(1); return { preset: 'ocDay', oc: { wave: WV(1620, 40) }, ...NF, cam: push(t, d, [p[0] - 6.5, p[1] + 1.6, SHZ - 6.5], [p[0] - 5.8, p[1] + 1.6, SHZ - 6.0]), look: [p[0] - 1.2, p[1] + 0.9, SHZ - 3.2], fov: 52,
  actors: [MI(p[0] - 1.2, p[1] + 0.2, SHZ - 3.2, { expr: 'stern', L: 'lift', R: 'lift' }, t, { props: [{ kind: 'conch', hand: 1, s: 1.3, rot: -0.2 }] })] }; });
shot(R(81.5), (t, d) => { const k = 4 + t * 4.2, p = MAST(k), b = MAST(-1); return { preset: 'ocDay', oc: { wave: WV(1600, 40) }, ...NF, cam: push(t, d, [b[0] - 7, b[1] + 1.5, SHZ - 9], [b[0] - 7.05, b[1] + 1.6, SHZ - 9.05]), look: MAST(12), fov: 62,
  actors: [MI(p[0] - 0.6, p[1] + 0.3, SHZ - 2.6, { expr: 'stern', L: 'up', R: 'reach', step: t * 4, stride: 6 }, t)] }; });
shot(R(84.0), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1560, 41) }, ...NF, cam: push(t, d, [NEST[0] + 2.4, NEST[1] + 2.4, SHZ - 7.5], [NEST[0] + 2.0, NEST[1] + 2.3, SHZ - 6.8]), look: [NEST[0], NEST[1] + 1.5, SHZ - 2.4], fov: 55,
  actors: [MI(NEST[0], NEST[1] + 0.7, SHZ - 2.4, { expr: 'calm', L: 'lift', R: { to: [380, 300] }, headTilt: -6 }, t, { props: [{ kind: 'conch', hand: 1, s: 1.2, rot: 0.4 }] })] }));
shot(R(86.12), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1540, 41), rings: [[NEST[0] + 0.6, NEST[1] + 2.0, SHZ - 2.4, 0.5, 7]] }, shake: 0.03, ...NF, cam: push(t, d, [NEST[0] + 3.5, NEST[1] + 2.6, SHZ - 10], [NEST[0] + 5, NEST[1] + 3, SHZ - 13]), look: [NEST[0], NEST[1] + 1.4, SHZ - 2.4], fov: 52,
  actors: [MI(NEST[0], NEST[1] + 0.7, SHZ - 2.4, { expr: 'rage', L: 'lift', R: { to: [380, 300] }, headTilt: -4 }, t, { props: [{ kind: 'conch', hand: 1, s: 1.3, rot: 0.6 }] }), popA('BWAAAAAAH!', t - 0.1, -0.3, GOLD)] }));

// ===== 88.5–100.5  it rolled like thunder; everyone ran =====
shot(R(88.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1500, 42), boom: { x: OQX - 6, z: SHZ, r: 40 + t * 180 } }, shake: 0.012, ...NF, cam: push(t, d, [OQX + 10, 1.4, 820], [OQX + 10, 1.4, 780]), look: [OQX - 10, 1, 700], fov: 60, actors: [] }));
shot(R(90.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1450, 42), boom: { x: OQX - 6, z: SHZ, r: 700 + t * 120 } }, ...NF, cam: push(t, d, [OQX - 22, 4, 128], [OQX - 22, 4, 126]), look: [OQX - 22, 1, 175], fov: 58,
  actors: SEA(OQX - 22, 150, 26, 14, 24, 8, t, { exprs: ['shock', 'terror'], ht: true }) }));
shot(R(91.5), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [OQX - 21.6, 1.55, 143.4], [OQX - 21.6, 1.55, 143.8]), look: [OQX - 21.8, 1.4, 146], fov: 52,
  actors: [A('oT7', OQX - 22.5, 0, 146, { expr: 'shock', headTilt: 10 }, t), A('oT1', OQX - 21.2, 0, 146.2, { expr: 'terror', headTilt: -8 }, t)] }));
shot(R(92.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1300, 44) }, ...NF, cam: push(t, d, [OQX - 22, 1.5, 150], [OQX - 22, 1.6, 152]), look: [OQX - 22, 8, 1300], fov: 40, actors: [] }));
shot(R(93.0), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1250, 44) }, ...NF, cam: push(t, d, [OQX - 22, 1.5, 128 - t * 3], [OQX - 22, 1.5, 125 - t * 3]), look: [OQX - 22, 3, 170], fov: 52,
  actors: SEA(OQX - 22, 138 - t * 6, 14, 10, 16, 1, t, { walk: true, sp: 7, stride: 20, exprs: ['terror', 'scream'], L: 'up', R: 'up' }) }));
shot(R(94.0), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1200, 44) }, ...NF, cam: push(t, d, [WX - 18, 1.1, WZ - 34 - t * 6], [WX - 18, 1.1, WZ - 40 - t * 6]), look: [WX - 12, 3, WZ], fov: 58,
  actors: SEA(WX - 16, WZ - 20 - t * 6, 18, 16, 24, 6, t, { walk: true, sp: 7, stride: 20, exprs: ['terror', 'scream'], L: 'up', R: 'up' }) }));
shot(R(96.0), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(1150, 45) }, ...NF, cam: push(t, d, [OQX + 1.4, 1.9, 103 - t * 4], [OQX + 1.2, 1.9, 101 - t * 4]), look: [OQX + 1, 3, 40], fov: 55,
  actors: [A('oT8', OQX + 0.2, 0, 98 - t * 4, { expr: 'terror', L: 'up', R: 'up', step: t * 6, stride: 20 }, t), A('oT6', OQX + 0.2, 1.55, 97.95 - t * 4, { expr: 'scream', L: 'up', R: 'up' }, t, { s: KS * 0.9 }),
    A('oT4', OQX + 2.2, 0, 96 - t * 4, { expr: 'scream', L: 'up', R: 'up', step: t * 6 + 1, stride: 20 }, t), A('oT9', OQX + 2.2, 1.55, 95.95 - t * 4, { expr: 'terror', L: 'up', R: 'up' }, t, { s: KS * 0.9 }),
    ...SEA(OQX + 1, 88 - t * 4, 18, 14, 18, 71, t, { walk: true, sp: 7, stride: 20, exprs: ['terror', 'scream'], L: 'up', R: 'up' })] }));
shot(R(98.0), (t, d) => ({ preset: 'ocDay', oc: {}, ...NF, cam: push(t, d, [LADX(1) + 2.2, TOP - 2, 8.5], [LADX(1) + 2.0, TOP - 2.5, 8.2]), look: [LADX(1) - 0.2, 9, LADZ(LADX(1), 9)], fov: 58,
  actors: [[1, 18, 'oT7'], [1, 11, 'oT5'], [1, 4, 'oT3'], [2, 15, 'oT7'], [2, 7, 'oT1'], [0, 13, 'oT5'], [0, 6, 'oT8'], [2, 1, 'oT4'], [1, 0.5, 'oT10']].map(([k, y0, w], i) => onLad(k, y0 + t * 3.0, w, { expr: i % 2 ? 'stern' : 'terror', step: t * 8 + i, stride: 8 }, t)) }));

// ===== 100.5–106  the wall of water =====
shot(R(100.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(wav(t, d, 520, 470), 46) }, shake: 0.012, ...NF, cam: push(t, d, [OQX + 4, 1.0, 330], [OQX + 4, 1.0, 338]), look: [OQX + 4, 18, 480], fov: 60, actors: [] }));
shot(R(101.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(wav(t, d, 430, 400), 46) }, ...NF, cam: push(t, d, [OQX + 70, 6, 330], [OQX + 64, 6, 336]), look: [OQX - 60, 18, 420], fov: 58, actors: [] }));
shot(R(103.0), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(wav(t, d, 360, 330), 46) }, ...NF, cam: push(t, d, [OQX + 4, 7, 300], [OQX + 4, 7, 305]), look: [OQX + 4, 24, 340], fov: 62, actors: [] }));
// ===== 106–116  down the mast, three miles, the ladder, Mom =====
shot(R(106.0), (t, d) => { const p = MAST(Math.max(1, 19 - t * 12)); return { preset: 'ocDay', oc: { wave: WV(1100, 46) }, ...NF, cam: [p[0] + 4, p[1] + 1.4, SHZ - 7], look: [p[0], p[1] + 0.6, SHZ], fov: 58,
  actors: [MI(p[0], p[1] - 0.3, SHZ - 1.6, { expr: 'terror', L: 'up', R: 'up' }, t)] }; });
shot(R(107.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(600, 46) }, shake: 0.01, ...NF, cam: push(t, d, [OQX - 31, 1.3, 226 - t * 7], [OQX - 31, 1.3, 222 - t * 7]), look: [OQX - 30, 1.4, 240], fov: 58,
  actors: [MI(OQX - 30, 0, 230 - t * 7, { expr: 'terror', L: 'up', R: 'up', step: t * 7, stride: 22, sweat: 1 }, t)] }));
shot(R(108.5), (t, d) => { const x = LADX(0), y = Math.min(3, Math.max(0, (t - 0.4) * 2.4)); return { preset: 'ocDay', oc: { wave: WV(200, 46) }, ...NF, cam: [x + 0.5, 5.2, LADZ(x, 5.2) + 1.6], look: [x, 0.6, LADZ(x, 0.6) + 0.4], fov: 55,
  actors: [MI(x, y, LADZ(x, y) + 0.4, { expr: 'terror', L: 'up', R: 'reach', step: t * 8, stride: 8 }, t)] }; });
shot(R(110.0), (t, d) => { const x = LADX(0), y = 6 + t * 5; return { preset: 'ocDay', oc: { wave: WV(wav(t, d, 120, 30), 46) }, shake: 0.02, ...NF, cam: [x + 0.4, y + 3.2, LADZ(x, y + 3.2) + 1.5], look: [x, y + 0.4, LADZ(x, y + 0.4) + 0.4], fov: 62,
  actors: [MI(x, y, LADZ(x, y) + 0.4, { expr: 'terror', L: 'up', R: 'up', headTilt: -14, step: t * 8, stride: 8 }, t)] }; });
shot(R(113.0), (t, d) => { const x = LADX(0), y = Math.min(OCH + 0.3, OCH - 1.6 + t * 1.3); return { preset: 'ocDay', oc: { wave: WV(14, 46) }, ...NF, cam: push(t, d, [x + 2.2, TOP + 3.0, 3.0], [x + 2.0, TOP + 2.9, 2.7]), look: [x, TOP + 0.4, -0.2], fov: 58,
  actors: [MOM(x - 0.1, TOP, -0.8, { expr: 'stern', L: 'reach', R: { to: [330, 700] }, tilt: 14 }, t), MI(x + 0.2, y - 0.3, 0.6, { expr: 'terror', L: 'up', R: 'up' }, t)] }; });
shot(R(114.5), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(10, 46) }, ...NF, cam: push(t, d, [LADX(0) + 0.35, TOP + 1.55, -2.7], [LADX(0) + 0.3, TOP + 1.55, -2.4]), look: [LADX(0) - 0.2, TOP + 1.5, -0.8], fov: 50,
  actors: [MOM(LADX(0) - 0.3, TOP, -0.9, { expr: lip(R(114.5) + t, 'stern'), L: 'belly', R: 'belly' }, t), MI(LADX(0) + 0.55, TOP, -1.6, { expr: 'terror', L: 'belly', R: 'belly' }, t)] }));

// ===== 116–123.5  the wave slammed into the cliffs. BOOM =====
shot(R(116.0), (t, d) => ({ preset: 'ocDay', oc: { wave: WV(Math.max(0, 8 - t * 7), 46) }, shake: 0.03, ...NF, cam: push(t, d, [LADX(0) + 0.4, TOP + 1.7, -4.6], [LADX(0) + 0.4, TOP + 1.7, -4.9]), look: [LADX(0) + 0.4, TOP + 6, 10], fov: 58,
  actors: [MOM(LADX(0) - 0.3, TOP, -1.0, { expr: 'terror', L: 'belly', R: 'up' }, t), MI(LADX(0) + 0.7, TOP, -1.1, { expr: 'terror', L: 'up', R: 'belly' }, t), ...RAILF(LADX(0) - 8, LADX(0) - 1.5, 6, 21, t, { exprs: ['terror'] }), ...RAILF(LADX(0) + 2, LADX(0) + 9, 6, 23, t, { exprs: ['terror'] })] }));
shot(R(117.0), (t, d) => ({ preset: 'ocDay', oc: { sea: 18, spray: t * 0.6 + 0.02 }, shake: 0.04, ...NF, cam: push(t, d, [LADX(0) + 1.5, TOP + 9, -6], [LADX(0) + 1.5, TOP + 10, -6.5]), look: [LADX(0), TOP + 2, 6], fov: 60,
  actors: [MOM(LADX(0) - 0.3, TOP, -1.0, { expr: 'terror', L: 'up', R: 'up' }, t), MI(LADX(0) + 0.7, TOP, -1.1, { expr: 'terror', L: 'up', R: 'up' }, t), ...RAILF(LADX(0) - 8, LADX(0) + 9, 12, 25, t, { exprs: ['terror'], L: 'up', R: 'up' })] }));
shot(R(118.0), (t, d) => ({ preset: 'ocDay', oc: { sea: 18, spray: 0.6 + t }, shake: 0.05 * Math.max(0, 1 - t), flash: t < 0.08 ? 0.5 : 0, ...NF, cam: push(t, d, [OQX, TOP + 34, 2], [OQX, TOP + 38, 3]), look: [OQX + 0.1, 0, 14], fov: 60, actors: [popA('BOOM!', t - 0.05, -0.3, WHT)] }));
shot(R(119.0), (t, d) => ({ preset: 'ocDay', oc: { sea: 18, spray: 1.6 + t }, ...NF, cam: push(t, d, [OQX - 30, TOP + 30, -60], [OQX - 28, TOP + 30, -62]), look: [OQX, TOP + 10, 0], fov: 58, actors: [] }));
shot(R(121.0), (t, d) => ({ preset: 'ocDay', oc: { sea: 18, spray: 3.6 + t, rain: 0.6 }, ...NF, cam: push(t, d, [OQX + 1.6, TOP + 4.2, -4.6], [OQX + 1.5, TOP + 4.0, -4.2]), look: [OQX + 0.5, TOP, -1], fov: 55,
  actors: [MOM(OQX + 1.2, TOP, -1.4, { expr: 'shock', L: 'belly', R: 'belly' }, t), MI(OQX + 0.2, TOP, -1.2, { expr: 'shock' }, t)] }));
shot(R(122.0), (t, d) => ({ preset: 'ocDay', oc: { sea: 18, rain: 1, rainbow: Math.min(1, t * 0.8) }, ...NF, cam: push(t, d, [OQX + 10, TOP + 15, -4], [OQX + 10, TOP + 16, -6]), look: [OQX, TOP + 10, -80], fov: 60, actors: [] }));

// ===== 123.5–128  every family, every kid, every grandma =====
const HUG = (x, grp, t, d) => ({ preset: 'ocDay', oc: { sea: 18, rain: 0.25 }, ...NF, cam: push(t, d, [x, TOP + 1.6, 2.6], [x, TOP + 1.6, 2.2]), look: [x, TOP + 1.2, -2], fov: 52, actors: grp });
shot(R(123.5), (t, d) => HUG(OQX + 0.7, [MI(OQX + 0.2, TOP, -1.2, { expr: 'shock', headTilt: Math.sin(t * 3) * 12 }, t), MOM(OQX + 1.2, TOP, -1.4, { expr: 'smile', L: 'belly', R: 'belly' }, t), A('oT4', OQX - 0.9, TOP, -1.6, { expr: 'joy' }, t), ...PROM(OQX - 4, OQX + 5, 8, 101, t, { exprs: ['joy', 'sob'] })], t, d));
shot(R(124.0), (t, d) => HUG(OQX - 6, [A('oT8', OQX - 6.8, TOP, -1.6, { expr: 'joy', L: 'reach', R: 'reach' }, t), A('oT5', OQX - 6.0, TOP, -1.5, { expr: 'sob', tears: 2, L: 'reach', R: 'reach' }, t), A('oT3', OQX - 5.2, TOP, -1.7, { expr: 'joy', L: 'reach' }, t), ...PROM(OQX - 10, OQX - 2, 7, 103, t, { exprs: ['joy', 'laugh'] })], t, d));
shot(R(125.0), (t, d) => HUG(OQX + 8, [A('oT6', OQX + 7.1, TOP, -1.4, { expr: 'joy', L: 'up', R: 'up' }, t, { s: KS }), A('oT10', OQX + 8.0, TOP, -1.3, { expr: 'laugh', L: 'up', R: 'wave' }, t, { s: KS }), A('oT2', OQX + 8.9, TOP, -1.5, { expr: 'joy', L: 'up', R: 'up' }, t, { s: KS }), ...PROM(OQX + 4, OQX + 12, 7, 105, t, { exprs: ['joy', 'laugh'] })], t, d));
shot(R(126.0), (t, d) => HUG(OQX + 14, [A('oT7', OQX + 13.4, TOP, -1.4, { expr: 'laugh', L: 'belly', R: 'wave' }, t), A('oFinch', OQX + 14.6, TOP, -1.5, { expr: 'joy', L: 'up', R: 'up' }, t), A('oT5', OQX + 15.6, TOP, -1.8, { expr: 'joy', R: 'wave' }, t), ...PROM(OQX + 10, OQX + 18, 7, 107, t, { exprs: ['joy', 'laugh'] })], t, d));
shot(R(127.0), (t, d) => ({ preset: 'ocDay', oc: { sea: 18, gulls: { t0: R(127.0),  x: OQX + 10, y: TOP + 10, z: 10, dx: 0.3, dy: 0, dz: 5, n: 10, spread: 20 } }, ...NF, cam: push(t, d, [OQX + 26, TOP + 10, 26], [OQX + 22, TOP + 12, 24]), look: [OQX, TOP - 4, -3], fov: 58,
  actors: [...RAILF(OQX - 20, OQX + 20, 44, 4, t, { exprs: ['joy', 'laugh'], L: 'up', R: 'up' }), ...PROM(OQX - 20, OQX + 20, 30, 4, t, { exprs: ['joy', 'laugh'], L: 'up', R: 'wave' })] }));

// ===== 128–end  the conch in the town hall =====
shot(R(128.0), (t, d) => ({ preset: 'ocHall', oc: { conch: { x: HALL, y: 3.5, z: -7.55, s: 1.4, ry: 0.3 } }, ...NF, cam: push(t, d, [HALL + 3.6, 2.0, 1.2], [HALL + 3.0, 2.0, 0.4]), look: [HALL + 0.6, 1.6, -3.2], fov: 55,
  actors: [GP(HALL + 1.4, 0, -2.6, { expr: 'smile', L: 'belly', R: 'point' }, t), MI(HALL + 0.5, 0, -2.4, { expr: 'joy' }, t), ...crowd([[HALL - 4.6, -3.2], [HALL - 2.6, -3.2], [HALL - 3.6, -0.8], [HALL - 1.6, -0.8], [HALL - 4.2, 1.6], [HALL - 2.2, 1.6]], 0.55, t, { exprs: ['smile', 'joy'] }, 111)] }));
shot(R(131.0), (t, d) => ({ preset: 'ocHall', oc: { conch: { x: HALL, y: 3.5, z: -7.55, s: 1.4, ry: 0.3 } }, ...NF, cam: push(t, d, [HALL - 3, 4.4, -3.6], [HALL - 2, 4.4, -3.6]), look: [HALL - 0.6, 4.4, -7.8], fov: 52, actors: [] }));
shot(R(131.5), (t, d) => ({ preset: 'ocHall', oc: { conch: { x: HALL, y: 3.5, z: -7.55, s: 1.4, ry: 0.3 }, rings: t > 3 ? [[HALL, 3.6, -7.3, 0.2, 0.8]] : undefined }, ...NF, cam: push(t, d, [HALL, 3.9, -1.2], [HALL, 4.2, -5.4]), look: [HALL, 4.05, -7.8], fov: 50, actors: [] }));
