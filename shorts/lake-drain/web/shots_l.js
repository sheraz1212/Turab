// Lake Drain (Lake Peigneur 1980) — 68.5 s. Hook: the lake spinning + big text + place/year tag.
const LK = 60000, XS = 62000, MN = 64000, HX = MN + 20, MH = 22, FLR = 8.23;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const boatS = (x, z, ry, t, k = 1) => ({ x: LK + x, y: 0.3 + Math.sin(t * 2.2) * 0.04 * k, z, ry, rz: Math.sin(t * 1.7) * 0.03 * k, rx: Math.sin(t * 2.6) * 0.02 * k });
const bp = (B, lx, ly, lz) => [B.x + Math.cos(B.ry) * lx + Math.sin(B.ry) * lz, (B.y || 0) + ly, B.z - Math.sin(B.ry) * lx + Math.cos(B.ry) * lz];
const toC = (x, z) => Math.atan2(z, -x); // boat ry so that the bow (+x) points at the lake centre from (x,z)
// full-body characters standing on the boat deck (no half cards)
const inBoat = (B, who, lx, lz, o, t, h = 0, s = 0.9) => { const p = bp(B, lx, -0.1, lz); return J(who, p[0], p[1], p[2], o, [], t, { s, blob: false }); };
const hookT = (l1, l2, t) => hud((p) => { const g = p.g, k = eo(t * 6); g.save(); g.translate(300, 150); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); g.textAlign = 'center'; g.lineJoin = 'round';
  for (const [s, y, sz, c] of [[l1, -40, 72, '#ffffff'], [l2, 36, 50, '#ffd21a']]) { g.font = `900 ${sz}px Arial Black, Arial`; g.lineWidth = 22; g.strokeStyle = '#120c08'; g.strokeText(s, 0, y); g.fillStyle = c; g.fillText(s, 0, y); } g.restore(); }, -0.3, 0.36);
const tagT = (s, t) => hud((p) => { const g = p.g, k = eo(t * 5); g.save(); g.translate(300, 300); g.scale(k, k); g.font = '900 40px Arial Black, Arial'; const w = g.measureText(s).width + 50; g.fillStyle = 'rgba(14,16,22,.82)'; g.beginPath(); g.roundRect(-w / 2, -34, w, 68, 14); g.fill(); g.strokeStyle = '#ffd21a'; g.lineWidth = 5; g.stroke(); g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText(s, 0, 14); g.restore(); }, -0.3, 0.36);
const lab = (s, t, col) => popA(s, t, -0.45, col);
// lip-sync from the real voice track: level 0 closed, 1 half open, 2 wide open
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
const BLUE = ['#d8f4ff', '#5ac8ff', '#1a6ab8'];
const flowEm = (p, v, n = 40, extra = {}) => ({ p, v, n, life: 1.2, size: 0.8, spread: [0.6, 0.6, 0.6], ...extra });
// barges circling into the drain: index i, swirl phase u (0..1 progress), returns state
const bargeOrbit = (i, u) => { const a = i * 0.57 + u * 6.5, r = Math.max(0, 70 - u * 70 + (i % 3) * 8); const sink = Math.max(0, u * 1.4 - 0.6) * 25; return { x: LK + Math.cos(a) * r, y: -sink - (r < 20 ? (20 - r) * 0.8 : 0), z: Math.sin(a) * r, ry: -a - 1.4, rz: Math.min(0.5, u * 0.4), rx: 0.05 * i % 0.2 }; };
const bargesAt = (u, n = 11) => Array.from({ length: n }, (_, i) => bargeOrbit(i, u));
const calmBarges = () => Array.from({ length: 11 }, (_, i) => ({ x: LK - 40 - (i % 4) * 22, y: 0.1, z: 38 + Math.floor(i / 4) * 9, ry: 0.05 }));
const rigF = (lx, lz) => [LK + lx, FLR, lz];

