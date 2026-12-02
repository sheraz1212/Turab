
// ===================== SHARED SPACE: "the junction with no lights" (64.0 s voice, Mike 1.10) =====================
const CX = 40000, PLX = CX + 400, OFX = CX + 700, RW = 5.5;
const E = (x, z, o, t, props = [], extra = {}) => J('ssEng', x, extra.y ?? 0.15, z, o, props, t, extra);
const P = (who, x, z, o, t, props = [], extra = {}) => J(who, x, extra.y ?? 0.15, z, o, props, t, extra);
const W8 = (t, sp = 1, back = false) => ({ step: (back ? -1 : 1) * t * 6 * sp, stride: 16 });
// vehicles on lanes. ry: +x -> 0, -x -> PI, +z -> -PI/2, -z -> PI/2
const lane = (name, dir, s, off = 0) => { const L = 2.6; if (dir === 'E') return { name, x: CX + s, z: -L + off, ry: 0, spin: s }; if (dir === 'W') return { name, x: CX - s, z: L + off, ry: Math.PI, spin: s }; if (dir === 'N') return { name, x: CX + L + off, z: s, ry: -Math.PI / 2, spin: s }; return { name, x: CX - L + off, z: -s, ry: Math.PI / 2, spin: s }; };
const ring = (name, R, a0, w, t) => { const a = a0 + w * t; return { name, x: CX + R * Math.cos(a), z: R * Math.sin(a), y: 0.17, ry: Math.atan2(-Math.cos(a), -Math.sin(a)), spin: R * w * t }; };
const BUSY = (t) => [lane('cab', 'E', -26 + t * 8), lane('suvB', 'W', -14 + t * 7), lane('bus', 'S', -30 + t * 5), lane('white', 'N', -22 + t * 6), lane('sedW', 'E', -42 + t * 8), lane('cab2', 'W', 18 + t * 7), lane('green', 'N', 14 + t * 6)];
const OLDJ = { light: 'r' }; const NEWJ = { sigOff: 1, signsOff: 1, curbsOff: 1, marksOff: 1, square: 1 };
const FLOW2 = (t) => [ring('teal', 7.6, 0.2, 0.34, t), ring('cab', 7.6, 2.3, 0.34, t), ring('yellow', 7.6, 4.4, 0.34, t), ring('sedS', 7.6, 5.6, 0.34, t), ring('white', 10.8, 0.9, 0.22, t), ring('bus', 10.8, 3.6, 0.22, t)];
const FLOW = (t) => [ring('teal', 8.2, 0.2, 0.32, t), ring('cab', 8.2, 2.3, 0.32, t), ring('yellow', 8.2, 4.4, 0.32, t), ring('bus', 9.6, 3.3, 0.22, t), ring('sedS', 8.2, 5.6, 0.32, t), ring('white', 9.6, 0.9, 0.22, t)];
const dust = (t, x, y, z, s = 2.2) => fx((p) => { const g = p.g; for (let i = 0; i < 9; i++) { const k = Math.min(1, t * 1.6), a = i * 0.7; g.fillStyle = `rgba(200,190,170,${0.75 * (1 - k)})`; g.beginPath(); g.arc(300 + Math.cos(a) * 160 * k, 800 - Math.abs(Math.sin(a)) * 220 * k, 70 + 90 * k, 0, 7); g.fill(); } }, x, y, z, s, { face: true, order: 7 });
const burst = (t, x, y, z, col, s = 3) => fx((p) => { const g = p.g, k = Math.min(1, t * 2.2); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; g.strokeStyle = col; g.globalAlpha = 1 - k; g.lineWidth = 12; g.beginPath(); g.moveTo(300 + Math.cos(a) * 60 * k, 500 + Math.sin(a) * 60 * k); g.lineTo(300 + Math.cos(a) * 260 * k, 500 + Math.sin(a) * 260 * k); g.stroke(); } g.globalAlpha = 1; }, x, y, z, s, { face: true, order: 7 });
const sweat = { sweat: 1 };

