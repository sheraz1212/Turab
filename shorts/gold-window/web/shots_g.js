// Gold Window short (58.5 s): narrator + thief + old Barlow. Camera language from the reference: low sill-level
// macros on the coins, over-shoulder at the window, close faces, top-down on the heap, square wides, mansion low angle.
const GS = 40000, GI = 41000, GH = 42000, GB = 43000, SQ = GS - 30, MX = GS + 52, NX = GS + 90, PV = 0.15;
const WX = GS - 1.85, SY = 1.01, SZ = 0.3; // windowsill centre
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? PV, z, o, e.props || [], t, e);
const coinP = (hand = 1, s = 1, ang = 0) => ({ kind: 'coin', hand, s, ang });
const sackP = (hand = 1, s = 1, gold = true) => ({ kind: 'sack', hand, s, gold });
const sneak = (t, sp = 3) => ({ step: t * sp, stride: 9 });
// coins flying along an arc from a to b, n coins staggered
const arc = (t, a, b, n = 6, h = 0.5, per = 0.5, gap = 0.12) => { const out = []; for (let i = 0; i < n; i++) { const k = (t - i * gap) / per; if (k < 0 || k > 1) continue; out.push({ x: lerp(a[0], b[0], k), y: lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * h, z: lerp(a[2], b[2], k), rx: k * 9 + i, ry: i, rz: k * 5 }); } return out; };
// twinkle stars on gold
const twinkle = (t, x, y, z, s = 0.35, ph = 0) => fx((p) => { const g = p.g, k = Math.max(0, Math.sin(t * 7 + ph)); g.save(); g.translate(300, 700); g.scale(0.4 + k, 0.4 + k); g.rotate(t * 2); g.fillStyle = '#fffbe0'; g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 18 : 120, a = i / 8 * Math.PI * 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.restore(); }, x, y, z, s, { face: true, order: 7 });
const sweatD = (t, x, y, z, s = 0.3) => fx((p) => { const g = p.g; for (let i = 0; i < 3; i++) { const k = (t * 1.6 + i / 3) % 1; g.save(); g.translate(220 + i * 80, 500 + k * 300); g.fillStyle = '#9ad8ff'; g.strokeStyle = '#1a1414'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(30, 10, 0, 30); g.quadraticCurveTo(-30, 10, 0, -40); g.fill(); g.stroke(); g.restore(); } }, x, y, z, s, { face: true, order: 7 });
const stack = (n) => n; // sill coin count
const label = (txt, t, up, col) => popA(txt, t, -0.45, col);

// ================= 0.0 HOOK: masked hand snatching coins off a glowing windowsill =================
shot(0.0, (t, d) => ({ preset: 'gnight', cam: push(t, d, [WX - 1.5, SY + 0.45, SZ + 1.7], [WX - 1.25, SY + 0.45, SZ + 1.45]), look: [WX + 0.2, SY + 0.7, SZ + 0.45], fov: 50, flash: flashIn(t) * 0.5, minD: 0.6, sill: 24 - Math.floor(t * 6),
  coins: arc(t, [WX, SY + 0.15, SZ], [WX + 0.45, SY + 0.5, SZ + 0.65], 6, 0.25, 0.4, 0.18),
  actors: [A('gThief', WX + 0.4, SZ + 0.7, { expr: 'mockSquint', L: 'reach', R: { a: 60, e: 20 }, headTilt: -8 }, t, { crop: true }), twinkle(t, WX + 0.1, SY + 0.15, SZ + 0.1, 0.25)] }));
// 1.6 wide: thief tiptoes away from the window with a fat sack, the shop sign glowing
shot(1.6, (t, d) => ({ preset: 'gnight', cam: push(t, d, [GS + 1.5, 1.4, 7.4], [GS + 0.9, 1.6, 6.6]), look: [GS - 0.6, 2.2, 0], fov: 50, sill: 6,
  actors: [A('gThief', WX + 1.2 + t * 0.9, 1.5, { expr: 'smug', ...sneak(t), L: { a: 40, e: 30 }, R: 'up' }, t, { props: [sackP(1, 1.3)] })] }));
