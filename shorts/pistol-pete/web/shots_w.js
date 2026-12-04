// Pistol Pete short (44 s): narrator + 3 character voices. Camera language copied from the reference
// (low front riders, profile aim, over-shoulder gun, crying kid close, crouched two-shot, muzzle to camera,
// gate wide, laughing close-ups, top-down approach, porch POV, back view through saloon doors, boss close, POV fire).
const WF = 22000, WT = 23000, WC = 24000, WS = 26000, WI = 27000, WD = 28000, SX = WS - 20.8;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const colt = (hand = 1, ang = 0, s = 1.4, fire = 0) => ({ kind: 'colt', hand, ang, s, fire, real: true });
const rifleP = (hand = 1, ang = 0, s = 1.4) => ({ kind: 'rifle', hand, ang, s });
const PY = 0.7; // farm porch deck height
// falling back (cartoon, no blood): rotation + drop, starts at t0
const fall = (t, t0, dir = 1, dur = 0.45) => { const k = eo((t - t0) / dur); return t < t0 ? {} : { rot: dir * 1.35 * k, y: -0.55 * k }; };
const puff = (t, x, y, z, s = 0.7) => fx((p) => T.fxPuff(p, cl(t * 1.2)), x, y, z, s, { face: true, order: 7 });
const bigNum = (txt, t, up = 0.05, col) => popA(txt, t, -0.45, col);
// first-person revolver (POV) in the lower half of the frame
const povGun = (t, fire = -1, sleeve = '#4a8ad8', side = 1, s = 0.5) => hud((p) => { const g = p.g, k = fire >= 0 && t - fire < 0.12 ? 1 : 0, kick = fire >= 0 ? Math.max(0, 1 - (t - fire) / 0.18) : 0; g.save(); g.translate(300 + side * 60, 860 + kick * 30); g.rotate(-side * 0.1 - kick * 0.25);
  p.poly([[40, 140], [200, 140], [170, -10], [60, -20]], sleeve, 10); p.poly([[60, -20], [170, -10], [150, -70], [70, -80]], '#ffe2c8', 9); p.ell(110, -78, 50, 30, '#ffe2c8', 8); g.translate(110, -120); g.scale(1.6, 1.6); g.rotate(-Math.PI / 2 + 0.12);
  prop(p, { kind: 'colt', ang: 0, s: 1, fire: k ? 0.01 : 9 }, [0, 0], t); g.restore(); }, -0.62, s);
// boot-heel dust kicked by galloping horses
const dust = (t, x, z, s = 1.6) => fx((p) => T.fxDust(p, cl((t * 1.4) % 1)), x, 0.2, z, s, { face: true, order: 3, blob: false });
const crowdFans = (t, z, x0, n, sp = 1.2, y = 0) => Array.from({ length: n }, (_, i) => A(['wFan', 'wFan2', 'wFan3'][i % 3], x0 + i * sp, z + (i % 2) * 0.4, { expr: i % 2 ? 'joy' : 'laugh', L: { a: 160 + 10 * Math.sin(t * 9 + i), e: 10 }, R: { a: 165 + 10 * Math.sin(t * 8 + i * 2), e: 10 }, bob: 0.02 * Math.abs(Math.sin(t * 7 + i)) }, t, { y, crop: true }));
const killCount = (n, t) => counter('KILLERS LEFT', String(n), t, '#ff5a3a', 0.3, '');

// ================= 0.0  HOOK: stadium, mascot twirling two revolvers, crowd roaring =================
shot(0.0, (t, d) => ({ preset: 'wstad', cam: push(t, d, [WD - 0.2, 1.05, 4.6], [WD + 0.1, 1.15, 3.7]), look: [WD, 1.75, 2], fov: 50, flash: flashIn(t) * 0.6,
  actors: [A('wMascot', WD, 2, { expr: 'joy', L: { a: 150, e: 30 }, R: { a: 150 + 20 * Math.sin(t * 8), e: 30 }, headTilt: 6 * Math.sin(t * 4) }, t, { crop: true, props: [colt(0, -1.8 + t * 6), colt(1, 1.8 - t * 6)] }), ...crowdFans(t, -6, WD - 5, 9, 1.25)] }));
shot(1.15, (t, d) => ({ preset: 'wstad', cam: push(t, d, [WD + 2, 1.5, -24], [WD + 1.2, 1.4, -25]), look: [WD + 1, 2.2, -32], fov: 52, handheld: 0.03,
  actors: crowdFans(t, -29.5, WD - 3.2, 7, 1.15, 0) }));
