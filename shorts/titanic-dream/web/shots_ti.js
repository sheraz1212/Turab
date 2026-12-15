// TITANIC DREAM — every shot copies the reference's camera angle + move; cut times = reference cuts mapped onto our voice.
const TIX = 150000, TIN = 153000, K = TIN + 400, DY = 14;
const TBEAM = 9; const tiW = (x) => { if (x > 30) return TBEAM * Math.sqrt(Math.max(0, 1 - Math.pow((x - 30) / 50, 1.8))); if (x < -58) return TBEAM * Math.sqrt(Math.max(0, 1 - Math.pow((-58 - x) / 22, 2))); return TBEAM; };
const tiTop = (x) => 14 + 0.00028 * x * x + (x > 58 ? (x - 58) * 0.06 : 0); const NESTY = tiTop(60) + 15.5;
const sh = (t0, fn) => shot(t0, (u, D) => fn(u, D, t0 + u));
const mo = (gt) => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? undefined : ['dash', 'o', 'O'][v]; };
const fc = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);
const OTS = (A, B, back = 1.0, side = 0.45, h = 1.75, lh = 1.45) => { const dx = A[0] - B[0], dz = A[2] - B[2], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, px = -uz, pz = ux; return { cam: [A[0] + ux * back + px * side, A[1] + h, A[2] + uz * back + pz * side], look: [B[0], B[1] + lh, B[2]] }; };
const sn = (k) => Math.sin(k * 12.9898) * 0.5 + 0.5;
// deck passengers
const PAX = ['rich1', 'lady1', 'rich2', 'lady2', 'poor1', 'lady3', 'kid1', 'poorw', 'poor2', 'kid2', 'rich1', 'lady2', 'sail2', 'lady1'];
const stroll = (gt, x0 = 0, n = 12) => PAX.slice(0, n).map((w, i) => { const v = (i % 2 ? 1 : -1) * (0.9 + sn(i) * 0.5), x = K + x0 - 30 + ((i * 7.3 + v * gt) % 60 + 60) % 60, z = -4.5 + (i * 3.7) % 9.5; return B3(w, x, DY, z, { speed: 1.6, step: gt * 1.5 + i * 0.3, expr: i % 3 ? 'smile' : 'joy', L: i % 4 === 1 ? 'hip' : 'down' }, gt + i, { yaw: v > 0 ? Math.PI / 2 : -Math.PI / 2 }); });
const panic = (gt, cx = 0, n = 14) => PAX.slice(0, n).map((w, i) => { const a = sn(i + 3) * Math.PI * 2, v = 5 + sn(i + 7) * 3, x0 = K + cx - 6 + sn(i + 1) * 12, z0 = -4.5 + sn(i + 2) * 9; let x = x0 + Math.cos(a) * v * 0.5 * gt, z = z0 + Math.sin(a) * v * gt * 0.2; z = Math.max(-5.3, Math.min(6.0, z)); return B3(w, x, DY, z, { speed: 8, step: gt * 2.7 + i * 0.37, expr: i % 2 ? 'terror' : 'scream', L: i % 3 === 0 ? 'flail' : 'down', R: i % 5 === 0 ? 'flail' : 'down' }, gt + i, { yaw: Math.atan2(Math.cos(a), Math.sin(a) * 0.4) }); });
const TABS = [[-6, 1.4], [-1.5, -1.6], [3.5, 1.6], [-11, -1.4]];
const diners = (gt, ex = 'smile', tabs = [0, 1, 2, 3]) => { const out = []; const W = ['rich1', 'lady1', 'rich2', 'lady2', 'lady3', 'rich1', 'lady1', 'rich2']; let n = 0;
  for (const ti of tabs) { const [tx, tz] = TABS[ti]; for (const k of [0, 2]) { const a = k / 4 * Math.PI * 2 + 0.4, x = tx + Math.cos(a) * 1.15, z = tz + Math.sin(a) * 1.15; out.push(B3(W[n++ % 8], K + x, DY + 0.49, z, { legs: 'sit', expr: ex, L: ex === 'smile' ? 'down' : 'cheek', R: 'down' }, gt + n, { yaw: Math.atan2(-Math.cos(a), -Math.sin(a)) })); } } return out; };
