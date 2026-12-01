
// ===================== THE GENTLEMAN THIEF (65.4 s voice, Mike 1.10) =====================
const TX0 = 10000, PKX = 20000, PSX = PKX + 60, KWX = PKX + 120, KTX = PKX + 200, SBX = PKX + 300, HSX = SBX + 2, HSZ = -6, PBX = TX0 + 3.4, PBZ = 6.55, DY = 0.8315;
const TH = (x, y, z, o, t, props = [], extra = {}) => J('thief', x, y, z, { look: -0.6, ...o }, props, t, extra);
const P_ = (who, x, y, z, o, t, props = [], extra = {}) => J(who, x, y, z, o, props, t, extra);
const WAL = (hand = 1, rot) => ({ kind: 'wallet', hand, rot });
const glintAt = (p, t, t0, dur = 0.7, s = 0.05) => (t >= t0 && t <= t0 + dur ? [...p, s, (t - t0) / dur] : null);
// common desk layout for the open wallet (top-down macro set)
const DESKLAY = (extra = {}) => ({ wallet: { p: [PKX, DY, 0.03], open: Math.PI }, photo: [PKX + 0.06, DY + 0.0005, 0.135], photoR: 0.12, ticket: [PKX - 0.07, DY + 0.0005, 0.13],
  coins: [[PKX - 0.05, DY, -0.075], [PKX - 0.022, DY, -0.088], [PKX + 0.004, DY, -0.072], [PKX - 0.036, DY + 0.0018, -0.07], [PKX + 0.035, DY, -0.09]], key: { p: [PKX + 0.05, DY + 0.002, -0.06], rz: 2.6 }, ...extra });
const WALK = (t, sp = 1) => ({ step: t * 6 * sp, stride: 16 });
// closed wallet lying flat (for the post-box slot): rz = PI/2 lays the hanging leaves along +x
const slotWallet = (k) => ({ p: [PBX - 0.07, 1.43, PBZ - 0.8 + 0.55 * k], open: 0.02, rz: Math.PI / 2, s: 1.15 });

// ---------- 0.00 "Every morning, this pickpocket stole a wallet." : thief tails a gentleman on the luxury street
shot(0.0, (t, d) => { const vx = TX0 - 3.2 + t * 0.85; return { preset: 'pkday', cam: [vx + 1.1 - t * 0.1, 1.55, 4.9], look: [vx - 0.5, 1.35, 7.4], fov: 46,
  actors: [P_('victim', vx, 0.18, 7.3, { expr: 'smile', L: 'hang', R: 'hang', ...WALK(t) }, t), TH(vx - 0.85, 0.18, 7.6, { expr: t > 1.0 ? 'smug' : 'squint', L: 'hang', R: t > 1.1 ? 'reach' : 'hang', ...WALK(t) }, t),
    P_('ladyR', vx + 3.6, 0.18, 9.4, { expr: 'smile', ...WALK(t, 0.6) }, t, [], { crop: true }), P_('gentG', vx - 4.5, 0.18, 9.6, { expr: 'calm' }, t, [], { crop: true })] }; });
// ---------- 1.80 macro: gloved hand lifts the wallet out of the coat pocket
shot(1.8, (t, d) => { const k = ez(t / 0.65), wy = 0.92 + 0.2 * k; return { preset: 'pkday', cam: push(t, d, [TX0 + 0.38, 1.18, 6.25], [TX0 + 0.34, 1.22, 6.36]), look: [TX0 + 0.22, 1.1, 7.0], fov: 40, minD: 0.3,
  pk: { wallet: { p: [TX0 + 0.22, wy, 6.92], open: 0.0, ry: -Math.PI / 2, s: 1.45 }, glove: { p: [TX0 + 0.23, wy + 0.2, 6.955], rz: Math.PI + 0.1, rx: 0.1, s: 1.2 } },
  actors: [P_('victim', TX0, 0.18, 7.0, { expr: 'smile' }, t, [], { crop: true })] }; });
// ---------- 2.55 "And every evening," : thief strolls to the red post box at sunset, winks
shot(2.55, (t, d) => { const x = PBX + 2.2 - t * 1.1; return { preset: 'pkeve', cam: push(t, d, [PBX + 0.6, 1.5, PBZ - 3.0], [PBX + 0.3, 1.5, PBZ - 2.7]), look: [x - 0.4, 1.4, PBZ], fov: 46,
  actors: [TH(x, 0.18, PBZ - 0.2, { expr: t > 0.5 ? 'wink' : 'smug', L: 'hang', R: 'lift', ...WALK(t) }, t, [WAL(1, 0.2)])] }; });
