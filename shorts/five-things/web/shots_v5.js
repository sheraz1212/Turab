// 5 THINGS I WISH I KNEW BEFORE MARRYING A MILLIONAIRE — vertical, 57.3 s. Fiction. Vanessa narrates (first person).
const MST = 70000, MEX = 71000, MHL = 72000, QKX = 111000, VB = 116000;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
const RD = ['#ffe0d8', '#ff4a3a', '#a81a10'], GLD = ['#fff6d0', '#ffd860', '#c89020'], WHT = ['#ffffff', '#e8ecf4', '#8a96aa'];
const zp = (t, f, a = 8, k = 4) => f + a * (1 - eo(t * k));
const V = (who, x, z, o, t, e) => A(who, x, z, { L: 'down', R: 'down', ...o }, t, e);
const VN = (x, z, o, t, e) => V('vVan', x, z, o, t, e), HR = (x, z, o, t, e) => V('vHar', x, z, o, t, e), SN = (x, z, o, t, e) => V('vSon', x, z, o, t, e), DT = (x, z, o, t, e) => V('aOff', x, z, o, t, e);
const NUM = (n, t) => popA('#' + n, t, -0.3, GLD);
// hall (night, police): Vanessa centre, detective right, officer left; cuffs at her wrists
const HV = { x: MHL - 0.2, z: 1.0 };
const CUFF = (o = {}) => ({ x: HV.x, y: 1.02, z: HV.z + 0.12, s: 1.15, ...o });
const VC = (t, o = {}) => VN(HV.x, HV.z, { expr: 'terror', L: 'belly', R: 'belly', sweat: 1, ...o }, t);
// study desk
const PRN = (o = {}) => ({ x: MST - 0.25, y: 0.842, z: -0.8, rx: -Math.PI / 2, rz: 0.1, s: 1, ...o });
const BEACH = (t, o = {}) => V('vHarB', VB - 0.4, 1.2, { expr: 'smug', R: 'up', shades: true, ...o }, t, { props: [{ kind: 'flute', hand: 1, s: 1.6 }] });

// ================= HOOK: handcuffs in the mansion, he's on a beach =================
// 0.0 "I married a millionaire for his money…" police strobes, Vanessa in her lehenga, cuffed; push in
shot(0.0, (t, d) => ({ preset: 'vhall', vpolice: true, vcuffs: CUFF(), flash: t < 0.06 ? 0.4 : 0, shake: t < 0.2 ? 0.01 : 0,
  cam: push(t, d, [MHL - 0.1, 1.5, 4.6], [MHL - 0.15, 1.55, 3.6]), look: [MHL - 0.1, 1.45, 0], fov: 50,
  actors: [VC(t, { expr: lip(t, 'terror') }), DT(HV.x + 0.75, HV.z - 0.2, { expr: 'stern', L: 'reach' }, t), DT(HV.x - 0.8, HV.z - 0.3, { expr: 'stern' }, t)] }));
// 1.9 "…now I'm in handcuffs" macro: chrome cuffs on her wrists, strobes in the steel
shot(1.9, (t, d) => ({ preset: 'vhall', vpolice: true, vcuffs: CUFF({ rx: 0.15 }), cam: push(t, d, [HV.x + 0.05, 1.1, HV.z + 0.85], [HV.x, 1.08, HV.z + 0.6]), look: [HV.x, 1.03, HV.z + 0.12], fov: 40, nofit: true, minD: 0.1,
  actors: [VC(t)] }));
// 2.9 "…and he's on a beach." Harold in Bali, shades, champagne raised
shot(2.9, (t, d) => ({ preset: 'vbeach', cam: push(t, d, [VB - 0.35, 1.35, 3.6], [VB - 0.4, 1.4, 3.1]), look: [VB - 0.4, 1.15, 0], fov: 50, actors: [BEACH(t)] }));
// 3.96 "Here are five things I wish I knew." close on her face, tears, gold '5 THINGS'
shot(3.96, (t, d) => ({ preset: 'vhall', vpolice: true, cam: push(t, d, [HV.x, 1.62, HV.z + 1.4], [HV.x, 1.62, HV.z + 1.1]), look: [HV.x, 1.58, HV.z], fov: 46, minD: 0.6,
  actors: [VC(t, { expr: lip(3.96 + t, 'sad'), tears: 2, L: 'belly', R: 'belly' }), popA('5 THINGS', t - 0.3, -0.3, GLD)] }));