shot(1.97, (t, d) => ({ preset: 'wstad', cam: push(t, d, [WD + 0.3, 1.6, 4.2], [WD + 0.25, 1.6, 3.7]), look: [WD + 0.1, 1.55, 2], fov: 44,
  actors: [A('wMascot', WD, 2, { expr: 'wink', L: { a: 120, e: 40 }, R: { a: 120, e: 40 } }, t, { crop: true, props: [colt(0, 1.22), { ...colt(1, 1.92), flip: true }] }), qmark(t - 0.6, WD + 0.9, 1.9, 2.2, 0.35)] }));
shot(3.1, (t, d) => ({ preset: 'wstad', cam: push(t, d, [WD + 0.1, 1.75, 3.4], [WD + 0.05, 1.75, 3.0]), look: [WD, 1.85, 2], fov: 40, flash: cl((t - d + 0.25) / 0.25),
  actors: [A('wMascot', WD, 2, { expr: 'smug', L: { a: 120, e: 40 }, R: 'hip' }, t, { crop: true, props: [colt(0, -1.6, 1.6)] })] }));
// ================= 4.5  KANSAS, 1868: the farm at sunset =================
shot(4.5, (t, d) => ({ preset: 'wsunset', cam: push(t, d, [WF + 3, 2.4, 22], [WF + 2, 2.0, 18]), look: [WF, 2.6, -3], fov: 45, flash: flashIn(t),
  actors: [A('wPa', WF - 0.8, -0.4, { expr: 'smile', L: 'hip', R: 'wave' }, t, { y: PY }), A('wKid', WF + 0.6, -0.3, { expr: 'joy' }, t, { y: PY }), bigNum('KANSAS, 1868', t - 0.15, 0.42)] }));
// 6.0 six riders gallop at the camera (low front, like the reference opening)
shot(6.0, (t, d) => { const z = 26 - t * 6.5; return { preset: 'wsunset', cam: [WF + 0.4, 0.9, z - 5.2], look: [WF, 1.7, z + 2], fov: 50, sunDir: [-0.4, 0.22, -0.9],
  horses: [{ x: WF, z, ry: Math.PI, col: 1 }, { x: WF - 1.9, z: z + 1.6, ry: Math.PI, col: 0, ph: t * 1.6 + 0.3 }, { x: WF + 1.9, z: z + 1.5, ry: Math.PI, col: 3, ph: t * 1.6 + 0.6 }, { x: WF - 3.6, z: z + 3.4, ry: Math.PI, col: 2, ph: t * 1.6 + 0.1 }, { x: WF + 3.5, z: z + 3.3, ry: Math.PI, col: 0, ph: t * 1.6 + 0.8 }],
  actors: [A('wBoss6', WF, z - 0.05, { expr: 'grit', L: { a: 30, e: 40 }, R: { a: 30, e: 40 } }, t, { y: 0.78, s: 0.82, crop: true }), A('wRid1', WF - 1.9, z + 1.55, { expr: 'mock', L: { a: 30, e: 40 }, R: { a: 140, e: 10 } }, t, { y: 0.78, s: 0.82, crop: true, props: [colt(1, 1.4)] }), A('wRid2', WF + 1.9, z + 1.45, { expr: 'rage', L: { a: 30, e: 40 }, R: { a: 30, e: 40 } }, t, { y: 0.78, s: 0.82, crop: true }),
    A('wRid2', WF - 3.6, z + 3.35, { expr: 'grit' }, t, { y: 0.78, s: 0.82, crop: true }), A('wRid1', WF + 3.5, z + 3.25, { expr: 'mock' }, t, { y: 0.78, s: 0.82, crop: true })] }; });
// 7.2 leader in profile raises his revolver (close, sunset behind)
shot(7.15, (t, d) => ({ preset: 'wsunset', cam: push(t, d, [WF + 2.3, 1.95, 6.0], [WF + 2.0, 1.9, 5.6]), look: [WF + 0.2, 2.0, 7.2], fov: 46, horses: [{ x: WF, z: 7.6, ry: Math.PI, col: 1, still: 2 }],
  actors: [A('wBoss6', WF, 7.55, { expr: 'grit', L: { a: 30, e: 40 }, R: { a: 95, e: 0 } }, t, { y: 0.78, s: 0.82, crop: true, props: [colt(1, Math.PI, 1.5, t > 0.55 ? t - 0.55 : 9)] })], flash: t > 0.55 && t < 0.62 ? 0.5 : 0, shake: t > 0.55 && t < 0.8 ? 0.04 : 0 }));
