// helpers for this film
const face = (x, z, tx = 0, tz = 0) => Math.atan2(tx - x, tz - z);
const CROWD = (gt, o = {}) => [A('kid1', -3.7, 0, 4.0, { expr: o.e || 'joy', L: o.cheer ? 'up' : 'down', R: o.cheer ? 'wave' : 'down' }, gt, face(-3.7, 4.0)), A('kid2', 3.9, 0, 4.1, { expr: o.e || 'joy', L: 'down', R: o.cheer ? 'up' : 'down' }, gt, face(3.9, 4.1)), A('poor1', -5.0, 0, 1.6, { expr: o.e || 'smile', L: 'down', R: o.cheer ? 'wave' : 'down' }, gt, face(-5.0, 1.6)), A('lady2', 5.2, 0, 1.2, { expr: o.e || 'smile' }, gt, face(5.2, 1.2))];
const TABLE_MASKS = () => [MK('demon', 'blank', -0.8, 1.32, -1.95, 0, -1.25, 0.9), MK('fox', 'blank', -0.25, 1.32, -1.95, 0, -1.25, 0.9), MK('viper', 'blank', 0.3, 1.32, -1.95, 0, -1.25, 0.9)];
const OLDF = (k) => [WOLD[0], 2.3, WOLD[1]];
// ===== L0 HOOK "In this town, when you turn thirteen, you get a wooden mask." — kid on the stage, wooden mask on, masked friends behind, confetti, push in
sh(0, (u, D, gt) => (at('S'), { preset: 'wmS', wm: { conf: 1, masks: TABLE_MASKS() }, ...mv(u, D, [0.2, 1.45, 3.6], [0.1, 1.5, 2.5], [0, 1.25, 0], [0, 1.4, 0.2]), fov: 50,
  actors: [A(KID, 0, 0.3, 0.3, { expr: 'smile', mask: 'wood', mexpr: 'worried', L: 'down', R: 'down' }, gt, 0), A('mfox', -1.1, 0.3, -0.7, { expr: 'smile', mask: 'fox', L: 'hip' }, gt, 0.2), A(MILO, 1.15, 0.3, -0.8, { expr: 'smile', mask: 'demon', wings: 0.7, flap: 0.3, L: 'fist' }, gt, -0.25), A(MAY, 0, 0.3, -2.7, { expr: 'smile', R: 'wave' }, gt, 0)] }));
// "turn thirteen" — birthday cake with 13, the kid (no mask yet) cheering
sh(W(5), (u, D, gt) => (at('S'), { preset: 'wmS', wm: { conf: 1, cake: [NX + 1.0, 0.3, 1.0, 0] }, ...mv(u, D, [0.9, 1.7, 3.9], [0.7, 1.75, 3.4], [0.5, 1.45, 0.6], [0.5, 1.5, 0.6]), fov: 46,
  actors: [A(KID, 0.15, 0.3, 0.5, { expr: 'joy', L: 'up', R: 'up' }, gt, 0.5)] }));
// "you get a wooden mask" — the mayor lifts a carved wooden mask, low angle
sh(W(9), (u, D, gt) => (at('S'), { preset: 'wmS', wm: { masks: TABLE_MASKS() }, ...mv(u, D, [0.5, 1.75, 0.2], [0.4, 1.75, -0.3], [0, 1.9, -2.7], [0, 1.95, -2.7]), fov: 44,
  actors: [A(MAY, 0, 0.3, -2.7, { expr: 'smile', L: 'reach', hmask: 'wood:blank', hmR: [0, 0, 0], R: 'wave' }, gt, 0)] }));
// "It shows the power of your beast." — Milo roars, demon wings spread wide, low push
sh(W(12), (u, D, gt) => (at('S'), { preset: 'wmS', wm: { conf: 1 }, shake: 0.12, ...mv(u, D, [0.6, 0.9, 3.4], [0.4, 1.0, 2.6], [0, 1.5, 0], [0, 1.55, 0]), fov: 52,
  actors: [A(MILO, 0, 0.3, 0, { expr: 'angry', mask: 'demon', wings: 1, flap: 1, flapSp: 9, L: 'fist', R: 'fist', lean: -0.1 }, gt, 0)] }));
// ===== L1 "But when I put mine on," — the kid presses the wooden mask onto his face
sh(LST[1], (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [0.5, 1.85, 2.3], [0.35, 1.85, 1.9], [0, 1.72, 0.3], [0, 1.75, 0.3]), fov: 46,
  actors: [A(KID, 0, 0.3, 0.3, { expr: 'smile', mask: 'wood', mexpr: 'blank', lift: cln(1 - u / 0.5), L: 'head', R: 'head' }, gt, 0)] }));
