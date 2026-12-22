// THE PUPPY THAT GREW — shot plan (camera always moving, a new angle every 1-2 s)
const AN = (k, x, y, z, ry, s, o = {}) => ({ k, p: X([x, y, z]), ry, s, ...o });
const KID = 'pKid', KIDR = 'pKidR', KIDP = 'pKidP', MOM = 'pMom', HUNT = 'pHunt', HALE = 'pHale', MAN = 'pMan', WOM = 'pWom';
const BIG = 11, DOORW = [-1.4, 0, 5.6];
const MOMW = (ex = {}) => AN('mom', 2, 0, 42, Math.PI, 17, { pose: 'growl', jaw: 0.4, ...ex });
// ===== L0 HOOK "Every night, my puppy grew." — a giant grey wolf beside our house at night
sh(0, (u, D, gt) => (at('Y'), { preset: 'ppYn', shake: u < 0.3 ? 0.1 : 0, pp: { eyes: 1 }, ...mv(u, D, [7.5, 1.0, 10.5], [6.2, 1.5, 9.6], [-1.4, 8.5, 11], [-1.4, 10, 12]), fov: 64,
  an: [AN('wolf', DOORW[0], 0, DOORW[2] - 1.5, 0.35, BIG, { pose: 'stand', hp: 0.35, ly: -1, wag: 0.1 })], actors: [A(KIDP, 2.4, 0, 8.6, { expr: 'shock', L: 'down', R: 'down' }, gt, 0.8)] }));
// "And every night, another pet went missing." — the empty kennel, broken chain
sh(W(5), (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [9.6, 0.6, 3.4], [9.2, 0.45, 2.6], [8.6, 0.4, 1.2], [8.6, 0.35, 1.3]), fov: 46 }));
// "another pet went missing" — posters on the lamp post
sh(W(9), (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [3.5, 1.9, 7.4], [3.1, 1.9, 6.8], [3.0, 1.9, 6.04], [3.0, 1.9, 6.04]), fov: 40 }));
// ===== L1 "I found him in the rain," — the old bridge, kid in a raincoat runs down the bank
sh(LST[1], (u, D, gt) => (at('R'), { preset: 'ppR', rain: 1, ...mv(u, D, [-7, 1.2, 6.5], [-4.5, 0.9, 5.0], [-2.5, 0.2, 1.5], [-1.4, 0, 0.5]), fov: 54,
  actors: [A(KIDR, -4.2 + ease(u / D) * 2.0, -0.3, 2.6 - ease(u / D) * 1.2, { expr: 'worried', speed: 1.6 }, gt, -2.3)] }));
// "shaking under the old bridge." — puppy shivering on the dry ledge
sh(W(18), (u, D, gt) => (at('R'), { preset: 'ppR', rain: 1, ...mv(u, D, [-0.6, -0.05, 1.8], [-0.9, -0.1, 1.35], [-1.5, -0.2, 0.1], [-1.5, -0.22, 0.1]), fov: 46, minD: 0.3,
  an: [AN('pup', -1.5, -0.35, 0.1, 0.5, 0.42, { pose: 'sit', rz: Math.sin(gt * 40) * 0.03, hp: 0.3, ears: 1, earB: 0.8, tailUp: -0.6, wag: 0, lx: 1, ly: -0.5 })] }));
// "Tiny. Grey." — the kid kneels and reaches out
sh(W(23), (u, D, gt) => (at('R'), { preset: 'ppR', rain: 1, ...mv(u, D, [1.6, 1.0, 2.4], [1.3, 0.95, 2.1], [-1.0, 0.15, -0.3], [-1.0, 0.15, -0.3]), fov: 56,
  an: [AN('pup', -1.5, -0.35, 0.1, -1.2, 0.42, { pose: 'sit', rz: Math.sin(gt * 40) * 0.02, hp: -0.1, earB: 0.5, wag: 0.4 })], actors: [A(KIDR, -0.5, -0.35, -0.5, { expr: 'smile', legs: 'kneel', L: 'reach', R: 'down' }, gt, -1.03)] }));