// 7.9 over-the-shoulder: gun in the foreground, father on the porch
shot(7.85, (t, d) => ({ preset: 'wporch', cam: [WF - 0.6, 2.25, 7.2], look: [WF + 0.1, 1.6, -0.4], fov: 40,
  actors: [A('wPa', WF + 0.1, -0.4, { expr: t < 0.3 ? 'shock' : 'pained', L: 'up', R: 'up', ...fall(t, 0.35, -1) }, t, { y: PY + (fall(t, 0.35).y || 0), rot: fall(t, 0.35, -1).rot, crop: true }), povGun(t, 0.3, '#1e1c24', -1, 0.3)], flash: t > 0.3 && t < 0.36 ? 0.5 : 0 }));
// 8.4 flashback: father speaking out against slavery in town (fist up, crowd)
shot(8.45, (t, d) => ({ preset: 'wday', cam: push(t, d, [SX + 1.6, 1.3, 4.6], [SX + 1.3, 1.35, 4.0]), look: [SX + 0.4, 2.0, 1.2], fov: 50, crop: true,
  actors: [A('wPa', SX + 0.4, 0.6, { expr: 'yell', L: 'hip', R: { a: 170, e: 0 }, talk: true }, t, { y: 0.6, crop: true }), A('wSold2', SX - 0.9, 2.4, { expr: 'smile', L: { a: 165, e: 10 } }, t, { crop: true }), A('wCheat', SX + 1.5, 2.6, { expr: 'joy', R: { a: 160, e: 10 } }, t, { crop: true }), bigNum('NO SLAVERY!', t - 0.1, 0.42)] }));
// 9.1 the son on the porch, horrified (close, like the reference)
shot(9.12, (t, d) => ({ preset: 'wporch', cam: push(t, d, [WF + 0.6, 1.25, 1.55], [WF + 0.55, 1.22, 1.25]), look: [WF + 0.6, 1.5, -0.6], fov: 46,
  actors: [A('wKid', WF + 0.6, -0.6, { expr: 'scream', L: { to: [255, 320] }, R: { to: [345, 320] }, tears: true }, t, { y: PY, crop: true })] }));
shot(9.95, (t, d) => ({ preset: 'wporch', cam: push(t, d, [WF + 0.75, 1.55, 0.6], [WF + 0.65, 1.55, 0.35]), look: [WF + 0.6, 1.55, -0.6], fov: 40,
  actors: [A('wKid', WF + 0.6, -0.6, { expr: 'sob', tears: true, L: 'hang', R: 'hang' }, t, { y: PY, crop: true })] }));
// ================= 10.9  OLD NEIGHBOUR: "Take it, boy. Your pa deserves justice." =================
shot(10.85, (t, d) => ({ preset: 'wporch', cam: push(t, d, [WF + 0.5, 1.35, 3.0], [WF + 0.4, 1.3, 2.6]), look: [WF + 0.2, 1.4, -0.3], fov: 50,
  actors: [A('wKid', WF - 0.3, -0.5, { expr: 'sob', tears: true, L: { to: [330, 360] }, R: { to: [370, 365] } }, t, { y: PY, crop: true }), A('wOld', WF + 0.7, -0.1, { expr: 'grit', talk: t < 0.9, L: 'hip', R: { to: [190, 380] } }, t, { y: PY - 0.25, s: 0.95, crop: true, props: [colt(1, 0.3, 1.5)] })] }));
shot(11.75, (t, d) => ({ preset: 'wporch', cam: push(t, d, [WF + 0.05, 1.8, 0.95], [WF, 1.8, 0.75]), look: [WF - 0.15, 1.85, -0.5], fov: 44,
  actors: [A('wKid', WF - 0.3, -0.5, { expr: 'nervous', L: { to: [330, 360] }, R: { to: [380, 365] } }, t, { y: PY, crop: true, props: [colt(1, 0.15 + 0.3 * eo(t * 2), 1.6)] })] }));
shot(12.2, (t, d) => ({ preset: 'wporch', cam: push(t, d, [WF + 0.5, 1.6, 1.9], [WF + 0.55, 1.6, 1.55]), look: [WF + 0.7, 1.75, -0.1], fov: 42,
  actors: [A('wOld', WF + 0.7, -0.1, { expr: 'grit', talk: true, L: 'hip', R: 'point', headTilt: -6 }, t, { y: PY - 0.25, s: 0.95, crop: true })] }));
// ================= 13.3  the pistol is so heavy: both hands, muzzle at the camera =================
shot(13.3, (t, d) => ({ preset: 'wsunset', cam: push(t, d, [WF + 4.0, 1.1, 8.2], [WF + 4.0, 1.12, 7.6]), look: [WF + 4.0, 1.25, 6.5], fov: 44, sunDir: [-0.6, 0.18, -0.8],
  actors: [A('wKid', WF + 4.0, 6.5, { expr: 'rage', L: { to: [285, 640 - 30 * Math.sin(t * 3)] }, R: { to: [315, 640 - 30 * Math.sin(t * 3)] } }, t, { crop: true, props: [{ kind: 'muzzle', hand: 1, s: 1.2 }] })] }));