// ===== 0.0 HOOK: the lake spinning behind the fisherman's boat =====
const B0x = 26, B0z = 48;
shot(0.0, (t, d) => { const B = boatS(B0x, B0z, toC(B0x, B0z), t); return { preset: 'lday', swirl: 0.55, spinRate: 1.3, boat: B, flash: flashIn(t) * 0.5, shake: 0.03, cam: push(t, d, [LK + B0x + 4, 7, B0z + 13], [LK + B0x + 3, 6, B0z + 11]), look: [LK + 2, -2, 6], fov: 52, shadowExt: 40, rig: { tb: 22 }, barges: calmBarges(),
  actors: [inBoat(B, 'lFisher', -1.4, 0.1, { expr: 'terror', L: 'up', R: 'point', sweat: true }, t), inBoat(B, 'lNephew', 1.0, 0, { expr: 'scream', L: 'cheek', R: 'cheek' }, t, 0, 0.75), hookT('THE LAKE', 'STARTED TO SPIN', t), tagT('LOUISIANA, 1980', t)] }; });
// 1.6 top-down: spiral foam rotating, tiny boat, rig in the middle
shot(1.6, (t, d) => ({ preset: 'lday', swirl: 0.6, spinRate: 1.3, boat: boatS(B0x, B0z, toC(B0x, B0z), t), rig: { tb: 22 }, barges: calmBarges(), cam: push(t, d, [LK + 10, 150, 60], [LK + 6, 120, 45]), look: [LK, 0, 0], fov: 50, shadowExt: 160, actors: [tagT('LOUISIANA, 1980', t + 2)] }));
// 3.0 fisherman close: "Wait... why is the water moving?"
shot(3.0, (t, d) => { const B = boatS(B0x, B0z, toC(B0x, B0z), t); const f = bp(B, -1.4, 0, 0.1); return { preset: 'lday', swirl: 0.6, boat: B, rig: { tb: 22 }, barges: calmBarges(), cam: push(t, d, bp(B, 1.9, 1.7, 1.3), bp(B, 1.4, 1.6, 0.9)), look: [f[0], 1.0, f[2]], fov: 46, minD: 1.2,
  actors: [inBoat(B, 'lFisher', -1.4, 0.1, { expr: lip(3.0 + t, 'shock'), L: { a: 60 + 25 * Math.sin(t * 6), e: 50 }, R: 'point', sweat: true, headTilt: -6 + 4 * Math.sin(t * 5) }, t), qmark(t, f[0] + 0.6, 2.1, f[2] + 0.4, 0.4)] }; });
// 5.3 establishing: calm Lake Peigneur, cypress, rig in the middle (flashback, calm)
shot(5.3, (t, d) => ({ preset: 'lday', swirl: 0, rig: { tb: 22 }, barges: calmBarges(), boat: boatS(40, 120, 2.4, t, 0.3), cam: push(t, d, [LK + 120, 14, 150], [LK + 105, 12, 130]), look: [LK, 4, 0], fov: 50, shadowExt: 120, actors: [lab('LAKE PEIGNEUR', t)] }));
// 7.6 "only ten feet deep": waterline view, depth pole
shot(7.6, (t, d) => ({ preset: 'lday', swirl: 0, rig: { tb: 22 }, boat: boatS(40, 120, 2.4, t, 0.3), cam: push(t, d, [LK + 46, 1.2, 128], [LK + 45, 0.9, 126]), look: [LK + 38, 1.0, 118], fov: 50, actors: [inBoat(boatS(40, 120, 2.4, t, 0.3), 'lNephew', 0.5, 0, { expr: 'mock', L: 'up', R: 'down' }, t, 0, 0.75), lab('ONLY 10 FT DEEP', t)] }));
// 8.6 quiet, boring: fisherman yawning, bobber
shot(8.6, (t, d) => { const B = boatS(40, 120, 2.4, t, 0.3); const f = bp(B, -1.4, 0, 0); return { preset: 'lday', swirl: 0, boat: B, rig: { tb: 22 }, cam: push(t, d, bp(B, 1.9, 1.7, 1.3), bp(B, 1.5, 1.6, 0.9)), look: [f[0], 1.0, f[2]], fov: 46, minD: 1.2,
  actors: [inBoat(B, 'lFisher', -1.4, 0, { expr: t < 1.1 ? 'sleep' : 'eyeroll', L: { a: 30, e: 30 }, R: 'up' }, t), inBoat(B, 'lNephew', 0.7, 0, { expr: 'eyeroll', L: 'cheek', R: 'down' }, t, 0, 0.75)] }; });
