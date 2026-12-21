// FACE SWAP — shot plan (cam moves fast: every shot travels, whips on beats)
const MIR = { P: [-2.35, -0.95, 0.35], M: [4.4, 1.6, -Math.PI / 2 + 0.25] };
// mirror image of an actor standing in front of the mirror (set-local x,z,yaw); arms swap
const RF = (k, who, x, z, o, gt, yaw) => { const [mx, mz, ry] = MIR[k]; const nx = Math.sin(ry), nz = Math.cos(ry); const d = (x - mx) * nx + (z - mz) * nz - 0.03; const rx = x - 2 * d * nx, rz = z - 2 * d * nz;
  const fx = Math.sin(yaw), fz = Math.cos(yaw), fd = fx * nx + fz * nz; const o2 = { ...o, L: o.R, R: o.L }; return A(who, rx, 0, rz, o2, gt, Math.atan2(fx - 2 * fd * nx, fz - 2 * fd * nz)); };
const FRONT = (k, dist, side = 0) => { const [mx, mz, ry] = MIR[k]; const nx = Math.sin(ry), nz = Math.cos(ry); return [mx + nx * dist + nz * side, mz + nz * dist - nx * side]; };
const MYAW = (k) => MIR[k][2] + Math.PI;
const ML = (k, u, v, y) => { const [mx, mz, ry] = MIR[k]; return [mx + Math.cos(ry) * u + Math.sin(ry) * v, y, mz - Math.sin(ry) * u + Math.cos(ry) * v]; };
const KP = ML('P', -0.3, 0.9, 0), KM = ML('M', -0.3, 0.9, 0); const KYP = MYAW('P'), KYM = MYAW('M');
const MC = (k, a, b) => ML(k, a, b, 0);
const P0 = FRONT('P', 0.95), PM = FRONT('M', 0.95);
const RICHF = 'fSwap';
// ===== L0 HOOK "I took off my face." — shop mirror; he peels a face off, his own face underneath is someone else's
sh(0, (u, D, gt) => (at('P'), { preset: 'fsP', shake: u < 0.25 ? 0.12 : 0, cam: X(LQ(ML('P', 0.45, 0.25, 1.6), ML('P', 0.15, 0.35, 1.58), ease(u / D))), look: X(ML('P', -0.3, 1.2, 1.18)), fov: 64, minD: 0.4, nofit: true,
  actors: [A(RICHF, ML('P', -0.3, 1.35, 0)[0], 0, ML('P', -0.3, 1.35, 0)[2], { expr: 'shock', hmask: '@fSam:terror', hmR: [0, -0.6, 0], R: 'reach', L: 'down' }, gt, KYP - 0.5)] }));
// "And the boy in the mirror" — whip over his shoulder into the mirror
sh(W(5), (u, D, gt) => (at('P'), { preset: 'fsP', cam: X(LQ(ML('P', 1.3, 2.1, 1.65), ML('P', 0.9, 1.7, 1.6), ease(u / D))), look: X(ML('P', -0.15, 0, 1.4)), fov: 46,
  actors: [A(RICHF, KP[0], 0, KP[2], { expr: 'shock', hmask: '@fSam:terror', hmR: [0, -0.6, 0], R: 'reach', L: 'down' }, gt, KYP), RF('P', RICHF, KP[0], KP[2], { expr: 'shock', hmask: '@fSam:terror', hmR: [0, -0.6, 0], R: 'reach', L: 'down' }, gt, KYP)] }));
// "wasn't me." — push hard into the reflection's face
sh(W(11), (u, D, gt) => { return (at('P'), { preset: 'fsP', flash: u < 0.08 ? 0.25 : 0, cam: X(LQ(ML('P', 0.7, 1.2, 1.6), ML('P', 0.45, 0.75, 1.58), ease(u / D))), look: X(ML('P', -0.25, -0.85, 1.5)), fov: 40,
  actors: [A(RICHF, KP[0], 0, KP[2], { expr: 'terror', R: 'head', L: 'head' }, gt, KYP), RF('P', RICHF, KP[0], KP[2], { expr: 'terror', R: 'head', L: 'head' }, gt, KYP)] }); });