// ---------- 3.45 "he mailed it right back." : wallet slides into the slot
shot(3.45, (t, d) => ({ preset: 'pkeve', cam: push(t, d, [PBX - 0.55, 1.58, PBZ - 1.25], [PBX - 0.45, 1.52, PBZ - 1.05]), look: [PBX, 1.4, PBZ - 0.3], fov: 42, minD: 0.4,
  pk: { wallet: slotWallet(ez((t - 0.15) / 0.8)) }, actors: [TH(PBX + 0.62, 0.18, PBZ - 0.55, { expr: 'smug', L: 'hang', R: 'reach' }, t, [], { crop: true })] }));
// ---------- 4.75 "Not one coin missing." / 5.95 "Not one photo." / 6.95 "Not even the bus ticket."
shot(4.75, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX - 0.02, DY + 0.16, -0.2], [PKX - 0.015, DY + 0.14, -0.18]), look: [PKX - 0.015, DY, -0.075], fov: 40, minD: 0.05,
  pk: DESKLAY({ glint: glintAt([PKX - 0.022, DY + 0.004, -0.088], t, 0.1, 0.8, 0.03) }), actors: [] }));
shot(5.95, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX + 0.07, DY + 0.18, 0.02], [PKX + 0.065, DY + 0.16, 0.04]), look: [PKX + 0.06, DY, 0.135], fov: 40, minD: 0.05,
  pk: DESKLAY({ glint: glintAt([PKX + 0.09, DY + 0.004, 0.155], t, 0.1, 0.7, 0.04) }), actors: [] }));
shot(6.95, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX - 0.075, DY + 0.15, 0.04], [PKX - 0.072, DY + 0.13, 0.055]), look: [PKX - 0.07, DY, 0.13], fov: 40, minD: 0.05,
  pk: DESKLAY({ glint: glintAt([PKX - 0.06, DY + 0.004, 0.15], t, 0.15, 0.8, 0.035) }), actors: [] }));
// ---------- 8.30 "Just a little card tucked inside:" : thief at his desk, then the note slides into the wallet
shot(8.3, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX - 0.35, 1.45, -1.55], [PKX - 0.25, 1.42, -1.35]), look: [PKX, 1.3, 0.4], fov: 46, pk: DESKLAY(),
  actors: [TH(PKX, 0, 0.55, { expr: 'smug', L: 'belly', R: 'reach' }, t, [{ kind: 'card', hand: 1 }])] }));
shot(9.1, (t, d) => { const k = ez(t / 0.9); return { preset: 'pkdesk', cam: push(t, d, [PKX - 0.03, DY + 0.2, -0.1], [PKX - 0.03, DY + 0.18, -0.08]), look: [PKX - 0.055, DY, 0.03], fov: 40, minD: 0.05,
  pk: DESKLAY({ note: [PKX - 0.058, DY + 0.0075, 0.1 - 0.065 * k], noteR: 0.02 }), actors: [] }; });
// ---------- 10.20 the note: "Found this. Be more careful."
shot(10.2, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX, DY + 0.34, -0.06], [PKX, DY + 0.27, -0.035]), look: [PKX, DY, 0.0], fov: 40, minD: 0.1, roll: -3 + t * 1.5, pk: { note: [PKX, DY + 0.001, 0.0], noteR: -0.06 }, actors: [] }));
// ---------- 12.50 "The newspapers loved him." : newsboy shouting at the kiosk, readers grin
shot(12.5, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 - 9.3, 1.6, 4.9], [TX0 - 9.2, 1.6, 5.4]), look: [TX0 - 9.2, 1.5, 7.3], fov: 46,
  actors: [P_('newsboy', TX0 - 9.1, 0.18, 7.2, { expr: 'yell', L: 'lift', R: 'lift', talk: true }, t, [{ kind: 'paper', hand: 1 }]), P_('gentG', TX0 - 10.5, 0.18, 7.7, { expr: 'joy', L: 'lift', R: 'hang' }, t, [{ kind: 'paper', hand: 0 }]), P_('ladyR', TX0 - 7.8, 0.18, 7.8, { expr: 'joy', L: 'cheek', R: 'hang' }, t)] }));
