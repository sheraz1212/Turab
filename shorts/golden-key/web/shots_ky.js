// THE KEY THAT OPENS EVERYTHING — shot plan (fast camera, ~1.2 s cuts)
Object.assign(SX, { R: 4200, J: 4600, V: 4800, F: 5000, N: 5200, M: 71000 - 300000 });
const PI = Math.PI, BOY = 'kyBoy', RB = 'kyBoyR', OWN = 'kyOwn';
const lab = (s, t, col, up = -0.35) => popA(s, t, up, col);
const GOLDC = ['#fff6a0', '#ffd21a', '#e88a00'], REDC = ['#ffd0c8', '#ff4a3a', '#a8100a'], WHC = ['#ffffff', '#e8f0ff', '#8aa0c8'], SILC = ['#ffffff', '#d8dce8', '#6a7088'];
const FL = 0.17, kcl = (v) => Math.max(0, Math.min(1, v)), kez = (k) => { k = kcl(k); return k * k * (3 - 2 * k); };
const XO = (p, o = {}) => { const w = X(p); return { x: w[0], y: w[1], z: w[2], ...o }; };
const ST = (o = {}) => ({ preset: 'bnR', ...o }), IN = (o = {}) => ({ preset: 'bnI', ...o });
const SDOOR = (o = {}) => XO([0, 0, -20.35], { kind: 'steel', ...o });
const MDOOR = (open = 0, o = {}) => XO([0, 1.4, -13.8], { kind: 'gold', open, s: 1.5, ...o });
const CROWD = (gt) => [['bnW1', 0.6, 3.4, 0.5], ['bnM1', 5.6, 3.0, -0.6], ['bnM2', 6.6, 4.2, -0.8], ['bnW3', -0.4, 4.6, 0.7], ['bnK1', 1.2, 2.2, 0.3], ['bnM3', 7.0, 2.4, -0.9]].map(([w, x, z, y], i) => A(w, x, 0.16, z, { expr: i % 2 ? 'shock' : 'joy', L: i % 3 ? 'cheek' : 'up', R: i % 2 ? 'point' : 'cheek' }, gt + i * 0.3, y));
const COPS = (gt) => [['kyCop1', -0.45, -19.05, 'fist'], ['kyCop2', 0.55, -18.7, 'up'], ['kyCop3', 1.3, -17.6, 'point']].map(([w, x, z, arm], i) => A(w, x, 0, z, { expr: 'stern', L: 'down', R: i === 0 ? (Math.floor(gt * 5) % 2 ? 'fist' : 'up') : arm }, gt + i * 0.2, PI + (i - 1) * 0.15));
const PCARS = () => [XO([0.2, 0, 1.5], { ry: PI / 2 }), XO([-5.5, 0, 16], { ry: 0.3 })];

// ===== L0 "A poor boy finds a golden key in the street. It opens every door in the city."
sh(0, (u, D, gt) => (at('R'), ST({ ...mv(u, D, [5.4, 0.75, 3.6], [4.75, 0.32, 2.95], [4.6, 0.2, 2.6], [4.6, 0.2, 2.6]), fov: 44, nofit: true, minD: 0.1,
  ky: { key: XO([4.6, 0.21, 2.6], { rx: -PI / 2, rz: 0.6, s: 1.8, spark: 1.2 }) }, actors: [A(BOY, 4.65, 0.16, 1.95, { expr: 'shock', legs: 'kneel', L: 'reach', R: 'down' }, gt, 0)] })));
sh(W(6), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [3.4, 1.05, 5.6], [5.8, 1.15, 5.4], [4.6, 0.75, 3.2], [4.6, 0.75, 3.2]), fov: 48, nofit: true,
  actors: [A(BOY, 4.6, 0.16, 3.2, { expr: u < D * 0.4 ? 'shock' : 'joy', legs: 'kneel', L: 'ticket', R: 'down', props: ['key2'] }, gt, 0.3)] })));
sh(W(10), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [4.7, 1.75, 5.9], [4.6, 1.55, 4.45], [4.6, 1.5, 3.2], [4.6, 1.5, 3.2]), fov: 46, nofit: true, minD: 0.3, flash: u < 0.08 ? 0.3 : 0,
  actors: [A(BOY, 4.6, 0.16, 3.2, { expr: 'joy', L: 'ticket', R: 'down', props: ['key2'] }, gt, 0), lab('GOLD KEY', u - 0.15, GOLDC, -0.25)] })));
