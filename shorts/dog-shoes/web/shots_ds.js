// WHY DID THE DOG STEAL EVERY SHOE — shot plan
const AN = (k, x, y, z, ry, s, o = {}) => ({ k, p: X([x, y, z]), ry, s, ...o });
const SHO = (t, x, y, z, ry = 0, s = 1, rx = 0, rz = 0) => [t, ...X([x, y, z]), ry, s, rx, rz];
const KID = 'dKid', KIDP = 'dKidP', GRANT = 'dGrant', LOPEZ = 'dLopez', MAY = 'dMay';
const BS = 0.62; // Biscuit scale
const BIS = (x, y, z, ry, o = {}) => AN('bisc', x, y, z, ry, BS, o);
// porches: single shoes left on the mats (day street)
const PORCH = () => [SHO('boot', 12.45, 0.18, 0.1, 0.3), SHO('slipper', -10.4, 0.18, 0.1, -0.2), SHO('dress', 24.4, 0.18, 0.1, 0.2), SHO('sneaker', -1.0, 0.18, 0.1, 0.1), SHO('heel', 36.4, 0.18, 0.1, -0.3), SHO('rain', -24 + 0.4, 0.18, 0.1, 0.2)];
const WOLVES = (z0, pose, o = {}) => [[-3.2, 0.3], [-1.4, -0.6], [0.4, 0.2], [2.2, -0.5], [4.0, 0.3]].map(([x, dz], i) => AN('pack', x, 0, z0 + dz, o.ry ?? 0, 1.15, { pose, ph: i * 0.37, seed: i, ...o }));
// ===== L0 HOOK "Every night, one little dog stole one shoe." — Biscuit sprints at us with a boot in his mouth
sh(0, (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [1.6, 0.4, 8.9], [0.9, 0.4, 8.9], [-2.0, 0.35, 8.6], [-0.5, 0.35, 8.6]), fov: 50,
  an: [BIS(-3.8 + ease(u / D) * 3.4, 0, 8.6, Math.PI / 2, { pose: 'run', ph: gt, shoe: 'boot', jaw: 0.25, tailUp: 0.9, wag: 1 })] }));
sh(W(5), (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [13.7, 0.55, 1.3], [13.55, 0.5, 1.15], [12.4, 0.35, 0.3], [12.4, 0.35, 0.3]), fov: 46, minD: 0.3,
  an: [BIS(11.9, 0.18, 0.3, Math.PI / 2, { pose: 'stand', hp: u < 0.4 ? 0.7 : 0.1, shoe: u < 0.4 ? null : 'sneaker', jaw: 0.25, wag: 0.8 })], shoes: u < 0.4 ? [SHO('sneaker', 12.55, 0.18, 0.3, 0.2)] : [] }));
// "From every house on our street." — crane over the night street, Biscuit trotting past porches
sh(W(8), (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [10, 2.4, 11], [6, 2.8, 11], [10, 0.3, 6], [4, 0.3, 6]), fov: 48,
  an: [BIS(10 - ease(u / D) * 6, 0, 6.0, -Math.PI / 2, { pose: 'run', ph: gt, shoe: 'slipper', jaw: 0.25 })], shoes: PORCH() }));
// ===== L1 "His name was Biscuit." — sunny porch, wagging
sh(LST[1], (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [0.6, 0.9, 3.6], [0.0, 0.7, 2.6], [-1.3, 0.35, 0.4], [-1.3, 0.35, 0.4]), fov: 50,
  an: [BIS(-1.3, 0.18, 0.4, 0.25, { pose: 'sit', wag: 1.2, jaw: 0.3, tailUp: 0.3 })], actors: [A(KID, -2.3, 0.18, 0.0, { expr: 'smile', L: 'reach', R: 'down' }, gt, 0.9)] }));
