// MURDER IN THE HAMPTONS (Ted Ammon, 2001) — 16:9 long video, ~151 s. Thriller grade: cold, dark, dutch angles, flicker, stares.
const MST = 70000, MEX = 71000, JSY = 81000, JB = 82000, JC = 83000, AB = 100000, AH = 101000, AP = 102000, AD = 103000, FZ = -14, DZ = 1.6, IX = AP + 20;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
const ARED = ['#ffe0d8', '#ff4a3a', '#a81a10'], WHT = ['#ffffff', '#e8ecf4', '#8a96aa'], GLD = ['#fff6d0', '#ffd860', '#c89020'];
const zp = (t, f, a = 8, k = 4) => f + a * (1 - eo(t * k));
const tagT = (s, t) => hud((p) => { const g = p.g, k = eo(t * 5); g.save(); g.translate(300, 300); g.scale(k, k); g.font = '900 34px Arial Black, Arial'; { const fw = g.measureText(s).width + 50; if (fw > 580) g.scale(580 / fw, 580 / fw); } const w = g.measureText(s).width + 50; g.fillStyle = 'rgba(8,10,16,.85)'; g.beginPath(); g.roundRect(-w / 2, -30, w, 60, 10); g.fill(); g.strokeStyle = '#d8141e'; g.lineWidth = 4; g.stroke(); g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText(s, 0, 12); g.restore(); }, -0.04, 0.34);
const recT = (s, t) => hud((p) => { const g = p.g; g.save(); g.translate(300, 300); g.font = 'bold 30px Courier New'; g.textAlign = 'center'; g.fillStyle = Math.sin(t * 8) > 0 ? '#ff2020' : 'rgba(255,32,32,.25)'; g.beginPath(); g.arc(-150, -10, 12, 0, 7); g.fill(); g.fillStyle = '#e8f4e8'; g.fillText(s, 20, 0); g.restore(); }, 0.06, 0.3, { right: -0.72 });
const MON = (x, y, z, ry, walk, s = 1) => ({ x, y, z, ry, walk, s });
// mansion props: security cams on the portico columns + facade corners
const CAMS0 = (pan = 0, on) => [{ x: MEX - 6.25, y: 3.6, z: FZ + 3.68, ry: 0, pan, tilt: 0.25, on, s: 1.6 }, { x: MEX + 6.25, y: 3.6, z: FZ + 3.68, ry: 0, pan: -pan, tilt: 0.25, on, s: 1.6 }, { x: MEX - 10.6, y: 9.5, z: FZ + 0.15, ry: 0.4, tilt: 0.5, on, s: 2 }, { x: MEX + 10.6, y: 9.5, z: FZ + 0.15, ry: -0.4, tilt: 0.5, on, s: 2 }];
const HALLCAM = { x: AB + 9.4, y: 3.2, z: DZ - 1.3, ry: -0.9, tilt: 0.45, s: 1.2 }, BEDCAM = { x: AB + 3.3, y: 3.2, z: -2.75, ry: -0.8, tilt: 0.55, s: 1.2 };
const KEYP = (on) => ({ x: AB + 4.6, y: 1.45, z: DZ - 1.53, ry: 0, on });
const POLICE = [{ x: MEX - 5.5, z: 9, ry: 0.5 }, { x: MEX + 6, z: 8, ry: -0.6 }, { x: MEX + 1.5, z: 13, ry: Math.PI / 2 }];
const TAPE = [{ x: MEX - 4.5, y: 1.0, z: -6.5, w: 7, ry: 0.05 }, { x: MEX + 4.5, y: 1.0, z: -6.6, w: 7, ry: -0.05 }];
const DIV = (o = {}) => ({ x: MST - 0.25, y: 0.835, z: -0.95, rx: -Math.PI / 2, rz: 0.12, s: 1, ...o });
const CTDAN = (t, o = {}, e = {}) => A('aDanS', JC - 2.2, 0.0, { expr: 'stern', L: 'down', R: 'down', ...o }, t, e);
const JURY = (t, ex = 'stern') => [['aJ1', 5.95, -1.4, 0.25], ['aJ2', 5.95, -0.65, 0.25], ['aFor', 5.95, 0.1, 0.25], ['aJ3', 5.95, 0.85, 0.25], ['aJ4', 6.9, -1.0, 0.5], ['aPart', 6.9, -0.25, 0.5], ['aJ1', 6.9, 0.5, 0.5], ['aJ2', 6.9, 1.25, 0.5]].map(([w, x, z, y], i) => A(w, JC + x, z, { expr: typeof ex === 'function' ? ex(i) : ex, L: 'down', R: 'down' }, t + i, { y: y - 0.35 }));

// ================= ACT 1 — THE EMPTY HOUSE =================
// 0.0 HOOK: night, fast push up the drive to the dark mansion, a camera on the column swings to stare at us
shot(0.0, (t, d) => ({ preset: 'mexon', cams: CAMS0(-0.5 + eo(t * 0.8) * 0.5), expo: 0.95, sat: 0.95, flash: Math.max(0, 0.4 - t * 2),
  cam: push(t, d, [MEX - 1.0, 2.0, 8], [MEX - 3.2, 3.0, -3.5]), look: [MEX - 6.0, 3.8, FZ + 3.7], fov: zp(t, 46, 10), nofit: true, roll: 4 * Math.sin(t * 0.6) }));
// 2.4 CCTV wall: a figure walks through the hall on screen… static
shot(2.4, (t, d) => ({ preset: 'adet', key: 0.2, expo: 0.9, mons: MON(AD - 0.4, 0.82, -1.8, 0, Math.min(1, t / d)), flash: t > d - 0.25 ? 0.5 : 0,
  cam: push(t, d, [AD - 0.4, 1.35, -0.2], [AD - 0.4, 1.3, -0.75]), look: [AD - 0.4, 1.1, -1.8], fov: 46, nofit: true, minD: 0.3, actors: [recT('CAM 01  ·  23:41', t)] }));