// 3.0 sign macro, flipping to day: every morning
shot(3.0, (t, d) => ({ preset: 'gnight', cam: push(t, d, [GS + 1.2, 2.2, 8.0], [GS + 0.6, 2.6, 6.6]), look: [GS - 0.3, 3.4, 0], fov: 50, sill: 0, flash: cl((t - d + 0.2) / 0.2) }));
const BX = WX, BZ = -0.55; // Barlow inside the shop behind the sill (reference: frontal, sill-level)
// 3.7 day (ref 4.0-6.0): frontal eye-level on the open window, Barlow inside behind the sill stacking coins
shot(3.7, (t, d) => ({ preset: 'gday', cam: push(t, d, [WX, 1.75, 4.4], [WX, 1.7, 3.4]), look: [WX, 1.7, 0], fov: 46, flash: flashIn(t) * 0.6, winOpen: ez(t / 0.6), sill: Math.min(20, Math.floor(t * 14)), minD: 0.6,
  coins: arc(t, [BX + 0.25, 1.35, BZ + 0.2], [WX + 0.1, SY + 0.2, SZ], 3, 0.15, 0.4, 0.35),
  actors: [A('gBarlow', BX, BZ, { expr: 'smile', L: { a: 40, e: 40 }, R: 'reach', headTilt: 5 }, t, { crop: true, props: [{ kind: 'coins', hand: 0, s: 1, n: 5 }] })] }));
// 4.9 (ref 7.0-9.0): close frontal, his face fills the top, coins on the sill in the foreground
shot(4.9, (t, d) => ({ preset: 'gday', cam: push(t, d, [WX, 1.5, 2.0], [WX, 1.5, 1.6]), look: [WX, 1.55, -0.5], fov: 44, minD: 0.6, winOpen: 1, sill: 22 + Math.floor(t * 10),
  coins: arc(t, [BX + 0.3, 1.35, BZ + 0.25], [WX + 0.12, SY + 0.25, SZ], 3, 0.12, 0.35, 0.3), actors: [A('gBarlow', BX, BZ, { expr: 'smug', L: 'reach', R: 'hip', headTilt: -4 }, t, { crop: true }), twinkle(t, WX - 0.15, SY + 0.2, SZ + 0.05, 0.25, 1)] }));
// 5.94 Mister Barlow runs a tiny shop: waving in his doorway
shot(5.94, (t, d) => ({ preset: 'gday', cam: push(t, d, [GS + 3.6, 1.6, 5.4], [GS + 3.0, 1.75, 4.4]), look: [GS + 1.6, 1.9, 0.6], fov: 48, winOpen: 0.3, sill: 0,
  actors: [A('gBarlow', GS + 2.1, 0.75, { expr: 'smile', talk: true, L: 'hip', R: 'wave' }, t), label('MR. BARLOW', t - 0.3, 0.32, ['#e8fff0', '#6ad8a0', '#1e7a4a'])] }));
// 7.63 one night, a burglar creeps down the street
shot(7.63, (t, d) => ({ preset: 'gnight', cam: push(t, d, [GS - 5.6, 0.7, 4.0], [GS - 5.0, 0.75, 3.8]), look: [GS - 7.8, 1.5, 1.6], fov: 50, sill: 1,
  actors: [A('gThief', GS - 9.0 + t * 1.2, 1.6, { expr: 'nervous', ...sneak(t, 4), L: { a: 40, e: 60 }, R: { a: 30, e: 50 }, tilt: 6 }, t)] }));
// 8.94 he spots ONE gold coin glinting on the sill (over his shoulder)
shot(8.94, (t, d) => ({ preset: 'gnight', cam: push(t, d, [WX + 1.5, 1.6, 3.2], [WX + 1.3, 1.55, 2.8]), look: [WX + 0.6, 1.4, 0.8], fov: 46, sill: 1,
  actors: [A('gThief', WX + 1.0, 1.25, { expr: 'shock', L: { a: 30, e: 40 }, R: 'point' }, t, { crop: true }), twinkle(t, WX, SY + 0.12, SZ + 0.05, 0.4)] }));
// 10.66 THIEF: Ha! Free money! (close, coin held up)
shot(10.66, (t, d) => ({ preset: 'gnight', cam: push(t, d, [WX + 0.3, 1.8, 2.75], [WX + 0.25, 1.82, 2.35]), look: [WX + 0.2, 1.82, 1.0], fov: 42, sill: 0,
  actors: [A('gThief', WX + 0.2, 1.0, { expr: 'laugh', talk: true, L: 'hip', R: 'up', headTilt: -8 }, t, { crop: true, props: [coinP(1, 1.6)] }), twinkle(t, WX + 0.6, 2.4, 1.1, 0.3)] }));
