// WHY DID HE PAY $1 MILLION FOR A BROKEN CLOCK — shot plan
Object.assign(SX, { A: 3600, G: 3800, Q: 4000 });
const KSAM = 'gSam', KREX = 'gRex', KAUC = 'ckAuc', KOLD = 'ckOld';
const CL = (x, y, z, ry = 0, s = 1, rx = 0) => [...X([x, y, z]), ry, s, rx];
const TAU = Math.PI * 2, HST = [TAU * 10.2 / 12, TAU * 0.17], H3 = [Math.PI / 2, Math.PI * 1.5], NOW = (t) => [TAU * (3 + t / 60) / 12, TAU * 0.75 + t * 0.1];
const PED = () => CL(0, 1.94, -8.9, 0, 0.7);
const lab = (s, t, col, up = -0.35) => popA(s, t, up, col);
const GOLDC = ['#fff6a0', '#ffd21a', '#e88a00'], REDC = ['#ffd0c8', '#ff4a3a', '#a8100a'], WHC = ['#ffffff', '#e8f0ff', '#8aa0c8'];
// seated bidders (row, col, side) -> laughing crowd
const SEATS = [['ckB1', 0, 1, -1], ['ckB2', 0, 2, -1], ['ckB3', 0, 1, 1], ['ckB4', 0, 2, 1], ['ckB5', 1, 0, -1], ['ckB6', 1, 1, 1], ['ckB2', 1, 2, -1], ['ckB1', 1, 0, 1], ['ckB3', 2, 1, -1], ['ckB5', 2, 1, 1], ['ckB4', 2, 0, -1], ['ckB6', 2, 2, 1]];
const seat = (r, c, s) => [s * (2.2 + c * 1.15), r * 1.9 - 2.5];
const CROWD = (gt, ex = 'laugh', skip = -1) => SEATS.filter((_, i) => i !== skip).map(([w, r, c, s], i) => { const [x, z] = seat(r, c, s); return A(w, x, 0.55, z + 0.08, { expr: ex, legs: 'sit', L: ex === 'laugh' ? (i % 2 ? 'belly' : 'down') : 'down', R: ex === 'laugh' ? (i % 3 ? 'point' : 'belly') : 'cheek', tilt: ex === 'laugh' ? (i % 2 ? 0.14 : -0.12) : 0 }, gt + i * 0.37, Math.PI); });
// square: crowd ring around the dig spot (-6, 3)
const DG = [-6, 3];
const RING = [['ckT1', 2.6, 0.2], ['ckB2', 2.9, 0.75], ['ckT2', 2.7, 1.3], ['ckB3', 3.0, 1.85], ['ckT3', 2.6, 2.4], ['ckB1', 2.9, 2.95], ['ckB6', 2.7, 3.6], ['ckT1', 3.0, 4.2], ['ckB4', 2.6, 4.8], ['ckB5', 2.9, 5.4]];
const TOWN = (gt, ex = 'laugh', from = 0, to = 10) => RING.slice(from, to).map(([w, r, a], i) => { const x = DG[0] + Math.cos(a) * r, z = DG[1] + Math.sin(a) * r; const yaw = Math.atan2(DG[0] - x, DG[1] - z);
  return A(w, x, 0, z, { expr: ex, L: ex === 'laugh' ? (i % 2 ? 'belly' : 'hip') : ex === 'shock' ? 'cheek' : 'down', R: ex === 'laugh' ? 'point' : ex === 'shock' ? (i % 2 ? 'head' : 'cheek') : 'down', tilt: ex === 'laugh' ? (i % 2 ? 0.14 : -0.12) : 0 }, gt + i * 0.41, yaw); });
const SPIN = (u, a, b) => { if (u < a) return HST; if (u > b) return H3; const k = (u - a) / (b - a), e = 1 - Math.pow(1 - k, 3); return [HST[0] + (H3[0] + TAU * 3 - HST[0]) * e, HST[1] + (H3[1] + TAU * 22 - HST[1]) * e]; };
const BOXIN = { box: [0, -1.2, 0, 0.15] }, BOXUP = { box: [1.9, 0, 0.5, 0.5] };
const SQ = (o = {}) => ({ preset: 'ckQ', ...o });
const BUD = (u) => ({ board: ['$1,000,000', 'SOLD', u] });