// ===== L1 "Three days ago, an old man opened a shop in our square." — crane down the FACES sign, street day
sh(LST[1], (u, D, gt) => (at('E'), { preset: 'fsE', ...mv(u, D, [-1.5, 5.2, 4.0], [0.6, 1.7, 5.2], [0, 3.6, -2], [0.2, 1.9, -2]), fov: 58,
  actors: [A(SAM, -3.0 + u / D * 3.2, 0, 2.6, { expr: 'smile', speed: 2.2 }, gt, Math.PI / 2), A('mman', 4.2, 0, 3.2, { expr: 'smile', speed: 2 }, gt, -Math.PI / 2 + 0.2), A('lady2', 5.4 - u / D * 2, 0, 4.4, { expr: 'smile', speed: 2 }, gt, -Math.PI / 2)] }));
// "an old man opened a shop" — the old man steps out of the door, smug, top hat
sh(W(16), (u, D, gt) => (at('E'), { preset: 'fsE', fs: {}, ...mv(u, D, [2.9, 1.3, 0.6], [2.4, 1.45, 0.2], [1.75, 1.75, -1.5], [1.75, 1.8, -1.6]), fov: 48,
  actors: [A(OLD, 1.75, 0, -1.6 + Math.min(1, u / 0.8) * 0.5, { expr: 'smug', L: 'wave', R: 'down' }, gt, 0)] }));
// "On the wall, a hundred faces." — fast dolly along the wall of faces
sh(W(25), (u, D, gt) => (at('P'), { preset: 'fsP', ...mv(u, D, [-3.0, 1.7, -1.4], [1.6, 1.55, -1.5], [-2.0, 1.5, -3.0], [2.6, 1.6, -3.0]), fov: 50,
  actors: [A(SAM, 2.2, 0, -0.1, { expr: 'shock', L: 'cheek', R: 'down' }, gt, -0.6)] }));
// "One of them blinked." — macro on one face, it blinks
sh(W(31), (u, D, gt) => (at('P'), { preset: 'fsP', fs: { blink: u > 0.35 && u < 0.6 ? 23 : -1 }, ...mv(u, D, [-0.7, 1.75, -1.9], [-0.95, 1.65, -2.35], [-1.02, 1.62, -3.0], [-1.02, 1.62, -3.0]), fov: 38, minD: 0.3 }));
// ===== L2 OLD "Any face you want. The price is just one memory." — over Sam's shoulder to the old man at the counter
sh(LST[2], (u, D, gt) => (at('P'), { preset: 'fsP', ...mv(u, D, [-0.9, 1.65, 0.6], [-0.6, 1.7, 0.2], [0.5, 1.8, -2.1], [0.5, 1.82, -2.1]), fov: 46,
  actors: [A(OLD, 0.5, 0, -2.15, { expr: 'smug', mouth: lip(gt), L: 'out', R: 'out' }, gt, -0.15), A(SAM, -0.3, 0, -0.55, { expr: 'shock' }, gt, Math.PI - 0.3)] }));
// "The price is just one memory." — low macro: his finger taps the jar of glowing memories
sh(W(39), (u, D, gt) => (at('P'), { preset: 'fsP', ...mv(u, D, [2.4, 1.55, 0.2], [2.1, 1.6, -0.1], [1.1, 1.45, -1.6], [1.1, 1.5, -1.6]), fov: 50,
  actors: [A(OLD, 0.95, 0, -2.15, { expr: 'smug', mouth: lip(gt), L: 'point', R: 'down' }, gt, 0.5)] }));
// ===== L3 "I picked the richest boy in town." — Sam points; whip to the rich boy's face on the wall
sh(LST[3], (u, D, gt) => (at('P'), { preset: 'fsP', ...mv(u, D, [-1.2, 1.5, 0.4], [-0.2, 1.65, -1.0], [0.0, 1.5, -1.0], [-0.24, 1.62, -3.0]), fov: 46,
  actors: [A(SAM, -0.55, 0, -0.35, { expr: 'joy', R: 'point', L: 'hip' }, gt, Math.PI + 0.25)] }));