// 11.9 (ref 7.5-9.0): Barlow puts out TWO coins, then THREE (same frontal sill-level close-up)
shot(11.9, (t, d) => ({ preset: 'gday', cam: push(t, d, [WX + 0.15, 1.45, 1.9], [WX + 0.1, 1.45, 1.55]), look: [WX, 1.45, -0.5], fov: 44, minD: 0.6, winOpen: 1, sill: t < 0.7 ? 1 : 2, flash: flashIn(t) * 0.5,
  coins: t < 0.7 ? arc(t, [BX + 0.25, 1.35, BZ + 0.25], [WX + 0.05, SY + 0.25, SZ], 1, 0.12, 0.6) : [], actors: [A('gBarlow', BX, BZ, { expr: 'smile', L: 'hip', R: 'reach' }, t, { crop: true, props: [coinP(1, 1.3)] }), twinkle(t, WX, SY + 0.12, SZ + 0.05, 0.22)] }));
shot(13.45, (t, d) => ({ preset: 'gday', cam: push(t, d, [WX - 0.15, 1.42, 1.75], [WX - 0.1, 1.42, 1.5]), look: [WX, 1.4, -0.5], fov: 44, minD: 0.6, winOpen: 1, sill: t < 0.4 ? 2 : 3,
  coins: t < 0.4 ? arc(t, [BX + 0.25, 1.35, BZ + 0.25], [WX, SY + 0.25, SZ], 1, 0.1, 0.4) : [], actors: [A('gBarlow', BX, BZ, { expr: 'wink', L: 'reach', R: 'hip' }, t, { crop: true }), twinkle(t, WX, SY + 0.12, SZ + 0.05, 0.22, 2)] }));
// 14.27 a whole stack: thief jaw drops
shot(14.27, (t, d) => ({ preset: 'gnight', cam: push(t, d, [WX + 1.6, 1.5, 3.1], [WX + 1.4, 1.5, 2.7]), look: [WX + 0.2, 1.3, 0.5], fov: 46, sill: 60,
  actors: [A('gThief', WX + 1.0, 1.25, { expr: 'shock', L: 'cheek', R: 'cheek', sweat: true }, t, { crop: true }), twinkle(t, WX - 0.2, SY + 0.2, SZ, 0.3), twinkle(t, WX + 0.2, SY + 0.2, SZ, 0.25, 2)] }));
// 15.26 bigger bag every night: pouring the stacks into a huge sack
shot(15.26, (t, d) => ({ preset: 'gnight', cam: push(t, d, [WX + 2.2, 1.3, 2.6], [WX + 1.8, 1.25, 2.2]), look: [WX + 0.3, 1.1, 0.6], fov: 48, sill: Math.max(0, 60 - Math.floor(t * 30)),
  sacks: [{ x: WX + 0.75, z: 0.95, y: PV, s: 0.45 + t * 0.12 }], coins: arc((t * 2) % 0.9, [WX, SY + 0.1, SZ], [WX + 0.75, PV + 0.7, 0.95], 6, 0.3, 0.35, 0.08),
  actors: [A('gThief', WX - 0.1, 0.95, { expr: 'joy', L: 'reach', R: 'reach', headTilt: 8 }, t)] }));
// 17.33 and the window is never locked: hand slides the sash up with no effort
shot(17.33, (t, d) => ({ preset: 'gnight', cam: push(t, d, [WX + 1.7, 1.7, 2.8], [WX + 1.5, 1.7, 2.4]), look: [WX + 0.1, 1.6, 0.2], fov: 48, winOpen: ez(t / 1.2), sill: 12,
  actors: [A('gThief', WX + 0.95, 1.05, { expr: 'mockWink', L: { a: 150, e: 30 }, R: 'hip' }, t, { crop: true })] }));
// 18.94 THIEF: This old fool is making me rich! (strutting away, sack on shoulder, pointing back)
shot(18.94, (t, d) => ({ preset: 'gnight', cam: push(t, d, [GS - 2.6, 1.5, 4.2], [GS - 2.9, 1.6, 3.6]), look: [GS - 1.0, 1.75, 1.6], fov: 46, sill: 0, winOpen: 0.6,
  actors: [A('gThief', GS - 1.2 - t * 0.4, 1.6, { expr: 'mock', talk: true, ...sneak(t, 2.5), L: 'up', R: 'point', tilt: -6 }, t, { props: [sackP(0, 1.5)] })] }));