// ---------- 0.00 hook: he wrestles a traffic light out of the pavement (low angle, sky behind)
shot(0.0, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - RW - 1.0, 0.9, -RW - 3.6], [CX - RW - 0.6, 0.8, -RW - 3.3]), look: [CX - RW - 0.5, 2.4, -RW - 0.5], fov: 50, shake: 0.012 + 0.02 * Math.abs(Math.sin(t * 9)), ss: { ...OLDJ, light: 'r' }, cars: BUSY(t),
  actors: [E(CX - RW - 0.9, -RW - 1.2, { expr: 'rage', L: 'up', R: 'up', headTilt: 6 * Math.sin(t * 11), ...sweat }, t)] }));
// ---------- 1.30 wide high 3/4: the pole lies on the pavement, he strolls off across the zebra; traffic everywhere
shot(1.3, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - 30, 13, -9], [CX - 27, 12, -8]), look: [CX - 2, 0, -3], fov: 48, flash: cl(1 - t / 0.12) * 0.3, ss: { ...OLDJ, fallen: 1 }, cars: BUSY(t + 1),
  actors: [E(CX - 8.6 + t * 0.5, -RW - 1.0 + t * 1.4, { expr: 'smug', ...W8(t) }, t), P('ssBiz', CX - 13, -RW - 2.5, { expr: 'worried' }, t), P('ssCyc', CX - 18 + t * 4, -RW + 0.8, { expr: 'smile', bike: '#2a6ad8' }, t)] }));
// ---------- 4.20 "Then he shut his eyes," close-up, eyes closed, calm
shot(4.2, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - 8.1, 1.95, -RW + 1.4], [CX - 8.1, 1.98, -RW + 1.65]), look: [CX - 8.4, 1.9, -RW + 3.3], fov: 42, ss: OLDJ, cars: BUSY(t + 3),
  actors: [E(CX - 8.4, -RW + 3.3, { expr: 'calm', blink: 1, headTilt: -4 }, t)] }));
// ---------- 5.30 "and walked backwards into the traffic." low angle on the zebra, cars whoosh past
shot(5.3, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - 12.5, 0.6, -0.5], [CX - 12.2, 0.6, -0.2]), look: [CX - 8.6, 1.3, 0], fov: 50, ss: OLDJ,
  cars: [lane('white', 'E', -16 + t * 14), lane('cab', 'W', 2 + t * 12), lane('suvB', 'E', -40 + t * 14)], actors: [E(CX - 8.6, 2.2 - t * 1.2, { expr: 'calm', blink: 1, ...W8(t, 0.7, true) }, t)] }));
// ---------- 7.40 "You see, that junction already had lights," chase cam behind the teal car; light glints
const chase = (t, s0, sp, name = 'teal', dz = -2.6) => { const x = CX + s0 + sp * t; return { car: lane(name, 'E', s0 + sp * t), cam: [x - 6.5, 2.0, dz - 0.4], look: [x + 6, 1.2, dz] }; };
shot(7.4, (t, d) => { const c = chase(t, -40, 6); return { preset: 'ssday', cam: c.cam, look: c.look, fov: 48, ss: { ...OLDJ, light: 'g' }, cars: [c.car, lane('cab', 'W', -10 + t * 6), lane('bus', 'S', -40 + t * 4)], actors: [P('ssCyc', CX - 14 + t * 3.5, -RW + 0.8, { expr: 'smile', bike: '#d8202a' }, t, [], { crop: true })] }; });
// ---------- 9.30 "signs, painted lanes" : camera tilts across the forest of signs and the box junction
shot(9.3, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - 9.6, 1.9, -6.6], [CX - 9.3, 1.9, -6.9]), look: [CX - 6.4, 2.0 - t * 0.3, -9 - t * 2], fov: 48, ss: OLDJ, cars: BUSY(t + 4), actors: [] }));
// ---------- 10.80 "and railings." low along the guard railings, pedestrians penned in
shot(10.8, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX + 3.4, 1.25, -12.5], [CX + 3.6, 1.25, -13.2]), look: [CX + 6.6, 1.0, -16.5], fov: 46, ss: OLDJ, cars: BUSY(t + 5),
  actors: [P('ssLady', CX + 7.4, -15.6, { expr: 'worried', L: 'hang', R: 'hip' }, t, [{ kind: 'basket', hand: 0 }]), P('ssKid', CX + 7.8, -17.4, { expr: 'sad' }, t)] }));
