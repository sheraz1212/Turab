// COULD YOU BECOME A BILLIONAIRE IN 1920 — shot plan (fast camera)
Object.assign(SX, { A: 3600, Q: 4000, R: 4200, E: 4400 });
const PI = Math.PI, HERO = 'bnHero', HR = 'bnHeroR', HO = 'bnHeroO', LADY = 'bnLady', LO = 'bnLadyO';
const lab = (s, t, col, up = -0.35) => popA(s, t, up, col);
const GOLDC = ['#fff6a0', '#ffd21a', '#e88a00'], REDC = ['#ffd0c8', '#ff4a3a', '#a8100a'], WHC = ['#ffffff', '#e8f0ff', '#8aa0c8'], GRC = ['#d8ffd0', '#4ad04a', '#1a7a1a'];
const FL = 0.17; // grocery floor
const IN = (o = {}) => ({ preset: 'bnI', ...o }), ST = (o = {}) => ({ preset: 'bnR', ...o }), BE = (o = {}) => ({ preset: 'bnE', ...o });
const LADYAT = (gt, o = {}, who = LADY) => A(who, 1.2, FL, -5.45, { expr: 'smile', L: 'down', R: 'down', ...o }, gt, 0);
// beach queue + bathers
const QUEUE = (gt, n = 6) => [['bnK1', 0.2, 3.3], ['bnS3', -0.4, 4.2], ['bnS1', 0.5, 5.0], ['bnW3', -0.2, 5.8], ['bnS2', 0.4, 6.6], ['bnM4', -0.3, 7.4]].slice(0, n).map(([w, x, z], i) => A(w, x, 0, z, { expr: i % 2 ? 'joy' : 'smile', L: i % 3 ? 'down' : 'wave', R: i % 2 ? 'point' : 'down', props: i > 1 && i % 2 ? ['pop'] : [] }, gt + i * 0.37, PI + (i % 2 ? 0.2 : -0.2)));
const BATHERS = (gt) => [['bnS1', -6, 6, 0.6], ['bnS2', -4.5, 8, -0.4], ['bnS3', 4.5, 6.5, 0.3], ['bnK1', 6, 5.5, -0.6], ['bnS2', -8, 4, 0.8], ['bnS3', -3.2, 9.5, 0.2]].map(([w, x, z, y], i) => A(w, x, 0, z, { expr: 'joy', L: i % 2 ? 'wave' : 'down', R: 'pop' === 0 ? 'down' : 'down', props: ['pop'] }, gt + i * 0.5, y));
// newsstand crowd
const NEWS = (gt, ex = 'joy') => [['bnW1', -13.4, 3.6, 0.3], ['bnM2', -12.4, 4.0, 0.1], ['bnM3', -11.2, 3.7, -0.3], ['bnW3', -10.3, 4.4, -0.5], ['bnM4', -14.4, 4.5, 0.5], ['bnW2', -12.9, 5.1, 0.2], ['bnM5', -11.6, 5.3, -0.2]].map(([w, x, z, y], i) => A(w, x, 0.16, z, { expr: i % 3 === 2 ? 'shock' : ex, L: i % 2 ? 'up' : 'reach', R: i % 2 ? 'reach' : 'up', props: i % 2 ? ['book'] : ['book2'] }, gt + i * 0.31, y));
// bank line
const BANKQ = (gt) => [['bnM1', 12.5, 3.2, 0.2, 'angry', 'fist'], ['bnW1', 13.6, 3.4, 0, 'cry', 'head'], ['bnM2', 14.8, 3.1, -0.1, 'angry', 'fist'], ['bnM4', 16.0, 3.5, 0.1, 'terror', 'head'], ['bnW2', 17.1, 3.2, -0.2, 'worried', 'cheek'], ['bnM5', 18.2, 3.6, 0.2, 'angry', 'fist'], ['bnM3', 15.4, 4.4, 0, 'sad', 'down'], ['bnW3', 13.0, 4.5, 0.3, 'worried', 'cheek']].map(([w, x, z, y, e, arm], i) => A(w, x, 0.16, z, { expr: e, L: arm, R: i % 2 ? 'fist' : 'up' }, gt + i * 0.3, y + (i % 2 ? 0.5 : -0.5)));
// stock hall brokers (front floor between stage and chairs)
const BROK = (gt, mode = 'buy') => [['bnM1', -0.9, -5.4], ['bnM3', 1.7, -5.6], ['bnM5', -0.2, -6.5], ['bnM2', 1.1, -6.7], ['bnM4', -1.6, -6.2], ['bnM1', 2.4, -6.6], ['bnM3', -1.5, -4.3], ['bnM5', 2.2, -4.6]].map(([w, x, z], i) => {
  const o = mode === 'buy' ? { expr: i % 2 ? 'joy' : 'laugh', L: i % 2 ? 'up' : 'wave', R: 'cert' ? 'up' : 'up', props: i % 3 ? ['cert'] : [] } : { expr: i % 2 ? 'terror' : 'scream', L: i % 3 ? 'head' : 'flail', R: i % 2 ? 'flail' : 'head', lean: 0.1 };
  return A(w, x, 0, z, o, gt + i * 0.29, (i % 2 ? 0.35 : -0.35)); });