// 5.9 "Number five… is why he really married me." she looks up at his portrait above the grand stairs; WHY ME?
shot(5.9, (t, d) => ({ preset: 'vhall', vpolice: true, cam: push(t, d, [HV.x + 0.25, 0.9, HV.z + 2.6], [HV.x + 0.2, 0.95, HV.z + 2.2]), look: [HV.x + 0.1, 3.0, -7], fov: 58, nofit: true,
  actors: [VN(HV.x, HV.z, { expr: 'sad', L: 'belly', R: 'belly', headTilt: -8 }, t), popA('WHY ME?', t - 1.0, -0.3, WHT)] }));

// ================= CONTEXT: waitress =================
// 8.28 "I was a waitress with $300 in rent due." pink uniform, coffee, lobby by day
shot(8.28, (t, d) => ({ preset: 'mhotel', cam: push(t, d, [MHL + 0.2, 1.5, 4.4], [MHL + 0.1, 1.5, 3.8]), look: [MHL - 0.1, 1.35, 1], fov: 48,
  actors: [V('vVanW', MHL - 0.1, 1.2, { expr: lip(8.28 + t, 'worried'), R: 'belly' }, t, { props: [{ kind: 'coffee', hand: 1, s: 1.2 }] }), popA('$300 RENT DUE', t - 0.8, -0.3, RD)] }));
// 10.5 "He tipped me a diamond ring." Harold opens the ring box, she gasps
shot(10.5, (t, d) => ({ preset: 'mhotel', cam: push(t, d, [MHL + 0.35, 1.5, 3.4], [MHL + 0.3, 1.5, 3.0]), look: [MHL + 0.3, 1.35, 1], fov: 48,
  actors: [V('vVanW', MHL - 0.15, 1.2, { expr: 'joy', L: 'cheek', R: 'cheek', blush: 1 }, t), HR(MHL + 0.75, 1.0, { expr: 'smile', R: 'lift' }, t, { props: [{ kind: 'ring', hand: 1, s: 2.4 }] })] }));

// ================= #1 PRENUP =================
// 12.9 "Number one: read the prenup." gold #1, the prenup on the mahogany desk
shot(12.9, (t, d) => ({ preset: 'mstudy', vprenup: PRN(), cam: push(t, d, [MST - 0.25, 1.4, -0.15], [MST - 0.25, 1.2, -0.45]), look: [MST - 0.25, 0.84, -0.8], fov: 48, nofit: true, minD: 0.1, actors: [NUM(1, t)] }));
// 14.73 HAROLD "Just sign here, darling." Harold behind the desk offers the pen; Vanessa in her bridal lehenga
shot(14.73, (t, d) => ({ preset: 'mstudy', vprenup: PRN(), cam: push(t, d, [MST + 0.15, 1.5, 1.5], [MST + 0.1, 1.5, 1.2]), look: [MST - 0.05, 1.3, -1.2], fov: 50,
  actors: [HR(MST - 0.25, -1.6, { expr: lip(14.73 + t, 'smile'), R: 'reach', talk: true }, t, { props: [{ kind: 'note', hand: 1, s: 0.8 }] }), VN(MST + 0.55, -0.45, { expr: 'smile', R: 'reach' }, t)] }));
// 15.89 "If he died in the first five years, I'd get nothing." macro: §7 … $0
shot(15.89, (t, d) => ({ preset: 'mstudy', vprenup: PRN({ signed: true }), cam: push(t, d, [MST - 0.25, 1.3, -0.5], [MST - 0.25, 1.22, -0.58]), look: [MST - 0.25, 0.84, -0.8], fov: 42, nofit: true, minD: 0.1, actors: [popA('$0', t - 1.4, -0.3, RD)] }));
// 17.6 "So I waited." she sits smug by the fireplace window, wedding ring flashing, DAY 1
shot(17.6, (t, d) => ({ preset: 'mstudy', cam: push(t, d, [MST + 0.6, 1.55, 0.9], [MST + 0.55, 1.55, 0.6]), look: [MST + 0.5, 1.45, -1.2], fov: 46,
  actors: [VN(MST + 0.5, -0.6, { expr: lip(17.6 + t, 'smug'), L: 'hip', R: 'cheek' }, t), popA('DAY 1…', t - 0.5, -0.3, WHT)] }));

