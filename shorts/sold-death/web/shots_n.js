// THE MAN WHO SOLD HIS OWN DEATH — 55 s noir. Re-hook every ~5 s: zoom punch + reveal + SFX + music shift.
const MST = 70000, NC = 90000, NH = 91000, NO = 92000, NA = 93000, NG = 94000;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
const NRED = ['#ffe0d8', '#ff4a3a', '#a81a10'], NGLD = ['#fff6d0', '#ffd860', '#c89020'], NWHT = ['#ffffff', '#e8ecf4', '#8a96aa'];
const zp = (t, f, a = 8, k = 4) => f + a * (1 - eo(t * k)); // zoom punch: starts wide, snaps in
const WRECK = { name: 'black', x: NC + 1.6, z: -4.2, ry: 0.5 }, FIRE = { x: NC + 1.6, y: 0.2, z: -4.2, s: 1.3 };
const CASE = { kind: 'case', hand: 1, s: 1.1 }, CIG = { kind: 'cigar', hand: 0, s: 1.1 }, PHN = { kind: 'phone', hand: 0, s: 1.2, ang: -1.75 };
const FIXD = (o, t, e = {}) => A('dFix', MST - 0.1, -1.85, o, t, e); // behind the desk in the den
// ===== 0.0 HOOK: Daniel walks away from his own burning car with a suitcase (mid-action) =====
shot(0.0, (t, d) => ({ preset: 'ncliff', rain: true, sedans: [WRECK], fire: FIRE, flash: Math.max(0, 0.5 - t * 2), shake: 0.03 * Math.max(0, 1 - t),
  cam: push(t, d, [NC - 1.4, 0.9, 4.6], [NC - 1.0, 1.1, 3.6]), look: [NC + 0.6, 1.3, -2], fov: zp(t, 54, 10), nofit: true,
  actors: [A('dDan', NC - 0.6 + t * 0.15, 1.4 - t * 0.35, { expr: 'smug', L: 'down', R: 'down', step: t * 3, stride: 8 }, t, { props: [CASE] })] }));
// 2.6 "...but someone was waiting for him." slow push on a man under the road lamp, cigar glow
shot(2.6, (t, d) => ({ preset: 'ncliff', rain: true, sedans: [WRECK], fire: FIRE, cam: push(t, d, [NC - 9, 1.5, 5.5], [NC - 10.4, 1.6, 4.2]), look: [NC - 12, 1.5, 2.2], fov: 44, nofit: true,
  actors: [A('dFix', NC - 12, 2.2, { expr: 'smug', L: 'hip', R: { a: 120, e: 80 }, tilt: -3 }, t, { props: [CIG] })] }));
// ===== 4.5 "His name was Daniel. Drowning in debt" — bills fan onto the table (top-down) =====
shot(4.5, (t, d) => ({ preset: 'nhome', bills: [0, 1, 2].map((k) => ({ x: NO + 2.3 + (k - 1) * 0.2, y: 0.79 + k * 0.002, z: 0.62 + (k % 2) * 0.05, rx: -Math.PI / 2, rz: (k - 1) * 0.35 * eo((t - k * 0.15) * 4), s: 1 })), minD: 0.3,
  cam: push(t, d, [NO + 2.3, 1.5, 0.72], [NO + 2.3, 1.3, 0.7]), look: [NO + 2.3, 0.79, 0.62], fov: zp(t, 50, 6), nofit: true }));
// 6.0 "...with one dangerous plan." Daniel at the table, then looks up into the lens
shot(6.0, (t, d) => ({ preset: 'nhome', bills: [0, 1, 2].map((k) => ({ x: NO + 2.3 + (k - 1) * 0.2, y: 0.79, z: 0.62, rx: -Math.PI / 2, rz: (k - 1) * 0.35, s: 1 })),
  cam: push(t, d, [NO + 2.0, 1.35, 2.6], [NO + 2.1, 1.3, 2.1]), look: [NO + 2.3, 1.1, 0.2], fov: 50,
  actors: [A('dDan', NO + 2.3, 0.05, { expr: t < 0.8 ? 'pained' : 'stern', L: t < 0.8 ? 'temple' : 'down', R: t < 0.8 ? 'temple' : 'fist', sweat: true }, t)] }));