// ===== L0 HOOK "Old Sam just paid one million dollars… for a broken clock."
sh(0, (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [-1.9, 2.25, -6.3], [-2.1, 2.3, -6.7], [-3.1, 2.15, -9.3], [-3.1, 2.2, -9.3]), fov: 48, minD: 0.3, flash: u > 0.3 && u < 0.42 ? 0.5 : 0, shake: u > 0.32 && u < 0.6 ? 0.4 : 0,
  ck: { clock: PED(), ...BUD(u > 0.33 ? 1 : 0) }, actors: [A(KAUC, -3.2, 0.8, -9.35, { expr: 'shock', talk: lip(gt), L: 'down', R: u < 0.33 ? 'up' : 'reach', props: ['gavel'] }, gt, 0.15)] }));
sh(W(3), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [2.6, 1.7, -5.0], [2.45, 1.6, -4.6], [2.3, 1.45, -2.3], [2.3, 1.5, -2.3]), fov: 50, ck: { clock: PED(), ...BUD(1) },
  actors: [A(KSAM, 2.2, 0, -2.3, { expr: 'joy', L: 'down', R: 'up', props: ['paddle'] }, gt, Math.PI), lab('$1,000,000', u, GOLDC, -0.2)] }));
sh(W(7), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [0.15, 2.45, -7.4], [0.05, 2.45, -7.95], [0, 2.5, -8.9], [0, 2.5, -8.9]), fov: 46, minD: 0.2, ck: { clock: PED(), ...BUD(1) }, actors: [lab('BROKEN', u - 0.25, REDC, -0.2)] }));
sh(W(10), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [1.3, 1.95, -5.9], [1.1, 1.95, -6.3], [0.3, 2.0, -8.5], [0.3, 2.0, -8.5]), fov: 52, ck: { clock: CL(0.5, 1.62, -7.82, -0.15, 0.5), ...BUD(1) },
  actors: [A(KSAM, 0.45, 0.8, -8.4, { expr: 'smile', L: 'reach', R: 'reach' }, gt, -0.15)] }));
// ===== L1 "The whole auction hall laughed. Even the man who sold it."
sh(LST[1], (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [-0.6, 1.9, -4.4], [-0.3, 2.1, -4.8], [-4.0, 1.0, 0.0], [-4.2, 1.0, 0.2]), fov: 60, ck: { ...BUD(1) }, actors: CROWD(gt) }));
sh(W(16), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [-2.0, 1.35, -4.4], [-2.1, 1.3, -4.1], [-2.2, 1.35, -2.4], [-2.2, 1.35, -2.4]), fov: 50, minD: 0.3, ck: { ...BUD(1) },
  actors: [A(KREX, -2.2, 0.55, -2.42, { expr: 'laugh', legs: 'sit', L: 'belly', R: 'point', tilt: 0.16, props: ['watch2'] }, gt, Math.PI), ...CROWD(gt).slice(4, 8)] }));
// ===== L2 KREX "A million dollars? For my junk? It hasn't ticked in twenty years!"
sh(LST[2], (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [-0.9, 1.5, -3.4], [-1.0, 1.55, -3.0], [-1.5, 1.6, -5.3], [-1.5, 1.6, -5.3]), fov: 48, minD: 0.3, ck: { ...BUD(1) },
  actors: [A(KREX, -1.5, 0, -5.4, { expr: 'laugh', talk: lip(gt), L: 'hip', R: 'point', props: ['watch2'] }, gt, -0.3)] }));
sh(W(25), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [0.3, 1.6, -1.9], [0.1, 1.6, -2.2], [0.1, 1.4, -6.0], [0.1, 1.4, -6.0]), fov: 56, ck: { clock: CL(0.45, 1.0, -5.75, -0.6, 0.5), ...BUD(1) },
  actors: [A(KREX, -0.6, 0, -6.0, { expr: 'angry', talk: lip(gt), L: 'out', R: 'out', props: ['watch2'] }, gt, Math.PI / 2 - 0.6), A(KSAM, 0.8, 0, -6.1, { expr: 'calm', L: 'reach', R: 'reach' }, gt, -Math.PI / 2 + 0.6)] }));
sh(W(28), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [0.12, 1.42, -5.05], [0.18, 1.42, -5.25], [0.45, 1.38, -5.75], [0.45, 1.38, -5.75]), fov: 46, minD: 0.1, ck: { clock: CL(0.45, 1.0, -5.75, -0.6, 0.5), ...BUD(1) },
  actors: [lab('20 YEARS', u - 0.3, WHC, -0.2)] }));
