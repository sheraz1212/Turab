// WATER & FIRE — reference angles/moves, new angle every ~2 s, cuts on word anchors W(i)
const WFX = 170000, WFN = 173000, WFVZ = -280, WFWZ = -60, WFHZ = 200;
const wfH = (x, z) => { let h = 0; const ax = Math.abs(x); if (ax < 13) h = -2.2 + Math.max(0, ax - 9) / 4 * 2.2; const r = Math.hypot(x, z - 60); if (r > 260) h += Math.min(38, Math.pow((r - 260) / 120, 1.6) * 30) * (0.7 + 0.3 * Math.sin(x * 0.02 + z * 0.015)); h += 0.4 * Math.sin(x * 0.07) * Math.cos(z * 0.05) * (ax > 14 ? 1 : 0); return h; };
const W = (i) => (typeof WTS !== 'undefined' && WTS ? WTS[Math.min(i, WTS.length - 1)] : 0.1 + i * 0.274);
const sh = (t0, fn) => shot(t0, (u, D) => fn(u, D, t0 + u));
const P = (x, z, dy = 0) => [WFX + x, wfH(x, z) + dy, z];
const A = (who, x, z, o, gt, yaw, s = 1) => B3(who, WFX + x, wfH(x, z), z, o, gt, { yaw, s });
const sn = (k) => Math.sin(k * 12.9898) * 0.5 + 0.5;
// lava front: grows from W(119) to ~W(144), capped at the wall (z -66) once it rises
const lavaLen = (gt) => { const a = W(119), b = W(171); if (gt < a) return 0; return Math.min(80, 10 + (gt - a) / (b - a) * 70); };
const BASE = (gt, o = {}) => ({ volS: gt < W(42) ? 0.8 : Math.min(1, 0.8 + (gt - W(42)) / (W(49) - W(42)) * 0.2), ...o });
const fbArc = (x0, z0, x1, z1, k, s = 3, hmax = 40) => { const x = lerp(x0, x1, k), z = lerp(z0, z1, k), y = 4 + Math.sin(k * Math.PI) * hmax; const dy = Math.cos(k * Math.PI) * hmax * Math.PI; return [x, y, z, s, x1 - x0, dy, z1 - z0]; };

// ===== 1. HOOK: aerial over the border, fireball meets a tidal wave over the river =====
sh(0.0, (u, D, gt) => { const k = u / D; const fb = fbArc(-40, 40, 8, 30, Math.min(1, u / 1.4), 4, 30);
  return { preset: 'wfDay', wf: BASE(gt, { fb: u < 1.4 ? [fb] : [], wv: u > 0.6 ? [[6, -1, 30, 10 + Math.min(1, (u - 0.6) * 2) * 14, -Math.PI / 2]] : [], boom: u > 1.4 ? [[6, 24, 30, 26, Math.min(1, (u - 1.4) * 1.6)]] : [], steam: u > 1.4 ? [[6, 18, 30, 22, 12]] : [] }), nofit: true,
    cam: [WFX + 6 - k * 4, 110 - k * 30, 230 - k * 60], look: [WFX + 2, 18, -40 - k * 20], fov: 52, shake: u > 1.4 && u < 1.8 ? 0.6 : 0, flash: u > 1.4 && u < 1.55 ? 0.4 : 0, shadowExt: 160, actors: [] }; });
// fly low over the fire side toward the castle
sh(W(5) - 0.15, (u, D, gt) => ({ preset: 'wfDay', wf: BASE(gt), nofit: true, cam: [WFX - 30 - u * 6, 40 - u * 4, 150 - u * 14], look: [WFX - 80, 18, 30], fov: 50, shadowExt: 120, actors: [] }));
// ===== 2. "One bends fire." fire kid, flames on fingertips, red roofs behind =====
sh(W(7) - 0.1, (u, D, gt) => { const c = [-60, 120], a = 0.4 + u * 0.35; return { preset: 'wfDay', wf: BASE(gt), nofit: true, minD: 0.5,
  cam: [WFX + c[0] + Math.sin(a) * 2.6, wfH(c[0], c[1]) + 1.25, c[1] + Math.cos(a) * 2.6], look: [WFX + c[0], wfH(c[0], c[1]) + 1.35, c[1]], fov: 50,
  actors: [A('fkid', c[0], c[1], { expr: 'joy', L: 'up', R: [-1.3, 0.3, -1.4], props: ['flame', 'flame2'] }, gt, a), A('fkid2', c[0] - 2.4, c[1] - 3, { expr: 'smile', L: 'wave', props: ['flame'] }, gt, a + 0.3)] }; });
