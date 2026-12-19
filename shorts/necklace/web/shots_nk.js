// THE NECKLACE — shots copied from the reference beat by beat; eased camera moves, no handheld jitter
const NX = 260000; const SX = { V: 0, R: 120, H: -400, L: 400, F: 700, C: 1000, W: 1300, D: 1600, K: 1900, T: 2200, M: 2500 };
const W = (i) => WTS[Math.min(i, WTS.length - 1)];
let CS = 'V'; const at = (k) => (CS = k);
const A = (who, x, y, z, o, gt, yaw, s = 1) => B3(who, NX + SX[CS] + x, y, z, o, gt, { yaw, s });
const sh = (t0, fn) => shot(t0, (u, D) => { const S = fn(u, D, t0 + u); S.handheld = 0; S.nofit = true; return S; });
const ease = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const LQ = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const X = (p) => [NX + SX[CS] + p[0], p[1], p[2]];
const mv = (u, D, c0, c1, l0, l1) => { const k = ease(u / D); return { cam: X(LQ(c0, c1, k)), look: X(LQ(l0, l1, k)) }; };
const lip = (gt) => { const v = LIP[Math.round(gt * 30)]; return v === 2 ? 'O' : v === 1 ? 'o' : undefined; };
const cln = (v) => Math.max(0, Math.min(1, v));
const LEO = 'cleo', BEN = 'nben', MAD = 'nmad';
const CH = { chest: 1, L: 'tray', R: 'tray' };

// ===== L1 HOOK "Whoever wears this necklace becomes unstoppable." mad man roaring in the village square, collar shining
sh(0, (u, D, gt) => (at('V'), { preset: 'nkV', ...mv(u, D, [0.3, 1.05, 4.6], [0.15, 1.2, 3.5], [0, 1.65, 1.5], [0, 1.7, 1.5]), fov: 50,
  actors: [A(MAD, 0, 0, 1.5, { expr: 'angry', collar: 1, L: 'fist', R: 'up', lean: -0.1 }, gt, 0)] }));
// "unstoppable" he smashes the cart, crates fly — low wide
sh(W(5), (u, D, gt) => (at('V'), { preset: 'nkV', shake: 0.25, ...mv(u, D, [-2.2, 0.5, 9.5], [-2.6, 0.6, 9.0], [-5.6, 1.4, 4.6], [-5.6, 1.4, 4.6]), fov: 54,
  actors: [A(MAD, -4.8, 0, 4.4, { expr: 'scream', collar: 1, L: 'up', R: 'up' }, gt, 0.6)] }));
// "But you go crazy." collar macro on his neck, push in
sh(W(6), (u, D, gt) => (at('V'), { preset: 'nkV', ...mv(u, D, [0, 1.4, 3.1], [0, 1.4, 2.8], [0, 1.32, 1.5], [0, 1.34, 1.5]), fov: 42, minD: 0.5,
  actors: [A(MAD, 0, 0, 1.5, { expr: 'cor', mouth: 'O', collar: 1, L: 'fist', R: 'fist' }, gt, 0)] }));
// ===== L2 "The last man who wore it tore his whole village apart in one night." ruins burning at night, wide
sh(LST[1], (u, D, gt) => (at('R'), { preset: 'nkRn', ...mv(u, D, [0, 3.2, 9], [0, 2.4, 6.5], [0, 1.4, -3], [0, 1.5, -3]), fov: 50,
  actors: [A(MAD, 0, 0, -3, { expr: 'scream', collar: 1, L: 'up', R: 'up' }, gt, 0)] }));
// "village apart" he rips a beam — close low, fire behind
sh(W(19), (u, D, gt) => (at('R'), { preset: 'nkRn', shake: 0.2, ...mv(u, D, [2.6, 0.9, 0.2], [2.2, 1.0, -0.4], [0, 1.6, -3], [0, 1.6, -3]), fov: 50,
  actors: [A(MAD, 0, 0, -3, { expr: 'angry', collar: 1, L: 'up', R: 'fist', lean: 0.2 }, gt, 0)] }));