// 10.9 the rig: hero low angle from the water
shot(10.9, (t, d) => ({ preset: 'lday', swirl: 0, rig: { tb: 24 - t * 0.5 }, barges: calmBarges(), cam: push(t, d, [LK + 34, 1.5, 32], [LK + 28, 2.5, 26]), look: [LK, 18, 0], fov: 55, shadowExt: 60, actors: [lab('OIL RIG', t)] }));
// 12.9 rig floor: crew joking, nobody knows
shot(12.9, (t, d) => ({ preset: 'lday', swirl: 0, rig: { tb: 20 }, cam: push(t, d, [LK + 2.6, 10.1, 8.2], [LK + 2.2, 10.0, 7.4]), look: [LK - 0.4, 9.4, 2.6], fov: 50, minD: 1.2,
  actors: [A('lDriller', ...rigF(-2.4, 3.4).filter((_, i) => i !== 1), { expr: 'laugh', L: 'belly', R: 'lever', tilt: 6 }, t, { y: FLR }), A('lBoss', LK + 1.8, 3.6, { expr: 'smug', L: 'hip', R: 'thumb' }, t, { y: FLR }), A('lRough', LK - 0.8, 1.2, { expr: 'grin', L: 'lift', R: 'lift' }, t, { y: FLR })] }));
// 14.5 1300 ft below: cross-section, camera tilts down the drill pipe
shot(14.5, (t, d) => ({ preset: 'lxs', cam: push(t, d, [XS, -2, 60], [XS, -38, 70]), look: L3([XS, -12, 0], [XS, -50, 0], ez(t / d)), fov: 55, xsPipe: 1, actors: [counter('FEET BELOW', `${Math.round(cl(t / 1.2) * 1300).toLocaleString()}`, t)] }));
// 16.1 55 miners at work
shot(16.1, (t, d) => ({ preset: 'lmine', cam: push(t, d, [HX - 2, 1.7, 14], [HX - 2, 1.8, 11]), look: [HX - 3, 1.4, 0], fov: 50,
  actors: [A('lMiner', HX - 5, 4, { expr: 'grin', ...{ step: t * 3, stride: 9 }, L: 'lift', R: 'wave' }, t), A('lMiner2', HX - 1.5, 2, { expr: 'laugh', L: 'belly', R: 'point' }, t), A('lMiner3', HX + 2, 3.5, { expr: 'smile', step: t * 3, stride: 9 }, t), lab('55 MINERS', t)] }));
// 18.0 giant salt mine: wide
shot(18.0, (t, d) => ({ preset: 'lmine', cam: push(t, d, [MN + 20, 9, 150], [MN + 20, 8, 120]), look: [MN + 20, 6, 0], fov: 60, shadowExt: 60, actors: [lab('SALT MINE', t)] }));
// 19.1 drill jammed: rotary table macro, shake
shot(19.1, (t, d) => ({ preset: 'lday', rig: { tb: 20, spin: Math.max(0, 1 - t * 1.2) }, shake: 0.05 * cl(t * 2), cam: push(t, d, [LK + 2.6, 10.2, 2.4], [LK + 2.0, 9.8, 1.8]), look: [LK, 8.4, 0], fov: 50, minD: 0.6, emit: [{ p: [LK + 0.6, 8.6, 0.3], v: [1.5, 2.5, 1.5], n: 30, life: 0.5, size: 0.08, col: '#ffcf6a', g: -6, spread: [2, 1.5, 2] }], actors: [lab('JAMMED!', t, RED)] }));
// 20.3 DRILLER "Boss! She's stuck..."
shot(20.3, (t, d) => ({ preset: 'lday', rig: { tb: 20, spin: 0 }, shake: 0.03, cam: push(t, d, [LK - 0.2, 10.0, 6.6], [LK - 0.6, 9.9, 6.1]), look: [LK - 2.4, 9.6, 3.4], fov: 46, minD: 1.2,
  actors: [A('lDriller', LK - 2.4, 3.4, { expr: lip(20.3 + t, 'yell', 'frown'), L: 'lever', R: { a: 70 + 30 * Math.sin(t * 7), e: 30 }, sweat: true, tilt: -5 + 3 * Math.sin(t * 6) }, t, { y: FLR })] }));
