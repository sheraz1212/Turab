// PEPSI JET (1996) — 44 s. Hook: kid holds up a $700,000 check in front of a hovering jump jet.
const MST = 70000, MEX = 71000, JR = 80000, JSY = 81000, JB = 82000, JC = 83000;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const hookT = (l1, l2, t) => hud((p) => { const g = p.g, k = eo(t * 6); g.save(); g.translate(300, 150); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k); g.textAlign = 'center'; g.lineJoin = 'round';
  for (const [s, y, sz, c] of [[l1, -46, 96, '#ffffff'], [l2, 46, 80, '#ffd21a']]) { g.font = `900 ${sz}px Arial Black, Arial`; g.lineWidth = 22; g.strokeStyle = '#120c08'; g.strokeText(s, 0, y); g.fillStyle = c; g.fillText(s, 0, y); } g.restore(); }, -0.3, 0.36);
const tagT = (s, t) => hud((p) => { const g = p.g, k = eo(t * 5); g.save(); g.translate(300, 300); g.scale(k, k); g.font = '900 40px Arial Black, Arial'; const w = g.measureText(s).width + 50; g.fillStyle = 'rgba(14,16,22,.82)'; g.beginPath(); g.roundRect(-w / 2, -34, w, 68, 14); g.fill(); g.strokeStyle = '#ffd21a'; g.lineWidth = 5; g.stroke(); g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText(s, 0, 14); g.restore(); }, -0.3, 0.36);
const JGRN = ['#e8ffe0', '#5ad870', '#1a8a3a'], JRED = ['#ffe0d8', '#ff4a3a', '#a81a10'], JGLD = ['#fff6d0', '#ffd860', '#c89020'], JBLU = ['#e0f0ff', '#5ab0ff', '#1a5aa8'];
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
// price-compare card (two tags)
const priceCard = (t) => hud((p) => { const g = p.g; g.save(); g.translate(300, 820); g.textAlign = 'center'; g.lineJoin = 'round'; const k1 = eo(t * 5), k2 = eo((t - 0.7) * 5);
  if (k1 > 0) { g.save(); g.translate(-140, -60); g.scale(k1, k1); g.rotate(-0.06); g.fillStyle = '#1a8a3a'; g.beginPath(); g.roundRect(-120, -60, 240, 120, 18); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.stroke(); g.font = '900 26px Arial Black'; g.fillStyle = '#e8ffe0'; g.fillText('JOHN PAYS', 0, -18); g.font = '900 50px Arial Black'; g.fillStyle = '#ffffff'; g.fillText('$700K', 0, 40); g.restore(); }
  if (k2 > 0) { g.save(); g.translate(140, -60); g.scale(k2, k2); g.rotate(0.06); g.fillStyle = '#c8222a'; g.beginPath(); g.roundRect(-130, -60, 260, 120, 18); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.stroke(); g.font = '900 26px Arial Black'; g.fillStyle = '#ffe0d8'; g.fillText('JET IS WORTH', 0, -18); g.font = '900 46px Arial Black'; g.fillStyle = '#ffffff'; g.fillText('$33,000,000', 0, 40); g.restore(); } g.restore(); }, -0.2, 0.36);
// ---- reusable stagings ----
const HOV = (t, y = 4.2) => ({ x: JSY, y: y + Math.sin(t * 2.2) * 0.12, z: 2, ry: -0.8, rz: Math.sin(t * 1.7) * 0.03, noz: 1, gear: 1, heat: 1.6, dust: 1 });
const CHK = (x, y, z, o = {}) => ({ x, y, z, ...o });
// ===== 0.0 HOOK: John holds up the check, jet hovering behind, dust =====
shot(0.0, (t, d) => ({ preset: 'jschool', jet: HOV(t), check: CHK(JSY + 1.05, 1.22, 12.4, { ry: -0.15, rz: Math.sin(t * 3) * 0.03, s: 1.3 }), papers: t, papersAt: [JSY, 0, 6], flash: flashIn(t) * 0.6, shake: 0.02,
  cam: push(t, d, [JSY + 2.2, 1.0, 16.2], [JSY + 2.0, 1.05, 15.6]), look: [JSY + 0.2, 3.0, 4], fov: 62, actors: [A('jJohn', JSY + 0.9, 12.2, { expr: 'smug', L: 'hip', R: { to: [0.2, 0.15] }, tilt: -4 }, t, { crop: true }), hookT('$700,000', 'FOR A JET?', t)] }));