sh(W(12), (u, D, gt) => (at('R'), ST({ cam: X([-1 + u * 5 - 2.4 + u * 1.5, 1.5, 6.6 - u * 1.0]), look: X([-1 + u * 5, 1.1, 3]), fov: 52, nofit: true,
  actors: [A(BOY, -1 + u * 5, 0.16, 3.0, { expr: 'joy', L: 'up', R: 'down', props: ['key2'], speed: 1.4 }, gt, PI / 2)] })));
// ===== L1 BOY "Every door?"
sh(LST[1], (u, D, gt) => (at('R'), ST({ ...mv(u, D, [5.4, 1.55, 4.9], [4.75, 1.6, 4.35], [4.6, 1.55, 3.2], [4.6, 1.55, 3.2]), fov: 44, nofit: true, minD: 0.3,
  actors: [A(BOY, 4.6, 0.16, 3.2, { expr: 'shock', talk: lip(gt), L: 'ticket', R: 'down', props: ['key2'] }, gt, 0.15)] })));
// ===== L2 "The bakery. Free bread. The jewelry store. Diamonds. The bank vault… gold bars."
sh(LST[2], (u, D, gt) => (at('R'), ST({ ...mv(u, D, [5.6, 1.8, 6.0], [3.2, 1.6, 2.6], [2.4, 2.0, 0.5], [2.4, 1.6, -1.0]), fov: 52, nofit: true,
  bn: { door: kez(u / D * 1.6) }, actors: [A(BOY, 2.4, 0.16, 1.1, { expr: 'joy', L: 'down', R: 'reach', props: ['key'] }, gt, PI)] })));
sh(W(21), (u, D, gt) => (at('R'), IN({ ...mv(u, D, [2.2, 1.65, -3.85], [0.4, 1.6, -3.8], [1.2, 1.35, -2.5], [1.2, 1.35, -2.5]), fov: 52, nofit: true,
  actors: [A(BOY, 1.2, FL, -2.5, { expr: 'laugh', L: 'ticket', R: 'up', props: ['loaf', 'loaf2'] }, gt, PI)] })));
sh(W(23), (u, D, gt) => (at('J'), { preset: 'kyJ', ...mv(u, D, [-1.6, 1.75, -5.9], [1.6, 1.7, -5.9], [0.5, 1.3, -3.2], [0.5, 1.3, -3.2]), fov: 52, nofit: true,
  actors: [A(BOY, 0.5, 0, -3.2, { expr: 'joy', L: 'up', R: 'down', props: ['neck2'] }, gt, PI), lab('DIAMONDS', u - 0.35, WHC, -0.2)] }));
sh(W(27), (u, D, gt) => (at('V'), { preset: 'kyV', ...mv(u, D, [-3.2, 1.5, 5.6], [-0.4, 2.0, 3.6], [0, 2.0, 0], [0.5, 2.0, -1]), fov: 54, nofit: true, shake: 0.2,
  ky: { vault: kez(u / D * 1.3), wheel: u * 6 }, actors: [A(BOY, -1.0, 0, 1.8, { expr: 'shock', L: 'down', R: 'up', props: ['key'] }, gt, PI + 0.3)] }));
sh(W(30), (u, D, gt) => (at('V'), { preset: 'kyV', ...mv(u, D, [1.6, 1.2, -1.2], [-1.7, 1.5, -1.4], [0, 1.25, -3.2], [0, 1.25, -3.2]), fov: 54, nofit: true,
  ky: { vault: 1 }, actors: [A(BOY, 0, 0, -3.2, { expr: 'laugh', L: 'up', R: 'up', props: ['bar', 'bar2'] }, gt, 0), lab('GOLD', u - 0.15, GOLDC, -0.15)] }));
// ===== L3 "In one week, he's the richest kid in town."
sh(LST[3], (u, D, gt) => (at('R'), ST({ ...mv(u, D, [3.2, 1.4, 11.5], [3.3, 1.55, 7.2], [3.2, 1.4, 3.6], [3.2, 1.5, 2.6]), fov: 52, nofit: true,
  bn: { tape: [...X([3, 1.2, 4]), 0.7] }, actors: [A(RB, 3.2, 0.16, 3.4, { expr: 'smug', L: 'up', R: 'down', props: ['key2'] }, gt, 0), ...CROWD(gt), lab('1 WEEK', u - 0.1, GOLDC, -0.1)] })));