// "Bright blue eyes." — macro on the puppy's face
sh(W(25), (u, D, gt) => (at('R'), { preset: 'ppR', rain: 1, ...mv(u, D, [-0.85, 0.12, 1.0], [-1.0, 0.12, 0.8], [-1.38, 0.08, 0.32], [-1.38, 0.08, 0.32]), fov: 36, minD: 0.15,
  an: [AN('pup', -1.5, -0.35, 0.1, 0.6, 0.42, { pose: 'sit', hp: -0.2, wag: 0.8, pup: 1.35, seed: 1.5 })] }));
// ===== L2 MOM "Fine. But he sleeps outside." — the porch in the rain
sh(LST[2], (u, D, gt) => (at('Y'), { preset: 'ppYn', rain: 1, ...mv(u, D, [-2.5, 1.5, 4.2], [-2.2, 1.45, 3.6], [-1.4, 1.3, 0.2], [-1.4, 1.35, 0.2]), fov: 50,
  an: [AN('pup', -1.7, 0.0, 1.0, Math.PI - 0.3, 0.42, { pose: 'sit', hp: -0.3, wag: 0.9 })], actors: [A(MOM, -1.4, 0.18, -0.05, { expr: 'stern', talk: lip(gt), L: 'hip', R: 'hip' }, gt, 0.15), A(KIDR, -1.2, 0, 1.55, { expr: 'worried', L: 'down', R: 'down' }, gt, Math.PI)] }));
sh(W(29), (u, D, gt) => (at('Y'), { preset: 'ppYn', rain: 1, ...mv(u, D, [-0.8, 1.6, 1.7], [-0.95, 1.6, 1.4], [-1.4, 1.65, -0.05], [-1.4, 1.65, -0.05]), fov: 44, minD: 0.4,
  actors: [A(MOM, -1.4, 0.18, -0.05, { expr: 'stern', talk: lip(gt), L: 'hip', R: 'point' }, gt, 0.3)] }));
// ===== L3 "He slept on my bed." — a tiny puppy curled at the foot of the bed
sh(LST[3], (u, D, gt) => (at('B'), { preset: 'ppBn', ...mv(u, D, [-0.2, 1.6, 0.9], [-0.5, 1.4, 0.6], [-1.6, 0.6, -1.0], [-1.6, 0.6, -0.8]), fov: 50,
  an: [AN('pup', -1.55, 0.68, -0.45, 2.2, 0.38, { pose: 'sleep' })] }));
// "By morning, the bed was too small for him." — crane down: a huge pup takes the whole bed
sh(W(38), (u, D, gt) => (at('B'), { preset: 'ppB', ...mv(u, D, [0.2, 2.7, 0.9], [0.0, 2.0, 0.9], [-1.6, 0.6, -1.2], [-1.6, 0.7, -1.1]), fov: 56,
  an: [AN('pupB', -1.6, 0.66, -1.0, Math.PI + 0.2, 1.45, { pose: 'sleep' })], actors: [A(KIDP, -0.55, 0.0, -0.45, { expr: 'shock', legs: 'sit', L: 'up', R: 'down', lean: -0.2 }, gt, 0.3)] }));
sh(W(43), (u, D, gt) => (at('B'), { preset: 'ppB', ...mv(u, D, [0.3, 0.6, 0.6], [0.5, 0.75, 0.95], [-0.7, 0.4, -0.6], [-0.8, 0.6, -0.8]), fov: 50, minD: 0.4,
  an: [AN('pupB', -1.6, 0.66, -1.0, Math.PI + 0.2, 1.45, { pose: 'lie', hp: 0.2, wag: 0.8, lx: 1 })], actors: [A(KIDP, -0.55, 0.0, -0.45, { expr: 'shock', legs: 'sit', L: 'up', R: 'down', lean: -0.2 }, gt, 0.3)] }));