// "I gave him the memory of my mom's voice." — a glowing memory pulled out of Sam's head into the old man's hand
sh(W(52), (u, D, gt) => { const k = ease(u / D); return (at('P'), { preset: 'fsP', orb: X([-0.25 + k * 0.85, 1.75 - k * 0.3, -0.5 - k * 1.25]).concat([0.9 + k * 0.4]), ...mv(u, D, [2.2, 1.7, 1.6], [1.8, 1.7, 1.2], [0.0, 1.5, -1.0], [0.2, 1.5, -1.3]), fov: 52,
  actors: [A(SAM, -0.3, 0, -0.45, { expr: 'calm', blink: 1, nod: -0.15 }, gt, Math.PI - 0.35), A(OLD, 0.55, 0, -2.15, { expr: 'smug', L: 'reach', R: 'down', lean: 0.15 }, gt, -0.3)] }); });
// "I didn't even miss it." — new face on, Sam (rich face, poor clothes) grins at the mirror
sh(W(61), (u, D, gt) => (at('P'), { preset: 'fsP', cam: X(LQ(ML('P', 1.4, 2.0, 1.6), ML('P', 1.0, 1.6, 1.6), ease(u / D))), look: X(ML('P', -0.15, 0, 1.4)), fov: 46,
  actors: [A(RICHF, KP[0], 0, KP[2], { expr: 'joy', L: 'hip', R: 'cheek' }, gt, KYP), RF('P', RICHF, KP[0], KP[2], { expr: 'joy', L: 'hip', R: 'cheek' }, gt, KYP)] }));
// ===== L4 "Gold spoons." — macro slide over gold spoons + plates
sh(LST[4], (u, D, gt) => (at('M'), { preset: 'fsM', fs: { spin: 1 }, ...mv(u, D, [1.25, 1.08, -3.7], [1.2, 1.02, -1.5], [0.7, 0.87, -2.3], [0.7, 0.87, -0.1]), fov: 50, minD: 0.3, nofit: true }));
// "A mansion." — fast crane down from the chandelier to the hall
sh(W(68), (u, D, gt) => (at('M'), { preset: 'fsM', ...mv(u, D, [0, 5.2, 5.5], [0, 2.2, 5.0], [0, 2.2, -4], [0, 1.6, -3]), fov: 62,
  actors: [A(RICH, 0, 0, 2.0 - u / D * 1.2, { expr: 'joy', speed: 2.2, L: 'up' }, gt, Math.PI), A(BUT, -1.6, 0, 0.8, { expr: 'smile' }, gt, 0.9), A(MAID, 1.6, 0, 0.9, { expr: 'smile' }, gt, -0.9), A(MAID2, 1.6, 0, -0.4, { expr: 'smile' }, gt, -0.9)] }));
// "Servants who bowed to me." — low angle down the carpet, servants bow as he passes
sh(W(70), (u, D, gt) => { const k = ease(u / D); return (at('M'), { preset: 'fsM', ...mv(u, D, [2.4, 0.7, 2.6], [2.0, 0.8, 1.6], [0, 1.3, 0.3], [0, 1.4, -0.4]), fov: 58,
  actors: [A(RICH, 0, 0, 1.6 - k * 1.6, { expr: 'smug', speed: 2.2, L: 'hip' }, gt, Math.PI), A(BUT, -1.2, 0, 0.5, { expr: 'smile', lean: 0.65 * ease(u / 0.5), L: 'belly' }, gt, Math.PI / 2), A(MAID, 1.2, 0, 0.6, { expr: 'smile', lean: 0.65 * ease((u - 0.2) / 0.5) }, gt, -Math.PI / 2), A(MAID2, 1.2, 0, -0.5, { expr: 'smile', lean: 0.65 * ease((u - 0.4) / 0.5) }, gt, -Math.PI / 2)] }); });
// "For one week, I was a king." — he lounges on the gold throne, laughing; orbit
sh(W(75), (u, D, gt) => { const a = -0.6 + ease(u / D) * 1.0; return (at('M'), { preset: 'fsM', fs: { spin: 1 }, cam: X([Math.sin(a) * 2.4, 2.1, -4.35 + Math.cos(a) * 2.4]), look: X([0, 1.3, -4.35]), fov: 50,
  actors: [A(RICH, 0, 0.6, -4.35, { expr: 'laugh', legs: 'sit', L: 'up', R: 'belly', lean: -0.15 }, gt, 0), A(BUT, 0.9, 0, -3.5, { expr: 'smile', lean: 0.5 }, gt, -0.9)] }); });