sh(W(37), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [2.4, 1.3, 5.2], [3.9, 1.75, 4.7], [3.2, 1.55, 3.4], [3.2, 1.6, 3.4]), fov: 46, nofit: true, minD: 0.3,
  actors: [A(RB, 3.2, 0.16, 3.4, { expr: 'laugh', L: 'ticket', R: 'up', props: ['key2'] }, gt, 0.15), lab('RICHEST KID', u - 0.2, GOLDC, -0.3)] })));
// ===== L4 "But every time he turns the key… a little more of it turns silver."
sh(LST[4], (u, D, gt) => (at('M'), { preset: 'kyM', ...mv(u, D, [1.4, 3.3, -11.2], [-0.1, 3.0, -12.9], [-0.68, 2.92, -13.72], [-0.68, 2.9, -13.72]), fov: 46, nofit: true, minD: 0.2,
  ky: { sil: 0.12, door: MDOOR(), key: { in: 'door', turn: kez((u - 0.4) / 0.6) * 1.6, depth: kez(u / 0.4), s: 1.6, spark: 0.6 } } }));
sh(W(45), (u, D, gt) => (at('M'), { preset: 'kyM', ...mv(u, D, [0.0, 3.1, -13.0], [-1.1, 2.95, -13.15], [-0.68, 2.9, -13.72], [-0.68, 2.9, -13.72]), fov: 40, nofit: true, minD: 0.1,
  ky: { sil: 0.12 + kez(u / D) * 0.2, door: MDOOR(), key: { in: 'door', turn: 1.6, s: 1.6, spark: 0.5 } } }));
sh(W(49), (u, D, gt) => (at('M'), { preset: 'kyM', ...mv(u, D, [-0.2, 3.05, -13.2], [-0.5, 3.0, -13.3], [-0.68, 2.9, -13.72], [-0.68, 2.9, -13.72]), fov: 36, nofit: true, minD: 0.1, flash: (u > 0.5 && u < 0.62) ? 0.5 : 0,
  ky: { sil: u < 0.55 ? 0.32 : 0.36, door: MDOOR(), key: { in: 'door', turn: 1.6, s: 1.6, spark: 0.7 } }, actors: [lab('SILVER?', u - 0.6, SILC, -0.3)] }));
// ===== L5 "He doesn't notice. He keeps opening."
sh(LST[5], (u, D, gt) => (at('J'), { preset: 'kyJ', ...mv(u, D, [0.4, 1.6, -0.6], [0.5, 1.65, -1.6], [0.5, 1.6, -3.2], [0.5, 1.6, -3.2]), fov: 48, nofit: true,
  ky: { sil: 0.4 }, actors: [A(RB, 0.5, 0, -3.2, { expr: 'laugh', L: 'up', R: 'ticket', props: ['neck2', 'key'] }, gt, 0)] }));
sh(W(58), (u, D, gt) => (at('M'), { preset: 'kyM', ...mv(u, D, [0, 2.6, -7.5], [0, 2.9, -10.2], [0, 3.0, -13.75], [0, 3.0, -14.5]), fov: 52, nofit: true,
  ky: { sil: 0.45, door: MDOOR(kez(u / D * 1.5)) }, actors: [A(RB, 0.3, 1.4, -12.4, { expr: 'joy', L: 'down', R: 'reach', props: ['key'] }, gt, PI)] }));
// ===== L6 "A mansion. A sports car. A private jet."
sh(LST[6], (u, D, gt) => (at('M'), { preset: 'kyM', ...mv(u, D, [10, 2.5, 22], [6, 9, 30], [0, 4, -4], [0, 6, -10]), fov: 54, nofit: true,
  ky: { sil: 0.5, door: MDOOR(1), car: XO([1.5, 0, 14], { ry: -0.5 }) }, actors: [A(RB, 3.2, 0, 16.5, { expr: 'joy', L: 'up', R: 'up', props: ['key'] }, gt, 0)] }));
sh(W(63), (u, D, gt) => (at('M'), { preset: 'kyM', ...mv(u, D, [6.0, 0.8, 19.5], [3.2, 1.3, 20.5], [1.5, 0.8, 14], [1.8, 0.9, 14.5]), fov: 52, nofit: true,
  ky: { sil: 0.58, car: XO([1.5, 0, 14], { ry: -0.5 }) }, actors: [A(RB, 3.0, 0, 16.4, { expr: 'laugh', L: 'up', R: 'reach', props: ['key'] }, gt, -0.4)] }));