// 2.4 the check macro on the desk, envelope beside
shot(2.4, (t, d) => ({ preset: 'jroom', check: CHK(JR - 2.75, 0.8, -1.9, { rx: -Math.PI / 2, rz: 0.08, s: 1 }), env: { x: JR - 2.55, y: 0.801, z: -2.28, rx: -Math.PI / 2, rz: -0.2 }, cam: push(t, d, [JR - 2.62, 1.3, -1.25], [JR - 2.7, 1.16, -1.45]), look: [JR - 2.75, 0.8, -1.92], fov: 44, minD: 0.3, actors: [popA('$700,008.50', t - 0.3, -0.45, JGRN)] }));
// 3.9 "And he wasn't joking." John close, smug, slides the check into the envelope
shot(3.9, (t, d) => ({ preset: 'jroom', check: CHK(JR - 2.2, 1.12 - Math.min(1, t * 0.8) * 0.06, -1.32, { ry: 0.1, s: 0.9 }), cam: push(t, d, [JR - 1.7, 1.55, 0.2], [JR - 1.85, 1.5, -0.15]), look: [JR - 2.4, 1.3, -1.55], fov: 46,
  actors: [A('jJohn', JR - 2.45, -1.55, { expr: 'smug', L: 'hip', R: 'reach', headTilt: 6 }, t), popA('NOT JOKING.', t - 0.6, -0.45, JRED)] }));
// ===== 5.84 "1996. A Pepsi ad: collect points, win prizes." TV prizes =====
shot(5.84, (t, d) => ({ preset: 'jroom', tv: { mode: 'prizes', t: t * 0.9 + 0.2 }, cam: push(t, d, [JR + 0.05, 1.0, -0.35], [JR - 0.1, 0.95, -0.6]), look: [JR - 0.2, 0.9, -1.78], fov: 44, minD: 0.3, actors: [tagT('1996', t)] }));
// 7.9 "A T-shirt. Sunglasses." the ad: cool kid in shades struts in the school yard
shot(7.9, (t, d) => ({ preset: 'jschool', cam: push(t, d, [JSY - 1.5, 1.3, 11], [JSY - 1.2, 1.25, 10.2]), look: [JSY - 0.6, 1.3, 6.5], fov: 50,
  actors: [A('jAdKid', JSY - 0.6, 6.6 - t * 0.4, { expr: 'smug', shades: t > 0.9, L: 'hip', R: t > 0.9 ? 'thumb' : 'down', step: t * 3, stride: 8 }, t), popA(t < 0.9 ? 'T-SHIRT' : 'SHADES', t < 0.9 ? t : t - 0.9, -0.45, JBLU)] }));
// 9.95 "And at the very end..." kids look up, papers fly, shadow passes
shot(9.95, (t, d) => ({ preset: 'jschool', jet: { ...HOV(t, 9 - t * 2.4), heat: 1.2 }, papers: t, papersAt: [JSY + 1, 0, 6], shake: 0.03, cam: push(t, d, [JSY + 1.0, 0.7, 11.5], [JSY + 1.0, 0.75, 11.0]), look: [JSY + 0.5, 2.2, 6], fov: 58,
  actors: [A('jPal1', JSY - 0.6, 7.2, { expr: 'shock', L: 'up', R: 'cheek', sweat: true }, t), A('jPal2', JSY + 1.6, 7.0, { expr: 'terror', L: 'cheek', R: 'up', sweat: true }, t), A('jAdKid', JSY + 0.5, 8.2, { expr: 'joy', shades: true, L: 'up', R: 'up' }, t)] }));