// ================= #2 FAKE HEART =================
// 19.27 "Number two: his weak heart was a lie." Harold clutches his chest, nervous; #2
shot(19.27, (t, d) => ({ preset: 'mstudy', cam: push(t, d, [MST - 0.2, 1.55, 0.6], [MST - 0.22, 1.55, 0.2]), look: [MST - 0.25, 1.45, -1.6], fov: 46,
  actors: [HR(MST - 0.25, -1.6, { expr: 'pained', L: 'belly', R: 'temple', sweat: 1 }, t), NUM(2, t)] }));
// 21.0 "Those pills? Vitamins." macro: the bottle turns — HEART… VITAMIN C
shot(21.0, (t, d) => ({ preset: 'mstudy', vpill: { x: MST - 0.1, y: 0.835, z: -0.8, ry: t < 0.9 ? 0 : -Math.min(1, (t - 0.9) * 4) * 0.2, vit: t > 0.95 }, flash: Math.abs(t - 0.95) < 0.05 ? 0.3 : 0,
  cam: push(t, d, [MST - 0.1, 0.95, -0.45], [MST - 0.1, 0.93, -0.55]), look: [MST - 0.1, 0.9, -0.8], fov: 40, nofit: true, minD: 0.1 }));
// 23.0 "I counted the days. He counted my mistakes." she ticks days; behind her Harold writes in a notebook, smug
shot(23.0, (t, d) => ({ preset: 'mstudyn', mnight: true, cam: push(t, d, [MST + 0.2, 1.5, 1.4], [MST + 0.15, 1.5, 1.0]), look: [MST - 0.1, 1.35, -1.2], fov: 50,
  actors: [VN(MST + 0.55, -0.3, { expr: lip(23.0 + t, 'smug'), R: 'up' }, t), HR(MST - 0.55, -1.5, { expr: 'smug', R: 'belly' }, t, { props: [{ kind: 'note', hand: 1, s: 0.9 }] }), popA('DAY 700', t - 0.2, -0.3, WHT)] }));

// ================= #3 THE GARDENER =================
// 25.35 "Number three: the gardener who smiled at me every morning…" sunny garden, hedge shears, he smiles
shot(25.35, (t, d) => ({ preset: 'mexo', cam: push(t, d, [MEX - 5.6, 1.5, 11.6], [MEX - 5.5, 1.55, 11.0]), look: [MEX - 5.4, 1.4, 7.5], fov: 48,
  actors: [SN(MEX - 5.85, 8.0, { expr: 'smile', R: 'up' }, t, { props: [{ kind: 'shears', hand: 1, s: 1.3 }] }), VN(MEX - 4.85, 8.4, { expr: 'smile', step: t * 2, stride: 6 }, t), NUM(3, t)] }));
// 27.8 "…was his son." Harold puts his arm around the gardener — same nose, same smile; she freezes
shot(27.8, (t, d) => ({ preset: 'mexo', flash: t < 0.06 ? 0.3 : 0, cam: snap(t, [MEX - 5.1, 1.6, 10.2], [MEX - 5.1, 1.6, 9.8], 0.25), look: [MEX - 5.1, 1.5, 7.6], fov: 52,
  actors: [SN(MEX - 5.75, 8.0, { expr: 'smug' }, t), HR(MEX - 5.1, 7.9, { expr: 'smug', L: 'reach' }, t), VN(MEX - 4.4, 8.9, { expr: 'shock', L: 'cheek', R: 'cheek' }, t), popA('HIS SON', t - 0.5, -0.3, RD)] }));
// 30.24 SON "Morning, stepmother." close, wink
shot(30.24, (t, d) => ({ preset: 'mexo', cam: push(t, d, [MEX - 5.75, 1.62, 9.4], [MEX - 5.75, 1.62, 9.15]), look: [MEX - 5.75, 1.58, 8.0], fov: 44, minD: 0.5,
  actors: [SN(MEX - 5.75, 8.0, { expr: lip(30.24 + t, 'wink'), talk: true, R: 'wave' }, t)] }));