// ===== 3. "One bends water." water kid in the rain; the rain parts around him =====
sh(W(10) - 0.1, (u, D, gt) => { const c = [62, 120], a = -0.5 - u * 0.3, y = wfH(c[0], c[1]); return { preset: 'wfDay', wf: BASE(gt, { rain: [WFX + c[0], y, c[1], 1.4], sky: 0 }), nofit: true, minD: 0.5,
  cam: [WFX + c[0] + Math.sin(a) * 2.8, y + 1.0 + u * 0.3, c[1] + Math.cos(a) * 2.8], look: [WFX + c[0], y + 1.4, c[1]], fov: 52, key: 1.6,
  actors: [A('wkid', c[0], c[1], { expr: 'joy', L: 'out', R: 'out', props: ['orb', 'orb2'] }, gt, a), A('wkid2', c[0] + 2.2, c[1] - 3.4, { expr: 'smile', L: 'wave', props: ['orb'] }, gt, a - 0.3)] }; });
// ===== 4. "...at war for 300 years." the tally wall, tilt up to YEAR 300 =====
sh(W(13) - 0.1, (u, D, gt) => { const k = Math.min(1, u / D), b = P(-40, 160); return { preset: 'wfDay', wf: BASE(gt), nofit: true, cam: [b[0] + 1.5 - k * 1.5, b[1] + 2.5 + k * 6, 160 + 14 - k * 4], look: [b[0], b[1] + 3 + k * 6.6, 160], fov: 46, actors: [] }; });
// ===== 5. "There's only one rule:" the boiling river + sign =====
sh(W(21) - 0.1, (u, D, gt) => ({ preset: 'wfDay', wf: BASE(gt, { boil: [110, 60], steam: [[0, 0, 110, 6, 10], [-3, 0, 96, 5, 8]] }), nofit: true, cam: [WFX + 9 - u * 1.2, 1.4, 122 - u * 2], look: [WFX - 1, 0.2, 104], fov: 52, actors: [] }));
// "never mix." the stone tablet, fast push-in
sh(W(24) - 0.05, (u, D, gt) => { const k = Math.min(1, u / D), b = P(-16, 120); return { preset: 'wfDay', wf: BASE(gt), nofit: true, cam: [b[0] + 2.2 - k * 1.2, b[1] + 3.0, 120 + 9 - k * 4], look: [b[0] + 0.4, b[1] + 3.0, 120], fov: 46, shake: u < 0.12 ? 0.06 : 0, actors: [] }; });
// ===== 6. "Fire marries fire." couple at the fire castle gate; "Water marries water." at the water castle =====
sh(W(27) - 0.1, (u, D, gt) => { const c = [-82, 62], a = 0.15 - u * 0.25; return { preset: 'wfDay', wf: BASE(gt), nofit: true,
  cam: [WFX + c[0] + Math.sin(a) * 4.8, wfH(c[0], c[1]) + 1.0, c[1] + Math.cos(a) * 4.8], look: [WFX + c[0], wfH(c[0], c[1]) + 2.3, c[1]], fov: 56,
  actors: [A('fsol', c[0] - 0.45, c[1], { expr: 'joy', L: [-0.3, 0.1, -0.2], props: ['flame2'] }, gt, 0.5), A('fwom', c[0] + 0.45, c[1], { expr: 'joy', R: [-0.3, 0.1, -0.2], L: 'up', props: ['flame2'] }, gt + 1, -0.5)] }; });
sh(W(30) - 0.1, (u, D, gt) => { const c = [82, 62], a = -0.15 + u * 0.25; return { preset: 'wfDay', wf: BASE(gt), nofit: true,
  cam: [WFX + c[0] + Math.sin(a) * 4.8, wfH(c[0], c[1]) + 1.0, c[1] + Math.cos(a) * 4.8], look: [WFX + c[0], wfH(c[0], c[1]) + 2.3, c[1]], fov: 56,
  actors: [A('wsol', c[0] - 0.45, c[1], { expr: 'joy', L: [-0.3, 0.1, -0.2], props: ['orb2'] }, gt, 0.5), A('wwom', c[0] + 0.45, c[1], { expr: 'joy', R: [-0.3, 0.1, -0.2], L: 'up', props: ['orb2'] }, gt + 1, -0.5)] }; });