// "it got stuck on my face." — he tugs, the mask won't come off
sh(W(26), (u, D, gt) => (at('S'), { preset: 'wmS', shake: 0.15, ...mv(u, D, [0, 1.9, 1.35], [0, 1.9, 1.15], [0, 1.85, 0.3], [0, 1.85, 0.3]), fov: 44, minD: 0.5,
  actors: [A(KID, 0, 0.3, 0.3, { expr: 'smile', mask: 'wood', mexpr: 'worried', L: 'head', R: 'head', nod: Math.sin(gt * 18) * 0.12 }, gt, 0)] }));
// ===== L2 "The fox makes you invisible." — fox kid fades away
sh(LST[2], (u, D, gt) => (at('S'), { preset: 'wmS', wm: { conf: 1 }, ...mv(u, D, [-0.6, 1.6, 2.6], [-0.8, 1.6, 2.2], [-1.1, 1.45, -0.5], [-1.1, 1.5, -0.5]), fov: 48,
  actors: [A('mfox', -1.1, 0.3, -0.5, { expr: 'smile', mask: 'fox', L: 'hip', R: 'wave', ghost: Math.max(0.06, 1 - u / D * 1.3) }, gt, 0.3)] }));
// "The viper gives you deadly poison." — the apple in her hand rots black, drips
sh(W(36), (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [1.7, 1.75, 1.7], [1.6, 1.75, 1.4], [1.2, 1.5, -0.4], [1.2, 1.5, -0.4]), fov: 46,
  actors: [A('mvip', 1.2, 0.3, -0.4, { expr: 'smile', mask: 'viper', apple: cln(u / D * 1.6), L: 'reach' }, gt, 0.2)] }));
// "Take it off, and the power is yours forever." — viper kid takes the mask off, grinning with the poisoned apple
sh(W(42), (u, D, gt) => (at('S'), { preset: 'wmS', wm: { conf: 1 }, ...mv(u, D, [1.5, 1.4, 2.1], [1.35, 1.45, 1.7], [1.2, 1.4, -0.4], [1.2, 1.45, -0.4]), fov: 46,
  actors: [A('mvip', 1.2, 0.3, -0.4, { expr: 'joy', apple: 1, L: 'reach', R: u > 0.3 ? 'up' : 'head', hmask: undefined, mask: u < 0.3 ? 'viper' : undefined, lift: cln(u / 0.3) }, gt, 0.2)] }));
// ===== L3 "My best friend Milo got the demon." — Milo on stage, wings open, crowd cheers
sh(LST[3], (u, D, gt) => (at('S'), { preset: 'wmS', wm: { conf: 1 }, ...mv(u, D, [0.8, 1.2, 5.4], [0.6, 1.3, 4.6], [0, 1.4, 0], [0, 1.5, 0]), fov: 52,
  actors: [A(MILO, 0, 0.3, 0, { expr: 'joy', mask: 'demon', wings: cln(0.3 + u / D), flap: 0.6, L: 'up', R: 'fist' }, gt, 0), ...CROWD(gt, { cheer: 1 })] }));
// "That one comes once in a hundred years." — the demon clock, hands spinning
sh(W(58), (u, D, gt) => (at('C'), { preset: 'wmC', wm: { clk: 8 }, ...mv(u, D, [0.6, 3.2, 7.5], [0.2, 3.05, 5.6], [0, 3, 0], [0, 3, 0]), fov: 50 }));
// "Now he flies" — Milo soars past the clock tower, wings beating
sh(W(66), (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [0.6, 1.4, 4.2], [0.3, 1.6, 3.6], [0, 2.6, -1.5], [0, 3.6, -1.5]), fov: 56,
  actors: [A(MILO, Math.sin(gt * 2) * 0.4, 1.6 + ease(u / D) * 1.6 + Math.sin(gt * 6) * 0.08, -1.5, { expr: 'joy', mask: 'demon', wings: 1, flap: 1, flapSp: 11, L: 'out', R: 'out' }, gt, 0)] }));
// "and breaks walls." — he bursts through a stone wall toward camera
sh(W(70), (u, D, gt) => (at('S'), { preset: 'wmS', shake: u > 0.15 ? 0.3 : 0, flash: u > 0.12 && u < 0.2 ? 0.4 : 0, wm: { brk: cln((u - 0.12) / 0.6) }, ...mv(u, D, [-7.6, 1.5, -6.0], [-7.8, 1.55, -6.6], [-8.5, 1.6, -11.6], [-8.6, 1.6, -11]), fov: 56,
  actors: [A(MILO, -8.6, 0.25, -12.4 + cln(u / D) * 3.4, { expr: 'angry', mask: 'demon', wings: 0.9, flap: 0.8, flapSp: 10, L: 'fist', R: 'fist', lean: 0.35 }, gt, 0)] }));