sh(W(66), (u, D, gt) => (at('F'), { preset: 'kyF', ...mv(u, D, [15, 2.4, 15], [10, 1.9, 13], [-1.5, 2.6, 0], [0.5, 2.4, 0.5]), fov: 54, nofit: true,
  ky: { sil: 0.66, jet: XO([0, 0, 0]) }, actors: [A(RB, 4.0, 1.4, 2.6, { expr: 'joy', L: 'wave', R: 'up', props: ['key'] }, gt, 0.3)] }));
// ===== L7 "Then he looks down. The key is almost all silver."
sh(LST[7], (u, D, gt) => (at('F'), { preset: 'kyF', ...mv(u, D, [4.6, 1.85, 4.8], [4.5, 1.2, 4.3], [4.0, 1.75, 3.0], [4.0, 1.1, 3.1]), fov: 48, nofit: true, minD: 0.3,
  ky: { sil: 0.8, jet: XO([0, 0, 0]) }, actors: [A(RB, 4.0, 0, 3.0, { expr: 'worried', L: 'ticket', R: 'down', props: ['key2'], headTilt: 0.35 }, gt, 0.1)] }));
sh(W(73), (u, D, gt) => (at('F'), { preset: 'kyF', ...mv(u, D, [4.6, 1.5, 4.4], [3.7, 1.42, 4.3], [4.15, 1.35, 3.6], [4.15, 1.35, 3.6]), fov: 40, nofit: true, minD: 0.1,
  ky: { sil: 0.86, jet: XO([0, 0, 0]), key: XO([4.15, 1.35, 3.6], { rz: 0.4 + u * 0.8, ry: u * 1.2, s: 2.6, spark: 0.6 }) }, actors: [lab('SILVER', u - 0.3, SILC, -0.3)] }));
// ===== L8 BOY "Why is it changing?"
sh(LST[8], (u, D, gt) => (at('F'), { preset: 'kyF', ...mv(u, D, [3.4, 1.55, 4.8], [4.4, 1.6, 4.4], [4.0, 1.55, 3.0], [4.0, 1.55, 3.0]), fov: 44, nofit: true, minD: 0.3, shake: 0.15,
  ky: { sil: 0.86, jet: XO([0, 0, 0]) }, actors: [A(RB, 4.0, 0, 3.0, { expr: 'terror', talk: lip(gt), L: 'ticket', R: 'head', props: ['key2'] }, gt, 0.1)] }));
// ===== L9 "One more door. The last bit of gold disappears."
sh(LST[9], (u, D, gt) => (at('M'), { preset: 'kyM', ...mv(u, D, [2.0, 3.0, -9.8], [0.9, 2.9, -11.4], [0.0, 2.7, -13.0], [0.0, 2.7, -13.0]), fov: 48, nofit: true,
  ky: { sil: 0.9, door: MDOOR(0), key: { in: 'door', turn: kez((u - 0.4) * 2) * 1.6, depth: kez(u * 2.5), s: 1.6 } }, actors: [A(RB, 0.3, 1.4, -12.55, { expr: 'nervous', L: 'down', R: 'reach' }, gt, PI)] }));
sh(W(86), (u, D, gt) => (at('M'), { preset: 'kyM', ...mv(u, D, [0.02, 3.12, -13.05], [-1.08, 2.82, -13.2], [-0.68, 2.9, -13.72], [-0.68, 2.9, -13.72]), fov: 36, nofit: true, minD: 0.1, shake: u > 0.8 ? 0.3 : 0, flash: (u > 0.8 && u < 0.95) ? 0.7 : 0,
  ky: { sil: u < 0.8 ? 0.94 : 1.0, door: MDOOR(0), key: { in: 'door', turn: 1.6, s: 1.6, spark: u > 0.8 ? 1.2 : 0.3 } }, actors: [lab('ALL SILVER', u - 0.95, SILC, -0.3)] }));
// ===== L10 "Now the key opens only one door in the whole city."
sh(LST[10], (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [1.4, 1.5, 15.2], [0.5, 1.6, 13.4], [0, 1.45, 11.2], [0, 1.5, 11.2]), fov: 48, nofit: true,
  ky: { sil: 1, key: XO([0.35, 1.5, 11.75], { rx: -PI / 2 + 0.2, rz: Math.sin(gt * 6) * 0.15, s: 1.6, spark: 1.0 }) }, actors: [A(RB, 0, 0, 11.2, { expr: 'shock', L: 'down', R: 'reach' }, gt, 0)] }));
