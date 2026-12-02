
// ===================== THE RED DOT FARM (58.4 s voice, Mike 1.10) =====================
const FX = 50000, LKX = FX + 400, CRX = FX + 600, MAPX = FX + 900, PY = 0.725, SPX = FX - 3.5, SPZ = -6;
const MAPCAM = { cam: [MAPX, 8, -8 / Math.tan(20 * Math.PI / 180)], look: [MAPX, 8, 0], fov: 40 };
const P = (who, x, z, o, t, props = [], extra = {}) => J(who, x, extra.y ?? 0, z, o, props, t, extra);
const W8 = (t, sp = 1) => ({ step: t * 6 * sp, stride: 16 });
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
// soft reference look: focus on the look point, background blur strength by shot size
const S2 = (o, blur = 10) => ({ focus: dist(o.cam, o.look), cinf: blur, ...o });
const NIGHTCARS = [{ name: 'pol1', x: FX + 3.5, z: -4.5, ry: 2.6 }, { name: 'pol2', x: FX + 8.5, z: -7, ry: 2.2 }, { name: 'sher', x: FX - 5, z: -6, ry: 0.5 }];
const NF = (o = {}) => ({ lights: 1, lightsAt: [FX + 3.5, 2.6, -4.5], tally: 18, ...o });
const crossIn = (t) => cl(1 - t / 0.2) * 0.35;
// ---------- 0.00 "The police raided her farmhouse again." low on the porch: officers march to her door, lights flashing
shot(0.0, (t, d) => { const z = 3.0 + t * 0.7; return { preset: 'fnight', ...S2({ cam: push(t, d, [FX + 2.6, 1.35, -1.4], [FX + 2.2, 1.35, -0.8]), look: [FX + 0.3, 1.8, z] }, 9), fov: 48, cars: NIGHTCARS, farm: NF(),
  actors: [P('fCop', FX - 0.2, z, { expr: 'angry', ...W8(t) }, t, [], { y: PY }), P('fCop', FX + 0.8, z - 0.6, { expr: 'stern', ...W8(t, 1.1) }, t, [], { y: PY }), P('fCop2', FX + 1.5, z - 1.3, { expr: 'angry', ...W8(t, 0.9) }, t, [{ kind: 'flashlight', hand: 1 }], { y: PY })] }; });
// ---------- 2.00 "And she hadn't done a thing." she stands by the post, deadpan, red/blue light on her face
shot(2.0, (t, d) => ({ preset: 'fnight', ...S2({ cam: push(t, d, [FX - 0.3, 1.95, 0.4], [FX - 0.35, 1.95, 0.7]), look: [FX - 0.6, 1.85, 3.3] }, 12), fov: 44, cars: NIGHTCARS, farm: NF(), actors: [P('fFarmer', FX - 0.6, 3.3, { expr: 'calm', blink: t > 0.6 && t < 0.75 ? 1 : 0, L: 'hang', R: 'hang' }, t, [], { y: PY })] }));
// ---------- 3.30 "They shoved past her," officers stream past, she leans back
shot(3.3, (t, d) => ({ preset: 'fnight', ...S2({ cam: push(t, d, [FX - 2.6, 1.5, 0.6], [FX - 2.4, 1.5, 0.9]), look: [FX - 2.0, 1.5, 3.4] }, 10), fov: 48, cars: NIGHTCARS, farm: NF(),
  actors: [P('fFarmer', FX - 2.9, 3.6, { expr: 'worried', L: 'cheek', R: 'hang', headTilt: -8 }, t, [], { y: PY }), P('fCop', FX - 1.6 + t * 1.6, 3.0, { expr: 'angry', ...W8(t) }, t, [], { y: PY }), P('fCop2', FX - 2.6 + t * 1.6, 2.6, { expr: 'stern', ...W8(t) }, t, [], { y: PY })] }));