// 4.6 "October 2001. East Hampton, New York." mansion wide, dusk-dark, slow crane
shot(4.6, (t, d) => ({ preset: 'mexon', cams: CAMS0(), cam: push(t, d, [MEX + 9, 1.2, 26], [MEX + 7, 2.4, 23]), look: [MEX, 5, -6], fov: 40, nofit: true, actors: [tagT('EAST HAMPTON, NEW YORK · OCTOBER 2001', t - 0.3)] }));
// 7.4 "A man doesn't show up." boardroom: empty chair at the head of the table, partner checks his watch
shot(7.4, (t, d) => ({ preset: 'jboard', sat: 0.85, expo: 0.92, cam: push(t, d, [JB + 3.4, 1.7, 0.2], [JB + 2.8, 1.65, 0.1]), look: [JB - 1.6, 1.2, 0], fov: 46,
  actors: [A('aPart', JB - 0.6, 1.5, { expr: 'worried', L: 'down', R: { a: 70, e: 110 }, headTilt: -8 }, t), A('aJ4', JB + 0.6, -1.5, { expr: 'nervous', L: 'down', R: 'down' }, t)] }));
// 9.7 "He misses a meeting. He forgets his children at school." twins alone on the school yard at dusk
shot(9.7, (t, d) => ({ preset: 'jschool', expo: 0.7, sat: 0.8, key: 1.0, cam: push(t, d, [JSY + 0.6, 0.85, 9.6], [JSY + 0.3, 0.85, 9.0]), look: [JSY - 0.4, 0.85, 6.9], fov: 44,
  actors: [A('aKidB', JSY - 0.9, 7, { expr: 'worried', L: 'down', R: 'down', headTilt: 10 }, t, { s: 0.72 }), A('aKidG', JSY + 0.1, 7.1, { expr: 'sad', L: 'belly', R: 'belly', headTilt: -12 }, t, { s: 0.7 })] }));
// 12.5 "That wasn't like Ted Ammon." his framed photo on the desk… tips over
shot(12.5, (t, d) => ({ preset: 'mstudyn', mnight: true, expo: 0.9, tframe: { x: MST + 0.35, y: 0.94, z: -0.9, ry: -0.3, rx: -Math.min(1.45, Math.max(0, (t - 1.2) * 4)) }, minD: 0.3,
  cam: push(t, d, [MST + 0.55, 1.0, -0.35], [MST + 0.48, 0.98, -0.5]), look: [MST + 0.35, 0.92, -0.9], fov: 40, nofit: true, actors: [tagT('TED AMMON · FINANCIER', t - 0.2)] }));
// 15.3 "A business partner drives to his mansion." black car on the gravel, two men walk to the door
shot(15.3, (t, d) => ({ preset: 'mexon', cams: CAMS0(), towncar: { x: MEX + 6, z: 4 + (1 - eo(t * 0.8)) * 6, ry: Math.PI / 2 }, cam: push(t, d, [MEX + 3.0, 1.4, 12], [MEX + 3.4, 1.5, 10.5]), look: [MEX + 5.0, 1.4, 2], fov: 46,
  actors: [A('aPart', MEX + 4.6 - t * 0.6, 4.5 - t * 1.0, { expr: 'worried', L: 'down', R: 'down', step: t * 3, stride: 8 }, t), A('aDrv', MEX + 5.6 - t * 0.5, 5.3 - t * 0.9, { expr: 'stern', L: 'down', R: 'down', step: t * 3 + 1, stride: 8 }, t)] }));
// 18.7 "The door isn't forced. Nothing is broken." he pushes the door — it simply swings open
shot(18.7, (t, d) => ({ preset: 'mexon', cams: CAMS0(0.3), cam: push(t, d, [MEX + 1.6, 2.6, FZ + 7.5], [MEX + 1.2, 2.6, FZ + 6.4]), look: [MEX - 0.2, 2.6, FZ], fov: 46,
  actors: [A('aPart', MEX - 0.4, FZ + 0.9, { expr: 'nervous', L: 'down', R: 'reach', headTilt: 6 }, t, { y: 1.4 })] }));
// 20.7 "And the alarm system? It was switched off." keypad: DISARMED (snap zoom)
shot(20.7, (t, d) => ({ preset: 'abed', keypad: KEYP(false), cams: [HALLCAM], flash: t < 0.15 ? 0.35 : 0, minD: 0.2,
  cam: snap(t, [AB + 4.6, 1.45, DZ - 0.6], [AB + 4.6, 1.45, DZ - 1.12], 0.3), look: [AB + 4.6, 1.45, DZ - 1.55], fov: 44, nofit: true, actors: [A('aPart', AB + 5.2, DZ - 0.9, { expr: 'shock', L: 'down', R: 'reach' }, t, { y: 0 })] }));
// 22.2 he looks up — a camera in the hall ceiling, red light watching
shot(22.2, (t, d) => ({ preset: 'abed', keypad: KEYP(false), cams: [HALLCAM], flick: true, cam: push(t, d, [AB + 5.6, 1.1, DZ + 0.9], [AB + 5.9, 1.05, DZ + 0.6]), look: [AB + 8.6, 2.6, DZ - 0.9], fov: 50, nofit: true, roll: -6,
  actors: [A('aPart', AB + 6.6, DZ + 0.2, { expr: 'terror', L: 'down', R: 'down', sweat: true }, t)] }));
// 23.7 "Upstairs, the master bedroom door was closed." low behind him, walking to the door, lights flicker
shot(23.7, (t, d) => ({ preset: 'abed', cams: [HALLCAM], flick: true, bdoor: 0, cam: push(t, d, [AB + 9.0, 0.7, DZ + 0.6], [AB + 8.3, 0.75, DZ + 0.4]), look: [AB + 3.6, 1.3, DZ], fov: 48, roll: 5,
  actors: [A('aPart', AB + 6.4 - t * 0.6, DZ - 0.1, { expr: 'nervous', L: 'down', R: 'down', step: t * 2, stride: 6, sweat: true }, t)] }));
// 26.2 "What they found inside…" from inside the dark room: the door creeps open, his face freezes
shot(26.2, (t, d) => ({ preset: 'abed', bdoor: eo(t * 0.6) * 0.75, cams: [BEDCAM], cam: push(t, d, [AB + 0.6, 1.5, 2.8], [AB + 1.3, 1.5, 2.6]), look: [AB + 4.0, 1.4, DZ - 0.2], fov: 46,
  actors: [A('aPart', AB + 4.2, DZ + 0.05, { expr: t > 1.0 ? 'terror' : 'nervous', L: t > 1.0 ? 'cheek' : 'down', R: t > 1.0 ? 'cheek' : 'reach', sweat: true }, t)] }));
