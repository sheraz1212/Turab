// WHY DID HE THROW BACK EVERY GOLD FISH — shot plan
const GSAM = 'gSam', GREX = 'gRex';
const FI = (k, x, y, z, ry = 0, s = 0.4, rx = 0, rz = 0) => [k, ...X([x, y, z]), ry, s, rx, rz];
const GFX = (x) => X([x, 0, 0])[0];
const ARC = (a, b, h, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + h * 4 * k * (1 - k), a[2] + (b[2] - a[2]) * k];
// flying fish: from a to b over [t0, t0+d] (shot-local u), returns fish list (empty outside)
const FLY = (k, a, b, h, u, t0, d, s = 0.42) => { if (u < t0 || u > t0 + d) return []; const q = (u - t0) / d; const p = ARC(a, b, h, q); const ry = Math.atan2(b[0] - a[0], b[2] - a[2]); return [FI(k, p[0], p[1], p[2], ry, s, -0.9 + 1.8 * q, Math.sin(q * 20) * 0.3)]; };
const SPL = (x, z, t, y = -1, s = 1) => [GFX(x), z, t, y, s];
const ROW = [-2.6, -0.62, 6, 0];
const SPD = [3.9, -0.55, 8, 0.05];
const HB = { gulls: [0, 8, 6, 9] };
const CROWD = [['gF1', -4.2, -3.2], ['gF2', -2.9, -2.9], ['gF3', -1.6, -3.4], ['gF4', -0.2, -3.0], ['gF5', 1.2, -3.3], ['gF6', 2.6, -2.9], ['gSell', 4.0, -3.4], ['gF1', 5.2, -3.0]];
// ===== L0 HOOK "Every gold fish old Sam caught, he threw back into the sea."
sh(0, (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [1.3, 0.5, 17.9], [0.9, 0.6, 17.4], [0, 1.5, 15.1], [0, 1.6, 15.1]), fov: 56, minD: 0.3, gf: { row: ROW, speed: SPD, ...HB, spl: [SPL(1.8, 19.9, gt - u + 1.3)] },
  fish: FLY('g', [0.4, 2.3, 15.6], [1.8, -1.0, 19.9], 0.9, u, 0, 1.35, 0.5), actors: [A(GSAM, 0, 0, 15.1, { expr: 'smile', L: 'down', R: 'up' }, gt, 0)] }));
sh(W(4), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [0.6, 1.55, 17.3], [0.4, 1.6, 17.0], [0, 1.45, 15.1], [0, 1.5, 15.1]), fov: 42, minD: 0.3, gf: { row: ROW, speed: SPD, ...HB },
  actors: [A(GSAM, 0, 0, 15.1, { expr: 'smile', L: 'reach', R: 'reach', props: ['gfish'] }, gt, 0)] }));
sh(W(7), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [5.0, 1.3, 13.2], [4.6, 1.4, 14.3], [0.2, 1.4, 15.6], [0.3, 1.3, 16.2]), fov: 60, gf: { row: ROW, speed: SPD, ...HB, spl: [SPL(0.5, 19.5, gt - u + 0.85)] },
  fish: FLY('g', [0.3, 2.3, 15.6], [0.5, -1, 19.5], 1.4, u, 0.0, 0.85, 0.5), actors: [A(GSAM, 0, 0, 15.1, { expr: 'smile', L: 'down', R: u < 0.3 ? 'up' : 'point' }, gt, 0.2)] }));
sh(W(12), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [0.9, 2.3, 12.4], [0.8, 2.1, 13.0], [0, 0.2, 20], [0, 0.2, 20]), fov: 56, gf: { row: ROW, speed: SPD, ...HB, spl: [SPL(-1, 20.5, gt - u + 0.8), SPL(0.8, 21.5, gt - u - 0.6), SPL(-0.5, 22.5, gt - u - 1.2)] },
  fish: [...FLY('g', [0.3, 2.2, 15.5], [-1, -1, 20.5], 1.4, u, 0.0, 0.8), FI('g', 0.7, 0.07, 14.5, 1.2, 0.4, 0, Math.PI / 2), FI('g', 0.9, 0.07, 14.2, 2.0, 0.4, 0, Math.PI / 2), FI('g', 0.6, 0.15, 14.3, 0.4, 0.4, 0, Math.PI / 2)],
  actors: [A(GSAM, 0, 0, 15.1, { expr: 'smile', L: 'down', R: u < 0.35 ? 'up' : 'reach', props: u > 0.9 ? ['gfish'] : [] }, gt, 0)] }));
