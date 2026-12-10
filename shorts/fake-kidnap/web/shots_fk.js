// THE FAKE KIDNAPPING — vertical, 54.5 s. Fiction. Husband refuses ransom; a dog bark exposes the wife + her tennis coach.
const MST = 70000, MEX = 71000, FZ = -14, FKX = 114000;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
const RD = ['#ffe0d8', '#ff4a3a', '#a81a10'], GLD = ['#fff6d0', '#ffd860', '#c89020'], WHT = ['#ffffff', '#e8ecf4', '#8a96aa'];
const zp = (t, f, a = 8, k = 4) => f + a * (1 - eo(t * k));
const tagT = (s, t) => hud((p) => { const g = p.g, k = eo(t * 5); g.save(); g.translate(300, 300); g.scale(k, k); g.font = '900 34px Arial Black, Arial'; { const fw = g.measureText(s).width + 50; if (fw > 560) g.scale(560 / fw, 560 / fw); } const w = g.measureText(s).width + 50; g.fillStyle = 'rgba(8,10,16,.85)'; g.beginPath(); g.roundRect(-w / 2, -30, w, 60, 10); g.fill(); g.strokeStyle = '#e8c060'; g.lineWidth = 4; g.stroke(); g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText(s, 0, 12); g.restore(); }, 0.55, 0.36);
const liveT = (head, sub, t) => hud((p) => { const g = p.g, k = eo(t * 4); g.save(); g.translate(300 - (1 - k) * 600, 300); g.fillStyle = '#c81420'; g.fillRect(-290, -70, 150, 50); g.font = '900 34px Arial Black, Arial'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('● LIVE', -215, -32); g.fillStyle = 'rgba(10,20,50,.92)'; g.fillRect(-290, -20, 580, 70); g.fillStyle = '#ffd21a'; g.fillRect(-290, 50, 580, 40);
  g.font = '900 32px Arial Black, Arial'; g.fillStyle = '#fff'; g.textAlign = 'left'; { const fw = g.measureText(head).width; g.save(); if (fw > 550) { g.translate(-275, 26); g.scale(550 / fw, 1); g.fillText(head, 0, 0); } else g.fillText(head, -275, 26); g.restore(); } g.font = 'bold 24px Arial'; g.fillStyle = '#141414'; g.fillText(sub, -275, 79); g.restore(); }, -0.55, 0.38);
const MK = (x, z, o, t, e) => A('fMark', x, z, { L: 'down', R: 'down', ...o }, t, e), CL = (x, z, o, t, e) => A('fClaire', x, z, { L: 'down', R: 'down', ...o }, t, e), DK = (x, z, o, t, e) => A('fDerek', x, z, { L: 'down', R: 'down', ...o }, t, e);
const DESK = { x: MST - 0.25, y: 0.835, z: -0.95 };
const PH = (o = {}) => ({ x: MST - 0.3, y: 0.842, z: -0.75, rx: -Math.PI / 2, rz: 0.3, s: 1.2, scr: 'unk', ...o });
const VAN = { x: MEX + 6.5, z: 5, ry: Math.PI / 2 + 0.3 };
const FLASH = (t) => [0.15, 0.55, 0.9, 1.4, 1.75].some((x) => t > x && t < x + 0.05) ? 0.35 : 0;
const MKS = (t, o = {}) => MK(MST - 0.25, -1.6, { expr: 'stern', ...o }, t);

// ================= ACT 1: NO =================
// 0.0 HOOK: unknown caller buzzing on the desk, $2,000,000 slams in
shot(0.0, (t, d) => ({ preset: 'mstudyn', mnight: true, qphone: PH({ rz: 0.3 + Math.sin(t * 70) * 0.03 }), shake: t < 1.0 ? 0.006 : 0, flash: t < 0.06 ? 0.4 : 0,
  cam: push(t, d, [MST - 0.3, 1.25, -0.35], [MST - 0.3, 1.08, -0.55]), look: [MST - 0.3, 0.84, -0.76], fov: zp(t, 44, 10), nofit: true, minD: 0.1, actors: [popA('$2,000,000', t - 0.6, 0.55, GLD)] }));