shot(14.4, (t, d) => ({ preset: 'wsunset', cam: push(t, d, [WF + 6.3, 1.2, 7.2], [WF + 6.0, 1.15, 7.0]), look: [WF + 4.2, 0.95, 6.5], fov: 44,
  actors: [A('wKid', WF + 4.0, 6.5, { expr: 'pained', sweat: true, L: { to: [360, 650 + 40 * eo(t)] }, R: { to: [380, 655 + 40 * eo(t)] }, tilt: 6 }, t, { crop: true, props: [colt(1, 0.6 + 0.4 * eo(t), 1.6)] })] }));
// ================= 15.5  practice: day bottles / night / years later (teen) =================
shot(15.5, (t, d) => ({ preset: 'wday', cam: push(t, d, [WF + 5.6, 1.35, 2.4], [WF + 5.3, 1.35, 2.7]), look: [WF + 3.0, 1.3, 8.6], fov: 50, bottles: [0, t > 0.5 ? (t - 0.5) * 3 : 0, 0, 0, 0, 0],
  actors: [A('wKid', WF + 4.4, 4.3, { expr: 'rage', L: { to: [440, 470] }, R: { to: [455, 475] } }, t, { crop: true, props: [colt(1, Math.PI + 0.0, 1.6, t > 0.45 ? t - 0.45 : 9)] }), ...(t > 0.45 ? [puff(t - 0.45, WF + 3.0, 1.45, 8.95, 0.5)] : [])] }));
shot(16.5, (t, d) => ({ preset: 'wnight', cam: push(t, d, [WF + 1.8, 1.3, 3.5], [WF + 1.9, 1.3, 3.2]), look: [WF + 3.4, 1.3, 8.6], fov: 48, bottles: [1, 1, t > 0.3 ? (t - 0.3) * 3 : 0, 0, 0, 0],
  actors: [A('wKid', WF + 2.6, 5.0, { expr: 'grit', L: { to: [440, 470] }, R: { to: [455, 475] } }, t, { crop: true, props: [colt(1, Math.PI, 1.6, t > 0.25 ? t - 0.25 : 9)] }), ...(t > 0.25 ? [puff(t - 0.25, WF + 3.0, 1.45, 8.95, 0.5)] : [])] }));
shot(17.22, (t, d) => ({ preset: 'wdusk', cam: push(t, d, [WF + 1.2, 1.45, 3.2], [WF + 1.5, 1.5, 3.4]), look: [WF + 3.6, 1.5, 8.6], fov: 48, sunDir: [0.3, 0.12, 1], bottles: [1, 1, 1, t > 0.2 ? (t - 0.2) * 3 : 0, t > 0.45 ? (t - 0.45) * 3 : 0, 0],
  actors: [A('wPete', WF + 2.2, 5.2, { expr: 'smug', L: 'hip', R: { to: [450, 455] } }, t, { crop: true, props: [colt(1, Math.PI + 0.05, 1.5, t > 0.18 ? (t - 0.18) % 0.27 : 9)] })] }));
// ================= 18.0  AT FIFTEEN he walks into the fort (camera inside the yard, gate behind him) =================
shot(17.98, (t, d) => ({ preset: 'wday', cam: push(t, d, [WT + 0.3, 1.6, 4.4], [WT + 0.2, 1.6, 3.6]), look: [WT, 1.8, -5], fov: 52,
  actors: [A('wPete', WT, -5.2 + t * 1.6, { expr: 'grit', step: t * 2.2, stride: 9, L: 'hang', R: 'hang' }, t, { crop: true }), bigNum('AGE 15', t - 0.2, 0.42)] }));
shot(18.95, (t, d) => ({ preset: 'wday', cam: push(t, d, [WT + 0.7, 1.6, 2.2], [WT + 0.5, 1.6, 1.8]), look: [WT + 0.4, 1.55, -2.2], fov: 56,
  actors: [A('wPete', WT, -2.4, { expr: 'grit', L: 'hang', R: 'hang' }, t, { crop: true }), A('wSold', WT - 1.3, -1.9, { expr: 'laugh', L: 'belly', R: 'point', tilt: -6 }, t, { crop: true }), A('wSold2', WT + 1.35, -1.8, { expr: 'mock', L: 'belly', R: { a: 120, e: 30 }, tilt: 6 }, t, { crop: true }), A('wSold', WT + 2.6, -2.6, { expr: 'laugh', L: 'belly', R: 'belly' }, t, { crop: true })] }));