// ===== 7. "But right on the border sits a giant volcano." glide up the river toward it =====
sh(W(33) - 0.1, (u, D, gt) => ({ preset: 'wfDay', wf: BASE(gt), nofit: true, cam: [WFX + 2, 6 + u * 3, 60 - u * 16], look: [WFX, 60, WFVZ], fov: 50, shadowExt: 160, actors: [] }));
// ===== 8. "Every year it grows a little taller." time-lapse: it grows in pulses =====
sh(W(42) - 0.1, (u, D, gt) => ({ preset: 'wfDay', wf: BASE(gt), nofit: true, cam: [WFX + 120, 30, -20], look: [WFX, 60, WFVZ], fov: 46, shake: (u * 3) % 1 < 0.1 ? 0.5 : 0, shadowExt: 200, actors: [] }));
// ===== 9. "My mom is fire. My dad is water." the stilt house: pan mom -> dad on the porch =====
const HP = (x, z) => [WFX + x, 4.2, WFHZ + z];
sh(W(49) - 0.1, (u, D, gt) => { const k = Math.min(1, u / D); return { preset: 'wfDay', wf: BASE(gt), nofit: true, minD: 0.5, cam: [WFX - 0.8 + k * 1.6, 6.0, WFHZ + 9.0], look: [WFX - 0.3 + k * 0.6, 5.4, WFHZ + 3.0], fov: 48,
  actors: [B3('mom', WFX - 1.0, 4.2, WFHZ + 3.0, { expr: 'smile', L: 'up', R: 'hip', props: ['flame2'] }, gt, { yaw: 0.25 }), B3('dad', WFX + 1.0, 4.2, WFHZ + 3.0, { expr: 'smile', R: [-1.3, 0.3, -1.4], L: 'hip', props: ['orb'] }, gt + 1, { yaw: -0.25 }), B3('sens', WFX + 0.1, 4.2, WFHZ + 3.4, { expr: 'smile' }, gt + 2, { yaw: 0 })] }; });
// "They broke the rule, and I got..." Sens close, hopeful
sh(W(57) - 0.1, (u, D, gt) => { const k = Math.min(1, u / D); return { preset: 'wfDay', wf: BASE(gt), nofit: true, minD: 0.4, cam: [WFX + 0.4 - k * 0.4, 5.75, WFHZ + 4.8 - k * 0.9], look: [WFX + 0.2, 5.65, WFHZ + 2.6], fov: 46,
  actors: [B3('sens', WFX + 0.2, 4.2, WFHZ + 2.6, { expr: u < D * 0.5 ? 'joy' : 'nervous', L: [-1.4, 0.2, -0.9], R: [-1.4, 0.2, -0.9], lean: 0.1 }, gt, { yaw: 0 })] }; });
// "...the worst power in the world. Mud." low close: mud blob drops, SPLAT
sh(W(66) - 0.1, (u, D, gt) => { const ts = W(70) - (W(66) - 0.1); const sk = u > ts ? Math.min(1, (u - ts) * 2) : 0; return { preset: 'wfDay', wf: BASE(gt, { splat: sk > 0 ? [WFX + 0.2, 4.41, WFHZ + 2.95, 0.5, sk] : null }), nofit: true, minD: 0.4, cam: [WFX + 1.2, 4.7, WFHZ + 4.3], look: [WFX + 0.2, 5.2, WFHZ + 2.6], fov: 52, shake: sk > 0 && sk < 0.2 ? 0.02 : 0,
  actors: [B3('sens', WFX + 0.2, 4.2, WFHZ + 2.6, { expr: sk > 0 ? 'sad' : 'worried', L: [-1.2, 0.2, -0.6], R: [-1.2, 0.2, -0.6], props: sk > 0 ? [] : ['mud'], lean: 0.2, nod: 0.25 }, gt, { yaw: 0 })] }; });