// 1980 party crowd in the square
const PARTY = (gt) => [['bnW1', -2.4, 8.2, 0.3], ['bnM3', -1.0, 9.0, 0.1], ['bnW3', 3.6, 8.4, -0.3], ['bnM5', 4.8, 9.4, -0.4], ['bnW2', -3.8, 9.6, 0.5], ['bnM1', 0.2, 10.4, 0], ['bnM2', 2.6, 10.2, -0.1]].map(([w, x, z, y], i) => A(w, x, 0, z, { expr: i % 2 ? 'joy' : 'laugh', L: i % 2 ? 'up' : 'wave', R: i % 3 ? 'up' : 'down', props: i % 2 ? ['champ'] : [] }, gt + i * 0.37, y + PI));
const FW = () => ({ fw: [...X([0, 18, -24]), 22] });

// ===== L0 HOOK "You wake up in 1920 with two dollars in your pocket. Could you become a billionaire?"
sh(0, (u, D, gt) => (at('R'), ST({ ...mv(u, D, [5.2, 1.3, 5.2], [5.35, 1.35, 3.1], [5.4, 1.2, 1.2], [5.4, 1.25, 1.2]), fov: 46, nofit: true, shake: u < 0.15 ? 0.3 : 0,
  bn: {}, actors: [A(HERO, 5.4, 0.62, 1.15, { expr: u < 0.25 ? 'calm' : 'shock', legs: 'sit', L: u < 0.25 ? 'down' : 'reach', R: 'down', blink: u < 0.2 ? 1 : 0, props: ['news2'], headTilt: u < 0.25 ? 0.3 : 0 }, gt, 0), lab('1920', u - 0.25, GOLDC, -0.1)] })));
sh(W(6), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [4.2, 1.5, 3.0], [6.5, 1.5, 3.1], [5.35, 1.2, 1.2], [5.4, 1.2, 1.2]), fov: 50, nofit: true, minD: 0.3,
  actors: [A(HERO, 5.4, 0.62, 1.15, { expr: 'shock', legs: 'sit', L: 'ticket', R: 'down', props: ['bills2'] }, gt, 0), lab('$2.00', u, GRC, -0.1)] })));
sh(W(11), (u, D, gt) => (at('Q'), { preset: 'ckQ', ...mv(u, D, [1.6, 0.9, 12.5], [1.8, 2.6, 9.8], [1.5, 1.6, 6.8], [1.5, 2.2, 6.8]), fov: 50, nofit: true, flash: u < 0.12 ? 0.6 : 0,
  bn: FW(), actors: [A(HO, 1.5, 0, 6.8, { expr: 'joy', L: 'up', R: 'up', props: ['champ', 'champ2'] }, gt, 0.1), ...PARTY(gt), lab('BILLIONAIRE?', u - 0.2, GOLDC, -0.25)] }));
// ===== L1 LADY "That's two thirty-five, mister."
sh(LST[1], (u, D, gt) => (at('R'), IN({ ...mv(u, D, [3.4, 1.85, -2.3], [2.7, 1.8, -2.9], [1.2, 1.7, -5.3], [1.2, 1.7, -5.3]), fov: 48, nofit: true,
  bn: { reg: '$2.35' }, actors: [LADYAT(gt, { expr: 'smile', talk: lip(gt), R: 'point', props: [] }), A(HERO, 0.7, FL, -3.4, { expr: 'nervous', L: 'down', R: 'down' }, gt, PI - 0.3)] })));