sh(W(97), (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0, 3, 22], [0, 19, 31], [0, 1.5, 11], [0, 2, -6]), fov: 56, nofit: true,
  ky: { sil: 1 }, actors: [A(RB, 0, 0, 11.2, { expr: 'shock', L: 'down', R: 'point', props: ['key'] }, gt, PI), lab('ONE DOOR', u - 0.2, SILC, -0.2)] }));
// ===== L11 "He follows it… down a dark alley… to a door with no handle."
sh(LST[11], (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0.4, 1.6, 2.5], [0.3, 1.6, -0.5], [0, 1.45, 6], [0, 1.45, 3]), fov: 50, nofit: true,
  ky: { sil: 1 }, actors: [A(RB, 0, 0, 6.4 - u * 2.2, { expr: 'nervous', L: 'down', R: 'point', props: ['key'], speed: 1.0 }, gt, PI)] }));
sh(W(106), (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0.6, 6.5, 6], [0.2, 3.6, -2], [0, 0.8, -5], [0, 0.9, -12]), fov: 54, nofit: true,
  ky: { sil: 1, door: SDOOR() }, actors: [A(RB, 0, 0, -3 - u * 3, { expr: 'nervous', L: 'down', R: 'point', props: ['key'], speed: 1.0 }, gt, PI)] }));
sh(W(111), (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0.6, 1.5, -11.5], [0.2, 1.55, -16.6], [0, 1.4, -20.3], [0, 1.4, -20.3]), fov: 48, nofit: true,
  ky: { sil: 1, door: SDOOR() }, actors: [A(RB, 0.4, 0, -18.7, { expr: 'worried', L: 'down', R: 'point', props: ['key'] }, gt, PI + 0.2), lab('NO HANDLE', u - 0.3, WHC, -0.2)] }));
// ===== L12 "Click. Inside, a man in a black coat is waiting."
sh(LST[12], (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0.05, 1.15, -19.6], [-0.3, 1.02, -19.85], [-0.45, 1.02, -20.3], [-0.45, 1.02, -20.3]), fov: 40, nofit: true, minD: 0.1, flash: u > 0.25 && u < 0.35 ? 0.5 : 0, shake: u > 0.25 && u < 0.4 ? 0.3 : 0,
  ky: { sil: 1, door: SDOOR(), key: { in: 'door', turn: kez((u - 0.1) * 4) * 1.6, s: 1.6, spark: 0.6 } } }));
sh(W(117), (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [-0.4, 1.7, -16.0], [-0.3, 1.65, -18.1], [0, 1.5, -22], [0, 1.6, -23.4]), fov: 50, nofit: true,
  ky: { sil: 1, door: SDOOR({ open: kez(u / D * 2) }), flick: 1 }, actors: [A(RB, 0.75, 0, -19.3, { expr: 'shock', L: 'down', R: 'down', props: ['key'] }, gt, PI), A(OWN, 0, 0, -23.4, { expr: 'smug', L: 'down', R: 'down' }, gt, 0)] }));
sh(W(122), (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0.5, 1.6, -21.4], [0.15, 1.9, -22.2], [0, 1.85, -23.4], [0, 1.9, -23.4]), fov: 46, nofit: true, minD: 0.3,
  ky: { sil: 1, door: SDOOR({ open: 1 }) }, actors: [A(OWN, 0, 0, -23.4, { expr: 'smug', L: 'down', R: 'hip' }, gt, 0)] }));
// ===== L13 OWNER "I lost that key a long time ago. Thank you for bringing it home."
sh(LST[13], (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [-0.35, 1.75, -20.9], [-0.25, 1.75, -21.15], [0, 1.75, -23.4], [0, 1.75, -23.4]), fov: 46, nofit: true, minD: 0.3,
  ky: { sil: 1, door: SDOOR({ open: 1 }) }, actors: [A(OWN, 0, 0, -23.4, { expr: 'smug', talk: lip(gt), L: 'down', R: 'reach' }, gt, 0), A(RB, 0.6, 0, -22.0, { expr: 'nervous', L: 'down', R: 'reach', props: ['key'] }, gt, PI)] }));