// 20.85 he sleeps on a mountain of gold (top-down crane onto the heap)
shot(20.85, (t, d) => ({ preset: 'gden', cam: push(t, d, [GH + 0.6, 2.4, 3.4], [GH + 0.3, 2.0, 2.6]), look: [GH, 1.2, -0.8], fov: 50, flash: flashIn(t) * 0.5,
  actors: [A('gThief', GH, -0.6, { expr: 'joy', tears: true, L: { a: 150, e: 30 }, R: { a: 150, e: 30 } }, t, { y: 0.25, crop: true }), twinkle(t, GH - 0.8, 1.2, -0.9, 0.3), twinkle(t, GH + 0.9, 1.0, -0.6, 0.3, 2), twinkle(t, GH + 0.2, 1.45, -1.6, 0.25, 4)] }));
// 22.34 laughing every night: rolling in it, throwing coins up
shot(22.3, (t, d) => ({ preset: 'gden', cam: push(t, d, [GH + 0.2, 1.55, 1.7], [GH + 0.1, 1.55, 1.35]), look: [GH, 1.45, -0.6], fov: 46,
  coins: [...arc(t, [GH - 0.2, 1.7, -0.6], [GH - 0.9, 1.1, -0.2], 5, 0.9, 0.7, 0.1), ...arc(t, [GH + 0.2, 1.7, -0.6], [GH + 0.9, 1.2, -0.3], 5, 1.0, 0.7, 0.13)],
  actors: [A('gThief', GH, -0.6, { expr: 'laugh', talk: true, tears: true, L: { a: 160, e: 20 }, R: { a: 160, e: 20 }, tilt: 6 * Math.sin(t * 8) }, t, { y: 0.25, crop: true }), twinkle(t, GH - 0.6, 0.9, -0.3, 0.3), twinkle(t, GH + 0.6, 0.85, -0.2, 0.3, 3)] }));
// 23.37 but every morning Barlow pins a giant poster in the town square
shot(23.37, (t, d) => ({ preset: 'gday', cam: push(t, d, [SQ + 4.6, 2.2, 8.0], [SQ + 3.4, 2.0, 6.6]), look: [SQ, 2.4, 0.6], fov: 50, flash: flashIn(t) * 0.6, posters: 1,
  actors: [A('gBarlow', SQ - 0.6, 1.3, { expr: 'stern', L: { a: 150, e: 10 }, R: { a: 120 + 40 * Math.abs(Math.sin(t * 9)), e: 30 } }, t, { props: [{ kind: 'hammer', hand: 1, s: 1.4 }] })] }));
shot(24.9, (t, d) => ({ preset: 'gday', cam: push(t, d, [SQ + 1.5, 2.6, 2.9], [SQ + 1.2, 2.6, 2.5]), look: [SQ - 0.6, 2.4, 0.8], fov: 46, posters: t < 0.6 ? 2 : 3, shake: (t % 0.4) < 0.06 ? 0.02 : 0,
  actors: [A('gBarlow', SQ - 0.1, 1.2, { expr: 'grit', L: { a: 150, e: 10 }, R: { a: 110 + 50 * Math.abs(Math.sin(t * 8)), e: 30 } }, t, { crop: true, props: [{ kind: 'hammer', hand: 1, s: 1.4 }] })] }));
// 26.56 BEWARE OF THIEVES! poster macro
shot(26.5, (t, d) => ({ preset: 'gday', cam: push(t, d, [SQ - 1.65, 2.95, 2.4], [SQ - 1.65, 2.95, 1.75]), look: [SQ - 1.65, 2.95, 0.6], fov: 44, posters: 6, minD: 0.8 }));
// 27.55 townsfolk crowd the board, reading in shock
shot(27.5, (t, d) => ({ preset: 'gday', cam: push(t, d, [SQ + 0.6, 1.7, 4.6], [SQ + 0.4, 1.75, 4.0]), look: [SQ, 2.0, 0.8], fov: 50, posters: 6,
  actors: [A('gLady', SQ - 1.3, 1.5, { expr: 'shock', L: 'cheek', R: 'cheek' }, t), A('gMan', SQ + 0.2, 1.8, { expr: 'worried', L: 'hip', R: 'point' }, t), A('gBoy', SQ + 1.4, 1.6, { expr: 'shock', L: 'up', R: 'up' }, t, { s: 0.8 })] }));