// ===== L4 "Day two, he was bigger than the dog next door." — side by side at the fence
sh(LST[4], (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [6.2, 1.1, 4.6], [7.6, 1.2, 4.4], [6.4, 0.6, 1.6], [7.4, 0.7, 1.6]), fov: 52,
  an: [AN('pupB', 6.1, 0, 1.6, Math.PI / 2, 1.25, { pose: 'stand', wag: 0.9, hy: 0.4 }), AN('dog', 7.6, 0, 1.6, -Math.PI / 2, 0.7, { pose: 'stand', hy: -0.3, pup: 1.3 })], actors: [A(KID, 4.6, 0, 2.6, { expr: 'worried', L: 'cheek', R: 'down' }, gt, 1.0)] }));
// "And the dog next door…" — the empty kennel by day
sh(W(57), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [10.4, 0.7, 4.0], [9.9, 0.6, 3.1], [8.6, 0.45, 0.9], [8.6, 0.4, 0.9]), fov: 46 }));
// "was gone." — the neighbour holds an empty leash
sh(W(62), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [9.6, 1.5, 4.4], [9.9, 1.55, 3.9], [9.0, 1.4, 1.6], [9.0, 1.45, 1.6]), fov: 44,
  actors: [A(MAN, 9.2, 0, 1.9, { expr: 'cry', L: 'reach', R: 'cheek', tears: 1 }, gt, 0.5)] }));
// ===== L5 "Day three, Mrs. Hale's cats." — the bigger pup walks past; cats arch on the porch
sh(LST[5], (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [-8.4, 1.0, 4.2], [-9.0, 1.0, 4.0], [-10.0, 0.5, -0.4], [-10.0, 0.5, -0.4]), fov: 52,
  an: [AN('wolf', -6.5 - ease(u / D) * 1.0, 0, 1.8, -1.6, 1.9, { pose: 'walk', ph: gt, hy: -0.4, wag: 0.5 }), AN('cat', -10.4, 0.18, -0.4, 0.6, 0.8, { pose: 'growl', jaw: 0.6 }), AN('cat3', -9.6, 0.18, -0.6, 0.2, 0.8, { pose: 'sit', pup: 1.4 })] }));
// "Gone." — empty bowls, Mrs Hale cries at her door
sh(W(69), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [-9.0, 1.4, 3.0], [-9.3, 1.45, 2.6], [-10.7, 1.3, -0.05], [-10.75, 1.35, -0.05]), fov: 46,
  actors: [A(HALE, -10.8, 0.18, -0.05, { expr: 'cry', tears: 1, L: 'cheek', R: 'cheek' }, gt, 0.5)] }));
// "Only a little bell in the grass." — macro, the bell
sh(W(70), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [-9.1, 0.22, 3.2], [-9.3, 0.15, 2.85], [-9.6, 0.06, 2.4], [-9.6, 0.05, 2.4]), fov: 36, minD: 0.15 }));
// ===== L6 "Everyone blamed the fox." — angry neighbours on the street
sh(LST[6], (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [3.0, 1.5, 13.5], [1.4, 1.55, 12.8], [0.5, 1.4, 8.5], [0.0, 1.45, 8.5]), fov: 52,
  actors: [A(MAN, -0.8, 0, 8.6, { expr: 'angry', L: 'fist', R: 'point', talk: 'o' }, gt, 0.3), A(WOM, 0.6, 0, 8.3, { expr: 'angry', L: 'hip', R: 'point' }, gt, -0.2), A(HALE, 1.7, 0, 8.9, { expr: 'cry', L: 'cheek', R: 'down' }, gt, -0.5), A('cman', -1.9, 0, 9.1, { expr: 'angry', L: 'fist', R: 'fist' }, gt, 0.6)] }));
// "I knew better." — over the kid's shoulder: the wolf sits in our yard, wagging
sh(W(81), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [1.2, 1.9, 8.6], [1.0, 1.9, 8.2], [-1.3, 1.2, 2.5], [-1.3, 1.2, 2.6]), fov: 46,
  an: [AN('wolf', -1.4, 0, 2.4, 0.3, 2.0, { pose: 'sit', wag: 1, hy: 0.2 })], actors: [A(KID, 0.0, 0, 6.6, { expr: 'worried', L: 'down', R: 'down' }, gt, Math.PI - 0.2)] }));