// 2.1 "He refused to pay a single cent." Mark behind his desk, pushes the phone away
shot(2.1, (t, d) => ({ preset: 'mstudyn', mnight: true, qphone: PH({ x: MST - 0.3 + eo(t * 2) * 0.25 }), cam: push(t, d, [MST - 0.25, 1.55, 0.9], [MST - 0.25, 1.55, 0.5]), look: [MST - 0.25, 1.35, -1.6], fov: 46,
  actors: [MKS(t, { expr: 'stern', R: 'reach', L: 'down' }), popA('$0', t - 1.6, 0.55, RD)] }));
// 5.06 KID: "Two million by midnight…" the call — distorted voice, red tint
shot(5.06, (t, d) => ({ preset: 'mstudyn', mnight: true, sat: 0.8, qphone: PH(), roll: -5 + t * 2, cam: push(t, d, [MST - 0.22, 1.02, -0.5], [MST - 0.26, 0.98, -0.62]), look: [MST - 0.3, 0.84, -0.76], fov: 44, nofit: true, minD: 0.1, shake: 0.002 }));
// 7.72 MARK: "No." snap push on his cold face
shot(7.72, (t, d) => ({ preset: 'mstudyn', mnight: true, cam: snap(t, [MST - 0.25, 1.62, -0.2], [MST - 0.25, 1.62, -0.6], 0.2), look: [MST - 0.25, 1.6, -1.6], fov: 42, minD: 0.5,
  actors: [MKS(t, { expr: lip(7.72 + t, 'stern'), headTilt: -4 })] }));
// 8.34 "The whole town called him a monster." news van, reporters, camera flashes outside the mansion
shot(8.34, (t, d) => ({ preset: 'mexon', van: VAN, flash: FLASH(t), cam: push(t, d, [MEX - 2.5, 1.5, 13], [MEX - 1.5, 1.7, 11]), look: [MEX + 1, 2.2, 0], fov: 50,
  actors: [A('aRep', MEX - 1.2, 5, { expr: 'yell', L: 'up', R: 'point', talk: true }, t), A('aInt', MEX + 0.2, 5.3, { expr: 'angry', L: 'down', R: 'up', talk: true }, t + 1), A('aRep', MEX + 1.6, 4.6, { expr: 'shock', L: 'up', R: 'down' }, t + 2), A('aJ1', MEX + 3.0, 5.2, { expr: 'angry', L: 'fist', R: 'point' }, t + 3), tagT('"MONSTER"', t - 1.0)] }));
// 10.3 a reporter shouts at the window, flashes
shot(10.3, (t, d) => ({ preset: 'mexon', van: VAN, flash: FLASH(t + 0.3), cam: push(t, d, [MEX + 4.9, 1.55, 9.6], [MEX + 4.8, 1.55, 9.0]), look: [MEX + 4.6, 1.5, 7.3], fov: 44,
  actors: [A('aInt', MEX + 4.6, 7.3, { expr: 'yell', L: 'up', R: 'point', talk: true, tilt: 4 }, t)] }));
// 12.4 "Her mother cried on live TV." mother at the gate with microphones, LIVE bug
shot(12.4, (t, d) => ({ preset: 'mexon', van: VAN, flash: FLASH(t + 0.7), cam: push(t, d, [MEX - 4.5, 1.5, 9.8], [MEX - 4.5, 1.52, 9.3]), look: [MEX - 4.5, 1.15, 7.2], fov: 46,
  actors: [A('fMom', MEX - 4.5, 7.2, { expr: 'sob', L: 'cheek', R: 'up', tears: 1, talk: true }, t), liveT('MOTHER BEGS HUSBAND: "PAY THEM!"', 'Channel 7 · Hale Mansion', t - 0.2)] }));
