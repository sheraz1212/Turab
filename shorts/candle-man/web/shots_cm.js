// THE CANDLE MAN — shot plan
Object.assign(SX, { X: 3000, L: 3600, N: 3800 });
const KID = 'cmKid', DAD = 'cmDad', KS = 0.78, PI = Math.PI;
const CM = (x, y, z, ry, s, pose, o = {}) => ({ p: X([x, y, z]), ry, s, pose, ...o });
const PD = (x, z, r, rot = 0, y = 0, blob = 1) => [X([x, 0, z])[0], z, r, rot, blob, y];
const lab = (s, t, col, up = -0.3) => popA(s, t, up, col);
const FIREC = ['#fff6a0', '#ffb21a', '#e84a00'], WHC = ['#ffffff', '#e8f0ff', '#8aa0c8'], REDC = ['#ffd0c8', '#ff4a3a', '#a8100a'];
const SEP = 0.35;
// townsfolk on the dark street (X) — the hook
const STREET = (gt, ex = 'terror') => [['cmT1', -1.4, 1.6], ['cmT3', 1.3, 1.2], ['cmT2', -2.6, -0.4], ['cmT4', 2.5, -0.6], ['cmT9', 0.2, -1.6]].map(([w, x, z], i) => A(w, x, 0, z, { expr: ex, L: i % 2 ? 'cheek' : 'down', R: i % 2 ? 'down' : 'cheek' }, gt + i * 0.3, -PI / 2 + (i - 2) * 0.12));
// crowd in front of the church (L), facing +z
const CR = [['cmT1', -3.6, -1.0], ['cmT3', -2.2, -0.4], ['cmT2', 2.0, -0.6], ['cmT4', 3.4, -1.2], ['cmT5', -4.4, -2.8], ['cmT6', -2.8, -2.4], ['cmT7', -1.2, -2.0], ['cmT8', 0.4, -2.3], ['cmT9', 1.9, -2.5], ['cmT1', 3.3, -2.9], ['cmT3', -5.2, -0.6], ['cmT2', 5.0, -0.2], ['cmT6', -0.4, -3.6], ['cmT5', 1.2, -3.8], ['cmT7', 4.4, -4.0], ['cmT9', -3.4, -4.2]];
const CROWD = (gt, ex = 'worried', o = {}) => CR.map(([w, x, z], i) => { const ch = ex === 'joy'; return A(w, x, 0, z, { expr: ex, L: ch ? (i % 2 ? 'up' : 'fist') : (o.cand ? [-0.5, 0.15, -1.3] : 'down'), R: ch ? 'up' : 'down', props: o.noProps ? [] : (o.cand ? ['bucket', 'candle2'] : ['bucket']), tilt: ch ? (i % 2 ? 0.1 : -0.1) : 0 }, gt + i * 0.37, (o.yaw ?? 0) + Math.atan2(-x, 8) * 0.4); });
const HERO = (gt, ek = 'worried', ed = 'stern', o = {}) => [A(KID, -0.6, 0, 0.2, { expr: ek, L: o.kL || 'down', R: o.kR || 'down', props: o.kp || ['bucket'] }, gt, o.ky ?? 0, KS), A(DAD, 0.6, 0, -0.2, { expr: ed, L: o.dL || [-0.5, 0.15, -1.3], R: o.dR || 'down', props: o.dp || ['bucket', 'candle2'] }, gt + 0.4, o.dy ?? 0)];
// throws: snowball from p0 to p1, launched at t0 (flight 0.55 s)
const SB = (gt, list) => list.map(([t0, a, b]) => { const k = (gt - t0) / 0.55; if (k < 0 || k > 1.25) return null; const q = Math.min(1, k); const p0 = X(a), p1 = X(b); return [p0[0] + (p1[0] - p0[0]) * q, p0[1] + (p1[1] - p0[1]) * q + Math.sin(q * PI) * 1.4, p0[2] + (p1[2] - p0[2]) * q, k > 1 ? 0.16 + (k - 1) * 1.4 : 0.1, k > 1 ? 0.35 : 1]; }).filter(Boolean);
const THROWS = [...Array(26)].map((_, i) => { const [w, x, z] = CR[i % CR.length]; return [42.0 + i * 0.05 + (i % 3) * 0.07, [x, 1.7, z + 0.3], [5 + Math.sin(i * 2.3) * 0.7, 1.2 + (i % 5) * 0.4, 7.5 + Math.cos(i * 1.7) * 0.6]]; });
// candle ring around the wax mound at (0, 4)
const RINGC = (n) => [...Array(n)].map((_, i) => { const ring = i < 12 ? 0 : i < 30 ? 1 : 2, k = ring === 0 ? i : ring === 1 ? i - 12 : i - 30, N = [12, 18, 24][ring], r = [0.9, 1.5, 2.1][ring], a = (k / N) * PI * 2 + ring * 0.3; return [...X([Math.cos(a) * r, 0, 4 + Math.sin(a) * r]), 0.18 + ((i * 7) % 5) * 0.03, 1]; });
const RINGP = [['cmT1', 3.4, 0.3], ['cmT3', 3.6, 0.9], ['cmT2', 3.3, 1.5], ['cmT4', 3.6, 2.1], ['cmT5', 3.4, 2.7], ['cmT6', 3.5, 3.3], ['cmT7', 3.4, 3.9], ['cmT8', 3.6, 4.5], ['cmT9', 3.4, 5.2], ['cmT1', 3.5, 5.8]];
const RINGA = (gt, ex = 'sad') => RINGP.map(([w, r, a], i) => { const x = Math.cos(a) * r, z = 4 + Math.sin(a) * r; return A(w, x, 0, z, { expr: ex, L: [-0.5, 0.15, -1.3], R: 'down', props: ['candle2'] }, gt + i * 0.3, Math.atan2(-x, 4 - z)); });
// Leo's red door (X) and the house across
const DOOR = (g) => [[...X([-0.3, 3.0, -8.78]), 0, g]];
const DOOR2 = (g) => [[...X([0.3, 3.0, 8.78]), PI, g]];