// ===== 7.8 "A fake name." passport macro =====
shot(7.8, (t, d) => ({ preset: 'nhome', pass: { x: NO + 2.3, y: 0.795, z: 0.62, rx: -Math.PI / 2, rz: 0.2 - eo(t * 3) * 0.2, s: 1 }, minD: 0.3,
  cam: push(t, d, [NO + 2.25, 1.15, 0.85], [NO + 2.28, 1.05, 0.78]), look: [NO + 2.3, 0.795, 0.6], fov: zp(t, 46, 8), nofit: true, actors: [popA('ROBERT COLE?', t - 0.15, -0.45, NWHT)] }));
// 8.9 "A staged car crash." the empty car rolls to the cliff edge
shot(8.9, (t, d) => ({ preset: 'ncliff', rain: true, sedans: [{ name: 'black', x: NC - 4 + ez(t / d) * 5.6, z: -1.5 - ez(t / d) * 2.7, ry: 0.5, spin: t * 2 }],
  cam: push(t, d, [NC + 5.5, 1.6, 4.5], [NC + 5.0, 1.6, 3.8]), look: [NC - 1.2, 0.8, -2.6], fov: 52, nofit: true,
  actors: [A('dDan', NC - 5.5, 0.8, { expr: 'stern', L: 'reach', R: 'reach', step: t * 4, stride: 6 }, t)] }));
// 9.9 "...vanished overnight." whoosh — fire erupts, flash + shake
shot(9.9, (t, d) => ({ preset: 'ncliff', rain: true, sedans: [WRECK], fire: { ...FIRE, s: 0.6 + eo(t * 3) * 0.9 }, flash: Math.max(0, 0.8 - t * 2.5), shake: 0.05 * Math.max(0, 1 - t * 1.5),
  cam: push(t, d, [NC + 3.0, 1.0, 2.2], [NC + 2.6, 1.3, 1.4]), look: [NC + 1.6, 0.9, -4.2], fov: zp(t, 52, 10, 5), nofit: true }));
// ===== 10.9 "Only one man knew the truth. His partner..." den, slow push through smoke-dark room =====
shot(10.9, (t, d) => ({ preset: 'nden', mnight: true, fire: { x: MST - 5.15, y: 0.05, z: -0.5, s: 0.35 }, stacks: [{ x: MST - 0.6, y: 0.81, z: -0.85, h: 0.12, ry: 0.3 }, { x: MST - 0.35, y: 0.81, z: -0.8, h: 0.08, ry: -0.2 }],
  cam: push(t, d, [MST + 1.8, 1.55, 2.6], [MST + 1.0, 1.5, 1.4]), look: [MST - 0.1, 1.3, -1.8], fov: 46,
  actors: [FIXD({ expr: 'smug', L: 'hip', R: { a: 125, e: 85 }, tilt: -3 }, t, { props: [CIG] })] }));
// 13.0 "...the man who planned it all." close-up, slow wink
shot(13.0, (t, d) => ({ preset: 'nden', mnight: true, fire: { x: MST - 5.15, y: 0.05, z: -0.5, s: 0.35 }, cam: push(t, d, [MST + 0.25, 1.85, -0.1], [MST + 0.15, 1.85, -0.35]), look: [MST - 0.1, 1.75, -1.85], fov: zp(t, 42, 6, 3),
  actors: [FIXD({ expr: t > 1.0 ? 'mockWink' : 'smug', L: 'hip', R: { a: 125, e: 85 }, tilt: -3 }, t, { props: [CIG] })] }));
// ===== 15.0 "Three days later, his family got the news." cop at the door, red light flashes =====
shot(15.0, (t, d) => ({ preset: 'nhome', police: t, cam: push(t, d, [NO + 0.2, 1.55, 0.2], [NO + 0.5, 1.55, 0.5]), look: [NO + 3.2, 1.3, 2.1], fov: 56,
  actors: [A('dCop', NO + 3.4, 2.2, { expr: 'sad', L: 'belly', R: 'down', headTilt: -6 }, t), A('dWife', NO + 2.3, 1.15, { expr: t > 0.6 ? 'shock' : 'calm', L: t > 0.6 ? 'cheek' : 'down', R: t > 0.6 ? 'cheek' : 'down' }, t)] }));