// ===== L1 "One gold fish sold for fifty dollars. The whole harbor thought he was crazy."
sh(LST[1], (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-4.9, 1.6, -3.4], [-5.25, 1.48, -4.1], [-5.6, 1.35, -5.1], [-5.6, 1.4, -5.1]), fov: 44, minD: 0.3, gf: { ...HB },
  actors: [A('gSell', -6.6, 0, -6.7, { expr: 'smug', L: 'hip', R: 'point' }, gt, 0.3)] }));
sh(W(20), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-5.6, 1.7, -1.9], [-5.9, 1.65, -2.4], [-6.6, 1.55, -5.4], [-6.6, 1.6, -5.4]), fov: 50, gf: { ...HB },
  actors: [A('gSell', -7.0, 0, -6.6, { expr: 'joy', L: 'hip', R: 'up', props: ['gfish'] }, gt, 0.2), A('gF3', -5.6, 0, -4.1, { expr: 'joy', L: 'down', R: 'reach', props: ['cash'] }, gt, -2.6), A('gF4', -8.3, 0, -3.9, { expr: 'shock', L: 'cheek', R: 'reach', props: ['cash'] }, gt, 2.6)] }));
sh(W(22), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-0.6, 1.75, 3.4], [-0.7, 1.7, 2.6], [0.4, 1.4, -3], [0.4, 1.4, -3]), fov: 60, gf: { row: ROW, speed: SPD, ...HB },
  actors: CROWD.map(([w, x, z], i) => A(w, x, 0, z, { expr: 'laugh', L: i % 2 ? 'belly' : 'hip', R: 'point', tilt: (i % 2 ? 1 : -1) * 0.12 }, gt + i * 0.3, 0.05 * (i - 3))) }));
sh(W(28), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-2.1, 1.65, 1.5], [-2.2, 1.65, 1.1], [-2.25, 1.5, -3.1], [-2.25, 1.5, -3.1]), fov: 50, minD: 0.4, gf: { ...HB },
  actors: [A('gF2', -2.9, 0, -2.9, { expr: 'laugh', L: 'belly', R: 'head', tilt: 0.15 }, gt, 0.3), A('gF3', -1.6, 0, -3.3, { expr: 'laugh', L: 'cheek', R: 'point', tilt: -0.12 }, gt, -0.1)] }));
// ===== L2 REX "Fifty bucks, old man! You're throwing money in the water!"
sh(LST[2], (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [0.4, 0.75, 11.4], [0.6, 0.85, 11.0], [1.0, 1.75, 8.4], [1.0, 1.75, 8.4]), fov: 48, minD: 0.4, gf: { row: ROW, speed: SPD, ...HB },
  actors: [A(GREX, 1.0, 0, 8.4, { expr: 'laugh', talk: lip(gt), L: 'hip', R: 'point', props: ['watch2'] }, gt, 0.1)] }));
sh(W(33), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-0.7, 1.75, 16.7], [-0.6, 1.7, 16.2], [0.8, 1.45, 10.5], [0.8, 1.45, 10.5]), fov: 46, gf: { row: ROW, speed: SPD, ...HB },
  actors: [A(GSAM, 0, 0, 15.1, { expr: 'calm', L: 'down', R: 'down', props: ['gfish'] }, gt, Math.PI + 0.1), A(GREX, 0.8, 0, 10.5, { expr: 'angry', talk: lip(gt), L: 'out', R: 'out', props: ['watch2'] }, gt, -0.1)] }));
sh(W(35), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [2.8, 1.0, 14.8], [2.6, 0.95, 15.2], [0, 0.9, 15.7], [0, 0.85, 15.8]), fov: 56, minD: 0.4, gf: { row: ROW, speed: SPD, ...HB, spl: [SPL(0.15, 16.6, gt - u + 0.7, -1, 0.7)] },
  fish: FLY('g', [0.15, 0.45, 16.1], [0.15, -1, 16.6], 0.1, u, 0.35, 0.4), actors: [A(GSAM, 0, 0, 15.5, { expr: 'smile', legs: 'kneel', L: 'down', R: 'reach', props: u < 0.35 ? ['gfish'] : [] }, gt, 0)] }));