// ===== L3 "In the morning, he just sat in the ruins," breakfast table, crane down
sh(LST[2], (u, D, gt) => (at('R'), { preset: 'nkR', ...mv(u, D, [0.6, 3.2, 5.6], [0.4, 1.7, 4.4], [0, 0.9, 0.6], [0, 1.1, 0.6]), fov: 50,
  actors: [A(MAD, 0, 0.45, 0.2, { expr: 'smile', legs: 'sit', collar: 1, L: 'down', R: 'down' }, gt, 0)] }));
// "calling his kids for breakfast." close, he smiles and waves to nobody
sh(W(33), (u, D, gt) => (at('R'), { preset: 'nkR', ...mv(u, D, [0.5, 1.4, 2.3], [0.35, 1.42, 2.0], [0, 1.3, 0.2], [0, 1.32, 0.2]), fov: 46, minD: 0.8,
  actors: [A(MAD, 0, 0.45, 0.2, { expr: 'joy', mouth: 'O', legs: 'sit', collar: 1, L: 'down', R: 'wave', headTurn: 0.3 }, gt, 0)] }));
// ===== L4 "Then one day, it was on my doorstep." Leo opens the green door, collar on the mat (low, behind the collar)
sh(LST[3], (u, D, gt) => (at('V'), { preset: 'nkVd', nk: { neck: [NX + SX.V - 1.2, 0.05, -10.9, 0, 0, 0.32] }, ...mv(u, D, [-1.2, 0.35, -8.6], [-1.2, 0.45, -9.0], [-1.2, 1.0, -11.8], [-1.2, 1.1, -11.8]), fov: 52,
  actors: [A(LEO, -1.2, 0, -11.5, { expr: 'shock', L: 'down', R: 'down', nod: 0.3 }, gt, 0)] }));
// "doorstep" top-down macro of the collar on the mat
sh(W(45), (u, D, gt) => (at('V'), { preset: 'nkVd', nk: { neck: [NX + SX.V - 1.2, 0.05, -10.9, 0, 0, 0.32] }, ...mv(u, D, [-1.2, 1.4, -10.2], [-1.2, 1.1, -10.4], [-1.2, 0, -10.95], [-1.2, 0, -10.95]), fov: 46, minD: 0.6 }));
// ===== L5 "There's only one way to destroy it." Leo in his room, collar on the table
sh(LST[4], (u, D, gt) => (at('M'), { preset: 'nkM', nk: { neck: [NX + SX.M + 0.6, 0.9, -1.0, 0, 0, 0.26] }, ...mv(u, D, [2.2, 1.6, 2.4], [1.9, 1.55, 2.0], [-0.2, 1.1, -0.5], [-0.2, 1.12, -0.5]), fov: 50,
  actors: [A(LEO, -0.4, 0, -0.1, { expr: 'worried', L: 'down', R: 'point' }, gt, 1.0)] }));
// "Drop it into the deepest hole in the world." collar falling into the giant pit (top-down)
sh(W(53), (u, D, gt) => { at('H'); const k = u / D; return { preset: 'nkH', nk: { neck: [NX + SX.H + 0.5, 6 - k * k * 40, 0.4, k * 3, 0.6 + k * 2, 1.2] }, ...mv(u, D, [0.6, 14, 2.4], [0.5, 10, 1.2], [0.4, -20, 0], [0.4, -30, 0]), fov: 52 }; });
// "Because its owner wants it back." a giant black chain in the dark shaft
sh(W(62), (u, D, gt) => (at('H'), { preset: 'nkH', expo: 0.75, nk: { chain: [0, -2 + u * 1.5, 0, 60] }, ...mv(u, D, [3.6, -8, 3.0], [3.0, -6, 2.4], [0, -4, 0], [0, -2, 0]), fov: 50 }));
// ===== L6 "I locked it in a box." collar drops into the open chest, macro
sh(LST[5], (u, D, gt) => { at('M'); const k = ease(u / D); return { preset: 'nkM', nk: { chest: [NX + SX.M + 0.6, 0.88, -1.0, 0, 1, 1 - Math.max(0, (u - D * 0.7) / (D * 0.3))], neck: [NX + SX.M + 0.6, 1.5 - k * 0.42, -1.0, 0, 0.3 * (1 - k), 0.16] }, ...mv(u, D, [0.6, 1.9, 0.2], [0.6, 1.75, -0.05], [0.6, 1.0, -1.0], [0.6, 0.98, -1.0]), fov: 44, minD: 0.7 }; });
// "My best friend Ben made me promise." two-shot over the chest
sh(W(74), (u, D, gt) => (at('M'), { preset: 'nkM', nk: { chest: [NX + SX.M + 0.6, 0.88, -1.0, 0, 1, 0] }, ...mv(u, D, [0.6, 1.6, 4.4], [0.6, 1.6, 3.9], [0.6, 1.15, -0.6], [0.6, 1.15, -0.6]), fov: 52,
  actors: [A(LEO, -0.25, 0, -0.5, { expr: 'worried' }, gt, 0.9), A(BEN, 1.45, 0, -0.5, { expr: 'angry', R: 'point', L: 'hip' }, gt + 1, -1.4)] }));