// ===== L0 HOOK "In our town, every winter, the Candle Man comes… and takes one of us."
sh(0, (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [-6.5, 1.0, 2.8], [-5.4, 1.15, 2.2], [3, 2.2, -0.5], [3, 2.3, -0.5]), fov: 54, shake: 0.15,
  cm: { men: [CM(9 - u * 0.8, 0, 0, -PI / 2, 1.25, 'walk', { ph: gt * 0.9 })] }, actors: [A(KID, -4.1, 0, 2.0, { expr: 'terror', L: 'cheek', R: 'down' }, gt, -0.9, KS), ...STREET(gt).map((a) => ({ ...a, x: a.x - 0.8, z: a.z * 0.8 - 0.4 }))] }));
sh(W(5), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [2.2, 0.55, 0.6], [2.6, 0.5, 0.5], [6.5, 3.0, 0], [6.5, 3.2, 0]), fov: 56, flash: u < 0.1 ? 0.3 : 0,
  cm: { men: [CM(6.8 - u * 0.6, 0, 0.1, -PI / 2, 1.25, 'walk', { ph: gt * 0.9, fire: 1.2 + u * 0.4 })] }, actors: [] }));
sh(W(9), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [-2.0, 1.4, 4.2], [-2.3, 1.5, 4.6], [1.2, 1.9, 0.2], [1.2, 2.0, 0.2]), fov: 52, shake: u > 0.3 && u < 0.9 ? 0.4 : 0,
  cm: { men: [CM(2.4, 0, -0.2, -PI / 2 + 0.3, 1.25, u < 0.3 ? 'reach' : 'grab', { fire: 1.3 })] }, actors: [A('cmTk', 0.9, 0, 0.3, { expr: 'scream', L: 'up', R: 'flail', lean: -0.2 }, gt, -0.5)] }));
// ===== L1 "And every time he comes… he's a little smaller."
sh(LST[1], (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [-14, 2.0, 1.2], [-14.5, 2.4, 1.0], [0, 3.5, -0.3], [2, 3.6, -0.3]), fov: 50,
  cm: { men: [CM(-6 + u * 1.2, 0, 0, PI / 2, 1.2, 'walk', { ph: gt * 0.9 })], pud: [PD(-7.5, 0.1, 0.35), PD(-9.2, -0.1, 0.32), PD(-10.9, 0.15, 0.3), PD(-12.6, 0, 0.28, 1)] }, actors: [] }));
sh(W(19), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [-1.2, 1.9, -2.6], [-0.9, 1.8, -2.3], [3.5, 2.1, 2.4], [3.5, 2.0, 2.4]), fov: 52,
  cm: { men: [CM(3.5, 0, 2.4, 0.35, 1.25 - Math.min(1, u * 1.4) * 0.25, 'stand', { melt: 0 })], pud: [PD(3.5, 2.4, 0.5 + Math.min(1, u * 1.4) * 0.35)] }, actors: [lab('SMALLER', u - 0.2, WHC, -0.3)] }));