// ===== L5 "Then my reflection moved..." — mansion mirror, he waves; the reflection waves too
sh(LST[5], (u, D, gt) => (at('M'), { preset: 'fsM', cam: X(LQ(ML('M', 1.5, 2.2, 1.65), ML('M', 1.0, 1.7, 1.6), ease(u / D))), look: X(ML('M', -0.15, 0, 1.4)), fov: 46,
  actors: [A(RICH, KM[0], 0, KM[2], { expr: 'smile', R: 'wave', L: 'hip' }, gt, KYM), RF('M', RICH, KM[0], KM[2], { expr: 'smile', R: 'wave', L: 'hip' }, gt, KYM)] }));
// "one second late." — he stops; the reflection keeps waving, then grins
sh(W(86), (u, D, gt) => { return (at('M'), { preset: 'fsM', cam: X(LQ(ML('M', 0.75, 1.25, 1.6), ML('M', 0.5, 0.8, 1.58), ease(u / D))), look: X(ML('M', -0.25, -0.85, 1.5)), fov: 40,
  actors: [A(RICH, KM[0], 0, KM[2], { expr: 'terror', R: 'down', L: 'down' }, gt, KYM), RF('M', RICH, KM[0], KM[2], { expr: u > 0.55 ? 'smug' : 'smile', R: u < 0.6 ? 'wave' : 'down', L: 'hip' }, gt - 1, KYM)] }); });
// ===== L6 "On my pillow, a note." — night bedroom, macro on the note
sh(LST[6], (u, D, gt) => (at('B'), { preset: 'wmB', fs: { note: 1 }, ...mv(u, D, [-1.0, 1.55, -0.9], [-1.3, 1.3, -1.25], [-1.6, 0.9, -1.75], [-1.6, 0.9, -1.75]), fov: 44, minD: 0.3 }));
// "I know what you did." — he reads it in bed, terrified; note in foreground
sh(W(94), (u, D, gt) => (at('B'), { preset: 'wmB', fs: { note: 1 }, shake: 0.05, ...mv(u, D, [-1.0, 1.45, 0.9], [-1.1, 1.4, 0.6], [-1.5, 1.15, -1.1], [-1.5, 1.2, -1.1]), fov: 48,
  actors: [A(RICH, -1.5, 0.62, -1.0, { expr: 'terror', legs: 'sit', L: 'cheek', R: 'cheek' }, gt, 0.4)] }));
// ===== L7 "In the square, a beggar boy..." — the square by day; beggar sits on the stage edge, he walks past
sh(LST[7], (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [2.6, 1.9, 8.2], [1.2, 1.5, 6.8], [0, 1.0, 3.3], [0, 1.0, 3.4]), fov: 54,
  actors: [A(BEG, 0, 0.32, 3.45, { expr: 'sad', legs: 'sit', R: 'reach', L: 'down' }, gt, 0), A(RICH, 2.6 - ease(u / D) * 2.0, 0, 4.6, { expr: 'smug', speed: 2.2 }, gt, -Math.PI / 2), A('poor1', -3.2, 0, 5.2, { expr: 'smile' }, gt, 0.6), A('lady2', -4.0, 0, 4.2, { expr: 'smile' }, gt, 1.0)] }));
// "was wearing my old face." — the beggar looks up: it's Sam's face
sh(W(103), (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [0.4, 1.15, 5.2], [0.15, 1.12, 4.65], [0, 1.15, 3.45], [0, 1.15, 3.45]), fov: 42,
  actors: [A(BEG, 0, 0.32, 3.45, { expr: 'calm', legs: 'sit', R: 'reach', L: 'down', nod: -0.2 }, gt, 0.1)] }));
// "The rich boy." — whip to his face: shock
sh(W(110), (u, D, gt) => (at('S'), { preset: 'wmS', flash: u < 0.08 ? 0.3 : 0, shake: 0.1, ...mv(u, D, [-0.9, 1.55, 5.0], [-0.35, 1.55, 5.2], [0.55, 1.5, 4.4], [0.55, 1.52, 4.4]), fov: 42,
  actors: [A(RICH, 0.55, 0, 4.4, { expr: 'shock', L: 'cheek', R: 'down' }, gt, -1.1)] }));