// ===== L7 BEN "If one of us ever puts it on, the other one runs." Ben close, lip-synced
sh(LST[6], (u, D, gt) => (at('M'), { preset: 'nkM', ...mv(u, D, [0.4, 1.5, 0.6], [0.5, 1.5, 0.35], [1.6, 1.42, -0.6], [1.6, 1.45, -0.6]), fov: 44, minD: 0.9,
  actors: [A(BEN, 1.6, 0, -0.6, { expr: 'angry', mouth: lip(gt), R: 'point', L: 'down' }, gt, -1.0)] }));
// "the other one runs." Leo nods holding the chest
sh(W(89), (u, D, gt) => (at('M'), { preset: 'nkM', ...mv(u, D, [0.9, 1.45, 0.9], [0.8, 1.45, 0.65], [-0.4, 1.3, -0.6], [-0.4, 1.32, -0.6]), fov: 46, minD: 0.9,
  actors: [A(LEO, -0.4, 0, -0.6, { expr: 'worried', nod: 0.15 + Math.sin(gt * 8) * 0.12, ...CH }, gt, 0.9)] }));
// ===== L8 "The first night, we crossed the Black Lake." rowboat at night, high 3/4
sh(LST[7], (u, D, gt) => (at('L'), { preset: 'nkL', nk: { boat: [0, u * 0.6, 0] }, ...mv(u, D, [4.5, 4.2, 6.5], [3.6, 3.6, 6.0], [0, 0.3, u * 0.6], [0, 0.3, u * 0.6]), fov: 46,
  actors: [A(BEN, 0, 0.12, 0.4 + u * 0.6, { expr: 'worried', legs: 'sit', L: 'reach', R: 'reach' }, gt, Math.PI, 0.82), A(LEO, 0, 0.12, -0.7 + u * 0.6, { expr: 'worried', legs: 'sit', ...CH }, gt, 0, 0.82)] }));
// "There's a whole town at the bottom." under the water, looking down at the drowned town
sh(W(101), (u, D, gt) => (at('L'), { preset: 'nkLw', ...mv(u, D, [0, -2.5, 26], [0, -4.5, 20], [0, -20, 0], [0, -21, -2]), fov: 54 }));
// "And in every window, someone was staring up at me." ghost faces in lit windows
sh(W(108), (u, D, gt) => (at('L'), { preset: 'nkLw', ...mv(u, D, [0, -6.2, -26], [0, -6.5, -29], [0, -7.4, -40], [0, -7.4, -40]), fov: 56,
  actors: [[-3, -10.6], [0, -10.6], [3, -10.6], [-3, -7.6], [0, -7.6], [3, -7.6], [-3, -4.6], [0, -4.6], [3, -4.6]].map(([x, y], i) => A(i % 2 ? 'nghost2' : 'nghost', x, y - 1.5, -40.55, { expr: 'cor', mouth: 'O', L: 'down', R: 'down', nod: -0.25 }, gt + i, 0))
}));
// "staring up at me." one ghost close
sh(W(114), (u, D, gt) => (at('L'), { preset: 'nkLw', ...mv(u, D, [0, -6.6, -37.6], [0, -6.8, -38.3], [0, -6.5, -40.5], [0, -6.4, -40.5]), fov: 46, minD: 0.6,
  actors: [A('nghost', 0, -9.1, -40.55, { expr: 'cor', mouth: 'O', nod: -0.25 }, gt, 0)] }));