// ===== L2 "Last winter, my neighbor opened his door. By morning… just a puddle of wax."
sh(LST[2], (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [26.2, 1.95, 8.45], [25.9, 1.9, 8.35], [18, 1.5, 7.6], [18, 1.5, 7.6]), fov: 54, cm: { nbOpen: Math.min(1, u * 1.2) },
  actors: [A('cmNb', 22.6, 0.5, 7.75, { expr: 'worried', L: u < 0.6 ? 'reach' : 'down', R: 'down' }, gt, -PI / 2)] }));
sh(W(27), (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [18.4, 1.9, 9.0], [18.9, 1.85, 8.7], [22.4, 1.85, 8.0], [22.4, 1.85, 8.0]), fov: 50, cm: { nbOpen: 1, men: [CM(20.2, 0, 10.4, PI / 2 + 0.5, 1.15, 'reach', { fire: 1.1 })] },
  actors: [A('cmNb', 22.5, 0.5, 8.0, { expr: 'terror', L: 'cheek', R: 'cheek' }, gt, -PI / 2)] }));
sh(W(30), (u, D, gt) => (at('L'), { preset: 'cmM', ...mv(u, D, [15.5, 3.6, 9.8], [16.2, 3.0, 9.4], [22, 1.2, 8], [22, 0.9, 8]), fov: 52, cm: { nbOpen: 1, pud: [PD(21.0, 8.0, 0.95, 0.4, 0.5)] }, actors: [] }));
sh(W(34), (u, D, gt) => (at('L'), { preset: 'cmM', ...mv(u, D, [19.0, 1.5, 9.0], [19.4, 1.25, 8.7], [21.0, 0.4, 8.0], [21.0, 0.45, 8.0]), fov: 50, minD: 0.3, cm: { nbOpen: 1, pud: [PD(21.0, 8.0, 0.95, 0.4, 0.5), PD(20.0, 8.6, 0.4, 1.3)] },
  actors: [lab('WAX', u - 0.3, WHC, -0.4)] }));
// ===== L3 "First, you hear breathing. Slow and wet, right outside your window."
sh(LST[3], (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [1.3, 4.65, -10.9], [1.15, 4.6, -10.6], [-0.4, 4.25, -11.2], [-0.4, 4.25, -11.2]), fov: 58, minD: 0.3,
  actors: [A(KID, -0.6, 3.82, -11.0, { expr: 'shock', legs: 'sit', L: 'down', R: 'cheek' }, gt, PI / 2 + 0.2, KS)] }));
sh(W(41), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [-3.6, 4.4, -3.6], [-3.3, 4.5, -4.0], [1.3, 4.5, -8.3], [1.3, 4.55, -8.3]), fov: 54,
  cm: { men: [CM(2.5, 0, -7.2, -1.3, 1.78, 'stand', { lean: 0.3 })] }, actors: [A(KID, 0.4, 3.32, -9.5, { expr: 'terror', L: 'cheek', R: 'down' }, gt, -0.3, KS)] }));
sh(W(45), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [0.35, 4.75, -11.6], [0.4, 4.8, -11.3], [0.5, 4.6, -7], [0.5, 4.6, -7]), fov: 52, minD: 0.3,
  cm: { men: [CM(0.9, 0, -7.4, -PI + 0.15, 1.6, 'stand', { lean: 0.35 })] }, actors: [A(KID, 0.35, 3.32, -9.75, { expr: 'terror', L: 'down', R: 'down' }, gt, PI - 0.6, KS)] }));