// ===== L3 "Rex was the richest man in town. Sam was the poorest."
sh(LST[3], (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [-1.4, 1.2, -3.6], [-1.35, 1.3, -3.9], [-1.6, 1.75, -5.4], [-1.6, 1.75, -5.4]), fov: 48, minD: 0.3, ck: { ...BUD(1) },
  actors: [A(KREX, -1.6, 0, -5.4, { expr: 'smug', L: 'hip', R: 'cheek', props: ['watch2', 'cash'] }, gt, 0.25), lab('RICHEST', u - 0.2, GOLDC)] }));
sh(W(41), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [1.9, 1.6, -3.7], [1.85, 1.55, -3.95], [1.4, 1.5, -6.1], [1.4, 1.5, -6.1]), fov: 48, minD: 0.3, ck: { clock: CL(1.42, 0.92, -5.72, 0.1, 0.45), ...BUD(1) },
  actors: [A(KSAM, 1.4, 0, -6.1, { expr: 'sad', L: 'reach', R: 'reach' }, gt, 0.1), lab('POOREST', u - 0.2, WHC)] }));
// ===== L4 "So where did Sam get a million? He sold everything. His house. His boat. Everything."
sh(LST[4], (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [1.4, 1.45, -4.5], [1.45, 1.5, -4.75], [1.4, 1.45, -6.1], [1.4, 1.5, -6.1]), fov: 46, minD: 0.2, ck: { clock: CL(1.42, 0.92, -5.72, 0.1, 0.45), ...BUD(1) },
  actors: [A(KSAM, 1.4, 0, -6.1, { expr: 'worried', L: 'reach', R: 'reach' }, gt, 0.1), lab('$1,000,000?', u - 0.1, GOLDC)] }));
sh(W(52), (u, D, gt) => (at('G'), { preset: 'ckG', ...mv(u, D, [2.6, 2.4, 3.6], [2.3, 2.3, 3.3], [-0.6, 0.6, -1.4], [-0.6, 0.7, -1.4]), fov: 62, actors: [lab('SOLD', u - 0.15, REDC)] }));
sh(W(55), (u, D, gt) => (at('G'), { preset: 'ckG', ...mv(u, D, [-0.3, 1.5, 0.6], [-0.6, 1.5, 0.4], [-2.4, 0.4, 1.8], [-2.4, 0.4, 1.8]), fov: 56, actors: [lab('HOUSE: SOLD', u - 0.1, REDC)] }));
sh(W(57), (u, D, gt) => (at('H'), { preset: 'gfH', ...mv(u, D, [-0.4, 1.4, 1.2], [-0.2, 1.3, 1.8], [-2.6, -0.4, 6], [-2.6, -0.4, 6]), fov: 52, gf: { row: [-2.6, -0.62, 6, 0], gulls: [0, 8, 6, 9] }, actors: [lab('BOAT: SOLD', u - 0.1, REDC)] }));
sh(W(59), (u, D, gt) => (at('G'), { preset: 'ckG', ...mv(u, D, [0.2, 1.5, 2.3], [0.2, 1.55, 1.9], [0.4, 1.4, -0.4], [0.4, 1.45, -0.4]), fov: 50, minD: 0.3, ck: { clock: CL(0.4, 0.92, -0.05, 0, 0.45) },
  actors: [A(KSAM, 0.4, 0, -0.45, { expr: 'sad', L: 'reach', R: 'reach' }, gt, 0)] }));
// ===== L5 "In his empty little room, Sam wound the clock once."
sh(LST[5], (u, D, gt) => (at('G'), { preset: 'ckG', ...mv(u, D, [2.9, 2.9, 3.9], [2.7, 2.6, 3.4], [0.4, 0.9, -1.2], [0.4, 0.9, -1.2]), fov: 60, ck: { clock: CL(0.75, 0.82, -1.45, 0.3, 0.45) },
  actors: [A(KSAM, 0.5, 0.48, -0.5, { expr: 'calm', legs: 'sit', L: 'reach', R: 'reach' }, gt, Math.PI + 0.2)] }));