// ===== L9 "Cold hands grabbed our boat." ghosts rise from the water around the boat
sh(LST[8], (u, D, gt) => { at('L'); const k = ease(u / D * 1.5); return { preset: 'nkL', nk: { boat: [0, 2, 0], rock: 1 }, ...mv(u, D, [3.0, 2.0, 6.8], [2.6, 1.8, 6.0], [0, 0.4, 2], [0, 0.4, 2]), fov: 52,
  actors: [A(LEO, 0, 0.12, 1.3, { expr: 'terror', legs: 'sit', ...CH }, gt, 0, 0.82), A(BEN, 0, 0.12, 2.4, { expr: 'scream', legs: 'sit', L: 'up', R: 'up' }, gt, Math.PI, 0.82),
    ...[[-1.05, 1.0], [1.05, 1.6], [1.0, 3.0], [-1.0, 2.8]].map(([x, z], i) => A(i % 2 ? 'nghost2' : 'nghost', x * 1.1, -1.65 + k * 0.6, z, { expr: 'cor', L: 'reach', R: 'reach' }, gt + i, x > 0 ? -1.6 : 1.6, 0.9))] }; });
// "We barely got away." boat speeds off, wide high
sh(W(123), (u, D, gt) => (at('L'), { preset: 'nkL', nk: { boat: [0, 2 - u * 4, 0], rock: 0.5 }, ...mv(u, D, [6, 6, 10], [5, 5.5, 6], [0, 0, 2 - u * 4], [0, 0, 2 - u * 4]), fov: 46,
  actors: [A(LEO, 0, 0.12, 1.3 - u * 4, { expr: 'terror', legs: 'sit', ...CH }, gt, 0, 0.82), A(BEN, 0, 0.12, 2.4 - u * 4, { expr: 'shock', legs: 'sit', L: 'reach', R: 'reach' }, gt, Math.PI, 0.82)] }));
// ===== L10 "Next morning, I heard it." pink misty road, the two walk toward camera
sh(LST[9], (u, D, gt) => (at('F'), { preset: 'nkF', ...mv(u, D, [0.6, 1.4, 9.5], [0.5, 1.4, 8.5], [0, 1.0, 2], [0, 1.0, 2.5]), fov: 50,
  actors: [A(LEO, -0.5, 0, 2.5 + u * 1.2, { expr: 'calm', speed: 1.2, ...CH }, gt, 0), A(BEN, 0.6, 0, 2.2 + u * 1.2, { expr: 'calm', speed: 1.2 }, gt + 0.4, 0)] }));
// "Clink." Leo freezes, close
sh(W(132), (u, D, gt) => (at('F'), { preset: 'nkF', ...mv(u, D, [-0.4, 1.5, 5.4], [-0.45, 1.5, 4.9], [-0.5, 1.35, 3.7], [-0.5, 1.38, 3.7]), fov: 46, minD: 0.9,
  actors: [A(LEO, -0.5, 0, 3.7, { expr: 'shock', ...CH, headTurn: u > 0.2 ? 0.6 : 0 }, gt, 0)] }));
// "Something was following us in the fog." over-the-shoulder back down the empty road
sh(W(133), (u, D, gt) => (at('F'), { preset: 'nkF', ...mv(u, D, [-1.3, 1.75, 6.8], [-1.1, 1.7, 6.2], [0, 1.2, -20], [0, 1.2, -20]), fov: 50,
  actors: [A(LEO, -0.5, 0, 4.4, { expr: 'terror', ...CH }, gt, Math.PI), A(BEN, 0.7, 0, 4.2, { expr: 'worried' }, gt, Math.PI)] }));