// ===== L4 "Then hot wax seals your door shut."
sh(LST[4], (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [0.6, 2.3, -5.4], [0.4, 2.4, -5.8], [-0.3, 2.4, -9], [-0.3, 2.5, -9]), fov: 50, cm: { door: DOOR(Math.min(1, u * 0.8)) }, actors: [] }));
sh(W(53), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [-1.0, 2.0, -6.0], [-1.6, 2.2, -4.6], [-0.3, 1.9, -9], [-0.3, 2.0, -9]), fov: 52, cm: { door: DOOR(0.8 + Math.min(0.2, u * 0.3)), pud: [PD(-0.3, -8.3, 0.6, 0, 0.47, 0)] }, actors: [] }));
// ===== L5 "When Dad was a kid, he was as big as the church. Now… only as big as a garage."
sh(LST[5], (u, D, gt) => (at('L'), { preset: 'cmN', sat: SEP, ...mv(u, D, [1.8, 1.0, 14.2], [1.6, 0.9, 13.6], [-2.2, 5.5, -1], [-2.2, 6.5, -1]), fov: 64, vig: 0.4,
  cm: { men: [CM(-3, 0, -2, 0.3, 4.6, 'walk', { ph: gt * 0.4 })] }, actors: [A('cmDadK', 0.5, 0, 11.0, { expr: 'terror', L: 'cheek', R: 'down' }, gt, PI - 0.2, 0.72)] }));
sh(W(62), (u, D, gt) => (at('L'), { preset: 'cmN', sat: SEP, ...mv(u, D, [4, 1.2, 15], [4.5, 1.4, 16], [-2, 6, -4], [-2.5, 11, -4]), fov: 62, vig: 0.4,
  cm: { men: [CM(-4.5, 0, -1, 0.25, 4.6, 'stand')] }, actors: [A('cmDadK', 1.4, 0, 11.5, { expr: 'terror', L: 'cheek', R: 'down' }, gt, PI + 0.3, 0.72), lab('CHURCH', u - 0.5, FIREC, -0.25)] }));
sh(W(67), (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [-8.6, 1.6, -7.2], [-8.4, 1.8, -7.8], [-15.5, 2.3, -13.8], [-15.5, 2.3, -13.8]), fov: 56,
  cm: { men: [CM(-14.0, 0, -12.6, PI / 2 + 0.4, 1.3, 'stand')] }, actors: [lab('GARAGE', u - 0.45, WHC, -0.25)] }));
// ===== L6 DAD "He's burning out. He needs people to keep his fire going."
sh(LST[6], (u, D, gt) => (at('N'), { preset: 'cmD', ...mv(u, D, [0.35, 1.5, 1.5], [0.3, 1.5, 1.25], [0, 1.5, -0.95], [0, 1.5, -0.95]), fov: 50, minD: 0.3,
  actors: [A(DAD, 0, 0.48, -0.95, { expr: 'stern', legs: 'sit', talk: lip(gt), L: 'down', R: 'down' }, gt, 0)] }));
sh(W(78), (u, D, gt) => (at('N'), { preset: 'cmD', ...mv(u, D, [-0.1, 1.35, -0.75], [-0.05, 1.32, -0.55], [0.6, 1.1, 0.85], [0.6, 1.1, 0.85]), fov: 50, minD: 0.3,
  actors: [A(KID, 0.6, 0.48, 0.85, { expr: 'worried', legs: 'sit', L: 'down', R: 'down' }, gt, PI, KS)] }));
sh(W(82), (u, D, gt) => (at('N'), { preset: 'cmD', ...mv(u, D, [0.15, 1.05, 0.75], [0.1, 1.0, 0.6], [0, 1.15, -0.6], [0, 1.15, -0.6]), fov: 46, minD: 0.2,
  actors: [A(DAD, 0, 0.48, -0.95, { expr: 'sad', legs: 'sit', talk: lip(gt), L: 'down', R: 'down' }, gt, 0)] }));
// ===== L7 "Last week, I went sledding. The streetlights died… one by one."
sh(LST[7], (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [-20 + u * 9, 1.2, 1.2], [-20 + u * 9, 1.2, 1.2], [-26 + u * 9, 0.9, 1.0], [-26 + u * 9, 0.9, 1.0]), fov: 54,
  cm: { sled: [...X([-24.5 + u * 9, 0, 1.0]), PI / 2] }, actors: [A(KID, -24.5 + u * 9, 0.26, 1.0, { expr: 'laugh', legs: 'sit', L: 'reach', R: 'up' }, gt, PI / 2, KS)] }));
sh(W(90), (u, D, gt) => { const kx = -14 + u * 7; return (at('X'), { preset: 'cmX', ...mv(u, D, [kx - 5, 2.6, 2.2], [kx - 4, 2.5, 2.0], [kx + 12, 1.6, 0.5], [kx + 12, 1.6, 0.5]), fov: 54,
  cm: { sled: [...X([kx, 0, 1.0]), PI / 2], lampOut: ['wmX', 40 - u * 40, 1] }, actors: [A(KID, kx, 0.26, 1.0, { expr: 'shock', legs: 'sit', L: 'reach', R: 'reach' }, gt, PI / 2, KS)] }); });