// ---------- 13.90 "They called him the Gentleman Thief." : headline close-up
shot(13.9, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 - 9.0, 1.5, 5.9], [TX0 - 9.0, 1.5, 6.15]), look: [TX0 - 9.0, 1.5, 7.0], fov: 40, minD: 0.3, roll: 2 - t, pk: { paper: { p: [TX0 - 9.0, 1.5, 6.8], ry: Math.PI, rz: 0.03 } }, actors: [] }));
// ---------- 16.10 police station: the chief nearly spills his coffee laughing
shot(16.1, (t, d) => ({ preset: 'pkpolice', cam: push(t, d, [PSX + 0.5, 1.5, -0.3], [PSX + 0.3, 1.5, 0.0]), look: [PSX, 1.4, 1.4], fov: 46,
  actors: [P_('chiefP', PSX - 0.05, 0, 1.6, { expr: 'joy', L: 'belly', R: { a: 70 + 25 * Math.sin(t * 9), e: 60 }, headTilt: 8 * Math.sin(t * 9) }, t, [{ kind: 'coffee', hand: 1 }]), P_('copA', PSX - 0.72, 0, 0.95, { expr: 'smile', L: 'hang', R: 'hip' }, t), P_('copB', PSX + 0.75, 0, 0.95, { expr: 'smile', L: 'hip', R: 'hang' }, t)] }));
shot(17.7, (t, d) => ({ preset: 'pkpolice', cam: push(t, d, [PSX + 0.15, 1.75, 0.35], [PSX + 0.1, 1.78, 0.55]), look: [PSX, 1.75, 1.6], fov: 44, roll: 3 * Math.sin(t * 4),
  actors: [P_('chiefP', PSX - 0.05, 0, 1.6, { expr: 'joy', L: 'belly', R: { a: 95 + 30 * Math.sin(t * 11), e: 70 }, headTilt: 10 * Math.sin(t * 10), sweat: 1 }, t, [{ kind: 'coffee', hand: 1 }])] }));
// ---------- 19.70 "A thief who returns everything?" : chief talks to his men, holds up the newspaper
shot(19.7, (t, d) => ({ preset: 'pkpolice', cam: push(t, d, [PSX - 0.6, 1.7, 0.45], [PSX - 0.5, 1.72, 0.6]), look: [PSX, 1.7, 1.6], fov: 44,
  actors: [P_('chiefP', PSX - 0.05, 0, 1.6, { expr: 'mock', L: 'lift', R: 'hip', talk: true }, t, [{ kind: 'paper', hand: 0 }])] }));
// ---------- 21.40 "That's not a crime, boys." : the two officers start laughing
shot(21.4, (t, d) => ({ preset: 'pkpolice', cam: push(t, d, [PSX + 0.2, 1.55, -0.6], [PSX + 0.1, 1.55, -0.4]), look: [PSX, 1.45, 0.95], fov: 46,
  actors: [P_('copA', PSX - 0.5, 0, 0.95, { expr: 'joy', L: 'belly', R: 'belly', headTilt: 6 * Math.sin(t * 10) }, t), P_('copB', PSX + 0.55, 0, 0.95, { expr: 'joy', L: 'belly', R: { a: 120, e: 40 }, headTilt: -6 * Math.sin(t * 10) }, t)] }));
// ---------- 22.85 "That's a delivery service!" : the chief roars, slaps the desk
shot(22.85, (t, d) => ({ preset: 'pkpolice', cam: push(t, d, [PSX + 0.05, 1.6, 0.1], [PSX + 0.05, 1.68, 0.5]), look: [PSX, 1.65, 1.6], fov: 44, shake: t < 0.15 ? 0.03 : 0,
  actors: [P_('chiefP', PSX - 0.05, 0, 1.6, { expr: 'joy', L: 'belly', R: { a: 40 + 50 * Math.abs(Math.sin(t * 8)), e: 80 }, headTilt: 12 * Math.sin(t * 9), talk: t < 1.3 }, t)] }));