// 17.0 "Daniel was officially dead." newspaper spins in
shot(17.0, (t, d) => ({ preset: 'nhome', paper: { x: NO, y: 1.3, z: 0, rx: 0, ry: 0, rz: (1 - eo(t * 2.5)) * 6, s: 0.4 + eo(t * 2.5) * 0.6 }, minD: 0.3,
  cam: [NO, 1.3, 0.85], look: [NO, 1.3, 0], fov: 50, nofit: true }));
// ===== 19.0 "His wife collected the life insurance." agent hands the check over, she hides a smile =====
shot(19.0, (t, d) => ({ preset: 'nhome', ncheck: { x: NO - 0.4, y: 1.08, z: -1.0, rx: -0.3, s: 1.2 }, cam: push(t, d, [NO - 0.2, 1.45, 1.6], [NO - 0.3, 1.4, 1.1]), look: [NO - 0.4, 1.15, -1.2], fov: 52,
  actors: [A('dAgent', NO + 0.4, -1.0, { expr: 'calm', L: 'reach', R: 'down' }, t), A('dWife', NO - 1.15, -1.2, { expr: t > 1.0 ? 'smug' : 'sad', L: 'reach', R: 'down', tears: t < 1.0 }, t)] }));
// 20.6 "Ten. Million. Dollars." check macro, three zoom steps
shot(20.6, (t, d) => { const s = t < 0.55 ? 0 : t < 1.05 ? 1 : 2; const tt = [t, t - 0.55, t - 1.05][s]; return { preset: 'nhome', ncheck: { x: NO, y: 1.3, z: 0, s: 1 }, minD: 0.2, shake: tt < 0.12 ? 0.02 : 0,
  cam: [[NO, 1.3, 0.75], [NO + 0.08, 1.31, 0.5], [NO + 0.14, 1.3, 0.32]][s], look: [NO + [0, 0.08, 0.14][s], 1.3, 0], fov: 40 + 6 * (1 - eo(tt * 6)), nofit: true }; });
// ===== 22.6 "But Daniel wasn't dead." hotel, neon flicker, he reads his own obituary =====
shot(22.6, (t, d) => ({ preset: 'nhotel', paper: { x: NH + 1.15, y: 1.25, z: -1.75, rx: -0.1, ry: 0.2, s: 0.75 }, cam: push(t, d, [NH + 0.2, 1.5, 0.8], [NH + 0.55, 1.45, 0.2]), look: [NH + 1.3, 1.45, -2.4], fov: zp(t, 50, 8, 3),
  actors: [A('dDan', NH + 1.55, -2.25, { expr: 'smug', L: 'reach', R: 'reach' }, t)] }));
// 24.4 "...watching it all from a hotel room." on the bed, open case full of cash
shot(24.4, (t, d) => ({ preset: 'nhotel', stacks: [0, 1, 2, 3, 4].map((k) => ({ x: NH - 1.8 + (k % 3) * 0.22, y: 0.68, z: -1.25 + (k > 2 ? 0.2 : 0), h: 0.08, ry: k * 0.3 })), cam: push(t, d, [NH - 0.3, 1.7, 1.2], [NH - 0.6, 1.6, 0.6]), look: [NH - 1.6, 0.9, -1.8], fov: 50,
  actors: [A('dDan', NH - 1.1, -2.1, { expr: 'joy', L: 'up', R: 'up', tilt: 5 }, t, { y: 0.15 })] }));
// ===== 26.2 "Then the phone rang." macro on the ringing phone, music cuts out =====
shot(26.2, (t, d) => ({ preset: 'nhotel', phone: { x: NH - 0.3, y: 0.56, z: -2.5, ry: 0.4, s: 1.1, ring: true }, minD: 0.3, shake: 0.012,
  cam: push(t, d, [NH + 0.25, 0.95, -1.75], [NH + 0.15, 0.9, -1.9]), look: [NH - 0.3, 0.64, -2.5], fov: zp(t, 34, 10, 5), nofit: true }));