// ===== 10. "Kids on both sides call me Mud Boy." kids point and laugh; orbit =====
sh(W(71) - 0.1, (u, D, gt) => { const c = [0, WFHZ - 30], a = 0.9 - u * 0.4, y = wfH(14, c[1]); const ty = W(77) - (W(71) - 0.1);
  return { preset: 'wfDay', wf: BASE(gt), nofit: true, cam: [WFX + 15 + Math.sin(a) * 4.4, y + 1.7, c[1] + Math.cos(a) * 4.4], look: [WFX + 15, y + 1.1, c[1]], fov: 54,
    actors: [A('sens', 15, c[1], { expr: 'sad', L: 'down', R: 'down', nod: 0.2 }, gt, 0.9), A('fkid', 13.7, c[1] + 1.2, { expr: 'laugh', R: 'point', L: 'belly', tilt: 0.1 * Math.sin(gt * 10) }, gt, 2.4), A('fkid2', 13.8, c[1] - 0.6, { expr: 'laugh', R: 'point', L: 'belly' }, gt + 1, 2.0), A('wkid', 16.4, c[1] + 1.2, { expr: 'laugh', R: 'point', L: 'belly', tilt: -0.1 * Math.sin(gt * 10) }, gt + 2, -2.4), A('wkid2', 16.3, c[1] - 0.7, { expr: 'laugh', R: 'point', L: 'belly' }, gt + 3, -2.0),
      ...(u > ty ? [popA('MUD BOY!', u - ty, -0.3, ['#e8c8a0', '#a8703a', '#5a3418'])] : [])] }; });
// ===== 11. dinner: "Dad always tells me: water puts out fire. Fire boils water. Together..." =====
const DIN = (gt, o = {}) => [B3('dad', WFN + 1.25, 0.49, 0, { legs: 'sit', expr: 'smile', talk: true, mouth: Math.sin(gt * 18) > 0 ? 'o' : 'smile', ...o.dad }, gt, { yaw: -Math.PI / 2 }), B3('mom', WFN - 1.25, 0.49, 0, { legs: 'sit', expr: 'smile', ...o.mom }, gt + 1, { yaw: Math.PI / 2 }), B3('sens', WFN, 0.49, -1.1, { legs: 'sit', expr: 'calm', ...o.sens }, gt + 2, { yaw: 0 })];
sh(W(79) - 0.1, (u, D, gt) => ({ preset: 'wfIn', nofit: true, cam: [WFN + 2.8 - u * 0.4, 2.0, 3.0], look: [WFN - 0.2, 1.0, 0], fov: 52, actors: DIN(gt) }));
sh(W(83) - 0.1, (u, D, gt) => ({ preset: 'wfIn', wf: { steam: u > 0.6 ? [[WFN, 1.4, 0, 0.5, 6]] : [] }, nofit: true, minD: 0.4, cam: [WFN + 0.3, 1.9, 4.6], look: [WFN, 1.15, -0.1], fov: 56,
  actors: DIN(gt, { dad: { R: [-1.5, 0.1, -0.5], props: ['orb'] }, mom: { R: [-1.5, 0.1, -0.5], props: u < 0.7 ? ['flame'] : [] } }) }));
sh(W(87) - 0.1, (u, D, gt) => ({ preset: 'wfIn', wf: { steam: [[WFN, 1.5, -0.1, 0.4, 8]] }, nofit: true, minD: 0.4, cam: [WFN - 0.5, 1.6, 4.4], look: [WFN, 1.25, -0.1], fov: 56,
  actors: DIN(gt, { dad: { R: [-1.5, 0.1, -0.5], props: ['orb'], expr: 'shock' }, mom: { R: [-1.3, 0.1, -0.6], props: ['flame'], expr: 'smug' } }) }));
sh(W(90) - 0.1, (u, D, gt) => { const k = Math.min(1, u / D); return { preset: 'wfIn', nofit: true, minD: 0.4, cam: [WFN + 0.2, 1.7 - k * 0.1, 1.2 - k * 0.3], look: [WFN, 1.25, -1.1], fov: 46,
  actors: DIN(gt, { sens: { expr: u > D * 0.6 ? 'worried' : 'calm', L: [-1.3, 0.2, -0.9], props: ['mud'], nod: 0.2 } }) }; });