// ================= #4 CAMERAS =================
// 31.24 "Number four: there were cameras in every room." macro: hidden camera, red LED blinking
shot(31.24, (t, d) => ({ preset: 'qk', vcam: { x: QKX - 1.6, y: 2.2, z: -1.2, ry: 0.6 }, cam: push(t, d, [QKX - 1.15, 1.9, 0.1], [QKX - 1.25, 1.95, -0.2]), look: [QKX - 1.6, 2.15, -1.2], fov: 40, nofit: true, minD: 0.1, actors: [NUM(4, t)] }));
// 33.2 "Even in the kitchen… where I swapped his pills." she pours pills, nervous glance; the camera watches from the corner
shot(33.2, (t, d) => ({ preset: 'qk', vcam: { x: QKX - 1.75, y: 2.2, z: -0.4, ry: -0.6 }, vpill: { x: QKX - 0.75, y: 0.92, z: -1.7, vit: true },
  cam: push(t, d, [QKX - 1.3, 1.55, 0.7], [QKX - 1.25, 1.5, 0.35]), look: [QKX - 1.0, 1.25, -1.5], fov: 50,
  actors: [VN(QKX - 1.05, -1.45, { expr: lip(33.2 + t, 'nervous'), R: 'reach', sweat: 1 }, t)] }));
// 35.0 CCTV wall: CAM 4 · KITCHEN — REC
shot(35.0, (t, d) => ({ preset: 'mstudyn', mnight: true, vmon: { x: MST - 0.2, y: 1.5, z: -1.9 }, cam: push(t, d, [MST - 0.2, 1.5, -0.2], [MST + 0.05, 1.42, -0.75]), look: [MST + 0.05, 1.38, -1.9], fov: 46, nofit: true, minD: 0.1 }));

// ================= #5 WHY ME =================
// 36.25 "Number five. Why would a man worth forty million marry a girl like me?" alone in the dark hall under his portrait
shot(36.25, (t, d) => ({ preset: 'vhall', cam: push(t, d, [MHL + 0.4, 0.8, 4.2], [MHL + 0.3, 0.9, 3.4]), look: [MHL, 3.2, -6], fov: 58, nofit: true,
  actors: [VN(MHL - 0.2, 0.6, { expr: 'worried', headTilt: -6 }, t), NUM(5, t), popA('$40,000,000', t - 1.5, -0.3, GLD)] }));
// 40.02 "Every company, every account, every debt…" documents fan out on the desk
shot(40.02, (t, d) => ({ preset: 'mstudyn', mnight: true, vdocs: [0, 1, 2].map((i) => ({ x: MST - 0.55 + i * 0.27, y: 0.843 + i * 0.001, z: -0.82 + (i === 1 ? 0.04 : 0), rx: -Math.PI / 2, rz: (i - 1) * 0.12 * eo(t * 3), s: 1 })),
  cam: push(t, d, [MST - 0.28, 1.45, -0.25], [MST - 0.28, 1.3, -0.45]), look: [MST - 0.28, 0.84, -0.82], fov: 50, nofit: true, minD: 0.1 }));
// 41.6 "…was in my name." macro: VANESSA COLE + OVERDUE stamp, stamp shake
shot(41.6, (t, d) => ({ preset: 'mstudyn', mnight: true, vdocs: [null, { x: MST - 0.28, y: 0.844, z: -0.78, rx: -Math.PI / 2, s: 1 }], shake: Math.abs(t - 0.7) < 0.12 ? 0.01 : 0,
  cam: push(t, d, [MST - 0.28, 1.25, -0.55], [MST - 0.28, 1.18, -0.6]), look: [MST - 0.28, 0.84, -0.78], fov: 42, nofit: true, minD: 0.1 }));
// 43.0 "Two years of signatures. Every 'sign here, darling'…" flashback: he slides papers, she signs, smiling
shot(43.0, (t, d) => ({ preset: 'mstudy', sat: 0.8, vdocs: [{ x: MST - 0.1, y: 0.843, z: -0.75, rx: -Math.PI / 2, rz: 0.3, s: 1 }], cam: push(t, d, [MST + 0.2, 1.5, 1.4], [MST + 0.15, 1.5, 1.1]), look: [MST - 0.05, 1.3, -1.2], fov: 50,
  actors: [HR(MST - 0.25, -1.6, { expr: 'smug', R: 'reach' }, t), VN(MST + 0.55, -0.45, { expr: 'smile', R: 'reach' }, t)] }));