// 11.6 the jet settles over the yard, nozzles down, dust storm (low hero angle)
shot(11.6, (t, d) => ({ preset: 'jschool', jet: { ...HOV(t, 3.2 - t * 0.4), heat: 1.8, dust: 1.3 }, papers: t + 2, papersAt: [JSY, 0, 4], shake: 0.025, cam: push(t, d, [JSY - 13, 1.2, 25], [JSY - 11.5, 1.3, 23]), look: [JSY + 1.0, 3.3, 2], fov: 50, actors: [popA('HARRIER JET', t - 0.3, -0.45, JGLD)] }));
// 13.2 TV: "Seven million points."
shot(13.2, (t, d) => ({ preset: 'jroom', tv: { mode: 'jet', t }, cam: push(t, d, [JR - 0.2, 0.95, -0.65], [JR - 0.2, 0.93, -0.85]), look: [JR - 0.2, 0.9, -1.78], fov: 44, minD: 0.3, actors: [] }));
// ===== 15.08 "Everyone laughs." friends howling on the couch =====
shot(15.0, (t, d) => ({ preset: 'jroom', tv: { mode: 'jet', t: t + 2 }, cam: push(t, d, [JR + 0.6, 1.4, -1.4], [JR + 0.4, 1.35, -1.2]), look: [JR - 0.3, 1.1, 0.9], fov: 52,
  actors: [A('jPal1', JR - 0.9, 0.95, { expr: 'laugh', L: 'belly', R: 'point', tilt: 8 }, t), A('jPal2', JR + 0.35, 0.95, { expr: 'mock', L: 'belly', R: 'cheek', tilt: -8 }, t), bub('HA HA HA!', t - 0.2, JR - 0.3, 2.3, 0.9, 1.0)] }));
// 16.2 "But John reads the fine print." John at the desk, leaning in
shot(16.2, (t, d) => ({ preset: 'jroom', cam: push(t, d, [JR - 1.5, 1.4, -0.4], [JR - 1.7, 1.35, -0.7]), look: [JR - 2.45, 1.05, -1.8], fov: 48,
  actors: [A('jJohn', JR - 2.45, -1.5, { expr: 'squint', L: 'temple', R: 'down', headTilt: 10, tilt: 6 }, t), qmark(t - 0.3, JR - 2.1, 2.05, -1.4, 0.4)] }));
// 17.4 fine print macro, highlighted line
shot(17.4, (t, d) => ({ preset: 'jroom', fine: { x: JR - 2.45, y: 1.0, z: -1.7, s: 1 }, cam: push(t, d, [JR - 2.45, 1.0, -0.82], [JR - 2.45, 1.0, -0.92]), look: [JR - 2.45, 1.0, -1.7], fov: 44, minD: 0.3, actors: [] }));
// 18.3 JOHN: "Ten cents each!" lip-sync, joy, pointing
shot(18.3, (t, d) => ({ preset: 'jroom', cam: push(t, d, [JR - 1.95, 1.6, -0.55], [JR - 2.0, 1.58, -0.7]), look: [JR - 2.45, 1.45, -1.5], fov: 48,
  actors: [A('jJohn', JR - 2.45, -1.5, { expr: lip(18.3 + t, 'joy'), L: 'point', R: 'fist', tilt: -5, sweat: false }, t), popA('10¢ EACH!', t - 0.15, -0.45, JGRN)] }));