// 28.6 extreme close: his eyes (dolly-zoom), violin sting
shot(28.6, (t, d) => ({ preset: 'abed', bdoor: 0.75, cam: push(t, d, [AB + 3.0, 1.75, 1.55], [AB + 3.4, 1.75, 1.6]), look: [AB + 4.2, 1.75, DZ + 0.05], fov: 30 + t * 22, minD: 0.4, nofit: true, shake: 0.01,
  actors: [A('aPart', AB + 4.2, DZ + 0.05, { expr: 'scream', L: 'cheek', R: 'cheek', sweat: true }, t)] }));
// 29.2 "Ted Ammon had been murdered in his own bed." the empty bed in moonlight; ceiling camera stares
shot(29.2, (t, d) => ({ preset: 'abed', cams: [BEDCAM], bdoor: 0.75, sat: 0.85, cam: push(t, d, [AB + 2.2, 2.1, 1.6], [AB + 1.4, 1.9, 0.6]), look: [AB - 0.3, 0.6, -1.6], fov: 50, nofit: true }));
// 30.5 police lights flood the mansion, tape across the steps
shot(30.5, (t, d) => ({ preset: 'mexon', cams: CAMS0(), pcars: POLICE, tape: TAPE, cam: push(t, d, [MEX + 3, 1.3, 18], [MEX + 2, 1.6, 21]), look: [MEX, 3, -6], fov: 44, shadowExt: 40,
  actors: [A('aOff', MEX - 2.5, -5.5, { expr: 'stern', L: 'hip', R: 'down' }, t), A('aOff2', MEX + 2.8, -5.8, { expr: 'stern', L: 'down', R: { a: 70, e: 110 } }, t)] }));

// ================= ACT 2 — THE DIVORCE =================
// 32.0 "Ted was a rich, powerful banker. But he had one big problem." Ted at the tower window, city behind
shot(32.0, (t, d) => ({ preset: 'jboard', expo: 0.95, sat: 0.9, cam: push(t, d, [JB + 1.6, 1.6, 0.4], [JB + 1.2, 1.6, -0.6]), look: [JB + 0.3, 1.5, -3.6], fov: 46,
  actors: [A('aTed', JB + 0.3, -3.3, { expr: t < 1.8 ? 'calm' : 'worried', L: 'hip', R: 'down', headTilt: t < 1.8 ? 0 : -6 }, t)] }));
// 35.4 "His marriage." wedding photo — it cracks
shot(35.4, (t, d) => ({ preset: 'mstudyn', mnight: true, wframe: { x: MST + 0.1, y: 1.0, z: -0.95, ry: 0, rx: -0.12, crack: t > 0.9 }, flash: t > 0.9 && t < 1.05 ? 0.3 : 0, shake: t > 0.9 && t < 1.2 ? 0.008 : 0, minD: 0.3,
  cam: push(t, d, [MST + 0.12, 1.05, -0.35], [MST + 0.12, 1.03, -0.5]), look: [MST + 0.1, 1.0, -0.95], fov: 42, nofit: true }));
// 37.2 "…were at war." Ted and Generosa face off across the dark study
shot(37.2, (t, d) => ({ preset: 'mstudyn', mnight: true, cam: push(t, d, [MST + 0.2, 1.5, 2.6], [MST + 0.2, 1.5, 2.0]), look: [MST + 0.2, 1.4, -0.6], fov: 48,
  actors: [A('aTed', MST - 0.9, -0.3, { expr: 'angry', L: 'fist', R: 'point', tilt: 4 }, t), A('aGen', MST + 1.3, -0.4, { expr: 'stern', L: 'hip', R: 'hip', tilt: -3 }, t)] }));
// 38.4 "A bitter divorce. Lawyers. Custody. Millions of dollars at stake." boardroom face-off, slow orbit
shot(38.4, (t, d) => ({ preset: 'jboard', sat: 0.9, cam: [JB + Math.sin(0.5 + t * 0.12) * 4.2, 2.4, Math.cos(0.5 + t * 0.12) * 4.2], look: [JB, 1.0, 0], fov: 48,
  actors: [A('aTed', JB - 1.2, -1.45, { expr: 'grit', L: 'fist', R: 'down' }, t), A('aLaw', JB + 0.0, -1.45, { expr: 'stern', L: 'down', R: 'point' }, t), A('aGen', JB - 1.2, 1.45, { expr: 'squint', L: 'hip', R: 'down' }, t), A('aRep', JB + 0.0, 1.45, { expr: 'smug', L: 'down', R: 'point' }, t), popA('$ MILLIONS', t - 2.6, -0.2, GLD)] }));
// 42.3 "The divorce was almost done. Just days away from final." calendar card, days crossed off
shot(42.3, (t, d) => ({ preset: 'mstudyn', mnight: true, expo: 0.7, cam: push(t, d, [MST + 0.2, 1.4, 1.4], [MST + 0.2, 1.38, 1.1]), look: [MST - 0.1, 1.0, -0.9], fov: 46, nofit: true,
  actors: [hud((p) => { const g = p.g; g.save(); g.translate(300, 230); const k = eo(t * 4); g.scale(k, k); g.fillStyle = '#f4f0e6'; g.fillRect(-230, -170, 460, 340); g.fillStyle = '#a8141e'; g.fillRect(-230, -170, 460, 60); g.font = '900 34px Arial Black'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('OCTOBER 2001', 0, -128);
    for (let i = 0; i < 31; i++) { const c = (i + 1) % 7, r = Math.floor((i + 1) / 7); const x = -195 + c * 65, y = -80 + r * 50; g.font = 'bold 22px Arial'; g.fillStyle = '#222'; g.fillText(String(i + 1), x, y + 8); if (i < 20 && i < 6 + t * 7) { g.strokeStyle = '#c81a1a'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 14, y - 10); g.lineTo(x + 14, y + 14); g.moveTo(x + 14, y - 10); g.lineTo(x - 14, y + 14); g.stroke(); } if (i === 24 && t > 1.2) { g.strokeStyle = '#c81a1a'; g.lineWidth = 5; g.beginPath(); g.arc(x, y + 2, 22, 0, 7); g.stroke(); } } g.restore(); }, -0.61, 0.45)] }));
