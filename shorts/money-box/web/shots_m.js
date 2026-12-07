// MONEY BOX (Victor Lustig, 1920s) — 56 s. Hook: the box spitting money + big text.
const MST = 70000, MEX = 71000, MHL = 72000, TX0 = 10000, SX = 26000 - 20.8;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const BX = MST + 0.1, BY = 0.818, BZ = -0.95;
const BOX = (o = {}) => ({ x: BX, y: BY, z: BZ, ry: 0, ...o });
const nb = (lx, ly, lz, o = {}) => ({ x: BX + lx, y: BY + ly, z: BZ + lz, ...o });
const hookT = (l1, l2, t) => hud((p) => { const g = p.g, k = eo(t * 6); g.save(); g.translate(300, 150); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); g.textAlign = 'center'; g.lineJoin = 'round';
  for (const [s, y, sz, c] of [[l1, -46, 92, '#ffffff'], [l2, 44, 78, '#ffd21a']]) { g.font = `900 ${sz}px Arial Black, Arial`; g.lineWidth = 22; g.strokeStyle = '#120c08'; g.strokeText(s, 0, y); g.fillStyle = c; g.fillText(s, 0, y); } g.restore(); }, -0.3, 0.36);
const tagT = (s, t) => hud((p) => { const g = p.g, k = eo(t * 5); g.save(); g.translate(300, 300); g.scale(k, k); g.font = '900 40px Arial Black, Arial'; const w = g.measureText(s).width + 50; g.fillStyle = 'rgba(14,16,22,.82)'; g.beginPath(); g.roundRect(-w / 2, -34, w, 68, 14); g.fill(); g.strokeStyle = '#ffd21a'; g.lineWidth = 5; g.stroke(); g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText(s, 0, 14); g.restore(); }, -0.3, 0.36);
const lab = (s, t, col) => popA(s, t, -0.45, col);
const MGRN = ['#e8ffe0', '#5ad870', '#1a8a3a'], MREDC = ['#ffe0d8', '#ff4a3a', '#a81a10'];
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
const hz = (x) => Math.sin(x * 12.9898) * 43758.5453 % 1; const rnd = (i, k = 0) => Math.abs(hz(i * 7.31 + k * 3.17 + 1.1));
// notes raining in a column around (cx,cz)
const rain = (n, t, cx, cy, cz, spread = 1.4, k = 'real', speed = 0.9) => Array.from({ length: n }, (_, i) => { const ph = (rnd(i, 1) + t * speed * (0.6 + rnd(i, 2) * 0.6)) % 1; return { x: cx + (rnd(i, 3) - 0.5) * spread * 2, y: cy + 2.4 - ph * 2.6, z: cz + (rnd(i, 4) - 0.5) * spread, rx: t * 3 * (rnd(i, 5) - 0.5) + i, ry: t * 2 + i * 1.3, rz: Math.sin(t * 4 + i) * 0.6, k, s: 1.0 }; });
// notes shooting up out of the box slot
const spout = (n, t, k = 'real') => Array.from({ length: n }, (_, i) => { const ph = (t * 1.3 + i / n) % 1; const a = i * 2.39; return nb(Math.cos(a) * ph * 0.7, 0.62 + ph * 1.5 - ph * ph * 0.9, -0.08 + Math.sin(a) * ph * 0.5 + ph * 0.3, { rx: ph * 6 + i, ry: i + ph * 3, rz: ph * 4, k }); });
const DESKP = [nb(-0.75, 0, 0.15, { h: 0.06, ry: 0.15 })];
// study characters
const LUS = (o, t, e = {}) => A('mLustig', MST - 0.45, -1.85, o, t, e);
const RICH = (o, t, e = {}) => A('mRich', MST + 0.95, -0.15, o, t, e);

// ===== 0.0 HOOK: the box spits money, big text + tag =====
shot(0.0, (t, d) => { const a = 0.55 - t * 0.25; return { preset: 'mstudy', mbox: BOX({ drawer: 0.7, glow: 1.4, needle: 1.2, jitter: 0.25, crank: t * 6 }), notes: [...spout(14, t), nb(-0.02, 0.1, 0.55, { rx: -1.45 }), nb(0.06, 0.11, 0.6, { rx: -1.4, ry: 0.3 })], flash: flashIn(t) * 0.6, shake: 0.02,
  cam: [BX + Math.sin(a) * 1.55, BY + 0.62, BZ + Math.cos(a) * 1.55], look: [BX, BY + 0.55, BZ], fov: 50, minD: 0.4, actors: [hookT('THIS BOX', 'PRINTS MONEY', t), tagT('AMERICA, 1920s', t - 0.3)] }; });
// 1.25 "And the man selling it..." Lustig behind the box, notes raining, tips his hat
shot(1.25, (t, d) => ({ preset: 'mstudy', mbox: BOX({ drawer: 0.7, glow: 0.8, needle: 1.0, jitter: 0.2 }), notes: rain(22, t, MST - 0.2, 1.0, -1.4, 1.2), stacks: DESKP, cam: push(t, d, [MST + 0.2, 1.65, 0.9], [MST + 0.05, 1.7, 0.4]), look: [MST - 0.35, 1.45, -1.6], fov: 48, minD: 0.6,
  actors: [LUS({ expr: 'smug', L: 'hip', R: { a: 150, e: 40 }, headTilt: -6 }, t, { crop: true })] }));