// cast positions on the deck
const CP = [K + 20, DY, 2], MP = [K + 18.4, DY, 1.0];
const captA = (o, gt, dy = 0) => B3('capt', CP[0], CP[1], CP[2], o, gt, { yaw: fc(CP, MP) + dy });
const maxA = (o, gt, dy = 0) => B3('max', MP[0], MP[1], MP[2], o, gt, { yaw: fc(MP, CP) + dy });
const offA = (gt, ex = 'smug') => [B3('offc', K + 21.5, DY, 0.2, { expr: ex, L: 'belly', R: ex === 'laugh' ? 'point' : 'down' }, gt, { yaw: fc([K + 21.5, 0, 0.2], MP) }), B3('sail', K + 21.2, DY, 3.6, { expr: ex, L: 'hip' }, gt + 1, { yaw: fc([K + 21.2, 0, 3.6], MP) })];

// ---------- 1. hook: wakes up on the deck (top-down close, crane up) ----------
sh(0.0, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiDeck', ti: { seaY: 0 }, nofit: true, minD: 0.6, cam: [K - 24 + k * 0.6, DY + 1.25 + k * 2.6, 1.2 + k * 1.4], look: [K - 24, DY + 0.2, 0.75], fov: 50, mb: u < 0.2 ? [0, 0.01] : null,
  actors: [B3('max', K - 24, DY, 2.5, { lie: true, expr: 'shock', mouth: 'O', L: u < 0.6 ? 'flail' : 'out', R: u < 0.6 ? 'flail' : 'out', headTurn: Math.sin(u * 7) * 0.3 }, gt, { yaw: 0 }), ...stroll(gt, 0, 10).filter((a) => Math.abs(a.x - K + 24) > 2.2)] }; });
// hull sliding past at sea level, ship moving
sh(2.2, (u, D, gt) => ({ preset: 'tiNight', ti: { shipX: -30 + gt * 9, chop: 1 }, nofit: true, cam: [TIX + 30 + u * 3, 2.6, 24], look: [TIX + 10 + u * 5, 9, 0], fov: 52, actors: u > 0.5 ? [popA('APRIL 14, 1912', u - 0.5, -0.3)] : [] }));
// ---------- 2. the North Atlantic at night: hero at the rail ----------
sh(5.12, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiDeck', ti: {}, nofit: true, cam: [K + 2.5 - k * 0.6, DY + 1.7, 7.3], look: [K - 0.3, DY + 1.4, 6.3], fov: 50,
  actors: [B3('max', K, DY, 6.05, { expr: 'shock', mouth: 'o', L: 'grab', R: 'grab', lean: 0.15, headTurn: 0.5 }, gt, { yaw: 0.35 })] }; });
// lit windows + funnels, low angle tilt up
sh(5.9, (u, D, gt) => ({ preset: 'tiNight', ti: { shipX: gt * 2 }, nofit: true, cam: [TIX + 16, 12 + u * 4, 34], look: [TIX + 8, 28 + u * 6, 0], fov: 55, actors: [] }));
// deck from above: passengers strolling, he runs between them
sh(6.6, (u, D, gt) => ({ preset: 'tiDeck', ti: {}, nofit: true, cam: [K - 4 + u * 3, DY + 11 - u * 1.5, 9], look: [K + 2 + u * 3, DY, 0], fov: 52,
  actors: [...stroll(gt), B3('max', K - 2 + u * 7, DY, 0.2, { speed: 8, step: gt * 2.7, expr: 'shock', mouth: 'O' }, gt, { yaw: Math.PI / 2 })] }));
