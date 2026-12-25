// ---------- paths ----------
const sstep = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const PATH = (K) => (gt) => { if (gt <= K[0][0]) return K[0][1].slice(); for (let i = 0; i < K.length - 1; i++) { const [t0, a] = K[i], [t1, b] = K[i + 1]; if (gt <= t1) { const k = sstep((gt - t0) / (t1 - t0)); return a.map((v, j) => v + (b[j] - v) * k); } } return K[K.length - 1][1].slice(); };
const PLIN = (K) => (gt) => { if (gt <= K[0][0]) return K[0][1].slice(); for (let i = 0; i < K.length - 1; i++) { const [t0, a] = K[i], [t1, b] = K[i + 1]; if (gt <= t1) { const k = (gt - t0) / (t1 - t0); return a.map((v, j) => v + (b[j] - v) * k); } } return K[K.length - 1][1].slice(); };
const HEAD = (fn, gt, def = 0) => { const a = fn(gt - 0.08), b = fn(gt + 0.08); const dx = b[0] - a[0], dz = b[2] - a[2]; return Math.hypot(dx, dz) < 0.02 ? def : Math.atan2(-dz, dx); };
// night 1: stops at -36, -24, -12, skips Leo (x 0), stops at 12
const N1X = PATH([[0, [-52]], [1.6, [-36]], [2.6, [-36]], [3.9, [-24]], [4.9, [-24]], [6.4, [-12]], [8.4, [-12]], [12.6, [-5]], [14.2, [6]], [15.2, [12]], [16.8, [12]], [20, [34]]]);
const SL1P = (gt) => [N1X(gt)[0], 11.6 + Math.sin(gt * 1.7) * 0.25, Math.sin(gt * 0.9) * 0.4];
const STOPS = [[-36, 1.6], [-24, 3.9], [-12, 6.4], [12, 15.2]];
const GOFF = [[2.0, -5.3, 1.9, 0], [-3.2, -5.8, 1.7, 3], [-2.2, -5.2, 1.2, 1], [-4.4, -6.4, 1.4, 2], [4.6, -5.0, 1.1, 7], [-4.7, -5.2, 1.0, 4]];
const DROPS = (gt) => { const out = []; STOPS.forEach(([hx, ts], si) => { for (const side of [-1, 1]) GOFF.forEach(([dx, dz, s, sty], j) => { const t0 = ts + 0.15 + j * 0.12 + (side > 0 ? 0.06 : 0); if (gt < t0) return; const k = Math.min(1, (gt - t0) / 1.0); const st = SL1P(t0), L = [hx + dx * side, 0, dz * -side * -1 * (side < 0 ? 1 : -1)];
    const lz = side < 0 ? dz : -dz; const x = st[0] + (hx + dx - st[0]) * k, z = st[2] + (lz - st[2]) * k, y = (st[1] - 0.4) * (1 - k * k) + (k >= 1 ? Math.max(0, Math.sin((gt - t0 - 1.0) * 14) * 0.15 * Math.exp(-(gt - t0 - 1) * 6)) : 0);
    out.push(GI((sty + si * 3 + (side > 0 ? 5 : 0)) % 10, x, y, z, (1 - k) * 7 + j, s, (1 - k) * 4, (1 - k) * 3)); }); }); return out; };