// ---------- 12.10 "And cars still smashed into each other every week." yellow car pulls out: crash
shot(12.1, (t, d) => { const hit = 1.0, k = Math.max(0, t - hit), pe = 1 - Math.exp(-k * 4); const tx = t < hit ? -16 + t * 13.4 : -2.6 + 1.6 * pe, yzz = t < hit ? 12 - t * 13.5 : -1.5 - 1.2 * pe;
  return { preset: 'ssday', cam: push(t, d, [CX - 11.5, 2.6, -9.5], [CX - 10.8, 2.6, -9.0]), look: [CX - 3, 0.8, -1.5], fov: 46, shake: k > 0 && k < 0.3 ? 0.06 : 0, ss: OLDJ,
    cars: [{ ...lane('teal', 'E', tx), ry: k > 0 ? -0.5 * pe : 0, roll: k > 0 ? 0.08 * Math.sin(k * 20) * Math.exp(-k * 3) : 0 }, { ...lane('yellow', 'S', -yzz), ry: Math.PI / 2 + (k > 0 ? 0.8 * pe : 0) }, lane('cab', 'W', 20 - t * 5)],
    actors: k > 0 ? [dust(k, CX - 2.6, 0.2, -2.2, 3.2)] : [] }; });
// ---------- 14.80 "The city begged for more lights." protest crowd, MORE LIGHTS!
shot(14.8, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - 19.6, 1.55, -6.6], [CX - 19.5, 1.6, -6.9]), look: [CX - 19.5, 1.75, -RW - 4.2], fov: 52, ss: OLDJ, cars: [],
  actors: [P('ssLady', CX - 20.5, -RW - 3.6, { expr: 'yell', L: 'hang', R: 'belly', talk: true }, t, [{ kind: 'placard', hand: 1, dx: 34, txt: 'MORE LIGHTS!' }]), P('ssCouncil', CX - 18.9, -RW - 4.2, { expr: 'angry', L: 'belly', R: 'hip', talk: true }, t, [{ kind: 'placard', hand: 0, dx: -34, txt: 'MORE LIGHTS!', ph: 1 }]),
    P('ssKid', CX - 19.7, -RW - 3.0, { expr: 'yell', L: 'belly', R: 'hang' }, t, [{ kind: 'placard', hand: 0, dx: -34, txt: 'MORE LIGHTS!', ph: 2, bg: '#ffe6a0' }]), P('ssWork', CX - 17.5, -RW - 4.8, { expr: 'angry', L: 'hang', R: 'belly' }, t, [{ kind: 'placard', hand: 1, dx: 34, txt: 'SAFER ROADS!', ph: 3 }]), P('ssBiz', CX - 21.9, -RW - 4.8, { expr: 'angry', L: 'belly', R: 'hang' }, t, [{ kind: 'placard', hand: 0, dx: -34, txt: 'MORE LIGHTS!', ph: 4 }])] }));
// ---------- 16.45 "Instead," he grins
shot(16.45, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - RW - 2.3, 1.95, -RW - 2.6], [CX - RW - 2.3, 1.95, -RW - 2.3]), look: [CX - RW - 2.6, 1.9, -RW - 0.8], fov: 42, ss: OLDJ, actors: [E(CX - RW - 2.6, -RW - 0.8, { expr: 'smug', L: 'hip', R: 'hip' }, t)] }));
// ---------- 17.15 "he took away the lights," signals rip up into the sky
shot(17.15, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - 14, 1.4, -11], [CX - 13, 1.6, -10]), look: [CX - 4, 3.5 + t, -3], fov: 52, ss: { ...OLDJ, sigOff: ez(t / 1.0) }, cars: BUSY(t + 7),
  actors: [E(CX - RW - 2.4, -RW - 2.2, { expr: 'joy', L: 'up', R: 'up' }, t), ...(t > 0.6 ? [burst(t - 0.6, CX + RW, 8, -RW, '#ff4a2a'), burst(t - 0.75, CX - RW, 9, RW, '#2aff7a')] : [])] }));