// ===== L4 "Last week, it was my turn." — the kid (no mask) steps onto the stage, nervous
sh(LST[4], (u, D, gt) => (at('S'), { preset: 'wmS', wm: { conf: 1, masks: [MK('wood', 'blank', 0.2, 1.32, -1.9, 0, -1.25, 0.9)] }, ...mv(u, D, [-0.8, 1.3, 4.2], [-0.5, 1.35, 3.4], [0, 1.2, -0.6], [0, 1.3, -0.6]), fov: 50,
  actors: [A(KID, 0, 0.3, 0.4, { expr: 'nervous', L: 'down', R: 'down' }, gt, Math.PI + 0.2), A(MAY, 0, 0.3, -2.7, { expr: 'smile', R: 'wave' }, gt, 0)] }));
// "The mayor carves every mask himself," — over the shoulder: knife carving the wooden mask on the table
sh(W(78), (u, D, gt) => (at('S'), { preset: 'wmS', wm: { masks: [MK('wood', 'blank', 0.15, 1.32, -1.9, 0.1, -1.25, 0.95)] }, ...mv(u, D, [0.75, 1.85, -1.15], [0.6, 1.75, -1.35], [0.1, 1.2, -2.0], [0.1, 1.2, -2.0]), fov: 46, minD: 0.4,
  actors: [A(MAY, 0, 0.3, -2.75, { expr: 'stern', knife: 1, knifeR: [Math.PI / 2 + 0.6, 0, 0], R: 'reach', L: 'reach', lean: 0.35, nod: 0.35 }, gt, 0)] }));
// "with his old knife." — macro of the old knife, gem glinting
sh(W(84), (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [0.25, 1.75, -0.6], [0.2, 1.75, -0.9], [0, 1.6, -2.7], [0, 1.62, -2.7]), fov: 50,
  actors: [A(MAY, 0, 0.3, -2.75, { expr: 'smug', knife: 1, knifeR: [0, 0, 0], L: 'reach', R: 'reach' }, gt, 0)] }));
// ===== L5 "I put it on." — the mayor hands it over, the kid puts it on, crowd watching
sh(LST[5], (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [1.6, 1.4, 2.8], [1.3, 1.45, 2.3], [0, 1.4, -0.4], [0, 1.45, -0.4]), fov: 48,
  actors: [A(KID, 0, 0.3, 0.3, { expr: 'nervous', mask: 'wood', mexpr: 'blank', lift: cln(1 - u / 0.4), L: 'head', R: 'head' }, gt, 0.2), A(MAY, -0.3, 0.3, -1.1, { expr: 'smile', L: 'down', R: 'down' }, gt, 0.4), A(MILO, 1.4, 0.3, -1.0, { expr: 'smile', L: 'hip' }, gt, -0.5)] }));
// "Nothing happened." — over his shoulder: Milo and the mayor stare, waiting
sh(W(92), (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [-1.1, 2.0, 2.4], [-1.0, 2.0, 2.1], [0.4, 1.75, -1.0], [0.4, 1.75, -1.0]), fov: 50,
  actors: [A(KID, -0.2, 0.3, 0.6, { expr: 'nervous', mask: 'wood', mexpr: 'blank' }, gt, Math.PI), A(MAY, -0.1, 0.3, -1.0, { expr: 'worried', L: 'down', R: 'belly' }, gt, 0.1), A(MILO, 1.0, 0.3, -0.9, { expr: 'shock', L: 'hip' }, gt, -0.3)] }));
// "The wood just stayed blank." — close on the blank mask, slow push
sh(W(94), (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [0.05, 1.88, 1.45], [0.0, 1.88, 1.15], [0, 1.85, 0.3], [0, 1.85, 0.3]), fov: 40, minD: 0.5,
  actors: [A(KID, 0, 0.3, 0.3, { expr: 'smile', mask: 'wood', mexpr: 'blank' }, gt, 0)] }));
// ===== L6 "I pulled. It didn't move." — tugging hard, shaking
sh(LST[6], (u, D, gt) => (at('S'), { preset: 'wmS', shake: 0.18, ...mv(u, D, [0.9, 1.75, 2.4], [0.7, 1.75, 2.1], [0, 1.65, 0.3], [0, 1.65, 0.3]), fov: 46,
  actors: [A(KID, 0, 0.3, 0.3, { expr: 'smile', mask: 'wood', mexpr: 'blank', L: 'head', R: 'head', lean: -0.15, twist: Math.sin(gt * 14) * 0.15 }, gt, 0.2), A(MILO, 1.2, 0.3, -0.8, { expr: 'worried', L: 'cheek' }, gt, -0.6)] }));