sh(W(65), (u, D, gt) => (at('G'), { preset: 'ckG', ...mv(u, D, [0.25, 1.35, -0.85], [0.3, 1.3, -0.95], [0.75, 1.15, -1.45], [0.75, 1.15, -1.45]), fov: 50, minD: 0.1, ck: { clock: CL(0.75, 0.82, -1.45, 0.3, 0.45), hands: SPIN(u, 0.75, 9) },
  actors: [A(KSAM, 0.5, 0.48, -0.5, { expr: 'calm', legs: 'sit', L: 'reach', R: 'reach' }, gt, Math.PI + 0.2)] }));
// ===== L6 "The hands spun… and stopped. Three. And nine."
sh(LST[6], (u, D, gt) => (at('G'), { preset: 'ckG', ...mv(u, D, [0.98, 1.24, -0.98], [0.92, 1.24, -1.05], [0.75, 1.21, -1.45], [0.75, 1.21, -1.45]), fov: 44, minD: 0.05, shake: u < 0.75 ? 0.12 : 0, flash: u > 0.74 && u < 0.84 ? 0.35 : 0,
  ck: { clock: CL(0.75, 0.82, -1.45, 0.3, 0.45), hands: SPIN(u, -0.5, 0.78) } }));
sh(W(75), (u, D, gt) => (at('G'), { preset: 'ckG', ...mv(u, D, [0.94, 1.24, -1.04], [0.92, 1.24, -1.07], [0.75, 1.21, -1.45], [0.75, 1.21, -1.45]), fov: 44, minD: 0.05, ck: { clock: CL(0.75, 0.82, -1.45, 0.3, 0.45), hands: H3 },
  actors: [lab('3', u, GOLDC, -0.25), ...(gt > W(77) ? [lab('9', gt - W(77), GOLDC, -0.5)] : [])] }));
// ===== L7 "That night, Sam walked into the town square… with a shovel."
sh(LST[7], (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [16, 13, 17], [14, 9, 15], [0, 3, -4], [-1, 2.5, -3]), fov: 62 })));
sh(W(80), (u, D, gt) => { const z = 10 - u * 1.4; return (at('Q'), SQ({ ...mv(u, D, [1.6, 1.4, 6.0], [1.4, 1.5, 5.6], [-0.2, 1.4, 9.6], [-0.2, 1.4, 8.4]), fov: 56,
  actors: [A(KSAM, -0.2, 0, z, { expr: 'stern', speed: 0.7, L: 'up', R: 'down', props: ['shovel', 'lantern2'] }, gt, Math.PI)] })); });
sh(W(87), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-1.6, 0.9, 6.6], [-1.3, 0.95, 6.9], [-0.2, 1.6, 8.6], [-0.2, 1.7, 8.4]), fov: 50, minD: 0.3,
  actors: [A(KSAM, -0.2, 0, 8.6 - u * 0.4, { expr: 'stern', speed: 0.6, L: 'up', R: 'down', props: ['shovel', 'lantern2'] }, gt, Math.PI)] })));
// ===== L8 KREX "Digging for gold with a broken clock? You old fool!"
sh(LST[8], (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-4.0, 1.4, 9.6], [-3.8, 1.5, 9.2], [-6.5, 1.7, 6.2], [-6.5, 1.7, 6.2]), fov: 50, minD: 0.3,
  actors: [A(KREX, -6.5, 0, 6.2, { expr: 'laugh', talk: lip(gt), L: 'belly', R: 'point', props: ['watch2'] }, gt, 0.6), A('ckB4', -7.7, 0, 5.4, { expr: 'laugh', L: 'belly', R: 'point', tilt: 0.12 }, gt, 0.8), A('ckB2', -5.2, 0, 5.1, { expr: 'laugh', L: 'hip', R: 'point', tilt: -0.1 }, gt + 0.5, 0.2)] })));
sh(W(96), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-5.7, 1.85, 7.8], [-5.8, 1.85, 7.55], [-6.5, 1.75, 6.2], [-6.5, 1.75, 6.2]), fov: 46, minD: 0.3,
  actors: [A(KREX, -6.5, 0, 6.2, { expr: 'laugh', talk: lip(gt), L: 'belly', R: 'point', tilt: 0.18, props: ['watch2'] }, gt, 0.5), lab('OLD FOOL!', u - 0.1, REDC)] })));
