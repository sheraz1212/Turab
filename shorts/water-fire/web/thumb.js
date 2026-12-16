const THUMB = {
  5001: () => { const c = [-60, 120], a = 0.35, gt = 1.3, d = 3.5, y = wfH(c[0], c[1]);
    return { preset: 'wfTh', wf: BASE(1, { sky: 0 }), nofit: true, minD: 0.5,
    cam: [WFX + c[0] + Math.sin(a) * d, y + 1.2, c[1] + Math.cos(a) * d], look: [WFX + c[0], y + 1.4, c[1]], fov: 50,
    actors: [A('fkid', c[0], c[1], { expr: 'angry', mouth: 'grin', R: 'down', L: 'up', props: ['flame2'] }, gt, a)] }; },
  5002: () => { const c = [62, 120], a = -0.35, gt = 1.3, d = 3.5, y = wfH(c[0], c[1]);
    return { preset: 'wfTh', wf: BASE(1, { rain: [WFX + c[0], y, c[1], 1.4], sky: 0 }), nofit: true, minD: 0.5,
    cam: [WFX + c[0] + Math.sin(a) * d, y + 1.2, c[1] + Math.cos(a) * d], look: [WFX + c[0], y + 1.4, c[1]], fov: 50,
    actors: [A('wkid', c[0], c[1], { expr: 'angry', mouth: 'grin', L: 'down', R: 'up', props: ['orb'] }, gt, a)] }; },
};