// ===== L3 "Rex kept every gold fish he caught. New boat. New watch. Big laugh."
sh(LST[3], (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [6.4, 0.6, 10.6], [6.0, 0.8, 10.2], [3.9, 0.1, 7.8], [3.9, 0.2, 7.8]), fov: 50, gf: { row: ROW, speed: SPD, ...HB },
  fish: [[0, 0.0, 0], [0.25, 0.02, 0.2], [-0.2, 0.05, 0.1], [0.1, 0.12, -0.1], [-0.1, 0.16, 0.25], [0.3, 0.1, -0.2], [0.0, 0.22, 0.1]].map(([dx, dy, dz], i) => FI('g', 3.6 + dx, -0.62 + dy, 6.9 + dz, i * 1.3, 0.42, 0, Math.PI / 2)),
  actors: [A(GREX, 4.0, -0.8, 7.8, { expr: 'joy', L: 'hip', R: 'up', props: ['gfish', 'watch2'] }, gt, 0.9)] }));
sh(W(46), (u, D, gt) => { const bx = -14 + u * 13; return (at('H'), { preset: 'gfH', cam: X([bx + 3.0, 0.4, 27.5]), look: X([bx, 0.6, 30]), fov: 54, minD: 0.4, gf: { row: ROW, ...HB, speed: [bx, -0.55, 30, Math.PI / 2, 0, -0.05], spl: [0, 1, 2, 3, 4, 5].map((k) => SPL(bx - 1.6 - k * 0.3, 30 + (k % 2 ? 0.9 : -0.9), gt - k * 0.13 - 0.0, -1, 0.9)) },
  actors: [A(GREX, bx - 0.35, -0.8, 29.6, { expr: 'joy', L: 'up', R: 'wheel', props: ['watch2'] }, gt, Math.PI / 2 - 0.4)] }); });
sh(W(48), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [1.5, 1.85, 9.5], [1.35, 1.8, 9.2], [0.9, 1.7, 8.4], [0.9, 1.7, 8.4]), fov: 44, minD: 0.3, flash: u < 0.12 ? 0.3 : 0, gf: { row: ROW, speed: SPD, ...HB },
  actors: [A(GREX, 1.0, 0, 8.4, { expr: 'smug', L: 'cheek', R: 'hip', props: ['watch2'] }, gt, 0.5)] }));
sh(W(50), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [0.8, 1.2, 10.1], [0.9, 1.1, 9.8], [1.0, 1.85, 8.4], [1.0, 1.9, 8.4]), fov: 44, minD: 0.3, gf: { row: ROW, speed: SPD, ...HB },
  actors: [A(GREX, 1.0, 0, 8.4, { expr: 'laugh', L: 'belly', R: 'point', tilt: 0.18, lean: -0.15, props: ['watch2'] }, gt, 0.1)] }));
// ===== L4 "Sam stayed poor. Patched nets. Empty pockets."
sh(LST[4], (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [2.6, 1.2, 3.4], [2.3, 1.15, 3.0], [0.4, 0.85, 1.0], [0.4, 0.85, 1.0]), fov: 50, gf: { row: ROW, speed: SPD, ...HB },
  actors: [A(GSAM, 0.6, 0.45, 1.0, { expr: 'sad', legs: 'sit', L: 'reach', R: 'reach', props: ['needle'] }, gt, 0.7)] }));
sh(W(55), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [1.9, 1.5, 2.7], [1.8, 1.45, 2.5], [0.6, 1.25, 1.0], [0.6, 1.25, 1.0]), fov: 44, minD: 0.3, gf: { row: ROW, ...HB },
  actors: [A(GSAM, 0.6, 0.45, 1.0, { expr: 'sad', legs: 'sit', L: 'reach', R: 'reach', props: ['needle'] }, gt, 0.7)] }));
sh(W(57), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [1.3, 1.55, 4.2], [1.15, 1.5, 3.8], [0.6, 1.3, 1.2], [0.6, 1.35, 1.2]), fov: 44, minD: 0.4, gf: { row: ROW, ...HB },
  actors: [A(GSAM, 0.6, 0, 1.4, { expr: 'sad', L: 'out', R: 'out' }, gt, 0.2)] }));