// 28.73 soon the whole town is terrified
shot(28.7, (t, d) => ({ preset: 'gday', cam: push(t, d, [SQ + 2.2, 1.6, 6.6], [SQ + 2.0, 1.6, 5.6]), look: [SQ + 2.2, 1.6, 3.4], fov: 52, posters: 6,
  actors: [A('gLady', SQ + 1.0, 3.4, { expr: 'terror', L: 'cheek', R: 'cheek', sweat: true, bob: 0.02 * Math.sin(t * 40) }, t), A('gMan', SQ + 2.3, 3.0, { expr: 'scream', L: 'up', R: 'up', sweat: true }, t), A('gBoy', SQ + 3.4, 3.5, { expr: 'terror', L: 'shield', R: 'shield' }, t, { s: 0.8 }), A('gMan', SQ + 4.4, 2.7, { expr: 'nervous', L: 'cross', R: 'cross', sweat: true }, t)] }));
// 30.53 people jump at every creak in the night (bedroom)
shot(30.5, (t, d) => { const j = t > 0.55 ? Math.max(0, Math.sin((t - 0.55) * 7)) * 0.35 * Math.exp(-(t - 0.55) * 2) : 0; return { preset: 'gbed', cam: push(t, d, [GB + 0.6, 1.5, 2.0], [GB + 0.4, 1.45, 1.6]), look: [GB, 1.2, -1.0], fov: 50, flash: flashIn(t) * 0.4, shake: t > 0.55 && t < 0.8 ? 0.03 : 0,
  actors: [A('gNight', GB - 0.1, -1.1, { expr: t > 0.55 ? 'terror' : 'sleep', L: t > 0.55 ? 'up' : 'down', R: t > 0.55 ? 'up' : 'down', sweat: t > 0.55 }, t, { y: 0.3 + j, crop: true, headOnly: 600 }), ...(t > 0.55 ? [label('CREAK!', t - 0.55, 0.3, RED)] : [])] }; });
// 31.57 second scare: a man in a nightcap hides behind his door with a candle
shot(31.6, (t, d) => ({ preset: 'gbed', cam: push(t, d, [GB + 1.7, 1.75, 1.5], [GB + 1.5, 1.75, 1.2]), look: [GB + 0.6, 1.7, 0.0], fov: 46,
  actors: [A('gNight', GB + 0.6, -0.1, { expr: 'scream', L: 'shield', R: 'up', sweat: true, bob: 0.015 * Math.sin(t * 50) }, t, { crop: true })] }));
// 32.39 rich families even hire guards (mansion low angle)
shot(32.39, (t, d) => ({ preset: 'gday', cam: push(t, d, [MX + 1.4, 0.7, 8.6], [MX + 0.9, 0.8, 7.4]), look: [MX, 3.6, 0.5], fov: 52, flash: flashIn(t) * 0.5,
  actors: [A('gRich', MX + 1.6, 3.4, { expr: 'stern', talk: true, L: 'hip', R: 'point' }, t), A('gGuard', MX - 1.0 + Math.min(t, 0.8) * 0.6, 1.4, { expr: 'stern', ...sneak(Math.min(t, 0.8), 3) }, t, { y: 0.87 }), A('gGuard2', MX + 1.4 - Math.min(t, 0.8) * 0.4, 1.4, { expr: 'stern', ...sneak(Math.min(t, 0.8), 3) }, t, { y: 0.87 })] }));
// 33.56 guards stand at the doors (close, arms crossed)
shot(33.55, (t, d) => ({ preset: 'gday', cam: push(t, d, [MX + 0.3, 1.8, 3.8], [MX + 0.2, 1.85, 3.3]), look: [MX, 2.4, 1.1], fov: 48,
  actors: [A('gGuard', MX - 0.75, 1.3, { expr: 'grit', L: 'cross', R: 'cross' }, t, { y: 0.87 }), A('gGuard2', MX + 0.75, 1.3, { expr: 'stern', L: 'cross', R: 'cross' }, t, { y: 0.87 }), A('gRich', MX + 2.0, 2.4, { expr: 'smug', L: 'belly', R: 'thumb' }, t, { y: 0.15, s: 0.95 })] }));