// 20.0 SOLDIER: "Ha! Go home, little cowboy!"
shot(20.02, (t, d) => ({ preset: 'wday', cam: push(t, d, [WT + 1.9, 1.62, 0.2], [WT + 1.85, 1.62, -0.15]), look: [WT + 1.35, 1.72, -1.8], fov: 44,
  actors: [A('wSold2', WT + 1.35, -1.8, { expr: t < 0.3 ? 'laugh' : 'mock', talk: true, L: 'belly', R: 'point', tilt: 5 }, t, { crop: true }), A('wPete', WT - 0.1, -2.4, { expr: 'grit' }, t, { crop: true })] }));
// 22.0 he outshoots every one of them: posts splinter, soldiers gape
shot(22.0, (t, d) => ({ preset: 'wday', cam: push(t, d, [WT - 1.9, 1.5, -1.6], [WT - 1.7, 1.5, -1.2]), look: [WT + 0.2, 1.2, 5.5], fov: 54,
  actors: [A('wPete', WT - 0.9, 0.6, { expr: 'smug', L: 'hip', R: { to: [430, 440] } }, t, { crop: true, props: [colt(1, Math.PI + 0.05, 1.5, (t % 0.22))] }), A('wSold', WT + 0.6, 1.6, { expr: 'shock', facing: 1 }, t, { crop: true }), ...[0, 1, 2].map((k) => puff(t - k * 0.22, WT - 1.2 + k * 1.2, 0.9, 5.4, 0.45))] }));
shot(22.75, (t, d) => ({ preset: 'wday', cam: push(t, d, [WT + 0.3, 1.6, 2.8], [WT + 0.3, 1.6, 2.4]), look: [WT + 0.3, 1.6, -1.2], fov: 58,
  actors: [A('wSold', WT - 0.7, -1.2, { expr: 'shock', L: { to: [255, 300] }, R: 'hang' }, t, { crop: true }), A('wSold2', WT + 0.35, -1.4, { expr: 'scream', L: { to: [250, 330] }, R: { to: [350, 330] } }, t, { crop: true }), A('wSold', WT + 1.35, -1.1, { expr: 'shock', L: 'hang', R: 'hang' }, t, { crop: true })] }));
// 23.5 the colonel names him Pistol Pete (handshake)
shot(23.45, (t, d) => ({ preset: 'wday', cam: push(t, d, [WT + 0.5, 1.55, 3.3], [WT + 0.45, 1.55, 2.9]), look: [WT + 0.45, 1.55, -0.3], fov: 50,
  actors: [A('wCol', WT + 1.05, -0.4, { expr: 'smile', L: 'hip', R: { to: [220, 520] } }, t, { crop: true }), A('wPete', WT - 0.15, -0.3, { expr: 'smile', L: 'hang', R: { to: [380, 520] } }, t, { crop: true }), bigNum('PISTOL PETE', t - 0.5, 0.42)] }));
shot(24.4, (t, d) => ({ preset: 'wday', cam: push(t, d, [WT - 0.1, 1.5, 0.95], [WT - 0.15, 1.5, 0.75]), look: [WT - 0.2, 1.68, -0.3], fov: 40,
  actors: [A('wPete', WT - 0.2, -0.3, { expr: 'smug', L: 'hang', R: 'hang' }, t, { crop: true })] }));
// 25.1 "Now, he hunts." close, low, cold
shot(25.08, (t, d) => ({ preset: 'wdusk', cam: push(t, d, [WF + 14.3, 1.2, -60.8], [WF + 14.3, 1.25, -61.2]), look: [WF + 14, 1.95, -63], fov: 38, sunDir: [0.5, 0.1, 1],
  actors: [A('wPete', WF + 14, -63, { expr: 'grit', L: 'hang', R: 'hang', headTilt: -3 }, t, { crop: true })] }));
// ================= 26.1  TWO KILLERS IN A CABIN (night) =================
shot(26.12, (t, d) => ({ preset: 'wnight', cam: push(t, d, [WC + 1.4, 2.6, 11.5], [WC + 1.0, 2.4, 10.2]), look: [WC, 1.5, -1.4], fov: 46,
  horses: [{ x: WC + 0.1, z: 5.0 - t * 0.8, ry: Math.PI, col: 0, rate: 0.6 }], actors: [A('wPete', WC + 0.1, 4.95 - t * 0.8, { expr: 'grit' }, t, { y: 0.78, s: 0.82, crop: true }), A('wBig', WC - 1.7, -0.6, { expr: 'laugh', L: 'belly', R: { a: 40, e: 60 } }, t, { crop: true, y: 0.35 }), A('wThin', WC + 1.4, -0.6, { expr: 'smug', L: 'hip' }, t, { crop: true, y: 0.35 }), killCount(6, t - 0.3)] }));