// ---------- 5.00 "and tore her barn apart, hunting for a stolen truck." hay bales fly, flashlights in the barn yard
shot(5.0, (t, d) => ({ preset: 'fnight', ...S2({ cam: push(t, d, [FX + 10.5, 1.7, 0.8], [FX + 11, 1.7, 1.4]), look: [FX + 17.4, 1.6, 8.4] }, 6), fov: 50, cars: NIGHTCARS, farm: NF({ hayFly: ez(t / 1.6), lightsAt: [FX + 15, 2.5, 5] }),
  actors: [P('fCop', FX + 15.6, 7.0, { expr: 'angry', L: 'up', R: 'up' }, t), P('fCop2', FX + 18.4, 7.2, { expr: 'stern', L: 'hang', R: 'reach' }, t, [{ kind: 'flashlight', hand: 1 }])] }));
// ---------- 7.00 "The sheriff sighed." sheriff by his car, tired
shot(7.0, (t, d) => ({ preset: 'fnight', ...S2({ cam: push(t, d, [FX - 2.6, 1.85, -11.0], [FX - 2.7, 1.85, -10.7]), look: [FX - 3.4, 1.8, -8.6] }, 12), fov: 44, cars: NIGHTCARS, farm: NF({ lightsAt: [FX - 5, 2.6, -6] }), actors: [P('fSheriff', FX - 3.4, -8.6, { expr: 'sad', blink: t > 0.4 ? 1 : 0, L: 'hip', R: 'hang', headTilt: -6 }, t)] }));
// ---------- 8.50 "Ma'am, I believe you." talking
shot(8.5, (t, d) => ({ preset: 'fnight', ...S2({ cam: push(t, d, [FX - 3.9, 1.9, -10.7], [FX - 3.85, 1.9, -10.4]), look: [FX - 3.4, 1.85, -8.6] }, 12), fov: 42, cars: NIGHTCARS, farm: NF({ lightsAt: [FX - 5, 2.6, -6] }), actors: [P('fSheriff', FX - 3.4, -8.6, { expr: 'calm', talk: true, L: 'hip', R: { a: 70 + 15 * Math.sin(t * 5), e: 40 } }, t)] }));
// ---------- 10.20 "But the thief's laptop says he's right here." he points to the laptop on the hood
shot(10.2, (t, d) => ({ preset: 'fmap', ...MAPCAM, flash: crossIn(t), mapv: { mode: 'laptop' }, actors: [] }));
// ---------- 12.90 "One red dot, in her front yard." the map app: her farm, a pulsing red dot
shot(12.9, (t, d) => ({ preset: 'fmap', ...MAPCAM, flash: crossIn(t), mapv: { mode: 'farm', zoom: 1.0 + t * 0.12 }, actors: [] }));
// ---------- 15.40 "A week later," sunny day, the farmhouse
shot(15.4, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [FX + 4.5, 1.6, -12], [FX + 4.0, 1.7, -11]), look: [FX, 2.6, 4] }, 6), fov: 46, flash: crossIn(t), farm: { tally: 22 }, actors: [P('fSon', FX + 0.9, 2.4, { expr: 'calm', L: 'hang', R: 'reach' }, t, [{ kind: 'bowl', hand: 1 }], { y: PY })] }));
// ---------- 16.30 "armed agents stormed in after a bank robber," black SUV roars up, agents jump out
shot(16.3, (t, d) => { const z = -26 + 18 * ez(t / 1.4); return { preset: 'fday', ...S2({ cam: push(t, d, [FX + 7.5, 1.6, -3.0], [FX + 7.9, 1.6, -3.4]), look: [FX + 14, 1.2, -9] }, 7), fov: 52, farm: { tally: 22 }, cars: [{ name: 'fbi', x: FX + 14, z, ry: -Math.PI / 2, spin: z }],
  actors: t > 1.3 ? [P('fAgent', FX + 12.4, -7.2 + (t - 1.3) * 1.5, { expr: 'angry', L: 'up', R: 'reach', ...W8(t) }, t, [{ kind: 'flashlight', hand: 1 }]), P('fAgent', FX + 13.0, -8.4 + (t - 1.3) * 1.5, { expr: 'stern', ...W8(t) }, t)] : [] }; });