// ===== L9 "Sam counted three steps from the fountain. Then nine to the left. And he dug."
sh(LST[9], (u, D, gt) => { const k = Math.min(1, u / 1.9); const x = -4.5 - k * 1.6; return (at('Q'), SQ({ ...mv(u, D, [-3.0, 1.5, -3.8], [-3.6, 1.5, -3.9], [-5.0, 1.0, -0.4], [-5.8, 1.0, -0.4]), fov: 56,
  actors: [A(KSAM, x, 0, -0.4, { expr: 'stern', speed: k < 1 ? 0.6 : 0, L: 'up', R: 'down', props: ['shovel'] }, gt, -Math.PI / 2), lab(gt < W(102) ? '1' : gt < W(103) ? '2' : '3', u, GOLDC, -0.3)] })); });
sh(W(106), (u, D, gt) => { const k = Math.min(1, u / 1.1); const z = -0.4 + k * 3.0; const n = Math.min(9, 1 + Math.floor(k * 9)); return (at('Q'), SQ({ ...mv(u, D, [-9.6, 2.4, 0.6], [-9.8, 2.5, 1.3], [-6.1, 1.0, 0.6], [-6.1, 1.0, 2.4]), fov: 56,
  actors: [A(KSAM, -6.1, 0, z, { expr: 'stern', speed: k < 1 ? 0.8 : 0, L: 'up', R: 'down', props: ['shovel'] }, gt, 0), lab(String(n), 0.3, GOLDC, -0.3)] })); });
sh(W(111), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-3.4, 1.3, 6.4], [-3.6, 1.35, 6.1], [-5.3, 0.8, 3.0], [-5.3, 0.8, 3.0]), fov: 56, shake: u < 0.25 ? 0.25 : 0, ck: { dig: 0.12 + u * 0.06 },
  actors: [A(KSAM, -4.7, 0, 3.0, { expr: 'stern', lean: 0.35, L: 'reach', R: 'reach', props: ['shovel'] }, gt, -Math.PI / 2)] })));
// ===== L10 "The whole town came to watch. Everyone laughed again."
sh(LST[10], (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [1.0, 7.5, 10.5], [0.0, 6.0, 9.4], [-6, 0.5, 3], [-6, 0.6, 3]), fov: 56, ck: { dig: 0.35 },
  actors: [A(KSAM, -4.7, 0, 3.0, { expr: 'stern', lean: 0.35, L: 'reach', R: 'reach', props: ['shovel'] }, gt, -Math.PI / 2), ...TOWN(gt, 'stern')] })));
sh(W(120), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-6.3, 1.5, 0.6], [-6.2, 1.55, 0.9], [-6.0, 1.5, 5.6], [-6.0, 1.5, 5.6]), fov: 58, ck: { dig: 0.5 },
  actors: [...TOWN(gt, 'laugh', 1, 6)] })));
// ===== L11 "Then the shovel hit metal."
sh(LST[11], (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-5.3, 0.25, 3.5], [-5.35, 0.2, 3.45], [-6.1, -1.0, 2.9], [-6.1, -1.0, 2.9]), fov: 58, minD: 0.1, flash: u > 0.5 && u < 0.62 ? 0.6 : 0, shake: u > 0.5 && u < 0.9 ? 0.5 : 0, ck: { dig: 0.95, ...BOXIN },
  actors: [A(KSAM, -4.85, 0, 3.0, { expr: u > 0.55 ? 'shock' : 'stern', lean: 0.5, L: 'reach', R: 'reach', props: ['shovel'] }, gt, -Math.PI / 2), lab('CLANK!', u - 0.55, WHC, -0.3)] })));
// ===== L12 "A rusty box… with the clockmaker's name on the lid."
sh(LST[12], (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-5.9, 2.4, 3.6], [-5.95, 2.0, 3.4], [-6.0, -1.0, 3.0], [-6.0, -1.0, 3.0]), fov: 54, minD: 0.1, ck: { dig: 1, ...BOXIN } })));
sh(W(131), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-6.0, 0.2, 3.75], [-6.0, 0.05, 3.62], [-6.0, -0.55, 3.1], [-6.0, -0.55, 3.1]), fov: 46, minD: 0.05, ck: { dig: 1, ...BOXIN, box: [0, -1.2, 0, 0] } })));
sh(W(136), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-4.3, 1.25, 4.85], [-4.35, 1.22, 4.7], [-4.35, 0.95, 4.1], [-4.35, 0.95, 4.1]), fov: 46, minD: 0.05, ck: { dig: 1, ...BOXIN, clock2: CL(-4.35, 0.55, 3.95, 0.15, 0.4) },
  actors: [A(KSAM, -4.35, 0, 3.55, { expr: 'shock', L: 'reach', R: 'reach' }, gt, 0.1), lab('SAME NAME!', u - 0.2, GOLDC, -0.3)] })));