// 27.3 the big one bursts out with a rifle; POV, Pete fires first
shot(27.33, (t, d) => ({ preset: 'wnight', cam: [WC + 0.2, 2.3, 4.6], look: [WC, 1.3, -0.4], fov: 46, flash: t > 0.4 && t < 0.46 ? 0.5 : 0, shake: t > 0.4 && t < 0.6 ? 0.04 : 0,
  actors: [A('wBig', WC, -0.35 + Math.min(t, 0.3) * 1.5, { expr: t < 0.45 ? 'rage' : 'shock', L: { to: [240, 470] }, R: { to: [330, 450] }, ...fall(t, 0.5, 1) }, t, { y: 0.35 + (fall(t, 0.5).y || 0), rot: fall(t, 0.5, 1).rot, crop: true, props: [rifleP(1, -0.4, 1.4)] }), povGun(t, 0.4, '#4a8ad8', 1, 0.3)] }));
// 27.9 second one reaches for his gun - dropped too
shot(27.95, (t, d) => ({ preset: 'wnight', cam: push(t, d, [WC + 0.3, 1.55, 3.4], [WC + 0.25, 1.55, 3.1]), look: [WC, 1.5, -0.6], fov: 44, flash: t > 0.2 && t < 0.25 ? 0.4 : 0,
  actors: [A('wThin', WC, -0.6, { expr: t < 0.2 ? 'rage' : 'shock', L: 'hang', R: { to: [250, 560] }, ...fall(t, 0.25, -1) }, t, { y: 0.35 + (fall(t, 0.25).y || 0), rot: fall(t, 0.25, -1).rot, crop: true }), killCount(4, t - 0.1)] }));
// ================= 28.3  the third was shot over poker before Pete arrived =================
shot(28.3, (t, d) => ({ preset: 'wsaloon', cam: push(t, d, [WI + 6.7, 1.7, 5.6], [WI + 6.4, 1.6, 5.0]), look: [WI + 5.2, 1.3, 2.4], fov: 48, flash: t > 0.9 && t < 0.96 ? 0.5 : 0,
  actors: [A('wCheat', WI + 5.0, 1.6, { expr: t < 0.9 ? 'smug' : 'shock', L: { a: 150, e: 30 }, R: 'hang', ...fall(t, 0.95, 1, 0.4) }, t, { y: -0.35 + (fall(t, 0.95).y || 0), rot: fall(t, 0.95, 1, 0.4).rot, crop: true, props: [{ kind: 'tix', hand: 0 }] }), A('wRid1', WI + 6.3, 2.9, { expr: 'rage', L: 'hang', R: { to: [180, 430] } }, t, { y: -0.35, crop: true, props: [colt(1, 0.1, 1.4, t > 0.9 ? t - 0.9 : 9)] })] }));
shot(29.55, (t, d) => ({ preset: 'wsaloon', cam: push(t, d, [WI + 1.6, 1.6, 6.0], [WI + 1.9, 1.6, 5.6]), look: [WI + 4.4, 1.5, 2.4], fov: 52,
  actors: [A('wPete', WI + 3.6, 3.4, { expr: 'dazed', L: 'hip', R: { a: 60, e: 70 } }, t, { crop: true }), bub('TOO LATE!', t - 0.2, WI + 3.9, 2.35, 3.5, 0.5), killCount(3, t - 0.3)] }));
// ================= 30.75 two brothers draw at once (street, Pete back to camera) =================
shot(30.72, (t, d) => ({ preset: 'wday', cam: push(t, d, [SX + 0.9, 1.5, 6.6], [SX + 0.75, 1.45, 6.2]), look: [SX - 0.3, 1.4, -2.6], fov: 50,
  actors: [A('wPete', SX + 1.65, 4.7, { expr: 'grit', L: 'hang', R: 'hang', facing: 1, look: 1 }, t, { crop: true }), A('wBro', SX - 1.0, -2.6, { expr: 'rage', R: t > 0.6 ? { to: [450, 450] } : 'hang' }, t, { crop: true, props: t > 0.6 ? [colt(1, Math.PI, 1.4)] : [] }), A('wBro', SX + 1.1, -2.6, { expr: 'mock', R: t > 0.6 ? { to: [450, 450] } : 'hang' }, t, { crop: true, props: t > 0.6 ? [colt(1, Math.PI, 1.4)] : [] })] }));