// ---------- 18.70 "and pinned her teenage son to the porch." agent grabs him on the porch, she gasps in the doorway
shot(18.7, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [FX + 0.3, 1.75, 0.6], [FX + 0.35, 1.7, 0.9]), look: [FX + 0.6, 1.4, 3.6] }, 10), fov: 48, shake: t < 0.3 ? 0.01 : 0, farm: { tally: 22 },
  actors: [P('fSon', FX + 0.6, 3.4, { expr: 'worried', L: 'hang', R: 'reach', headTilt: 18 }, t, [{ kind: 'bowl', hand: 1 }], { y: PY - 0.35 }), P('fAgent', FX + 1.2, 3.0, { expr: 'angry', L: 'reach', R: 'up' }, t, [], { y: PY }), P('fFarmer', FX - 0.2, 5.3, { expr: 'terror', L: 'cheek', R: 'cheek' }, t, [], { y: PY })] }));
// ---------- 21.00 "He just asked, 'Can I finish my cereal?'" close, deadpan
shot(21.0, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [FX + 1.0, 1.25, 1.6], [FX + 0.95, 1.25, 1.85]), look: [FX + 0.6, 1.2, 3.4] }, 14), fov: 42, farm: { tally: 22 },
  actors: [P('fSon', FX + 0.6, 3.4, { expr: t < 1.0 ? 'calm' : 'smug', talk: t > 1.2, L: 'hang', R: 'reach', headTilt: 18 }, t, [{ kind: 'bowl', hand: 1 }], { y: PY - 0.35 }), P('fAgent', FX + 1.5, 4.1, { expr: 'stern', L: 'reach', R: 'hang' }, t, [], { y: PY })] }));
// ---------- 23.60 "Then strangers showed up, swearing she'd scammed them, and dumped trash on her steps."
shot(23.6, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [FX - 3.2, 1.5, -2.6], [FX - 2.8, 1.5, -2.2]), look: [FX + 0.6, 1.3, 1.5] }, 8), fov: 50, farm: { tally: 25, trash: Math.floor(t * 1.6) }, cars: [{ name: 'pick', x: FX + 4.2, z: -1.2, ry: 0.2 }],
  actors: [P('fMan', FX + 1.4, -0.4, { expr: 'yell', talk: true, L: 'up', R: 'hang' }, t, t < 2.2 ? [{ kind: 'bag', hand: 1 }] : []), P('fWoman', FX + 0.2, -0.8, { expr: 'angry', talk: true, L: 'hip', R: 'up' }, t, [{ kind: 'mapsheet', hand: 1 }]), P('fFarmer', FX - 0.6, 3.8, { expr: 'stubborn' }, t, [], { y: PY })] }));
// ---------- 27.70 "So she started a notebook," at the porch table
shot(27.7, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [FX + 3.1, 1.75, 2.6], [FX + 3.05, 1.75, 2.9]), look: [FX + 3.4, 1.65, 4.6] }, 12), fov: 44, farm: { tally: 27 }, actors: [P('fFarmer', FX + 3.4, 4.6, { expr: 'stubborn', L: 'hang', R: 'reach' }, t, [{ kind: 'notebook', hand: 1 }], { y: PY })] }));
// ---------- 28.90 "and made every visitor show her their map." high angle: a crowd on the lawn holding maps up to her
shot(28.9, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [FX + 2.5, 4.4, -5.2], [FX + 2.3, 4.2, -4.6]), look: [FX + 0.2, 1.2, 1.2] }, 6), fov: 50, farm: { tally: 29 },
  actors: [P('fFarmer', FX + 0.2, 3.4, { expr: 'stubborn', L: 'hang', R: 'reach' }, t, [{ kind: 'notebook', hand: 1 }], { y: PY }), P('fCop', FX - 1.6, 0.4, { expr: 'calm', L: 'lift', R: 'hang' }, t, [{ kind: 'mapsheet', hand: 0 }]), P('fAgent', FX - 0.4, 0.0, { expr: 'stern', L: 'hang', R: 'lift' }, t, [{ kind: 'mapsheet', hand: 1 }]),
    P('fMan', FX + 0.9, 0.3, { expr: 'angry', L: 'lift', R: 'hang' }, t, [{ kind: 'mapsheet', hand: 0 }]), P('fWoman', FX + 2.1, -0.2, { expr: 'mock', L: 'hang', R: 'lift' }, t, [{ kind: 'mapsheet', hand: 1 }]), P('fSheriff', FX - 2.8, -0.4, { expr: 'calm', L: 'hip', R: 'lift' }, t, [{ kind: 'mapsheet', hand: 1 }])] }));