// ---------- 25.10 "Soon, people strolled through the market with wallets sticking out of their pockets,"
shot(25.1, (t, d) => { const x0 = TX0 - 2.5 + t * 0.6; return { preset: 'pkday', cam: [x0 + 1.6, 1.6, 4.5], look: [x0, 1.3, 7.6], fov: 48,
  actors: [P_('victim', x0 + 0.6, 0.18, 7.3, { expr: 'smug', L: 'hang', R: 'hang', ...WALK(t) }, t, [WAL(0, 1.4)]), P_('ladyR', x0 - 0.6, 0.18, 7.7, { expr: 'smile', L: 'hang', R: 'cheek', ...WALK(t) }, t, [WAL(0, 1.3)]), P_('gentG', x0 - 1.9, 0.18, 8.0, { expr: 'smile', L: 'hang', R: 'hip', ...WALK(t) }, t, [WAL(0, 1.5)])] }; });
shot(27.2, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 - 0.6, 1.5, 5.6], [TX0 - 0.5, 1.5, 5.85]), look: [TX0 - 0.9, 1.4, 7.6], fov: 44,
  actors: [P_('ladyR', TX0 - 0.9, 0.18, 7.6, { expr: t > 0.8 ? 'wink' : 'smile', L: 'hang', R: 'cheek', look: Math.sin(t * 3) * 0.6, blush: 1 }, t, [WAL(0, 1.3)])] }));
// ---------- 29.00 "just hoping to get a card." : a gentleman finds the card in his returned wallet, delighted
shot(29.0, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 + 0.9, 1.6, 5.4], [TX0 + 0.8, 1.62, 5.7]), look: [TX0 + 0.6, 1.5, 7.4], fov: 44,
  actors: [P_('gentG', TX0 + 0.6, 0.18, 7.4, { expr: t > 0.5 ? 'joy' : 'smile', L: 'lift', R: 'reach' }, t, [{ kind: 'card', hand: 0 }, WAL(1, 0.1)])] }));
// ---------- 30.60 / 32.35 / 33.50 counter board 100 → 200 → 300
shot(30.6, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 - 4.1, 1.0, 5.7], [TX0 - 3.95, 0.98, 5.95]), look: [TX0 - 3.2, 0.82, 7.4], fov: 44, minD: 0.6, pk: { chalk: 100 }, actors: [] }));
shot(32.35, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 - 3.95, 0.98, 5.95], [TX0 - 3.82, 0.95, 6.15]), look: [TX0 - 3.2, 0.82, 7.4], fov: 44, minD: 0.6, flash: cl(1 - t / 0.15) * 0.4, pk: { chalk: 200 }, actors: [] }));
shot(33.5, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 - 3.82, 0.95, 6.15], [TX0 - 3.7, 0.92, 6.35]), look: [TX0 - 3.2, 0.82, 7.4], fov: 44, minD: 0.6, flash: cl(1 - t / 0.15) * 0.4, pk: { chalk: 300 }, actors: [] }));
// ---------- 34.65 "Then, one quiet Sunday night," : clock tower, SUNDAY sign, moon
shot(34.65, (t, d) => ({ preset: 'pknight', cam: push(t, d, [SBX - 12, 15, 22], [SBX - 12, 17.5, 26]), look: [SBX - 12, 19.5, 40], fov: 46, flash: cl(1 - t / 0.25), actors: [] }));
// ---------- 36.60 "three hundred homes were robbed." : crane over the whole sleeping town
shot(36.6, (t, d) => ({ preset: 'pknight', cam: push(t, d, [SBX + 3, 16, -20], [SBX + 1, 24, -24]), look: [SBX - 4, 6, 45], fov: 50, actors: [] }));
// ---------- 38.50 "All at the same time." : low street view between the houses, every window glowing
shot(38.5, (t, d) => ({ preset: 'pknight', cam: push(t, d, [SBX + 40, 12, 2], [SBX + 36, 11, 6]), look: [SBX, 1, 60], fov: 50, actors: [] }));
// ---------- 39.85 "No smashed windows." / 41.15 "No kicked-in doors."
shot(39.85, (t, d) => ({ preset: 'pknight', cam: push(t, d, [HSX - 2.4, 1.8, HSZ - 3.6], [HSX - 2.5, 1.8, HSZ - 3.1]), look: [HSX - 2.9, 1.7, HSZ], fov: 44, minD: 0.5, actors: [] }));
shot(41.15, (t, d) => ({ preset: 'pknight', cam: push(t, d, [HSX + 0.5, 1.4, HSZ - 3.2], [HSX + 0.3, 1.4, HSZ - 2.8]), look: [HSX, 1.35, HSZ], fov: 44, actors: [] }));
// ---------- 42.40 "Every lock opened with its own key." : the key turns in the brass lock, door eases open
shot(42.4, (t, d) => ({ preset: 'pknight', cam: push(t, d, [HSX - 0.05, 1.33, HSZ - 0.85], [HSX + 0.05, 1.3, HSZ - 0.7]), look: [HSX + 0.42, 1.2, HSZ - 0.15], fov: 42, minD: 0.3,
  pk: { key2: { p: [HSX + 0.42, 1.22, HSZ - 0.2], rx: Math.min(1.57, Math.max(0, t - 0.3) * 2.2), ry: Math.PI / 2, s: 1.6 }, glint: glintAt([HSX + 0.42, 1.24, HSZ - 0.22], t, 1.0, 0.6, 0.06) }, actors: [] }));