// 21.6 "...the rig is tilting!" dutch angle
shot(21.6, (t, d) => ({ preset: 'lday', rig: { tb: 20, spin: 0, rz: 0.08 * ez(t / d) }, roll: 8, shake: 0.06, cam: push(t, d, [LK + 4.6, 10.2, 7.6], [LK + 4.0, 10.1, 7.0]), look: [LK + 0.6, 9.5, 3.6], fov: 50, minD: 1.2,
  actors: [A('lBoss', LK + 1.6, 3.2, { expr: 'terror', L: 'up', R: 'up', sweat: true, tilt: 10 }, t, { y: FLR }), A('lDriller', LK - 0.4, 4.4, { expr: lip(21.6 + t, 'yell', 'frown'), L: 'point', R: 'up', sweat: true, tilt: 8 }, t, { y: FLR }), lab('TILTING!', t, RED)] }));
// 22.7 bit punches through the mine roof
shot(22.7, (t, d) => ({ preset: 'lmine', bit: { y: 3 - ez(t / 0.6) * 4.5, spin: 10 }, debris: t - 0.2, shake: 0.08 * cl(1 - t), cam: push(t, d, [HX + 4.5, 15.5, 6], [HX + 3.8, 15, 5]), look: [HX, 20, 0], fov: 55, minD: 0.6, flash: cl(1 - Math.abs(t - 0.5) * 6) * 0.3 }));
// 24.1 miners look up at the hole
shot(24.1, (t, d) => ({ preset: 'lmine', bit: { y: -1.5, spin: 6 }, debris: t + 1.2, cam: push(t, d, [HX + 1, 0.9, 10], [HX + 1, 0.8, 8.6]), look: [HX, 9, 1], fov: 60,
  actors: [A('lMiner', HX - 2, 3, { expr: 'shock', L: 'up', R: 'point', headTilt: -10 }, t), A('lMiner3', HX + 2.4, 3.4, { expr: 'terror', L: 'cheek', R: 'cheek', sweat: true }, t)] }));
// 25.7 cross-section: the lake finds the hole
shot(25.7, (t, d) => ({ preset: 'lxs', xsFlow: cl(t / 1.3), cam: push(t, d, [XS + 8, -18, 58], [XS + 5, -28, 52]), look: [XS, -30, 0], fov: 55, actors: [arrowHud(t, 'THE WHOLE LAKE', -0.1)] }));
// 27.4 MINER "Water! Run! Everybody out!"
shot(27.4, (t, d) => ({ preset: 'lmine', jet: cl(t / 0.4), mineWater: 0.2 + t * 0.15, hole: true, shake: 0.05, cam: push(t, d, [HX - 1.2, 1.75, 7.6], [HX - 1.3, 1.7, 6.6]), look: [HX - 1.4, 1.6, 4.4], fov: 50, minD: 1.2,
  emit: [{ p: [HX, 0.5, 0], v: [0, 6, 0], spread: [5, 3, 5], n: 70, life: 0.9, size: 1.2 }],
  actors: [A('lMiner2', HX - 1.4, 4.4, { expr: lip(27.4 + t, 'scream', 'frown'), L: 'up', R: 'point', sweat: true, step: t * 6, stride: 14, tilt: -8 }, t)] }));
// 29.1 flood roars through the tunnels
shot(29.1, (t, d) => ({ preset: 'lmine', mineWater: 0.6 + t * 0.3, flowX: -0.5, wave: { x: MN + 90 - t * 26, z: 20, h: 6 + t, len: 7, ry: 0 }, cam: push(t, d, [MN + 20, 2.5, 20], [MN + 22, 2.8, 20]), look: [MN + 60, 3, 20], fov: 58, shake: 0.05,
  emit: [{ p: [MN + 90 - t * 26 - 3, 8 + t, 20], v: [-8, 4, 0], spread: [3, 3, 8], n: 90, life: 1, size: 2.2, box: [2, 2, 18] }],
  actors: [A('lMiner3', MN + 30, 21, { expr: 'scream', step: t * 7, stride: 16, L: 'up', R: 'up', sweat: true }, t), A('lMiner', MN + 33, 18.5, { expr: 'terror', step: t * 7 + 1, stride: 16, L: 'up', R: 'fist' }, t)] }));