// 2.4 "is about to rob a sheriff." the sheriff in Texas, proud and clueless
shot(2.4, (t, d) => ({ preset: 'wday', cam: push(t, d, [SX + 1.4, 1.3, 4.6], [SX + 1.1, 1.35, 4.0]), look: [SX + 0.2, 1.75, 1.2], fov: 48,
  actors: [A('mSheriff', SX + 0.2, 1.4, { expr: 'joy', L: 'hip', R: 'thumb', headTilt: 6 }, t, { crop: true }), lab('SHERIFF', t - 0.3)] }));
// 3.8 "Twice." Lustig winks, two notes snap up
shot(3.8, (t, d) => ({ preset: 'mstudy', mbox: BOX({ drawer: 0.7 }), stacks: DESKP, notes: [nb(-0.4, 1.0 + eo(t * 4) * 0.2, -0.6, { rx: 1.4, rz: 0.3 }), nb(-0.25, 1.05 + eo(t * 4) * 0.2, -0.55, { rx: 1.5, rz: -0.2 })], cam: push(t, d, [MST - 0.1, 1.85, -0.3], [MST - 0.2, 1.85, -0.55]), look: [MST - 0.45, 1.8, -1.85], fov: 45, minD: 0.5, shake: t < 0.15 ? 0.05 : 0,
  actors: [LUS({ expr: 'wink', L: 'hip', R: 'up', headTilt: 8 }, t, { crop: true }), popA('TWICE!', t, 0.2, MREDC)] }));
// 4.77 "1920s." the mansion drive, luxury cars rolling in past the fountain
shot(4.77, (t, d) => ({ preset: 'mexo', vcars: [{ name: 'green', x: MEX + 3.0, z: 15 - t * 3.2, ry: Math.PI / 2, spin: t * 8 }, { name: 'wine', x: MEX - 6, z: 4, ry: -0.6 }, { name: 'cream', x: MEX + 6.5, z: 0, ry: 0.5 }], cam: push(t, d, [MEX + 2.2, 2.0, 22], [MEX + 1.8, 1.9, 19.5]), look: [MEX, 3.2, -4], fov: 55, shadowExt: 45, actors: [tagT('1920s', t)] }));
// 5.7 "Victor Lustig" steps out of his black tourer, box under his arm
shot(5.7, (t, d) => { const lx = MEX - 1.2, lz = 6.6; return { preset: 'mexo', vcars: [{ name: 'black', x: MEX - 2.6, z: 5.2, ry: -0.1 }, { name: 'wine', x: MEX - 9, z: 2, ry: -0.6 }], mbox: { x: lx + 0.36, y: 0.92, z: lz + 0.12, ry: -0.3, s: 0.7 }, cam: push(t, d, [lx + 1.6, 1.55, lz + 3.4], [lx + 1.2, 1.6, lz + 2.8]), look: [lx - 0.3, 1.3, lz - 0.5], fov: 50,
  actors: [A('mLustig', lx, lz, { expr: 'smug', L: 'hip', R: { a: 70, e: 80 }, step: t * 3, stride: 8 }, t, { crop: true }), A('mButler', lx - 1.6, lz - 1.6, { expr: 'calm', L: 'down', R: 'lift' }, t, { crop: true }), lab('VICTOR LUSTIG', t - 0.15)] }; });
// 6.85 "shows a rich man a wooden box." study wide: rich man leans in, Lustig presents
shot(6.85, (t, d) => ({ preset: 'mstudy', mbox: BOX({ glow: 0.4 }), stacks: DESKP, cam: push(t, d, [MST + 1.6, 1.7, 2.3], [MST + 1.0, 1.6, 1.4]), look: [MST + 0.1, 1.15, -1.0], fov: 52, keep: [[BX, BY + 0.5, BZ]],
  actors: [LUS({ expr: 'smile', L: 'hip', R: 'reach', talk: true }, t), RICH({ expr: 'shock', L: 'belly', R: 'reach', tilt: -8, headTilt: -10 }, t)] }));