shot(31.55, (t, d) => ({ preset: 'wday', cam: push(t, d, [SX + 0.9, 0.95, 3.7], [SX + 0.85, 0.95, 3.5]), look: [SX + 0.4, 0.95, 2.2], fov: 40,
  actors: [A('wPete', SX + 0.35, 2.2, { expr: 'grit', L: 'hang', R: { to: [210 + 40 * eo(t * 3), 560 - 60 * eo(t * 3)] } }, t, { crop: true, props: [colt(1, Math.PI / 2 - eo(t * 3) * 1.4, 1.5)] })] }));
// 32.2 both drop
shot(32.18, (t, d) => ({ preset: 'wday', cam: push(t, d, [SX - 0.4, 1.6, 4.4], [SX - 0.6, 1.6, 4.0]), look: [SX, 1.0, -2.6], fov: 52, flash: t < 0.06 ? 0.5 : 0,
  actors: [A('wBro', SX - 1.0, -2.6, { expr: 'shock', ...fall(t, 0.05, -1) }, t, { y: fall(t, 0.05).y || 0, rot: fall(t, 0.05, -1).rot, crop: true }), A('wBro', SX + 1.1, -2.6, { expr: 'shock', ...fall(t, 0.12, 1) }, t, { y: fall(t, 0.12).y || 0, rot: fall(t, 0.12, 1).rot, crop: true }), killCount(1, t - 0.25)] }));
// ================= 33.0 the last one hides in his saloon with hired guns =================
shot(32.95, (t, d) => ({ preset: 'wsaloon', cam: push(t, d, [WI + 1.6, 1.45, -1.4], [WI + 1.3, 1.5, -0.6]), look: [WI, 1.6, 6.5], fov: 50,
  actors: [A('wPeteM', WI, 6.6 - t * 0.7, { expr: 'grit', step: t * 1.6, stride: 6 }, t, { crop: true }), A('wSaloonB', WI + 1, -3.6, { expr: 'mock' }, t, { y: -0.45, crop: true }), A('wGun', WI - 0.6, -3.3, { expr: 'grit', L: 'hip', R: 'hang' }, t, { crop: true }), A('wGun', WI + 2.6, -3.3, { expr: 'smug', L: 'hang', R: 'hip' }, t, { crop: true })] }));
shot(34.05, (t, d) => ({ preset: 'wsaloon', cam: push(t, d, [WI + 1, 1.5, 2.6], [WI + 1, 1.5, 2.1]), look: [WI + 1, 1.45, -3.3], fov: 52,
  actors: [A('wSaloonB', WI + 1, -3.6, { expr: 'laugh', L: { a: 40, e: 60 }, R: { a: 40, e: 60 }, tilt: -4 * Math.sin(t * 9) }, t, { y: -0.45, crop: true }), A('wGun', WI - 0.6, -3.3, { expr: 'mock', L: 'hip', R: 'hang' }, t, { crop: true }), A('wGun', WI + 2.6, -3.3, { expr: 'laugh', L: 'belly', R: 'hip' }, t, { crop: true })] }));
// 35.4 BOSS: "All this way... to die, kid?"
shot(35.38, (t, d) => ({ preset: 'wsaloon', cam: push(t, d, [WI + 1.1, 1.35, -1.55], [WI + 1.05, 1.35, -1.8]), look: [WI + 1, 1.45, -3.6], fov: 44,
  actors: [A('wSaloonB', WI + 1, -3.6, { expr: t < 0.9 ? 'smug' : 'laugh', talk: true, L: { a: 40, e: 60 }, R: { a: 40, e: 60 }, headTilt: 5 }, t, { y: -0.45, crop: true })] }));
// ================= 37.0 smoke: POV fire / three men fall / Pete still standing =================
shot(37.02, (t, d) => ({ preset: 'wsaloon', cam: [WI + 1, 1.6, 2.6], look: [WI + 1, 1.3, -3.4], fov: 50, flash: (t % 0.18) < 0.05 ? 0.35 : 0, shake: 0.03,
  actors: [A('wSaloonB', WI + 1, -3.6, { expr: 'shock' }, t, { y: -0.45, crop: true }), A('wGun', WI - 0.6, -3.3, { expr: 'shock', R: { to: [430, 460] } }, t, { crop: true, props: [colt(1, Math.PI, 1.4)] }), A('wGun', WI + 2.6, -3.3, { expr: 'scream' }, t, { crop: true }), povGun(t, Math.floor(t / 0.18) * 0.18, '#9a6a3a', 1, 0.3), ...[0, 1, 2].map((k) => puff(t - k * 0.15, WI + 0.8 + k * 0.3, 1.4, 1.5, 0.6))] }));