// ===== 19.9 calculator: 7,000,000 x 0.10 = 700,000 =====
shot(19.9, (t, d) => ({ preset: 'jroom', calcAt: { x: JR - 2.85, y: 0.79, z: -1.9, ry: 0.1, s: 2.2 }, calc: t < 0.7 ? '7,000,000' : t < 1.2 ? 'x 0.10' : '700,000.', cam: push(t, d, [JR - 2.8, 1.45, -1.3], [JR - 2.83, 1.35, -1.45]), look: [JR - 2.85, 0.8, -2.0], fov: 44, minD: 0.3, actors: [] }));
// 21.9 "For a thirty-three-million-dollar jet." jet parked in the yard + price tags
shot(21.9, (t, d) => ({ preset: 'jschool', jet: { x: JSY, y: 1.95, z: 2, ry: Math.PI / 2 + 0.6, noz: 0.2, gear: 1 }, cam: push(t, d, [JSY + 9, 1.2, 12], [JSY + 8, 1.3, 11]), look: [JSY, 1.8, 2], fov: 54, actors: [priceCard(t)] }));
// ===== 23.9 "But John is broke." empty pockets =====
shot(23.9, (t, d) => ({ preset: 'jroom', cam: push(t, d, [JR - 0.2, 1.5, 2.6], [JR - 0.25, 1.5, 2.3]), look: [JR - 0.4, 1.2, 0.4], fov: 50,
  actors: [A('jJohn', JR - 0.4, 0.45, { expr: 'sad', L: 'shrug', R: 'shrug', headTilt: -8 }, t), popA('$0', t - 0.2, -0.45, JRED)] }));
// 25.0 "...walks into a rich investor's mansion." castle, gold gates, Phantom-style cars
shot(25.0, (t, d) => ({ preset: 'mexo', rolls: [{ name: 'black', x: MEX - 4.5, z: 6, ry: -0.4 }, { name: 'white', x: MEX + 4.5, z: 5, ry: Math.PI + 0.4 }, { name: 'wine', x: MEX + 5.5, z: 12, ry: Math.PI / 2 }], cam: push(t, d, [MEX - 1.4, 1.3, 20], [MEX - 1.1, 1.4, 18.6]), look: [MEX, 6.5, -12], fov: 62, shadowExt: 45,
  actors: [A('jJohn', MEX - 0.4, 16.2 - t * 0.6, { expr: 'shock', L: 'down', R: 'down', step: t * 3, stride: 8 }, t), tagT('THE INVESTOR', t - 0.4)] }));
// ===== 26.8 GOLDMAN: "Kid... you've got yourself a deal." study, cash stacks =====
shot(26.8, (t, d) => ({ preset: 'mstudy', stacks: [{ x: MST - 0.5, y: 0.818, z: -0.95, h: 0.16, ry: 0.2 }, { x: MST - 0.48, y: 0.978, z: -0.94, h: 0.12, ry: 0.1 }, { x: MST - 0.15, y: 0.818, z: -0.85, h: 0.12, ry: -0.2 }, { x: MST + 0.3, y: 0.818, z: -0.9, h: 0.18, ry: 0.4 }],
  check: CHK(MST + 0.05, 0.825, -0.7, { rx: -Math.PI / 2, rz: 0.2, s: 0.9 }), cam: push(t, d, [MST + 0.7, 1.55, 1.2], [MST + 0.55, 1.5, 0.9]), look: [MST - 0.2, 1.3, -1.4], fov: 50,
  actors: [A('jGold', MST - 0.35, -1.85, { expr: lip(26.8 + t, 'smug'), L: 'thumb', R: 'hip', tilt: -4 }, t), A('jJohn', MST + 0.95, -0.2, { expr: 'joy', L: 'fist', R: 'down' }, t)] }));