// 8.2 "He slides in one real hundred-dollar bill..." macro: the note slides into the slot
shot(8.2, (t, d) => { const k = ez((t - 0.25) / 1.2); return { preset: 'mstudy', mbox: BOX({ needle: 0.4 }), notes: [nb(0, 0.66 + 0.26 * (1 - k), -0.08, { rx: 0, ry: 0, rz: Math.PI / 2, s: 1 })], cam: push(t, d, [BX + 0.55, BY + 0.95, BZ + 0.55], [BX + 0.45, BY + 0.85, BZ + 0.45]), look: [BX, BY + 0.66, BZ - 0.08], fov: 42, minD: 0.3, actors: [lab('$100', t - 0.2, MGRN)] }; });
// 9.9 "...and waits six hours." the mantel clock races
shot(9.9, (t, d) => ({ preset: 'mstudy', mclock: 3 + Math.min(6, t * 7.5), cam: push(t, d, [MST - 4.35, 1.92, -0.42], [MST - 4.5, 1.92, -0.45]), look: [MST - 5.2, 1.9, -0.5], fov: 45, minD: 0.3, actors: [counter('HOURS', String(Math.min(6, Math.floor(t * 7.5))), t)] }));
// 10.75 the two men waiting: rich man dozing on his feet, Lustig cool
shot(10.75, (t, d) => ({ preset: 'mstudy', mbox: BOX({}), stacks: DESKP, cam: push(t, d, [MST + 0.6, 1.6, 1.4], [MST + 0.4, 1.6, 1.1]), look: [MST + 0.2, 1.3, -1.0], fov: 52,
  actors: [LUS({ expr: 'calm', L: 'hip', R: 'cross' }, t), RICH({ expr: 'snore', L: 'belly', R: 'belly', tilt: 10 + Math.sin(t * 3) * 3 }, t), bub('Zzz', t, MST + 1.35, 2.3, -0.1, 0.7)] }));
// 11.55 "The box opens." drawer slides out, needles jump, light floods out
shot(11.55, (t, d) => ({ preset: 'mstudy', mbox: BOX({ drawer: ez(t / 0.6) * 0.8, needle: 0.3 + ez(t / 0.4) * 1.2, jitter: 0.3, glow: ez(t / 0.6) * 1.6 }), notes: [nb(-0.03, 0.105, 0.2 + ez(t / 0.6) * 0.26, { rx: -1.48 }), nb(0.05, 0.115, 0.22 + ez(t / 0.6) * 0.26, { rx: -1.45, ry: 0.25 })], flash: t < 0.12 ? 0.3 : 0,
  cam: push(t, d, [BX + 0.4, BY + 0.62, BZ + 1.6], [BX + 0.32, BY + 0.55, BZ + 1.35]), look: [BX, BY + 0.22, BZ + 0.25], fov: 44, minD: 0.3 }));
// 12.35 "Out come TWO bills." two notes rise and spin toward camera
shot(12.35, (t, d) => { const k = eo(t / 0.7); return { preset: 'mstudy', mbox: BOX({ drawer: 0.8, glow: 1.2, needle: 1.4 }), notes: [nb(-0.12 - k * 0.12, 0.12 + k * 0.42, 0.5 + k * 0.25, { rx: -1.48 + k * 1.3, ry: k * 0.4, rz: Math.sin(t * 5) * 0.15 }), nb(0.12 + k * 0.12, 0.12 + k * 0.46, 0.5 + k * 0.25, { rx: -1.45 + k * 1.35, ry: -k * 0.4, rz: -Math.sin(t * 5) * 0.15 })],
  cam: [BX, BY + 0.55, BZ + 1.55], look: [BX, BY + 0.42, BZ + 0.4], fov: 42, minD: 0.3, actors: [popA('TWO!', t - 0.4, 0.3, MGRN)] }; });
// 13.35 "Both real." rich man holds one up to the lamp, monocle, check
shot(13.35, (t, d) => ({ preset: 'mstudy', mbox: BOX({ drawer: 0.8 }), stacks: DESKP, cam: push(t, d, [MST + 1.3, 1.9, 1.15], [MST + 1.15, 1.9, 0.95]), look: [MST + 0.95, 1.85, -0.15], fov: 45, minD: 0.6,
  actors: [RICH({ expr: 'joy', L: 'up', R: 'belly', headTilt: -8 }, t, { crop: true, props: [{ kind: 'cash', hand: 0, n: 1, band: false, s: 1.3, ang: 0.1 }] }), check(true, t - 0.25, 0.15)] }));
// 14.2 RICH: "I'll buy it! Name your price!" close, lip-synced, fanning cash
shot(14.2, (t, d) => ({ preset: 'mstudy', mbox: BOX({ drawer: 0.8 }), cam: push(t, d, [MST + 1.55, 1.95, 1.2], [MST + 1.4, 1.92, 0.9]), look: [MST + 0.95, 1.85, -0.15], fov: 44, minD: 0.6,
  actors: [RICH({ expr: lip(14.2 + t, 'yell'), L: { a: 150 + 15 * Math.sin(t * 9), e: 30 }, R: 'reach', headTilt: 6 * Math.sin(t * 6), sweat: true }, t, { crop: true, props: [{ kind: 'cash', hand: 0, n: 5, s: 1.3 }] })] }));
// 15.75 "Lustig says no." Lustig shakes his head, hand over the box
shot(15.75, (t, d) => ({ preset: 'mstudy', mbox: BOX({}), stacks: DESKP, cam: push(t, d, [MST - 0.1, 1.85, -0.2], [MST - 0.2, 1.85, -0.45]), look: [MST - 0.45, 1.75, -1.85], fov: 45, minD: 0.5,
  actors: [LUS({ expr: 'smug', L: 'hip', R: { a: 120 + 25 * Math.sin(t * 14), e: 20 }, headTilt: 10 * Math.sin(t * 9) }, t, { crop: true }), popA('NO.', t - 0.1, 0.25, MREDC)] }));