// "Small. Brown." — low macro, head tilt
sh(W(18), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [-0.95, 0.85, 1.6], [-1.05, 0.82, 1.4], [-1.3, 0.8, 0.45], [-1.3, 0.8, 0.45]), fov: 40, minD: 0.2,
  an: [BIS(-1.3, 0.18, 0.4, 0.25, { pose: 'sit', wag: 1.2, jaw: 0.35, hr: Math.sin(gt * 3) * 0.3, pup: 1.3 })] }));
// "One floppy ear." — the ear flops as he tilts
sh(W(20), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [-0.55, 0.95, 1.2], [-0.75, 0.92, 1.15], [-1.3, 0.85, 0.45], [-1.3, 0.85, 0.45]), fov: 40, minD: 0.2,
  an: [BIS(-1.3, 0.18, 0.4, 0.25, { pose: 'sit', wag: 1, jaw: 0.2, hr: 0.35 + Math.sin(gt * 4) * 0.12, pup: 1.3 })] }));
// ===== L2 "Monday, Mr. Grant's boots. Gone." — Grant in socks finds one boot
sh(LST[2], (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [13.8, 1.3, 3.4], [13.3, 1.25, 2.6], [12.1, 0.9, -0.3], [12.1, 0.95, -0.3]), fov: 50,
  actors: [A(GRANT, 12.0, 0.18, -0.45, { expr: 'shock', L: 'down', R: 'head' }, gt, 0.2)], shoes: [SHO('boot', 12.45, 0.18, 0.1, 0.3)] }));
sh(W(27), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [12.75, 0.5, 0.75], [12.65, 0.45, 0.6], [12.45, 0.25, 0.1], [12.45, 0.25, 0.1]), fov: 44, minD: 0.2, shoes: [SHO('boot', 12.45, 0.18, 0.1, 0.3)] }));
// ===== L3 GRANT "That mutt took my good boots!"
sh(LST[3], (u, D, gt) => (at('Y'), { preset: 'ppY', shake: u < 0.2 ? 0.08 : 0, ...mv(u, D, [12.8, 1.55, 1.3], [12.7, 1.55, 1.05], [12.0, 1.5, -0.45], [12.0, 1.5, -0.45]), fov: 44, minD: 0.4,
  actors: [A(GRANT, 12.0, 0.18, -0.45, { expr: 'angry', talk: lip(gt), L: 'fist', R: 'point' }, gt, 0.4)], shoes: [SHO('boot', 12.45, 0.18, 0.1, 0.3)] }));
// ===== L4 "Tuesday, Mrs. Lopez's slippers." — one pink slipper left
sh(LST[4], (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [-9.5, 1.2, 3.0], [-9.9, 1.25, 2.4], [-10.8, 0.9, -0.3], [-10.8, 0.95, -0.3]), fov: 50,
  actors: [A(LOPEZ, -10.8, 0.18, -0.45, { expr: 'shock', L: 'cheek', R: 'cheek' }, gt, -0.15)], shoes: [SHO('slipper', -10.4, 0.18, 0.1, -0.2)] }));
// "Wednesday, the mayor's shiny shoes." — the mayor glares at one black shoe
sh(W(38), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [25.4, 1.1, 2.8], [25.0, 1.2, 2.3], [24.0, 1.0, -0.3], [24.0, 1.1, -0.3]), fov: 50,
  actors: [A(MAY, 24.0, 0.18, -0.45, { expr: 'angry', L: 'hip', R: 'point' }, gt, 0.3)], shoes: [SHO('dress', 24.4, 0.18, 0.1, 0.2)] }));
sh(W(41), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [24.85, 0.36, 0.6], [24.7, 0.3, 0.5], [24.4, 0.22, 0.1], [24.4, 0.22, 0.1]), fov: 38, minD: 0.15, shoes: [SHO('dress', 24.4, 0.18, 0.1, 0.2)] }));
// ===== L5 "By Friday, nobody on our street had a full pair." — every porch has one lonely shoe
sh(LST[5], (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [30, 2.2, 7.5], [26, 2.0, 7.5], [10, 0.4, 0], [6, 0.4, 0]), fov: 54, shoes: PORCH(),
  actors: [A(GRANT, 12.0, 0.18, -0.45, { expr: 'angry', L: 'hip', R: 'hip' }, gt, 0.3), A(MAY, 24.0, 0.18, -0.45, { expr: 'angry', L: 'hip', R: 'down' }, gt, -0.3)] }));