sh(W(93), (u, D, gt) => { const kx = -7 + u * 5; return (at('X'), { preset: 'cmX', ...mv(u, D, [kx + 1.6, 1.15, 1.0], [kx + 1.5, 1.1, 1.0], [kx, 0.95, 1.0], [kx, 0.95, 1.0]), fov: 50, minD: 0.3,
  cm: { sled: [...X([kx, 0, 1.0]), PI / 2], lampOut: ['wmX', 0 - u * 14, 1] }, actors: [A(KID, kx, 0.26, 1.0, { expr: 'terror', legs: 'sit', L: 'reach', R: 'reach' }, gt, PI / 2, KS)] }); });
// ===== L8 "I slammed right into him. His burning hand grabbed my arm… then Dad ripped me away."
sh(LST[8], (u, D, gt) => { const kx = Math.min(4.2, 1.5 + u * 5); return (at('X'), { preset: 'cmX', ...mv(u, D, [1.8, 0.7, 3.5], [1.9, 0.75, 3.7], [5, 2.2, 0.8], [5, 2.6, 0.8]), fov: 58, flash: u > 0.5 && u < 0.62 ? 0.5 : 0, shake: u > 0.52 ? 0.6 : 0, cm: { lampOut: ['wmX', -40, 1],
  men: [CM(6.0, 0, 0.9, -PI / 2, 1.3, 'stand', { fire: 1.2 })], sled: [...X([kx, 0, 1.0]), PI / 2, 0, u > 0.55 ? 0.2 : 0] }, actors: [A(KID, kx, 0.26 + (u > 0.55 ? 0.15 : 0), 1.0, { expr: u > 0.5 ? 'scream' : 'terror', legs: 'sit', L: 'up', R: 'up' }, gt, PI / 2, KS)] }); });
sh(W(101), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [3.2, 1.0, 2.5], [3.3, 0.95, 2.8], [5.6, 2.3, 0.9], [5.6, 2.4, 0.9]), fov: 58, minD: 0.3, cm: { lampOut: ['wmX', -40, 1],
  men: [CM(6.2, 0, 0.9, -PI / 2 + 0.25, 1.3, 'grab', { fire: 1.2, lean: 0.55 })], sled: [...X([4.0, 0, 1.6]), PI / 2 + 0.6, 0, 0.3] }, actors: [A(KID, 4.6, 0, 1.15, { expr: 'scream', L: 'up', R: 'down', lean: -0.15 }, gt, PI / 2 + 0.2, KS)] }));
sh(W(107), (u, D, gt) => { const k = Math.min(1, u * 1.2); return (at('X'), { preset: 'cmX', ...mv(u, D, [-1.0, 1.6, 3.4], [-1.3, 1.7, 3.6], [3.4, 1.7, 1.2], [2.6, 1.7, 1.2]), fov: 60, shake: 0.2, cm: { lampOut: ['wmX', -40, 1],
  men: [CM(6.2, 0, 0.9, -PI / 2 + 0.25, 1.3, 'reach', { fire: 1.2 })] }, actors: [A(KID, 4.4 - k * 2.6, 0, 1.0, { expr: 'terror', L: 'down', R: 'down', speed: 2 }, gt, -PI / 2 + 0.4, KS), A(DAD, 3.4 - k * 2.6, 0, 2.2, { expr: 'angry', L: 'reach', R: 'down', speed: 2 }, gt, -PI / 2 + 0.5)] }); });
// ===== L9 "Next morning, the family across the street was gone."
sh(LST[9], (u, D, gt) => (at('X'), { preset: 'cmXM', ...mv(u, D, [-3.5, 3.6, -1.5], [-2.8, 3.0, -1.0], [0.3, 1.4, 8], [0.3, 1.2, 8]), fov: 52,
  cm: { door: DOOR2(0.55), pud: [PD(0.3, 8.0, 0.8, 0.2, 0.47), PD(0.4, 6.2, 0.55, 1), PD(-0.4, 4.8, 0.4, 2.1)] }, actors: [] }));