// ===== L5 "But every time Sam let one go, he did something strange. He watched where it swam."
sh(LST[5], (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [2.8, 0.9, 15.2], [2.6, 0.9, 15.5], [0, 0.95, 15.7], [0, 0.9, 15.8]), fov: 56, minD: 0.4, gf: { row: ROW, speed: SPD, ...HB, spl: [SPL(0.15, 16.6, gt - u + 1.0, -1, 0.7)] },
  fish: FLY('g', [0.15, 0.45, 16.1], [0.15, -1, 16.6], 0.1, u, 0.6, 0.4), actors: [A(GSAM, 0, 0, 15.5, { expr: 'smile', legs: 'kneel', L: 'down', R: 'reach', props: u < 0.6 ? ['gfish'] : [] }, gt, 0)] }));
sh(W(66), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-0.9, 0.7, 12.2], [-0.7, 0.75, 12.9], [0.2, 1.8, 22], [0.2, 1.8, 22]), fov: 56, gf: { row: ROW, speed: SPD, ...HB },
  actors: [A(GSAM, 0, 0, 15.4, { expr: 'worried', L: 'down', R: 'head' }, gt, 0.05)] }));
sh(W(70), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [0.6, 3.2, 15.6], [0.5, 3.4, 16.3], [0.3, -1, 18.6], [0.3, -1, 19.9]), fov: 50, gf: { row: ROW, ...HB },
  fish: [FI('g', 0.3 + Math.sin(u * 4) * 0.2, -1.02, 17.4 + u * 2.4, Math.cos(u * 4) * 0.2, 0.62, 0, 0)], actors: [A(GSAM, 0, 0, 15.4, { expr: 'worried', L: 'down', R: 'head' }, gt, 0.05)] }));
// ===== L6 "Always the same way. Past the rocks. Into the black water nobody fished."
sh(LST[6], (u, D, gt) => (at('O'), { preset: 'gfO', ...mv(u, D, [1.6, 2.4, 3], [1.3, 2.6, 1.8], [0, 0, -3], [0, 0, -5]), fov: 54, gf: { ...HB, gulls: [0, 7, -6, 8] },
  fish: [0, 1, 2].map((k) => FI('g', (k - 1) * 0.7, -0.04, -2 * k - u * 2.6, Math.PI, 0.62, 0, 0)) }));
sh(W(79), (u, D, gt) => (at('O'), { preset: 'gfO', ...mv(u, D, [5.0, 0.5, -4.6], [5.2, 0.5, -5.6], [6.2, 0.1, -8.5], [6.6, 0.3, -12]), fov: 52, minD: 0.3,
  fish: [FI('g', 6.0, -0.03, -7.0 - u * 4, Math.PI, 0.65, 0, 0)] }));
sh(W(82), (u, D, gt) => (at('O'), { preset: 'gfO', ...mv(u, D, [1.5, 5.5, -12], [1.0, 5.0, -16], [0, 0, -55], [0, 0, -58]), fov: 54, gf: { sil: 0 },
  fish: [FI('g', 0.5, -0.03, -24 - u * 6, Math.PI, 0.55, 0, 0)] }));
sh(W(86), (u, D, gt) => (at('O'), { preset: 'gfO', ...mv(u, D, [-2.5, 1.4, -26], [-3.0, 1.3, -27.5], [-5, 1.0, -34], [-5, 1.0, -34]), fov: 46, minD: 0.5, gf: { sil: 0 } }));
// ===== L7 "One morning, Sam tied a tiny red ribbon to a gold fish's tail… and let it go."
sh(LST[7], (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [2.0, 1.3, 3.2], [1.8, 1.25, 2.8], [0.6, 1.0, 1.0], [0.6, 1.0, 1.0]), fov: 46, minD: 0.4, gf: { row: ROW, speed: SPD, ...HB },
  actors: [A(GSAM, 0.6, 0.45, 1.0, { expr: 'smile', legs: 'sit', L: 'reach', R: 'reach', props: ['gfishR'] }, gt, -0.9)] }));