// 31.7 up above, the water begins to swirl
shot(31.7, (t, d) => ({ preset: 'lday', swirl: 0.25 + t * 0.15, rig: { tb: 20, spin: 0 }, barges: calmBarges(), cam: push(t, d, [LK + 70, 60, 70], [LK + 55, 52, 55]), look: [LK, 0, 0], fov: 50, shadowExt: 90 }));
// 33.6 faster: low angle near the funnel
shot(33.6, (t, d) => ({ preset: 'lday', swirl: 0.6 + t * 0.15, spinRate: 1.5, rig: { tb: 20, spin: 0, rz: 0.1, y: -1 }, barges: bargesAt(0.05 + t * 0.05), cam: push(t, d, [LK + 40, 6, 30], [LK + 34, 5, 24]), look: [LK, -4, 0], fov: 55, shadowExt: 60, actors: [lab('FASTER', t, RED)] }));
// 34.7 ...and faster: high over the deep funnel
shot(34.7, (t, d) => ({ preset: 'lday', swirl: 0.85 + t * 0.1, spinRate: 2.0, rig: { tb: 20, spin: 0, rz: 0.2, y: -3 }, barges: bargesAt(0.12 + t * 0.05), cam: push(t, d, [LK + 30, 34, 26], [LK + 24, 30, 20]), look: [LK, -10, 0], fov: 55, shadowExt: 60, roll: -6 }));
// 35.9 the rig is sucked under
shot(35.9, (t, d) => ({ preset: 'lday', swirl: 1, spinRate: 2.0, rig: { tb: 20, spin: 0, rz: 0.25 + t * 0.5, y: -4 - t * 14, ry: t * 0.8 }, barges: bargesAt(0.18 + t * 0.04), shake: 0.08, cam: push(t, d, [LK + 46, 12, 34], [LK + 40, 10, 30]), look: [LK, 0, 0], fov: 55, shadowExt: 60,
  emit: [{ p: [LK, -2, 0], v: [0, 6, 0], spread: [8, 3, 8], n: 80, life: 1.2, size: 3, box: [20, 2, 20] }], actors: [lab('SUCKED UNDER', t, RED)] }));
// 37.0 eleven barges
shot(37.0, (t, d) => ({ preset: 'lday', swirl: 1, spinRate: 2.0, rig: { hide: true }, barges: bargesAt(0.25 + t * 0.22), cam: push(t, d, [LK + 60, 40, 60], [LK + 50, 36, 50]), look: [LK, -6, 0], fov: 55, shadowExt: 90, actors: [counter('BARGES', `${Math.min(11, Math.floor(t * 9) + 1)}`, t, '#ffd21a', 0.05)] }));
// 38.3 trees and acres of land slide in
shot(38.3, (t, d) => { const u = ez(t / d); const a = 0.9 - u * 1.6, r = 60 - u * 50; return { preset: 'lday', swirl: 1, spinRate: 2, rig: { hide: true }, barges: bargesAt(0.6 + t * 0.15).slice(0, 4), chunk: { x: LK + Math.cos(a) * r, y: -u * u * 22, z: Math.sin(a) * r, ry: u * 2, rz: u * 0.5, rx: u * 0.3 },
  cam: push(t, d, [LK + 70, 26, 70], [LK + 60, 22, 58]), look: [LK + Math.cos(a) * r * 0.8, -3, Math.sin(a) * r * 0.8], fov: 55, shadowExt: 80, actors: [lab('ACRES OF LAND', t)] }; });