// "I just didn't want to know." — push in on the kid's worried face
sh(W(84), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [-0.4, 1.4, 4.8], [-0.2, 1.38, 5.6], [0.0, 1.35, 6.6], [0.0, 1.35, 6.6]), fov: 42, minD: 0.4,
  actors: [A(KID, 0.0, 0, 6.6, { expr: 'sad', L: 'cheek', R: 'down' }, gt, Math.PI - 0.2)] }));
// ===== L7 "Then the old hunter grabbed my arm." — whip in
sh(LST[7], (u, D, gt) => (at('Y'), { preset: 'ppY', shake: u < 0.25 ? 0.12 : 0, ...mv(u, D, [4.0, 1.5, 9.2], [2.0, 1.45, 9.6], [1.0, 1.3, 7.6], [0.6, 1.3, 7.4]), fov: 50,
  actors: [A(KID, 0.0, 0, 7.4, { expr: 'shock', L: 'down', R: 'down' }, gt, 1.4), A(HUNT, 1.15, 0, 7.5, { expr: 'stern', L: 'reach', R: 'down' }, gt, -1.6)] }));
// ===== L8 HUNTER "Blue eyes? Boy, that's no puppy." — close on the hunter
sh(LST[8], (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [-0.2, 1.6, 8.9], [-0.1, 1.6, 8.6], [1.15, 1.55, 7.5], [1.15, 1.55, 7.5]), fov: 44, minD: 0.4,
  actors: [A(HUNT, 1.15, 0, 7.5, { expr: 'stern', talk: lip(gt), L: 'reach', R: 'point' }, gt, -2.0)] }));
// "Get him out of town. Tonight." — low angle, the wolf in the yard behind them
sh(W(103), (u, D, gt) => (at('Y'), { preset: 'ppY', ...mv(u, D, [1.8, 0.6, 10.2], [1.4, 0.7, 9.6], [0.4, 1.6, 7.3], [0.3, 1.7, 7.2]), fov: 58,
  an: [AN('wolf', -1.4, 0, 2.4, 0.4, 2.1, { pose: 'sit', hy: 0.4, wag: 0.6 })], actors: [A(HUNT, 1.15, 0, 7.5, { expr: 'angry', talk: lip(gt), L: 'reach', R: 'point' }, gt, -1.9), A(KID, 0.0, 0, 7.4, { expr: 'terror', L: 'down', R: 'cheek' }, gt, 1.3)] }));
// ===== L9 "But when I got home, he put his huge head on my lap." — dusk, porch steps
sh(LST[9], (u, D, gt) => (at('Y'), { preset: 'ppYs', ...mv(u, D, [3.8, 1.4, 2.0], [3.1, 1.2, 1.7], [-1.3, 0.6, 1.4], [-1.3, 0.65, 1.3]), fov: 62,
  an: [AN('wolf', -1.1, 0, 3.2, Math.PI + 0.25, 2.6, { pose: 'lie', hp: 0.25, closed: gt > LST[9] + 1.6, wag: 0.5 })], actors: [A(KID, -1.4, 0.36, 0.85, { expr: 'sad', legs: 'sit', L: 'down', R: 'reach' }, gt, 0.1)] }));
// "Like a puppy." — close: eyes closed, tail wagging
sh(W(122), (u, D, gt) => (at('Y'), { preset: 'ppYs', ...mv(u, D, [2.4, 1.5, 4.4], [2.0, 1.4, 4.0], [-1.3, 0.7, 1.6], [-1.3, 0.7, 1.6]), fov: 50, minD: 0.4,
  an: [AN('wolf', -1.1, 0, 3.2, Math.PI + 0.25, 2.6, { pose: 'lie', hp: 0.25, closed: true, wag: 1 })], actors: [A(KID, -1.4, 0.36, 0.85, { expr: 'smile', legs: 'sit', L: 'down', R: 'reach' }, gt, 0.1)] }));