// ===== 12. "Then came the Great Battle." red sky, armies on both banks below the volcano: crane up =====
const BAT = (gt, o = {}) => BASE(gt, { army: 360, armyZ: 10, armyBob: true, ...o });
sh(W(95) - 0.1, (u, D, gt) => ({ preset: 'wfRed', wf: BAT(gt), nofit: true, cam: [WFX + 4, 6 + u * 14, 90 - u * 8], look: [WFX, 30, WFVZ + 60], fov: 52, shadowExt: 140, actors: [] }));
// "Fireballs the size of houses." tracking a fireball over the river
sh(W(100) - 0.1, (u, D, gt) => { const k = Math.min(1, u / 1.8); const f = fbArc(-30, 0, 40, -10, k, 5, 36), f2 = fbArc(-34, 20, 36, 12, Math.max(0, k - 0.25), 4.5, 30);
  return { preset: 'wfRed', wf: BAT(gt, { fb: [f, f2] }), nofit: true, cam: [WFX + f[0] - 8, f[1] + 2 - 6, f[2] + 34], look: [WFX + f[0] + 4, f[1] - 4, f[2]], fov: 52, shadowExt: 120, actors: [] }; });
// "Tidal waves smashing them out of the sky." wave rises, fireball explodes in steam
sh(W(105) - 0.1, (u, D, gt) => { const k = Math.min(1, u / 1.0); const f = fbArc(-30, -4, 10, -6, 0.3 + k * 0.4, 5, 34); const hit = u > 1.0;
  return { preset: 'wfRed', wf: BAT(gt, { fb: hit ? [] : [f], wv: [[16, -2, -6, 12 + Math.min(1, u * 1.5) * 18, -Math.PI / 2]], boom: hit ? [[10, 30, -6, 22, Math.min(1, (u - 1.0) * 1.5)]] : [], steam: hit ? [[10, 26, -6, 18, 14]] : [] }), nofit: true,
    cam: [WFX + 60, 14, 50], look: [WFX + 6, 22, -6], fov: 50, shake: hit && u < 1.4 ? 0.5 : 0, flash: hit && u < 1.12 ? 0.35 : 0, shadowExt: 120, actors: [] }; });
// ===== 13. "And the volcano woke up. BOOM." =====
sh(W(113) - 0.1, (u, D, gt) => { const tb = W(118) - (W(113) - 0.1); const er = u > tb ? Math.min(1, 0.4 + (u - tb) * 1.5) : 0; return { preset: 'wfRed', wf: BAT(gt, { erupt: er }), nofit: true, cam: [WFX - 30 + u * 4, 22, -40], look: [WFX, 80, WFVZ], fov: 52, shake: u < tb ? 0.25 : (u - tb < 0.6 ? 2.0 : 0.6), flash: u > tb && u - tb < 0.15 ? 0.7 : 0, shadowExt: 200, actors: [] }; });
// "A river of lava came pouring down," tracking the front down the valley
sh(W(119) - 0.1, (u, D, gt) => { const ll = lavaLen(gt), zf = -150 + ll; return { preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: ll }), nofit: true, cam: [WFX + 34, 22, zf + 30], look: [WFX, 4, zf - 10], fov: 52, shake: 0.15, shadowExt: 120, actors: [] }; });
// "straight toward both kingdoms." high angle behind the lava, kingdoms ahead
sh(W(126) - 0.1, (u, D, gt) => { const ll = lavaLen(gt), zf = -150 + ll; return { preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: ll }), nofit: true, cam: [WFX + 2, 60 - u * 8, zf - 60 + u * 6], look: [WFX, 0, zf + 70], fov: 55, shadowExt: 200, actors: [] }; });
// ===== 14. "The fire army threw fire at it." fire soldiers throwing, fireballs into the lava =====
const FS = (gt, n, ex, x0 = -14, z0 = -40) => Array.from({ length: n }, (_, i) => { const x = x0 - (i % 3) * 1.6 - (i > 2 ? 0.8 : 0), z = z0 + Math.floor(i / 3) * -0.4 + (i % 3) * 1.3; const thr = Math.sin(gt * 7 + i) > 0; return A(i % 2 ? 'fsol2' : 'fsol', x, z, { expr: ex, R: thr ? 'point' : 'fist', L: 'fist', lean: thr ? 0.15 : -0.05, props: ['flame'] }, gt + i, Math.PI * 0.85 + (i % 3) * 0.1); });
const WS = (gt, n, ex, x0 = 14, z0 = -40) => Array.from({ length: n }, (_, i) => { const x = x0 + (i % 3) * 1.6, z = z0 + (i % 3) * 1.3 - Math.floor(i / 3) * 0.4; const thr = Math.sin(gt * 7 + i) > 0; return A(i % 2 ? 'wsol2' : 'wsol', x, z, { expr: ex, R: thr ? 'point' : 'fist', L: thr ? 'point' : 'fist', lean: thr ? 0.15 : -0.05, props: ['orb'] }, gt + i, -Math.PI * 0.85 - (i % 3) * 0.1); });
sh(W(130) - 0.1, (u, D, gt) => { const ll = lavaLen(gt), zf = -150 + ll; const fbs = [0, 1, 2].map((j) => { const k = ((u * 0.9 + j / 3) % 1); return fbArc(-16, -40, -4 + j * 4, zf + 2, k, 2.2, 10); });
  return { preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: ll, fb: fbs, army: 120 }), nofit: true, cam: [WFX - 15.2, wfH(-15, -34) + 2.0, -34], look: [WFX - 12.5, 0.5, -60], fov: 55, actors: FS(gt, 6, 'angry') }; });