// ===== L13 "Inside… gold. Bars and bars of gold."
sh(LST[13], (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-3.1, 2.6, 5.6], [-3.3, 2.3, 5.2], [-4.15, 0.3, 3.5], [-4.15, 0.3, 3.5]), fov: 52, minD: 0.1, ck: { dig: 1, ...BOXUP, lid: Math.min(1, u * 2.5), gold: Math.min(1, u * 2) },
  actors: [A(KSAM, -3.2, 0, 3.2, { expr: 'shock', legs: 'kneel', L: 'reach', R: 'reach' }, gt, -Math.PI / 2 - 0.2)] })));
sh(W(139), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-4.6, 1.25, 4.6], [-4.5, 1.2, 4.4], [-3.4, 1.05, 3.2], [-3.4, 1.05, 3.2]), fov: 48, minD: 0.2, ck: { dig: 1, ...BOXUP, lid: 1, gold: 1 },
  actors: [A(KSAM, -3.2, 0, 3.2, { expr: 'joy', legs: 'kneel', L: 'reach', R: 'up', props: ['bar2'] }, gt, -Math.PI / 2 - 0.2), lab('GOLD!', u - 0.1, GOLDC, -0.3)] })));
sh(W(140), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-4.6, 2.9, 1.5], [-4.6, 2.6, 1.8], [-4.2, 0.3, 3.8], [-4.4, 0.6, 4.6]), fov: 62, ck: { dig: 1, ...BOXUP, lid: 1, gold: 1 },
  actors: [A(KSAM, -3.2, 0, 3.2, { expr: 'joy', legs: 'kneel', L: 'up', R: 'up', props: ['bar', 'bar2'] }, gt, -Math.PI / 2 - 0.2), ...TOWN(gt, 'shock', 1, 7)] })));
// ===== L14 FLASHBACK "A hundred years ago, the clockmaker hid his fortune… and locked the secret inside his last clock."
sh(LST[14], (u, D, gt) => (at('G'), { preset: 'ckG', sat: 0.45, ...mv(u, D, [2.2, 1.7, 1.6], [1.9, 1.6, 1.3], [0.6, 1.1, -1.4], [0.6, 1.1, -1.4]), fov: 54, ck: { clock: CL(0.75, 0.82, -1.45, 0.3, 0.45) },
  actors: [A(KOLD, 0.5, 0.48, -0.5, { expr: 'smile', legs: 'sit', L: 'reach', R: 'reach', props: ['bar'] }, gt, Math.PI + 0.2), lab('1824', u - 0.1, WHC, -0.25)] }));
sh(W(150), (u, D, gt) => (at('Q'), SQ({ sat: 0.45, ...mv(u, D, [-3.2, 1.6, 5.8], [-3.4, 1.5, 5.4], [-5.6, 0.2, 3.0], [-5.6, 0.2, 3.0]), fov: 54, ck: { dig: 1, ...BOXIN, lid: 1 - Math.min(1, u * 1.5), gold: 0.6 },
  actors: [A(KOLD, -4.7, 0, 3.0, { expr: 'stern', lean: 0.4, L: 'reach', R: 'reach', props: ['lantern'] }, gt, -Math.PI / 2)] })));
sh(W(154), (u, D, gt) => (at('G'), { preset: 'ckG', sat: 0.45, ...mv(u, D, [0.95, 1.24, -1.0], [0.92, 1.24, -1.06], [0.75, 1.21, -1.45], [0.75, 1.21, -1.45]), fov: 44, minD: 0.05, ck: { clock: CL(0.75, 0.82, -1.45, 0.3, 0.45), hands: [HST[0] + (H3[0] - HST[0]) * Math.min(1, u * 1.2), HST[1] + (H3[1] - HST[1]) * Math.min(1, u * 1.2)] },
  actors: [lab('THE SECRET', u - 0.3, GOLDC, -0.25)] }));