const MORNG = (() => { const out = []; for (let i = -3; i <= 3; i++) for (const side of [-1, 1]) { if (i === 0 && side < 0) continue; GOFF.forEach(([dx, dz, s, sty], j) => out.push(GI((sty + i * 3 + (side > 0 ? 5 : 0) + 30) % 10, i * 12 + dx, 0, side < 0 ? dz : -dz, j * 0.7, s))); } return out; })();
const T1 = (gt, o = {}) => { const p = SL1P(gt); const ry = HEAD(SL1P, gt, 0) * 0.3; const T = TEAM(p, gt, ry); return { an: T.an, xm: { sl: T.sl, rein: T.rein, trail: TRAIL(SL1P, gt, 16, 0.08), ...o }, actors: [SANTA_IN(p, ry, { expr: 'joy', L: 'wheel', R: 'wheel', ...(o.santa || {}) }, gt)] }; };
const LEOW = (o, gt, yaw = 0) => A('xLeoP', 0.4, 3.3, -9.55, { expr: 'cry', tears: 1, ...o }, gt, yaw, 0.75);
// night 2: back down the street, turn and land on Leo's ridge (heading -z)
const SL2P = PATH([[32.0, [-70, 22, 1]], [33.75, [-34, 12.5, 0.5]], [35.4, [-9, 12.5, 0.5]], [36.1, [-1.6, 13.8, -4.5]], [36.8, [0, 13.75, -10.9]]]);
const T2 = (gt, o = {}) => { const p = SL2P(gt); const ry = gt > 36.7 ? Math.PI / 2 : HEAD(SL2P, gt, Math.PI / 2); const land = gt > 36.75; const T = TEAM(p, gt, ry); if (land) T.an.forEach((a, i) => { a.pose = 'stand'; a.rx = 0; a.p[1] = 13.72; }); return { an: T.an, xm: { sl: T.sl, rein: T.rein, trail: land ? [] : TRAIL(SL2P, gt, 16, 0.08), ...o }, actors: o.noSanta ? [] : [SANTA_IN(p, ry, { expr: 'joy', L: 'wheel', R: 'wheel', ...(o.santa || {}) }, gt)] }; };
// night 3: launch from the roof with Leo, over the town to the edge
const SL3P = PATH([[48.68, [0, 13.75, -10.9]], [49.9, [0, 17, -17]], [51.2, [9, 21, -24]], [52.2, [22, 24, -30]], [53.8, [48, 22, -42]], [55.2, [78, 14, -52]]]);
const SL4P = (gt) => { const a = (gt - 61) * 0.32 + 0.6; return [Math.sin(a) * 34, 26, -14 + Math.cos(a) * 34]; };
const T3 = (fn, gt, o = {}) => { const p = fn(gt); const ry = HEAD(fn, gt, Math.PI / 2); const T = TEAM(p, gt, ry, o.pitch || 0); const c = Math.cos(ry), s = Math.sin(ry); const off = (dx, dy, dz) => [p[0] + dx * c + dz * s, p[1] + dy, p[2] - dx * s + dz * c];
  const lp = off(-0.85, 0.66, 0.33), sp = off(-0.85, 0.62, -0.3); return { p, ry, off, an: T.an, xm: { sl: T.sl, rein: T.rein, trail: TRAIL(fn, gt, 18, 0.08) },
    actors: [A(XSANTA, sp[0], sp[1], sp[2], { legs: 'sit', expr: o.sE || 'laugh', L: 'hip', R: o.sR || 'point', talk: o.sTalk }, gt, Math.PI / 2 + ry), A('xLeoF', lp[0], lp[1], lp[2], { legs: 'sit', expr: o.lE || 'joy', L: 'wheel', R: o.lR || 'wheel' }, gt, Math.PI / 2 + ry, 0.72)] }; };
const KIDS_M = (gt, extra = []) => [A('xK1', -7.5, 0, -2.2, { expr: 'joy', L: 'reach', R: 'reach', props: ['gift1'] }, gt, 0.6, 0.7), A('xK2', -5.6, 0, 1.6, { expr: 'laugh', L: 'up', R: 'reach', props: ['gift2'] }, gt + 0.4, 2.4, 0.68), A('xK3', 5.0, 0, -1.8, { expr: 'joy', L: 'reach', R: 'reach', props: ['gift3'] }, gt + 0.8, -0.6, 0.7),
  A('xK4', 7.4, 0, 1.4, { expr: 'joy', L: 'up', R: 'up' }, gt + 1.1, -2.2, 0.66), A('xK5', -14, 0, 0.5, { expr: 'laugh', L: 'reach', R: 'reach', props: ['gift4'] }, gt, 1.4, 0.7), ...extra];