// ---------- 3. "Then he saw the name on the side." hands on head close-up ----------
sh(7.17, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiDeck', ti: {}, nofit: true, cam: [K + 0.3, DY + 1.75 - k * 0.1, 8.4 - k * 0.6], look: [K, DY + 1.5, 6.0], fov: 46, shake: u < 0.15 ? 0.02 : 0,
  actors: [B3('max', K, DY, 6.0, { expr: 'terror', mouth: 'O', L: 'head', R: 'head', lean: 0.18 }, gt, { yaw: 0 }), ...stroll(gt, 6, 5).map((a) => ({ ...a, z: -3 - (a.z + 5) * 0.2 }))] }; });
// the name on the hull, pan across
sh(8.3, (u, D, gt) => { const w = tiW(66), y = tiTop(66) - 2.4; return { preset: 'tiNight', ti: { chop: 0.8 }, nofit: true, cam: [TIX + 63 + u * 4, y + 0.8, w + 21], look: [TIX + 64.5 + u * 2.5, y, w], fov: 46, actors: [] }; });
// ---------- 4. "Of every ship in history... the worst one." corridor ----------
sh(9.44, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiCor', nofit: true, cam: [TIN + 100 - 4.2 + k * 2.6, 1.55, 1.55], look: [TIN + 100 + 0.4 * k, 1.35, 0], fov: 52,
  actors: [B3('max', TIN + 100, 0, 0, { expr: 'nervous', mouth: 'wobble', L: 'cheek', R: 'down', headTilt: -6 }, gt)] }; });
sh(10.9, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiCor', nofit: true, cam: [TIN + 100 - 0.4, 1.62, 1.6 - k * 0.45], look: [TIN + 100, 1.52, 0], fov: 44,
  actors: [B3('max', TIN + 100, 0, 0, { expr: 'terror', mouth: 'wobble', L: 'head', R: 'cheek' }, gt)] }; });
// ---------- 5. "So he ran straight to the captain." sprint at camera ----------
sh(12.22, (u, D, gt) => { const x = TIN + 100 + 12 - u * 7.5; return { preset: 'tiCor', nofit: true, cam: [x - 3.4 - u * 0.5, 1.15, 0.5], look: [x, 1.25, 0], fov: 55, mb: [0.006, 0],
  actors: [B3('max', x, 0, 0, { speed: 9, step: gt * 2.8, expr: 'angry', mouth: 'grin', lean: 0.15 }, gt, { yaw: -Math.PI / 2 })] }; });
// ---------- 6. dialogue with the captain on deck ----------
sh(13.73, (u, D, gt) => { const o = OTS(CP, MP, 1.4, 0.75, 1.75, 1.45); return { preset: 'tiDeck', ti: {}, nofit: true, cam: [o.cam[0] - u * 0.2, o.cam[1], o.cam[2]], look: o.look, fov: 44,
  actors: [maxA({ expr: 'scream', mouth: mo(gt), L: 'fist', R: 'point', talk: true }, gt), captA({ expr: 'stern' }, gt), ...offA(gt, 'stern')] }; });
sh(15.21, (u, D, gt) => { const o = OTS(MP, CP, 0.6, -0.4, 1.68, 1.55); return { preset: 'tiDeck', ti: {}, nofit: true, cam: o.cam, look: o.look, fov: 36,
  actors: [maxA({ expr: 'angry' }, gt), captA({ expr: 'stern', mouth: mo(gt), headTilt: 8, L: 'hip' }, gt), ...offA(gt, 'stern')] }; });
sh(15.82, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiDeck', ti: {}, nofit: true, cam: [MP[0] + 1.25 + k * 0.15, DY + 1.6, MP[2] + 1.05 - k * 0.1], look: [MP[0], DY + 1.48, MP[2]], fov: 42, shake: 0.012,
  actors: [maxA({ expr: 'scream', mouth: mo(gt), L: 'flail', R: 'point', talk: true }, gt)] }; });