sh(W(118), (u, D, gt) => (at('X'), { preset: 'cmXM', ...mv(u, D, [0.4, 1.4, 4.3], [0.5, 1.45, 4.0], [-0.2, 1.3, 0.2], [-0.2, 1.35, 0.2]), fov: 50,
  cm: { pud: [PD(0.4, 6.2, 0.55, 1), PD(-0.4, 4.8, 0.4, 2.1)] }, actors: [A(DAD, 0.1, 0, 0.4, { expr: 'sad', L: 'down', R: 'down' }, gt, 0.1), A(KID, -0.8, 0, 0.6, { expr: 'cry', L: 'cheek', R: 'down' }, gt, 0.15, KS)] }));
// ===== L10 DAD "Enough. Tonight, we put him out."
sh(LST[10], (u, D, gt) => (at('X'), { preset: 'cmXM', ...mv(u, D, [0.1, 1.35, 2.5], [0.1, 1.3, 2.2], [0.1, 1.65, 0.4], [0.1, 1.65, 0.4]), fov: 50, minD: 0.3,
  actors: [A(DAD, 0.1, 0, 0.4, { expr: 'angry', talk: lip(gt), L: 'down', R: 'fist' }, gt, 0.1)] }));
// ===== L11 "The whole town waited by the church. Buckets of snow. One candle each."
sh(LST[11], (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [0.9, 2.0, 6.6], [0.6, 1.7, 5.4], [0, 2.1, -4], [0, 2.5, -4]), fov: 60, actors: [...CROWD(gt, 'worried', { cand: 1 }), ...HERO(gt)] }));
sh(W(134), (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [-0.2, 1.05, 2.3], [-0.3, 1.0, 2.0], [-0.6, 0.9, 0.2], [-0.6, 0.95, 0.2]), fov: 52, minD: 0.3, actors: [...HERO(gt, 'worried', 'stern'), ...CROWD(gt, 'worried', { cand: 1 }).slice(0, 4)] }));
sh(W(137), (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [1.2, 1.55, 1.7], [1.05, 1.5, 1.45], [0.5, 1.35, -0.2], [0.5, 1.4, -0.2]), fov: 50, minD: 0.3, actors: [...HERO(gt, 'worried', 'stern'), ...CROWD(gt, 'worried', { cand: 1 }).slice(0, 4)] }));
// ===== L12 "He ran at us. Snow hit him from every side… and everything went black."
sh(LST[12], (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [3.6, 0.6, 1.8], [3.5, 0.55, 1.6], [6.4, 3.0, 6.6], [6.0, 2.8, 5.8]), fov: 60, shake: 0.35,
  cm: { men: [CM(8.0 - u * 2.4, 0, 9.6 - u * 3.2, PI + 0.65, 1.25, 'run', { ph: gt * 2.2, fire: 2.6 + Math.sin(gt * 9) * 0.3, li: 3 })] }, actors: [] }));
sh(W(144), (u, D, gt) => { const off = gt > 42.75; return (at('L'), { preset: 'cmN', ...mv(u, D, [-0.5, 2.4, -3.2], [-0.2, 2.6, -3.6], [5, 1.8, 7.5], [5, 1.6, 7.5]), fov: 58, shake: 0.4,
  cm: { men: [CM(5, 0, 7.6, PI + 0.6, 1.25, off ? 'fall' : 'stand', { fire: off ? 1.2 : 2.0, armsOff: off ? 1 : 0 })], sb: SB(gt, THROWS), arms: off ? [[...X([4.0, 0.1, 6.8]), 0, 0.4, 1.5, 1.25], [...X([6.2, 0.1, 8.4]), 0, 2.2, -1.5, 1.25]] : [] },
  actors: [...CROWD(gt, 'angry', { noProps: 0 }).slice(0, 10).map((a, i) => ({ ...a, b3: { ...a.b3, o: { ...a.b3.o, R: (gt * 2 + i) % 1 < 0.5 ? 'up' : 'point' } } })), ...HERO(gt, 'angry', 'angry', { kR: 'up', dR: 'up' })] }); });
sh(W(150), (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [3.2, 0.9, 5.4], [3.0, 0.8, 5.2], [5, 0.6, 7.8], [5, 0.4, 7.8]), fov: 54, cm: { black: Math.max(0, Math.min(1, (u - 0.55) * 3)),
  men: [CM(5, 0, 7.8, PI + 0.6, 1.25, 'crawl', { ph: gt * 0.6, fire: Math.max(0, 1 - u * 1.4), armsOff: 1, melt: u * 0.3 })], arms: [[...X([4.0, 0.1, 6.8]), 0, 0.4, 1.5, 1.25], [...X([6.2, 0.1, 8.4]), 0, 2.2, -1.5, 1.25]], pud: [PD(5, 7.8, 0.9 + u * 0.4)] }, actors: [] }));