// "The lava just grew." lava front swells (wider), fireball swallowed
sh(W(137) - 0.1, (u, D, gt) => { const ll = lavaLen(gt), zf = -150 + ll; return { preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: ll, lavaW: 1 + u * 0.25, fb: [fbArc(-16, -40, 0, zf, Math.min(1, 0.6 + u * 0.4), 2.4, 10)], army: 120 }), nofit: true, cam: [WFX + 14, 7, zf + 26], look: [WFX, 2, zf - 4], fov: 52, shake: 0.1, actors: [] }; });
// "Nothing could stop it." water soldiers throw waves, steam hisses; terror faces
sh(W(141) - 0.1, (u, D, gt) => { const ll = lavaLen(gt), zf = -150 + ll; return { preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: ll, wv: [[4, 0, zf + 4, 6, 0]], steam: [[2, 1, zf, 10, 14]], army: 120 }), nofit: true, cam: [WFX + 15.2, wfH(15, -34) + 2.0, -34], look: [WFX + 12.5, 0.5, -60], fov: 55, actors: WS(gt, 6, u > 0.8 ? 'terror' : 'angry') }; });
// ===== 15. "For 300 years, every fireball, every wave had sunk into the ground." cross-section =====
sh(W(145) - 0.1, (u, D, gt) => { const k = Math.min(1, u / D); return { preset: 'wfX', wf: { sinkT: gt * 2.2 }, nofit: true, cam: [WFN + 300 - 4 + k * 4, 18 + k * 6, 44 - k * 6], look: [WFN + 300, 16 + k * 4, 0], fov: 52, actors: [] }; });
// "The war made the volcano." tilt up the vein to the volcano on top
sh(W(157) - 0.1, (u, D, gt) => { const k = Math.min(1, u / D); return { preset: 'wfX', wf: { sinkT: gt * 2.2 }, nofit: true, cam: [WFN + 300, 22 + k * 10, 26 - k * 4], look: [WFN + 300, 20 + k * 16, 0], fov: 50, actors: [] }; });
// ===== 16. "I ran straight into the path of the lava." sprint, mom screams =====
sh(W(162) - 0.1, (u, D, gt) => { const z = -36 - u * 7; return { preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: lavaLen(gt), army: 120 }), nofit: true, cam: [WFX + 1.2, wfH(0.5, z) + 1.0, z + 3.6 - u * 0.4], look: [WFX + 0.5, wfH(0.5, z) + 1.3, z - 8], fov: 55, mb: [0, 0.004],
  actors: [A('sens', 0.5, z, { speed: 9, step: gt * 2.8, expr: 'angry', lean: 0.15 }, gt, Math.PI)] }; });
sh(W(166), (u, D, gt) => ({ preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: lavaLen(gt), army: 120 }), nofit: true, minD: 0.4, cam: [WFX - 15.2, wfH(-16, -30) + 1.7, -27.6], look: [WFX - 16, wfH(-16, -30) + 1.6, -30], fov: 44, shake: 0.03,
  actors: [A('mom', -16, -30, { expr: 'scream', L: 'reach', R: 'cheek' }, gt, 0.3)] }));