// =============== L1 "On Christmas Eve, Santa's sleigh stopped at every house on Maple Lane. Every single one."
// hook: over Leo's shoulder through his window, the glowing sleigh sweeps past to the neighbours
sh(0, (u, D, gt) => { at('X'); const HP = SL1P; const p = HP(gt); const T = TEAM(p, gt, 0); return { nofit: true, preset: 'xmN', cam: X([p[0] + 2.2 - u * 0.8, p[1] + 0.6 + u * 0.3, p[2] + 3.3]), look: X([p[0] + 0.3, p[1] - 0.2, p[2]]), fov: 62, an: T.an, xm: { sl: T.sl, rein: T.rein, trail: TRAIL(HP, gt, 16, 0.08) },
  gifts: [GI(2, p[0] - 0.4, p[1] - 0.6 - u * 3, p[2] + 0.6, u * 6, 0.9, u * 3), GI(3, p[0] - 1.2, p[1] - 1.4 - u * 3, p[2] - 0.5, u * 5, 0.8, u * 2), GI(5, p[0] + 0.2, p[1] - 2.2 - u * 3, p[2] + 0.2, u * 4, 0.7, u * 2)], actors: [SANTA_IN(p, 0, { expr: 'laugh', R: 'wave' }, gt)] }; });
sh(W(3), (u, D, gt) => { at('X'); const p = SL1P(gt); return { nofit: true, preset: 'xmN', cam: X([p[0] + 3.2 - u * 0.6, p[1] + 1.3, p[2] + 3.4]), look: X([p[0] - 0.2, p[1] + 1.0, p[2]]), fov: 58, ...T1(gt) }; });
sh(W(5), (u, D, gt) => { at('X'); const p = SL1P(gt); return { nofit: true, preset: 'xmN', cam: X([p[0] + 5.5, p[1] + 1.8, p[2] + 6.5]), look: X([p[0] + 3.2, p[1] + 0.8, p[2]]), fov: 56, ...T1(gt) }; });
sh(W(7), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [-24, 7.5, 2.6], [-25.5, 8.0, 2.4], [-36, 10.5, -1], [-35, 10.6, -1]), fov: 62, gifts: DROPS(gt), ...T1(gt) }));
sh(W(10), (u, D, gt) => { at('X'); const p = SL1P(gt); return { nofit: true, preset: 'xmN', cam: X([p[0] - 4.5, p[1] + 2.2, 3.8]), look: X([p[0] + 1, p[1] - 0.5, -2]), fov: 60, gifts: DROPS(gt), ...T1(gt) }; });
sh(W(12), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [-21, 2.2, 0.5], [-21.4, 2.1, 0.2], [-24, 1.2, -6.5], [-24.2, 1.1, -6.5]), fov: 58, gifts: DROPS(gt), ...T1(gt) }));
// =============== L2 "Gifts fell from the sky. Big ones. Gold ones. Shiny ones."
sh(W(15), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [-9.5, 3.5, 1.5], [-9.8, 3.4, 1.3], [-12, 8, -2], [-12, 7, -2.5]), fov: 70, gifts: DROPS(gt), ...T1(gt) }));
sh(W(20), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [-10.5, 2.0, -1.0], [-10.7, 1.9, -1.2], [-11.5, 4.5, -5], [-11.5, 3.0, -5.2]), fov: 64, gifts: DROPS(gt), ...T1(gt) }));
sh(W(22), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [-14.5, 3.0, -2.6], [-14.6, 2.9, -2.7], [-15, 0.7, -5.8], [-15, 0.7, -5.8]), fov: 58, gifts: DROPS(gt), ...T1(gt) }));
sh(W(24), (u, D, gt) => { at('X'); const p = SL1P(gt); return { nofit: true, preset: 'xmN', cam: X([p[0] + 1.8, p[1] + 1.4, p[2] + 3.6]), look: X([p[0] - 0.7, p[1] + 1.1, p[2]]), fov: 54, gifts: DROPS(gt), ...T1(gt, { santa: { expr: 'laugh', L: 'up', R: 'wave', props: ['gift5'] } }) }; });
// =============== L3 "Every window lit up. Every kid screamed with joy."
sh(W(26), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [-24, 2.0, -1.0], [-24, 2.6, -1.6], [-24, 5.5, -9], [-24, 6.2, -9]), fov: 64, gifts: DROPS(gt), ...T1(gt) }));
sh(W(30), (u, D, gt) => { at('X'); const J = (i) => Math.abs(Math.sin(gt * 7 + i * 1.3)) * 0.28; return { nofit: true, preset: 'xmN', ...mv(u, D, [-23.9, 1.35, -4.4], [-24.0, 1.3, -4.7], [-24.3, 1.0, -6.8], [-24.3, 1.0, -6.8]), fov: 58, gifts: DROPS(gt), ...T1(gt),
  actors: [A('xK1', -25.3, 0.35 + J(0), -7.0, { expr: 'joy', L: 'up', R: 'up' }, gt, 0.3, 0.68), A('xK2', -24.1, 0.35 + J(1), -6.8, { expr: 'laugh', L: 'up', R: 'wave' }, gt, 0.1, 0.66), A('xK3', -22.8, J(2), -5.7, { expr: 'joy', L: 'reach', R: 'reach', props: ['gift3'] }, gt, -0.3, 0.68)] }; });