shot(37.55, (t, d) => ({ preset: 'wsaloon', cam: push(t, d, [WI + 1.4, 1.7, 3.2], [WI + 1.2, 1.8, 3.6]), look: [WI + 1, 1.0, -3.4], fov: 50,
  actors: [A('wSaloonB', WI + 1, -3.6, { expr: 'dazed', ...fall(t, 0.1, 1) }, t, { y: -0.45 + (fall(t, 0.1).y || 0), rot: fall(t, 0.1, 1).rot, crop: true }), A('wGun', WI - 0.6, -3.3, { expr: 'dazed', ...fall(t, 0.0, -1) }, t, { y: fall(t, 0).y || 0, rot: fall(t, 0, -1).rot, crop: true }), A('wGun', WI + 2.6, -3.3, { expr: 'dazed', ...fall(t, 0.2, 1) }, t, { y: fall(t, 0.2).y || 0, rot: fall(t, 0.2, 1).rot, crop: true }), ...[0, 1, 2, 3].map((k) => puff(t + k * 0.3, WI - 0.5 + k * 1.1, 1.2, -1.5, 0.9)), killCount(0, t - 0.4)] }));
shot(38.48, (t, d) => ({ preset: 'wsaloon', cam: push(t, d, [WI + 0.25, 1.5, 3.6], [WI + 0.2, 1.52, 3.25]), look: [WI + 0.05, 1.72, 1.9], fov: 42,
  actors: [A('wPeteM', WI + 0.05, 1.9, { expr: 'grit', L: 'hang', R: { to: [400, 470] }, headTilt: -4 }, t, { crop: true, props: [colt(1, -Math.PI / 2 + 0.3, 1.5)] }), ...[0, 1].map((k) => puff(t + k * 0.5, WI - 0.6 + k * 1.4, 1.5, 0.6, 1.0))] }));
// ================= 39.6 TODAY: the mascot + millions cheering (loops to the first frame) =================
shot(39.56, (t, d) => ({ preset: 'wstad', cam: push(t, d, [WD + 1.4, 1.3, 7], [WD + 0.8, 1.4, 5.6]), look: [WD, 1.6, 2], fov: 50, flash: flashIn(t),
  actors: [A('wMascot', WD, 2, { expr: 'joy', L: { a: 160, e: 20 }, R: { a: 160, e: 20 } }, t, { crop: true, props: [colt(0, 1.22), { ...colt(1, 1.92), flip: true }] }), bigNum('TODAY', t - 0.15, 0.42), ...crowdFans(t, -6, WD - 5, 9, 1.25)] }));
shot(41.6, (t, d) => ({ preset: 'wstad', cam: push(t, d, [WD + 2.4, 1.6, -22], [WD + 1.6, 1.55, -23.5]), look: [WD + 1, 2.3, -32], fov: 54, handheld: 0.03,
  actors: crowdFans(t, -29.5, WD - 3.2, 7, 1.15, 0) }));
shot(42.7, (t, d) => ({ preset: 'wstad', cam: push(t, d, [WD - 0.4, 1.0, 5.6], [WD - 0.2, 1.05, 4.6]), look: [WD, 1.75, 2], fov: 50,
  actors: [A('wMascot', WD, 2, { expr: 'joy', L: { a: 150, e: 30 }, R: { a: 150 + 20 * Math.sin(t * 8), e: 30 } }, t, { crop: true, props: [colt(0, -1.8 + t * 6), colt(1, 1.8 - t * 6)] }), ...crowdFans(t, -6, WD - 5, 9, 1.25)] }));
const mflash = (x, y, z, s = 0.35, rot = 0) => fx((p) => { const g = p.g; g.save(); g.translate(300, 930); g.rotate(rot);
  p.ell(0, -150, 110, 170, '#ff7a1a', 0); p.poly([[-40, 0], [-150, -150], [-60, -170], [0, -380], [60, -170], [150, -150], [40, 0]], '#ffb21a', 0);
  p.poly([[-25, 0], [-80, -110], [-30, -120], [0, -260], [30, -120], [80, -110], [25, 0]], '#ffe680', 0); p.ell(0, -60, 34, 60, '#ffffff', 0);
  for (let q = 0; q < 7; q++) { const an = -Math.PI / 2 + (q - 3) * 0.32, r = 230 + (q * 37) % 90; p.stroke([[Math.cos(an) * r, Math.sin(an) * r], [Math.cos(an) * (r + 40), Math.sin(an) * (r + 40)]], 7, '#fff2a0'); }
  g.restore(); }, x, y, z, s, { face: true, order: 8 });