// 27.65 gold watch macro on the desk (gears spinning, diamonds) + cash
shot(27.65, (t, d) => ({ preset: 'mstudy', watch: { x: MST + 0.35, y: 0.86, z: -0.6, rx: -Math.PI / 2 + 0.55, rz: 0.3, s: 2.2 }, stacks: [{ x: MST + 0.05, y: 0.818, z: -0.75, h: 0.14, ry: 0.3 }], cam: push(t, d, [MST + 0.55, 1.22, 0.05], [MST + 0.5, 1.18, -0.08]), look: [MST + 0.33, 0.88, -0.6], fov: 44, minD: 0.25, actors: [popA('DEAL!', t - 0.2, -0.45, JGLD)] }));
// ===== 28.8 "The check goes out." envelope flies at camera across the sky =====
shot(28.8, (t, d) => ({ preset: 'jschool', env: { x: JSY + 0.9 - t * 1.4, y: 2.4 + t * 0.6, z: 12.2 - t * 1.2, rx: 0.4 + t * 1.5, ry: 0.3 + t, rz: 0.3 + t * 1.2, s: 2.6 }, cam: [JSY, 1.6, 14.2], look: [JSY + 0.3, 2.9, 11], fov: 50, actors: [popA('MAILED!', t - 0.1, -0.45, JBLU)] }));
// 29.6 "Pepsi's lawyers panic." boardroom chaos, papers flying
shot(29.6, (t, d) => ({ preset: 'jboard', papers: t * 2, papersAt: [JB, 0.6, 1.2], shake: 0.02, cam: push(t, d, [JB + 0.4, 1.55, 5.6], [JB + 0.3, 1.5, 5.2]), look: [JB, 1.3, 1.5], fov: 56,
  actors: [A('jLaw', JB - 1.15, 2.05, { expr: 'terror', L: 'cheek', R: 'cheek', sweat: true, tilt: 6 }, t), A('jLaw2', JB, 1.95, { expr: 'scream', L: 'up', R: 'up', sweat: true }, t), A('jLaw', JB + 1.15, 2.05, { expr: 'shock', L: 'temple', R: 'point', sweat: true, tilt: -6 }, t, { face: 1 })] }));
// ===== 30.8 "Pepsi sends it right back." RETURNED check slaps onto John's desk =====
shot(30.75, (t, d) => ({ preset: 'jroom', check: CHK(JR - 2.75, 0.8 + Math.max(0, 0.25 - t) * 2.4, -1.9, { rx: -Math.PI / 2, rz: -0.1 + Math.max(0, 0.25 - t) * 2, s: 1, ret: true }), shake: t > 0.25 && t < 0.45 ? 0.04 : 0, cam: push(t, d, [JR - 2.62, 1.3, -1.25], [JR - 2.7, 1.18, -1.42]), look: [JR - 2.75, 0.8, -1.92], fov: 46, minD: 0.3, actors: [] }));
// 31.7 "So John sues." John furious, pointing
shot(31.65, (t, d) => ({ preset: 'jroom', cam: push(t, d, [JR - 1.9, 1.45, -0.6], [JR - 2.0, 1.45, -0.8]), look: [JR - 2.45, 1.35, -1.5], fov: 48, shake: 0.015,
  actors: [A('jJohn', JR - 2.45, -1.5, { expr: 'rage', L: 'fist', R: 'point', tilt: 4 }, t), popA('SEE YOU IN COURT!', t - 0.1, -0.45, JRED)] }));
// ===== 32.65 "Federal court." wide establishing =====
shot(32.65, (t, d) => ({ preset: 'jcourt', tv: { mode: 'court', t }, cam: push(t, d, [JC - 0.8, 3.4, 6.4], [JC - 0.6, 3.1, 5.4]), look: [JC, 0.9, -2.6], fov: 66, nofit: true,
  actors: [A('jJudge', JC, -5.1, { expr: 'stern', L: 'down', R: 'down' }, t, { y: 0.75 }), A('jJohn', JC - 2.2, -0.15, { expr: 'nervous', L: 'down', R: 'down' }, t), A('jLaw', JC + 1.8, -0.15, { expr: 'smug', L: 'hip', R: 'down' }, t), A('jLaw2', JC + 2.7, -0.15, { expr: 'stern', L: 'down', R: 'down' }, t), popA('FEDERAL COURT', t - 0.2, -0.45, JGLD)] }));
// 33.9 the judge watches the ad on the TV cart, eye-roll
shot(33.9, (t, d) => ({ preset: 'jcourt', tv: { mode: 'court', t }, cam: push(t, d, [JC + 1.7, 1.9, 0.4], [JC + 1.55, 1.9, 0.1]), look: [JC + 0.9, 1.6, -3.6], fov: 54,
  actors: [A('jJudge', JC, -5.1, { expr: 'eyeroll', L: 'temple', R: 'down' }, t, { y: 0.75 })] }));