sh(W(45), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [3.5, 0.5, 11.5], [1.5, 0.55, 11.8], [1.0, 1.2, 8.0], [0.0, 1.2, 8.0]), fov: 58,
  actors: [A(GRANT, -1.6, 0, 8.4, { expr: 'angry', L: 'fist', R: 'fist' }, gt, 0.3), A(LOPEZ, -0.3, 0, 8.0, { expr: 'sad', L: 'cheek', R: 'down' }, gt, 0.1), A('dMan2', 1.0, 0, 8.3, { expr: 'angry', L: 'hip', R: 'point' }, gt, -0.2), A('dWom2', 2.2, 0, 8.6, { expr: 'worried', L: 'cheek', R: 'down' }, gt, -0.4), A('pHale', -2.8, 0, 8.9, { expr: 'angry', L: 'hip', R: 'hip' }, gt, 0.5)] }));
// ===== L6 MAYOR "That dog leaves town. Tomorrow."
sh(LST[6], (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [0.8, 1.6, 10.6], [0.7, 1.65, 10.2], [0.0, 1.65, 8.4], [0.0, 1.7, 8.4]), fov: 46, minD: 0.4,
  actors: [A(MAY, 0.0, 0, 8.4, { expr: 'angry', talk: lip(gt), L: 'hip', R: 'point' }, gt, 0.35), A(GRANT, -1.4, 0, 7.6, { expr: 'angry', L: 'fist', R: 'down' }, gt, 0.4), A('dMan2', 1.3, 0, 7.7, { expr: 'angry', L: 'hip', R: 'hip' }, gt, -0.3)] }));
sh(W(56), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [0.6, 1.4, 10.4], [0.4, 1.3, 10.0], [-0.3, 0.6, 7.0], [-0.3, 0.6, 7.0]), fov: 50,
  an: [BIS(-0.1, 0, 7.1, 0.3, { pose: 'sit', earB: 0.6, tailUp: -0.8, wag: 0, hp: 0.2, pup: 1.4 })], actors: [A(KID, -0.75, 0, 6.8, { expr: 'worried', legs: 'kneel', L: 'reach', R: 'reach' }, gt, 0.5)] }));
// ===== L7 "But Biscuit was my dog." — hug on the porch steps
sh(LST[7], (u, D, gt) => (at('Y'), { preset: 'ppYs', ...mv(u, D, [1.0, 1.0, 3.2], [0.6, 0.9, 2.8], [-1.3, 0.5, 0.5], [-1.3, 0.5, 0.5]), fov: 50,
  an: [BIS(-1.0, 0.18, 0.55, -0.6, { pose: 'sit', closed: true, wag: 0.7, hp: 0.1 })], actors: [A(KID, -1.7, 0.18, 0.4, { expr: 'sad', legs: 'kneel', L: 'reach', R: 'reach' }, gt, 1.0)] }));
// "And I had to know why." — determined close-up
sh(W(63), (u, D, gt) => (at('Y'), { preset: 'ppYs', ...mv(u, D, [-0.2, 1.3, 2.2], [-0.4, 1.3, 1.95], [-1.7, 1.25, 0.4], [-1.7, 1.25, 0.4]), fov: 44, minD: 0.4,
  actors: [A(KID, -1.7, 0.18, 0.4, { expr: 'stern', legs: 'kneel', L: 'down', R: 'down' }, gt, 0.9)] }));
// ===== L8 "So that night, I followed him." — Biscuit slips out of the gate, the kid peeks from the door
sh(LST[8], (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [-3.6, 1.3, 7.2], [-3.2, 1.2, 6.6], [-1.8, 0.6, 2.5], [-2.0, 0.5, 4.0]), fov: 54,
  an: [BIS(-1.8, 0, 1.6 + ease(u / D) * 3.2, 0, { pose: 'walk', ph: gt, shoe: 'heel', jaw: 0.25 })], actors: [A(KIDP, -1.4, 0.18, -0.6, { expr: 'worried', L: 'cheek', R: 'down' }, gt, 0)] }));