// ===== L10 "That night, the forest howled." — moon, a wolf howls on the rock
sh(LST[10], (u, D, gt) => (at('F'), { preset: 'ppF', ...mv(u, D, [2.5, 1.0, -0.5], [1.5, 1.8, -1.5], [0, 3.2, -6], [0, 4.2, -7]), fov: 54,
  an: [AN('pack', 0, 2.0, -6, 0.2, 1.4, { pose: 'howl' })] }));
// "Not one wolf." — eyes open in the trees
sh(W(130), (u, D, gt) => (at('F'), { preset: 'ppF', ...mv(u, D, [6, 1.2, 0], [3, 1.3, -1], [-3, 1.0, -16], [-6, 1.0, -18]), fov: 50,
  an: [AN('pack', -3, 0, -12, 0.4, 1.3, { pose: 'growl' }), AN('pack', 3, 0, -14, -0.4, 1.3, { pose: 'stand', hy: 0.3 })] }));
// "Hundreds." — pull back: hundreds of eyes
sh(W(133), (u, D, gt) => (at('F'), { preset: 'ppF', ...mv(u, D, [0, 2.0, 2], [0, 4.5, 8], [0, 1.6, -14], [0, 1.6, -16]), fov: 60,
  an: [AN('pack', 0, 2.0, -6, 0, 1.4, { pose: 'howl' }), AN('pack', -5, 1.4, -9, 0.3, 1.2, { pose: 'howl', ph: 1 }), AN('pack', 5, 1.6, -10, -0.3, 1.2, { pose: 'howl' }), AN('pack', -2, 2.3, -14, 0.1, 1.2, { pose: 'howl' }), AN('pack', 8, 0, -16, -0.5, 1.2, { pose: 'stand' }), AN('pack', -8, 0, -15, 0.6, 1.2, { pose: 'stand' })] }));
// ===== L11 "He stood up." — the giant pup rises in the yard
sh(LST[11], (u, D, gt) => (at('Y'), { preset: 'ppYn', pp: { eyes: 1 }, shake: u > 0.2 && u < 0.6 ? 0.14 : 0, ...mv(u, D, [40, 1.5, 9], [36, 2.0, 9], [-1.4, 5, 6], [-1.4, 6.5, 6]), fov: 38,
  an: [AN('wolf', DOORW[0], 0, DOORW[2], 0, BIG, { pose: u < 0.25 ? 'lie' : 'stand', hp: -0.2 })] }));
// "He was taller than our house." — extreme wide from the end of the street
sh(W(137), (u, D, gt) => (at('Y'), { preset: 'ppYn', pp: { eyes: 1 }, ...mv(u, D, [-30, 2, 10], [-26, 2.5, 10], [-1.4, 6.5, 5], [-1.4, 7, 5]), fov: 42,
  an: [AN('wolf', DOORW[0], 0, DOORW[2], 0.15, BIG, { pose: 'stand', hp: -0.15, hy: 0.3 })] }));
// ===== L12 "I thought he would run to them." — behind the kid at the open door, eyes across the street
sh(LST[12], (u, D, gt) => (at('Y'), { preset: 'ppYn', pp: { eyes: 1 }, ...mv(u, D, [-2.2, 1.0, 0.4], [-2.0, 1.1, 0.6], [-1.0, 4, 12], [-1.2, 5, 14]), fov: 64,
  an: [AN('wolf', DOORW[0], 0, DOORW[2], 0.0, BIG, { pose: 'stand', hy: 0.3 })], actors: [A(KIDP, -1.4, 0.18, -0.05, { expr: 'worried', L: 'down', R: 'down' }, gt, 0)] }));
// "Instead, he stood at our door…" — side view: the wolf plants himself in front of the house
sh(W(150), (u, D, gt) => (at('Y'), { preset: 'ppYn', pp: { eyes: 1 }, ...mv(u, D, [24, 2.5, 10], [21, 3.0, 9], [-1.4, 5.0, 4], [-1.4, 5.5, 4]), fov: 56,
  an: [AN('wolf', DOORW[0], 0, DOORW[2], 0.0, BIG, { pose: 'growl', jaw: 0.2, brow: 0.5 })], actors: [A(KIDP, -1.4, 0.18, -0.05, { expr: 'shock', L: 'down', R: 'down' }, gt, 0.4)] }));