// ===== L8 ME "I'm sorry! I'll give it back!" — he drops to his knees, hands out
sh(LST[8], (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [-1.4, 1.5, 3.2], [-1.1, 1.4, 3.0], [0.35, 1.0, 4.4], [0.35, 1.05, 4.4]), fov: 50,
  actors: [A(RICH, 0.35, 0, 4.4, { expr: 'cry', mouth: lip(gt), legs: 'kneel', L: 'reach', R: 'reach' }, gt, Math.PI), A(BEG, 0, 0.32, 3.45, { expr: 'calm', legs: 'sit' }, gt, 0.1)] }));
// ===== L9 RICH "Don't. Thank you." — the beggar raises a hand: stop. Calm smile.
sh(LST[9], (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [0.5, 1.2, 5.0], [0.3, 1.2, 4.6], [0, 1.15, 3.45], [0, 1.18, 3.45]), fov: 42,
  actors: [A(BEG, 0, 0.32, 3.45, { expr: 'smile', mouth: lip(gt), legs: 'sit', R: 'point', L: 'down' }, gt, 0.1)] }));
// ===== L10 "He smiled. And walked away happy." — beggar strolls off, whistling; he stays kneeling
sh(LST[10], (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [1.8, 1.0, 7.4], [1.2, 1.3, 7.8], [-1.0, 1.1, 4.0], [-2.2, 1.2, 4.0]), fov: 52,
  actors: [A(RICH, 0.35, 0, 4.4, { expr: 'shock', legs: 'kneel', L: 'down', R: 'down' }, gt, -1.8), A(BEG, -0.6 - ease(u / D) * 3.0, 0, 4.0 + ease(u / D) * 0.6, { expr: 'joy', speed: 2.6, L: 'wave' }, gt, -Math.PI / 2 - 0.2)] }));
// ===== L11 "That night, something tapped on my window." — bedroom night, he sits up in bed
sh(LST[11], (u, D, gt) => (at('B'), { preset: 'wmB', ...mv(u, D, [0.7, 1.5, 0.7], [0.1, 1.45, 0.1], [-1.5, 1.2, -1.0], [-1.5, 1.25, -1.1]), fov: 54,
  actors: [A(RICH, -1.5, 0.62, -1.0, { expr: 'worried', legs: 'sit', headTurn: 0.7 }, gt, 1.2)] }));
// "tapped" — the curtain, shaking with each tap
sh(W(131), (u, D, gt) => (at('B'), { preset: 'wmB', shake: (Math.floor(gt * 4) % 2) ? 0.06 : 0, ...mv(u, D, [0.4, 1.7, -0.6], [0.6, 1.72, -1.1], [0.9, 1.75, -2.3], [0.9, 1.75, -2.3]), fov: 48 }));
// "A shadow. Holding a knife." — the shadow appears; fast push
sh(W(135), (u, D, gt) => (at('B'), { preset: 'wmB', fs: { shadow: u > 0.12 ? 1 : 0 }, flash: u > 0.12 && u < 0.18 ? 0.2 : 0, ...mv(u, D, [0.0, 1.65, 0.4], [0.7, 1.72, -1.0], [0.9, 1.75, -2.3], [0.9, 1.75, -2.3]), fov: 50,
  actors: [A(RICH, -0.6, 0, -0.2, { expr: 'terror', L: 'cheek', R: 'cheek' }, gt, 2.6)] }));
// ===== L12 "I pulled at my face. It didn't come off." — he yanks at his face; shaking close-up
sh(LST[12], (u, D, gt) => (at('B'), { preset: 'wmB', shake: 0.18, ...mv(u, D, [-0.4, 1.62, 0.8], [-0.45, 1.6, 0.5], [-0.6, 1.55, -0.3], [-0.6, 1.55, -0.3]), fov: 44,
  actors: [A(RICH, -0.6, 0, -0.3, { expr: 'scream', L: 'head', R: 'head', twist: Math.sin(gt * 16) * 0.15, lean: -0.1 }, gt, 0.1)] }));