// 45.0 "…was a trap." red flash: her face as it lands
shot(45.0, (t, d) => ({ preset: 'mstudyn', mnight: true, flash: t < 0.08 ? 0.5 : 0, cam: snap(t, [MST + 0.55, 1.62, 0.8], [MST + 0.55, 1.62, 0.35], 0.2), look: [MST + 0.55, 1.58, -0.6], fov: 44, minD: 0.5,
  actors: [VN(MST + 0.55, -0.6, { expr: 'shock', L: 'cheek', R: 'cheek', sweat: 1 }, t), popA('A TRAP', t - 0.3, -0.3, RD)] }));

// ================= ARREST =================
// 47.37 DET "Vanessa Cole, you're under arrest…" detective reads the charge in the hall, strobes
shot(47.37, (t, d) => ({ preset: 'vhall', vpolice: true, vcuffs: t > 1.2 ? CUFF() : null, cam: push(t, d, [HV.x + 0.5, 1.55, HV.z + 2.6], [HV.x + 0.45, 1.55, HV.z + 2.2]), look: [HV.x + 0.35, 1.45, HV.z - 0.2], fov: 50,
  actors: [DT(HV.x + 0.75, HV.z - 0.2, { expr: lip(47.37 + t, 'stern'), talk: true, R: 'point' }, t), VC(t, { L: t > 1.2 ? 'belly' : 'cheek', R: t > 1.2 ? 'belly' : 'cheek' })] }));
// 49.6 "…and attempted murder." cuffs click shut — macro
shot(49.6, (t, d) => ({ preset: 'vhall', vpolice: true, vcuffs: CUFF({ rx: 0.15 }), shake: t < 0.15 ? 0.012 : 0, cam: push(t, d, [HV.x - 0.1, 1.12, HV.z + 0.75], [HV.x - 0.05, 1.09, HV.z + 0.58]), look: [HV.x, 1.03, HV.z + 0.12], fov: 40, nofit: true, minD: 0.1,
  actors: [VC(t)] }));
// 51.0 wide: officers lead her down the hall under the portrait, strobes on the marble
shot(51.0, (t, d) => ({ preset: 'vhall', vpolice: true, cam: push(t, d, [MHL + 0.2, 2.6, 6.5], [MHL + 0.2, 2.4, 5.8]), look: [MHL, 2.0, -3], fov: 54,
  actors: [VN(MHL - 0.2, 1.4 + t * 0.3, { expr: 'sob', L: 'belly', R: 'belly', step: t * 2.5, stride: 5 }, t), DT(MHL + 0.45, 1.2 + t * 0.3, { expr: 'stern', L: 'reach', step: t * 2.5, stride: 6 }, t), DT(MHL - 0.85, 1.1 + t * 0.3, { expr: 'stern', step: t * 2.5, stride: 6 }, t)] }));
// 52.42 HAROLD "Thank you, darling." Bali toast to camera
shot(52.42, (t, d) => ({ preset: 'vbeach', cam: push(t, d, [VB - 0.4, 1.6, 2.5], [VB - 0.4, 1.6, 2.2]), look: [VB - 0.4, 1.55, 1.2], fov: 44, minD: 0.5, actors: [BEACH(t, { expr: lip(52.42 + t, 'smug'), talk: true })] }));
// 53.9 "I married him for his money. He married me… for my name." her face, tears, cuffs; pull back to the portrait
shot(53.9, (t, d) => ({ preset: 'vhall', vpolice: true, vcuffs: CUFF(), cam: push(t, d, [HV.x, 1.6, HV.z + 1.1], [HV.x, 1.75, HV.z + 2.6]), look: [HV.x, 1.6 + t * 0.15, HV.z - 0.5], fov: 48,
  actors: [VC(t, { expr: lip(53.9 + t, 'sad'), tears: 2, sweat: 0 })] }));
// 55.6 final: Harold's portrait smirking over the empty hall, strobes
shot(55.6, (t, d) => ({ preset: 'vhall', vpolice: true, cam: push(t, d, [MHL, 2.2, 3.5], [MHL, 3.0, 1.0]), look: [MHL, 4.8, -7.9], fov: 46, nofit: true }));