sh(16.8, (u, D, gt) => ({ preset: 'tiDeck', ti: {}, nofit: true, cam: [K + 17.0 + u * 0.3, DY + 1.6, 5.6], look: [K + 19.2, DY + 1.3, 1.5], fov: 55,
  actors: [maxA({ expr: 'worried' }, gt, -0.5), captA({ expr: u < 0.7 ? 'smug' : 'laugh', mouth: mo(gt), L: 'hip', R: 'belly' }, gt, 0.7), ...offA(gt, 'laugh')] }));
// iceberg in the dark (reference cut), then he begs
sh(18.33, (u, D, gt) => ({ preset: 'tiNight', ti: { berg: [TIX + 900, 0, 0], ship: false, chop: 1.2 }, nofit: true, cam: [TIX + 640 + u * 10, 6, 40], look: [TIX + 900, 20, 0], fov: 40, actors: [] }));
sh(19.0, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiDeck', ti: {}, nofit: true, cam: [MP[0] + 1.25 + k * 0.15, DY + 1.6, MP[2] + 1.05 - k * 0.1], look: [MP[0], DY + 1.48, MP[2]], fov: 42,
  actors: [maxA({ expr: 'worried', mouth: mo(gt), L: 'out', R: 'out', talk: true, headTilt: 8 }, gt)] }; });
// ---------- 7. thrown out: two sailors grab him ----------
sh(19.86, (u, D, gt) => { const lift = u > 0.6 ? 0.35 : 0, dx = u > 0.9 ? (u - 0.9) * 2.2 : 0; return { preset: 'tiDeck', ti: {}, nofit: true, cam: [K + 17.5 + dx, DY + 1.6, 5.6], look: [K + 18.8 + dx, DY + 1.1, 1.2], fov: 52,
  actors: [captA({ expr: 'angry', L: 'hip', R: u < 0.6 ? 'point' : 'hip' }, gt), B3('max', MP[0] + dx, DY + lift, MP[2], { expr: 'scream', mouth: 'O', L: 'up', R: 'up', speed: lift ? 9 : 0, step: gt * 3 }, gt, { yaw: 0.3 }),
    B3('sail', MP[0] - 0.62 + dx, DY, MP[2] - 0.2, { expr: 'angry', R: 'reach', L: 'reach', speed: dx ? 5 : 0, step: gt * 2 }, gt, { yaw: 0.9 }), B3('sail2', MP[0] + 0.62 + dx, DY, MP[2] - 0.2, { expr: 'angry', L: 'reach', R: 'reach', speed: dx ? 5 : 0, step: gt * 2 + 0.5 }, gt, { yaw: -0.4 }), ...offA(gt, 'smug')] }; });
// ---------- 8. sprint across the deck (towards camera, low) ----------
sh(21.65, (u, D, gt) => { const x = K + 13 - u * 8; return { preset: 'tiDeck', ti: {}, nofit: true, cam: [x - 3.3 - u * 0.8, DY + 0.75, 0.9], look: [x, DY + 1.2, 0], fov: 56, mb: [0.006, 0],
  actors: [B3('max', x, DY, 0, { speed: 9, step: gt * 2.9, expr: 'angry', mouth: 'grin', lean: 0.2 }, gt, { yaw: -Math.PI / 2 }), ...diners(gt, 'shock', [2, 1]), B3('sail', x + 4 + u * 1.5, DY, -0.6, { speed: 8, step: gt * 2.6, expr: 'angry', R: 'reach' }, gt, { yaw: -Math.PI / 2 })] }; });
// jumps over a dinner table (side view)
sh(22.86, (u, D, gt) => { const x = K - 2.3 - u * 5.2, j = u > 0.55 && u < 1.25 ? Math.sin(Math.PI * (u - 0.55) / 0.7) : 0; return { preset: 'tiDeck', ti: {}, nofit: true, cam: [K - 5.2 - u * 0.9, DY + 1.35, 5.4], look: [K - 5.6 - u * 0.6, DY + 1.0, 1.4], fov: 54,
  actors: [B3('max', x, DY + j * 1.05, 1.4, { speed: j ? 0 : 9, step: gt * 2.9, legs: j ? 'tuck' : null, expr: j ? 'joy' : 'angry', mouth: 'grin', L: j ? 'up' : 'down', R: j ? 'out' : 'down', lean: j ? 0.3 : 0.2 }, gt, { yaw: -Math.PI / 2 }), ...diners(gt, u > 0.5 ? 'shock' : 'smile', [0, 3])] }; });
