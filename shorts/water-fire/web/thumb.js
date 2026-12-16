const THUMB = {
  5001: () => { const c = [-60, 120], a = 0.55, gt = 1.3, d = 4.3; return { preset: 'wfDay', sat: 1.3, wf: BASE(1), nofit: true, minD: 0.5,
    cam: [WFX + c[0] + Math.sin(a) * d, wfH(c[0], c[1]) + 0.95, c[1] + Math.cos(a) * d], look: [WFX + c[0], wfH(c[0], c[1]) + 1.25, c[1]], fov: 44,
    actors: [A('fkid', c[0], c[1], { expr: 'angry', mouth: 'grin', L: 'up', R: 'up', props: ['flame', 'flame2'] }, gt, a + 0.35)] }; },
  5002: () => { const c = [62, 120], a = -0.5, gt = 1.3, d = 4.3, y = wfH(c[0], c[1]); return { preset: 'wfDay', sat: 1.3, wf: BASE(1, { rain: [WFX + c[0], y, c[1], 1.4], sky: 0 }), nofit: true, minD: 0.5, key: 1.6,
    cam: [WFX + c[0] + Math.sin(a) * d, y + 0.95, c[1] + Math.cos(a) * d], look: [WFX + c[0], y + 1.25, c[1]], fov: 44,
    actors: [A('wkid', c[0], c[1], { expr: 'angry', mouth: 'grin', L: 'up', R: 'up', props: ['orb', 'orb2'] }, gt, a - 0.35)] }; },
};