// 45.2 "But Ted never signed it. He died first." the settlement, his line blank
shot(45.2, (t, d) => ({ preset: 'mstudyn', mnight: true, divorce: DIV(), pen: { x: MST - 0.1, y: 0.83, z: -0.78, ry: 0.5 }, minD: 0.2,
  cam: push(t, d, [MST - 0.05, 1.25, -0.5], [MST - 0.22, 1.05, -0.62]), look: [MST - 0.28, 0.815, -0.78], fov: 42, nofit: true }));
// 47.6 "And that one missing signature… changed everything." the pen rolls off the desk
shot(47.6, (t, d) => ({ preset: 'mstudyn', mnight: true, divorce: DIV(), pen: { x: MST - 0.1 + Math.min(t, 1.6) * 0.32, y: t < 1.6 ? 0.83 : 0.83 - (t - 1.6) * (t - 1.6) * 3, z: -0.78, ry: 0.5, rx: t * 6 }, minD: 0.2,
  cam: push(t, d, [MST + 0.45, 0.95, -0.2], [MST + 0.6, 0.9, -0.3]), look: [MST + 0.2, 0.8, -0.8], fov: 40, nofit: true }));
// 50.8 "Because they were still married, Generosa inherited his fortune." she stands behind the desk; cash piles up
shot(50.8, (t, d) => ({ preset: 'mstudyn', mnight: true, stacks: Array.from({ length: Math.min(24, Math.floor(t * 9)) }, (_, i) => ({ x: MST - 0.6 + (i % 6) * 0.2, y: 0.81 + Math.floor(i / 6) * 0.05, z: -0.85 + (i % 2) * 0.12, h: 0.05, ry: (i % 3) * 0.2 })),
  cam: push(t, d, [MST + 0.4, 1.25, 1.6], [MST + 0.2, 1.4, 0.9]), look: [MST - 0.2, 1.3, -1.5], fov: 44, roll: -4,
  actors: [A('aGen', MST - 0.2, -1.8, { expr: t < 1.5 ? 'calm' : 'squint', L: 'hip', R: 'down' }, t), popA('INHERITED EVERYTHING', t - 1.6, -0.2, GLD)] }));
// 54.6 "But there was someone else in her life." a stocky figure at the end of the dark hall
shot(54.6, (t, d) => ({ preset: 'abed', key: 0.2, expo: 0.6, flick: true, cam: push(t, d, [AB + 4.2, 1.5, DZ + 0.3], [AB + 4.6, 1.5, DZ + 0.3]), look: [AB + 9, 1.4, DZ + 0.4], fov: 40,
  actors: [A('aDan', AB + 8.8, DZ + 0.6, { expr: 'stern', L: 'down', R: 'down' }, t)] }));
// 56.5 "Danny Pelosi. An electrician…" townhouse renovation: ladder, cable, cocky grin
shot(56.5, (t, d) => ({ preset: 'mstudy', reno: { x: MST + 1.6, z: -1.2, ry: -0.3 }, cam: [MST + 0.4 + Math.sin(t * 0.25) * 1.2, 1.5, 2.2], look: [MST + 1.0, 1.4, -1.0], fov: 46,
  actors: [A('aDan', MST + 0.9, -0.8, { expr: t < 2 ? 'smug' : 'mockCool', L: 'hip', R: { a: 120, e: 70 } }, t), tagT('DANNY PELOSI · ELECTRICIAN', t - 0.4)] }));
// 60.7 "And he had installed something very special at the mansion." his hands fix a camera; the red light blinks ON
shot(60.7, (t, d) => ({ preset: 'abed', cams: [{ ...HALLCAM, on: t > 1.4 }], flash: t > 1.4 && t < 1.5 ? 0.25 : 0, minD: 0.3, cam: push(t, d, [AB + 7.0, 1.6, DZ + 1.6], [AB + 7.3, 1.7, DZ + 1.2]), look: [AB + 9.0, 2.6, DZ - 1.0], fov: 44, nofit: true,
  actors: [A('aDan', AB + 8.6, DZ - 0.7, { expr: 'smug', L: 'down', R: 'up', headTilt: -10 }, t, { y: 0.4 })] }));
// ================= ACT 3 — THE CAMERAS =================
// 63.7 "Security cameras. Watching the house…" monitor wall in a dark Manhattan room
shot(63.7, (t, d) => ({ preset: 'mstudyn', mnight: true, key: 0.2, expo: 0.85, mons: MON(MST - 0.2, 0.82, -1.0, 0, t / d), cam: push(t, d, [MST - 0.2, 1.35, 1.4], [MST - 0.2, 1.3, 0.6]), look: [MST - 0.2, 1.2, -1.0], fov: 46, nofit: true, actors: [recT('LIVE  ·  MIDDLE LANE', t)] }));
// 67.0 "Danny later bragged about those cameras." the couple in the monitor glow
shot(67.0, (t, d) => ({ preset: 'mstudyn', mnight: true, key: 0.15, expo: 0.85, mon1: MON(MST + 0.3, 0.82, -0.85, 0.3, (t / d) * 0.8), cam: push(t, d, [MST + 1.8, 1.4, 1.4], [MST + 1.6, 1.4, 1.0]), look: [MST - 0.2, 1.3, -1.6], fov: 46,
  actors: [A('aDanR', MST - 0.8, -1.7, { expr: 'smug', L: 'hip', R: 'point' }, t), A('aGen', MST + 0.2, -1.95, { expr: 'squint', L: 'down', R: 'down' }, t)] }));