sh(W(18), (u, D, gt) => (at('R'), IN({ ...mv(u, D, [-0.3, 2.0, -3.2], [-0.15, 1.95, -3.75], [-0.1, 1.88, -4.7], [-0.1, 1.88, -4.7]), fov: 44, nofit: true, minD: 0.2, flash: u < 0.1 ? 0.3 : 0,
  bn: { reg: '$2.35', drawer: u }, actors: [lab('$2.35', u - 0.2, REDC, -0.45)] })));
// ===== L2 "You're short. She lets you owe her the rest."
sh(LST[2], (u, D, gt) => (at('R'), IN({ ...mv(u, D, [3.8, 1.9, -2.0], [3.3, 1.8, -2.5], [1.1, 1.5, -4.5], [1.1, 1.5, -4.5]), fov: 50, nofit: true,
  bn: { reg: '$2.35' }, actors: [LADYAT(gt, { expr: u < 0.4 ? 'stern' : 'smile', L: 'down', R: 'reach' }), A(HERO, 1.0, FL, -3.45, { expr: 'nervous', L: 'ticket', R: 'head', props: ['bills2'] }, gt, PI + 0.15), lab('SHORT 35¢', u - 0.1, REDC, -0.3)] })));
sh(W(22), (u, D, gt) => (at('R'), IN({ ...mv(u, D, [1.0, 2.3, -3.6], [1.1, 2.0, -3.9], [1.0, 1.3, -4.4], [1.0, 1.3, -4.4]), fov: 46, nofit: true, minD: 0.2,
  bn: { reg: '$2.00', iou: 1 }, actors: [LADYAT(gt, { expr: 'smile', L: 'down', R: 'reach', props: ['pen'] }), lab('I.O.U.', u - 0.2, WHC, -0.45)] })));
// ===== L3 "Step one: juice, sugar, and sticks. You freeze them and sell ice pops on the beach. Five cents each."
sh(LST[3], (u, D, gt) => (at('E'), BE({ ...mv(u, D, [0.6, 1.9, 6.0], [-0.4, 1.8, 5.0], [-1.0, 1.5, 2.2], [-1.2, 1.5, 2.2]), fov: 46, nofit: true,
  bn: { cash: 0 }, actors: [A(HERO, -1.5, 0, 2.3, { expr: 'joy', L: 'ticket', R: 'down', props: ['jar2'] }, gt, 0.2), lab('STEP 1', u - 0.1, GOLDC, -0.15)] })));
sh(W(33), (u, D, gt) => (at('E'), BE({ ...mv(u, D, [-1.3, 2.3, 3.5], [1.3, 2.2, 3.3], [0.0, 1.55, 2.0], [0.0, 1.55, 2.0]), fov: 42, nofit: true, minD: 0.2,
  bn: {}, actors: [lab('ICE POPS', u - 0.15, WHC, -0.25)] })));
sh(W(39), (u, D, gt) => (at('E'), BE({ ...mv(u, D, [6.5, 2.8, 12.5], [3.8, 2.0, 10.0], [0, 1.4, 3.5], [0, 1.3, 3.0]), fov: 52, nofit: true,
  bn: { cash: 0.3 }, actors: [A(HERO, -1.4, 0, 2.4, { expr: 'joy', L: 'wave', R: 'ticket', props: ['pops'] }, gt, 0.3), ...QUEUE(gt), ...BATHERS(gt)] })));
sh(W(45), (u, D, gt) => (at('E'), BE({ ...mv(u, D, [-4.8, 1.6, 3.7], [-4.2, 1.55, 3.2], [-1.3, 1.3, 2.9], [-1.3, 1.3, 2.9]), fov: 46, nofit: true,
  bn: { cash: 0.5 }, actors: [A(HERO, -1.4, 0, 2.4, { expr: 'joy', L: 'down', R: 'reach', props: ['pop'] }, gt, 0), A('bnK1', -1.2, 0, 3.4, { expr: 'joy', L: 'reach', R: 'down', props: ['coin2'] }, gt, PI), lab('5¢', u - 0.15, GOLDC, -0.2)] })));