// 35.34 then one night, the window is shut (padlock + note)
shot(35.34, (t, d) => ({ preset: 'gnight', cam: push(t, d, [GS + 0.8, 1.4, 5.0], [GS + 0.3, 1.5, 4.3]), look: [WX + 0.3, 1.9, 0.4], fov: 48, flash: flashIn(t) * 0.5, winOpen: 0, sill: 0, winLock: true, note: true,
  actors: [A('gThief', WX + 1.4, 1.3, { expr: 'smug', ...sneak(t, 3), L: 'hip', R: { a: 40, e: 30 } }, t, { props: [{ ...sackP(1, 1.5, false) }] })] }));
// 36.74 no coins: empty sill, thief stares
shot(36.7, (t, d) => ({ preset: 'gnight', cam: push(t, d, [WX - 1.1, 1.45, 2.4], [WX - 0.9, 1.5, 2.1]), look: [WX + 0.45, 1.6, 0.8], fov: 46, sill: 0, winLock: true, note: true,
  actors: [A('gThief', WX + 0.5, 0.95, { expr: 'shock', L: 'cheek', R: 'cheek', sweat: true }, t, { crop: true })] }));
// 38.09 the note: THANK YOU SO MUCH ... SOLD OUT!
shot(38.05, (t, d) => ({ preset: 'gnight', cam: push(t, d, [WX, 2.6, 2.3], [WX, 2.65, 1.75]), look: [WX, 2.74, 0.1], fov: 44, minD: 0.6, winLock: true, note: true }));
// 40.88 THIEF: Sold out... of what?
shot(40.85, (t, d) => ({ preset: 'gnight', cam: push(t, d, [WX + 0.2, 1.85, 2.4], [WX + 0.15, 1.88, 2.1]), look: [WX + 0.1, 1.85, 0.95], fov: 42, winLock: true, note: true,
  actors: [A('gThief', WX + 0.1, 0.95, { expr: 'dazed', talk: true, L: 'temple', R: 'shrug', headTilt: 12 }, t, { crop: true }), qmark(t - 0.3, WX + 0.75, 2.1, 1.0, 0.35)] }));
// 42.22 in the morning, the thief walks in pretending to be a customer
shot(42.2, (t, d) => ({ preset: 'gday', cam: push(t, d, [GS + 5.2, 1.5, 4.8], [GS + 4.6, 1.6, 4.0]), look: [GS + 2.1, 1.7, 0.8], fov: 48, flash: flashIn(t) * 0.5, winLock: true,
  actors: [A('gThief', GS + 4.4 - t * 1.4, 1.2, { expr: 'whistle', ...sneak(t, 3), L: 'hip', R: 'hip' }, t)] }));
shot(43.7, (t, d) => ({ preset: 'gshop', cam: push(t, d, [GI - 2.6, 1.6, 3.2], [GI - 2.2, 1.65, 2.6]), look: [GI - 0.6, 1.6, 0.6], fov: 50, lockS: 0.9,
  actors: [A('gThief', GI - 3.0 + t * 1.3, 2.4, { expr: 'smile', ...sneak(t, 3), L: 'hip', R: 'wave' }, t), A('gBarlow', GI + 0.2, -2.0, { expr: 'smile', L: 'hip', R: 'wave' }, t)] }));
// 45.28 THIEF: So... what exactly do you sell here? (empty pegboard of SOLD OUT tags behind Barlow)
shot(45.28, (t, d) => ({ preset: 'gshop', cam: push(t, d, [GI + 1.6, 1.85, 2.0], [GI + 1.3, 1.85, 1.6]), look: [GI - 0.1, 1.9, -1.6], fov: 50,
  actors: [A('gThief', GI + 0.7, -0.2, { expr: 'nervous', talk: true, L: 'hip', R: 'shrug', headTilt: -8 }, t, { crop: true }), A('gBarlow', GI - 0.6, -2.0, { expr: 'smile', L: 'belly', R: 'belly' }, t, { crop: true })] }));
// 47.35 OLD: Locks. (close, big gold padlock on the counter)
shot(47.3, (t, d) => ({ preset: 'gshop', cam: push(t, d, [GI + 0.6, 1.62, 0.55], [GI + 0.55, 1.6, 0.25]), look: [GI + 0.3, 1.6, -1.6], fov: 46, minD: 0.8, lockSpin: -0.5 + t * 0.6,
  actors: [A('gBarlow', GI + 0.05, -2.0, { expr: 'smug', talk: t < 0.5, L: 'belly', R: 'point' }, t, { crop: true }), twinkle(t, GI + 0.75, 1.65, -1.1, 0.35)] }));