// ---------- 31.20 "Thirty visits." the tally marks by the door fill up
shot(31.2, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [FX + 1.9, 4.15, 3.2], [FX + 1.9, 4.15, 3.45]), look: [FX + 1.9, 4.15, 6.0] }, 4), fov: 48, minD: 0.5, farm: { tally: 25 + Math.min(5, Math.floor(t * 6)) }, actors: [] }));
// ---------- 32.30 "Thirty crimes." the crowd, maps up (closer)
shot(32.3, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [FX - 0.2, 1.6, -3.0], [FX - 0.1, 1.6, -2.7]), look: [FX - 0.1, 1.5, 0.2] }, 10), fov: 46, farm: { tally: 30 },
  actors: [P('fCop', FX - 1.3, 0.4, { expr: 'angry', L: 'lift', R: 'hang' }, t, [{ kind: 'mapsheet', hand: 0 }]), P('fAgent', FX - 0.1, 0.0, { expr: 'stern', L: 'hang', R: 'lift' }, t, [{ kind: 'mapsheet', hand: 1 }]), P('fMan', FX + 1.1, 0.3, { expr: 'yell', talk: true, L: 'lift', R: 'hang' }, t, [{ kind: 'mapsheet', hand: 0 }])] }));
// ---------- 33.30 "Every dot, the same spot." the painted ring on the lawn, she arrives with a shovel
shot(33.3, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [SPX + 0.4, 1.1, SPZ - 3.6], [SPX + 0.3, 1.1, SPZ - 3.3]), look: [SPX, 0.9, SPZ + 0.4] }, 9), fov: 46, farm: { tally: 30, ring: 1 }, actors: [P('fFarmer', SPX + 0.3, SPZ + 1.6, { expr: 'stubborn', L: 'hang', R: 'reach' }, t, [{ kind: 'shovel', hand: 1, rot: 0.25 }])] }));
// ---------- 35.20 "She dug it up." shovel swings, dirt pile grows
shot(35.2, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [SPX - 2.4, 1.3, SPZ - 2.8], [SPX - 2.2, 1.3, SPZ - 2.5]), look: [SPX + 0.3, 1.0, SPZ + 0.8] }, 8), fov: 48, farm: { tally: 30, ring: 1, hole: 0.2 + t * 0.7 },
  actors: [P('fFarmer', SPX + 0.4, SPZ + 1.4, { expr: 'stubborn', L: 'hang', R: 'reach' }, t, [{ kind: 'shovel', hand: 1, rot: 0.25 + Math.sin(t * 7) * 0.5 }])] }));
// ---------- 36.30 "Nothing but worms." looking down into the hole; worms wiggle; she is unimpressed
shot(36.3, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [SPX - 0.2, 1.4, SPZ - 1.3], [SPX - 0.15, 1.3, SPZ - 1.1]), look: [SPX, 0.05, SPZ] }, 8), fov: 44, minD: 0.6, farm: { tally: 30, ring: 1, hole: 1, worms: 1 }, actors: [] }));
// ---------- 37.50 "But every map had the same little pin logo." printouts, the logo zooms up
shot(37.5, (t, d) => ({ preset: 'fmap', ...MAPCAM, cam: [MAPCAM.cam[0], 8, MAPCAM.cam[2] + t * 0.9], flash: crossIn(t), mapv: { mode: 'logo', k: cl((t - 0.8) / 1.0) }, actors: [] }));
// ---------- 39.80 "One company." "So she sued." courtroom
shot(39.8, (t, d) => ({ preset: 'fcourt', ...S2({ cam: push(t, d, [CRX - 0.3, 1.7, -2.6], [CRX - 0.25, 1.7, -2.2]), look: [CRX, 1.8, 3.0] }, 7), fov: 52, flash: crossIn(t),
  actors: [P('fJudge', CRX, 4.3, { expr: 'stern' }, t, [], { y: 1.3 }), P('fFarmer', CRX - 1.5, 1.4, { expr: 'stubborn', L: 'reach', R: 'hip' }, t, [{ kind: 'notebook', hand: 0 }]), P('fLawyer', CRX + 1.5, 1.4, { expr: 'worried', L: 'hang', R: 'hang' }, t)] }));