// ===== L4 "By the end of summer… four hundred dollars."
sh(LST[4], (u, D, gt) => (at('E'), BE({ ...mv(u, D, [4.2, 1.0, 6.2], [2.6, 1.6, 6.0], [1.2, 0.8, 3.0], [1.3, 1.0, 3.1]), fov: 48, nofit: true,
  bn: { cash: 1, coins: Math.min(1, 0.3 + u * 1.5) }, actors: [A(HERO, 2.2, 0, 3.9, { expr: 'joy', legs: 'kneel', L: 'up', R: 'up' }, gt, -0.5), lab('$400', u - 0.3, GRC, -0.1)] })));
// ===== L5 "1924: you print a book of crossword puzzles. All of America goes crazy for it."
sh(LST[5], (u, D, gt) => (at('R'), ST({ ...mv(u, D, [-11.6, 1.6, 6.4], [-11.9, 1.65, 5.2], [-12.0, 1.55, 3.6], [-12.0, 1.6, 3.6]), fov: 44, nofit: true,
  actors: [A(HERO, -12.0, 0.16, 3.4, { expr: 'joy', L: 'ticket', R: 'down', props: ['book2'] }, gt, 0), lab('1924', u - 0.1, GOLDC, -0.1)] })));
sh(W(60), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [-12.3, 1.75, 4.2], [-11.8, 1.6, 3.9], [-12.0, 1.35, 2.3], [-12.0, 1.32, 2.3]), fov: 42, nofit: true, minD: 0.2,
  actors: [lab('CROSSWORD', u - 0.2, WHC, -0.5)] })));
sh(W(64), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [-17.5, 2.2, 9.5], [-8.0, 2.0, 9.0], [-13.0, 1.4, 3.6], [-11.0, 1.4, 3.6]), fov: 50, nofit: true,
  actors: [A(HERO, -12.0, 0.16, 1.4, { expr: 'joy', L: 'up', R: 'ticket', props: ['book'] }, gt, 0), A('bnM2', -10.6, 0.16, 1.5, { expr: 'joy', L: 'up', R: 'up', props: ['book'] }, gt, 0.3), ...NEWS(gt)] })));
sh(W(67), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [-12.6, 1.7, 7.3], [-11.6, 1.6, 6.9], [-12.0, 1.6, 4.4], [-12.0, 1.6, 4.4]), fov: 46, nofit: true,
  actors: NEWS(gt, 'laugh').slice(0, 6).concat([lab('CRAZE!', u - 0.2, REDC, -0.2)]) })));
// ===== L6 "1925: everyone wants land in Miami. You buy one lot, and sell it sixteen days later for double."
sh(LST[6], (u, D, gt) => (at('E'), BE({ ...mv(u, D, [44, 14, 22], [46, 3.2, 16], [48, 1, 6], [50, 1.5, 6]), fov: 52, nofit: true,
  bn: { lot: 0 }, actors: [A('bnM1', 54.5, 0, 6.4, { expr: 'joy', L: 'wave', R: 'point' }, gt, 0), ...[['bnW1', 52.5, 8.6], ['bnM3', 53.6, 9.2], ['bnW3', 55.4, 8.8], ['bnM5', 56.4, 9.4], ['bnM4', 51.4, 9.6], ['bnW2', 54.6, 10.2]].map(([w, x, z], i) => A(w, x, 0, z, { expr: 'joy', L: 'up', R: i % 2 ? 'cert' && 'up' : 'wave', props: i % 2 ? ['bills'] : [] }, gt + i * 0.3, PI + (i - 2.5) * 0.15)), lab('1925', u - 0.15, GOLDC, -0.1), lab('MIAMI', u - 0.45, WHC, -0.5)] })));
sh(W(77), (u, D, gt) => (at('E'), BE({ ...mv(u, D, [56.6, 1.7, 10.4], [55.8, 1.6, 9.8], [54.4, 1.4, 7.4], [54.4, 1.4, 7.4]), fov: 48, nofit: true,
  bn: { lot: 0 }, actors: [A('bnM1', 54.5, 0, 6.4, { expr: 'joy', L: 'down', R: 'reach' }, gt, 0), A(HERO, 54.1, 0, 8.0, { expr: 'smug', L: 'down', R: 'reach', props: ['bills'] }, gt, PI - 0.15), lab('$1,000', u - 0.2, GRC, -0.35)] })));