// 16.8 "So the rich man begs..." on his knees, hands together, tears
shot(16.8, (t, d) => ({ preset: 'mstudy', mbox: BOX({}), stacks: DESKP, cam: push(t, d, [MST + 2.4, 1.35, 1.9], [MST + 2.2, 1.3, 1.6]), look: [MST + 0.6, 1.0, -0.6], fov: 50, minD: 0.6,
  actors: [RICH({ expr: 'sob', L: { to: [0.05, -0.1] }, R: { to: [-0.05, -0.1] }, tears: true, tilt: -6 }, t, { crop: true, y: -0.55 }), LUS({ expr: 'smug', L: 'hip', R: 'cross' }, t, { crop: true })] }));
// 18.0 "and pays thousands." stacks of cash slam onto the desk one by one
shot(18.0, (t, d) => { const n = Math.min(9, 1 + Math.floor(t / 0.13)); const st = Array.from({ length: n }, (_, i) => { const ph = cl((t - i * 0.13) / 0.12); return nb(0.25 + (i % 3) * 0.34, 0.06 * Math.floor(i / 3) + (1 - ph) * 0.4, 0.35 + ((i * 7) % 3 - 1) * 0.05, { h: 0.06, ry: (i % 2 ? 0.2 : -0.15) }); });
  return { preset: 'mstudy', mbox: BOX({}), stacks: st, shake: (t % 0.13) < 0.04 ? 0.04 : 0, cam: push(t, d, [BX + 1.25, BY + 0.7, BZ + 1.2], [BX + 1.1, BY + 0.62, BZ + 1.05]), look: [BX + 0.45, BY + 0.1, BZ + 0.3], fov: 46, minD: 0.3, actors: [counter('PAID', '$' + (n * 5000).toLocaleString(), t, '#5ad870')] }; });
// 19.2 "Would you have bought it?" slow push on the box with both men behind, question to the viewer
shot(19.2, (t, d) => ({ preset: 'mstudy', mbox: BOX({ glow: 0.6 + 0.3 * Math.sin(t * 4) }), stacks: [nb(0.6, 0, 0.35, { h: 0.12 }), nb(0.95, 0, 0.3, { h: 0.18, ry: 0.2 })], cam: push(t, d, [BX + 0.1, BY + 0.75, BZ + 2.5], [BX + 0.05, BY + 0.65, BZ + 1.7]), look: [BX, BY + 0.45, BZ], fov: 50, minD: 0.4,
  actors: [LUS({ expr: 'smug', L: 'hip', R: 'point' }, t, { crop: true }), RICH({ expr: 'joy', L: 'belly', R: 'up' }, t, { crop: true }), hookT('WOULD YOU', 'BUY IT?', t)] }));
// 20.84 "Twelve hours later," night, the clock races to 12, rich man waiting alone
shot(20.84, (t, d) => ({ preset: 'mstudyn', mnight: 1, mclock: 9 + Math.min(12, t * 11), cam: push(t, d, [MST - 4.35, 1.92, -0.42], [MST - 4.5, 1.92, -0.45]), look: [MST - 5.2, 1.9, -0.5], fov: 45, minD: 0.3, actors: [counter('HOURS', String(Math.min(12, Math.floor(t * 11))), t)] }));
// 22.0 "the box prints only blank paper." macro: drawer opens on BLANK sheets
shot(22.0, (t, d) => ({ preset: 'mstudyn', mnight: 1, mbox: BOX({ drawer: ez(t / 0.4) * 0.8, needle: 0.1, pilot: 0.1 }), notes: [nb(-0.03, 0.105, 0.2 + ez(t / 0.4) * 0.26, { rx: -1.48, k: 'blank' }), nb(0.05, 0.115, 0.22 + ez(t / 0.4) * 0.26, { rx: -1.45, ry: 0.25, k: 'blank' }), nb(0.0, 0.125, 0.24 + ez(t / 0.4) * 0.26, { rx: -1.45, ry: -0.2, k: 'blank' })],
  cam: push(t, d, [BX + 0.3, BY + 0.62, BZ + 0.95], [BX + 0.22, BY + 0.55, BZ + 0.85]), look: [BX, BY + 0.12, BZ + 0.45], fov: 44, minD: 0.3, actors: [lab('BLANK!', t - 0.3, ['#ffffff', '#e8e8e8', '#8a8a8a'])] }));
// 22.8 rich man's face falls (night)
shot(22.8, (t, d) => ({ preset: 'mstudyn', mnight: 1, mbox: BOX({ drawer: 0.8 }), cam: push(t, d, [MST + 1.4, 1.9, 1.05], [MST + 1.3, 1.9, 0.9]), look: [MST + 0.95, 1.85, -0.15], fov: 44, minD: 0.6, shake: 0.02,
  actors: [RICH({ expr: 'terror', L: 'cheek', R: 'cheek', sweat: true }, t, { crop: true, props: [] })] }));