sh(W(93), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [0.75, 0.95, 1.75], [0.7, 0.85, 1.55], [0.6, 0.48, 1.0], [0.6, 0.48, 1.0]), fov: 42, minD: 0.2, gf: { row: ROW, ...HB },
  fish: [FI('r', 0.62, 0.5, 1.0, 1.2, 0.5, 0, Math.PI / 2)], actors: [A(GSAM, 0.0, 0, 0.9, { expr: 'smile', legs: 'kneel', L: 'reach', R: 'reach' }, gt, 1.3)] }));
sh(W(101), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [2.8, 1.1, 18.6], [2.6, 1.0, 18.2], [0.2, 0.8, 15.8], [0.2, 0.6, 16.1]), fov: 58, minD: 0.4, gf: { row: ROW, speed: SPD, ...HB, spl: [SPL(0.15, 16.6, gt - u + 0.55, -1, 0.7)] },
  fish: u < 0.25 ? [] : u < 0.55 ? FLY('r', [0.15, 0.45, 16.1], [0.15, -1, 16.6], 0.1, u, 0.25, 0.3) : [FI('r', 0.2, -1.02, 16.8 + (u - 0.55) * 4, 0, 0.5, 0, 0)],
  actors: [A(GSAM, 0, 0, 15.5, { expr: 'smile', legs: 'kneel', L: 'down', R: 'reach', props: u < 0.25 ? ['gfishR'] : [] }, gt, 0)] }));
// ===== L8 "He rowed after it. All day."
sh(LST[8], (u, D, gt) => { const bz = 14 - u * 5; return (at('O'), { preset: 'gfO', cam: X([2.2, 2.4, bz + 6.5]), look: X([0, 0.6, bz - 3]), fov: 54, gf: { rowO: [0, 0.38, bz, Math.PI], rowK: gt * 0.9, gulls: [0, 7, bz, 7] },
  fish: [FI('r', 0.3, -0.03, bz - 5, Math.PI, 0.5, 0, 0)], actors: [A(GSAM, 0, 0.2, bz + 0.1, { expr: 'stern', legs: 'sit', L: 'reach', R: 'reach', lean: Math.sin(gt * 5.6) * 0.25 }, gt, 0)] }); });
sh(W(109), (u, D, gt) => { const bz = -30 - u * 4; return (at('O'), { preset: 'gfOs', cam: X([5.5, 0.8, bz + 1]), look: X([0, 0.7, bz]), fov: 50, gf: { rowO: [0, 0.38, bz, Math.PI], rowK: gt * 0.9, sil: 0 },
  actors: [A(GSAM, 0, 0.2, bz + 0.1, { expr: 'stern', legs: 'sit', L: 'reach', R: 'reach', lean: Math.sin(gt * 5.6) * 0.25 }, gt, 0)] }); });
// ===== L9 "At sunset, the ribbon stopped. Right above a dark shape on the sea floor."
sh(LST[9], (u, D, gt) => (at('O'), { preset: 'gfOs', ...mv(u, D, [-10, 2.2, -42], [-9, 2.0, -44], [0, 1.0, -57], [0, 1.0, -57.5]), fov: 52, gf: { rowO: [0, 0.38, -56.8, Math.PI], rowK: null },
  actors: [A(GSAM, 0, 0.2, -56.7, { expr: 'calm', legs: 'sit', L: 'down', R: 'down' }, gt, 0)] }));
sh(W(115), (u, D, gt) => (at('O'), { preset: 'gfOs', ...mv(u, D, [1.6, 0.75, -57.4], [1.4, 0.7, -57.8], [-0.1, 0.0, -59.9], [-0.1, 0.0, -59.9]), fov: 50, minD: 0.4, gf: { rowO: [0, 0.38, -56.8, Math.PI], rowK: null },
  fish: [FI('r', Math.cos(gt * 1.5) * 0.35, -0.04, -59.6 + Math.sin(gt * 1.5) * 0.35, -gt * 1.5, 0.7, 0, 0)] }));