sh(W(81), (u, D, gt) => (at('E'), BE({ ...mv(u, D, [45.3, 2.1, 11.6], [45.9, 2.0, 11.2], [45.6, 2.0, 10.0], [45.6, 2.0, 10.0]), fov: 46, nofit: true, minD: 0.2,
  bn: { lot: 0, day: Math.min(16, 1 + Math.floor(u * 18)) }, actors: [lab('16 DAYS', u - 0.55, WHC, -0.5)] })));
sh(W(87), (u, D, gt) => (at('E'), BE({ ...mv(u, D, [40.0, 1.2, 14.5], [41.2, 1.7, 13.0], [42.0, 1.6, 9.4], [42.0, 1.7, 9.4]), fov: 50, nofit: true, flash: u < 0.1 ? 0.4 : 0,
  bn: { lot: 1 }, actors: [A(HERO, 43.4, 0, 10.4, { expr: 'joy', L: 'up', R: 'up', props: ['bills', 'bills2'] }, gt, -0.3), lab('x2', u - 0.1, GRC, -0.15)] })));
// ===== L7 "Then you sell everything. Because you know what's coming."
sh(LST[7], (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [-1.4, 2.0, -0.4], [0.6, 2.2, -1.2], [0.5, 1.6, -5.0], [0.5, 1.8, -5.2]), fov: 52, nofit: true,
  ck: { board: ['BUY! BUY!', 'STOCKS UP', 1] }, actors: [A(HERO, 0.4, 0, -4.4, { expr: 'smile', L: 'down', R: 'ticket', props: ['cert'] }, gt, PI + 0.3), ...BROK(gt, 'buy')] }));
sh(W(93), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [0.9, 1.75, -2.6], [0.6, 1.72, -3.4], [0.4, 1.7, -4.4], [0.4, 1.7, -4.4]), fov: 44, nofit: true, minD: 0.3,
  ck: { board: ['BUY! BUY!', 'STOCKS UP', 1] }, actors: [A(HERO, 0.4, 0, -4.4, { expr: 'smug', L: 'down', R: 'down' }, gt, 0.15), ...BROK(gt, 'buy').slice(3, 6)] }));
// ===== L8 "October 1929. The market crashes. You bet against it… and make one million dollars."
sh(LST[8], (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [2.4, 2.6, -4.2], [3.2, 3.8, -6.6], [3.6, 4.2, -11.6], [3.6, 4.4, -11.6]), fov: 50, nofit: true,
  ck: { board: ['OCT 29', 'TUESDAY, 1929', 1] }, actors: [lab('1929', u - 0.15, REDC, -0.1)] }));
sh(W(100), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [-3.0, 1.6, -0.6], [2.6, 2.2, -1.0], [-1.0, 1.6, -5.0], [1.6, 1.6, -5.0]), fov: 54, nofit: true, shake: 0.5, flash: u < 0.08 ? 0.5 : 0,
  ck: { board: ['-90%', 'CRASH!', 1] }, bn: { tape: [...X([0, 1, -4]), 1] }, actors: BROK(gt, 'panic').concat([lab('CRASH!', u - 0.1, REDC, -0.25)]) }));
sh(W(103), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [-1.2, 1.6, -1.6], [1.4, 1.7, -1.8], [0.4, 1.6, -4.4], [0.4, 1.65, -4.4]), fov: 48, nofit: true,
  ck: { board: ['-90%', 'CRASH!', 1] }, bn: { tape: [...X([0, 1, -4]), 0.8] }, actors: [A(HERO, 0.4, 0, -4.4, { expr: 'smug', L: 'hip', R: 'ticket', props: ['cert'] }, gt, 0.2), ...BROK(gt, 'panic')] }));
sh(W(107), (u, D, gt) => (at('A'), { preset: 'ckA', ...mv(u, D, [0.6, 1.0, -1.6], [0.5, 2.6, -1.2], [0.4, 1.7, -4.4], [0.4, 2.3, -4.4]), fov: 50, nofit: true, flash: u < 0.1 ? 0.4 : 0,
  ck: { board: ['$1,000,000', 'YOUR PROFIT', 1] }, bn: { tape: [...X([0, 1, -4]), 1] }, actors: [A(HERO, 0.4, 0, -4.4, { expr: 'joy', L: 'up', R: 'up', props: ['cert'] }, gt, 0.1), lab('$1,000,000', u - 0.1, GOLDC, -0.15)] }));