// 14.19 DET: "Mr. Hale, your wife could die tonight."
shot(14.19, (t, d) => ({ preset: 'mstudyn', mnight: true, cam: push(t, d, [MST + 1.4, 1.55, 0.8], [MST + 1.3, 1.55, 0.5]), look: [MST + 0.7, 1.45, -0.6], fov: 46,
  actors: [A('aDet', MST + 0.7, -0.6, { expr: lip(14.19 + t, 'worried'), L: 'down', R: 'point', talk: true }, t), MKS(t, { expr: 'stern' })] }));
// 16.07 MARK: "She won't." calm, almost smiling
shot(16.07, (t, d) => ({ preset: 'mstudyn', mnight: true, cam: push(t, d, [MST - 0.5, 1.6, -0.3], [MST - 0.45, 1.6, -0.55]), look: [MST - 0.25, 1.58, -1.6], fov: 42, minD: 0.5,
  actors: [MKS(t, { expr: lip(16.07 + t, 'smug'), L: 'hip' })] }));

// ================= ACT 2: THE PHOTO =================
// 17.04 "Day two. A photo arrived." Mark holds the polaroid up under the lamp
shot(17.04, (t, d) => ({ preset: 'mstudyn', mnight: true, photo: { x: MST - 0.25, y: 1.25 + eo(t * 2) * 0.05, z: -1.25, ry: 0, rx: -0.1, s: 1.4 }, cam: push(t, d, [MST - 0.1, 1.5, 0.3], [MST - 0.15, 1.5, 0.0]), look: [MST - 0.25, 1.4, -1.4], fov: 46,
  actors: [MKS(t, { expr: 'squint', L: 'down', R: 'reach' }), tagT('DAY 2', t - 0.1)] }));
// 18.6 the photo: Claire tied to a chair
shot(18.6, (t, d) => ({ preset: 'mstudyn', mnight: true, photo: { x: MST - 0.25, y: 1.3, z: -1.25, s: 1.4 }, cam: push(t, d, [MST - 0.25, 1.32, -0.75], [MST - 0.25, 1.31, -0.85]), look: [MST - 0.25, 1.31, -1.25], fov: 44, nofit: true, minD: 0.1 }));
// 20.0 "…with a fresh manicure." macro on the shiny red nails
shot(20.0, (t, d) => ({ preset: 'mstudyn', mnight: true, photo: { x: MST - 0.25, y: 1.3, z: -1.25, s: 1.4 }, flash: t > 0.5 && t < 0.58 ? 0.3 : 0, cam: push(t, d, [MST - 0.25, 1.27, -1.02], [MST - 0.25, 1.265, -1.1]), look: [MST - 0.25, 1.265, -1.25], fov: 40, nofit: true, minD: 0.05,
  actors: [popA('FRESH NAILS?', t - 0.6, 0.55, RD)] }));
// 21.77 MARK: "Interesting."
shot(21.77, (t, d) => ({ preset: 'mstudyn', mnight: true, cam: push(t, d, [MST - 0.05, 1.6, -0.45], [MST - 0.1, 1.6, -0.6]), look: [MST - 0.25, 1.58, -1.6], fov: 42, minD: 0.5,
  actors: [MKS(t, { expr: lip(21.77 + t, 'squint'), L: 'cheek', headTilt: 6 })] }));