// ===== L11 "At the castle," wide night castle, knights on the wall
const KN = (gt, ex = 'terror') => [[-4.5, 9], [-1, 12], [1, 12], [4.5, 9]].map(([x, y], i) => A(i % 2 ? 'nkn2' : 'nkn', x, y, y > 10 ? 1.3 : 0.8, { expr: ex, L: i % 2 ? 'up' : 'point', R: 'up' }, gt + i, 0));
sh(LST[10], (u, D, gt) => (at('C'), { preset: 'nkC', ...mv(u, D, [0, 3.5, 30], [0, 3.8, 24], [0, 7, 0], [0, 7.5, 0]), fov: 50,
  actors: [...KN(gt), A(LEO, -0.7, 0, 6, { expr: 'worried', ...CH }, gt, Math.PI), A(BEN, 0.7, 0, 6, { expr: 'worried' }, gt, Math.PI)] }));
// "the knights threw gold over the wall." sack + coins rain down at the gate
sh(W(145), (u, D, gt) => { at('C'); const k = cln(u / (D * 0.8)); return { preset: 'nkC', nk: { sack: [1.5 - k * 0.5, Math.max(0, 9.6 - 9.6 * k * k), 1 + k * 3, k * 2], coins: 1, coinT: k * 1.2 }, ...mv(u, D, [2.5, 1.2, 10], [2.2, 1.0, 9.0], [0.5, 3.5, 2], [0.8, 1.5, 3.5]), fov: 54,
  actors: [A('nkn', 1, 12, 1.3, { expr: 'terror', L: 'reach', R: 'reach' }, gt, 0)] }; });
// ===== L12 KNIGHT "Take it! Please! Just not here!" knight close on the wall
sh(LST[11], (u, D, gt) => (at('C'), { preset: 'nkC', nk: { sack: [1.0, 0, 4, 2], coins: 1, coinT: 1.3 }, ...mv(u, D, [1.2, 13.4, 4.0], [1.15, 13.45, 3.6], [1, 13.3, 1.3], [1, 13.35, 1.3]), fov: 46, minD: 1,
  actors: [A('nkn', 1, 12, 1.3, { expr: 'terror', mouth: lip(gt), L: 'reach', R: 'up' }, gt, 0)] }));
// ===== L13 "In the forest," the two creep between the trunks at night
sh(LST[12], (u, D, gt) => (at('W'), { preset: 'nkW', ...mv(u, D, [0.5, 1.5, 7], [0.4, 1.6, 6], [0, 2, -4], [0, 2.2, -4]), fov: 52,
  actors: [A(LEO, -0.5, 0, 1.6 + u * 0.8, { expr: 'worried', speed: 1, ...CH }, gt, 0), A(BEN, 0.6, 0, 1.4 + u * 0.8, { expr: 'worried', speed: 1 }, gt + 0.3, 0)] }));
// "the trees walk at night." monster tree face, low push
sh(W(159), (u, D, gt) => (at('W'), { preset: 'nkW', nk: { walk: 1, monZ: u * 1.5 }, ...mv(u, D, [3.2, 2.5, 2.5], [3.0, 3.0, 0.8], [3.5, 4.6, -5], [3.5, 4.7, -5]), fov: 50 }));
// "By morning, twenty lay ripped in half around us." top-down over the clearing
sh(W(164), (u, D, gt) => (at('W'), { preset: 'nkWd', nk: { clear: 1 }, ...mv(u, D, [0.2, 9, 31.5], [0.1, 15, 31], [0, 0, 30], [0, 0, 30]), fov: 56,
  actors: [A(LEO, -0.4, 0, 30, { expr: 'shock', ...CH }, gt, 0.5), A('nbenB', 0.5, 0, 30.2, { expr: 'shock' }, gt, -0.5)] }));
// split trunk close with Leo
sh(W(168), (u, D, gt) => (at('W'), { preset: 'nkWd', nk: { clear: 1 }, ...mv(u, D, [1.8, 1.3, 33.5], [1.4, 1.35, 33.0], [-0.4, 1.0, 30], [-0.4, 1.05, 30]), fov: 52,
  actors: [A(LEO, -0.4, 0, 30, { expr: 'terror', ...CH }, gt, 0.5)] }));