// ---------- 44.25 "And on every kitchen table," : wife comes down with a candle
shot(44.25, (t, d) => ({ preset: 'pkkitchen', cam: push(t, d, [KTX - 0.4, 1.5, -1.8], [KTX - 0.3, 1.45, -1.45]), look: [KTX + 0.1, 1.15, 0.8], fov: 48, pk: { noteK: [KTX - 0.15, 0.845, 0.2] },
  actors: [P_('wife', KTX + 1.4 - Math.min(1, t / 1.0) * 1.05, 0, 1.25, { expr: 'calm', L: 'hang', R: 'reach', ...WALK(Math.min(t, 1.0)) }, t, [{ kind: 'candle', hand: 1 }])] }));
// ---------- 45.60 "the same little card:" ; 46.95 "Told you to be more careful."
shot(45.6, (t, d) => ({ preset: 'pkkitchen', cam: push(t, d, [KTX - 0.15, 1.35, -0.4], [KTX - 0.15, 1.25, -0.25]), look: [KTX - 0.15, 0.85, 0.2], fov: 42, minD: 0.3, pk: { noteK: [KTX - 0.15, 0.845, 0.2] }, actors: [] }));
shot(46.95, (t, d) => ({ preset: 'pkkitchen', cam: push(t, d, [KTX - 0.15, 1.5, 0.05], [KTX - 0.15, 1.38, 0.1]), look: [KTX - 0.15, 0.845, 0.2], fov: 40, minD: 0.2, roll: 2 - t * 1.5, pk: { noteK: [KTX - 0.15, 0.845, 0.2] }, actors: [] }));
shot(48.3, (t, d) => ({ preset: 'pkkitchen', cam: push(t, d, [KTX + 0.25, 1.6, -0.3], [KTX + 0.3, 1.65, -0.05]), look: [KTX + 0.35, 1.75, 1.25], fov: 42, shake: t < 0.2 ? 0.02 : 0,
  actors: [P_('wife', KTX + 0.35, 0, 1.25, { expr: 'terror', L: 'cheek', R: 'reach' }, t, [{ kind: 'candle', hand: 1 }])] }));
// ---------- 48.95 "You see, he never cared about the money." : thief at his desk, pushes the cash back into the wallet
shot(48.95, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX + 0.35, 1.5, -1.4], [PKX + 0.25, 1.48, -1.2]), look: [PKX, 1.35, 0.4], fov: 46, pk: DESKLAY(),
  actors: [TH(PKX, 0, 0.55, { expr: t > 1.0 ? 'mock' : 'smug', L: 'hip', R: { a: 120, e: 20 }, talk: false }, t)] }));
// ---------- 51.00 "Every wallet had a home address." : ID card macro, 14 ELM STREET glints
shot(51.0, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX + 0.058, DY + 0.13, -0.05], [PKX + 0.058, DY + 0.11, -0.04]), look: [PKX + 0.058, DY + 0.006, 0.015], fov: 40, minD: 0.05,
  pk: DESKLAY({ glint: glintAt([PKX + 0.04, DY + 0.008, 0.012], t, 0.5, 0.8, 0.03) }), actors: [] }));
// ---------- 52.75 "And almost every one had a spare key." : the brass spare key
shot(52.75, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX + 0.05, DY + 0.12, -0.15], [PKX + 0.05, DY + 0.1, -0.13]), look: [PKX + 0.045, DY, -0.06], fov: 40, minD: 0.05,
  pk: DESKLAY({ glint: glintAt([PKX + 0.05, DY + 0.004, -0.06], t, 0.4, 0.9, 0.04) }), actors: [] }));
