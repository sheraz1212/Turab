// THE J CONTACT — vertical 1080x1920, 62.5 s. Fiction. Cheating wife + best friend, garage, car fight, kitchen knife, insurance twist.
const AP = 102000, IX = AP + 20;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
const JRED = ['#ffe0d8', '#ff4a3a', '#a81a10'], WHT = ['#ffffff', '#e8ecf4', '#8a96aa'], GLD = ['#fff6d0', '#ffd860', '#c89020'];
const zp = (t, f, a = 8, k = 4) => f + a * (1 - eo(t * k));
const tagT = (s, t) => hud((p) => { const g = p.g, k = eo(t * 5); g.save(); g.translate(300, 300); g.scale(k, k); g.font = '900 34px Arial Black, Arial'; { const fw = g.measureText(s).width + 50; if (fw > 560) g.scale(560 / fw, 560 / fw); } const w = g.measureText(s).width + 50; g.fillStyle = 'rgba(8,10,16,.85)'; g.beginPath(); g.roundRect(-w / 2, -30, w, 60, 10); g.fill(); g.strokeStyle = '#d8141e'; g.lineWidth = 4; g.stroke(); g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText(s, 0, 12); g.restore(); }, 0.55, 0.36);
const splat = (t, up = 0.05) => hud((p) => { const g = p.g, a = eo(t * 9), r = NRN(77); g.save(); g.translate(300, 300); g.scale(a * 1.25, a * 1.25); g.fillStyle = 'rgba(140,0,16,.9)'; g.beginPath(); g.ellipse(0, 0, 110, 80, 0.3, 0, 7); g.fill(); for (let i = 0; i < 30; i++) { const an = r() * 7, d = 70 + r() * 150, s = 5 + r() * 18; g.beginPath(); g.arc(Math.cos(an) * d, Math.sin(an) * d * 0.8, s, 0, 7); g.fill(); if (i % 4 === 0) { g.lineWidth = 6; g.strokeStyle = 'rgba(140,0,16,.9)'; g.beginPath(); g.moveTo(Math.cos(an) * 60, Math.sin(an) * 50); g.lineTo(Math.cos(an) * d, Math.sin(an) * d * 0.8); g.stroke(); } } g.restore(); }, up, 0.5);
const KNF = (o = {}) => ({ kind: 'knife', hand: 1, s: 1.3, ...o });
const QSX = 110000, QKX = 111000, QGX = 112000, QCX = 113000;
const NRN = (sd) => { let x = sd * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
// actors
const RY = (x, z, o, t, e) => A('jRyan', x, z, { L: 'down', R: 'down', ...o }, t, e), LI = (x, z, o, t, e) => A('jLila', x, z, { L: 'down', R: 'down', ...o }, t, e), JK = (x, z, o, t, e) => A('jJake', x, z, { L: 'down', R: 'down', ...o }, t, e);
const SEAT = { y: -0.38, s: 0.86, headOnly: 560 };
const KN0 = (o = {}) => ({ x: QKX - 0.6, y: 0.795, z: -1.62, rx: -Math.PI / 2, ry: 0.3, rz: 0, s: 1, ...o });
// ---------- garage couple positions ----------
const GL0 = QGX + 4.45, GJ0 = QGX + 4.95, GZ = 0.0;

// ================= HOOK =================
// 0.0 flash-forward: dark kitchen, tube flickers, a drawer slides open, a knife flashes
shot(0.0, (t, d) => ({ preset: 'qk', kflick: true, drawer: 0.3 + eo(t * 2) * 0.7, knife: KN0({ glint: Math.max(0, Math.sin(t * 5)) }), expo: 0.8, shake: t < 0.15 ? 0.03 : 0,
  cam: push(t, d, [QKX - 0.55, 1.05, -0.85], [QKX - 0.58, 0.98, -1.15]), look: [QKX - 0.6, 0.75, -1.75], fov: zp(t, 44, 10), nofit: true, minD: 0.2, roll: -6 }));
// 1.5 "his wife's phone said she was asleep." phone glowing in the dark car — ASLEEP, 2:04
shot(1.5, (t, d) => ({ preset: 'qcar', qphone: { x: QCX - 0.3, y: 1.05, z: -0.15, rx: -0.15, ry: 0.15, s: 1, scr: 'sleep' },
  cam: push(t, d, [QCX - 0.3, 1.1, 0.12], [QCX - 0.3, 1.08, 0.03]), look: [QCX - 0.3, 1.05, -0.15], fov: 40, nofit: true, minD: 0.1 }));
// 3.2 "But her car was parked outside his best friend's house." street wide: red car, lit window
shot(3.2, (t, d) => ({ preset: 'qst', cam: push(t, d, [QSX - 4.5, 1.3, 9.5], [QSX - 3.5, 1.5, 8.0]), look: [QSX + 0.5, 1.8, -6], fov: 50, nofit: true, actors: [tagT('THURSDAY · 2:04 AM', t - 0.2)] }));
// 4.7 Ryan's phone map shows LILA — at 14 Oak Lane, the house right behind it
shot(4.7, (t, d) => ({ preset: 'qst', qphone: { x: QSX - 1.25, y: 1.25, z: 6.6, rx: 0, ry: -0.15, s: 1.4, scr: 'map' },
  cam: push(t, d, [QSX - 1.2, 1.32, 7.05], [QSX - 1.22, 1.3, 6.92]), look: [QSX - 1.25, 1.25, 6.6], fov: 46, nofit: true, minD: 0.1 }));

// ================= THE LIE =================
// 6.1 RYAN: "Where were you last night?" kitchen morning, he grips the counter
shot(6.1, (t, d) => ({ preset: 'qk', cam: push(t, d, [QKX - 1.6, 1.55, 0.6], [QKX - 1.5, 1.55, 0.25]), look: [QKX - 1.1, 1.45, -1.4], fov: 44,
  actors: [RY(QKX - 1.1, -1.45, { expr: lip(6.1 + t, 'stern'), L: 'down', R: 'point', talk: true }, t)] }));
// 7.4 LILA: "In bed, babe. Where else would I be?" smiling lie, coffee mug
shot(7.4, (t, d) => ({ preset: 'qk', cam: push(t, d, [QKX + 0.9, 1.6, 0.4], [QKX + 0.85, 1.58, 0.1]), look: [QKX + 0.6, 1.5, -1.5], fov: 44,
  actors: [LI(QKX + 0.6, -1.5, { expr: lip(7.4 + t, 'smile'), L: 'down', R: 'belly', headTilt: 8 }, t, { props: [{ kind: 'mug', hand: 1, s: 1.1 }] })] }));
// 9.2 "Then he found a second phone." her red bag on the table, a pink phone buzzing inside
shot(9.2, (t, d) => ({ preset: 'qk', bag: { x: QKX - 0.6, y: 0.79, z: 0.55, ry: 0.4, s: 1.3 }, qphone2: { x: QKX - 0.35, y: 0.8, z: 0.75, rx: -Math.PI / 2, rz: 0.5 + Math.sin(t * 60) * 0.03, s: 1.1, scr: 'contact' },
  cam: push(t, d, [QKX + 0.3, 1.6, 2.1], [QKX + 0.15, 1.45, 1.75]), look: [QKX - 0.5, 0.85, 0.6], fov: 42, nofit: true, minD: 0.3, shake: Math.sin(t * 40) > 0.6 ? 0.004 : 0 }));
// 10.6 Ryan holds it up — shock
shot(10.6, (t, d) => ({ preset: 'qk', cam: push(t, d, [QKX - 0.6, 1.6, 1.3], [QKX - 0.6, 1.58, 0.95]), look: [QKX - 0.6, 1.5, -0.6], fov: 44,
  actors: [RY(QKX - 0.6, -0.6, { expr: 'shock', L: 'down', R: 'phone' }, t, { props: [{ kind: 'phone', hand: 1, s: 1.2, ang: -1.75 }] })] }));
// 11.6 "One contact. Just the letter J." screen macro
shot(11.6, (t, d) => ({ preset: 'qk', qphone2: { x: QKX - 0.6, y: 1.4, z: 0.2, s: 1.3, scr: 'contact' }, flash: t > 0.9 && t < 1.0 ? 0.35 : 0,
  cam: push(t, d, [QKX - 0.6, 1.4, 0.55], [QKX - 0.6, 1.43, 0.36]), look: [QKX - 0.6, 1.43, 0.2], fov: 44, nofit: true, minD: 0.1 }));
// 13.3 LILA (v.o.): "He can't know. Not yet." the chat thread
shot(13.3, (t, d) => ({ preset: 'qk', qphone2: { x: QKX - 0.6, y: 1.4, z: 0.2, s: 1.3, scr: 'msg' },
  cam: push(t, d, [QKX - 0.62, 1.38, 0.5], [QKX - 0.6, 1.36, 0.34]), look: [QKX - 0.6, 1.36, 0.2], fov: 44, nofit: true, minD: 0.1, roll: 3 }));

// ================= THE GARAGE =================
// 14.8 "Next Thursday, he followed her to an empty parking garage…" low dolly down the lane
shot(14.8, (t, d) => ({ preset: 'qg', gflick: true, cam: push(t, d, [QGX - 7, 0.7, 0.2], [QGX - 4.5, 0.9, 0.0]), look: [QGX + 4, 1.0, 0], fov: 50, nofit: true,
  actors: [LI(GL0, GZ, { expr: 'smug', L: 'hip', R: 'down' }, t, { s: 1 }), JK(GJ0, GZ - 0.1, { expr: 'smug', L: 'down', R: 'hip' }, t), tagT('NEXT THURSDAY · 2:00 AM', t - 0.2)] }));
// 17.0 "…and hid behind a pillar." Ryan presses against the pillar, eyes wide
shot(17.0, (t, d) => ({ preset: 'qg', cam: push(t, d, [QGX + 2.2, 1.55, 5.6], [QGX + 2.4, 1.55, 5.2]), look: [QGX + 3.4, 1.45, 3.9], fov: 46,
  actors: [RY(QGX + 3.35, 4.05, { expr: 'nervous', L: 'down', R: 'down', headTilt: 6 }, t)] }));
// 19.3 LILA: "He's so boring…" over Ryan's shoulder past the pillar
shot(19.3, (t, d) => ({ preset: 'qg', cam: push(t, d, [QGX + 3.85, 1.6, 6.6], [QGX + 3.95, 1.6, 5.9]), look: [QGX + 4.7, 1.45, 0], fov: 40,
  actors: [LI(GL0, GZ, { expr: lip(19.3 + t, 'mock'), L: 'hip', R: 'wave', talk: true, tilt: -3 }, t), JK(GJ0, GZ - 0.1, { expr: 'laugh', L: 'belly', R: 'down', tilt: 4 }, t)] }));
// 21.0 close on Lila's mocking face
shot(21.0, (t, d) => ({ preset: 'qg', cam: push(t, d, [GL0 - 0.3, 1.6, 1.9], [GL0 - 0.25, 1.6, 1.5]), look: [GL0, 1.5, GZ], fov: 42,
  actors: [LI(GL0, GZ, { expr: lip(19.3 + 1.7 + t, 'mockSquint'), L: 'hip', R: 'shrug', talk: true }, t)] }));
// 22.5 JAKE: "He was boring in third grade too…" smug, gold watch flash
shot(22.5, (t, d) => ({ preset: 'qg', cam: push(t, d, [GJ0 + 0.35, 1.62, 1.9], [GJ0 + 0.3, 1.6, 1.5]), look: [GJ0, 1.5, GZ - 0.1], fov: 42,
  actors: [JK(GJ0, GZ - 0.1, { expr: lip(22.5 + t, 'mockWink'), L: 'thumb', R: 'hip', talk: true, tilt: 3 }, t)] }));
// 24.3 Ryan behind the pillar — jaw clenched
shot(24.3, (t, d) => ({ preset: 'qg', cam: push(t, d, [QGX + 3.6, 1.6, 5.2], [QGX + 3.55, 1.6, 4.9]), look: [QGX + 3.35, 1.5, 4.05], fov: 42, minD: 0.8,
  actors: [RY(QGX + 3.35, 4.05, { expr: 'grit', L: 'fist', R: 'down' }, t)] }));
// 25.6 LILA: "He doesn't even notice when I'm gone." both laughing two-shot
shot(25.6, (t, d) => ({ preset: 'qg', cam: push(t, d, [GL0 + 0.25, 1.5, 2.6], [GL0 + 0.25, 1.52, 2.2]), look: [GL0 + 0.25, 1.4, GZ], fov: 44,
  actors: [LI(GL0, GZ, { expr: lip(25.6 + t, 'mock'), L: 'belly', R: 'point', talk: true, tilt: -4 }, t), JK(GJ0, GZ - 0.1, { expr: 'laugh', L: 'belly', R: 'down', tilt: 5 }, t)] }));
// 27.5 JAKE: "He never notices anything. That's what makes this so easy." arm round her, low angle
shot(27.5, (t, d) => ({ preset: 'qg', cam: push(t, d, [GJ0 + 0.5, 1.05, 2.0], [GJ0 + 0.4, 1.1, 1.6]), look: [GJ0 - 0.2, 1.6, GZ], fov: 46,
  actors: [LI(GL0 + 0.1, GZ, { expr: 'smug', L: 'down', R: 'hip' }, t), JK(GJ0, GZ - 0.1, { expr: lip(27.5 + t, 'smug'), L: 'reach', R: 'hip', talk: true }, t)] }));
// 29.4 Ryan's eyes — light flickers
shot(29.4, (t, d) => ({ preset: 'qg', gflick: true, cam: push(t, d, [QGX + 3.45, 1.6, 4.85], [QGX + 3.42, 1.6, 4.7]), look: [QGX + 3.35, 1.58, 4.05], fov: 40, minD: 0.5,
  actors: [RY(QGX + 3.35, 4.05, { expr: 'shock', L: 'down', R: 'down' }, t)] }));
// 30.4 "Then Jake kissed his wife." the kiss, framed past the pillar edge
shot(30.4, (t, d) => ({ preset: 'qg', gflick: true, cam: push(t, d, [QGX + 3.9, 1.55, 5.2], [QGX + 4.1, 1.55, 4.4]), look: [GL0 + 0.25, 1.55, GZ], fov: 36,
  actors: [LI(GL0 + 0.12, GZ, { expr: 'smug', L: 'down', R: 'reach', headTilt: 14, tilt: 6 }, t), JK(GJ0 - 0.12, GZ - 0.05, { expr: 'smug', L: 'reach', R: 'down', headTilt: -14, tilt: -6 }, t)] }));
// 31.4 Ryan — rage boils, shake
shot(31.4, (t, d) => ({ preset: 'qg', shake: 0.012, cam: push(t, d, [QGX + 3.5, 1.5, 5.3], [QGX + 3.45, 1.52, 4.95]), look: [QGX + 3.35, 1.55, 4.05], fov: 42, minD: 0.6, roll: -4,
  actors: [RY(QGX + 3.35, 4.05, { expr: 'rage', L: 'fist', R: 'fist', blush: 1 }, t)] }));
// 32.3 RYAN: "Get in the car. Now." he steps out pointing; they freeze
shot(32.3, (t, d) => ({ preset: 'qg', cam: push(t, d, [GL0 + 0.6, 1.5, -2.6], [GL0 + 0.5, 1.5, -2.2]), look: [QGX + 3.6, 1.45, 2.5], fov: 48,
  actors: [RY(QGX + 3.6, 2.6 - eo(t * 2) * 0.6, { expr: lip(32.3 + t, 'rage'), L: 'fist', R: 'point', talk: true, step: t * 3, stride: 6 }, t), LI(GL0, GZ, { expr: 'terror', L: 'up', R: 'cheek' }, t), JK(GJ0, GZ - 0.1, { expr: 'shock', L: 'up', R: 'down' }, t)] }));

// ================= THE CAR =================
// 33.5 RYAN: "Boring? I worked double shifts for you!" rain, passing lights, he slams the wheel
shot(33.5, (t, d) => ({ preset: 'qcar', shake: Math.abs(Math.sin(t * 3)) > 0.9 ? 0.015 : 0.003, cam: push(t, d, [QCX - 0.2, 1.18, -0.5], [QCX - 0.25, 1.16, -0.38]), look: [QCX - 0.42, 1.12, 0.35], fov: 46, minD: 0.2,
  actors: [RY(QCX - 0.42, 0.3, { expr: lip(33.5 + t, 'yell'), L: 'fist', R: 'point', talk: true, blush: 1 }, t, SEAT)] }));
// 35.7 LILA: "Ryan, it's not what you think!"
shot(35.7, (t, d) => ({ preset: 'qcar', cam: push(t, d, [QCX + 0.2, 1.18, -0.5], [QCX + 0.25, 1.16, -0.38]), look: [QCX + 0.42, 1.12, 0.35], fov: 46, minD: 0.2,
  actors: [LI(QCX + 0.42, 0.3, { expr: lip(35.7 + t, 'nervous'), L: 'up', R: 'up', talk: true, sweat: 1 }, t, SEAT)] }));
// 37.2 RYAN: "I heard every word. Every. Single. Word." two-shot through the rainy windshield
shot(37.2, (t, d) => ({ preset: 'qcar', cam: push(t, d, [QCX, 1.32, -0.5], [QCX, 1.3, -0.42]), look: [QCX, 1.15, 0.3], fov: 70, nofit: true,
  actors: [RY(QCX - 0.42, 0.3, { expr: lip(37.2 + t, 'rage'), L: 'fist', R: 'point', talk: true, headTilt: -8 }, t, SEAT), LI(QCX + 0.42, 0.3, { expr: 'terror', L: 'up', R: 'down', headTilt: 10 }, t, SEAT)] }));
// 39.2 LILA: "Please… you're scaring me." tears
shot(39.2, (t, d) => ({ preset: 'qcar', cam: push(t, d, [QCX + 0.22, 1.16, -0.4], [QCX + 0.27, 1.15, -0.3]), look: [QCX + 0.42, 1.14, 0.35], fov: 44, minD: 0.2,
  actors: [LI(QCX + 0.42, 0.3, { expr: lip(39.2 + t, 'terror'), L: 'up', R: 'cheek', tears: 1, talk: true }, t, SEAT)] }));
// 40.6 RYAN: "Now you notice me." slow creep in, cold stare, the light leaves his face
shot(40.6, (t, d) => ({ preset: 'qcar', expo: 1.12 - t * 0.25, cam: push(t, d, [QCX - 0.28, 1.15, -0.4], [QCX - 0.33, 1.15, -0.2]), look: [QCX - 0.42, 1.16, 0.35], fov: 42, minD: 0.15,
  actors: [RY(QCX - 0.42, 0.3, { expr: lip(40.6 + t, 'stern'), L: 'down', R: 'down' }, t, SEAT)] }));

// ================= THE KITCHEN =================
// 42.2 "In the kitchen, he slowly opened a drawer." the tube flickers, drawer slides, knife catches the light
shot(42.2, (t, d) => ({ preset: 'qk', kflick: true, expo: 0.85, drawer: ez(t / 1.1), knife: KN0({ glint: t > 0.8 ? Math.max(0, Math.sin((t - 0.8) * 6)) : 0 }),
  cam: push(t, d, [QKX - 0.9, 1.2, -0.75], [QKX - 0.75, 1.1, -1.0]), look: [QKX - 0.6, 0.75, -1.75], fov: 44, nofit: true, minD: 0.2 }));
// 43.4 Lila turns — wide eyes, the blade in his hand
shot(43.4, (t, d) => ({ preset: 'qk', kflick: true, expo: 0.85, cam: push(t, d, [QKX + 1.25, 1.6, -0.6], [QKX + 1.2, 1.6, -0.85]), look: [QKX + 1.2, 1.55, -1.9], fov: 42, minD: 0.4,
  actors: [LI(QKX + 1.2, -1.9, { expr: 'terror', L: 'up', R: 'up', sweat: 1 }, t)] }));
// 44.5 "The neighbors heard one scream." shadows on the wall: his arm rises
shot(44.5, (t, d) => ({ preset: 'qk', kflick: true, expo: 0.75, shadow: Math.min(1, t / 0.65), shake: t > 0.45 && t < 0.6 ? 0.02 : 0, cam: push(t, d, [QKX + 1.9, 1.45, -0.6], [QKX + 1.9, 1.5, -0.9]), look: [QKX + 1.9, 1.5, -2.5], fov: 50, nofit: true }));
// 45.2 THE STRIKE: he raises the knife over her… drives it into her — blood sprays the wall and her dress
shot(45.2, (t, d) => { const hit = t > 0.22, h = t - 0.22; return { preset: 'qk', expo: 0.92, shake: hit && h < 0.2 ? 0.04 : 0, flash: hit && h < 0.06 ? 0.4 : 0,
  knife: hit ? { x: QKX + 0.72, y: 1.05, z: -1.6, rz: -0.2, s: 2.4, blood: true } : null,
  blood: hit ? [{ x: QKX + 1.2, y: 1.25, z: -2.52, rx: 0, s: 1.1 * eo(h * 9), k: 1 }, { x: QKX + 0.96, y: 1.02, z: -1.6, rx: 0, s: 0.45 * eo(h * 6), k: 1 }, { x: QKX + 1.0, y: 0.006, z: -1.35, s: 0.4 * eo(h * 4), k: 0 }] : [],
  cam: push(t, d, [QKX + 0.6, 1.45, 0.45], [QKX + 0.62, 1.42, 0.05]), look: [QKX + 0.7, 1.3, -1.6], fov: 46, nofit: true,
  actors: [RY(QKX + 0.25 + (hit ? 0.15 : 0), -1.55, { expr: 'rage', L: 'fist', R: hit ? 'reach' : 'up', blush: 1 }, t, { props: hit ? [] : [KNF({ s: 1.9, ang: -1.6, glint: 1 })] }), LI(QKX + 1.0, -1.65, { expr: hit ? 'scream' : 'terror', L: 'up', R: 'up', tilt: hit ? -12 : 0 }, t), ...(hit ? [splat(h, 0.02)] : [])] }; });
// 45.85 close on her face — the scream, blood on her dress, blood drips off the blade
shot(45.85, (t, d) => ({ preset: 'qk', expo: 0.9, kflick: true, shake: 0.008, knife: { x: QKX + 0.72 - t * 0.6, y: 1.05 - t * 0.2, z: -1.5, rz: -0.2 - t * 0.6, s: 2.4, blood: true },
  blood: [{ x: QKX + 1.0, y: 1.05, z: -1.62, rx: 0, s: 0.55, k: 1 }, { x: QKX + 1.25, y: 1.4, z: -2.52, rx: 0, s: 1.1, k: 1 }, { x: QKX + 0.7, y: 0.006, z: -1.3, s: 0.15 + t * 0.4, k: 2 }],
  cam: push(t, d, [QKX + 1.0, 1.5, -0.55], [QKX + 1.0, 1.48, -0.75]), look: [QKX + 1.0, 1.35, -1.65], fov: 46, minD: 0.4, roll: 6,
  actors: [LI(QKX + 1.0, -1.65, { expr: 'scream', L: 'up', R: 'belly', tilt: -10 + t * 30 }, t)] }));
// 46.3 the light dies — black, a glass hits the floor and shatters
shot(46.3, (t, d) => ({ preset: 'qk', klight: t < 0.15 ? 1 : 0.0, fridge: 0.55, expo: 0.95, qglass: { x: QKX + 0.6, y: 0.003, z: -0.5, broken: Math.min(1, t * 3) },
  blood: [{ x: QKX + 0.8, y: 0.004, z: -0.8, s: 0.35, k: 0 }, { x: QKX + 0.35, y: 0.004, z: -0.6, s: 0.18, k: 2 }, { x: QKX + 1.1, y: 0.004, z: -1.1, s: 0.25, k: 2 }],
  cam: push(t, d, [QKX + 0.1, 0.35, 0.35], [QKX + 0.2, 0.3, 0.2]), look: [QKX + 0.9, 0.05, -1.0], fov: 46, nofit: true, minD: 0.2 }));
// 47.6 RYAN: "She was cheating. I did it." on the floor, phone to his ear, police lights in the window
shot(47.6, (t, d) => ({ preset: 'qk', klight: 0.35, fridge: 0.55, kpolice: true, knife: KN0({ x: QKX - 0.3, y: 0.01, z: -0.85, ry: 1.1, s: 1.6, blood: true }),
  blood: [{ x: QKX + 0.1, y: 0.004, z: -0.75, s: 0.35, k: 0 }],
  cam: push(t, d, [QKX + 0.1, 1.55, 0.7], [QKX + 0.05, 1.5, 0.45]), look: [QKX - 0.6, 0.55, -1.3], fov: 50,
  actors: [RY(QKX - 0.7, -1.6, { expr: lip(47.6 + t, 'worried'), L: 'down', R: 'phone', talk: true }, t, { y: -0.8, props: [{ kind: 'phone', hand: 1, s: 1.2, ang: -1.75 }] })] }));

// ================= THE TWIST =================
// 48.8 "But in her bag, detectives found an envelope." detective at the table, police strobes
shot(48.8, (t, d) => ({ preset: 'qk', kpolice: true, klight: 0.8, bag: { x: QKX - 0.75, y: 0.79, z: 0.5, ry: 0.3, s: 1.3 }, qenv: { x: QKX - 0.4, y: 0.81, z: 0.7, rx: -Math.PI / 2, rz: 0.3, s: 1 },
  cam: push(t, d, [QKX - 0.6, 1.55, 2.6], [QKX - 0.6, 1.5, 2.2]), look: [QKX - 0.6, 1.2, 0.2], fov: 46,
  actors: [A('aDet', QKX - 0.6, -0.05, { expr: 'stern', L: 'reach', R: 'down' }, t), A('aOff', QKX + 0.8, -0.6, { expr: 'stern', L: 'down', R: 'hip' }, t)] }));
// 50.8 the policy slides out of the envelope
shot(50.8, (t, d) => ({ preset: 'qk', kpolice: true, qenv: { x: QKX - 0.6, y: 0.81, z: 0.7, rx: -Math.PI / 2, s: 1 }, policy: { x: QKX - 0.6, y: 0.825, z: 0.7 - eo(t * 0.8) * 0.26, rx: -Math.PI / 2, s: 1 },
  cam: push(t, d, [QKX - 0.6, 1.4, 1.15], [QKX - 0.6, 1.3, 1.0]), look: [QKX - 0.6, 0.82, 0.5], fov: 46, nofit: true, minD: 0.2 }));
// 52.6 "A two-million-dollar life insurance policy… on Ryan."
shot(52.6, (t, d) => ({ preset: 'qk', kpolice: true, policy: { x: QKX - 0.6, y: 1.3, z: 0.5, s: 1 }, cam: push(t, d, [QKX - 0.6, 1.36, 0.98], [QKX - 0.58, 1.36, 0.82]), look: [QKX - 0.58, 1.34, 0.5], fov: 44, nofit: true, minD: 0.1,
  actors: [popA('$2,000,000', t - 0.9, 0.55, GLD)] }));
// 55.3 "Witness signature: Jake." push onto the circled signature
shot(55.3, (t, d) => ({ preset: 'qk', kpolice: true, policy: { x: QKX - 0.6, y: 1.3, z: 0.5, s: 1 }, flash: t < 0.08 ? 0.4 : 0, cam: push(t, d, [QKX - 0.62, 1.15, 0.78], [QKX - 0.63, 1.14, 0.68]), look: [QKX - 0.63, 1.13, 0.5], fov: 44, nofit: true, minD: 0.1, roll: -4 }));
// 56.5 "So easy…" flashback: Jake and Lila grin with the policy, cold grade
shot(56.5, (t, d) => ({ preset: 'qg', sat: 0.35, expo: 0.95, gflick: true, policy: { x: GJ0 - 0.2, y: 1.25, z: GZ + 0.35, ry: -0.2, s: 1 }, cam: push(t, d, [GL0 + 0.3, 1.5, 2.4], [GL0 + 0.3, 1.5, 2.0]), look: [GL0 + 0.25, 1.45, GZ], fov: 44,
  actors: [LI(GL0, GZ, { expr: 'mockCool', L: 'hip', R: 'down' }, t), JK(GJ0, GZ - 0.1, { expr: 'smug', L: 'reach', R: 'hip' }, t)] }));
// 57.6 "…they were going to kill him first." Jake in handcuffs on his lawn, police lights
shot(57.6, (t, d) => ({ preset: 'qst', pcars: [{ x: QSX - 3.5, z: 4.5, ry: 0.3 }, { x: QSX + 5, z: 5, ry: -0.4 }], cam: push(t, d, [QSX - 0.5, 1.5, 2.2], [QSX - 0.4, 1.5, 1.6]), look: [QSX + 0.2, 1.45, -2.5], fov: 46,
  actors: [JK(QSX + 0.2, -2.6, { expr: 'terror', L: 'down', R: 'down', sweat: 1 }, t), A('aOff', QSX - 0.5, -2.4, { expr: 'stern', L: 'reach', R: 'down' }, t)] }));

// ================= ENDING =================
// 58.8 "Now Ryan has twenty-five years to think about it…" cell door slams
shot(58.8, (t, d) => ({ preset: 'aprison', cell: Math.max(0, 1 - t * 2.2), shake: t > 0.42 && t < 0.6 ? 0.02 : 0, cam: push(t, d, [AP + 0.6, 1.6, 2.4], [AP + 0.5, 1.62, 1.6]), look: [AP + 0.4, 1.6, -1.2], fov: 44,
  actors: [A('jRyanP', AP + 0.45, -1.1, { expr: 'stern', L: 'down', R: 'down' }, t), popA('25 YEARS', t - 0.5, 0.55, JRED)] }));
// 60.9 "…he beat them by one night." push into his eyes, a tiny smirk
shot(60.9, (t, d) => ({ preset: 'aprison', cam: push(t, d, [AP + 0.5, 1.62, 0.6], [AP + 0.47, 1.62, 0.0]), look: [AP + 0.45, 1.6, -1.1], fov: 40, minD: 0.4,
  actors: [A('jRyanP', AP + 0.45, -1.1, { expr: t > 0.8 ? 'smug' : 'stern', L: 'down', R: 'down' }, t)] }));