// ================= ACT 3: THE BARK =================
// 23.05 "The next call was worse." phone rattles, detective rushes in
shot(23.05, (t, d) => ({ preset: 'mstudyn', mnight: true, qphone: PH({ rz: 0.3 + Math.sin(t * 70) * 0.04 }), shake: 0.006, cam: push(t, d, [MST - 0.1, 1.15, -0.3], [MST - 0.2, 1.0, -0.5]), look: [MST - 0.3, 0.84, -0.76], fov: 44, nofit: true, minD: 0.1 }));
// 24.43 CLAIRE (phone): "Mark, please! They're hurting me!" detective horrified, Mark listens
shot(24.43, (t, d) => ({ preset: 'mstudyn', mnight: true, qphone: PH(), cam: push(t, d, [MST + 0.3, 1.45, 1.0], [MST + 0.25, 1.45, 0.7]), look: [MST - 0.1, 1.2, -1.0], fov: 46,
  actors: [MKS(t, { expr: 'stern', L: 'down', R: 'down' }), A('aDet', MST + 0.55, -0.5, { expr: 'terror', L: 'cheek', R: 'up', sweat: 1 }, t)] }));
// 26.73 "But behind her scream…" Mark's eyes snap wide
shot(26.73, (t, d) => ({ preset: 'mstudyn', mnight: true, cam: snap(t, [MST - 0.25, 1.62, -0.3], [MST - 0.25, 1.62, -0.75], 0.3), look: [MST - 0.25, 1.62, -1.6], fov: 40, minD: 0.5,
  actors: [MKS(t, { expr: 'shock', L: 'down', R: 'down' })] }));
// 28.1 "…a dog barked. Three short barks." WOOF bursts from the phone speaker
shot(28.1, (t, d) => { const b = Math.floor(t / 0.42); const on = b < 3 && (t % 0.42) < 0.2; return { preset: 'mstudyn', mnight: true, qphone: PH(), shake: on ? 0.01 : 0,
  woof: on ? { x: MST - 0.3, y: 0.98, z: -0.72, rx: -0.4, s: 0.38 + b * 0.06 } : null, cam: push(t, d, [MST - 0.25, 1.15, -0.25], [MST - 0.28, 1.08, -0.4]), look: [MST - 0.3, 0.88, -0.76], fov: 46, nofit: true, minD: 0.1 }; });
// 29.9 "Then a howl." the detective freezes, Mark leans to the phone
shot(29.9, (t, d) => ({ preset: 'mstudyn', mnight: true, qphone: PH(), cam: push(t, d, [MST - 0.9, 1.4, 0.4], [MST - 0.8, 1.35, 0.1]), look: [MST - 0.25, 1.2, -1.2], fov: 46,
  actors: [MK(MST - 0.25, -1.45, { expr: 'squint', L: 'down', R: 'cheek', tilt: 10 }, t), A('aDet', MST + 0.55, -0.5, { expr: 'shock', L: 'down', R: 'down' }, t)] }));

// ================= ACT 4: EVERY SATURDAY (flashback) =================
// 32.17 "Mark knew that bark." flashback: the same dog barking at him in a living room
shot(32.17, (t, d) => ({ preset: 'fkr', sat: 0.45, expo: 1.0, vig: 0.55, dog: { x: FKX + 1.25, y: 0.33, z: -1.4, ry: 0.15, s: 1, bark: (t % 0.4) < 0.2 }, cam: push(t, d, [FKX + 0.9, 0.9, 0.8], [FKX + 1.0, 0.8, 0.4]), look: [FKX + 1.2, 0.5, -1.4], fov: 46, nofit: true,
  actors: [tagT('FLASHBACK · EVERY SATURDAY', t - 0.2)] }));
// 33.9 "He heard it every Saturday…" Mark at Derek's, dog barking at his feet
shot(33.9, (t, d) => ({ preset: 'fkr', sat: 0.45, expo: 1.0, vig: 0.55, dog: { x: FKX + 0.4, y: 0.33, z: -0.9, ry: -0.3, s: 1, bark: (t % 0.4) < 0.2 }, cam: push(t, d, [FKX - 0.2, 1.4, 1.6], [FKX - 0.2, 1.4, 1.3]), look: [FKX - 0.3, 1.1, -1.0], fov: 50,
  actors: [MK(FKX - 0.6, -1.1, { expr: 'nervous', L: 'down', R: 'down' }, t), CL(FKX - 1.3, -1.3, { expr: 'smile', L: 'hip', R: 'down' }, t)] }));