// 40.6 biggest drain on Earth: extreme top-down
shot(40.6, (t, d) => ({ preset: 'lday', swirl: 1, spinRate: 2, rig: { hide: true }, lakeY: -t * 0.6, cam: push(t, d, [LK + 5, 260, 40], [LK + 4, 300, 46]), look: [LK, 0, 0], fov: 55, shadowExt: 250, actors: [lab('BIGGEST DRAIN!', t, RED)] }));
// 41.9 fisherman spins the boat around
shot(41.9, (t, d) => { const bx = 30 + t * 4, bz = 70 + t * 10, B = { ...boatS(bx, bz, toC(bx, bz) + Math.PI * ez(t / 0.8), t, 3), }; B.boat = 1; const f = bp(B, -1.4, 0, 0); return { preset: 'lday', swirl: 1, spinRate: 2, rig: { hide: true }, boat: { ...B, steer: 0.5, prop: 80 }, cam: bp(B, 2.2, 1.5, 1.4), look: [f[0], 0.9, f[2]], fov: 52, minD: 1.2, shake: 0.03,
  emit: [{ p: bp(B, -2.6, 0, 0), v: [0, 2, 0], spread: [1.5, 1, 1.5], n: 40, life: 0.7, size: 0.6 }],
  actors: [inBoat(B, 'lFisher', -1.4, 0, { expr: 'grit', L: 'lever', R: 'fist', sweat: true }, t), inBoat(B, 'lNephew', 0.9, 0, { expr: 'terror', L: 'up', R: 'up' }, t, 0, 0.75)] }; });
// 43.3 barely made it to shore: boat slams the pier bank
shot(43.3, (t, d) => { const u = ez(cl(t / 0.9)); const B = boatS(50, 150 + u * 12, Math.PI / 2 * -1, t, 2); return { preset: 'lday', swirl: 1, spinRate: 2, rig: { hide: true }, boat: B, shake: u > 0.95 ? 0.1 : 0.02, cam: push(t, d, [LK + 58, 3, 176], [LK + 56, 2.6, 174]), look: [LK + 50, 1, 160], fov: 55,
  emit: [{ p: [B.x, 0.2, B.z + 2], v: [0, 3, 2], spread: [2, 1, 1], n: 40, life: 0.8, size: 0.8 }],
  actors: [A('lFisher', LK + 48.5, 166 + u * 2, { expr: 'terror', L: 'up', R: 'reach', step: t * 6, stride: 14, sweat: true }, t, { y: lerp(0.3, 1.0, u) }), A('lNephew', LK + 51.5, 167 + u * 2, { expr: 'scream', L: 'up', R: 'up', step: t * 6 + 1, stride: 14 }, t, { y: lerp(0.3, 1.0, u), s: 0.8 })] }; });
// 45.0 the strangest part was still coming
shot(45.0, (t, d) => ({ preset: 'lday', swirl: 0.8, spinRate: 2, lakeY: -1.5, rig: { hide: true }, cam: push(t, d, [LK + 50, 2.6, 180], [LK + 50, 2.5, 178.5]), look: [LK + 50, 1.9, 170], fov: 46, minD: 1.2,
  actors: [A('lFisher', LK + 49.3, 172, { expr: 'worried', L: 'temple', R: 'down', sweat: true }, t, { y: 1.2 }), A('lNephew', LK + 51, 172.5, { expr: 'nervous', L: 'cheek', R: 'down' }, t, { y: 1.2, s: 0.8 }), qmark(t, LK + 51.6, 3.6, 172, 0.5)] }));
// 46.6 in three hours the lake was gone
shot(46.6, (t, d) => ({ preset: 'lday', swirl: 0.2, crater: 1, lakeY: -52, rig: { hide: true }, cam: push(t, d, [LK + 140, 70, 160], [LK + 120, 62, 140]), look: [LK, -30, 0], fov: 55, shadowExt: 200, flash: flashIn(t) * 0.7, actors: t < 0.9 ? [counter('TIME', `${Math.min(3, Math.floor(t * 3) + 1)} HRS`, t, '#ffd21a', 0.05)] : [lab('GONE!', t - 0.9, RED)] }));
// 48.3 canal runs backwards
shot(48.3, (t, d) => { const ca = Math.cos(-0.36), sa = Math.sin(-0.36); const p = (r, y = 0) => [LK + ca * r, y, sa * r]; return { preset: 'lday', crater: 1, lakeY: -52, rig: { hide: true }, fall: 1, canalFlow: 0.6, cam: push(t, d, p(205, 7).map((v, i) => v + (i === 2 ? 14 : 0)), p(190, 6).map((v, i) => v + (i === 2 ? 12 : 0))), look: p(150, -2), fov: 55, shadowExt: 60, actors: [lab('BACKWARDS!', t)] }; });
// 50.0 waterfall 15 stories into the empty crater (low angle from the crater floor)
shot(50.0, (t, d) => { const ca = Math.cos(-0.36), sa = Math.sin(-0.36); const p = (r, y = 0, off = 0) => [LK + ca * r - sa * off, y, sa * r + ca * off]; return { preset: 'lday', crater: 1, lakeY: -52, rig: { hide: true }, fall: 1, canalFlow: 0.6, cam: push(t, d, p(95, -44, 18), p(100, -40, 15)), look: p(150, -18), fov: 60, shadowExt: 80,
  emit: [{ p: p(141, -46), v: [0, 4, 0], spread: [5, 3, 5], n: 90, life: 1.6, size: 4, box: [10, 1, 10], g: -1 }], actors: [lab('15 STORIES TALL', t)] }; });
