
// ===================== THE GENTLEMAN THIEF (test shots) =====================
const TX0 = 10000, PKX = 20000, PSX = PKX + 60, KWX = PKX + 120, KTX = PKX + 200, SBX = PKX + 300, HSX = SBX + 2, HSZ = -6, PBX = TX0 + 3.4, PBZ = 6.55, DY = 0.8315;
const TH = (x, y, z, o, t, props = [], extra = {}) => J('thief', x, y, z, { look: -0.7, ...o }, props, t, extra);
const P_ = (who, x, y, z, o, t, props = [], extra = {}) => J(who, x, y, z, o, props, t, extra);
const WAL = (hand = 1, rot) => ({ kind: 'wallet', hand, rot });
let TT = 0; const S_ = (d, fn) => { shot(TT, fn); TT += d; };
// 0 hook: luxury street, thief lifts the wallet from a gentleman's coat
S_(2, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 - 0.5, 1.55, 5.2], [TX0 - 0.6, 1.55, 5.45]), look: [TX0 - 1.15, 1.35, 7.3], fov: 44,
  actors: [P_('victim', TX0 - 0.7, 0.18, 7.1, { expr: 'smile', L: 'hang', R: 'hang', step: t * 5, stride: 10 }, t), TH(TX0 - 1.55, 0.18, 7.45, { expr: 'smug', L: 'hang', R: 'reach' }, t, [WAL(1)]),
    P_('ladyR', TX0 + 1.0, 0.18, 9.6, { expr: 'smile' }, t, [], { crop: true }), P_('gentG', TX0 - 3.2, 0.18, 9.8, { expr: 'calm' }, t, [], { crop: true })] }));
// 1 macro: 3D wallet half out of the pocket, gloved hand pinching it
S_(2, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 + 0.35, 1.12, 6.05], [TX0 + 0.33, 1.12, 6.2]), look: [TX0 + 0.25, 1.06, 7.0], fov: 40, minD: 0.3,
  pk: { wallet: { p: [TX0 + 0.24, 1.1 + Math.min(0.12, t * 0.15), 6.9], open: 0.05, ry: Math.PI / 2, rx: 0.2, s: 1.8 } },
  actors: [P_('victim', TX0, 0.18, 7.0, { expr: 'smile' }, t, [], { crop: true }), TH(TX0 + 0.62, 0.18, 7.2, { expr: 'smug', L: 'reach', R: 'hang' }, t, [], { crop: true })] }));
// 2 evening: drops the wallet into the red pillar box on the same luxury street
S_(2, (t, d) => ({ preset: 'pkeve', cam: push(t, d, [PBX - 1.0, 1.35, PBZ - 2.7], [PBX - 0.8, 1.35, PBZ - 2.4]), look: [PBX + 0.25, 1.25, PBZ], fov: 46,
  actors: [TH(PBX + 0.72, 0.18, PBZ - 0.25, { expr: 'wink', L: 'hang', R: 'reach' }, t, [WAL(1, 1.2)])] }));
// 3 top-down macro: the wallet comes back complete: coins, family photo, tram ticket, ID, spare key
S_(2, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX + 0.01, DY + 0.5, -0.4], [PKX + 0.01, DY + 0.45, -0.36]), look: [PKX, DY, -0.01], fov: 40, minD: 0.2,
  pk: { wallet: { p: [PKX, DY, 0.03], open: Math.PI }, photo: [PKX + 0.06, DY + 0.002, 0.135], photoR: 0.12, ticket: [PKX - 0.07, DY + 0.002, 0.13],
    coins: [[PKX - 0.05, DY, -0.075], [PKX - 0.022, DY, -0.088], [PKX + 0.004, DY, -0.072], [PKX - 0.036, DY + 0.0018, -0.07], [PKX + 0.035, DY, -0.085]],
    key: { p: [PKX + 0.05, DY + 0.002, -0.06], rz: 2.6 } }, actors: [] }));
// 4 note macro
S_(2, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX, DY + 0.32, -0.02], [PKX, DY + 0.29, -0.02]), look: [PKX, DY, 0.0], fov: 40, minD: 0.15, pk: { note: [PKX, DY + 0.002, 0.0], noteR: -0.06 }, actors: [] }));
// 5 thief at his desk writing the note
S_(2, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX - 0.3, 1.4, -1.7], [PKX - 0.2, 1.4, -1.5]), look: [PKX, 1.3, 0.4], fov: 46,
  pk: { wallet: { p: [PKX + 0.3, DY, 0.0], open: Math.PI, ry: 0.3 }, note: [PKX - 0.2, DY + 0.002, 0.05], noteR: 0.1 },
  actors: [TH(PKX, 0, 0.55, { expr: 'smug', L: 'belly', R: 'reach' }, t, [{ kind: 'card', hand: 1 }])] }));
// 6 newsboy at the kiosk
S_(2, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 - 9.3, 1.6, 5.0], [TX0 - 9.2, 1.6, 5.3]), look: [TX0 - 9.1, 1.5, 7.3], fov: 46,
  actors: [P_('newsboy', TX0 - 9.1, 0.18, 7.2, { expr: 'joy', L: 'lift', R: 'lift' }, t, [{ kind: 'paper', hand: 1 }]), P_('gentG', TX0 - 10.6, 0.18, 7.6, { expr: 'joy' }, t)] }));