sh(W(73), (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [-6.5, 0.6, 10.6], [-6.2, 0.7, 10.2], [-2.5, 0.6, 8.0], [-3.5, 0.6, 8.0]), fov: 54,
  an: [BIS(-4.3 - ease(u / D) * 1.5, 0, 8.6, -Math.PI / 2, { pose: 'walk', ph: gt, shoe: 'heel', jaw: 0.25 })], actors: [A(KIDP, -1.2 - ease(u / D) * 1.3, 0, 8.2, { expr: 'worried', speed: 0.7 }, gt, -Math.PI / 2)] }));
// ===== L9 "Past the houses." — tracking along the street
sh(LST[9], (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [-18, 1.0, 13.5], [-23, 1.0, 13.5], [-19, 0.6, 8.5], [-24, 0.6, 8.5]), fov: 54,
  an: [BIS(-19.5 - ease(u / D) * 5, 0, 8.4, -Math.PI / 2, { pose: 'walk', ph: gt, shoe: 'heel', jaw: 0.25 })], actors: [A(KIDP, -16.5 - ease(u / D) * 5, 0, 8.0, { expr: 'worried', speed: 0.7 }, gt, -Math.PI / 2)] }));
// "Past the last lamp." — under the lamp post
sh(W(78), (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [-34, 0.4, 10.5], [-35.5, 0.45, 10.2], [-31, 1.4, 7.0], [-33, 1.6, 7.0]), fov: 60,
  an: [BIS(-31.5 - ease(u / D) * 2.5, 0, 7.8, -Math.PI / 2, { pose: 'walk', ph: gt, shoe: 'heel', jaw: 0.25 })], actors: [A(KIDP, -29 - ease(u / D) * 2.5, 0, 7.4, { expr: 'worried', speed: 0.7 }, gt, -Math.PI / 2)] }));
// "To the edge of the dark forest." — the moonlit forest edge
sh(W(82), (u, D, gt) => (at('F'), { preset: 'dsF', pp: { eyesF: 0 }, ...mv(u, D, [1.5, 1.2, 9.5], [0.8, 1.6, 8.0], [0, 2.5, -10], [0, 3.5, -12]), fov: 58,
  an: [BIS(0.6, 0, 3.6 - ease(u / D) * 1.5, Math.PI, { pose: 'walk', ph: gt, shoe: 'heel', jaw: 0.25 })], actors: [A(KIDP, -0.6, 0, 6.6 - ease(u / D) * 0.6, { expr: 'worried', speed: 0.5 }, gt, Math.PI)] }));
// ===== L10 "And there they were. Every missing shoe." — over the kid's shoulder: a long row of shoes
sh(LST[10], (u, D, gt) => (at('F'), { preset: 'dsF', pp: { eyesF: 0 }, ds: { line: 1 }, ...mv(u, D, [-6.5, 1.7, 5.0], [-6.0, 1.5, 4.3], [0.5, 0.2, -0.6], [1.0, 0.2, -0.6]), fov: 58,
  actors: [A(KIDP, -5.2, 0, 3.0, { expr: 'shock', L: 'cheek', R: 'down' }, gt, 2.3)] }));