// 52.8 the 55 miners trapped below: water rising at the shaft
shot(52.8, (t, d) => ({ preset: 'lmine', mineWater: 0.4 + t * 0.2, flowX: 0.1, cam: push(t, d, [MN - 14, 2.0, -8], [MN - 15, 2.0, -10]), look: [MN - 20, 2.0, -19], fov: 52, minD: 1.2,
  actors: [A('lMiner', MN - 21.2, -20, { expr: 'worried', L: 'up', R: 'down', sweat: true }, t, { y: 0.2 }), A('lMiner2', MN - 19.2, -20, { expr: 'nervous', L: 'cheek', R: 'temple' }, t, { y: 0.2 }), A('lMiner3', MN - 20.2, -21.4, { expr: 'pained', L: 'up', R: 'up' }, t, { y: 0.2, s: 0.95 }), lab('TRAPPED?', t)] }));
// 54.8 every single one made it out alive (surface shaft house, daylight)
shot(54.8, (t, d) => { const sx = LK - 190, sz = -175 + 4.5, gy = 12.3; return { preset: 'lday', crater: 1, lakeY: -52, rig: { hide: true }, cam: push(t, d, [sx + 3, gy + 1.8, sz + 8], [sx + 2.4, gy + 1.7, sz + 7]), look: [sx, gy + 1.4, sz], fov: 50, minD: 1.2,
  actors: [A('lMiner', sx - 1.8, sz + 1.5, { expr: 'joy', L: 'up', R: 'up', step: t * 3, stride: 9 }, t, { y: gy }), A('lMiner2', sx + 0.4, sz + 1.0, { expr: 'laugh', L: 'up', R: 'fist' }, t, { y: gy }), A('lMiner3', sx + 2.3, sz + 1.6, { expr: 'relief', L: 'cheek', R: 'wave', tears: true }, t, { y: gy }), counter('SAFE', `${Math.min(55, Math.floor(t * 50) + 1)}/55`, t, '#6ad83a', 0.05)] }; });
// 56.6 two days later (lake refilled, calm)
shot(56.6, (t, d) => ({ preset: 'lday', swirl: 0, crater: 1, lakeY: -0.3, rig: { hide: true }, cam: push(t, d, [LK + 120, 30, 120], [LK + 110, 28, 110]), look: [LK, 0, 0], fov: 52, shadowExt: 150, flash: flashIn(t) * 0.6, actors: [tagT('2 DAYS LATER', t)] }));
// 57.4 barge shoots up like a cork
shot(57.4, (t, d) => { const u = t - 0.15; const y = u < 0 ? -12 : -12 + 22 * u - 18 * u * u; return { preset: 'lday', swirl: 0, crater: 1, lakeY: -0.3, rig: { hide: true }, barges: [{ x: LK + 10, y: Math.max(y, -0.2 + (u > 1.1 ? Math.sin(u * 6) * 0.4 * Math.exp(-(u - 1.1) * 2) : 0)) , z: 8, ry: 0.4, rz: Math.max(0, 0.6 - u * 0.5), rx: 0.2 }], shake: u > 0 && u < 0.4 ? 0.1 : 0,
  cam: push(t, d, [LK + 36, 3, 30], [LK + 32, 2.6, 26]), look: [LK + 10, 3, 8], fov: 55, shadowExt: 50, emit: u > 0 ? [{ p: [LK + 10, 0, 8], v: [0, 14, 0], spread: [6, 4, 6], n: 140, life: 1.3, size: 2.6, box: [14, 1, 5], t0: -0.15 }] : [], actors: [lab('LIKE CORKS!', t)] }; });