sh(W(116), (u, D, gt) => (at('O'), { preset: 'gfOs', ...mv(u, D, [0.4, 6, -55.5], [0.4, 15, -56.5], [0, -5, -59.5], [0, -5, -60]), fov: 54, gf: { rowO: [0, 0.38, -56.8, Math.PI], rowK: null, wop: 0.3, dark: 0 },
  actors: [A(GSAM, 0, 0.2, -56.7, { expr: 'shock', legs: 'sit', L: 'down', R: 'down' }, gt, Math.PI)] }));
sh(W(120), (u, D, gt) => (at('O'), { preset: 'gfOs', ...mv(u, D, [2.7, 1.1, -55.5], [2.5, 1.05, -55.8], [0.2, 0.8, -57.2], [0.2, 0.8, -57.2]), fov: 50, minD: 0.4, gf: { rowO: [0, 0.38, -56.8, Math.PI], rowK: null },
  actors: [A(GSAM, 0.2, 0.2, -57.2, { expr: 'shock', legs: 'kneel', L: 'down', R: 'cheek', lean: 0.5 }, gt, 1.9)] }));
// ===== L10 "Sam dove."
sh(LST[10], (u, D, gt) => { const k = Math.min(1, u / 0.85); const p = ARC([0.6, 0.6, -57.5], [2.2, -1.6, -58.5], 0.7, k); return (at('O'), { preset: 'gfOs', ...mv(u, D, [6.5, 2.0, -52.5], [6.2, 1.8, -53], [1.4, 0.4, -58], [1.6, 0.1, -58.3]), fov: 60, gf: { rowO: [0, 0.38, -56.8, Math.PI], rowK: null, spl: [SPL(2.0, -58.4, gt - u + 0.55, 0, 1.3)] },
  actors: [A(GSAM, p[0], p[1], p[2], { expr: 'stern', L: 'up', R: 'up', pitch: 0.3 + k * 1.3 }, gt, 1.7)] }); });
// ===== L11 "A sunken ship. Three hundred years old."
sh(LST[11], (u, D, gt) => (at('U'), { preset: 'gfU', ...mv(u, D, [-4, 9.5, 12], [-3.2, 8.4, 9], [2, 2.5, -12], [2, 2.5, -12]), fov: 58, gf: { bub: [GFX(-1 + u * 1.5), 7.6 - u * 1.5, 4.5 - u * 3, 4] },
  actors: [A('gSamW', -1 + u * 1.5, 7.2 - u * 1.5, 4.5 - u * 3, { expr: 'shock', L: 'up', R: 'up', pitch: 1.1 }, gt, Math.PI - 0.35)] }));
sh(W(130), (u, D, gt) => (at('U'), { preset: 'gfU', ...mv(u, D, [10, 3, -4], [8.5, 3.6, -7], [3, 3.5, -15], [3, 3.8, -15]), fov: 58,
  fish: [0, 1, 2, 3, 4, 5].map((k) => { const a = gt * 0.6 + k * 1.05; return FI('g', 3 + Math.cos(a) * 5, 2 + k * 0.5, -14 + Math.sin(a) * 5, a + Math.PI, 0.45, 0, 0); }) }));
// ===== L12 "And the gold fish were swimming in and out of a broken chest… full of gold coins."
sh(LST[12], (u, D, gt) => (at('U'), { preset: 'gfU', ...mv(u, D, [2.6, 2.4, 4.6], [2.0, 2.0, 3.6], [-1.2, 0.9, -2], [-1.2, 0.9, -2]), fov: 56,
  fish: [...Array(14).keys()].map((k) => { const a = gt * (0.7 + (k % 3) * 0.15) + k * 0.45; const r = 1.6 + (k % 4) * 0.6; return FI('g', -1.4 + Math.cos(a) * r, 0.9 + (k % 5) * 0.35, -2 + Math.sin(a) * r * 0.7, -a, 0.45, 0, 0); }) }));
sh(W(139), (u, D, gt) => (at('U'), { preset: 'gfU', ...mv(u, D, [0.6, 1.6, 0.9], [0.3, 1.5, 0.5], [-1.5, 0.9, -2.0], [-1.5, 0.9, -2.0]), fov: 50, minD: 0.4,
  fish: [0, 1, 2, 3, 4].map((k) => { const q = ((gt * 0.5 + k / 5) % 1); const p = ARC([-1.5, 1.0, -2.0], [-1.5 + Math.cos(k * 1.3) * 2.6, 1.6, -2 + Math.sin(k * 1.3) * 2.0], 0.6, q < 0.5 ? q * 2 : 2 - q * 2); return FI('g', p[0], p[1], p[2], k * 1.3 + (q < 0.5 ? 0 : Math.PI) + Math.PI / 2, 0.42, 0, 0); }) }));