// ===== L13 "The town cheered. Then… the breathing didn't stop."
sh(LST[13], (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [0.5, 1.6, 6.5], [0.4, 1.8, 7.0], [0, 1.6, -1], [0, 1.7, -1]), fov: 56, cm: { black: Math.max(0, 1 - u * 4), pud: [PD(5, 7.8, 1.3)] },
  actors: [...CROWD(gt, 'joy', { noProps: 1 }), ...HERO(gt, 'joy', 'joy', { kL: 'up', kR: 'up', dL: 'up', dR: 'fist', kp: [], dp: [] })] }));
sh(W(157), (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [-0.6, 1.0, 1.6], [-0.6, 1.0, 1.4], [-0.6, 1.0, 0.2], [-0.6, 1.0, 0.2]), fov: 46, minD: 0.3, actors: [A(KID, -0.6, 0, 0.2, { expr: 'worried', L: 'down', R: 'down' }, gt, 0.2, KS)] }));
sh(W(160), (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [5.0, 0.6, 9.2], [5.0, 0.45, 8.9], [5, 0.15, 7.8], [5, 0.12, 7.8]), fov: 46, minD: 0.2, cm: { pud: [PD(5, 7.8, 1.3)], tiny: [...X([5, 0, 7.8]), 1.6, 0.6 + Math.min(0.6, u), 1.0] }, actors: [] }));
// ===== L14 "Behind us, a giant mouth opened in the dark… and jumped back from one tiny flame."
sh(LST[14], (u, D, gt) => (at('L'), { preset: 'cmK', ...mv(u, D, [7.6, 1.25, 10.6], [7.9, 1.45, 11.3], [-6, 4.0, 4.5], [-6, 4.5, 4.5]), fov: 62,
  cm: { mouth: [...X([-12, 5.2, 4.5]), PI / 2, 1, Math.min(1, u * 0.8)], pud: [PD(5, 7.8, 1.3)], tiny: [...X([5, 0, 7.8]), 1.6, 1.2, 1.5] },
  actors: [A(KID, 4.6, 0, 8.3, { expr: 'terror', legs: 'kneel', L: 'reach', R: 'reach' }, gt, -PI / 2 - 0.3, KS), ...CROWD(gt, 'terror', { noProps: 1 }).slice(0, 8).map((a) => ({ ...a, x: a.x + 3, z: a.z + 7, yaw: -PI / 2 }))] }));
sh(W(171), (u, D, gt) => { const k = Math.min(1, u * 2); return (at('L'), { preset: 'cmK', ...mv(u, D, [7.4, 1.3, 10.6], [7.6, 1.2, 11.0], [-3, 3.2, 5.5], [-3, 3.2, 5.5]), fov: 60, shake: u < 0.5 ? 0.45 : 0, flash: u > 0.1 && u < 0.2 ? 0.35 : 0,
  cm: { mouth: [...X([-9 - k * 6, 5.2 - k * 0.5, 4.5]), PI / 2, 1 - k * 0.3, 1 - k * 0.5], tiny: [...X([4.75, 0, 8.4]), 1.6, 1.6 + Math.sin(gt * 12) * 0.2, 2.5] },
  actors: [A(KID, 5.2, 0, 8.7, { expr: 'stern', legs: 'kneel', L: 'reach', R: 'reach' }, gt, -PI / 2 - 0.2, KS)] }); });
sh(W(176), (u, D, gt) => (at('L'), { preset: 'cmK', ...mv(u, D, [3.35, 0.85, 8.25], [3.45, 0.85, 8.3], [5.0, 0.7, 8.6], [5.0, 0.75, 8.6]), fov: 50, minD: 0.2,
  cm: { tiny: [...X([4.75, 0, 8.4]), 1.6, 1.4, 2] }, actors: [A(KID, 5.2, 0, 8.7, { expr: 'stern', legs: 'kneel', L: 'reach', R: 'reach' }, gt, -PI / 2 - 0.2, KS)] }));
