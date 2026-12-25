// THE WOODEN MASK — shot plan
const NX = 300000; const SX = { S: 0, B: 200, D: 400, K: 600, C: 800, P: 1000, E: 1200, M: 1400, R: 1600, Y: 1800, V: 2000, F: 2200, H: 2400, O: 2600, U: 2800, X: 3000, I: 3200, Z: 3400 };
const W = (i) => WTS[Math.min(i, WTS.length - 1)];
let CS = 'S'; const at = (k) => (CS = k);
const A = (who, x, y, z, o, gt, yaw, s = 1) => B3(who, NX + SX[CS] + x, y, z, o, gt, { yaw, s });
const sh = (t0, fn) => shot(t0, (u, D) => { const S = fn(u, D, t0 + u); S.handheld = 0; S.nofit = true; return S; });
const ease = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const LQ = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const X = (p) => [NX + SX[CS] + p[0], p[1], p[2]];
const mv = (u, D, c0, c1, l0, l1) => { const k = ease(u / D); return { cam: X(LQ(c0, c1, k)), look: X(LQ(l0, l1, k)) }; };
const lip = (gt) => { const v = LIP[Math.round(gt * 30)]; return v === 2 ? 'O' : v === 1 ? 'o' : undefined; };
const cln = (v) => Math.max(0, Math.min(1, v));
const SAM = 'fSam', RICH = 'fRich', BEG = 'fBeg', OLD = 'fOld', OLDS = 'fOldSam', BUT = 'fBut', MAID = 'fMaid', MAID2 = 'fMaid2';
const MK = (kind, ex, x, y, z, ry = 0, rx = 0, s = 1, rz = 0) => [kind, ex, NX + SX[CS] + x, y, z, ry, rx, s, rz];
const WSPOT = [4.2, 2.4], WOLD = [7.2, -1.0];