sh(W(146), (u, D, gt) => (at('U'), { preset: 'gfU', ...mv(u, D, [-2.8, 3.5, -4.0], [-3.0, 3.6, -4.3], [0.2, 1.3, 1.2], [0.2, 1.35, 1.2]), fov: 56, minD: 0.4, gf: { bub: [GFX(0.4), 2.4, 1.5, 3] },
  fish: [0, 1, 2, 3].map((k) => FI('g', -1.4 + Math.cos(gt + k * 1.6) * 1.4, 1.0 + k * 0.3, -2 + Math.sin(gt + k * 1.6), -gt - k * 1.6, 0.42, 0, 0)),
  actors: [A('gSamW', 0.4, 0.9, 1.4, { expr: 'shock', L: 'out', R: 'out', pitch: 0.4 }, gt, -2.6)] }));
// ===== L13 "Rex sold the fish. Sam followed them."
sh(LST[13], (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-4.7, 1.7, -2.4], [-5.0, 1.65, -2.9], [-6.2, 1.5, -4.6], [-6.2, 1.55, -4.6]), fov: 48, gf: { ...HB },
  actors: [A(GREX, -6.4, 0, -4.4, { expr: 'smug', L: 'up', R: 'reach', props: ['gfish', 'cash2', 'watch2'] }, gt, 0.6), A('gF5', -4.9, 0, -4.0, { expr: 'smile', L: 'down', R: 'reach' }, gt, -1.8)] }));
sh(W(155), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-6.4, 1.5, 11.5], [-5.8, 1.6, 10.6], [-2.4, 0.2, 6.2], [-2.4, 0.3, 6.2]), fov: 54, gf: { row: [-2.6, -0.62, 6.6 + (1 - Math.min(1, u * 2)) * 2, 0], speed: SPD, coins: 1, ...HB },
  actors: [A(GSAM, -2.6, -0.8, 6.0 + (1 - Math.min(1, u * 2)) * 2, { expr: 'joy', L: 'up', R: 'up' }, gt, 1.4), A('gF2', -0.6, 0, 5.2, { expr: 'shock', L: 'cheek', R: 'cheek' }, gt, -1.6), A('gF3', -0.7, 0, 7.0, { expr: 'shock', L: 'cheek', R: 'point' }, gt, -1.8), A('gF6', -0.9, 0, 8.6, { expr: 'joy', L: 'up', R: 'up' }, gt, -1.9)] }));
// ===== L14 REX "Where did you find all that?"
sh(LST[14], (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-2.0, 1.55, 6.2], [-1.85, 1.6, 5.95], [-0.8, 1.6, 5.0], [-0.8, 1.65, 5.0]), fov: 46, minD: 0.4, gf: { row: [-2.6, -0.62, 6.6, 0], coins: 1, speed: SPD, ...HB },
  actors: [A(GREX, -0.8, 0, 5.0, { expr: 'shock', talk: lip(gt), L: 'reach', R: 'out', props: ['watch2'] }, gt, -1.0)] }));
// ===== L15 SAM "Right where I let it go." — he throws one back (loop)
sh(LST[15], (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-0.7, 1.1, 7.8], [-0.9, 1.15, 7.6], [-2.6, 0.9, 6.1], [-2.7, 0.8, 6.3]), fov: 50, minD: 0.4, gf: { row: [-2.6, -0.62, 6.6, 0], coins: 1, speed: SPD, ...HB, spl: [SPL(-4.6, 9.4, gt - u + 1.6, -1, 0.9)] },
  fish: FLY('g', [-2.5, 1.3, 6.0], [-4.6, -1, 9.4], 1.0, u, 1.0, 0.6), actors: [A(GSAM, -2.6, -0.8, 6.1, { expr: u < 0.6 ? 'smug' : 'joy', talk: lip(gt), L: 'down', R: u < 0.55 ? 'reach' : 'up', props: u < 1.0 ? ['gfish'] : [] }, gt, 1.2)] }));