// "Lined up in one long row." — low dolly along the shoes
sh(W(96), (u, D, gt) => (at('F'), { preset: 'dsF', pp: { eyesF: 0 }, ds: { line: 1 }, ...mv(u, D, [-9.2, 0.16, 0.0], [-6.2, 0.16, 0.0], [-6.5, 0.08, -0.6], [-3.5, 0.08, -0.6]), fov: 40, minD: 0.2 }));
// Biscuit adds the last shoe to the end of the row
sh(W(100), (u, D, gt) => (at('F'), { preset: 'dsF', pp: { eyesF: 0 }, ds: { line: 1 }, ...mv(u, D, [9.6, 0.7, -1.9], [9.4, 0.65, -1.6], [9.1, 0.25, -0.2], [9.1, 0.25, -0.2]), fov: 48,
  an: [BIS(9.2, 0, 0.1, Math.PI + 0.3, { pose: 'stand', hp: u < 0.5 ? 0.75 : 0.2, shoe: u < 0.5 ? 'heel' : null, wag: 1 })], shoes: u < 0.5 ? [] : [SHO('heel', 2200 - 2200 + 8.95, 0, -0.55, Math.PI, 1.25)] }));
// "Facing the trees." — from behind the shoes, toward the black trees
sh(W(102), (u, D, gt) => (at('F'), { preset: 'dsF', pp: { eyesF: 0 }, ds: { line: 1 }, ...mv(u, D, [0.3, 0.35, 1.6], [0.2, 0.5, 1.2], [0, 1.2, -12], [0, 1.6, -14]), fov: 56 }));
// ===== L11 "Then I saw the eyes." — the kid freezes; eyes open in the dark
sh(LST[11], (u, D, gt) => (at('F'), { preset: 'dsF', pp: { eyesF: 0 }, ds: { line: 1 }, ...mv(u, D, [-4.0, 1.35, 5.0], [-4.3, 1.35, 4.6], [-5.2, 1.3, 3.0], [-5.2, 1.3, 3.0]), fov: 44, minD: 0.4,
  actors: [A(KIDP, -5.2, 0, 3.0, { expr: 'terror', L: 'cheek', R: 'cheek' }, gt, 0.6)] }));
sh(W(107), (u, D, gt) => (at('F'), { preset: 'dsF', pp: { eyesF: 1 }, ds: { line: 1 }, shake: 0.03, ...mv(u, D, [0, 1.2, 3], [0, 1.2, 0], [0, 1.2, -16], [0, 1.2, -18]), fov: 50 }));
// ===== L12 "Wolves. Five of them." — five wolves step out of the trees
sh(LST[12], (u, D, gt) => (at('F'), { preset: 'dsF', pp: { eyesF: 1 }, ds: { line: 1, rocks: 0 }, ...mv(u, D, [0.5, 1.0, 2.5], [0.4, 1.0, 1.8], [0.5, 0.8, -9], [0.5, 0.8, -8]), fov: 58,
  an: WOLVES(-11 + ease(u / D) * 2.5, 'walk', { hp: 0.25 }) }));
// "Hungry." — snarling close-up
sh(W(114), (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, shake: 0.04, ...mv(u, D, [0.6, 1.1, -5.6], [0.5, 1.05, -6.0], [0.4, 1.0, -8.0], [0.4, 1.0, -8.0]), fov: 42, minD: 0.4,
  an: [AN('pack', 0.4, 0, -8.6, 0, 1.15, { pose: 'growl', jaw: 0.9, brow: 1 })] }));
// "Walking straight toward our street." — low wide: wolves, the shoe row, the kid and Biscuit hiding by a tree
sh(W(115), (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1, rocks: 0 }, ...mv(u, D, [12.5, 1.8, 6.5], [11.5, 2.0, 6.8], [1, 0.5, -4], [1, 0.5, -3.5]), fov: 60,
  an: [...WOLVES(-8.5 + ease(u / D) * 3.5, 'walk', { hp: 0.25 }), BIS(8.6, 0, 3.6, -2.2, { pose: 'sit', earB: 1, tailUp: -0.8, wag: 0 })], actors: [A(KIDP, 9.4, 0, 3.4, { expr: 'terror', legs: 'kneel', L: 'cheek', R: 'reach' }, gt, -2.2)] }));
// ===== L13 "They stopped at the shoes. They sniffed." — heads down over the row
sh(LST[13], (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, ...mv(u, D, [5.5, 1.8, 3.5], [4.8, 1.6, 3.0], [0.4, 0.4, -2.0], [0.4, 0.4, -2.0]), fov: 56,
  an: WOLVES(-2.6, 'stand', { hp: 0.75 }) }));