// ---------- 18.40 "the signs, the lines," signs fly up and burst like fireworks, markings fade
shot(18.4, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - 13.5, 1.5, -7.0], [CX - 13.0, 1.6, -7.2]), look: [CX - 7.5, 3.4 + t * 1.2, -11], fov: 56, ss: { ...OLDJ, sigOff: 1, signsOff: ez(t / 1.2), marksOff: t > 0.9 ? 1 : 0 }, cars: BUSY(t + 8),
  actors: [E(CX - RW - 2.6, -RW - 4.4, { expr: 'joy', L: 'up', R: 'up', headTilt: 8 * Math.sin(t * 8) }, t), ...[0, 1, 2].map((k) => (t > 0.5 + k * 0.2 ? burst(t - 0.5 - k * 0.2, CX - RW - 1 + k * 1.5, 11 + k, -RW - 4 - k, ['#ffd21a', '#2a9aff', '#ff3a6a'][k], 4) : null)).filter(Boolean)] }));
// ---------- 19.80 "and even the curbs." top-down drone: curbs pop up and vanish
shot(19.8, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX + 0.2, 34, 0.2], [CX + 0.2, 38, 0.2]), look: [CX, 0, 0], fov: 50, ss: { ...OLDJ, sigOff: 1, signsOff: 1, marksOff: 1, curbsOff: ez(t / 1.2) }, cars: BUSY(t + 9), actors: [] }));
// ---------- 21.20 "Just one open square," the paving spreads from the centre with a sparkle ring; light turns golden
shot(21.2, (t, d) => ({ preset: t < 0.8 ? 'ssday' : 'ssgold', cam: push(t, d, [CX + 0.2, 38, 0.2], [CX - 6, 28, -14]), look: [CX, 0, 0], fov: 50, flash: t > 0.75 && t < 0.95 ? 0.25 : 0, ss: { ...NEWJ, square: ez(t / 1.1) }, cars: t > 0.8 ? FLOW(t) : [], actors: [] }));
// ---------- 22.60 "for cars, bikes and people to share." golden low wide: everyone sharing the square
shot(22.6, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX - 1.5, 1.5, -16.5], [CX - 1.0, 1.5, -15.5]), look: [CX, 1.3, -6], fov: 50, ss: NEWJ, cars: FLOW(t + 1),
  actors: [P('ssCyc', CX - 8 + t * 4, -11, { expr: 'joy', bike: '#d8202a' }, t), P('ssLady', CX + 3 - t * 0.6, -12, { expr: 'smile', ...W8(t, 0.6) }, t, [{ kind: 'basket', hand: 0 }]), P('ssBiz', CX - 4.5 + t * 0.7, -13, { expr: 'smile', ...W8(t) }, t), P('ssKid', CX + 5, -10.5, { expr: 'joy', L: 'wave', R: 'hang', wv: t * 9 }, t)] }));
// ---------- 25.15 "Everyone said he'd lost his mind." golden group around him: angry, skeptical
shot(25.15, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX - 1.5, 1.6, -18.6], [CX - 1.2, 1.6, -18.2]), look: [CX - 1, 1.5, -14], fov: 46, ss: NEWJ, cars: FLOW(t + 3),
  actors: [E(CX - 0.6, -14, { expr: 'calm', L: 'hip', R: 'hang' }, t), P('ssCouncil', CX - 2.1, -13.4, { expr: 'angry', L: 'temple', R: 'hip' }, t), P('ssLady', CX + 0.9, -13.6, { expr: 'mock', L: 'cheek', R: 'hang' }, t, [{ kind: 'basket', hand: 1 }]), P('ssKid', CX - 3.2, -14.3, { expr: 'worried' }, t)] }));
