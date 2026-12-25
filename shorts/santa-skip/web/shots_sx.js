// WHY DID SANTA SKIP ONLY ONE HOUSE — shot plan
const XSANTA = 'xSanta';
const GI = (k, x, y, z, ry = 0, s = 1, rx = 0, rz = 0) => [k, ...X([x, y, z]), ry, s, rx, rz];
// sleigh path for night 1 (gt seconds): flies along +x over the street
const SL1 = (gt) => [-50 + gt * 7.0, 15 + Math.sin(gt * 1.3) * 0.5, 0.0 + Math.sin(gt * 0.6) * 0.8];
// team: sleigh pos p (set-local), heading +x; returns an + rein + sl entries
const TEAM = (p, gt, ry = 0, pitch = 0) => { const c = Math.cos(ry), s = Math.sin(ry); const off = (dx, dy, dz) => [p[0] + dx * c + dz * s, p[1] + dy, p[2] - dx * s + dz * c];
  const deer = [[3.3, 0.2, -0.6, 'deer'], [3.3, 0.2, 0.6, 'deer'], [5.4, 0.35, -0.6, 'deer'], [5.4, 0.35, 0.6, 'deer'], [7.5, 0.5, 0, 'deerR']];
  return { an: deer.map(([dx, dy, dz, k], i) => ({ k, p: X(off(dx, dy, dz)), ry: Math.PI / 2 + ry, rx: -0.15 + pitch, pose: 'run', ph: gt * 1.6 + i * 0.13, f: 1, s: 1.4, tailUp: 0.4 })),
    sl: [...X(p), ry, pitch, 0], rein: [X(off(2.9, 1.25, -0.6)), X(off(2.9, 1.25, 0.6))] }; };
const SANTA_IN = (p, ry, o, gt) => { const c = Math.cos(ry), s = Math.sin(ry); return A(XSANTA, p[0] - 0.85 * c, p[1] + 0.62, p[2] + 0.85 * s, { legs: 'sit', expr: 'joy', L: 'wheel', R: 'wheel', ...o }, gt, Math.PI / 2 + ry); };
const TRAIL = (fn, gt, n = 14, dt = 0.09) => [...Array(n)].map((_, i) => X(fn(gt - i * dt)));