// 48.27 every house in town bought one (padlocks gleaming on every door)
const LOCKXS = [GS + 2.1, GS - 8.2, GS - 17.5, GS - 26.8, GS + 8.2, GS + 18.6, GS + 28.5, GS + 40.2];
shot(48.25, (t, d) => ({ preset: 'gday', cam: push(t, d, [GS + 6.0, 2.0, 5.2], [GS + 0.5, 2.0, 5.0]), look: [GS - 1.0 - t * 3, 1.7, 0.0], fov: 54, winLock: true, flash: flashIn(t) * 0.5,
  locks: [...LOCKXS.map((x, i) => ({ x, y: 1.7, z: 0.4, s: 2.6 * eo((t - i * 0.08) * 4) })), ...LOCKXS.map((x, i) => ({ x: x + 3, y: 1.7, z: 12.6, ry: Math.PI, s: 2.6 * eo((t - i * 0.08) * 4) }))],
  actors: [label('SOLD OUT!', t - 0.4, 0.32, RED)] }));
// 49.89 every coin was an advert (coin morphs into a BEWARE poster)
shot(49.85, (t, d) => ({ preset: 'gday', cam: push(t, d, [SQ - 1.65, 2.95, 3.6], [SQ - 1.65, 2.95, 2.4]), look: [SQ - 1.65, 2.85, 0.6], fov: 46, posters: 6, minD: 0.8,
  coins: arc(t, [SQ - 2.8, 1.0, 2.0], [SQ - 1.65, 2.9, 1.0], 6, 0.7, 0.6, 0.12), actors: [label('= ADVERT', t - 0.6, 0.32)] }));
// 51.83 ... and the thief delivered it for free (thief sweating in his hideout, posters on his wall)
shot(51.8, (t, d) => ({ preset: 'gden', cam: push(t, d, [GH + 0.4, 1.75, 1.8], [GH + 0.3, 1.8, 1.45]), look: [GH, 1.75, 0.2], fov: 44,
  actors: [A('gThief', GH, 0.25, { expr: 'pained', L: 'temple', R: 'temple', sweat: true }, t, { crop: true }), sweatD(t, GH + 0.45, 2.1, 0.3, 0.3)] }));
// 53.27 OLD: Next month, I open a shop in the next town (dusk, grand opening)
shot(53.27, (t, d) => ({ preset: 'gdusk', cam: push(t, d, [NX + 5.6, 1.7, 8.0], [NX + 4.2, 1.9, 6.4]), look: [NX + 0.6, 3.6, 0.0], fov: 52, flash: flashIn(t) * 0.6, openShop: 'second', sillShop: 'second', sill: 40, winOpen: 1,
  actors: [A('gBarlow', NX + 2.1, 0.8, { expr: 'smile', talk: true, L: 'hip', R: 'wave' }, t), label('NEXT TOWN', t - 0.3, 0.32)] }));
// 55.22 OLD: I'll leave the window open for you (frontal, Barlow inside the new window behind the coins, wink)
shot(55.2, (t, d) => ({ preset: 'gdusk', cam: push(t, d, [NX - 1.85, 1.5, 2.1], [NX - 1.85, 1.5, 1.7]), look: [NX - 1.85, 1.55, -0.5], fov: 44, minD: 0.6, openShop: 'second', sillShop: 'second', sill: 40, winOpen: 1,
  actors: [A('gBarlow', NX - 1.85, -0.55, { expr: 'wink', talk: t < 1.4, L: 'hip', R: 'point' }, t, { crop: true }), twinkle(t, NX - 2.1, 1.2, 0.35, 0.3), twinkle(t, NX - 1.6, 1.22, 0.3, 0.25, 2)] }));
// 56.8 loop: a masked face rises behind the sill of the new window
shot(56.8, (t, d) => ({ preset: 'gdusk', cam: push(t, d, [NX - 2.6, 1.35, 2.0], [NX - 2.4, 1.35, 1.7]), look: [NX - 1.15, 1.4, 0.6], fov: 48, minD: 0.6, openShop: 'second', sillShop: 'second', sill: 40, winOpen: 1,
  actors: [A('gThief', NX - 1.35, 1.0, { expr: 'mockSquint', L: 'reach', R: 'hip' }, t, { crop: true, y: PV - 0.5 + eo(t * 2) * 0.5 }), twinkle(t, NX - 1.9, 1.2, 0.35, 0.3)] }));