// ---------- 26.85 "Now nobody knew who goes first!" confusion: car stopped, lady + cyclist frozen, ? marks
shot(26.85, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX - 7.5, 1.6, -13.5], [CX - 7.1, 1.6, -13.2]), look: [CX - 6, 1.3, -9.4], fov: 48, ss: NEWJ, cars: [{ name: 'teal', x: CX - 6.4, z: -7.6, y: 0.17, ry: -0.4, spin: 0 }, ...FLOW(t + 4).slice(2)],
  actors: [P('ssLady', CX - 7.4, -10.0, { expr: 'worried', L: 'hang', R: 'temple', look: Math.sin(t * 4) * 0.7 }, t, [{ kind: 'basket', hand: 0 }], { y: 0.17 }), P('ssCyc', CX - 4.6, -10.6, { expr: 'worried', bike: '#2a6ad8', look: -Math.sin(t * 4) * 0.7 }, t, [], { y: 0.17 }), qmark(t, CX - 7.4, 2.35, -10.0, 0.4), qmark(t - 0.3, CX - 4.6, 2.35, -10.6, 0.4)] }));
// ---------- 28.60 "He shrugged." / 29.60 "Treat drivers like robots, and they drive like robots."
shot(28.6, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX + 1.2, 1.9, -17.2], [CX + 1.1, 1.92, -16.9]), look: [CX + 1.0, 1.85, -14.6], fov: 42, ss: NEWJ, cars: FLOW(t + 5), actors: [E(CX + 1.0, -14.6, { expr: 'smug', L: 'shrug', R: 'shrug', headTilt: 6 }, t, [], { y: 0.17 })] }));
shot(29.6, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX + 0.5, 1.9, -17.4], [CX + 0.6, 1.9, -17.0]), look: [CX + 1.0, 1.8, -14.6], fov: 44, ss: NEWJ, cars: FLOW(t + 6), actors: [E(CX + 1.0, -14.6, { expr: 'smug', L: 'hip', R: { a: 70 + 20 * Math.sin(t * 5), e: 40 }, talk: true }, t, [], { y: 0.17 })] }));
shot(31.05, (t, d) => { const x = CX - 19.5 + t * 1.2; return { preset: 'ssday', cam: push(t, d, [x - 0.3, 1.5, -2.6 - 5.2], [x, 1.5, -2.6 - 4.8]), look: [x - 0.3, 1.3, -2.6], fov: 38, flash: cl(1 - t / 0.12) * 0.25, ss: { ...OLDJ, light: 'g' }, cars: [{ ...lane('teal', 'E', x - CX), spin: x, clear: true }],
  actors: [P('ssDrv', x - 0.3, -2.6 - 1.2, { expr: 'stubborn', L: 'hang', R: 'hang' }, t, [], { y: 0.24, crop: true, s: 0.8, headOnly: 470 })] }; });
// ---------- 32.85 "A green light tells you the road is yours." the light flips green, close
shot(32.85, (t, d) => ({ preset: 'ssday', cam: push(t, d, [CX - RW - 1.2, 2.9, -RW - 2.6], [CX - RW - 1.0, 3.0, -RW - 2.2]), look: [CX - RW - 0.6, 3.15, -RW - 0.72], fov: 40, minD: 0.6, ss: { ...OLDJ, light: t < 0.5 ? 'r' : t < 0.8 ? 'a' : 'g' }, cars: BUSY(t + 10), actors: [] }));
// ---------- 34.95 "So you speed up," chase cam accelerating ; 35.9 "and stop looking." cyclist near miss
shot(34.95, (t, d) => { const c = chase(t, -30, 6 + t * 10); return { preset: 'ssday', cam: c.cam, look: c.look, fov: 50 + t * 4, ss: { ...OLDJ, light: 'g' }, cars: [c.car, lane('cab', 'W', -5 + t * 6)], actors: [] }; });
shot(35.9, (t, d) => { const x = CX - 12 + t * 14; return { preset: 'ssday', cam: push(t, d, [CX - 9, 1.0, -7.5], [CX - 8.5, 1.0, -7.2]), look: [CX - 6, 1.2, -2.6], fov: 50, shake: t > 0.45 && t < 0.7 ? 0.04 : 0, ss: { ...OLDJ, light: 'g' }, cars: [lane('teal', 'E', -12 + t * 14)],
  actors: [P('ssCyc', CX - 6 + (t > 0.5 ? (t - 0.5) * 1.2 : 0), -4.8 + (t > 0.5 ? -(t - 0.5) * 2 : 0), { expr: t > 0.45 ? 'terror' : 'smile', bike: '#d8202a', L: t > 0.45 ? 'up' : 'hang' }, t)] }; });