// ===== L15 "The breathing always came first. He sealed our doors to keep it out. Every time he saved us, he melted."
sh(LST[15], (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [0.8, 1.9, -1.6], [0.5, 2.0, -2.1], [-2.6, 2.3, -8.0], [-2.6, 2.4, -8.0]), fov: 60,
  cm: { door: DOOR(1), mouth: [...X([-4.4, 2.6, -5.6]), PI / 2 - 0.2, 0.5, 0.75 + Math.sin(gt * 2.2) * 0.1] }, actors: [] }));
sh(W(183), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [4.6, 2.2, 0.4], [4.2, 2.4, 0.1], [-2.6, 2.6, -6.6], [-2.6, 2.7, -6.6]), fov: 60,
  cm: { door: DOOR(Math.min(1, 0.3 + u)), men: [CM(-0.1, 0, -6.4, PI + 0.15, 1.25, 'pour', { fire: 1.3 })], mouth: [...X([-7.5, 3.0, -4.5]), PI / 2 - 0.2, 0.6, 0.85] }, actors: [] }));
sh(W(191), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [6.5, 1.6, 4.0], [6.0, 1.7, 3.6], [0, 2.0, 0], [0.5, 2.0, 0]), fov: 56,
  cm: { men: [CM(-0.6 + u * 1.4, 0, 0.3, PI / 2, 1.25, 'drag', { ph: gt * 0.9 })], mouth: [...X([-9, 3.4, 0.5]), PI / 2, 0.75, 0.9] }, actors: [A(KID, 0.8 + u * 1.4, 0, 0.5, { expr: 'terror', L: 'down', R: 'down', speed: 1.2 }, gt, PI / 2, KS)] }));
sh(W(196), (u, D, gt) => (at('X'), { preset: 'cmX', ...mv(u, D, [3.4, 1.6, 3.8], [3.1, 1.4, 3.4], [1.6, 1.2, 0.3], [1.6, 0.8, 0.3]), fov: 54,
  cm: { men: [CM(1.6, 0, 0.3, PI / 2 + 0.6, 1.25, 'kneel', { melt: Math.min(0.75, u * 0.8), fire: 1 - u * 0.5 })], pud: [PD(1.6, 0.3, 0.6 + u * 0.7)] }, actors: [] }));
// ===== L16 "So we gave his light back. One candle at a time."
sh(LST[16], (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [1.6, 1.3, 7.0], [1.3, 1.2, 6.6], [0, 0.4, 4], [0, 0.4, 4]), fov: 50,
  cm: { pud: [PD(0, 4, 1.3)], tiny: [...X([0, 0, 4]), 1.4, 0.7], cand: RINGC(u > 0.55 ? 1 : 0) }, actors: [A(KID, 0.75, 0, 4.8, { expr: 'sad', legs: 'kneel', L: 'reach', R: 'down', props: u < 0.55 ? ['candle2'] : [] }, gt, -PI + 0.8, KS), ...RINGA(gt).slice(3, 7)] }));
sh(W(204), (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [0.2, 9.5, 4.6], [0.2, 7.5, 4.5], [0, 0, 4], [0, 0, 4]), fov: 52,
  cm: { pud: [PD(0, 4, 1.3)], tiny: [...X([0, 0, 4]), 1.4, 0.9 + u * 0.6], cand: RINGC(Math.floor(2 + u * 52)) }, actors: [...RINGA(gt)] }));
// ===== L17 "And the Candle Man stood up… as big as the church."
sh(LST[17], (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [3.2, 1.0, 9.6], [3.4, 1.3, 10.2], [0, 1.5, 4], [0, 2.5, 4]), fov: 56,
  cm: { pud: [PD(0, 4, 1.3)], cand: RINGC(54), ff: [...X([0, 1.6 + u * 1.6, 4]), 1 + u * 0.8], bh: [...X([0.3, -0.8 + Math.min(1, u * 1.3) * 2.2, 4]), 0, 3.5, Math.max(0, (u - 0.6) * 2), 0] }, actors: [...RINGA(gt, 'shock').slice(2, 8)] }));
sh(W(215), (u, D, gt) => (at('L'), { preset: 'cmN', ...mv(u, D, [2.5, 1.4, 19], [3.0, 1.8, 22], [-1, 8, 0], [-1, 10.5, 0]), fov: 62,
  cm: { men: [CM(0, 0, 1.5, 0, 4.4, 'stand', { fire: 1.15, li: 4 })], cand: RINGC(54), pud: [PD(0, 4, 1.3)] }, actors: [...RINGA(gt, 'joy').map((a) => ({ ...a, z: a.z + 6 }))] }));