// crashes into a waiter
sh(24.41, (u, D, gt) => { const hit = 0.3, x = K - 9 - Math.min(u, hit) * 6 - Math.max(0, u - hit) * 1.2, wx = K - 11.8 + Math.min(u, hit) * 1.5 - Math.max(0, u - hit) * 1.4, fall = cl((u - hit) / 0.35);
  return { preset: 'tiDeck', ti: {}, nofit: true, cam: [K - 10.6, DY + 1.3, 5.8 - u * 0.4], look: [K - 11, DY + 0.9, 0.6], fov: 56, shake: u > hit && u < hit + 0.3 ? 0.05 : 0,
  actors: [B3('max', x, DY, 0.6, { speed: u < hit ? 9 : 0, step: gt * 2.9, expr: u < hit ? 'angry' : 'shock', mouth: 'O', roll: u > hit ? -fall * 0.5 : 0, L: u > hit ? 'up' : 'down', R: u > hit ? 'flail' : 'down' }, gt, { yaw: -Math.PI / 2 }),
    B3('wait', wx, DY + (u > hit ? Math.sin(fall * Math.PI) * 0.3 : 0), 0.6, { expr: u < hit ? 'smile' : 'scream', mouth: u < hit ? undefined : 'O', pitch: -fall * 1.25, L: u < hit ? 'tray' : 'up', R: u < hit ? 'down' : 'up', props: u < hit + 0.15 ? ['tray'] : [], speed: u < hit ? 1.5 : 0, step: gt * 1.5 }, gt, { yaw: Math.PI / 2 }), ...diners(gt, u > hit ? 'shock' : 'smile', [3])] }; });
// lands on the bridge (wheelhouse)
sh(25.9, (u, D, gt) => { const sl = eo(u / 0.6), x = TIN - 3 + sl * 2.6; return { preset: 'tiWh', ti: { wberg: 0 }, nofit: true, cam: [TIN + 2.8 - u * 0.4, 1.4, -2.9], look: [TIN - 0.4, 0.6, -0.4], fov: 56, shake: u < 0.15 ? 0.04 : 0,
  actors: [B3('max', x, 0, -0.9, u < 0.9 ? { lie: true, expr: 'shock', mouth: 'O', L: 'up', R: 'up' } : { legs: 'kneel', expr: 'shock', mouth: 'O', L: 'down', R: 'out' }, gt, { yaw: u < 0.9 ? Math.PI / 2 : 0.8 }),
    B3('sail', TIN, 0, 1.0, { expr: 'shock', L: 'wheel', R: 'wheel', headTurn: -0.9 }, gt, { yaw: 0 }), B3('offc', TIN + 1.8, 0, 0.6, { expr: 'shock', mouth: 'O', L: 'down', R: 'cheek' }, gt, { yaw: -2.2 })] }; });
// ---------- 9. lookout: "Iceberg! Right ahead!" ----------
sh(27.68, (u, D, gt) => { const ny = NESTY - 0.55, bi = u < 0.5; return { preset: 'tiNight', ti: { chop: 1 }, nofit: true, cam: [TIX + 62.9 - u * 0.3, ny + 1.9 - u * 0.2, 1.0], look: [TIX + 60.55, ny + 1.55, 0], fov: 46, shake: bi ? 0 : 0.02,
  actors: [B3('look', TIX + 60.55, ny, 0, { expr: bi ? 'stern' : 'scream', mouth: bi ? undefined : mo(gt), L: bi ? 'binoc' : 'point', R: bi ? 'binoc' : 'up', props: bi ? ['binoc'] : [] }, gt, { yaw: Math.PI / 2 })] }; });