sh(W(125), (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, ...mv(u, D, [0.95, 0.35, 0.6], [0.85, 0.33, 0.45], [0.3, 0.3, -1.0], [0.3, 0.3, -1.0]), fov: 42, minD: 0.2,
  an: [AN('pack', 0.4, 0, -2.4, 0, 1.15, { pose: 'stand', hp: 0.9 + Math.sin(gt * 14) * 0.05, jaw: 0.1 })] }));
// "And sniffed." — another wolf, ears flat, over the slipper
sh(W(127), (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, ...mv(u, D, [-3.0, 0.35, 0.5], [-2.85, 0.33, 0.35], [-3.6, 0.3, -1.0], [-3.6, 0.3, -1.0]), fov: 42, minD: 0.2,
  an: [AN('pack', -3.5, 0, -2.3, 0.15, 1.15, { pose: 'stand', hp: 0.95 + Math.sin(gt * 16) * 0.05, earB: 0.8 })] }));
// ===== L14 "Every shoe smelled like a different person." — macro along the row
sh(LST[14], (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, ...mv(u, D, [3.5, 0.4, 0.8], [6.0, 0.4, 0.8], [4.5, 0.12, -0.6], [7.0, 0.12, -0.6]), fov: 44, minD: 0.2,
  an: WOLVES(-2.6, 'stand', { hp: 0.8 }) }));
// "To the wolves, a whole crowd was standing there." — wolf's eye view: a crowd of the neighbours stands on the row
sh(W(136), (u, D, gt) => (at('F'), { preset: 'dsFr', ds: { line: 1 }, sat: 0.8, ...mv(u, D, [0.0, 0.9, -7.5], [0.0, 1.0, -8.3], [0.0, 1.3, 0], [0.0, 1.4, 0]), fov: 58,
  actors: [[GRANT, -4.0], [LOPEZ, -2.8], [MAY, -1.6], ['dMan2', -0.4], ['pHale', 0.8], ['dWom2', 2.0], ['pHunt', 3.2], ['pMan', 4.4], ['pWom', 5.6], [KID, -5.2]].map(([w, x], i) => A(w, x * 0.7 + 0.2, 0, -0.2 + (i % 2) * 0.35, { expr: i % 3 ? 'angry' : 'stern', L: i % 2 ? 'fist' : 'hip', R: i % 3 ? 'point' : 'fist' }, gt, Math.PI)) }));
// the lead wolf's ears go flat, pupils shrink
sh(W(141), (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, ...mv(u, D, [0.4, 1.0, -0.3], [0.4, 1.0, -0.6], [0.4, 0.85, -2.6], [0.4, 0.85, -2.6]), fov: 42, minD: 0.4,
  an: [AN('pack', 0.4, 0, -3.2, 0, 1.15, { pose: 'stand', hp: 0.1, earB: 1, pup: 0.5, jaw: 0.2 })] }));
// ===== L15 "They turned… and ran." — the pack wheels around and bolts into the trees
sh(LST[15], (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, ...mv(u, D, [0.4, 0.5, 2.2], [0.4, 0.6, 2.6], [0.4, 0.9, -6], [0.4, 0.9, -8]), fov: 58,
  an: WOLVES(-3.0 - ease(u / D) * 2.0, u < 0.35 ? 'stand' : 'run', { ry: Math.min(1, u / D * 3) * Math.PI }) }));
sh(W(148), (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, ...mv(u, D, [6, 2.5, 6], [7, 3.0, 7], [0, 0.5, -10], [0, 0.5, -14]), fov: 56,
  an: WOLVES(-6.0 - ease(u / D) * 9.0, 'run', { ry: Math.PI }) }));