sh(W(34) - 0.5, (u, D, gt) => { at('X'); const J = (i) => Math.abs(Math.sin(gt * 7 + i * 1.3)) * 0.25; return { nofit: true, preset: 'xmN', ...mv(u, D, [-35.7, 1.5, 3.2], [-35.75, 1.45, 3.4], [-36.2, 1.0, 5.9], [-36.2, 1.0, 5.9]), fov: 58, gifts: DROPS(gt),
  actors: [A('xK4', -36.9, J(0), 5.8, { expr: 'joy', L: 'reach', R: 'reach', props: ['gift6'] }, gt, Math.PI - 0.3, 0.66), A('xK5', -35.5, J(1), 5.5, { expr: 'laugh', L: 'up', R: 'up' }, gt, Math.PI + 0.4, 0.7)] }; });
// =============== L4 "But one house, Santa skipped. Leo's."
sh(W(35), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [0.4, 2.0, 4.2], [0.2, 2.3, 4.0], [0, 7.5, -9], [0, 8, -9]), fov: 70, gifts: DROPS(gt), ...T1(gt) }));
sh(W(38), (u, D, gt) => { at('X'); const p = SL1P(gt); return { nofit: true, preset: 'xmN', cam: X([p[0] + 2.4, p[1] + 1.0, p[2] - 3.0]), look: X([p[0] - 0.6, p[1] + 1.05, p[2]]), fov: 52, gifts: DROPS(gt), ...T1(gt, { santa: { expr: 'smug', L: 'wheel', R: 'wheel' } }) }; });
sh(W(40), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [0.55, 4.75, -4.6], [0.45, 4.7, -7.1], [0.4, 4.6, -9.6], [0.4, 4.55, -9.6]), fov: 46, gifts: DROPS(gt), ...T1(gt), actors: [LEOW({ expr: 'sad', tears: 0, L: 'reach', R: 'reach' }, gt)] }));
// =============== L5 "Leo watched from his window… and cried."
sh(W(41), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [-0.2, 4.75, -11.0], [-0.1, 4.75, -10.9], [3, 6.2, 0], [5, 6.5, 0]), fov: 60, gifts: DROPS(gt), ...T1(gt), actors: [...T1(gt).actors, LEOW({ expr: 'sad', tears: 0, L: 'reach', R: 'down' }, gt, Math.PI)] }));
sh(W(46), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [0.7, 4.45, -7.4], [0.6, 4.43, -7.9], [0.4, 4.35, -9.6], [0.4, 4.33, -9.6]), fov: 42, gifts: DROPS(gt), actors: [LEOW({ L: 'cheek', R: 'down' }, gt)] }));
// =============== LEO "Santa… why not me?"
sh(LST[5], (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [0.75, 4.55, -7.9], [0.6, 4.5, -8.2], [0.4, 4.38, -9.55], [0.4, 4.36, -9.55]), fov: 44, gifts: DROPS(gt), actors: [LEOW({ talk: lip(gt), L: 'reach', R: 'down', headTilt: 6 }, gt, 0)] }));
// =============== L7 "In the morning, every kid had a gift. Except Leo."
sh(LST[6], (u, D, gt) => (at('X'), { nofit: true, preset: 'xmM', ...mv(u, D, [-22, 4.2, 2.0], [-19, 3.8, 1.6], [4, 1.2, -3], [6, 1.2, -3]), fov: 60, gifts: MORNG, actors: KIDS_M(gt) }));
sh(W(56), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmM', ...mv(u, D, [-5.6, 1.0, -0.3], [-5.8, 1.0, -0.6], [-7.4, 0.95, -2.2], [-7.4, 0.95, -2.2]), fov: 56, gifts: MORNG, actors: KIDS_M(gt) }));
sh(W(60), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmM', ...mv(u, D, [0.9, 1.0, -1.4], [0.6, 1.05, -1.7], [0, 0.85, -4.0], [0, 0.85, -4.0]), fov: 54, gifts: MORNG, actors: [A('xLeo', 0, 0, -4.0, { expr: 'sad', L: 'down', R: 'down' }, gt, 0.15, 0.7)] }));
// =============== MAX "Santa skipped you! Even Santa doesn't like you!"
sh(LST[7], (u, D, gt) => (at('X'), { nofit: true, preset: 'xmM', ...mv(u, D, [4.0, 1.2, -3.0], [3.7, 1.18, -3.0], [0.3, 0.9, -3.0], [0.3, 0.9, -3.0]), fov: 54, gifts: MORNG,
  actors: [A('xLeo', 0, 0, -4.0, { expr: 'sad' }, gt, 0.3, 0.7), A('xMax', 0.6, 0, -2.0, { expr: 'laugh', talk: lip(gt), L: 'reach', R: 'point', props: ['gift9'] }, gt, Math.PI - 0.2, 0.72)] }));
sh(W(65), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmM', ...mv(u, D, [1.0, 0.7, -3.1], [0.95, 0.72, -3.0], [0.6, 1.0, -2.0], [0.6, 1.0, -2.0]), fov: 52, gifts: MORNG,
  actors: [A('xMax', 0.6, 0, -2.0, { expr: 'laugh', talk: lip(gt), L: 'belly', R: 'point', tilt: 0.1, props: [] }, gt, Math.PI - 0.2, 0.72)] }));