// ===== L14 "Ben was covered in bruises. He just stared at me."
sh(LST[13], (u, D, gt) => (at('W'), { preset: 'nkWd', nk: { clear: 1 }, ...mv(u, D, [0.6, 1.45, 32.4], [0.55, 1.45, 32.0], [0.5, 1.4, 30.2], [0.5, 1.42, 30.2]), fov: 46, minD: 0.9,
  actors: [A('nbenB', 0.5, 0, 30.2, { expr: 'sad', L: 'down', R: 'down' }, gt, 0)] }));
sh(W(178), (u, D, gt) => (at('W'), { preset: 'nkWd', nk: { clear: 1 }, ...mv(u, D, [0.4, 1.4, 31.6], [0.35, 1.4, 31.2], [-0.4, 1.3, 30], [-0.4, 1.32, 30]), fov: 46, minD: 0.9,
  actors: [A(LEO, -0.4, 0, 30, { expr: 'worried', ...CH }, gt, 0.3), A('nbenB', 0.6, 0, 29.6, { expr: 'sad' }, gt, -2.4)] }));
// ===== L15 "Then the dragon." huge sleeping head, castles burning behind; the two tiny in front
sh(LST[14], (u, D, gt) => (at('D'), { preset: 'nkD', nk: { eye: 0 }, ...mv(u, D, [1.5, 1.2, 12], [1.2, 1.4, 9.5], [0, 3, -6], [0, 3.2, -6]), fov: 54,
  actors: [A(LEO, -0.6, 0, 1.5, { expr: 'terror', ...CH }, gt, Math.PI), A(BEN, 0.7, 0, 1.8, { expr: 'terror' }, gt, Math.PI)] }));
// "It burned a hundred castles." tiptoe right under the teeth, low
sh(W(186), (u, D, gt) => (at('D'), { preset: 'nkD', nk: { eye: 0 }, ...mv(u, D, [4.5, 0.7, 1.2], [4.0, 0.8, 0.4], [0, 1.4, -3.6], [0, 1.4, -3.6]), fov: 54,
  actors: [A(LEO, 1.4 - u * 0.8, 0, -1.6, { expr: 'terror', speed: 0.8, ...CH }, gt, -1.6)] }));
// "Its eye opened," macro of the huge yellow eye opening
sh(W(191), (u, D, gt) => (at('D'), { preset: 'nkD', nk: { eye: cln((u - 0.2) / 0.6) }, ...mv(u, D, [6.0, 5.0, -3.6], [5.5, 4.8, -4.3], [2.4, 4.3, -6.6], [2.4, 4.3, -6.6]), fov: 44 }));
// "and it crawled away, whimpering like a puppy." Leo in front, dragon backs off
sh(W(194), (u, D, gt) => (at('D'), { preset: 'nkD', nk: { eye: 1, back: ease(u / D), jaw: 0.4 }, ...mv(u, D, [0.4, 1.3, 5.2], [0.3, 1.6, 6.0], [0, 2.5, -4], [0, 3, -8]), fov: 56,
  actors: [A(LEO, 0, 0, 2.2, { expr: 'shock', ...CH }, gt, Math.PI)] }));
// ===== L16 "That night, Ben whispered," camp fire, watchtower behind
sh(LST[15], (u, D, gt) => (at('K'), { preset: 'nkK', ...mv(u, D, [0.2, 2.4, 8.0], [0.2, 2.2, 7.2], [0.1, 1.4, -2], [0.1, 1.6, -2]), fov: 52,
  actors: [A(LEO, 1.6, 0.44, 0.4, { expr: 'worried', legs: 'sit', ...CH }, gt, -1.2), A(BEN, -1.4, 0.44, 1.2, { expr: 'calm', legs: 'sit', L: 'down', R: 'down' }, gt, 1.8)] }));
// ===== L17 BEN "Give me the box. Please." across the fire, low, flames in front
sh(LST[16], (u, D, gt) => (at('K'), { preset: 'nkK', ...mv(u, D, [0.0, 1.2, 2.6], [-0.15, 1.2, 2.4], [-1.4, 1.15, 1.2], [-1.4, 1.17, 1.2]), fov: 44, minD: 1.2,
  actors: [A(BEN, -1.4, 0.44, 1.2, { expr: 'angry', mouth: lip(gt), legs: 'sit', R: 'reach', L: 'down' }, gt)] }));