// ===== L9 "While the banks close, you buy what nobody wants. Stores. Factories. Cheap stocks."
sh(LST[9], (u, D, gt) => (at('R'), ST({ ...mv(u, D, [9.0, 1.8, 9.5], [19.0, 2.0, 9.0], [13.5, 2.4, 1.5], [16.5, 2.4, 1.5]), fov: 52, nofit: true,
  bn: { closed: 1 }, actors: BANKQ(gt).concat([lab('CLOSED', u - 0.2, REDC, -0.2)]) })));
sh(W(116), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [7.4, 1.5, 7.0], [8.6, 1.6, 6.2], [9.4, 1.6, 3.6], [9.4, 1.6, 3.6]), fov: 48, nofit: true,
  bn: { closed: 1 }, actors: [A(HR, 9.4, 0.16, 3.6, { expr: 'smug', L: 'hip', R: 'ticket', props: ['bills'] }, gt, -0.6), ...BANKQ(gt).slice(0, 3)] })));
sh(W(121), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [1.8, 2.4, 9.0], [3.6, 2.0, 8.0], [1.2, 2.2, 0.5], [1.4, 2.0, 0.5]), fov: 52, nofit: true,
  bn: { closed: 1 }, actors: [A(HR, 2.6, 0.16, 3.4, { expr: 'joy', L: 'down', R: 'point' }, gt, -0.4), lab('STORES', u - 0.1, GOLDC, -0.1)] })));
sh(W(122), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [23.5, 1.8, 8.5], [25.5, 1.7, 7.0], [26.5, 2.8, 2.0], [27.0, 3.2, 2.0]), fov: 54, nofit: true,
  actors: [A(HR, 26.5, 0.16, 3.4, { expr: 'smug', L: 'hip', R: 'up' }, gt, -0.2), lab('FACTORIES', u - 0.1, GOLDC, -0.1)] })));
sh(W(123), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [12.0, 1.6, 6.4], [10.6, 1.65, 5.6], [10.0, 1.6, 3.6], [10.0, 1.6, 3.6]), fov: 46, nofit: true,
  bn: { closed: 1 }, actors: [A(HR, 10.0, 0.16, 3.6, { expr: 'joy', L: 'ticket', R: 'up', props: ['cert', 'cert2'] }, gt, 0.6), lab('STOCKS', u - 0.1, GOLDC, -0.15)] })));
// ===== L10 "New Year's Eve, 1980. You're a billionaire."
sh(LST[10], (u, D, gt) => (at('Q'), { preset: 'ckQ', ...mv(u, D, [6, 1.4, 20], [2, 4.5, 15], [0, 6, 0], [0, 9, -6]), fov: 56, nofit: true,
  bn: FW(), actors: PARTY(gt).concat([A(HO, 1.5, 0, 6.8, { expr: 'joy', L: 'up', R: 'up', props: ['champ'] }, gt, 0.1), lab('1980', u - 0.1, GOLDC, -0.1)]) }));
sh(W(129), (u, D, gt) => (at('Q'), { preset: 'ckQ', ...mv(u, D, [2.4, 1.6, 9.6], [1.7, 1.85, 8.6], [1.5, 1.95, 6.8], [1.5, 2.0, 6.8]), fov: 46, nofit: true, minD: 0.4,
  bn: FW(), actors: [A(HO, 1.5, 0, 6.8, { expr: 'laugh', L: 'up', R: 'ticket', props: ['champ2'] }, gt, 0.15), lab('$1,000,000,000', u - 0.15, GOLDC, -0.25)] }));
// ===== L11 "Just one thing left. You walk back into the old corner store."
sh(LST[11], (u, D, gt) => (at('R'), ST({ ...mv(u, D, [6.2, 1.6, 9.2], [4.6, 1.7, 7.6], [3.0, 1.6, 5.2], [2.9, 1.6, 4.6]), fov: 50, nofit: true,
  bn: { closed: 0 }, actors: [A(HO, 3.0, 0, 6.2 - u * 1.4, { expr: 'calm', L: 'down', R: 'down', speed: 0.6 }, gt, PI - 0.2)] })));