sh(W(160), (u, D, gt) => (at('G'), { preset: 'ckG', sat: 0.45, ...mv(u, D, [0.25, 1.5, 1.4], [0.3, 1.5, 1.1], [0.45, 1.45, -0.5], [0.45, 1.5, -0.5]), fov: 48, minD: 0.3, ck: { clock: CL(0.45, 0.92, -0.1, 0, 0.45) },
  actors: [A(KOLD, 0.45, 0, -0.5, { expr: 'smile', L: 'reach', R: 'reach' }, gt, 0)] }));
// ===== L15 "Rex had owned that clock for twenty years. He sold it… because it was broken."
sh(LST[15], (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-6.0, 1.75, 2.4], [-6.0, 1.75, 2.75], [-6.4, 1.7, 5.3], [-6.4, 1.7, 5.3]), fov: 48, minD: 0.3, ck: { dig: 1, ...BOXUP, lid: 1, gold: 1 },
  actors: [A(KREX, -6.4, 0, 5.3, { expr: 'shock', L: 'cheek', R: 'head', props: ['watch2'] }, gt, Math.PI - 0.1), A('ckB3', -7.8, 0, 5.0, { expr: 'shock', L: 'cheek', R: 'cheek' }, gt, Math.PI - 0.4)] })));
sh(W(170), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-6.15, 1.0, 2.9], [-6.2, 1.0, 3.2], [-6.4, 1.2, 5.3], [-6.4, 1.15, 5.3]), fov: 50, minD: 0.3, ck: { dig: 1, ...BOXUP, lid: 1, gold: 1 },
  actors: [A(KREX, -6.4, 0, 5.3, { expr: 'cry', legs: 'kneel', L: 'head', R: 'head', tears: 2, props: ['watch2'] }, gt, Math.PI), lab('BROKEN?', u - 0.3, REDC, -0.55)] })));
// ===== L16 KSAM "It wasn't broken. It was waiting."
sh(LST[16], (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-2.2, 1.65, 5.2], [-2.35, 1.65, 4.95], [-3.4, 1.55, 3.4], [-3.4, 1.55, 3.4]), fov: 46, minD: 0.3, ck: { dig: 1, ...BOXUP, lid: 1, gold: 1, clock2: CL(-3.1, 1.02, 3.68, 0.6, 0.42), hands: NOW(gt), swing: 1 },
  actors: [A(KSAM, -3.4, 0, 3.4, { expr: 'smile', talk: lip(gt), L: 'reach', R: 'reach' }, gt, 0.55)] })));
sh(W(180), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-2.85, 1.15, 4.25], [-2.9, 1.15, 4.15], [-3.1, 1.3, 3.7], [-3.1, 1.3, 3.7]), fov: 46, minD: 0.1, ck: { dig: 1, ...BOXUP, lid: 1, gold: 1, clock2: CL(-3.1, 1.02, 3.68, 0.6, 0.42), hands: NOW(gt * 30), swing: 1 },
  actors: [lab('TICK… TOCK', u - 0.1, GOLDC, -0.3)] })));
// ===== L17 "Rex sold the clock. Sam read it."
sh(LST[17], (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-8.6, 1.6, 2.2], [-8.4, 1.6, 2.6], [-6.4, 1.0, 5.3], [-6.4, 1.0, 5.3]), fov: 56, minD: 0.3, ck: { dig: 1, ...BOXUP, lid: 1, gold: 1 },
  actors: [A(KREX, -6.4, 0, 5.3, { expr: 'cry', legs: 'kneel', L: 'head', R: 'out', tears: 2, props: ['watch2'] }, gt, Math.PI + 0.3), ...TOWN(gt, 'laugh', 4, 9)] })));
sh(W(187), (u, D, gt) => (at('Q'), SQ({ ...mv(u, D, [-1.4, 1.6, 6.8], [1.5, 5.5, 13.0], [-3.6, 1.2, 3.3], [-3.0, 3.5, -4.0]), fov: 58, ck: { dig: 1, ...BOXUP, lid: 1, gold: 1, clock2: CL(-3.1, 1.02, 3.68, 0.6, 0.42), hands: NOW(gt * 30), swing: 1 },
  actors: [A(KSAM, -3.4, 0, 3.4, { expr: 'joy', L: 'up', R: 'reach', props: ['bar'] }, gt, 0.55), ...TOWN(gt, 'shock', 2, 8)] })));