// ===== L16 "Biscuit wasn't stealing." — the kid hugs Biscuit at the row
sh(LST[16], (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, ...mv(u, D, [2.6, 1.1, 3.2], [2.2, 1.0, 2.9], [0.3, 0.55, 0.6], [0.3, 0.55, 0.6]), fov: 54,
  an: [BIS(0.6, 0, 0.5, 0.4, { pose: 'sit', wag: 1.3, jaw: 0.35, tailUp: 0.4 })], actors: [A(KIDP, 0.0, 0, 0.9, { expr: 'joy', legs: 'kneel', L: 'reach', R: 'reach' }, gt, 1.2)] }));
// "He was building a wall." — crane up over the whole shoe wall
sh(W(152), (u, D, gt) => (at('F'), { preset: 'dsF', ds: { line: 1 }, ...mv(u, D, [0, 1.5, 6.5], [0, 6.0, 11], [0, 0.2, -0.5], [0, 0.2, -1.5]), fov: 56,
  an: [BIS(0.6, 0, 0.5, 0.4, { pose: 'sit', wag: 1.3, jaw: 0.35 })], actors: [A(KIDP, 0.0, 0, 0.9, { expr: 'joy', legs: 'kneel', L: 'reach', R: 'reach' }, gt, 1.2)] }));
// ===== L17 "The next morning, the mayor took off his other shoe…" — the whole street comes to see
sh(LST[17], (u, D, gt) => (at('F'), { preset: 'dsFd', pp: { eyesF: 0 }, ds: { line: 1, moon: 0 }, ...mv(u, D, [4.5, 1.6, 7.0], [3.5, 1.5, 6.2], [0.5, 0.8, 0.5], [0.5, 0.8, 0.5]), fov: 56,
  an: [BIS(-0.6, 0, 0.6, 0.6, { pose: 'sit', wag: 1, jaw: 0.3 })], actors: [A(MAY, 0.9, 0, 0.9, { expr: 'smile', legs: 'kneel', L: 'reach', R: 'down' }, gt, -0.2), A(KID, -1.5, 0, 1.4, { expr: 'joy', L: 'up', R: 'down' }, gt, 0.6), A(GRANT, 2.6, 0, 2.2, { expr: 'smile', L: 'hip', R: 'down' }, gt, -0.6), A(LOPEZ, -2.8, 0, 2.4, { expr: 'smile', L: 'cheek', R: 'down' }, gt, 0.6)],
  shoes: [SHO('dress', 1.0, 0, 0.15, Math.PI, 1.25)] }));
sh(W(165), (u, D, gt) => (at('F'), { preset: 'dsFd', pp: { eyesF: 0 }, ds: { line: 1, moon: 0 }, ...mv(u, D, [2.0, 1.25, 3.8], [1.9, 1.2, 3.5], [0.9, 0.85, 0.6], [0.9, 0.85, 0.6]), fov: 56, minD: 0.3,
  actors: [A(MAY, 0.9, 0, 0.9, { expr: 'smile', legs: 'kneel', L: 'reach', R: 'down' }, gt, -0.2)], shoes: [SHO('dress', 1.0, 0, -0.3 + ease(Math.min(1, u / D * 1.4)) * 0.0, Math.PI, 1.25)] }));
// ===== L18 MAYOR "Here. Make it longer." — smiling, Biscuit wags
sh(LST[18], (u, D, gt) => (at('F'), { preset: 'dsFd', pp: { eyesF: 0 }, ds: { line: 1, moon: 0 }, ...mv(u, D, [2.4, 1.2, 3.3], [2.0, 1.25, 2.9], [0.3, 0.8, 0.8], [0.3, 0.85, 0.8]), fov: 50,
  an: [BIS(-0.6, 0, 0.6, 0.6, { pose: 'sit', wag: 1.5, jaw: 0.4, tailUp: 0.5 })], actors: [A(MAY, 0.9, 0, 0.9, { expr: 'smile', talk: lip(gt), legs: 'kneel', L: 'down', R: 'point' }, gt, -0.6), A(KID, -1.5, 0, 1.4, { expr: 'joy', L: 'up', R: 'up' }, gt, 0.6)],
  shoes: [SHO('dress', 1.0, 0, -0.3, Math.PI, 1.25)] }));