// ===== 17. "I slammed my hands into the ground and pulled." =====
const SZ = -51;
sh(W(171) - 0.1, (u, D, gt) => { const ts = W(172) + 0.1 - (W(171) - 0.1), hit = u > ts; const pull = u > W(179) - (W(171) - 0.1);
  return { preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: lavaLen(gt), army: 120, splat: hit ? [WFX + 0.5, wfH(0.5, SZ - 0.6) + 0.05, SZ - 0.6, 0.9, Math.min(1, (u - ts) * 2.5)] : null }), nofit: true, minD: 0.4, cam: [WFX + 2.4, wfH(1, SZ) + 0.7, SZ + 2.0], look: [WFX + 0.4, wfH(0.4, SZ) + 0.6, SZ - 0.4], fov: 52, shake: hit && u - ts < 0.25 ? 0.06 : 0,
    actors: [A('sens', 0.5, SZ, { legs: 'kneel', expr: pull ? 'angry' : 'stern', mouth: pull ? 'scream' : undefined, lean: pull ? -0.15 : 0.55, L: pull ? [-2.2, 0.2, -0.6] : hit ? [-0.7, 0.1, -0.25] : [-2.4, 0.2, -0.4], R: pull ? [-2.2, 0.2, -0.6] : hit ? [-0.7, 0.1, -0.25] : [-2.4, 0.2, -0.4] }, gt, Math.PI)] }; });
// "The earth rose in front of me." wall rising, low angle behind Sens
const wallK = (gt) => { const a = W(180), b = W(190); return gt < a ? 0 : Math.min(1, (gt - a) / (b - a)); };
sh(W(180) - 0.1, (u, D, gt) => ({ preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: lavaLen(gt), army: 120, wall: wallK(gt) }), nofit: true, cam: [WFX + 3.0, wfH(2, SZ + 5) + 0.8, SZ + 5.5], look: [WFX + 0.3, wfH(0, SZ) + 3 + u * 4, SZ - 10], fov: 58, shake: 0.12,
  actors: [A('sens', 0.5, SZ, { legs: 'kneel', expr: 'angry', mouth: 'scream', lean: -0.2, L: 'up', R: 'up' }, gt, Math.PI)] }));
// "Mud." Sens tiny against the rising mud
sh(W(187) - 0.1, (u, D, gt) => ({ preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: lavaLen(gt), army: 120, wall: wallK(gt) }), nofit: true, cam: [WFX + 2.6, wfH(2.6, SZ + 5) + 0.6, SZ + 5], look: [WFX, 12, WFWZ], fov: 62, shake: 0.08,
  actors: [A('sens', 0.5, SZ, { expr: 'shock', L: 'up', R: 'up', lean: -0.1 }, gt, Math.PI - 0.4)] }));
// "A wall taller than the castles." aerial: the wall across the land, castles behind
sh(W(188) - 0.1, (u, D, gt) => ({ preset: 'wfRed', wf: BAT(gt, { erupt: 1, lava: lavaLen(gt), army: 120, wall: wallK(gt) }), nofit: true, cam: [WFX + 30 - u * 10, 85 - u * 6, -190 + u * 10], look: [WFX, 15, 0], fov: 55, shadowExt: 200, actors: [] }));
// ===== 18. "The lava hit it." TSSSS steam + "...did what fire couldn't and water couldn't." "It cooled the lava into stone." =====
sh(W(194) - 0.1, (u, D, gt) => ({ preset: 'wfRed', wf: BAT(gt, { erupt: 0.8, lava: 82, wall: 1, steam: [[-20, 2, -68, 16, 12], [12, 2, -68, 16, 12], [40, 2, -68, 14, 10]] }), nofit: true, cam: [WFX + 30, 18, -110], look: [WFX, 10, -64], fov: 52, shake: u < 0.5 ? 0.6 : 0.1, flash: u < 0.12 ? 0.3 : 0, actors: [] }));
sh(W(198) - 0.1, (u, D, gt) => { const n = (D > 2.6) ? 1 : 0; return { preset: 'wfRed', wf: BAT(gt, { erupt: 0.5, lava: 82, wall: 1, army: 120, steam: [[0, 30, -60, 14, 10]] }), nofit: true, cam: [WFX + 13.5 + u * 0.4, wfH(13, -27) + 2.4, -27], look: [WFX + 4, 7, -60], fov: 60,
  actors: [...WS(gt, 3, 'shock', 11, -36), ...FS(gt, 3, 'shock', -11, -38)].map((a) => ({ ...a, b3: { ...a.b3, o: { ...a.b3.o, R: 'down', L: 'down', props: [], lean: 0 } } })) }; });