// "It was skin now." — extreme close, crying
sh(W(149), (u, D, gt) => (at('B'), { preset: 'wmB', ...mv(u, D, [-0.5, 1.62, 0.55], [-0.55, 1.6, 0.4], [-0.6, 1.55, -0.3], [-0.6, 1.55, -0.3]), fov: 42,
  actors: [A(RICH, -0.6, 0, -0.3, { expr: 'cry', L: 'cheek', R: 'cheek' }, gt, 0.1)] }));
// ===== L13 "I ran to the shop." — street at dusk, he sprints to the door
sh(LST[13], (u, D, gt) => { const k = ease(u / D); return (at('E'), { preset: 'fsE', ...mv(u, D, [-3.6, 1.2, 4.6], [0.6, 1.5, 3.0], [-2.0, 1.2, 2.0], [1.75, 1.4, -1.2]), fov: 54,
  actors: [A(RICH, -2.6 + k * 4.3, 0, 2.6 - k * 3.4, { expr: 'scream', speed: 6 }, gt, 2.5)] }); });
// "Empty." — inside: the wall is bare, dark
sh(W(158), (u, D, gt) => (at('P'), { preset: 'fsPe', fs: { wall: 0 }, ...mv(u, D, [-0.8, 2.2, -2.4], [-0.5, 1.9, -2.0], [0.4, 1.4, 1.0], [0.4, 1.4, 1.0]), fov: 58,
  actors: [A(RICH, 0.5, 0, 0.8, { expr: 'shock', L: 'down', R: 'down' }, gt, 0.3)] }));
// "One sign on the door. No returns." — macro on the sign
sh(W(159), (u, D, gt) => (at('E'), { preset: 'fsE', fs: { noret: 1 }, ...mv(u, D, [2.2, 1.75, 0.0], [1.85, 1.72, -1.15], [1.75, 1.7, -1.97], [1.75, 1.7, -1.97]), fov: 42, minD: 0.3 }));
// ===== L14 "Then I found his diary." — empty shop: the diary on the counter
sh(LST[14], (u, D, gt) => (at('P'), { preset: 'fsPe', fs: { wall: 0, diary: 1 }, ...mv(u, D, [1.3, 1.9, -0.2], [0.9, 1.95, -0.6], [-0.3, 1.2, -1.2], [-0.3, 1.2, -1.2]), fov: 52,
  actors: [A(RICH, -0.35, 0, -0.55, { expr: 'worried', L: 'reach', R: 'down', lean: 0.2 }, gt, Math.PI)] }));
// diary macro
sh(W(170), (u, D, gt) => (at('P'), { preset: 'fsPe', fs: { wall: 0, diary: 1 }, ...mv(u, D, [-0.15, 1.65, -0.85], [-0.2, 1.55, -1.0], [-0.2, 1.08, -1.32], [-0.2, 1.08, -1.32]), fov: 44, minD: 0.3 }));
// "Somebody wanted the rich boy dead." — flashback: the real rich boy in his bed, the knife shadow on his curtain
sh(W(171), (u, D, gt) => (at('B'), { preset: 'wmB', sat: 0.55, fs: { shadow: 1 }, ...mv(u, D, [0.6, 1.4, 1.3], [0.2, 1.45, 0.8], [-1.2, 1.2, -1.2], [-1.2, 1.25, -1.2]), fov: 52,
  actors: [A(RICH, -1.5, 0.62, -1.0, { expr: 'terror', legs: 'sit', L: 'cheek', R: 'cheek' }, gt, 0.9)] }));
// "So he sold his face," — flashback: he hands his own face across the counter
sh(W(177), (u, D, gt) => (at('P'), { preset: 'fsP', sat: 0.55, ...mv(u, D, [1.8, 1.7, -0.2], [1.5, 1.7, -0.5], [0.1, 1.45, -1.3], [0.1, 1.5, -1.3]), fov: 50,
  actors: [A(RICH, -0.2, 0, -0.55, { expr: 'smile', hmask: '@fRich:smug', hmR: [0, 0.6, 0], R: 'reach', L: 'down' }, gt, Math.PI - 0.25), A(OLD, 0.55, 0, -2.15, { expr: 'smug', L: 'reach', R: 'down' }, gt, -0.25)] }));