// ---------- 55.00 "He pressed each key into a bar of soap," : key presses down, imprint appears
shot(55.0, (t, d) => { const k = ez((t - 0.3) / 0.8), up = ez((t - 1.3) / 0.5); return { preset: 'pkdesk', cam: push(t, d, [PKX + 0.01, DY + 0.2, -0.16], [PKX + 0.01, DY + 0.17, -0.13]), look: [PKX - 0.01, DY + 0.02, 0.0], fov: 40, minD: 0.05,
  pk: { soap: { p: [PKX - 0.02, DY, 0.0], imp: t > 1.1, ry: 0.2 }, key: { p: [PKX - 0.035, DY + 0.06 - 0.028 * k + 0.05 * up, 0.0], rz: 0.2 } }, actors: [] }; });
// ---------- 56.95 "made a copy," : the shiny copy next to the imprint
shot(56.95, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX + 0.06, DY + 0.14, -0.08], [PKX + 0.06, DY + 0.12, -0.065]), look: [PKX + 0.06, DY, 0.03], fov: 40, minD: 0.05,
  pk: { soap: { p: [PKX - 0.02, DY, 0.0], imp: true, ry: 0.2 }, keyc: { p: [PKX + 0.06, DY + 0.0015, 0.04], rz: 0.3 }, glint: glintAt([PKX + 0.08, DY + 0.004, 0.04], t, 0.1, 0.6, 0.04) }, actors: [] }));
// ---------- 57.75 "and mailed the wallet back by dinner." : sunset, the wallet goes back into the post box
shot(57.75, (t, d) => ({ preset: 'pkeve', cam: push(t, d, [PBX - 0.5, 1.55, PBZ - 1.2], [PBX - 0.4, 1.5, PBZ - 1.0]), look: [PBX, 1.4, PBZ - 0.3], fov: 42, minD: 0.4,
  pk: { wallet: slotWallet(ez((t - 0.2) / 1.0)) }, actors: [TH(PBX + 0.62, 0.18, PBZ - 0.55, { expr: 'wink', L: 'hang', R: 'reach' }, t, [], { crop: true })] }));
// ---------- 59.60 "Nothing was missing, so nobody changed their locks." : the owner checks his wallet, all there, happy
shot(59.6, (t, d) => ({ preset: 'pkeve', cam: push(t, d, [TX0 + 1.3, 1.6, 5.2], [TX0 + 1.15, 1.6, 5.5]), look: [TX0 + 0.9, 1.45, 7.4], fov: 44,
  actors: [P_('victim', TX0 + 0.9, 0.18, 7.4, { expr: t > 1.0 ? 'joy' : 'smile', L: 'lift', R: t > 1.2 ? 'thumb' : 'hang' }, t, [WAL(0, 0.1), { kind: 'key', hand: 1 }])] }));
// ---------- 62.10 "Three hundred wallets." / 63.35 "Three hundred keys." : the key wall
shot(62.1, (t, d) => ({ preset: 'pkhide', cam: [KWX - 1.6 + t * 0.9, 2.0, 2.4], look: [KWX - 1.0 + t * 0.9, 2.0, 3.4], fov: 44, minD: 0.5, actors: [] }));
shot(63.35, (t, d) => ({ preset: 'pkhide', cam: push(t, d, [KWX - 0.4, 1.8, 0.6], [KWX - 0.3, 1.8, 0.9]), look: [KWX + 0.1, 2.0, 3.3], fov: 48,
  actors: [TH(KWX + 0.75, 0, 2.3, { expr: 'smug', L: 'hip', R: 'hang' }, t)] }));
// ---------- 64.50 "One night." : the thief on a rooftop under the moon, clock tower behind
shot(64.5, (t, d) => ({ preset: 'pknight', cam: push(t, d, [HSX + 2.0, 1.0, HSZ - 7.2], [HSX + 2.2, 0.9, HSZ - 7.6]), look: [HSX + 3.0, 5.8, HSZ], fov: 50,
  actors: [TH(HSX + 3.0, 3.24, HSZ - 2.3, { expr: 'smug', L: 'hip', R: 'hang' }, t)] }));
export const TOTAL = Math.ceil(66.0 * FPS); const THUMB = {};