// 35.5 "…at the house of Claire's tennis coach, Derek." Derek in tennis whites, a smile too friendly
shot(35.5, (t, d) => ({ preset: 'fkr', sat: 0.45, expo: 1.0, vig: 0.55, cam: push(t, d, [FKX + 0.3, 1.55, 0.6], [FKX + 0.3, 1.55, 0.25]), look: [FKX + 0.0, 1.45, -1.3], fov: 44,
  actors: [DK(FKX + 0.2, -1.3, { expr: 'smug', L: 'wave', R: 'hip' }, t), CL(FKX - 0.45, -1.35, { expr: 'smile', L: 'down', R: 'reach', headTilt: 10 }, t), tagT('COACH DEREK', t - 0.3)] }));

// ================= ACT 5: THE RAID =================
// 37.59 "Police kicked down Derek's door." door bursts open, strobes flood in
shot(37.59, (t, d) => ({ preset: 'fkr', fkpolice: t > 0.25, fkdoor: t < 0.25 ? 0 : eo((t - 0.25) * 5), shake: t > 0.25 && t < 0.5 ? 0.03 : 0, flash: t > 0.25 && t < 0.32 ? 0.35 : 0,
  cam: push(t, d, [FKX + 1.2, 1.5, 0.4], [FKX + 1.4, 1.5, 0.0]), look: [FKX + 2.1, 1.3, -2.7], fov: 48, nofit: true,
  actors: t > 0.35 ? [A('aOff', FKX + 2.0, -2.45 + eo((t - 0.35) * 2) * 0.5, { expr: 'yell', L: 'point', R: 'fist', talk: true, step: t * 3, stride: 6 }, t), A('aOff2', FKX + 2.45, -2.75, { expr: 'stern', L: 'down', R: 'point' }, t)] : [] }));
// 39.22 "Claire wasn't tied up. She was packing." caught over an open suitcase
shot(39.22, (t, d) => ({ preset: 'fkr', fkpolice: true, fkdoor: 1, dog: { x: FKX + 1.4, y: 0.33, z: -1.7, ry: -0.3, s: 1, bark: (t % 0.4) < 0.2 }, cam: push(t, d, [FKX + 0.55, 1.4, 1.3], [FKX + 0.55, 1.42, 0.95]), look: [FKX + 0.55, 1.1, -1.0], fov: 46,
  actors: [CL(FKX + 0.55, -1.05, { expr: 'shock', L: 'up', R: 'up' }, t)] }));
// 41.2 "Two tickets to Mexico. A bottle of champagne." table macro
shot(41.2, (t, d) => ({ preset: 'fkr', fkpolice: true, fkdoor: 1, champ: { x: FKX - 0.9, y: 0.475, z: -0.8, ry: 0.4 }, tix: [{ x: FKX - 0.45, y: 0.477, z: -0.65, rx: -Math.PI / 2, rz: 0.2, s: 1 }, { x: FKX - 0.38, y: 0.479, z: -0.75, rx: -Math.PI / 2, rz: -0.15, s: 1 }],
  cam: push(t, d, [FKX - 0.35, 0.95, -0.15], [FKX - 0.5, 0.85, -0.3]), look: [FKX - 0.55, 0.5, -0.75], fov: 46, nofit: true, minD: 0.1, actors: [popA('MEXICO ✈', t - 0.6, 0.55, GLD)] }));
// 43.85 DEREK: "Babe… we have to go. Now!" grabs her arm, panic
shot(43.85, (t, d) => ({ preset: 'fkr', fkpolice: true, fkdoor: 1, cam: push(t, d, [FKX + 0.9, 1.5, 0.9], [FKX + 0.9, 1.5, 0.55]), look: [FKX + 0.85, 1.4, -1.2], fov: 46,
  actors: [DK(FKX + 1.2, -1.3, { expr: lip(43.85 + t, 'terror'), L: 'reach', R: 'point', talk: true, sweat: 1 }, t), CL(FKX + 0.5, -1.1, { expr: 'terror', L: 'up', R: 'down' }, t)] }));