// "Then something sharp went into my face." — extreme close: splinters bite in, red flash
sh(W(104), (u, D, gt) => (at('S'), { preset: 'wmS', shake: u > 0.5 ? 0.35 : 0.05, flash: u > 0.5 && u < 0.62 ? 0.55 : 0, ...mv(u, D, [0, 1.88, 1.25], [0, 1.88, 1.0], [0, 1.85, 0.3], [0, 1.85, 0.3]), fov: 42, minD: 0.4,
  actors: [A(KID, 0, 0.3, 0.3, { expr: 'smile', mask: 'wood', mexpr: u > 0.55 ? 'scream' : 'shock', spike: cln((u - 0.3) / 0.4), L: 'head', R: 'head' }, gt, 0)] }));
// ===== L7 MAYOR "I don't know. This never happened before."
sh(LST[7], (u, D, gt) => (at('S'), { preset: 'wmS', ...mv(u, D, [0.35, 1.8, -0.6], [0.3, 1.82, -0.9], [0, 1.78, -2.4], [0, 1.8, -2.4]), fov: 42,
  actors: [A(MAY, 0, 0.3, -2.4, { expr: 'worried', mouth: lip(gt), L: 'head', R: 'shrug' }, gt, 0.1)] }));
// ===== L8 "That night, I heard somebody screaming outside." — bedroom, he sits up on the bed, mask on
sh(LST[8], (u, D, gt) => (at('B'), { preset: 'wmB', ...mv(u, D, [1.6, 1.5, 2.2], [1.3, 1.45, 1.7], [-0.8, 1.0, -1.0], [-0.8, 1.05, -1.0]), fov: 52,
  actors: [A(KID, -0.95, 0.6, -0.7, { expr: 'smile', mask: 'wood', mexpr: 'worried', wood: 0.12, legs: 'sit', headTurn: 0.5 }, gt, Math.PI / 2)] }));
// "screaming outside" — over his shoulder to the dark window, push in
sh(W(122), (u, D, gt) => (at('B'), { preset: 'wmB', ...mv(u, D, [-2.0, 1.7, 1.2], [-1.7, 1.75, 0.8], [0.9, 1.7, -2.5], [0.9, 1.75, -2.5]), fov: 52,
  actors: [A(KID, -0.95, 0.6, -0.7, { expr: 'smile', mask: 'wood', mexpr: 'shock', wood: 0.12, legs: 'sit' }, gt, 0.6)] }));
// ===== L9 MOM "It's just the wind." — Mom at the window, calm, closing it
sh(LST[9], (u, D, gt) => (at('B'), { preset: 'wmB', ...mv(u, D, [0.0, 1.6, 0.6], [0.1, 1.62, 0.3], [0.7, 1.6, -2.2], [0.7, 1.62, -2.2]), fov: 46,
  actors: [A(MOM, 0.65, 0, -1.75, { expr: 'calm', mouth: lip(gt), L: 'reach', R: 'down' }, gt, face(0.65, -1.75, -1.2, 0.6))] }));
// ===== L10 "By morning, wood covered my shoulders." — morning light, wood up to his shoulders, shock
sh(LST[10], (u, D, gt) => (at('B'), { preset: 'wmBd', ...mv(u, D, [0.4, 1.4, 1.6], [0.1, 1.45, 1.0], [-0.95, 1.2, -0.7], [-0.95, 1.25, -0.7]), fov: 48,
  actors: [A(KID, -0.95, 0.6, -0.7, { expr: 'smile', mask: 'wood', mexpr: 'shock', wood: 0.3, legs: 'sit', L: 'out', R: 'out' }, gt, 1.1)] }));
// "Milo pulled with all his demon strength." — Milo, wings out, yanks the mask
sh(W(135), (u, D, gt) => (at('B'), { preset: 'wmBd', shake: 0.2, ...mv(u, D, [1.2, 1.5, 2.2], [1.0, 1.5, 1.9], [-0.2, 1.3, -0.4], [-0.2, 1.3, -0.4]), fov: 52,
  actors: [A(KID, -0.6, 0, -0.5, { expr: 'smile', mask: 'wood', mexpr: 'pain', wood: 0.3, lean: 0.25 + Math.sin(gt * 12) * 0.05 }, gt, Math.PI / 2), A(MILO, 0.25, 0, -0.5, { expr: 'angry', mask: 'demon', wings: 1, flap: 0.5, flapSp: 12, L: 'reach', R: 'reach', lean: -0.25 }, gt, -Math.PI / 2)] }));
// "Nothing." — close: the mask didn't budge, Milo exhausted
sh(W(142), (u, D, gt) => (at('B'), { preset: 'wmBd', ...mv(u, D, [-0.1, 1.55, 0.7], [-0.15, 1.55, 0.55], [-0.6, 1.55, -0.5], [-0.6, 1.55, -0.5]), fov: 44,
  actors: [A(KID, -0.6, 0, -0.5, { expr: 'smile', mask: 'wood', mexpr: 'sad', wood: 0.3 }, gt, 0.8), A(MILO, 0.3, 0, -0.9, { expr: 'sad', L: 'head' }, gt, -0.9)] }));