// 69.2 DANNY: "We could watch him… from a hundred miles away." close, green monitor light, slowly turns the stare to us
shot(69.2, (t, d) => ({ preset: 'mstudyn', mnight: true, key: 0.1, expo: 0.85, mon1: MON(MST + 0.3, 0.82, -0.85, 0.3, 0.8), cam: push(t, d, [MST - 0.35, 1.75, -0.4], [MST - 0.5, 1.72, -0.75]), look: [MST - 0.8, 1.68, -1.7], fov: 40, roll: 6, minD: 0.6,
  actors: [A('aDanR', MST - 0.8, -1.7, { expr: lip(69.2 + t, t < 1.6 ? 'smug' : 'mockCool'), L: 'hip', R: { a: 60, e: 40 }, headTilt: t < 1.6 ? -4 : 6 }, t)] }));
// 72.8 "So who knew the house better than the man who wired it?" blueprint: wires glow, alarm circled
shot(72.8, (t, d) => ({ preset: 'adet', expo: 0.6, cam: [AD - 0.4, 2.2, -1.4], look: [AD - 0.4, 0.8, -1.8], fov: 50, nofit: true,
  actors: [hud((p) => { const g = p.g; g.save(); g.translate(300, 240); g.fillStyle = '#0e2a5a'; g.fillRect(-280, -190, 560, 380); g.strokeStyle = 'rgba(200,230,255,.25)'; g.lineWidth = 1; for (let x = -280; x < 280; x += 20) { g.beginPath(); g.moveTo(x, -190); g.lineTo(x, 190); g.stroke(); } for (let y = -190; y < 190; y += 20) { g.beginPath(); g.moveTo(-280, y); g.lineTo(280, y); g.stroke(); }
    g.strokeStyle = '#e8f4ff'; g.lineWidth = 5; g.strokeRect(-240, -150, 480, 300); g.beginPath(); g.moveTo(-40, -150); g.lineTo(-40, 40); g.lineTo(240, 40); g.moveTo(-240, -10); g.lineTo(-40, -10); g.moveTo(100, 40); g.lineTo(100, 150); g.stroke(); g.font = 'bold 18px Courier New'; g.fillStyle = '#e8f4ff'; g.textAlign = 'center'; g.fillText('MASTER BED', 100, -60); g.fillText('HALL', -140, 20); g.fillText('STAIRS', 170, 100);
    const k = Math.min(1, t / 1.6); g.strokeStyle = '#ffd21a'; g.lineWidth = 3; g.setLineDash([10, 6]); g.beginPath(); g.moveTo(-230, 140); g.lineTo(-230 + 200 * k, 140); g.lineTo(-30, 140 - 120 * Math.max(0, k * 2 - 1)); g.stroke(); g.setLineDash([]); for (const [x, y] of [[-230, -140], [230, -140], [-50, 30], [230, 140]]) { g.fillStyle = '#ff2020'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
    if (t > 1.6) { g.strokeStyle = '#ff2020'; g.lineWidth = 6; g.beginPath(); g.arc(-200, 100, 30 + Math.sin(t * 8) * 3, 0, 7); g.stroke(); g.fillStyle = '#ff2020'; g.font = '900 20px Arial Black'; g.fillText('ALARM', -200, 60); } g.restore(); }, -0.68, 0.5)] }));
// 75.6 "Police had the same question. But there was a problem." detective at the evidence board
shot(75.6, (t, d) => ({ preset: 'adet', cam: push(t, d, [AD - 0.4, 1.6, 2.2], [AD - 0.9, 1.6, 1.6]), look: [AD - 3.2, 1.6, -0.5], fov: 50,
  actors: [A('aDet', AD - 2.3, 0.4, { expr: t < 1.4 ? 'squint' : 'worried', L: 'hip', R: 'cheek' }, t)] }));
// 78.5 "No witness. No video of the killer. No clear proof." evidence table: empty bags, blank tape
shot(78.5, (t, d) => ({ preset: 'adet', cam: push(t, d, [AD + 0.6, 1.4, 1.6], [AD + 1.1, 1.3, 1.4]), look: [AD + 1.8, 0.85, 0.7], fov: 46,
  actors: [A('aDet', AD + 1.6, -0.4, { expr: 'worried', L: 'temple', R: 'down' }, t), popA('NO PROOF', t - 1.7, -0.2, ARED)] }));
// 81.6 "Then, just three months after the murder… a wedding." white arch at the mansion fountain
shot(81.6, (t, d) => ({ preset: 'mexo', expo: 0.92, sat: 0.9, arch: { x: MEX, z: 7.2, ry: 0 }, cam: push(t, d, [MEX + 0.6, 1.6, 12.5], [MEX + 0.3, 1.6, 11]), look: [MEX, 1.5, 7], fov: 44,
  actors: [A('aDanS', MEX - 0.45, 7.3, { expr: 'smug', L: 'down', R: 'reach' }, t), A('aGen', MEX + 0.45, 7.3, { expr: 'calm', L: 'reach', R: 'down' }, t), tagT('JANUARY 2002', t - 0.4)] }));
// 84.7 "Generosa married Danny Pelosi. The electrician." behind a detective's shoulder: he watches them
shot(84.7, (t, d) => ({ preset: 'mexo', expo: 0.9, sat: 0.88, arch: { x: MEX, z: 7.2, ry: 0 }, cam: push(t, d, [MEX + 4.0, 1.7, 15.2], [MEX + 3.7, 1.7, 14.8]), look: [MEX + 0.6, 1.5, 7.6], fov: 44, nofit: true,
  actors: [A('aDet', MEX + 2.6, 12.6, { expr: 'squint', L: 'hip', R: 'down' }, t, { crop: true }), A('aDanS', MEX - 0.45, 8.2 + t * 0.3, { expr: 'smug', L: 'down', R: 'wave', step: t * 2, stride: 5 }, t), A('aGen', MEX + 0.45, 8.2 + t * 0.3, { expr: 'calm', L: 'down', R: 'down', step: t * 2 + 1, stride: 5 }, t)] }));
// 87.8 "The electrician now lived in the dead man's world." Danny lounges in the study… turns Ted's photo face-down
shot(87.8, (t, d) => ({ preset: 'mstudy', tframe: { x: MST + 0.35, y: 0.94, z: -0.95, ry: -0.3, rx: t > 1.3 ? -1.45 : 0 }, stacks: Array.from({ length: 12 }, (_, i) => ({ x: MST - 0.6 + (i % 4) * 0.2, y: 0.81 + Math.floor(i / 4) * 0.05, z: -0.85, h: 0.05, ry: i * 0.1 })),
  cam: [MST + 1.6 + Math.sin(t * 0.3) * 0.6, 1.0, 1.4], look: [MST - 0.1, 1.4, -1.6], fov: 46,
  actors: [A('aDanR', MST - 0.1, -1.6, { expr: t < 1.3 ? 'smug' : 'mockCool', L: 'hip', R: t > 1.0 && t < 1.6 ? 'reach' : { a: 100, e: 60 } }, t)] }));
// 90.6 "But then the story took another dark turn." storm over the mansion, lightning
shot(90.6, (t, d) => ({ preset: 'mexon', cams: CAMS0(), expo: 0.85, flash: (t > 0.5 && t < 0.62) || (t > 1.3 && t < 1.38) ? 0.7 : 0, shake: t > 0.5 && t < 0.9 ? 0.02 : 0, rain: true,
  cam: push(t, d, [MEX + 6, 1.2, 20], [MEX + 5, 3.5, 18]), look: [MEX, 7, -8], fov: 46, nofit: true }));
// 92.8 "Generosa became sick. Breast cancer." hospital, she lies pale, morning light
shot(92.8, (t, d) => ({ preset: 'ahosp', ecg: 'slow', cam: push(t, d, [AH + 1.3, 1.5, 0.9], [AH + 1.0, 1.45, 0.4]), look: [AH - 0.4, 0.95, -1.8], fov: 46,
  actors: [A('aGen', AH - 0.4, -2.0, { expr: 'sad', L: 'down', R: 'down', headTilt: 10 }, t, { y: -0.5, headOnly: 560 })] }));
// 95.0 "She died before anyone ever stood trial." the empty bed, a rose, the monitor goes flat
shot(95.0, (t, d) => ({ preset: 'ahosp', ecg: t > 0.6 ? 'flat' : 'slow', sat: 0.8, cam: push(t, d, [AH + 1.6, 1.6, 1.6], [AH + 1.1, 1.5, 0.9]), look: [AH - 0.4, 0.8, -1.4], fov: 48, nofit: true }));
// 97.7 "Whatever she knew… she took with her." bedside lamp clicks off over the sealed envelope
shot(97.7, (t, d) => ({ preset: 'ahosp', ecg: 'flat', hlamp: t > 1.0 ? 0 : 1, expo: t > 1.0 ? 0.55 : 0.9, minD: 0.3, cam: push(t, d, [AH - 1.1, 1.05, -0.4], [AH - 1.2, 1.0, -0.6]), look: [AH - 1.4, 0.72, -1.0], fov: 44, nofit: true }));
// ================= ACT 4 — THE WITNESSES =================
// 100.1 "But then investigators found people Danny had talked to." detective slams two files down
shot(100.1, (t, d) => ({ preset: 'adet', shake: t > 0.5 && t < 0.7 ? 0.02 : 0, cam: push(t, d, [AD - 0.4, 1.5, 0.4], [AD - 0.4, 1.45, -0.2]), look: [AD - 0.4, 1.2, -2.3], fov: 48,
  actors: [A('aDet', AD - 0.4, -2.45, { expr: 'grit', L: 'fist', R: 'point' }, t), popA('2 WITNESSES', t - 0.8, -0.2, WHT)] }));
// 103.3 "A contractor took the stand." Suffolk County courtroom, he climbs into the box
shot(103.3, (t, d) => ({ preset: 'jcourt', sat: 0.92, cam: push(t, d, [JC + 1.2, 1.7, 2.4], [JC + 1.6, 1.7, 1.6]), look: [JC + 3.6, 1.5, -3.3], fov: 48,
  actors: [A('aCon', JC + 3.6, -3.4, { expr: 'stern', L: 'down', R: 'up' }, t, { y: 0.3 }), A('aJudge', JC, -5.2, { expr: 'stern', L: 'down', R: 'down' }, t, { y: 0.75 })] }));
// 104.9 CONTRACTOR: "A year before… he talked about killing Ted." close, hard face, points at Danny
shot(104.9, (t, d) => ({ preset: 'jcourt', cam: push(t, d, [JC + 2.6, 1.85, -1.2], [JC + 2.8, 1.85, -1.7]), look: [JC + 3.6, 1.8, -3.4], fov: 40, roll: -4,
  actors: [A('aCon', JC + 3.6, -3.4, { expr: lip(104.9 + t, 'grit'), L: 'down', R: t > 1.0 ? 'point' : 'down' }, t, { y: 0.3 })] }));
// 107.6 "Then a friend named Chris Parrino took the stand." he walks up, sweating
shot(107.6, (t, d) => ({ preset: 'jcourt', cam: push(t, d, [JC + 0.4, 1.5, 3.0], [JC + 1.0, 1.5, 2.2]), look: [JC + 2.6, 1.4, -2.2], fov: 46,
  actors: [A('aParr', JC + 1.4 + t * 0.6, -0.4 - t * 0.9, { expr: 'nervous', L: 'down', R: 'down', step: t * 2.5, stride: 6, sweat: true }, t), tagT('CHRIS PARRINO · FRIEND', t - 0.3)] }));
// 110.2 "Then he said the words that froze the courtroom." the jury leans in; Danny glares
shot(110.2, (t, d) => ({ preset: 'jcourt', cam: push(t, d, [JC + 3.0, 1.7, 1.8], [JC + 3.4, 1.65, 1.0]), look: [JC + 6.2, 1.3, -0.3], fov: 48, actors: JURY(t, (i) => (i % 3 ? 'worried' : 'shock')) }));
// 112.6 PARRINO: "He came back… covered in blood." dolly-zoom on his terrified face
shot(112.6, (t, d) => ({ preset: 'jcourt', sat: 0.85, cam: push(t, d, [JC + 2.9, 1.85, -2.0], [JC + 3.2, 1.85, -2.5]), look: [JC + 3.6, 1.85, -3.4], fov: 34 + t * 10, minD: 0.6, shake: 0.006,
  actors: [A('aParr', JC + 3.6, -3.4, { expr: lip(112.6 + t, 'terror'), L: 'cheek', R: 'down', sweat: true, tears: t > 1.0 }, t, { y: 0.3 })] }));
// 114.0 the jury gasps — and Danny stares straight at the witness
shot(114.0, (t, d) => ({ preset: 'jcourt', cam: push(t, d, [JC - 2.2, 1.65, -2.5], [JC - 2.2, 1.65, -2.0]), look: [JC - 2.2, 1.55, 0.0], fov: 40, roll: 5,
  actors: [CTDAN(t, { expr: 'stern', L: 'fist', R: 'fist' })] }));
// 114.9 "Danny's lawyers fought back hard." silver-haired defence attorney rises
shot(114.9, (t, d) => ({ preset: 'jcourt', cam: push(t, d, [JC - 1.6, 0.9, -2.6], [JC - 1.5, 1.0, -2.2]), look: [JC - 1.4, 1.7, 0], fov: 46,
  actors: [A('aLaw', JC - 1.4, -0.1, { expr: 'smug', L: 'hip', R: 'up' }, t), CTDAN(t, { expr: 'calm' })] }));
// 116.9 LAWYER: "Nothing puts my client in that house. Nothing." slams the table
shot(116.9, (t, d) => ({ preset: 'jcourt', shake: t > 1.2 && t < 1.4 ? 0.02 : 0, cam: push(t, d, [JC - 1.2, 1.7, -1.9], [JC - 1.3, 1.72, -1.5]), look: [JC - 1.4, 1.7, -0.1], fov: 40,
  actors: [A('aLaw', JC - 1.4, -0.1, { expr: lip(116.9 + t, t < 1.0 ? 'stern' : 'angry'), L: t > 1.1 ? 'fist' : 'hip', R: 'point', tilt: 3 }, t)] }));
// 119.0 "Eight weeks of trial. One question." slow pan along the jurors
shot(119.0, (t, d) => ({ preset: 'jcourt', cam: push(t, d, [JC + 3.6, 1.7, 2.0], [JC + 3.6, 1.7, -1.6]), look: [JC + 6.2, 1.4, t * 0.6 - 1.2], fov: 44, nofit: true, actors: [...JURY(t, 'stern'), popA('8 WEEKS', t - 0.3, -0.2, WHT)] }));
// 121.5 "Did the electrician kill the millionaire?" Danny, sweat, unblinking…
shot(121.5, (t, d) => ({ preset: 'jcourt', key: 0.6, cam: push(t, d, [JC - 2.25, 1.75, -1.6], [JC - 2.22, 1.75, -1.2]), look: [JC - 2.2, 1.72, 0], fov: 36, roll: -6, minD: 0.6, actors: [CTDAN(t, { expr: 'squint', sweat: true })] }));
// 122.7 …cut back to the empty bed
shot(122.7, (t, d) => ({ preset: 'abed', cams: [BEDCAM], bdoor: 0.75, sat: 0.8, expo: 0.85, cam: push(t, d, [AB + 0.8, 1.2, 0.5], [AB + 0.4, 1.15, 0.0]), look: [AB - 0.3, 0.7, -1.6], fov: 46, nofit: true }));
// ================= ACT 5 — THE VERDICT =================
// 123.9 "December 2004. The verdict was read." foreman rises with the folded paper
shot(123.9, (t, d) => ({ preset: 'jcourt', cam: push(t, d, [JC + 3.8, 1.5, 1.6], [JC + 4.2, 1.55, 1.0]), look: [JC + 5.95, 1.5, 0.1], fov: 42,
  actors: [A('aFor', JC + 5.95, 0.1, { expr: 'stern', L: 'down', R: { a: 80, e: 100 } }, t, { y: 0.0 }), tagT('DECEMBER 2004', t - 0.3)] }));
// 127.0 FOREMAN: "Guilty."
shot(127.0, (t, d) => ({ preset: 'jcourt', cam: push(t, d, [JC + 4.9, 1.75, 0.1], [JC + 5.1, 1.75, 0.1]), look: [JC + 5.95, 1.72, 0.1], fov: 38, minD: 0.6,
  actors: [A('aFor', JC + 5.95, 0.1, { expr: lip(127.0 + t, 'stern'), L: 'down', R: { a: 80, e: 100 } }, t)] }));
// 128.6 "Second-degree murder." Danny's face drops, gavel boom
shot(128.6, (t, d) => ({ preset: 'jcourt', flash: t < 0.12 ? 0.5 : 0, shake: t < 0.3 ? 0.025 : 0, cam: snap(t, [JC - 2.2, 1.7, -2.4], [JC - 2.2, 1.72, -1.2], 0.25), look: [JC - 2.2, 1.72, 0], fov: 38, minD: 0.6,
  actors: [CTDAN(t, { expr: 'shock', L: 'cheek', R: 'down', sweat: true }), popA('GUILTY', t - 0.1, -0.2, ARED)] }));
// 130.2 "Danny Pelosi got twenty-five years to life." led out in cuffs, camera flashes
shot(130.2, (t, d) => ({ preset: 'jcourt', flash: [0.2, 0.7, 1.1, 1.6].some((x) => t > x && t < x + 0.06) ? 0.45 : 0, cam: push(t, d, [JC + 0.4, 1.6, 6.4], [JC + 0.3, 1.6, 5.8]), look: [JC, 1.4, 3.0], fov: 48,
  actors: [A('aOff', JC - 0.7, 2.6 + t * 0.4, { expr: 'stern', L: 'reach', R: 'down', step: t * 2, stride: 5 }, t), CTDAN0(t), A('aOff2', JC + 0.7, 2.6 + t * 0.4, { expr: 'stern', L: 'down', R: 'reach', step: t * 2 + 1, stride: 5 }, t),
    A('aRep', JC - 2.2, 4.3, { expr: 'shock', L: 'up', R: 'up' }, t), A('aInt', JC + 2.1, 4.4, { expr: 'shock', L: 'up', R: 'down' }, t), popA('25 YEARS TO LIFE', t - 0.6, -0.2, ARED)] }));
// 132.8 "Case closed? Not for Danny." the cell door slams; he stares through the bars
shot(132.8, (t, d) => ({ preset: 'aprison', cell: Math.max(0, 1 - t * 2.2), shake: t > 0.42 && t < 0.6 ? 0.02 : 0, cam: push(t, d, [AP + 0.6, 1.6, 2.4], [AP + 0.5, 1.65, 1.2]), look: [AP + 0.4, 1.6, -1.2], fov: 44,
  actors: [A('aDanP', AP + 0.45, -1.1, { expr: 'stern', L: 'down', R: 'down' }, t)] }));
// 134.4 "Years later, he made a new claim." grey-haired Danny under the interview lights
shot(134.4, (t, d) => ({ preset: 'aprison', cam: push(t, d, [IX - 1.6, 1.5, 1.6], [IX - 1.3, 1.5, 1.2]), look: [IX, 1.2, -1.2], fov: 46,
  actors: [A('aDanO', IX, -1.6, { expr: 'calm', L: 'down', R: 'down' }, t, { y: -0.3 }), A('aInt', IX + 0.3, 0.1, { expr: 'calm', L: 'down', R: 'down' }, t, { y: -0.3 }), tagT('2023', t - 0.3)] }));
// 136.1 "He says he was the fall guy." he leans in
shot(136.1, (t, d) => ({ preset: 'aprison', cam: push(t, d, [IX + 0.6, 1.5, 0.6], [IX + 0.4, 1.5, 0.2]), look: [IX, 1.4, -1.6], fov: 42,
  actors: [A('aDanO', IX, -1.5 + t * 0.1, { expr: 'squint', L: 'down', R: 'down', tilt: 4 }, t, { y: -0.3 })] }));
// 137.7 OLD DANNY: "It wasn't me. It was her." slides her photo across the table, cold stare; light flickers
shot(137.7, (t, d) => ({ preset: 'aprison', flick: true, gframe: { x: IX + 0.1, y: 0.79, z: -1.05 + Math.min(1, t) * 0.25, rx: -Math.PI / 2 + 0.25, ry: 0, s: 1.2 }, cam: push(t, d, [IX + 0.15, 1.55, 0.0], [IX + 0.12, 1.55, -0.25]), look: [IX, 1.4, -1.5], fov: 40, roll: 5, minD: 0.6,
  actors: [A('aDanO', IX, -1.45, { expr: lip(137.7 + t, 'mockCool'), L: 'down', R: 'reach', headTilt: -5 }, t, { y: -0.3 })] }));
// 140.1 "The only person who can't answer back." her photo, face down… light fades
shot(140.1, (t, d) => ({ preset: 'aprison', gframe: { x: IX + 0.1, y: 0.79, z: -0.8, rx: t > 0.7 ? Math.PI / 2 : -Math.PI / 2 + 0.25, ry: 0, s: 1.2 }, expo: Math.max(0.5, 1.0 - t * 0.25), minD: 0.3,
  cam: push(t, d, [IX + 0.3, 1.2, -0.2], [IX + 0.2, 1.1, -0.4]), look: [IX + 0.1, 0.79, -0.8], fov: 42, nofit: true }));
// 142.1 "The cameras." / 143.1 "The alarm." / 144.0 "The divorce that was never signed."
shot(142.1, (t, d) => ({ preset: 'abed', cams: [BEDCAM], minD: 0.2, cam: push(t, d, [AB + 2.9, 2.85, -2.2], [AB + 3.0, 2.95, -2.35]), look: [AB + 3.3, 3.15, -2.75], fov: 40, nofit: true }));
shot(143.1, (t, d) => ({ preset: 'abed', keypad: KEYP(false), minD: 0.2, cam: push(t, d, [AB + 4.6, 1.45, DZ - 1.05], [AB + 4.6, 1.45, DZ - 1.2]), look: [AB + 4.6, 1.45, DZ - 1.55], fov: 44, nofit: true }));
shot(144.0, (t, d) => ({ preset: 'mstudyn', mnight: true, divorce: DIV(), minD: 0.2, cam: push(t, d, [MST - 0.12, 1.1, -0.55], [MST - 0.2, 1.0, -0.65]), look: [MST - 0.28, 0.815, -0.78], fov: 42, nofit: true }));
// 145.6 "A jury decided who did it. But did he act alone?" the mansion at dawn — a camera slowly turns to us
shot(145.6, (t, d) => ({ preset: 'mexo', expo: 0.72, sat: 0.75, cams: CAMS0(-0.6 + eo(t * 0.5) * 0.6), cam: push(t, d, [MEX - 4.2, 3.2, -4.5], [MEX - 5.4, 3.5, -6.8]), look: [MEX - 6.25, 3.7, FZ + 3.7], fov: 44, nofit: true }));
// 148.4 "What do you think? Who really turned off that alarm?" the lens fills the frame; red light blinks… off
shot(148.4, (t, d) => ({ preset: 'mexo', expo: 0.72, sat: 0.75, cams: CAMS0(0, t < 2.2), minD: 0.1, flash: t > 2.2 && t < 2.3 ? 0.3 : 0, cam: push(t, d, [MEX - 6.25, 3.55, FZ + 5.0], [MEX - 6.25, 3.56, FZ + 4.45]), look: [MEX - 6.25, 3.56, FZ + 3.7], fov: 36, nofit: true }));
// 151.0 end card
shot(151.0, (t, d) => ({ preset: 'mexon', expo: 0.15, cam: [MEX, 2, 20], look: [MEX, 3, -6], fov: 40, nofit: true,
  actors: [hud((p) => { const g = p.g, k = eo(t * 4); g.save(); g.translate(300, 260); g.scale(k, k); g.textAlign = 'center'; g.font = '900 32px Arial Black, Arial'; g.fillStyle = '#ffffff'; g.fillText('WHO TURNED OFF THE ALARM?', 0, -20); g.font = '900 26px Arial Black, Arial'; g.fillStyle = '#ffd21a'; g.fillText('COMMENT YOUR ANSWER  ↓', 0, 36); g.restore(); }, -0.6, 0.45)] }));
const CTDAN0 = (t) => A('aDanS', JC, 2.6 + t * 0.4, { expr: 'dazed', L: 'belly', R: 'belly', step: t * 2 + 0.5, stride: 5, headTilt: -8 }, t);
