const THUMB = {};
const _th = (k, cam, look, fov, z) => { THUMB[k] = () => { const t = 0.5; return { preset: 'ocDawn', oc: { sea: 0.15, edge: 500 }, nofit: true, cam, look, fov,
  actors: [MI(cam[0] + 0.55, 0, z, { expr: 'shock', L: 'belly', R: 'point' }, t, { props: SAT }), GP(cam[0] - 0.55, 0, z - 0.4, { expr: 'shock', L: 'up', R: 'up' }, t),
    ...RAILF(OQX - 40, OQX + 40, 70, 3, t, { exprs: ['shock', 'joy'], R: 'point' }), onLad(0, 6, 'oT1', { expr: 'joy' }, t), onLad(1, 14, 'oT7', { expr: 'joy' }, t), onLad(-1, 10, 'oT3', { expr: 'joy' }, t)] }; }; };
_th(9080, [OQX + 1, 1.1, 75], [OQX + 1, 9, 0], 58, 71.2);
_th(9081, [OQX + 1, 1.0, 95], [OQX + 1, 12, 0], 52, 91.0);
_th(9082, [OQX + 1, 1.2, 60], [OQX + 1, 10, 0], 62, 56.3);