// 27.2 CALLER "Enjoy your money, Daniel." half-shadow, lip-synced
shot(27.2, (t, d) => ({ preset: 'nden', mnight: true, fire: { x: MST - 5.15, y: 0.05, z: -0.5, s: 0.35 }, cam: push(t, d, [MST + 0.55, 1.6, 0.1], [MST + 0.4, 1.65, -0.2]), look: [MST - 0.1, 1.6, -1.85], fov: 44,
  actors: [FIXD({ expr: lip(27.2 + t, 'smug'), L: 'phone', R: 'hip', tilt: -4 }, t, { props: [PHN] })] }));
// ===== 28.5 "Daniel froze." dolly-zoom on his face =====
shot(28.5, (t, d) => { const k = ez(t / d); return { preset: 'nhotel', cam: [NH + 0.4, 1.62, -0.2 + k * 1.6], look: [NH + 0.4, 1.55, -2.3], fov: 34 + k * 24, nofit: true,
  actors: [A('dDan', NH + 0.4, -2.2, { expr: 'terror', L: 'phone', R: 'cheek', sweat: true }, t, { props: [PHN] })] }; });
// ===== 31.6 "Then a photo slid under the door." floor-level, photo slides in =====
shot(31.6, (t, d) => ({ preset: 'nhotel', photo: { x: NH + 3.36 - eo((t - 0.2) * 2) * 0.55, y: 0.012, z: 1.4, rx: -Math.PI / 2, rz: Math.PI / 2 + 0.3, s: 1 }, minD: 0.3,
  cam: push(t, d, [NH + 2.45, 0.22, 1.85], [NH + 2.6, 0.2, 1.7]), look: [NH + 3.0, 0.02, 1.4], fov: 50, nofit: true }));
// 33.4 "His wife... with another man." the photo, raised to camera
shot(33.4, (t, d) => ({ preset: 'nhotel', photo: { x: NH, y: 1.4, z: -1, rx: 0, s: 1 }, minD: 0.2, cam: [NH, 1.4, -0.62 + eo(t * 2) * 0.12], look: [NH, 1.4, -1], fov: zp(t, 44, 10, 3), nofit: true }));
// ===== 35.4 "The same man who helped him fake his death." the reveal: wife + partner together in the den =====
shot(35.4, (t, d) => ({ preset: 'nden', mnight: true, fire: { x: MST - 5.15, y: 0.05, z: -0.5, s: 0.35 }, flash: Math.max(0, 0.35 - t), shake: t < 0.25 ? 0.03 : 0,
  cam: push(t, d, [MST + 1.6, 1.5, 1.4], [MST + 1.2, 1.5, 0.9]), look: [MST - 0.3, 1.3, -1.6], fov: 50,
  actors: [A('dFix', MST - 0.7, -1.3, { expr: 'smug', L: { a: 60, e: 40 }, R: 'hip' }, t, { props: [CIG] }), A('dWife', MST + 0.15, -1.25, { expr: 'smug', L: 'hip', R: { a: 120, e: 60 } }, t)] }));
// ===== 37.3 "They planned to erase him." Daniel's photo burns in the fireplace =====
shot(37.3, (t, d) => ({ preset: 'nden', mnight: true, fire: { x: MST + 0.42, y: 0.83, z: -0.66, s: 0.05 + eo(t * 0.8) * 0.06, k: 0.05 }, paper: { x: MST + 0.28, y: 0.826, z: -0.74, rx: -Math.PI / 2, rz: 0.2, s: 0.85 },
  cam: push(t, d, [MST + 0.55, 1.65, 0.45], [MST + 0.45, 1.55, 0.25]), look: [MST + 0.15, 1.1, -1.1], fov: 56, nofit: true,
  actors: [FIXD({ expr: 'smug', L: 'hip', R: { a: 125, e: 85 }, tilt: -3 }, t, { props: [CIG] })] }));