sh(W(136), (u, D, gt) => (at('R'), ST({ ...mv(u, D, [2.6, 1.6, 5.6], [2.5, 1.6, 1.0], [2.4, 1.5, 0], [2.4, 1.5, -4]), fov: 52, nofit: true,
  bn: { door: Math.min(1, u * 2) }, actors: [A(HO, 2.4, 0.16, 2.6 - u * 2.6, { expr: 'smile', L: 'down', R: u < 0.4 ? 'reach' : 'down', speed: 0.7 }, gt, PI)] })));
// ===== L12 YOU "I still owe you thirty-five cents."
sh(LST[12], (u, D, gt) => (at('R'), IN({ ...mv(u, D, [2.0, 1.95, -6.1], [1.8, 1.9, -5.7], [1.0, 1.7, -3.4], [1.0, 1.7, -3.4]), fov: 48, nofit: true,
  bn: { iou: 1, reg: '$0.35' }, actors: [A(HO, 1.0, FL, -3.4, { expr: 'smile', talk: lip(gt), L: 'down', R: 'reach', props: ['coin'] }, gt, PI + 0.25), LADYAT(gt, { expr: 'calm' }, LO)] })));
sh(W(146), (u, D, gt) => (at('R'), IN({ ...mv(u, D, [1.3, 2.0, -3.6], [1.35, 1.75, -3.85], [1.3, 1.3, -4.4], [1.3, 1.3, -4.4]), fov: 44, nofit: true, minD: 0.2,
  bn: { iou: 1, coin: 1 }, actors: [lab('35¢', u - 0.2, GOLDC, -0.55)] })));
// ===== L13 "The old lady smiles and slides a pile of papers across the counter."
sh(LST[13], (u, D, gt) => (at('R'), IN({ ...mv(u, D, [1.0, 1.85, -3.4], [1.15, 1.85, -4.0], [1.2, 1.85, -5.45], [1.2, 1.85, -5.45]), fov: 44, nofit: true, minD: 0.3,
  bn: { iou: 1, coin: 1 }, actors: [LADYAT(gt, { expr: 'smug', L: 'down', R: 'down' }, LO)] })));
sh(W(154), (u, D, gt) => (at('R'), IN({ ...mv(u, D, [0.3, 2.4, -3.4], [0.6, 2.2, -3.6], [1.2, 1.3, -4.6], [1.2, 1.3, -4.5]), fov: 48, nofit: true, minD: 0.3,
  bn: { iou: 1, coin: 1, pile: Math.min(1, u / 1.8) }, actors: [LADYAT(gt, { expr: 'smug', L: 'reach', R: 'reach' }, LO)] })));
// ===== L14 LADY "I copied every move you made."
sh(LST[14], (u, D, gt) => (at('R'), IN({ ...mv(u, D, [0.6, 1.8, -3.2], [0.9, 1.85, -3.8], [1.2, 1.9, -5.45], [1.2, 1.9, -5.45]), fov: 44, nofit: true, minD: 0.3,
  bn: { pile: 1, coin: 1 }, actors: [LADYAT(gt, { expr: 'smug', talk: lip(gt), L: 'down', R: 'point' }, LO)] })));
sh(W(166), (u, D, gt) => (at('R'), IN({ ...mv(u, D, [1.9, 1.85, -5.6], [1.5, 1.8, -5.2], [1.1, 1.75, -3.4], [1.1, 1.75, -3.4]), fov: 46, nofit: true,
  bn: { pile: 1 }, actors: [A(HO, 1.1, FL, -3.4, { expr: 'shock', L: 'ticket', R: 'cheek', props: ['cert2'] }, gt, PI + 0.25)] })));
// ===== L15 "She owns more than you."
sh(LST[15], (u, D, gt) => (at('R'), IN({ ...mv(u, D, [3.6, 2.0, -2.0], [3.9, 2.4, -1.4], [1.1, 1.5, -4.5], [1.1, 1.6, -4.5]), fov: 52, nofit: true,
  bn: { pile: 1, coin: 1, reg: '$1,000,000,000' }, actors: [LADYAT(gt, { expr: 'smug', L: 'hip', R: 'wave' }, LO), A(HO, 0.8, FL, -3.4, { expr: 'shock', L: 'cheek', R: 'cheek' }, gt, PI + 0.2), lab('$$$', u - 0.3, GOLDC, -0.2)] })));