// ===== L11 "On the third day, the doctor got a saw." — doctor raises a big saw
sh(LST[11], (u, D, gt) => (at('D'), { preset: 'wmD', ...mv(u, D, [0.3, 1.5, 3.6], [0.4, 1.45, 3.0], [0.3, 1.25, -0.2], [0.3, 1.3, -0.2]), fov: 52,
  actors: [A(KID, -0.2, 0, 0.1, { expr: 'smile', mask: 'wood', mexpr: 'worried', wood: 0.5 }, gt, 0.5), A(DOC, 0.9, 0, -0.3, { expr: 'stern', saw: 1, sawR: [0, Math.PI, -0.4], R: 'up' }, gt, -0.9)] }));
// ===== L12 ME "Stop! I can feel it!" — saw on his wooden chest, he screams
sh(LST[12], (u, D, gt) => (at('D'), { preset: 'wmD', shake: 0.25, ...mv(u, D, [0.25, 1.45, 1.3], [0.2, 1.48, 1.05], [-0.1, 1.3, 0.1], [-0.1, 1.33, 0.1]), fov: 48,
  actors: [A(KID, -0.2, 0, 0.1, { expr: 'smile', mask: 'wood', mexpr: 'scream', wood: 0.5, L: 'out', R: 'out' }, gt, 0.3), A(DOC, 0.55, 0, 0.05, { expr: 'stern', saw: 1, sawR: [0, Math.PI, 0], R: 'reach', L: 'reach' }, gt, -Math.PI / 2 - 0.3)] }));
// ===== L13 "Something came out of the wood. Not blood." — macro: amber ooze from the saw cut
sh(LST[13], (u, D, gt) => (at('D'), { preset: 'wmD', wm: { syrup: [NX + SX.D - 0.1, 1.15, 0.62, cln(u / D * 1.4) + 0.2] }, ...mv(u, D, [0.35, 1.4, 1.6], [0.3, 1.35, 1.4], [-0.15, 1.1, 0.4], [-0.15, 1.05, 0.4]), fov: 44,
  actors: [A(KID, -0.2, 0, 0.1, { expr: 'smile', mask: 'wood', mexpr: 'pain', wood: 0.5 }, gt, 0.3)] }));
// "Sticky, like syrup." — doctor leans in, horrified
sh(W(165), (u, D, gt) => (at('D'), { preset: 'wmD', wm: { syrup: [NX + SX.D - 0.1, 1.15, 0.62, 1.4] }, ...mv(u, D, [-0.6, 1.4, 1.2], [-0.5, 1.4, 1.0], [0.1, 1.2, 0.1], [0.1, 1.25, 0.1]), fov: 48,
  actors: [A(KID, -0.2, 0, 0.1, { expr: 'smile', mask: 'wood', mexpr: 'sad', wood: 0.5 }, gt, 0.3), A(DOC, 0.55, 0, 0.0, { expr: 'shock', L: 'point', lean: 0.2 }, gt, -Math.PI / 2 - 0.4)] }));
// ===== L14 DOC "It's alive." — doctor drops the saw, terrified close-up
sh(LST[14], (u, D, gt) => (at('D'), { preset: 'wmD', ...mv(u, D, [0.2, 1.7, 1.2], [0.25, 1.72, 1.0], [0.6, 1.65, -0.1], [0.6, 1.67, -0.1]), fov: 44,
  actors: [A(DOC, 0.6, 0, -0.1, { expr: 'terror', mouth: lip(gt) || 'O', L: 'cheek', R: 'cheek', lean: -0.15 }, gt, -0.4)] }));
// ===== L15 "On the fourth day, I couldn't eat." — kitchen, food untouched, more wood
sh(LST[15], (u, D, gt) => (at('K'), { preset: 'wmK', ...mv(u, D, [0.6, 1.6, 3.2], [0.4, 1.5, 2.6], [0, 1.1, -0.4], [0, 1.15, -0.4]), fov: 50,
  actors: [A(KID, 0, 0, -0.55, { expr: 'smile', mask: 'wood', mexpr: 'sad', wood: 0.65, L: 'down', R: 'reach' }, gt, 0)] }));
// "I drank a whole bathtub." — he gulps from the tub, the water drains
sh(W(177), (u, D, gt) => (at('K'), { preset: 'wmK', wm: { tub: 1 - cln(u / D) * 0.9 }, ...mv(u, D, [2.5, 2.0, 3.4], [2.4, 1.95, 3.1], [2.0, 0.85, 0.8], [2.0, 0.8, 0.8]), fov: 54,
  actors: [A(KID, 2.0, 0, 1.55, { expr: 'smile', mask: 'wood', mexpr: 'calm', wood: 0.65, lean: 0.75, L: 'reach', R: 'reach' }, gt, Math.PI)] }));