// 40.2 CALLER "Dead men don't need money, Daniel." low angle, cigar
shot(40.2, (t, d) => ({ preset: 'nden', mnight: true, fire: { x: MST - 5.15, y: 0.05, z: -0.5, s: 0.35 }, cam: push(t, d, [MST + 0.3, 1.3, -0.55], [MST + 0.2, 1.32, -0.75]), look: [MST - 0.1, 1.85, -1.85], fov: zp(t, 46, 8, 3),
  actors: [FIXD({ expr: lip(40.2 + t, 'angry'), L: 'phone', R: { a: 125, e: 85 }, tilt: 3 }, t, { props: [PHN, { ...CIG, hand: 1 }] })] }));
// ===== 41.9 "He ran to the airport." running through the terminal =====
shot(41.9, (t, d) => ({ preset: 'nair', cam: push(t, d, [NA - 4, 1.4, 4.5], [NA - 1.8, 1.4, 4.0]), look: [NA + 1, 1.3, -2], fov: 52, 
  actors: [A('dDan', NA - 3.5 + t * 2.6, 1.2 - t * 0.6, { expr: 'nervous', L: 'reach', R: 'down', step: t * 7, stride: 18, sweat: true }, t, { props: [CASE] })] }));
// 43.2 "His bank account? Empty." clerk shakes her head, $0.00
shot(43.2, (t, d) => ({ preset: 'nair', cam: push(t, d, [NA - 1.3, 1.55, -2.2], [NA - 1.2, 1.55, -2.6]), look: [NA - 1, 1.4, -4.8], fov: zp(t, 48, 8, 5),
  actors: [A('dClerk', NA - 1, -4.9, { expr: 'sad', L: 'down', R: { a: 45, e: 20 }, headTilt: 8 * Math.sin(t * 9) }, t), popA('$0.00', t - 0.2, -0.32, NRED)] }));
// 44.3 "His passport? Cancelled." stamp slams
shot(44.3, (t, d) => ({ preset: 'nair', [t > 0.35 ? 'passx' : 'pass']: { x: NA + 3.4, y: 1.15, z: -0.5, rx: -Math.PI / 2, rz: -0.4, s: 1 }, minD: 0.3, shake: t > 0.35 && t < 0.5 ? 0.04 : 0, flash: t > 0.35 && t < 0.45 ? 0.3 : 0,
  cam: [NA + 3.3, 1.65, -0.2], look: [NA + 3.4, 1.15, -0.5], fov: 44, nofit: true }));
// ===== 45.9 DANIEL "I'm Daniel! I'm alive!" guard drags him, passengers stare =====
shot(45.9, (t, d) => ({ preset: 'nair', shake: 0.015, cam: push(t, d, [NA + 2.4, 1.5, 3.2], [NA + 2.2, 1.55, 2.5]), look: [NA + 2.4, 1.4, 0], fov: 52,
  actors: [A('dDan', NA + 2.0, 0.4, { expr: lip(45.9 + t, 'scream'), L: { a: 160, e: 30 }, R: 'reach', tilt: -8, sweat: true }, t), A('dGuard', NA + 2.9, 0.1, { expr: 'stern', L: 'reach', R: 'down' }, t), A('dClerk', NA + 0.9, -0.6, { expr: 'shock', L: 'cheek', R: 'cheek' }, t)] }));
// ===== 47.5 "He faked his death..." the cemetery in the rain, slow push toward his own grave =====
shot(47.5, (t, d) => ({ preset: 'ngrave', rain: true, cam: push(t, d, [NG + 1.6, 1.3, 4.4], [NG + 1.0, 1.35, 2.6]), look: [NG - 0.2, 1.0, -1], fov: 50,
  actors: [A('dDan', NG + 0.9, -0.1, { expr: 'sad', L: 'down', R: 'down', headTilt: -6 }, t)] }));
// 50.8 "...couldn't prove he was alive." the name on the stone, then pull up and away
shot(50.8, (t, d) => { const k = ez(t / d); return { preset: 'ngrave', rain: true, cam: [NG + 0.2 + k * 1.5, 0.9 + k * 3.2, -0.2 + k * 5.5], look: [NG, 0.8, -1], fov: 40 + k * 10, nofit: true,
  actors: [A('dDan', NG + 0.9, -0.1, { expr: 'sad', L: 'down', R: 'down', headTilt: -6 }, t)] }; });