// passengers at the rail turn and look
sh(29.07, (u, D, gt) => ({ preset: 'tiDeck', ti: {}, nofit: true, cam: [K + 4.5 - u, DY + 1.7, 8.2], look: [K + 1.8, DY + 1.45, 5.6], fov: 50,
  actors: ['lady1', 'rich2', 'kid1', 'poor1', 'lady3'].map((w, i) => B3(w, K - 0.6 + i * 1.0, DY, 5.8 - (i % 2) * 0.5, { expr: i % 2 ? 'terror' : 'shock', mouth: 'O', L: i === 2 ? 'point' : 'cheek', R: i === 1 ? 'point' : 'down', headTurn: 0.5 }, gt + i, { yaw: 0.6 })) }));
// bow view, the massive iceberg ahead
sh(29.8, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiNight', ti: { berg: [TIX + 330 - k * 50, 0, 18], chop: 1.2 }, nofit: true, cam: [TIX + 74 + k * 6, tiTop(78) + 2.4, -1.5], look: [TIX + 300, 26, 10], fov: 50, actors: [] }; });
// ---------- 10. "Hard to starboard!" ----------
sh(31.12, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiWh', ti: { wberg: 1.2 }, nofit: true, cam: [TIN + 0.95, 1.65, 2.7 - k * 0.3], look: [TIN + 0.6, 1.55, 0.4], fov: 44, shake: 0.015,
  actors: [B3('offc', TIN + 0.6, 0, 0.4, { expr: 'scream', mouth: mo(gt), L: 'fist', R: 'point' }, gt, { yaw: 0.2 }), B3('capt', TIN - 1.8, 0, -0.6, { expr: 'terror', L: 'cheek' }, gt, { yaw: 0.5 })] }; });
// the crew spins the wheel
sh(32.43, (u, D, gt) => ({ preset: 'tiWh', ti: { wberg: 1.5, wheel: u * 9 }, nofit: true, cam: [TIN - 1.4, 2.35, 0.3], look: [TIN + 0.1, 1.3, 1.6], fov: 50, mb: [0.003, 0],
  actors: [B3('sail', TIN, 0, 0.95, { expr: 'terror', L: 'wheel', R: 'wheel', twist: Math.sin(gt * 9) * 0.25, headTurn: -0.5 }, gt, { yaw: 0 }), B3('max', TIN + 1.5, 0, 0.3, { expr: 'terror', L: 'head', R: 'head' }, gt, { yaw: -0.4 })] }));
// top-down: too big to turn
sh(33.6, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiNight', ti: { shipX: k * 18, yaw: k * 0.12, berg: [TIX + 112, 0, 18], bergS: 0.45, chop: 1 }, nofit: true, cam: [TIX + 50 - 1, 160 - k * 20, 4], look: [TIX + 50, 0, 4], fov: 52, actors: [] }; });
// ---------- 11. panic ----------
sh(35.74, (u, D, gt) => ({ preset: 'tiDeck', ti: {}, nofit: true, cam: [K + 4 + u * 1.5, DY + 1.9, 5.6], look: [K, DY + 1.1, 0], fov: 58, shake: 0.03, actors: panic(u + 0.3) }));
// someone jumps into the freezing water
sh(36.73, (u, D, gt) => { const fy = 17.5 - 22 * u * u; return { preset: 'tiNight', ti: { chop: 0.6 }, nofit: true, cam: [TIX + 3, 1.4, 14.2], look: [TIX + 1.5, Math.max(3, fy - 1), 10.2], fov: 62,
  actors: [B3('poor1', TIX + 1, Math.max(-1.1, fy - 1), 10.2, { expr: 'scream', mouth: 'O', L: 'flail', R: 'flail', speed: 4, step: gt * 3 }, gt, { yaw: 0 }), B3('poorw', TIX + 5, -1.15, 13.5, { expr: 'terror', L: 'flail', R: 'up' }, gt, { yaw: -0.3 })] }; });
// woman screaming in the water
sh(37.6, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiNight', ti: { chop: 0.5 }, nofit: true, minD: 0.8, cam: [TIX + 4.7, 0.65 + k * 0.15, 16.9 - k * 0.3], look: [TIX + 4.2, 0.55, 14.5], fov: 46,
  actors: [B3('lady2', TIX + 4.2, -1.12, 14.5, { expr: 'scream', mouth: 'scream', L: 'flail', R: 'up' }, gt), B3('poor2', TIX + 1.2, -1.15, 12.6, { expr: 'terror', L: 'flail', R: 'flail' }, gt), B3('rich1', TIX + 7.5, -1.1, 12.2, { expr: 'scream', mouth: 'O', L: 'up' }, gt)] }; });