// "and waited for a fool to buy it." — the old man hangs the face on the wall, push to it
sh(W(182), (u, D, gt) => (at('P'), { preset: 'fsP', sat: 0.55, ...mv(u, D, [1.9, 1.7, -1.6], [1.45, 1.65, -2.1], [0.1, 1.55, -2.75], [0.0, 1.6, -2.8]), fov: 52,
  actors: [A(OLD, 0.3, 0, -2.45, { expr: 'smug', L: 'up', R: 'down' }, gt, 1.9)] }));
// ===== L15 "The fool was me." — shop mirror: his reflection grins while he is terrified
sh(LST[15], (u, D, gt) => { return (at('P'), { preset: 'fsPe', fs: { wall: 0 }, cam: X(LQ(ML('P', 0.75, 1.25, 1.6), ML('P', 0.5, 0.8, 1.58), ease(u / D))), look: X(ML('P', -0.25, -0.85, 1.5)), fov: 40,
  actors: [A(RICH, KP[0], 0, KP[2], { expr: 'terror' }, gt, KYP), RF('P', RICH, KP[0], KP[2], { expr: 'smug' }, gt, KYP)] }); });
// ===== L16 "Tonight the tapping came again." — bedroom night, the shadow on the curtain, he walks to it
sh(LST[16], (u, D, gt) => (at('B'), { preset: 'wmB', fs: { shadow: 1 }, shake: (Math.floor(gt * 4) % 2) ? 0.05 : 0, ...mv(u, D, [2.4, 1.6, 0.8], [2.0, 1.65, 0.2], [0.2, 1.5, -1.4], [0.7, 1.6, -2.2]), fov: 56,
  actors: [A(RICH, -0.6 + ease(u / D) * 1.0, 0, 0.0 - ease(u / D) * 1.2, { expr: 'worried', speed: 1.5, L: 'reach' }, gt, 2.5)] }));
// "I opened the curtain." — over his shoulder, the curtains slide open
sh(W(199), (u, D, gt) => (at('B'), { preset: 'wmB', fs: { curtain: ease((u - 0.2) / 0.6) }, ...mv(u, D, [1.9, 1.75, 0.3], [1.3, 1.7, -0.5], [0.9, 1.65, -2.3], [0.9, 1.65, -2.3]), fov: 50,
  actors: [A(RICH, 0.35, 0, -1.6, { expr: 'worried', L: 'reach', R: 'reach' }, gt, Math.PI), A(OLDS, 0.9, 0, -2.95, { expr: 'smug', L: 'down', R: 'down' }, gt, 0.15)] }));
// ===== L17 "The old man smiled at me," — outside the window at night: the old man, his back to the lamp
sh(LST[17], (u, D, gt) => (at('E'), { preset: 'fsEn', ...mv(u, D, [0.25, 1.75, 4.4], [0.1, 1.72, 3.3], [0, 1.75, 1.5], [0, 1.75, 1.5]), fov: 44,
  actors: [A(OLDS, 0, 0, 1.5, { expr: 'smug', L: 'down', R: 'down' }, gt, 0)] }));
// "wearing my old face." — slam-in to an extreme close-up
sh(W(209), (u, D, gt) => (at('E'), { preset: 'fsEn', flash: u < 0.07 ? 0.35 : 0, shake: u < 0.25 ? 0.12 : 0, ...mv(u, D, [0.05, 1.75, 3.0], [0.02, 1.72, 2.6], [0, 1.68, 1.5], [0, 1.68, 1.5]), fov: 42, minD: 0.3,
  actors: [A(OLDS, 0, 0, 1.5, { expr: 'smug', L: 'down', R: 'down' }, gt, 0)] }));
// ===== L18 OLD "One more memory, and I'll take this one too." — he raises the knife and reaches for the glass
sh(LST[18], (u, D, gt) => (at('E'), { preset: 'fsEn', shake: u / D > 0.85 ? 0.2 : 0, ...mv(u, D, [0.4, 1.6, 3.6], [0.15, 1.7, 2.7], [0, 1.65, 1.5], [0, 1.7, 1.5]), fov: 46,
  actors: [A(OLDS, 0, 0, 1.5, { expr: u / D > 0.6 ? 'insane' : 'smug', mouth: lip(gt), L: 'reach', R: 'fist', knife: 1, knifeR: [0, 0, 0] }, gt, 0)] }));
