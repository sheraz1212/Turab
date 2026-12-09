const THUMB = { 5000: () => ({ preset: 'ngrave', rain: true, cam: [NG + 1.9, 1.35, 2.3], look: [NG + 0.2, 1.2, -1], fov: 52, nofit: true,
  actors: [A('dDan', NG + 1.05, 0.05, { expr: 'terror', L: 'cheek', R: 'cheek', sweat: true, tilt: -4 }, 0, { crop: true, props: [CASE] }),
    A('dFix', NG - 1.7, -3.2, { expr: 'smug', L: 'hip', R: { a: 125, e: 85 } }, 0, { crop: true, props: [CIG] }),
    A('dWife', NG - 2.5, -3.3, { expr: 'smug', L: 'hip', R: 'down' }, 0, { crop: true })] }) };
