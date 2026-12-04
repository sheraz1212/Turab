const THUMB = { 5000: () => ({ preset: 'wsaloon', cam: [WI + 0.15, 1.65, 4.2], look: [WI + 0.05, 1.55, 1.9], fov: 48,
  actors: [A('wPeteM', WI + 0.05, 1.9, { expr: 'grit', L: { a: 95, e: 75 }, R: { a: 95, e: 75 }, headTilt: -3 }, 0.3, { crop: true, props: [colt(0, -1.7, 1.5), colt(1, 1.7, 1.5)] }),
    A('wSaloonB', WI + 1.2, -3.6, { expr: 'scream', L: 'up', R: 'up' }, 0.3, { y: -0.45, crop: true }), A('wGun', WI - 1.4, -3.3, { expr: 'terror', L: 'up', R: 'up' }, 0.3, { crop: true }), A('wGun', WI + 2.8, -3.3, { expr: 'scream', L: 'up', R: 'up' }, 0.3, { crop: true })] }) };