// 45.43 CLAIRE: "You were supposed to pay!" Mark walks in behind the officers; she screams at him
shot(45.43, (t, d) => ({ preset: 'fkr', fkpolice: true, fkdoor: 1, shake: 0.006, cam: push(t, d, [FKX + 0.2, 1.55, 0.6], [FKX + 0.25, 1.55, 0.3]), look: [FKX + 0.5, 1.5, -1.1], fov: 42,
  actors: [CL(FKX + 0.5, -1.1, { expr: lip(45.43 + t, 'rage'), L: 'fist', R: 'point', talk: true, blush: 1 }, t)] }));
// 46.66 "The ransom account? In her own name." laptop on the sofa
shot(46.66, (t, d) => ({ preset: 'fkr', fkpolice: true, fkdoor: 1, laptop: { x: FKX - 0.6, y: 0.475, z: -0.85, ry: 0, s: 1.3 }, cam: push(t, d, [FKX - 0.6, 0.95, -0.05], [FKX - 0.6, 0.9, -0.2]), look: [FKX - 0.6, 0.64, -1.0], fov: 46, nofit: true, minD: 0.1 }));
// 48.78 MARK: "I read the prenup, Claire…" he holds it up, ice cold
shot(48.78, (t, d) => ({ preset: 'fkr', fkpolice: true, fkdoor: 1, prenup: { x: FKX - 0.62, y: 1.25, z: -0.55, ry: 0.5, s: 1 }, cam: push(t, d, [FKX - 0.2, 1.55, 1.2], [FKX - 0.25, 1.55, 0.9]), look: [FKX - 0.85, 1.4, -0.7], fov: 46,
  actors: [MK(FKX - 0.95, -0.7, { expr: lip(48.78 + t, 'smug'), L: 'hip', R: 'reach' }, t)] }));
// 50.2 prenup macro: §12 … $20,000,000
shot(50.2, (t, d) => ({ preset: 'fkr', fkpolice: true, fkdoor: 1, prenup: { x: FKX, y: 1.3, z: -1.0, s: 1 }, cam: push(t, d, [FKX + 0.0, 1.27, -0.45], [FKX + 0.02, 1.24, -0.58]), look: [FKX + 0.0, 1.24, -1.0], fov: 46, nofit: true, minD: 0.1, roll: -3 }));
// 51.96 "She tried to steal two million… and lost twenty." Claire cuffed and sobbing, Mark walks away
shot(51.96, (t, d) => ({ preset: 'fkr', fkpolice: true, fkdoor: 1, cam: push(t, d, [FKX + 0.3, 1.5, 1.4], [FKX + 0.3, 1.5, 1.0]), look: [FKX + 0.3, 1.35, -1.1], fov: 48,
  actors: [CL(FKX + 0.4, -1.2, { expr: 'sob', L: 'down', R: 'down', tears: 1 }, t), A('aOff', FKX + 1.05, -1.4, { expr: 'stern', L: 'reach', R: 'down' }, t), popA('-$20,000,000', t - 0.9, 0.55, RD)] }));
// 53.4 final: Mark adjusts his cuffs, a tiny smile
shot(53.4, (t, d) => ({ preset: 'fkr', fkpolice: true, fkdoor: 1, cam: push(t, d, [FKX - 0.6, 1.6, 0.3], [FKX - 0.65, 1.6, 0.05]), look: [FKX - 0.9, 1.58, -0.9], fov: 42, minD: 0.5,
  actors: [MK(FKX - 0.9, -0.9, { expr: 'smug', L: 'belly', R: 'belly' }, t)] }));