// "Still thirsty." — close: empty tub, sad mask
sh(W(182), (u, D, gt) => (at('K'), { preset: 'wmK', wm: { tub: 0.1 }, ...mv(u, D, [2.5, 1.55, 2.9], [2.4, 1.55, 2.65], [2.0, 1.45, 1.55], [2.0, 1.47, 1.55]), fov: 44,
  actors: [A(KID, 2.0, 0, 1.6, { expr: 'smile', mask: 'wood', mexpr: 'worried', wood: 0.7 }, gt, 0.3)] }));
// ===== L16 "Mom put three locks on my door." — locks snap on one by one
sh(LST[16], (u, D, gt) => (at('B'), { preset: 'wmB', wm: { locks: 1 + Math.floor(cln(u / D) * 3) }, ...mv(u, D, [1.8, 1.4, -0.6], [1.95, 1.35, -0.9], [2.4, 1.2, -2.4], [2.4, 1.2, -2.4]), fov: 48,
  actors: [A(MOM, 1.65, 0, -1.65, { expr: 'worried', L: 'reach', R: 'reach' }, gt, face(1.65, -1.65, 2.4, -2.4))] }));
// "But every night, I woke up outside," — night square, he stands alone by the spot, high wide
sh(W(191), (u, D, gt) => (at('S'), { preset: 'wmN', ...mv(u, D, [1.0, 5.5, 9.0], [1.6, 4.2, 7.6], [WSPOT[0], 0.8, WSPOT[1]], [WSPOT[0], 0.9, WSPOT[1]]), fov: 50,
  actors: [A(KID, WSPOT[0], 0, WSPOT[1], { expr: 'smile', mask: 'wood', mexpr: 'shock', wood: 0.8, L: 'out', R: 'out' }, gt, 0.3)] }));
// "next to the old tree." — low behind him, the old tree towers
sh(W(198), (u, D, gt) => (at('S'), { preset: 'wmN', ...mv(u, D, [WSPOT[0] - 1.4, 0.6, WSPOT[1] + 2.2], [WSPOT[0] - 1.2, 0.5, WSPOT[1] + 1.8], [WOLD[0], 2.6, WOLD[1]], [WOLD[0], 3.0, WOLD[1]]), fov: 56,
  actors: [A(KID, WSPOT[0], 0, WSPOT[1], { expr: 'smile', mask: 'wood', mexpr: 'worried', wood: 0.8 }, gt, face(WSPOT[0], WSPOT[1], WOLD[0], WOLD[1]))] }));
// ===== L17 "On the seventh night, I couldn't lift my feet." — he strains, legs locked, roots starting
sh(LST[17], (u, D, gt) => (at('S'), { preset: 'wmN', shake: 0.08, ...mv(u, D, [WSPOT[0] - 0.4, 1.3, WSPOT[1] + 2.6], [WSPOT[0] - 0.3, 1.3, WSPOT[1] + 2.2], [WSPOT[0], 1.0, WSPOT[1]], [WSPOT[0], 1.05, WSPOT[1]]), fov: 50,
  actors: [A(KID, WSPOT[0], 0, WSPOT[1], { expr: 'smile', mask: 'wood', mexpr: 'terror', wood: 1, roots: 0.25, L: 'reach', R: 'reach', lean: 0.15 + Math.sin(gt * 10) * 0.05 }, gt, 0.1)] }));
// "Roots grew from my legs into the ground." — low close on his feet, roots crawl out
sh(W(212), (u, D, gt) => (at('S'), { preset: 'wmN', ...mv(u, D, [WSPOT[0] + 0.9, 0.35, WSPOT[1] + 1.5], [WSPOT[0] + 0.7, 0.4, WSPOT[1] + 1.2], [WSPOT[0], 0.3, WSPOT[1]], [WSPOT[0], 0.35, WSPOT[1]]), fov: 52, minD: 0.4,
  actors: [A(KID, WSPOT[0], 0, WSPOT[1], { expr: 'smile', mask: 'wood', mexpr: 'terror', wood: 1, roots: 0.25 + cln(u / D) * 0.85, trunk: u / D > 0.5 ? 1 : 0 }, gt, 0.1)] }));
// ===== L18 ME "Mom! Help me!" — arms up like branches, screaming
sh(LST[18], (u, D, gt) => (at('S'), { preset: 'wmN', shake: 0.2, ...mv(u, D, [WSPOT[0] + 0.3, 0.8, WSPOT[1] + 2.2], [WSPOT[0] + 0.2, 0.7, WSPOT[1] + 1.8], [WSPOT[0], 1.6, WSPOT[1]], [WSPOT[0], 1.65, WSPOT[1]]), fov: 54,
  actors: [A(KID, WSPOT[0], 0, WSPOT[1], { expr: 'smile', mask: 'wood', mexpr: 'scream', wood: 1, roots: 1.1, trunk: 1, L: 'up', R: 'up' }, gt, 0)] }));