// =============== "Everyone laughed. Leo didn't say a word."
sh(LST[8], (u, D, gt) => (at('X'), { nofit: true, preset: 'xmM', ...mv(u, D, [-0.6, 1.4, -4.6], [-0.55, 1.38, -4.5], [0.4, 0.8, -1.0], [0.4, 0.8, -1.0]), fov: 64, gifts: MORNG,
  actors: [A('xLeo', 0, 0, -4.0, { expr: 'sad' }, gt, 0.0, 0.7), ...[['xMax', 0.5, -1.9], ['xK1', -0.5, -1.4], ['xK2', 1.4, -1.5], ['xK3', -1.1, -0.6], ['xK4', 1.9, -0.6], ['xK5', 0.4, -0.5]].map(([w, x, z], i) => A(w, x, 0, z, { expr: 'laugh', L: i % 2 ? 'belly' : 'hip', R: 'point', tilt: (i % 2 ? 1 : -1) * 0.12 }, gt + i * 0.3, Math.PI + Math.atan2(x, z + 4) * 0, 0.7))] }));
sh(W(72), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmM', ...mv(u, D, [0.55, 0.95, -2.9], [0.45, 0.92, -3.05], [0, 0.88, -4.0], [0, 0.86, -4.0]), fov: 46, gifts: MORNG, actors: [A('xLeo', 0, 0, -4.0, { expr: 'sad', tears: 1, nod: 0.25 }, gt, 0.1, 0.7)] }));
// =============== "But on his roof, something glowed. A tiny gold star."
sh(LST[9], (u, D, gt) => (at('X'), { nofit: true, preset: 'xmM', ...mv(u, D, [0.9, 0.9, -1.6], [0.8, 0.95, -1.9], [0.2, 3, -8], [0, 13.5, -8.9]), fov: 72, gifts: MORNG, actors: [A('xLeo', 0, 0, -4.0, { expr: 'shock', nod: -0.45, L: 'down', R: 'down' }, gt, Math.PI, 0.7)] }));
sh(W(83), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmM', cam: X([3.2 * Math.sin(u * 0.5 - 0.3), 15.8, -8.9 + 3.2 * Math.cos(u * 0.5 - 0.3)]), look: X([0, 15.2, -8.9]), fov: 52, gifts: MORNG }));
// =============== "That night, the bells came back. The sleigh flew past every house… and landed on one roof. Leo's."
sh(LST[10], (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [6, 1.2, 2.5], [6, 1.4, 2.3], [-40, 14, 0], [-38, 13, 0]), fov: 62, ...T2(gt) }));
sh(W(89), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [0.7, 4.45, -7.6], [0.6, 4.45, -7.9], [0.4, 4.4, -9.6], [0.4, 4.4, -9.6]), fov: 44, ...T2(gt), actors: [LEOW({ expr: 'shock', tears: 0, L: 'reach', R: 'reach', headTurn: -0.4 }, gt)] }));
sh(W(93), (u, D, gt) => { at('X'); const p = SL2P(gt); return { nofit: true, preset: 'xmN', cam: X([p[0] - 3.5, p[1] + 2.0, 6.5]), look: X([p[0] + 1.5, p[1] + 0.5, 0]), fov: 60, ...T2(gt) }; });
sh(W(99), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [9, 15.5, 3.5], [8, 15, 2.5], [0, 13, -10], [0, 13.5, -11.5]), fov: 60, ...T2(gt) }));
sh(W(104), (u, D, gt) => (at('X'), { nofit: true, preset: 'xmN', ...mv(u, D, [3.5, 17.5, 0.5], [3.0, 17.8, -0.5], [0, 13.6, -11], [0, 13.6, -12]), fov: 62, ...T2(gt) }));
// =============== "Santa climbed down himself."
sh(LST[11], (u, D, gt) => { at('X'); const k = Math.min(1, u / 1.1); return { nofit: true, preset: 'xmN', ...mv(u, D, [-0.4, 15.6, -10.6], [-0.6, 15.4, -11.0], [-2.6, 14.0, -14.4], [-2.6, 13.6, -14.4]), fov: 56, ...T2(gt, { noSanta: 1 }),
  actors: [A(XSANTA, -2.6, 13.8 - k * k * 1.9, -14.4, { expr: 'joy', L: 'up', R: 'wave' }, gt, 0.3)] }; });