// ---------- 37.10 "But have you ever seen anyone race through a supermarket parking lot?" chase behind the red car creeping
shot(37.1, (t, d) => { const x = PLX - 22 + t * 1.6; return { preset: 'ssday', cam: [x - 6.5, 2.3, -9.3], look: [x + 8, 1.0, -9], fov: 50, cars: [{ name: 'red', x, z: -9, ry: 0, spin: x }], actors: [P('ssLady', x + 9, -7.4, { expr: 'smile', ...W8(t, 0.5) }, t, [{ kind: 'basket', hand: 0 }], { y: 0 })] }; });
// ---------- 40.15 "A kid with a cart could pop out anywhere." the kid pops out between parked cars, red car stops
shot(40.15, (t, d) => { const x = PLX - 17.2 + Math.min(t, 0.6) * 1.2; const kz = -5.6 - Math.min(1, t / 0.8) * 2.2; return { preset: 'ssday', cam: push(t, d, [PLX - 9.8, 1.25, -10.6], [PLX - 10.2, 1.25, -10.4]), look: [PLX - 15, 0.9, -8.2], fov: 48, cars: [{ name: 'red', x, z: -9, ry: 0, spin: x, pitch: t > 0.6 && t < 0.9 ? 0.03 : 0 }],
  actors: [P('ssKid', PLX - 13.6, kz, { expr: 'joy', L: 'reach', R: 'reach', ...W8(t) }, t, [{ kind: 'cart', hand: 1 }], { y: 0 })] }; });
// ---------- 42.40 "So everybody creeps." wide lot: cars inching, shoppers strolling
shot(42.4, (t, d) => ({ preset: 'ssday', cam: push(t, d, [PLX - 14, 9, -28], [PLX - 12, 8.5, -26]), look: [PLX, 0, -8], fov: 50, cars: [{ name: 'red', x: PLX - 6 + t * 0.6, z: -9, ry: 0, spin: t }, { name: 'suvG', x: PLX + 8 - t * 0.5, z: 1, ry: Math.PI, spin: t }, { name: 'yellow', x: PLX - 14 + t * 0.5, z: 1, ry: 0, spin: t }],
  actors: [P('ssKid', PLX + 2, -8.2, { expr: 'joy', ...W8(t) }, t, [{ kind: 'cart', hand: 1 }], { y: 0 }), P('ssBiz', PLX - 4, -10, { expr: 'smile', ...W8(t) }, t, [], { y: 0 }), P('ssLady', PLX + 5, 1.8, { expr: 'smile' }, t, [{ kind: 'basket', hand: 0 }], { y: 0 })] }));
// ---------- 44.05 "He had turned the junction into a parking lot." dissolve to the golden square, red car creeping in
shot(44.05, (t, d) => { const a = -2.2 + t * 0.15; return { preset: 'ssgold', cam: push(t, d, [CX - 3, 2.2, -21], [CX - 2.5, 2.1, -19.5]), look: [CX - 1, 1.0, -8], fov: 48, flash: cl(1 - t / 0.25) * 0.5, ss: NEWJ, cars: [{ ...ring('red', 8.2, a, 0, 0), spin: t }, ...FLOW(t + 8).slice(1, 4)],
  actors: [P('ssLady', CX + 1.5, -11, { expr: 'smile', ...W8(t, 0.5) }, t, [{ kind: 'basket', hand: 0 }], { y: 0.17 }), P('ssCyc', CX - 6 + t, -12.5, { expr: 'calm', bike: '#2a6ad8' }, t, [], { y: 0.17 })] }; });