// ===== L18 "In the watchtower, he grabbed me." interior, Ben lunges
sh(LST[17], (u, D, gt) => (at('T'), { preset: 'nkT', ...mv(u, D, [2.6, 1.6, 2.6], [2.2, 1.5, 2.2], [0, 1.0, 0], [0, 1.0, 0]), fov: 56,
  actors: [A(LEO, 0.5, 0, 0.4, { expr: 'terror', ...CH, lean: -0.15 }, gt, 0.3), A(BEN, -0.4 + ease(u / D) * 0.4, 0, -0.3, { expr: 'angry', L: 'reach', R: 'reach', lean: 0.35 }, gt, 0.95)] }));
// "The whole tower shook." wide, shake, both stumble
sh(W(217), (u, D, gt) => (at('T'), { preset: 'nkT', shake: 0.7, ...mv(u, D, [-2.6, 2.8, 2.8], [-2.4, 2.6, 2.4], [0.2, 0.9, 0], [0.2, 0.9, 0]), fov: 60,
  actors: [A(LEO, 0.6, 0, 0.4, { expr: 'scream', ...CH, roll: Math.sin(gt * 10) * 0.08 }, gt, -0.6), A(BEN, 0, 0, -0.2, { expr: 'angry', L: 'reach', R: 'reach', roll: -Math.sin(gt * 10) * 0.08 }, gt, 0.9)] }));
// ===== L19 "I ran." purple black lands, Leo runs at the camera
sh(LST[18], (u, D, gt) => (at('H'), { preset: 'nkH', ...mv(u, D, [0.6, 1.2, 22 - u * 3], [0.6, 1.2, 20 - u * 3], [0, 1, 30 - u * 6], [0, 1, 30 - u * 6]), fov: 52,
  actors: [A(LEO, 0, 0, 26 - u * 6, { expr: 'terror', speed: 6, ...CH }, gt, Math.PI)] }));
// "Clink. Right behind me." close, he glances back
sh(W(223), (u, D, gt) => (at('H'), { preset: 'nkH', ...mv(u, D, [1.2, 1.55, 15.0 - u * 2], [1.1, 1.55, 14.6 - u * 2], [0, 1.3, 17.4 - u * 2], [0, 1.32, 17.4 - u * 2]), fov: 46, minD: 1,
  actors: [A(LEO, 0, 0, 17.4 - u * 2, { expr: 'terror', speed: 6, ...CH, headTurn: 0.8 }, gt, Math.PI)] }));
// "Then the ground just stopped." he skids at the rim of the giant pit — high behind
sh(W(227), (u, D, gt) => (at('H'), { preset: 'nkH', ...mv(u, D, [1.5, 4.5, 15.5], [1.2, 7.5, 16.5], [0, -2, 6], [0, -6, 3]), fov: 54,
  actors: [A(LEO, 0, 0.25, 10.2 + Math.max(0, 0.6 - u * 1.5), { expr: 'scream', ...CH, lean: -0.3 }, gt, 0)] }));
// ===== L20 "Ben limped out of the fog." Ben limping, fog
sh(LST[19], (u, D, gt) => (at('H'), { preset: 'nkHf', ...mv(u, D, [0.4, 1.4, 12.2], [0.4, 1.4, 12.8], [0, 1.2, 18], [0, 1.2, 18]), fov: 50,
  actors: [A('nbenB', 0.3, 0, 17.5 - u * 1, { expr: 'sad', speed: 0.7, roll: Math.sin(gt * 4) * 0.08 }, gt, Math.PI), A(LEO, -0.7, 0.25, 10.8, { expr: 'worried', ...CH }, gt, 0.2)] }));
// "I opened the box. It was empty." macro into the open, empty chest
sh(W(238), (u, D, gt) => (at('H'), { preset: 'nkHf', ...mv(u, D, [-0.7, 2.35, 11.95], [-0.7, 2.25, 11.75], [-0.7, 1.15, 11.0], [-0.7, 1.15, 11.0]), fov: 46, minD: 0.5,
  actors: [A(LEO, -0.7, 0.25, 10.8, { expr: 'shock', chest: u > 0.25 ? 2 : 1, L: 'tray', R: 'tray' }, gt, 0)] }));