sh(W(107) + 0.3, (u, D, gt) => (at('I'), { nofit: true, preset: 'xmI', ...mv(u, D, [1.2, 1.3, 2.4], [1.0, 1.35, 2.1], [-0.4, 1.0, -2.0], [-0.4, 1.1, -2.0]), fov: 62, actors: [A(XSANTA, 0.1, 0, -3.0 + Math.min(1, u / 0.6) * 0.55, { expr: 'joy', L: 'wave', R: 'hip' }, gt, 0.15), A('xLeoP', -1.0, 0, -0.4, { expr: 'shock', L: 'cheek', R: 'cheek' }, gt, Math.PI - 0.5, 0.72)] }));
// =============== SANTA "Leo, I read your letter."
sh(LST[12], (u, D, gt) => (at('I'), { nofit: true, preset: 'xmI', ...mv(u, D, [-0.95, 1.35, -0.4], [-0.85, 1.4, -0.6], [0.3, 1.55, -2.45], [0.3, 1.55, -2.45]), fov: 50, actors: [A(XSANTA, 0.3, 0, -2.45, { expr: 'smile', talk: lip(gt), L: 'reach', R: 'down', props: ['letter'] }, gt, -0.55), A('xLeoP', -0.9, 0, -0.5, { expr: 'shock' }, gt, Math.PI - 0.55, 0.72)] }));
// =============== "Leo never asked for a toy. He wrote: give my gift to a kid who has nothing."
sh(LST[13], (u, D, gt) => (at('I'), { nofit: true, preset: 'xmI', ...mv(u, D, [-0.35, 1.0, -1.45], [-0.4, 0.98, -1.3], [-0.9, 0.95, -0.5], [-0.9, 0.95, -0.5]), fov: 48, actors: [A('xLeoP', -0.9, 0, -0.5, { expr: 'smile', nod: 0.15, L: 'down', R: 'cheek' }, gt, Math.PI - 0.55, 0.72)] }));
sh(W(120), (u, D, gt) => (at('I'), { nofit: true, preset: 'xmI', ...mv(u, D, [-1.6, 1.32, 1.02], [-1.6, 1.18, 0.9], [-1.6, 0.73, 0.62], [-1.6, 0.73, 0.6]), fov: 46, actors: [] }));
// =============== SANTA "Tonight, you'll give it yourself."
sh(LST[14], (u, D, gt) => (at('I'), { nofit: true, preset: 'xmI', ...mv(u, D, [2.4, 1.3, 3.2], [2.2, 1.25, 2.9], [-0.4, 0.8, -1.2], [-0.4, 0.8, -1.2]), fov: 56, actors: [A(XSANTA, 0.1, 0, -1.8, { expr: 'joy', talk: lip(gt), legs: 'kneel', L: 'reach', R: 'reach' }, gt, -0.6), A('xLeoP', -0.85, 0, -0.55, { expr: 'joy', L: 'reach', R: 'reach', props: ['gift9'] }, gt, Math.PI - 0.6, 0.72)] }));
// =============== "The sleigh shot into the sky, with Leo holding the reins."
sh(LST[15], (u, D, gt) => { at('X'); const R3 = T3(SL3P, gt, { pitch: 0 }); return { nofit: true, preset: 'xmN', ...mv(u, D, [1.5, 1.4, 3.0], [1.2, 1.6, 2.6], [0, 13, -10], [3, 19, -20]), fov: 72, an: R3.an, xm: { ...R3.xm, trailS: 1.6 }, actors: R3.actors }; });
sh(W(142), (u, D, gt) => { at('X'); const R3 = T3(SL3P, gt, { lE: 'joy', sE: 'laugh', sR: 'point' }); const c = R3.off(0.5, 2.3, 4.2), l = R3.off(-0.85, 1.1, 0.1); return { nofit: true, preset: 'xmN', cam: X(c), look: X(l), fov: 56, an: R3.an, xm: R3.xm, actors: R3.actors }; });
// =============== "Leo flew over the whole town, to one dark little house, and left the biggest gift of all."
sh(LST[16], (u, D, gt) => { at('X'); const R3 = T3(SL3P, gt); const p = R3.p; return { nofit: true, preset: 'xmN', cam: X([p[0] - 16 + u * 4, p[1] + 9, p[2] + 18]), look: X([p[0] + 2, p[1] - 3, p[2] - 4]), fov: 62, an: R3.an, xm: { ...R3.xm, trailS: 2 }, actors: R3.actors }; });
sh(W(153), (u, D, gt) => { at('X'); const R3 = T3(SL3P, gt, { lE: 'smile', lR: 'point' }); const c = R3.off(-6.0, 3.4, 3.0); return { nofit: true, preset: 'xmN', cam: X(c), look: X([100, 2, -60]), fov: 58, an: R3.an, xm: R3.xm, actors: R3.actors }; });
sh(W(158), (u, D, gt) => (at('Z'), { nofit: true, preset: 'xmZ', ...mv(u, D, [2.2, 1.4, 4.6], [1.8, 1.3, 4.0], [-0.9, 1.0, 0.6], [-1.0, 1.0, 0.6]), fov: 58, gifts: [GI(3, -0.6, 0, 1.2, 0.4, 2.6)], xm: { gg: [...X([-0.6, 1.0, 1.4]), 2.2 + 0.4 * Math.sin(gt * 6)], cotL: 2.5 * Math.min(1, u) },
  actors: [A('xLeoF', 0.6, 0, 1.6, { expr: 'joy', L: 'reach', R: 'reach', lean: 0.25 }, gt, -1.6, 0.72)] }));