// ---------- 12. lifeboats ----------
sh(38.6, (u, D, gt) => { const ly = 3.0 - u * 3.2, by = DY + ly - 0.2; return { preset: 'tiDeck', ti: { lb: ly }, nofit: true, cam: [K + 15.5, DY - 1.2 + u * 0.3, 15], look: [K + 9.5, by + 0.3, 7.6], fov: 50,
  actors: [...[[-2.2, 'lady1'], [-0.8, 'kid1'], [0.6, 'lady3'], [2.0, 'kid2']].map(([dx, w], i) => B3(w, K + 10 + dx, by, 7.6 + (i % 2 ? 0.35 : -0.35), { legs: 'sit', expr: i % 2 ? 'sad' : 'terror', L: 'cheek' }, gt + i, { yaw: Math.PI * 0.85 })),
    ...['rich2', 'poor1', 'sail2', 'lady2'].map((w, i) => B3(w, K + 6.5 + i * 2.2, DY, 6.0, { expr: i === 2 ? 'stern' : 'terror', L: i === 2 ? 'point' : 'reach', R: 'down' }, gt + i, { yaw: 0.3 }))] }; });
// crowded boat: not enough for everyone
sh(40.62, (u, D, gt) => { const ly = -2.0, by = DY + ly - 0.2; return { preset: 'tiDeck', ti: { lb: ly }, nofit: true, cam: [K + 10.6, DY - 0.5, 11.6 + u * 0.3], look: [K + 10, DY - 1.0, 7.4], fov: 54,
  actors: [...[[-2.2, 'lady1'], [-1.2, 'kid1'], [-0.2, 'lady3'], [0.8, 'kid2'], [1.8, 'poorw']].map(([dx, w], i) => B3(w, K + 10 + dx, by, 7.6 + (i % 2 ? 0.35 : -0.35), { legs: 'sit', expr: i % 2 ? 'sad' : 'terror', L: i % 2 ? 'cheek' : 'down' }, gt + i, { yaw: 0 })),
    ...['rich2', 'poor1', 'lady2', 'poor2', 'rich1'].map((w, i) => B3(w, K + 7 + i * 1.5, DY, 6.1, { expr: 'terror', L: 'reach', R: i % 2 ? 'up' : 'reach', mouth: 'O', lean: 0.25 }, gt + i, { yaw: 0.1 }))] }; });
// ---------- 13. he just stood there ----------
sh(42.18, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiDeck', ti: {}, nofit: true, cam: [K + 2.2 - k * 0.5, DY + 1.6, 3.4 - k * 0.6], look: [K, DY + 1.45, 0.6], fov: 46,
  actors: [B3('max', K, DY, 0.6, { expr: 'sad', L: 'down', R: 'down' }, gt), ...panic(u + 1.2, 0, 10).filter((a) => Math.hypot(a.x - K, a.z - 0.6) > 1.2)] }; });