// 23.5 "And Lustig? Gone." his black tourer speeds off down the night drive
shot(23.5, (t, d) => ({ preset: 'mexon', mnight: 1, vcars: [{ name: 'black', x: MEX + 0.6, z: 10 + t * 10, ry: -Math.PI / 2, lights: 1, spin: t * 22 }], cam: push(t, d, [MEX - 2.0, 1.6, 4.5], [MEX - 1.6, 1.7, 6.0]), look: [MEX + 0.6, 1.0, 10 + t * 10], fov: 52, mb: [0, 0], shadowExt: 40,
  actors: [popA('GONE!', t - 0.75, 0.25, MREDC)] }));
// 25.22 "Most buyers were too ashamed to tell anyone." three rich men shushing, blushing
shot(25.22, (t, d) => ({ preset: 'mhotel', cam: push(t, d, [MHL - 0.6, 1.6, 5.6], [MHL - 0.6, 1.6, 5.2]), look: [MHL - 0.6, 1.4, 2.3], fov: 52,
  actors: [A('mRich', MHL - 0.6, 2.6, { expr: 'nervous', L: { to: [0.0, -0.02] }, R: 'belly', blush: true, sweat: true }, t), A('tycoon', MHL - 1.9, 2.3, { expr: 'nervous', L: 'cheek', R: { to: [0.0, -0.02] }, blush: true }, t), A('mayor', MHL + 0.7, 2.3, { expr: 'worried', L: { to: [0.0, -0.02] }, R: 'hip', blush: true }, t), popA('SHHH...', t - 0.4, 0.3, ['#ffffff', '#ffc8d8', '#c85a7a'])] }));
// 27.3 "But one wasn't." the sheriff slams through the saloon doors, furious
shot(27.3, (t, d) => ({ preset: 'wday', cam: push(t, d, [SX + 0.9, 1.5, 6.6], [SX + 0.75, 1.45, 5.6]), look: [SX - 0.1, 1.5, 0.5], fov: 50, shake: t < 0.2 ? 0.05 : 0,
  actors: [A('mSheriff', SX - 0.1, 2.2 + t * 0.9, { expr: 'rage', L: 'fist', R: 'fist', step: t * 3, stride: 12, tilt: 4 }, t), lab('ONE WASN\'T.', t - 0.25, MREDC)] }));
// 28.25 "A Texas sheriff." low angle hero, star glints
shot(28.25, (t, d) => ({ preset: 'wday', cam: push(t, d, [SX + 0.8, 0.9, 4.6], [SX + 0.7, 0.95, 4.2]), look: [SX - 0.1, 1.8, 2.8], fov: 48, minD: 0.8,
  actors: [A('mSheriff', SX - 0.1, 2.8, { expr: 'grit', L: 'hip', R: 'fist' }, t, { crop: true }), tagT('TEXAS', t - 0.1)] }));
// 29.35 "He hunted Lustig all the way..." the sheriff on the trail: map card, dotted line Texas -> Chicago
shot(29.35, (t, d) => ({ preset: 'wday', cam: push(t, d, [SX + 0.6, 1.6, 6.0], [SX + 0.4, 1.6, 5.6]), look: [SX - 0.1, 1.5, 2.0], fov: 50,
  actors: [A('mSheriff', SX - 0.1, 2.8 + t * 0.5, { expr: 'angry', L: 'fist', R: 'point', step: t * 3, stride: 10 }, t), hud((p) => { const g = p.g, k = eo(t * 4), q = cl((t - 0.2) / 0.8); g.save(); g.translate(300, 820); g.scale(k * 0.9, k * 0.9); g.fillStyle = '#efe2c0'; g.strokeStyle = '#5a3a1a'; g.lineWidth = 8; g.beginPath(); g.roundRect(-250, -230, 500, 380, 22); g.fill(); g.stroke();
    g.fillStyle = '#c8b488'; g.beginPath(); g.moveTo(-220, -170); g.lineTo(200, -190); g.lineTo(230, 40); g.lineTo(120, 110); g.lineTo(-40, 120); g.lineTo(-120, 60); g.lineTo(-230, 40); g.closePath(); g.fill(); g.strokeStyle = '#8a6a3a'; g.lineWidth = 3; g.stroke();
    const a = [-70, 70], b = [100, -110]; g.strokeStyle = '#c8222a'; g.lineWidth = 8; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(-30, -60, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q); g.stroke(); g.setLineDash([]);
    for (const [pt, s] of [[a, 'TEXAS'], [b, 'CHICAGO']]) { g.fillStyle = '#c8222a'; g.beginPath(); g.arc(pt[0], pt[1], 14, 0, 7); g.fill(); g.font = '900 34px Arial Black, Arial'; g.textAlign = 'center'; g.fillStyle = '#1a1414'; g.fillText(s, pt[0], pt[1] + (s === 'TEXAS' ? 52 : -26)); } g.restore(); }, 0.1, 0.36)] }));