// =============== "Inside, a little girl woke up, saw the glow… and smiled."
sh(LST[17], (u, D, gt) => (at('Z'), { nofit: true, preset: 'xmZ', ...mv(u, D, [-1.25, 1.75, 1.6], [-1.3, 1.7, 1.0], [-1.6, 0.8, -1.4], [-1.6, 0.85, -1.5]), fov: 56, gifts: [GI(3, -0.6, 0, 1.2, 0.4, 2.6)], xm: { gg: [...X([-0.6, 1.0, 1.4]), 2.4], cotL: 3.0 },
  actors: [u < 0.6 ? A('xGirl', -1.6, 0.56, -1.7, { expr: 'calm', lie: 1, ground: 0.56 }, gt, Math.PI, 0.6) : A('xGirl', -1.6, 0.5, -1.7, { expr: 'shock', legs: 'sit' }, gt, 0.2, 0.6)] }));
sh(W(171), (u, D, gt) => (at('Z'), { nofit: true, preset: 'xmZ', ...mv(u, D, [-1.0, 1.0, -0.6], [-1.05, 1.0, -0.75], [-1.6, 0.95, -1.7], [-1.6, 0.95, -1.7]), fov: 46, xm: { cotL: 3.0 }, actors: [A('xGirl', -1.6, 0.5, -1.7, { expr: 'joy', legs: 'sit', L: 'cheek', R: 'cheek' }, gt, 0.5, 0.6)] }));
// =============== "Santa didn't skip Leo. He saved him for last."
sh(LST[18], (u, D, gt) => { at('X'); const R3 = T3(SL4P, gt, { lE: 'joy', lR: 'wave', sE: 'laugh', sR: 'hip' }); const c = R3.off(2.5, 1.6, 6.5); return { nofit: true, preset: 'xmN', cam: X(c), look: X(R3.off(1.0, 1.0, 0)), fov: 56, an: R3.an, xm: { ...R3.xm, trailS: 1.6 }, actors: R3.actors }; });
sh(W(180), (u, D, gt) => { at('X'); const R3 = T3(SL4P, gt, { lE: 'joy', lR: 'wheel', sE: 'smile', sR: 'hip' }); const c = R3.off(1.5 + u * 0.2, 2.4, 4.4), l = R3.off(-0.85, 1.15, 0.0); return { nofit: true, preset: 'xmN', cam: X(c), look: X(l), fov: 52, an: R3.an, xm: R3.xm, actors: R3.actors }; });