sh(W(134), (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [-1.5, 1.6, -24.8], [-1.3, 1.7, -24.2], [0.3, 1.4, -21.9], [0.3, 1.4, -21.9]), fov: 48, nofit: true,
  ky: { sil: 1, door: SDOOR({ open: 1 }) }, actors: [A(OWN, -0.1, 0, -23.2, { expr: 'smug', talk: lip(gt), L: 'down', R: 'reach', props: ['key'] }, gt, 0.1), A(RB, 0.3, 0, -21.9, { expr: 'worried', L: 'down', R: 'down' }, gt, PI)] }));
// ===== L14 "The door slams shut behind him. It's a jail cell."
sh(LST[14], (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0.9, 1.4, -25.4], [0.5, 1.5, -24.4], [0, 1.4, -20.4], [0, 1.4, -20.4]), fov: 52, nofit: true, shake: u > 0.45 && u < 0.7 ? 0.5 : 0,
  ky: { sil: 1, door: SDOOR({ open: 1 - kez((u - 0.2) / 0.25) }) }, actors: [A(RB, 0, 0, -21.8, { expr: 'shock', L: 'reach', R: 'reach' }, gt, 0)] }));
sh(W(146), (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0.8, 1.6, -23.6], [0.6, 2.0, -25.2], [0, 1.4, -21.0], [0, 1.5, -21.0]), fov: 52, nofit: true,
  ky: { sil: 1, door: SDOOR({ open: 0 }), flick: 1 }, actors: [A(RB, 0, 0, -21.0, { expr: 'terror', L: 'up', R: 'up' }, gt, PI), lab('JAIL', u - 0.15, REDC, -0.2)] }));
// ===== L15 OWNER "Every door you opened… has your fingerprints on it."
sh(LST[15], (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0.9, 1.75, -16.6], [0.4, 1.8, -17.9], [0, 1.85, -19.4], [0, 1.85, -19.4]), fov: 46, nofit: true, minD: 0.3,
  ky: { sil: 0, door: SDOOR({ open: 0 }) }, actors: [A(OWN, 0, 0, -19.4, { expr: 'smug', talk: lip(gt), L: 'down', R: 'ticket', props: ['key'] }, gt, 0), lab('GOLD AGAIN', u - 0.5, GOLDC, -0.25)] }));
sh(W(156), (u, D, gt) => (at('V'), { preset: 'kyV', ...mv(u, D, [1.7, 2.7, 2.3], [1.1, 2.45, 1.35], [0.75, 2.45, 0.63], [0.75, 2.45, 0.63]), fov: 46, nofit: true, minD: 0.1,
  ky: { vault: 0, vfp: 1 }, actors: [lab('FINGERPRINTS', u - 0.15, WHC, -0.25)] }));
// ===== L16 "And outside, the police are already knocking."
sh(LST[16], (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [1.8, 2.4, -12.6], [0.9, 1.9, -15.6], [0, 1.5, -20.3], [0, 1.4, -20.3]), fov: 52, nofit: true, shake: Math.floor(gt * 5) % 2 ? 0.08 : 0,
  ky: { sil: 0, door: SDOOR({ open: 0, fp: 1 }), strobe: 1 }, pcars: PCARS(), actors: COPS(gt) }));
sh(W(162), (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [0.6, 1.7, -22.3], [0.3, 1.65, -21.8], [0, 1.6, -21.0], [0, 1.6, -21.0]), fov: 48, nofit: true, minD: 0.3, shake: Math.floor(gt * 5) % 2 ? 0.3 : 0,
  ky: { sil: 0, door: SDOOR({ open: 0 }), strobe: 1, strobeIn: 1, flick: 1 }, actors: [A(RB, 0, 0, -21.0, { expr: 'scream', L: 'up', R: 'up' }, gt, PI)] }));
sh(W(165), (u, D, gt) => (at('N'), { preset: 'kyN', ...mv(u, D, [2.2, 1.5, 21.5], [3.5, 5.5, 25.5], [0.5, 1.6, 14], [0.5, 2.2, 12]), fov: 50, nofit: true,
  ky: { sil: 0, door: SDOOR(), strobe: 1 }, pcars: PCARS(), actors: [A(OWN, 0.6, 0, 14 + u * 1.2, { expr: 'smug', L: 'down', R: 'ticket', props: ['key'], speed: 0.6 }, gt, 0)] }));