// aerial: the ship meets the iceberg
sh(43.0, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiNight', ti: { shipX: -10 + k * 14, yaw: 0.1, berg: [TIX + 110, 0, 46], bergS: 0.8, chop: 1 }, nofit: true, cam: [TIX + 140 - k * 20, 55 - k * 10, -110], look: [TIX + 75, 5, 20], fov: 50, actors: [] }; });
// the hit: scrape at the waterline
sh(43.81, (u, D, gt) => ({ preset: 'tiNight', ti: { shipX: u * 4, berg: [TIX + 62, 0, 40 + Math.sin(u * 30) * 0.15], bergS: 0.7, bergRy: 0.3, chop: 1.1 }, nofit: true, cam: [TIX + 6 + u * 2, 4, 15.5], look: [TIX + 60, 9, 13], fov: 58, shake: u < 0.8 ? 0.09 * (1 - u / 0.8) : 0, flash: cl(1 - u / 0.2) * 0.6, actors: [] }));
// ---------- 14. captain: "Thank you... for trying to warn us." ----------
sh(45.35, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiDeck', ti: {}, nofit: true, roll: 3, cam: [K + 17.3 + k * 0.3, DY + 1.6, 4.9 - k * 0.3], look: [K + 19.2, DY + 1.4, 1.5], fov: 52,
  actors: [maxA({ expr: 'sad' }, gt, -0.5), captA({ expr: 'sad', mouth: mo(gt), R: 'reach', L: 'down', headTilt: -8 }, gt, 0.6)] }; });
// ---------- 15. history can never be changed: the ship sinking ----------
sh(47.3, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiNight', ti: { sink: 0.45 + k * 0.25, chop: 0.7, flare: [TIX + 20, 95 - u * 6, -30, 14] }, nofit: true, cam: [TIX - 30 + k * 10, 6, 150], look: [TIX + 10, 18, 0], fov: 50,
  actors: [B3('rich1', TIX - 10, -1.1, 60, { expr: 'sad', L: 'up' }, gt), B3('lady1', TIX - 6, -1.1, 70, { expr: 'sad', L: 'up' }, gt)] }; });
// ---------- 16. wakes up in his own bed ----------
sh(49.42, (u, D, gt) => { const k = eo(u / 0.3); return { preset: 'tiBed', nofit: true, cam: [TIN + 200 + 0.35 - k * 0.1, 1.45, 0.55 - k * 0.5], look: [TIN + 200, 1.15, -2.0], fov: 50, shake: u < 0.3 ? 0.03 : 0,
  actors: [B3('max', TIN + 200, 0.7, -2.15, { legs: 'sit', pitch: -1.3 * (1 - k), expr: 'scream', mouth: 'scream', L: 'up', R: 'up' }, gt, { yaw: 0 })] }; });
sh(50.81, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiBed', nofit: true, minD: 0.6, cam: [TIN + 200 + 0.7, 1.6, -0.45 - k * 0.2], look: [TIN + 200 - 0.1, 1.4, -1.9], fov: 48,
  actors: [B3('max', TIN + 200, 0.7, -2.15, { legs: 'sit', expr: 'shock', mouth: 'O', R: 'ticket', L: 'down', props: ['ticket'], nod: 0.25 }, gt, { yaw: 0 })] }; });
sh(52.28, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiBed', nofit: true, minD: 0.3, cam: [TIN + 200 - 0.18 + k * 0.05, 1.42, -0.8 - k * 0.15], look: [TIN + 200 - 0.2, 1.36, -1.6], fov: 40,
  actors: [B3('max', TIN + 200, 0.7, -2.15, { legs: 'sit', expr: 'terror', mouth: 'O', R: 'ticket', L: 'down', props: ['ticket'], nod: 0.25 }, gt, { yaw: 0 })] }; });
sh(53.1, (u, D, gt) => { const k = ez(u / D); return { preset: 'tiBed', nofit: true, cam: [TIN + 200 + 0.05, 1.62, -1.0 - k * 0.3], look: [TIN + 200, 1.55, -2.15], fov: 44, shake: 0.01,
  actors: [B3('max', TIN + 200, 0.7, -2.15, { legs: 'sit', expr: 'terror', mouth: 'O', R: 'ticket', L: 'cheek', props: ['ticket'] }, gt, { yaw: 0 })] }; });