sh(W(208) - 0.1, (u, D, gt) => { const ck = Math.min(1, u / Math.max(0.8, D - 0.3)); return { preset: ck > 0.5 ? 'wfDay' : 'wfRed', wf: BAT(gt, { erupt: Math.max(0, 0.5 - ck), lava: 82, cool: ck, wall: 1, stone: ck > 0.5, steam: ck < 0.8 ? [[0, 2, -70, 12, 12]] : [], sky: ck > 0.5 ? 0 : 1 }), nofit: true, cam: [WFX + 26 - u * 3, 16, -112 + u * 4], look: [WFX, 4, -74], fov: 50, actors: [] }; });
// ===== 19. "Now it's a bridge." aerial over the stone wall-bridge across the river =====
const BY = 37.95;
const CROSS = (gt, n = 10, mud = false) => Array.from({ length: n }, (_, i) => { const dir = i % 2 ? 1 : -1, x = ((i * 5.3 + dir * gt * 2.2) % 26 + 26) % 26 - 13, z = WFWZ - 3.2 + (i % 4) * 2.0; const fk = (dir > 0) === (i % 3 === 0) ? 'f' : 'w'; const w = mud ? (fk === 'f' ? 'fkidm' : 'wkidm') : (fk === 'f' ? (i % 4 < 2 ? 'fkid' : 'fkid2') : (i % 4 < 2 ? 'wkid' : 'wkid2'));
  return B3(w, WFX + x, BY, z, { speed: 3, step: gt * 1.7 + i * 0.3, expr: 'joy' }, gt + i, { yaw: dir > 0 ? Math.PI / 2 : -Math.PI / 2 }); });
const BR = (gt, o = {}) => BASE(gt, { wall: 1, stone: true, bridge: true, lava: 82, cool: 1, mixT: true, ...o });
sh(W(214) - 0.1, (u, D, gt) => ({ preset: 'wfDay', wf: BR(gt), nofit: true, cam: [WFX - 30 + u * 6, 70 - u * 5, 30 - u * 4], look: [WFX + 6, 30, WFWZ], fov: 52, shadowExt: 140, actors: CROSS(gt, 12) }));
// "Fire kids and water kids cross it every day." on the road, tracking
sh(W(218) - 0.1, (u, D, gt) => ({ preset: 'wfDay', wf: BR(gt), nofit: true, cam: [WFX - 4 + u * 1.5, BY + 1.6, WFWZ + 6.5], look: [WFX + 1 + u * 1.5, BY + 1.1, WFWZ - 1], fov: 55, actors: CROSS(gt, 14) }));
// "And now everybody wants to be Mud Boy." kids covered in mud around Sens
sh(W(227) - 0.1, (u, D, gt) => { const a = 0.5 - u * 0.25; const c = [WFX, BY, WFWZ]; return { preset: 'wfDay', wf: BR(gt), nofit: true, cam: [c[0] + Math.sin(a) * 5.2, BY + 1.8, c[2] + Math.cos(a) * 5.2], look: [c[0], BY + 1.2, c[2]], fov: 50,
  actors: [B3('sensm', c[0], BY, c[2], { expr: 'joy', L: 'hip', R: 'up', props: ['mud'] }, gt, { yaw: a }), ...['fkidm', 'wkidm', 'fkidm', 'wkidm'].map((w, i) => B3(w, c[0] + [-1.5, 1.5, -2.6, 2.7][i], BY, c[2] + [-0.6, -0.5, -2.2, -2.0][i], { expr: 'joy', L: i % 2 ? 'up' : 'wave', R: i % 2 ? 'wave' : 'up', bob: Math.abs(Math.sin(gt * 8 + i)) * 0.12 }, gt + i, { yaw: a + (i % 2 ? -0.3 : 0.3) }))] }; });
sh(W(233) - 0.1, (u, D, gt) => { const k = Math.min(1, u / D); return { preset: 'wfDay', wf: BR(gt), nofit: true, minD: 0.4, cam: [WFX + 0.5 - k * 0.3, BY + 1.75, WFWZ + 2.2 - k * 0.6], look: [WFX, BY + 1.62, WFWZ], fov: 44,
  actors: [B3('sensm', WFX, BY, WFWZ, { expr: 'joy', mouth: 'grin', L: 'hip', R: 'hip' }, gt, { yaw: 0.2 }), B3('fkidm', WFX - 1.3, BY, WFWZ - 1.2, { expr: 'laugh', L: 'up' }, gt + 1, { yaw: 0.6 })] }; });
