// 5 THINGS I WISH I KNEW BEFORE MARRYING A MILLIONAIRE — vertical, 57.3 s. Fiction. Vanessa narrates (first person).
const MST = 70000, MEX = 71000, MHL = 72000, QKX = 111000, VB = 116000;
const A = (who, x, z, o, t, e = {}) => J(who, x, e.y ?? 0, z, o, e.props || [], t, e);
const lip = (gt, e, closed = 'dash') => { const v = LIP[Math.round(gt * 30)]; return v === undefined ? T.withMouth(e, closed) : T.withMouth(e, [closed, 'o', 'O'][v]); };
const RD = ['#ffe0d8', '#ff4a3a', '#a81a10'], GLD = ['#fff6d0', '#ffd860', '#c89020'], WHT = ['#ffffff', '#e8ecf4', '#8a96aa'];
const zp = (t, f, a = 8, k = 4) => f + a * (1 - eo(t * k));
const V = (who, x, z, o, t, e) => A(who, x, z, { L: 'down', R: 'down', ...o }, t, e);
const VN = (x, z, o, t, e) => V('vVan', x, z, o, t, e), HR = (x, z, o, t, e) => V('vHar', x, z, o, t, e), SN = (x, z, o, t, e) => V('vSon', x, z, o, t, e), DT = (x, z, o, t, e) => V('aOff', x, z, o, t, e);
const NUM = (n, t) => popA('#' + n, t, -0.3, GLD);
// hall (night, police): Vanessa centre, detective right, officer left; cuffs at her wrists
const HV = { x: MHL - 0.2, z: 1.0 };
const CUFF = (o = {}) => ({ x: HV.x, y: 1.02, z: HV.z + 0.12, s: 1.15, ...o });
const VC = (t, o = {}) => VN(HV.x, HV.z, { expr: 'terror', L: 'belly', R: 'belly', sweat: 1, ...o }, t);
// study desk
const PRN = (o = {}) => ({ x: MST - 0.25, y: 0.842, z: -0.8, rx: -Math.PI / 2, rz: 0.1, s: 1, ...o });
const BEACH = (t, o = {}) => V('vHarB', VB - 0.4, 1.2, { expr: 'smug', R: 'up', shades: true, ...o }, t, { props: [{ kind: 'flute', hand: 1, s: 1.6 }] });

// ================= HOOK: handcuffs in the mansion, he's on a beach =================
shot(0.0, (t, d) => ({ preset: 'vhall', vpolice: true, vcuffs: CUFF({ y: 1.18, z: HV.z + 0.16, s: 1.5, rx: 0.5 }),
  cam: [HV.x, 1.38, HV.z + 2.3], look: [HV.x, 1.38, HV.z], fov: 46, nofit: true, minD: 0.3,
  actors: [VC(0, { expr: 'terror', tears: 2, sweat: 1, L: 'belly', R: 'belly' })] }));
shot(1.0, (t, d) => ({ preset: 'vbeach', cam: [VB - 0.3, 1.45, 3.3], look: [VB - 0.3, 1.45, 0], fov: 46, nofit: true, minD: 0.3, actors: [BEACH(0, { shades: false, expr: 'smug' })] }));