// "and growled at the dark." — push in on the snarling head, eyes in the trees beyond
sh(W(157), (u, D, gt) => (at('Y'), { preset: 'ppYn', pp: { eyes: 1 }, shake: 0.06, ...mv(u, D, [8, 8.5, 22], [5, 9.2, 20], [-1.4, 9.8, 13.5], [-1.4, 9.8, 13.5]), fov: 48, minD: 0.5,
  an: [AN('wolf', DOORW[0], 0, DOORW[2], 0.1, BIG, { pose: 'growl', jaw: 0.75, brow: 1 })] }));
// ===== L13 "Then I saw the cave behind our yard." — flashlight up the path
sh(LST[13], (u, D, gt) => (at('Y'), { preset: 'ppYn', ...mv(u, D, [2.0, 1.2, -3.0], [2.8, 1.3, -4.4], [6.5, 1.5, -10.5], [7.0, 1.6, -11.0]), fov: 54,
  actors: [A(KIDP, 3.6 + ease(u / D) * 1.4, 0, -6.2 - ease(u / D) * 2.0, { expr: 'worried', speed: 0.9, L: 'reach' }, gt, 2.6)] }));
// "Every missing pet." — inside: the fur nest full of sleeping pets
sh(W(169), (u, D, gt) => (at('V'), { preset: 'ppV', ...mv(u, D, [0.4, 3.0, 3.6], [0.2, 2.6, 3.0], [0, 0.2, -0.6], [0, 0.2, -0.6]), fov: 56,
  an: [AN('dog', -0.7, 0.2, -0.4, 0.8, 0.75, { pose: 'sleep' }), AN('dog2', 0.8, 0.2, -0.9, -0.8, 0.7, { pose: 'sleep' }), AN('cat', 0.4, 0.2, 0.3, -2.2, 0.75, { pose: 'sleep' }), AN('cat2', -0.3, 0.2, -1.2, 0.3, 0.75, { pose: 'sleep' }), AN('cat3', 1.1, 0.2, 0.2, -1.4, 0.75, { pose: 'sleep' })],
  actors: [A(KIDP, 1.9, 0, 1.6, { expr: 'shock', L: 'reach', R: 'cheek' }, gt, -2.3)] }));
// "Alive. Safe." — Max wakes up and wags; the kid kneels
sh(W(172), (u, D, gt) => (at('V'), { preset: 'ppV', ...mv(u, D, [-0.2, 1.3, 1.8], [-0.3, 1.2, 1.5], [-0.6, 0.3, -0.4], [-0.6, 0.3, -0.4]), fov: 52,
  an: [AN('dog', -0.7, 0.2, -0.4, 0.8, 0.75, { pose: 'lie', wag: 1.2, hy: 0.3, jaw: 0.3 }), AN('cat2', -0.3, 0.2, -1.2, 0.3, 0.75, { pose: 'sleep' })], actors: [A(KIDP, 0.3, 0, 0.3, { expr: 'joy', legs: 'kneel', L: 'reach', R: 'reach' }, gt, -2.3)] }));
// "Asleep in his fur." — macro on the cats curled in grey fur
sh(W(174), (u, D, gt) => (at('V'), { preset: 'ppV', ...mv(u, D, [0.9, 1.4, 0.9], [0.8, 1.2, 0.7], [0.7, 0.25, 0.0], [0.7, 0.25, 0.0]), fov: 44, minD: 0.3,
  an: [AN('cat', 0.4, 0.2, 0.3, -2.2, 0.75, { pose: 'sleep' }), AN('cat3', 1.1, 0.2, 0.2, -1.4, 0.75, { pose: 'sleep' }), AN('dog2', 0.8, 0.2, -0.9, -0.8, 0.7, { pose: 'sleep' })] }));