// ===== L19 "She opened the window." — from the spot: shutters swing open
sh(LST[19], (u, D, gt) => (at('S'), { preset: 'wmN', wm: { shut: cln(u / D * 1.5) }, ...mv(u, D, [WSPOT[0] + 0.2, 1.6, WSPOT[1] + 2.0], [WSPOT[0] + 0.1, 1.65, WSPOT[1] + 3.2], [WSPOT[0], 1.7, 11], [WSPOT[0], 1.7, 11]), fov: 46,
  actors: [A(MOM, WSPOT[0], 0, 11.9, { expr: 'sad', L: 'reach', R: 'reach' }, gt, Math.PI)] }));
// "She looked right at me." — close on Mom at the window
sh(W(227), (u, D, gt) => (at('S'), { preset: 'wmN', wm: { shut: 1 }, ...mv(u, D, [WSPOT[0] + 0.15, 1.62, 9.6], [WSPOT[0] + 0.1, 1.62, 9.9], [WSPOT[0], 1.58, 11.9], [WSPOT[0], 1.58, 11.9]), fov: 42,
  actors: [A(MOM, WSPOT[0], 0, 11.9, { expr: 'sad', L: 'down', R: 'down' }, gt, Math.PI)] }));
// "And closed it." — behind the screaming tree-kid: the shutters swing shut
sh(W(232), (u, D, gt) => (at('S'), { preset: 'wmN', wm: { shut: 1 - cln(u / D * 1.6) }, ...mv(u, D, [WSPOT[0] + 1.3, 1.5, WSPOT[1] - 1.4], [WSPOT[0] + 1.2, 1.5, WSPOT[1] - 1.1], [WSPOT[0], 1.6, 11], [WSPOT[0], 1.6, 11]), fov: 50,
  actors: [A(KID, WSPOT[0], 0, WSPOT[1], { expr: 'smile', mask: 'wood', mexpr: 'cry', wood: 1, roots: 1.1, trunk: 1, L: 'up', R: 'up' }, gt, 0), A(MOM, WSPOT[0], 0, 11.9, { expr: 'sad', L: 'reach', R: 'reach' }, gt, Math.PI)] }));
// ===== L20 "Mom made a poster with my face." — morning, he's a tree now; Mom pins the MISSING poster, crying
sh(LST[20], (u, D, gt) => (at('S'), { preset: 'wmS', wm: { ktree: 1, kface: 'sad', poster: 1 }, ...mv(u, D, [WSPOT[0] - 1.6, 1.4, WSPOT[1] + 3.6], [WSPOT[0] - 1.2, 1.45, WSPOT[1] + 3.0], [WSPOT[0], 1.2, WSPOT[1]], [WSPOT[0], 1.25, WSPOT[1]]), fov: 50,
  actors: [A(MOM, WSPOT[0] - 0.55, 0, WSPOT[1] + 0.85, { expr: 'cry', L: 'reach', R: 'cheek' }, gt, face(WSPOT[0] - 0.55, WSPOT[1] + 0.85, WSPOT[0], WSPOT[1]))] }));
// "Milo sat next to me and cried." — Milo sits at the roots, sobbing; the tree's face cries too
sh(W(242), (u, D, gt) => (at('S'), { preset: 'wmS', wm: { ktree: 1, kface: 'cry', poster: 1 }, ...mv(u, D, [WSPOT[0] + 1.6, 1.3, WSPOT[1] + 2.9], [WSPOT[0] + 1.4, 1.35, WSPOT[1] + 2.5], [WSPOT[0] + 0.3, 1.2, WSPOT[1] + 0.4], [WSPOT[0] + 0.3, 1.25, WSPOT[1] + 0.4]), fov: 54,
  actors: [A(MILO, WSPOT[0] + 0.55, 0.32, WSPOT[1] + 0.75, { expr: 'cry', legs: 'sit', L: 'cheek', R: 'down', nod: 0.2 }, gt, 0.2)] }));