// ===== L21 BEN "You've been wearing it the whole time." Ben crying close
sh(LST[20], (u, D, gt) => (at('H'), { preset: 'nkHf', ...mv(u, D, [-0.2, 1.5, 13.2], [-0.1, 1.5, 12.8], [0.3, 1.4, 15.2], [0.3, 1.42, 15.2]), fov: 46, minD: 1,
  actors: [A('nbenB', 0.3, 0, 15.2, { expr: 'cry', mouth: lip(gt), R: 'point', L: 'down' }, gt, Math.PI + 0.3)] }));
// ===== L22 "I looked down." the collar on Leo's neck — push in
sh(LST[21], (u, D, gt) => (at('H'), { preset: 'nkH', ...mv(u, D, [-0.7, 1.42, 12.6], [-0.7, 1.4, 12.0], [-0.7, 1.35, 10.8], [-0.7, 1.33, 10.8]), fov: 44, minD: 0.8,
  actors: [A(LEO, -0.7, 0.25, 10.8, { expr: 'shock', collar: 1, nod: 0.35, chest: 2, L: 'tray', R: 'tray' }, gt, 0)] }));
// "It was never following us. It was me." Leo terror, slow push
sh(W(255), (u, D, gt) => (at('H'), { preset: 'nkH', ...mv(u, D, [-0.7, 1.55, 13.0], [-0.7, 1.55, 12.3], [-0.7, 1.45, 10.8], [-0.7, 1.48, 10.8]), fov: 46, minD: 0.9,
  actors: [A(LEO, -0.7, 0.25, 10.8, { expr: 'terror', collar: 1, L: 'cheek', R: 'cheek' }, gt, 0)] }));
// ===== L23 "Then, deep in the hole, something rattled." looking down the shaft
const RING = [0, 1.58, 9.8];
sh(LST[22], (u, D, gt) => (at('H'), { preset: 'nkH', shake: 0.15, nk: { chain: [0, -30 + u * 3, 0, 40] }, ...mv(u, D, [0.8, 6, 6], [0.6, 4, 4], [0, -40, 0], [0, -40, 0]), fov: 50 }));
// "A long black chain came up," chain rises out of the pit toward Leo
sh(W(270), (u, D, gt) => { at('H'); const k = ease(Math.min(1, u / D * 1.4)); const top = [RING[0] * k, -10 + (RING[1] + 10) * k, RING[2] * k]; return { preset: 'nkH', nk: { chain: [...top, 70] }, ...mv(u, D, [3.2, 2.6, 4.0], [2.6, 2.2, 5.0], [0, 0.2, 8], [0, 1.0, 9.5]), fov: 54,
  actors: [A(LEO, 0, 0.25, 10.2, { expr: 'terror', collar: 1, L: 'up', R: 'up' }, gt, Math.PI)] }; });
// "and clicked onto my collar." macro on the ring
sh(W(277), (u, D, gt) => (at('H'), { preset: 'nkH', nk: { chain: [...RING, 70] }, ...mv(u, D, [0.9, 1.75, 8.6], [0.7, 1.7, 8.9], [0, 1.5, 9.9], [0, 1.5, 9.9]), fov: 44, minD: 0.6,
  actors: [A(LEO, 0, 0.25, 10.2, { expr: 'scream', collar: 1, L: 'up', R: 'up' }, gt, Math.PI)] }));
// ===== L24 "It pulled." yank toward the pit
sh(LST[23], (u, D, gt) => { at('H'); const k = ease(u / D); const z = 10.2 - k * 1.4; return { preset: 'nkH', shake: 0.5, nk: { chain: [0, 1.58 - k * 0.3, z - 0.4, 70] }, ...mv(u, D, [2.4, 2.0, 5.2], [2.0, 1.7, 5.8], [0, 1.1, 9.8], [0, 0.9, 9.0]), fov: 54,
  actors: [A(LEO, 0, 0.25, z, { expr: 'scream', collar: 1, L: 'up', R: 'up', pitch: 0.4 * k }, gt, Math.PI)] }; });