// 30.45 "...to Chicago." the sheriff marches down a grand Chicago street, tourers rolling by
shot(30.45, (t, d) => ({ preset: 'town', vcars: [{ name: 'blue', x: TX0 - 30 + t * 9, z: -2.4, ry: 0, spin: t * 20 }, { name: 'cream', x: TX0 - 10, z: 2.6, ry: Math.PI }, { name: 'green', x: TX0 - 2, z: 2.6, ry: Math.PI }], cam: push(t, d, [TX0 - 9.6, 1.6, 2.6], [TX0 - 9.4, 1.6, 3.0]), look: [TX0 - 11.2, 1.5, 6.8], fov: 52,
  actors: [A('mSheriff', TX0 - 11.2, 6.9 - t * 0.3, { expr: 'rage', L: 'fist', R: 'fist', step: t * 3, stride: 12 }, t, { y: 0.18 }), tagT('CHICAGO', t)] }));
// 31.5 SHERIFF: "You cheated me, Lustig!" hotel lobby, lip-synced, pointing
shot(31.5, (t, d) => ({ preset: 'mhotel', cam: push(t, d, [MHL + 0.3, 1.85, 4.3], [MHL + 0.2, 1.85, 3.9]), look: [MHL - 0.6, 1.8, 2.0], fov: 46, minD: 0.6, shake: 0.015,
  actors: [A('mSheriff', MHL - 0.6, 2.0, { expr: lip(31.5 + t, 'yell'), L: 'fist', R: 'point', headTilt: 5 * Math.sin(t * 8), sweat: true }, t, { crop: true })] }));
// 33.0 "Lustig just smiled." calm, eyes closed smile
shot(33.0, (t, d) => ({ preset: 'mhotel', cam: push(t, d, [MHL + 1.5, 1.85, 3.7], [MHL + 1.4, 1.85, 3.4]), look: [MHL + 1.1, 1.8, 1.5], fov: 46, minD: 0.6,
  actors: [A('mLustig', MHL + 1.1, 1.5, { expr: 'smile', L: 'hip', R: 'cross', headTilt: -6 }, t, { crop: true })] }));
// 34.1 "Said the sheriff used it wrong..." Lustig taps the box on a lobby table, sheriff confused
shot(34.1, (t, d) => ({ preset: 'mhotel', mbox: { x: MHL + 0.25, y: 0.8, z: 1.3, ry: -0.2 }, cam: push(t, d, [MHL + 0.2, 1.4, 3.6], [MHL + 0.2, 1.4, 3.3]), look: [MHL + 0.2, 1.25, 1.5], fov: 52, keep: [[MHL + 0.25, 1.3, 1.3]],
  actors: [A('mLustig', MHL + 1.1, 1.4, { expr: 'smug', L: 'hip', R: 'point', talk: true }, t), A('mSheriff', MHL - 0.8, 1.7, { expr: 'dazed', L: 'temple', R: 'down' }, t), bub('WRONG WAY!', t - 0.2, MHL + 1.2, 2.2, 1.5, 1.2), qmark(t - 0.5, MHL - 0.5, 2.5, 1.9, 0.45)] }));
// 35.7 "and handed him a fat stack of cash" macro: stacks slide across the marble desk
shot(35.7, (t, d) => { const k = eo(t / 0.6); const X0 = MHL + 0.25, Z0 = 1.3; return { preset: 'mhotel', stacks: [{ x: X0 + 0.35 - k * 0.45, y: 0.805, z: Z0 + 0.05, h: 0.16, ry: 0.3 }, { x: X0 + 0.38 - k * 0.45, y: 0.965, z: Z0 + 0.07, h: 0.12, ry: 0.1 }], cam: push(t, d, [X0 - 0.3, 1.25, Z0 + 1.05], [X0 - 0.25, 1.2, Z0 + 0.9]), look: [X0 - 0.05, 0.92, Z0], fov: 44, minD: 0.3, actors: [counter('SORRY MONEY', '$' + Math.floor(k * 20000).toLocaleString(), t, '#5ad870')] }; });
// 36.9 "...to say sorry." sheriff's joy, hugging the stack
shot(36.9, (t, d) => ({ preset: 'mhotel', cam: push(t, d, [MHL + 0.2, 1.85, 4.0], [MHL + 0.1, 1.85, 3.7]), look: [MHL - 0.6, 1.8, 2.0], fov: 46, minD: 0.6,
  actors: [A('mSheriff', MHL - 0.6, 2.0, { expr: 'joy', L: 'belly', R: 'up', headTilt: 8, blush: true }, t, { crop: true, props: [{ kind: 'stackp', hand: 1, s: 1.3 }, { kind: 'cash', hand: 0, n: 4, s: 1.2 }] })] }));