// 35.05 "...no reasonable person would believe it." gavel, DENIED
shot(35.8, (t, d) => ({ preset: 'jcourt', cam: push(t, d, [JC - 0.5, 1.95, -1.9], [JC - 0.3, 2.0, -2.4]), look: [JC, 2.35, -5.1], fov: 50,
  actors: [A('jJudge', JC, -5.1, { expr: lip(35.8 + t, 'stern'), L: 'point', R: 'down', tilt: 3 }, t, { y: 0.75 })] }));
shot(37.5, (t, d) => ({ preset: 'jcourt', shake: t > 0.25 && t < 0.5 ? 0.05 : 0, flash: t > 0.25 && t < 0.35 ? 0.4 : 0, cam: push(t, d, [JC + 0.4, 2.3, -1.2], [JC + 0.3, 2.3, -1.6]), look: [JC, 2.2, -5], fov: 52,
  actors: [A('jJudge', JC, -5.1, { expr: lip(37.5 + t, 'angry'), L: t > 0.25 ? 'stamp' : 'up', R: 'down' }, t, { y: 0.75 }), popA('DENIED!', t - 0.1, -0.45, JRED)] }));
// ===== 36.9 "John never got his jet." the jet flies away, John sobs =====
shot(38.62, (t, d) => ({ preset: 'jschool', jet: { x: JSY - 2 - t * 3, y: 6 + t * 2.5, z: -2 - t * 5, ry: Math.PI / 2 + 0.9, rx: -0.15, noz: 0.2, gear: 0, heat: 0.8 }, cam: push(t, d, [JSY + 1.2, 1.3, 11], [JSY + 1.0, 1.25, 10.4]), look: [JSY - 1, 3.2, 2], fov: 58, keep: [[JSY - 4, 9, -6]],
  actors: [A('jJohn', JSY + 0.6, 7.8, { expr: 'sob', L: 'cheek', R: 'up', headTilt: 10 }, t), popA('NO JET.', t - 0.4, -0.45, JRED)] }));
// 38.8 "But Pepsi quietly changed the ad... to seven HUNDRED million points." TV push-in
shot(40.52, (t, d) => ({ preset: 'jroom', tv: { mode: t < 1.2 ? 'jet' : 'jet700', t }, flash: t > 1.2 && t < 1.3 ? 0.4 : 0, cam: push(t, d, [JR - 0.2, 0.95, -0.55], [JR - 0.2, 0.92, -0.9]), look: [JR - 0.2, 0.9, -1.78], fov: 44, minD: 0.3, actors: [] }));
// 41.0 John stares at the TV, jaw drop; friend laughs
shot(42.72, (t, d) => ({ preset: 'jroom', tv: { mode: 'jet700', t }, cam: push(t, d, [JR + 0.4, 1.45, -1.3], [JR + 0.3, 1.45, -1.1]), look: [JR - 0.3, 1.2, 0.8], fov: 52,
  actors: [A('jJohn', JR - 0.6, 0.85, { expr: 'shock', L: 'cheek', R: 'cheek', sweat: true }, t), A('jPal1', JR + 0.6, 1.0, { expr: 'laugh', L: 'belly', R: 'point', tilt: 8 }, t)] }));
// ===== 42.4 CTA + loop: back to the hook framing =====
shot(44.12, (t, d) => ({ preset: 'jschool', jet: HOV(t + 3), check: CHK(JSY + 1.05, 1.22, 12.4, { ry: -0.15, rz: Math.sin(t * 3) * 0.03, s: 1.3 }), papers: t + 3, papersAt: [JSY, 0, 6],
  cam: push(t, d, [JSY + 2.4, 1.05, 16.6], [JSY + 2.2, 1.0, 16.2]), look: [JSY + 0.2, 3.0, 4], fov: 62, actors: [A('jJohn', JSY + 0.9, 12.2, { expr: 'wink', L: 'hip', R: { to: [0.2, 0.15] }, tilt: -4 }, t, { crop: true }), hookT('WOULD YOU', 'MAIL IT?', t)] }));