// 59.0 another barge pops; fisherman on the shore
shot(59.0, (t, d) => { const u = t - 0.1; const y = u < 0 ? -12 : Math.max(-0.2, -12 + 22 * u - 18 * u * u); return { preset: 'lday', crater: 1, lakeY: -0.3, rig: { hide: true }, barges: [{ x: LK + 10, y: 0.1, z: 8, ry: 0.4 }, { x: LK + 32, y, z: 120, ry: -0.3, rz: Math.max(0, 0.6 - u * 0.6) }], cam: push(t, d, [LK + 54, 2.8, 186], [LK + 53.5, 2.7, 184.5]), look: [LK + 44, 1.5, 165], fov: 52,
  emit: u > 0 ? [{ p: [LK + 32, 0, 120], v: [0, 12, 0], spread: [6, 4, 6], n: 100, life: 1.2, size: 2.5, box: [14, 1, 5] }] : [], actors: [A('lFisher', LK + 50.5, 176, { expr: 'shock', L: 'temple', R: 'point' }, t, { y: 1.2 }), A('lNephew', LK + 52.2, 176.6, { expr: 'joy', L: 'up', R: 'point' }, t, { y: 1.2, s: 0.8 })] }; });
// 60.0 refilled... now 1300 ft deep (cross-section)
shot(60.0, (t, d) => ({ preset: 'lxs', xsDeep: cl(t / 0.8), xsRig: { hide: true }, xsPipe: 0, xsFlood: 1, cam: push(t, d, [XS, -10, 62], [XS, -30, 70]), look: [XS, -30, 0], fov: 55, actors: [counter('FEET DEEP', '1,300', t, '#5ac8ff', 0.05)] }));
// 63.0 the fisherman fishing again at sunset
shot(63.0, (t, d) => { const B = boatS(30, 90, 2.0, t, 0.3); const f = bp(B, -1.4, 0, 0); return { preset: 'ldusk', swirl: 0, crater: 1, lakeY: -0.3, rig: { hide: true }, boat: B, cam: push(t, d, bp(B, 2.8, 1.5, 1.4), bp(B, 2.0, 1.35, 0.9)), look: [f[0], 1.1, f[2]], fov: 50, minD: 1.2,
  actors: [inBoat(B, 'lFisher', -1.4, 0, { expr: 'calm', L: { a: 40, e: 40 }, R: 'up' }, t)] }; });
// 65.1 keep an eye on the water: the bobber, ripples
shot(65.1, (t, d) => ({ preset: 'ldusk', swirl: 0.05 + t * 0.08, crater: 1, lakeY: -0.3, rig: { hide: true }, boat: boatS(30, 90, 2.0, t, 0.3), cam: push(t, d, [LK + 22, 1.6, 98], [LK + 22.5, 1.2, 96.5]), look: [LK + 24, -0.2, 92], fov: 48, minD: 0.6, actors: [lab('WATCH IT...', t)] }));
// 66.4 because if it starts to spin... eyes widen (loops to the hook)
shot(66.4, (t, d) => { const B = boatS(30, 90, 2.0, t, 0.6); const f = bp(B, -1.4, 0, 0); return { preset: 'ldusk', swirl: 0.15 + t * 0.2, spinRate: 1.3, crater: 1, lakeY: -0.3, rig: { hide: true }, boat: B, shake: 0.02 * t, cam: push(t, d, bp(B, 1.9, 1.7, 1.2), bp(B, 1.4, 1.6, 0.8)), look: [f[0], 1.05, f[2]], fov: 46, minD: 1.0,
  actors: [inBoat(B, 'lFisher', -1.4, 0, { expr: 'terror', L: 'cheek', R: 'cheek', sweat: true }, t), qmark(t, f[0] + 0.7, 2.2, f[2] + 0.3, 0.45)] }; });