// ---------- 46.30 "Nothing told drivers they were safe," side close of the driver, wary
shot(46.3, (t, d) => { const x = CX - 4 + t * 0.6; return { preset: 'ssgold', cam: push(t, d, [x + 0.3, 1.5, -13.6], [x + 0.5, 1.5, -13.2]), look: [x - 0.2, 1.3, -8.2], fov: 38, ss: NEWJ, cars: [{ name: 'red', x, z: -8.2, y: 0.17, ry: 0, spin: x, clear: true }],
  actors: [P('ssDrv', x - 0.25, -8.2 - 1.2, { expr: 'worried', L: 'hang', R: 'hang', look: Math.sin(t * 3) * 0.8 }, t, [], { y: 0.41, crop: true, s: 0.8, headOnly: 470 })] }; });
// ---------- 48.10 "so they slowed down," the car slows, driver leans forward
shot(48.1, (t, d) => { const x = CX - 2.8 + 0.5 * (1 - Math.exp(-t * 2)); return { preset: 'ssgold', cam: push(t, d, [CX - 5.4, 0.85, -12.6], [CX - 5.1, 0.85, -12.2]), look: [CX - 2.6, 0.8, -8.2], fov: 46, ss: NEWJ, cars: [{ name: 'red', x, z: -8.2, y: 0.17, ry: 0, spin: x, pitch: -0.02 * Math.exp(-t * 3) }], actors: [] }; });
// ---------- 49.20 "and looked people in the eye." the lady and the driver nod at each other
shot(49.2, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX - 0.6, 1.65, -12.4], [CX - 0.5, 1.65, -12.1]), look: [CX - 1.4, 1.4, -8.6], fov: 46, ss: NEWJ, cars: [{ name: 'red', x: CX - 2.3, z: -8.2, y: 0.17, ry: 0, spin: 0, clear: true }],
  actors: [P('ssLady', CX - 0.4, -9.8, { expr: t > 0.4 ? 'smile' : 'calm', L: 'hang', R: t > 0.5 ? 'wave' : 'hang', wv: t * 8 }, t, [{ kind: 'basket', hand: 0 }], { y: 0.17 }), P('ssDrv', CX - 2.5, -8.2 - 1.2, { expr: t > 0.5 ? 'smile' : 'calm', L: 'reach', R: t > 0.6 ? 'thumb' : 'reach' }, t, [], { y: 0.41, crop: true, s: 0.8, headOnly: 470 })] }));
// ---------- 50.80 "A year later, more cars crossed it," whip to a busy golden drone over the flowing square
shot(50.8, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX - 14, 42, -30], [CX - 11, 38, -27]), look: [CX, 0, 0], fov: 50, flash: cl(1 - t / 0.15) * 0.4, ss: NEWJ, cars: [...FLOW(t + 10), ring('suvB', 9.6, 2.0, 0.22, t), ring('green', 8.2, 1.2, 0.32, t), ring('cab2', 8.2, 3.5, 0.32, t), ring('orange', 9.6, 4.8, 0.22, t)],
  actors: [P('ssCyc', CX - 12 + t * 4, -11, { expr: 'joy', bike: '#d8202a' }, t, [], { y: 0.17 }), P('ssBiz', CX + 11, -10 + t, { expr: 'smile', ...W8(t) }, t, [], { y: 0.17 })] }));