// ===== L21 "That night, I screamed again." — the tree-kid's face screams in the dark
sh(LST[21], (u, D, gt) => (at('S'), { preset: 'wmN', shake: 0.12, wm: { ktree: 1, kface: 'scream', poster: 1 }, ...mv(u, D, [WSPOT[0] + 0.2, 1.6, WSPOT[1] + 1.9], [WSPOT[0] + 0.15, 1.6, WSPOT[1] + 1.5], [WSPOT[0], 1.55, WSPOT[1]], [WSPOT[0], 1.55, WSPOT[1]]), fov: 46 }));
// "And somebody screamed back." — whip to the old tree: its eyes snap open, it screams
sh(W(254), (u, D, gt) => (at('S'), { preset: 'wmN', shake: 0.25, flash: u < 0.08 ? 0.3 : 0, wm: { ktree: 1, kface: 'scream', poster: 1, oface: u > 0.15 ? 'scream' : 'sleep' }, ...mv(u, D, [WOLD[0] - 2.4, 2.3, WOLD[1] + 2.8], [WOLD[0] - 2.0, 2.3, WOLD[1] + 2.3], [WOLD[0], 2.3, WOLD[1]], [WOLD[0], 2.32, WOLD[1]]), fov: 48 }));
// "From the old tree. A kid, just like me." — wide: two trees, two faces, one lonely night
sh(W(258), (u, D, gt) => (at('S'), { preset: 'wmN', wm: { ktree: 1, kface: 'cry', poster: 1, oface: 'cry' }, ...mv(u, D, [3.2, 2.4, 8.4], [3.6, 2.2, 7.4], [5.6, 1.8, 0.6], [5.6, 1.9, 0.6]), fov: 52 }));
// ===== L22 "All our masks are carved out of him." — slow pan over the mask-shaped scars cut from the old tree
sh(LST[22], (u, D, gt) => (at('S'), { preset: 'wmN', wm: { ktree: 1, kface: 'sad', poster: 1, oface: 'cry' }, ...mv(u, D, [WOLD[0] - 1.9, 1.2, WOLD[1] + 0.9], [WOLD[0] - 1.6, 2.4, WOLD[1] + 1.6], [WOLD[0] + 0.2, 1.4, WOLD[1]], [WOLD[0], 2.4, WOLD[1]]), fov: 50 }));
// "It was never the wind." — Mom's window: the shutters shut on the screams
sh(W(275), (u, D, gt) => (at('S'), { preset: 'wmN', wm: { ktree: 1, kface: 'scream', poster: 1, oface: 'scream', shut: 1 - cln(u / D * 1.4) }, ...mv(u, D, [WSPOT[0] + 1.6, 1.3, WSPOT[1] - 0.4], [WSPOT[0] + 1.4, 1.35, WSPOT[1] + 0.4], [WSPOT[0], 1.7, 11], [WSPOT[0], 1.7, 11]), fov: 50,
  actors: [A(MOM, WSPOT[0], 0, 11.9, { expr: 'calm', L: 'reach', R: 'reach' }, gt, Math.PI)] }));
// ===== L23 "And this morning, another boy turned thirteen." — festival again: a new boy, a 13 cake, confetti
sh(LST[23], (u, D, gt) => (at('S'), { preset: 'wmS', wm: { conf: 1, ktree: 1, kface: 'sad', poster: 1, cake: [NX + 0.9, 0.3, 0.9, 0] }, ...mv(u, D, [0.9, 1.3, 3.3], [0.7, 1.35, 2.8], [0.2, 1.2, 0.4], [0.2, 1.25, 0.4]), fov: 50,
  actors: [A('mboy', 0, 0.3, 0.4, { expr: 'joy', L: 'up', R: 'up' }, gt, 0.3), ...CROWD(gt, { cheer: 1 })] }));
// "The mayor picked up his knife," — close: the old knife lifted, glinting
sh(W(287), (u, D, gt) => (at('S'), { preset: 'wmS', wm: { ktree: 1, kface: 'sad', poster: 1 }, ...mv(u, D, [0.35, 1.75, -0.6], [0.3, 1.77, -0.9], [0, 1.6, -2.7], [0, 1.63, -2.7]), fov: 50,
  actors: [A(MAY, 0, 0.3, -2.7, { expr: 'smug', knife: 1, knifeR: [0, 0, 0], L: 'reach', R: 'reach' }, gt, 0.15)] }));
// "and walked over to me." — from beside the tree-kid: the mayor walks toward us with the knife; the tree's face in terror
sh(W(294), (u, D, gt) => (at('S'), { preset: 'wmS', wm: { ktree: 1, kface: 'terror', poster: 1 }, ...mv(u, D, [WSPOT[0] + 1.1, 1.5, WSPOT[1] + 1.9], [WSPOT[0] + 1.3, 1.5, WSPOT[1] + 2.1], [WSPOT[0] - 0.8, 1.45, WSPOT[1]], [WSPOT[0] - 0.9, 1.45, WSPOT[1]]), fov: 52,
  actors: [A(MAY, WSPOT[0] - 3.4 + cln(u / D) * 1.9, 0, WSPOT[1] - 1.0 + cln(u / D) * 0.6, { expr: 'smug', knife: 1, knifeR: [0, 0, 0.2], speed: 2.2, L: 'fist', R: 'fist' }, gt, face(WSPOT[0] - 2.5, WSPOT[1] - 0.7, WSPOT[0], WSPOT[1]))] }));