// ===== L14 "He wasn't eating them." — flashback: a cat rides on his back to the cave
sh(LST[14], (u, D, gt) => (at('Y'), { preset: 'ppY', sat: 0.6, ...mv(u, D, [8.5, 1.0, -2.0], [8.0, 1.1, -3.5], [5.5, 0.9, -6.5], [6.0, 1.0, -8.0]), fov: 50,
  an: [AN('wolf', 4.8 + ease(u / D) * 1.0, 0, -5.8 - ease(u / D) * 1.8, 2.7, 1.9, { pose: 'walk', ph: gt, wag: 0.8 }), AN('cat', 4.8 + ease(u / D) * 1.0, 1.55, -5.8 - ease(u / D) * 1.8, 2.7, 0.7, { pose: 'lie', closed: true })] }));
// "He was hiding them." — he nudges Max gently into the cave
sh(W(182), (u, D, gt) => (at('Y'), { preset: 'ppY', sat: 0.6, ...mv(u, D, [9.0, 1.4, -6.0], [8.6, 1.3, -6.8], [7.0, 0.9, -10.0], [7.0, 1.0, -10.4]), fov: 50,
  an: [AN('wolf', 6.8, 0, -8.6, Math.PI + 0.2, 1.9, { pose: 'stand', hp: 0.5, wag: 0.6 }), AN('dog', 7.0, 0, -9.9 - ease(u / D) * 0.6, Math.PI, 0.7, { pose: 'walk', ph: gt })] }));
// ===== L15 "Because his mother wasn't coming for him." — she steps out of the trees
sh(LST[15], (u, D, gt) => (at('F'), { preset: 'ppF', shake: 0.05, ...mv(u, D, [3, 1.5, 2], [4, 2, 0], [9, 4, -12], [9, 4.5, -12]), fov: 60,
  an: [AN('mom', 9, 0, -14 + ease(u / D) * 2, -0.5, 5.5, { pose: 'walk', ph: gt * 0.5, hp: 0.3, brow: 1 }), AN('pack', 5.5, 0, -7, -0.4, 1.2, { pose: 'growl' }), AN('pack', 11, 0, -8, -0.6, 1.2, { pose: 'growl' })] }));
// "She was coming for our town." — over the rooftops: a mountain of a wolf beyond the houses
sh(W(193), (u, D, gt) => (at('Y'), { preset: 'ppYn', pp: { eyes: 1 }, shake: 0.05, ...mv(u, D, [9, 1.5, 3.5], [9, 2.3, 3.0], [2, 11, 40], [2, 12, 40]), fov: 60, an: [MOMW()] }));
// ===== L16 "And he had been growing every night…" — behind our giant, facing her across the street
sh(LST[16], (u, D, gt) => (at('Y'), { preset: 'ppYn', pp: { eyes: 1 }, ...mv(u, D, [1.5, 1.3, 0.4], [1.2, 2.0, 0.2], [0, 9, 30], [0, 10, 34]), fov: 66,
  an: [AN('wolf', DOORW[0], 0, DOORW[2], 0.05, BIG, { pose: 'growl', jaw: 0.4 }), MOMW({ jaw: 0.5 })], actors: [A(KIDP, -1.4, 0.18, -0.05, { expr: 'shock', L: 'down', R: 'down' }, gt, 0)] }));
// "…to stop her." — low hero angle: he roars, she roars back; hold
sh(W(206), (u, D, gt) => (at('Y'), { preset: 'ppYn', pp: { eyes: 1 }, flash: u < 0.08 ? 0.3 : 0, shake: u < 0.4 ? 0.12 : 0.03, ...mv(u, D, [12, 0.6, 9], [11, 0.8, 7.5], [-1.4, 8, 14], [-1.4, 9, 16]), fov: 62,
  an: [AN('wolf', DOORW[0], 0, DOORW[2], 0.05, BIG, { pose: 'growl', jaw: 0.95, brow: 1 }), MOMW({ jaw: 0.9 })] }));