// ---------- 52.85 "and crashes were cut in half." the chart board animates
shot(52.85, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX - 4.6, 1.9, -19.6], [CX - 4.6, 1.9, -19.0]), look: [CX - 4.6, 1.85, -14.0], fov: 46, ss: { ...NEWJ, chart: { p: [CX - 4.6, 0.17, -14.0], ry: 0, k: ez(t / 1.0) } }, cars: FLOW(t + 12), actors: [] }));
// ---------- 54.55 "People still swore it felt more dangerous." angry crowd TOO DANGEROUS!, engineer calm, news crew
shot(54.55, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX + 0.8, 1.6, -18.2], [CX + 0.7, 1.6, -17.9]), look: [CX + 0.6, 1.5, -15.8], fov: 46, ss: NEWJ, cars: FLOW(t + 13),
  actors: [P('ssCouncil', CX - 0.9, -15.6, { expr: 'yell', L: 'belly', R: 'hip', talk: true }, t, [{ kind: 'placard', hand: 0, dx: -34, txt: 'TOO DANGEROUS!', bg: '#ffd84a' }], { y: 0.17 }), P('ssLady', CX + 0.4, -16.4, { expr: 'angry', L: 'hang', R: 'belly' }, t, [{ kind: 'placard', hand: 1, dx: 34, txt: 'TOO DANGEROUS!', ph: 1 }], { y: 0.17 }),
    P('ssWork', CX - 2.2, -16.2, { expr: 'angry', L: 'belly', R: 'hang' }, t, [{ kind: 'placard', hand: 0, dx: -34, txt: 'TOO DANGEROUS!', ph: 2, bg: '#ffd84a' }], { y: 0.17 }), P('ssKid', CX + 1.5, -15.4, { expr: 'yell', L: 'belly', R: 'hang' }, t, [{ kind: 'placard', hand: 0, dx: -34, txt: 'TOO DANGEROUS!', ph: 3 }], { y: 0.17 }), E(CX + 3.0, -15.0, { expr: 'calm', L: 'hip', R: 'hang' }, t, [], { y: 0.17 })] }));
// ---------- 56.70 "So he shut his eyes, and stepped backwards into the traffic." reporter + camera; he steps back
shot(56.7, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX + 3.0, 1.6, -19.8], [CX + 3.0, 1.6, -19.2]), look: [CX + 3.0, 1.5, -13.0], fov: 48, ss: NEWJ, cars: FLOW2(t + 14),
  actors: [E(CX + 3.0, -13.0 + Math.max(0, t - 0.9) * 0.9, { expr: 'calm', blink: t > 0.5 ? 1 : 0, L: 'hang', R: 'hang', ...W8(Math.max(0, t - 0.9), 0.6, true) }, t, [], { y: 0.17 }), P('ssReporter', CX + 4.4, -14.4, { expr: t > 1.2 ? 'terror' : 'smile', L: 'hang', R: 'lift' }, t, [{ kind: 'mic', hand: 1 }], { y: 0.17 }), P('ssCam', CX + 1.5, -14.8, { expr: 'worried', L: 'lift', R: 'lift' }, t, [{ kind: 'newscam', hand: 1 }], { y: 0.17 })] }));
// ---------- 59.65 "Every car, bus and bike flowed right around him." medium: traffic glides around him
shot(59.65, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX + 0.6, 1.4, -15.6], [CX + 0.4, 1.4, -15.0]), look: [CX + 0.9, 1.5, -9.1], fov: 50, ss: NEWJ, cars: [ring('teal', 7.6, -1.95 + t * 0.34, 0, 0), ring('cab', 7.6, -2.75 + t * 0.34, 0, 0), ring('white', 10.8, -1.2 - t * 0.0, 0, 0)],
  actors: [E(CX + 0.9, -9.1, { expr: 'calm', blink: 1 }, t, [], { y: 0.17 }), P('ssCyc', CX + 4.5 - t * 3, -10.6, { expr: 'smile', bike: '#2a6ad8' }, t, [], { y: 0.17 })] }));
// ---------- 62.60 "Not a single horn." drone pulls up and away, everything flowing
shot(62.6, (t, d) => ({ preset: 'ssgold', cam: push(t, d, [CX + 2, 12, -20], [CX + 3, 30, -34]), look: [CX + 1, 0, -6], fov: 50, ss: NEWJ, cars: [...FLOW2(t + 16), ring('suvB', 10.8, 2.0, 0.22, t), ring('green', 7.6, 1.2, 0.34, t)],
  actors: [E(CX + 0.9, -9.1, { expr: 'calm', blink: 1 }, t, [], { y: 0.17 }), P('ssCyc', CX + 3 - t * 3, -10.6, { expr: 'smile', bike: '#d8202a' }, t, [], { y: 0.17 })] }));
export const TOTAL = Math.ceil(64.5 * FPS); const THUMB = {};