// 7 police station: chief laughing at his desk, two officers
S_(2, (t, d) => ({ preset: 'pkpolice', cam: push(t, d, [PSX + 0.2, 1.4, 0.15], [PSX + 0.15, 1.4, 0.3]), look: [PSX, 1.4, 1.4], fov: 46,
  actors: [P_('chiefP', PSX - 0.05, 0, 1.6, { expr: 'joy', L: 'belly', R: { a: 60, e: 50 }, headTilt: 8 * Math.sin(t * 9) }, t), P_('copA', PSX - 0.72, 0, 0.95, { expr: 'joy', L: 'belly', R: 'hang' }, t), P_('copB', PSX + 0.75, 0, 0.95, { expr: 'joy', L: 'hang', R: 'belly' }, t)] }));
// 8 people stroll with wallets sticking out
S_(2, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 + 1.0, 1.55, 3.8], [TX0 + 0.7, 1.55, 3.9]), look: [TX0 - 0.6, 1.3, 7.6], fov: 48,
  actors: [P_('victim', TX0 - 0.2, 0.18, 7.3, { expr: 'smug', L: 'hang', R: 'hang' }, t, [WAL(0, 1.4)]), P_('ladyR', TX0 - 1.4, 0.18, 7.7, { expr: 'smile', L: 'hang', R: 'cheek' }, t, [WAL(0, 1.3)]), P_('gentG', TX0 - 2.7, 0.18, 8.0, { expr: 'smile', L: 'hang', R: 'hip' }, t, [WAL(0, 1.5)])] }));
// 9 chalkboard counter
S_(2, (t, d) => ({ preset: 'pkday', cam: push(t, d, [TX0 - 3.9, 0.95, 5.9], [TX0 - 3.8, 0.95, 6.1]), look: [TX0 - 3.2, 0.82, 7.4], fov: 44, minD: 0.6, pk: { chalk: 300 }, actors: [] }));
// 10 night: whole town under the moon, clock tower SUNDAY
S_(2, (t, d) => ({ preset: 'pknight', cam: push(t, d, [SBX + 2, 20, -22], [SBX + 1, 19, -18]), look: [SBX - 6, 12, 40], fov: 50, actors: [] }));
// 11 front door: the key turns in the lock
S_(2, (t, d) => ({ preset: 'pknight', cam: push(t, d, [HSX - 0.05, 1.35, HSZ - 0.85], [HSX + 0.05, 1.32, HSZ - 0.7]), look: [HSX + 0.42, 1.2, HSZ - 0.15], fov: 42, minD: 0.3,
  pk: { key2: { p: [HSX + 0.42, 1.22, HSZ - 0.2], rx: Math.min(1.5, t * 1.2), ry: Math.PI / 2, s: 1.6 } }, actors: [] }));
// 12 kitchen: candle, the note on the table
S_(2, (t, d) => ({ preset: 'pkkitchen', cam: push(t, d, [KTX - 0.3, 1.45, -1.6], [KTX - 0.2, 1.4, -1.3]), look: [KTX + 0.1, 1.15, 0.8], fov: 48, pk: { noteK: [KTX - 0.15, 0.845, 0.2] },
  actors: [P_('wife', KTX + 0.35, 0, 1.25, { expr: 'terror', L: 'cheek', R: 'reach' }, t, [{ kind: 'candle', hand: 1 }])] }));
// 13 soap macro with the key imprint + the copy
S_(2, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX + 0.02, DY + 0.25, -0.14], [PKX + 0.01, DY + 0.22, -0.12]), look: [PKX + 0.01, DY + 0.02, 0.0], fov: 40, minD: 0.15,
  pk: { soap: { p: [PKX - 0.02, DY, 0.0], imp: true, ry: 0.2 }, keyc: { p: [PKX + 0.07, DY + 0.002, 0.05], rz: 0.3 }, key: { p: [PKX + 0.06, DY + 0.002, -0.05], rz: -0.2 } }, actors: [] }));
// 14 the key wall
S_(2, (t, d) => ({ preset: 'pkhide', cam: push(t, d, [KWX - 0.4, 1.8, 0.6], [KWX - 0.3, 1.8, 0.9]), look: [KWX + 0.1, 2.0, 3.3], fov: 48,
  actors: [TH(KWX + 0.75, 0, 2.3, { expr: 'smug', L: 'hip', R: 'hang' }, t)] }));
// 15 coin macro: low 3/4 view across the golden coins next to the wallet
S_(2, (t, d) => ({ preset: 'pkdesk', cam: push(t, d, [PKX - 0.035, DY + 0.06, -0.15], [PKX - 0.03, DY + 0.055, -0.135]), look: [PKX - 0.015, DY + 0.004, -0.08], fov: 40, minD: 0.04,
  pk: { wallet: { p: [PKX, DY, 0.03], open: Math.PI }, coins: [[PKX - 0.05, DY, -0.075], [PKX - 0.022, DY, -0.088], [PKX + 0.004, DY, -0.072], [PKX - 0.036, DY + 0.0018, -0.07, 0.08, 0], [PKX + 0.03, DY, -0.09]], key: { p: [PKX + 0.05, DY + 0.002, -0.06], rz: 2.6 } }, actors: [] }));
export const TOTAL = Math.ceil(TT * FPS); const THUMB = {};