// 38.2 "The sheriff walked away happy." Chicago street, whistling, fanning cash
shot(38.2, (t, d) => ({ preset: 'town', vcars: [{ name: 'cream', x: TX0 - 10, z: 2.6, ry: Math.PI }, { name: 'wine', x: TX0 - 24, z: 2.6, ry: Math.PI }], cam: push(t, d, [TX0 - 10.4 + t * 0.7, 1.7, 4.4], [TX0 - 10.0 + t * 0.7, 1.7, 4.6]), look: [TX0 - 11.2 + t * 0.7, 1.5, 6.9], fov: 52,
  actors: [A('mSheriff', TX0 - 11.2 + t * 0.7, 6.9, { expr: 'whistle', L: { a: 150 + 10 * Math.sin(t * 8), e: 30 }, R: 'belly', step: t * 3, stride: 10, headTilt: 6 * Math.sin(t * 4) }, t, { y: 0.18, props: [{ kind: 'cash', hand: 0, n: 5, s: 1.2 }] })] }));
// 39.6 "Big mistake." freeze on the note: record scratch, red ring
shot(39.6, (t, d) => ({ preset: 'mhotel', notes: [{ x: MHL - 0.2, y: 1.6, z: 3.2, rx: 0, ry: 0.15, rz: 0.08, s: 1.4, k: 'fake' }], cam: push(t, d, [MHL - 0.2, 1.62, 4.05], [MHL - 0.2, 1.62, 3.85]), look: [MHL - 0.2, 1.6, 3.2], fov: 44, minD: 0.3, shake: t < 0.15 ? 0.06 : 0, flash: t < 0.1 ? 0.4 : 0,
  actors: [hud((p) => { const g = p.g, k = eo(t * 5); g.save(); g.translate(300, 900); g.scale(k, k); g.strokeStyle = '#e8261a'; g.lineWidth = 12; g.beginPath(); g.ellipse(0, 0, 230, 120, -0.1, 0, Math.PI * 2 * cl(t * 3)); g.stroke(); g.restore(); }, 0.1, 0.36), popA('BIG MISTAKE', t - 0.2, 0.32, MREDC)] }));
// 41.18 "Weeks later, the sheriff was arrested..." two cops grab him on the street, cash flies
shot(41.18, (t, d) => ({ preset: 'town', notes: rain(14, t, TX0 - 11.2, 0.2, 6.8, 1.2, 'fake', 0.7), vcars: [{ name: 'black', x: TX0 - 5, z: 2.6, ry: Math.PI }], cam: push(t, d, [TX0 - 11.0, 1.65, 3.4], [TX0 - 11.1, 1.65, 3.8]), look: [TX0 - 11.2, 1.45, 7], fov: 52, shake: t < 0.2 ? 0.04 : 0,
  actors: [A('mSheriff', TX0 - 11.2, 6.9, { expr: 'scream', L: 'up', R: 'up', sweat: true, tilt: -6 }, t, { y: 0.18 }), A('mCop', TX0 - 12.3, 7.0, { expr: 'stern', L: 'reach', R: 'hip' }, t, { y: 0.18 }), A('mCop2', TX0 - 10.1, 7.0, { expr: 'angry', L: 'hip', R: 'reach' }, t, { y: 0.18 }), popA('ARRESTED!', t - 0.6, 0.3, MREDC)] }));
// 42.95 "for spending fake money." macro: real vs fake note side by side, FAKE stamp
shot(42.95, (t, d) => ({ preset: 'mhotel', notes: [{ x: MHL - 0.42, y: 1.6, z: 3.2, rx: 0, ry: 0.05, rz: 0.05, s: 1.0, k: 'real' }, { x: MHL + 0.02, y: 1.56, z: 3.22, rx: 0, ry: -0.05, rz: -0.06, s: 1.0, k: 'fake' }], cam: push(t, d, [MHL - 0.2, 1.62, 4.75], [MHL - 0.2, 1.62, 4.55]), look: [MHL - 0.2, 1.58, 3.2], fov: 44, minD: 0.3,
  actors: [hud((p) => { const g = p.g, k = cl((t - 0.5) * 6); if (k <= 0) return; g.save(); g.translate(380, 900); g.rotate(-0.25); g.scale(2.4 - 1.4 * k, 2.4 - 1.4 * k); g.globalAlpha = Math.min(1, k * 1.5); g.strokeStyle = '#d8221a'; g.lineWidth = 12; g.strokeRect(-140, -55, 280, 110); g.font = '900 82px Arial Black, Arial'; g.textAlign = 'center'; g.fillStyle = '#d8221a'; g.fillText('FAKE', 0, 30); g.restore(); }, 0.1, 0.36), popA('REAL vs FAKE', t, 0.3, MGRN)] }));
// 44.35 "Every bill Lustig gave him was counterfeit." sheriff sobbing in handcuffs, fake notes everywhere
shot(44.35, (t, d) => ({ preset: 'town', notes: rain(26, t, TX0 - 11.2, 0.0, 6.8, 1.6, 'fake', 0.5), vcars: [{ name: 'black', x: TX0 - 5, z: 2.6, ry: Math.PI }], cam: push(t, d, [TX0 - 10.8, 1.8, 4.4], [TX0 - 10.95, 1.8, 4.9]), look: [TX0 - 11.2, 1.7, 7], fov: 50, minD: 0.8,
  actors: [A('mSheriff', TX0 - 11.2, 6.9, { expr: 'sob', L: { to: [0.02, 0.05] }, R: { to: [-0.02, 0.05] }, tears: true }, t, { y: 0.18, crop: true }), A('mCop', TX0 - 12.2, 7.2, { expr: 'stern', L: 'hip', R: 'reach' }, t, { y: 0.18, crop: true }), lab('COUNTERFEIT!', t - 0.9, MREDC)] }));