// ---------- 41.70 "They paid." the lawyer hands over the cheque
shot(41.7, (t, d) => ({ preset: 'fcourt', ...S2({ cam: push(t, d, [CRX + 0.1, 1.7, -1.6], [CRX + 0.1, 1.7, -1.3]), look: [CRX, 1.6, 0.4] }, 12), fov: 44,
  actors: [P('fFarmer', CRX - 0.9, 0.4, { expr: 'smug', L: 'hip', R: 'reach' }, t), P('fLawyer', CRX + 0.8, 0.4, { expr: 'sad', L: 'reach', R: 'hang' }, t, [{ kind: 'cheque', hand: 0 }])] }));
// ---------- 42.60 "The dot stayed." the map app: the dot still pulses on her farm
shot(42.6, (t, d) => ({ preset: 'fmap', ...MAPCAM, flash: crossIn(t), mapv: { mode: 'farm', zoom: 1.15 }, actors: [] }));
// ---------- 43.70 "You see, ... it just drops it in the middle of America." zoom out to the whole country, lost computers wire in
shot(43.7, (t, d) => ({ preset: 'fmap', ...MAPCAM, mapv: { mode: 'usa', zoom: 1.0 - Math.min(0.1, t * 0.02), k: cl((t - 0.6) / 3.2), lines: t > 2.0 }, actors: [] }));
// ---------- 48.40 "And the middle of America was her front yard." zoom back into the farm
shot(48.4, (t, d) => ({ preset: 'fmap', ...MAPCAM, flash: crossIn(t), mapv: { mode: 'farm', zoom: 0.55 + ez(t / 1.6) * 0.75 }, actors: [] }));
// ---------- 50.60 "Finally, they dragged the dot, and six hundred million lost computers, into a lake."
shot(50.6, (t, d) => ({ preset: 'fmap', ...MAPCAM, mapv: { mode: 'lake', k: ez(cl((t - 0.3) / 4.2)), lines: true, count: cl((t - 1.5) / 2.4) }, actors: [] }));
// ---------- 55.30 "Now the police raid the lake." police at the shore, lights flashing
shot(55.3, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [LKX - 1.5, 1.3, -18.5], [LKX - 1.3, 1.3, -18.0]), look: [LKX, 1.2, -11.5] }, 8), fov: 48, flash: crossIn(t), farm: { ducks: 1, lights: 1, lightsAt: [LKX - 7, 2.5, -16.0] }, cars: [{ name: 'pol1', x: LKX - 7, z: -16.0, ry: 0.5 }, { name: 'pol2', x: LKX + 6, z: -17.0, ry: 2.6 }],
  actors: [P('fCop', LKX - 1.6, -13.6, { expr: 'angry', L: 'hang', R: 'reach' }, t, [{ kind: 'flashlight', hand: 1 }]), P('fSheriff', LKX + 0.4, -14.4, { expr: 'stern', L: 'hip', R: 'hang' }, t), P('fCop2', LKX + 1.9, -13.8, { expr: 'stern' }, t)] }));
// ---------- 56.70 "And the ducks haven't done a thing." ducks paddle, totally innocent
shot(56.7, (t, d) => ({ preset: 'fday', ...S2({ cam: push(t, d, [LKX - 1.0, 2.3, -17.4], [LKX - 0.9, 2.2, -17.0]), look: [LKX - 1.0, 0.3, -9.5] }, 6), fov: 44, minD: 0.6, farm: { ducks: 1, lights: 1, lightsAt: [LKX - 7, 2.5, -16.0] }, cars: [{ name: 'pol1', x: LKX - 7, z: -16.0, ry: 0.5 }],
  actors: [P('fCop', LKX + 1.4, -12.2, { expr: 'stern', L: 'hip', R: 'hang' }, t, [], { crop: true })] }));
export const TOTAL = Math.ceil(59.2 * FPS); const THUMB = {};