// 46.9 "And the magic box?" the box alone under a spotlight, night study
shot(46.9, (t, d) => { const a = -0.6 + t * 0.35; return { preset: 'mstudyn', mnight: 1, mbox: BOX({ glow: 0.9, pilot: 2 }), cam: [BX + Math.sin(a) * 1.4, BY + 0.6, BZ + Math.cos(a) * 1.4], look: [BX, BY + 0.3, BZ], fov: 46, minD: 0.4, actors: [qmark(t - 0.3, BX + 0.45, BY + 0.85, BZ + 0.2, 0.45)] }; });
// 48.0 "Lustig hid real bills inside before every show." cut-away: secret compartment glows, Lustig winks
shot(48.0, (t, d) => ({ preset: 'mstudyn', mnight: 1, mbox: BOX({ cut: 1, secGlow: 0.08 + 0.05 * Math.sin(t * 8) }), cam: push(t, d, [BX + 0.55, BY + 0.55, BZ + 1.7], [BX + 0.45, BY + 0.5, BZ + 1.5]), look: [BX - 0.1, BY + 0.35, BZ - 0.1], fov: 46, minD: 0.3,
  actors: [A('mLustig', BX - 0.3, BZ - 0.75, { expr: 'mockWink', L: 'hip', R: 'reach' }, t, { crop: true, y: 0, s: 1 }), lab('SECRET STASH', t - 0.25, MGRN)] }));
// 49.4 Lustig loads the stash with a smirk (wider)
shot(49.4, (t, d) => ({ preset: 'mstudyn', mnight: 1, mbox: BOX({ cut: 1, secGlow: 0.3 }), stacks: [nb(-0.65, 0, 0.25, { h: 0.1 })], cam: push(t, d, [MST + 1.0, 1.7, 0.9], [MST + 0.8, 1.7, 0.6]), look: [MST - 0.1, 1.25, -1.2], fov: 50, keep: [[BX, BY + 0.4, BZ]],
  actors: [LUS({ expr: 'mock', L: 'hip', R: 'reach', headTilt: -6 }, t)] }));
// 50.7 "So the only thing it ever printed..." the drawer slides out slowly, one note rises
shot(50.7, (t, d) => { const k = ez(t / 1.2); return { preset: 'mstudyn', mnight: 1, mbox: BOX({ drawer: k * 0.8, glow: k * 1.2 }), notes: [nb(0, 0.12 + k * 0.42, 0.5 + k * 0.1, { rx: -1.48 + k * 1.45, rz: Math.sin(t * 3) * 0.06, k: 'fool', s: 1.15 })], cam: push(t, d, [BX, BY + 0.62, BZ + 1.7], [BX, BY + 0.58, BZ + 1.3]), look: [BX, BY + 0.45, BZ + 0.45], fov: 42, minD: 0.3 }; });
// 52.39 "was a fool." the FOOL note fills the frame; the rich man and the sheriff, two fools
shot(52.39, (t, d) => ({ preset: 'mstudyn', mnight: 1, mbox: BOX({ drawer: 0.8, glow: 0.8 }), notes: [nb(0, 0.54, 0.6, { rx: -0.03, k: 'fool', s: 1.15 })], cam: push(t, d, [BX, BY + 0.55, BZ + 1.2], [BX, BY + 0.55, BZ + 1.05]), look: [BX, BY + 0.54, BZ + 0.6], fov: 42, minD: 0.3, actors: [popA('FOOL!', t - 0.2, 0.32, ['#fff6a0', '#ffd21a', '#e88a00'])] }));
// 53.27 "And it all started with four words..." day again: pull back to the hook framing (loops into 0.0)
shot(53.27, (t, d) => { const a = 0.85 - ez(t / d) * 0.3; return { preset: 'mstudy', mbox: BOX({ drawer: 0.7, glow: 1.0 + t * 0.2, needle: 1.0, jitter: 0.2 }), notes: [...spout(10, t), nb(-0.02, 0.1, 0.55, { rx: -1.45 }), nb(0.06, 0.11, 0.6, { rx: -1.4, ry: 0.3 })], cam: [BX + Math.sin(a) * (2.3 - ez(t / d) * 0.75), BY + 0.65 - ez(t / d) * 0.03, BZ + Math.cos(a) * (2.3 - ez(t / d) * 0.75)], look: [BX, BY + 0.5, BZ], fov: 50, minD: 0.4,
  actors: [LUS({ expr: 'smug', L: 'hip', R: 'point' }, t, { crop: true })] }; });
