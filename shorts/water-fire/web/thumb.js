const THUMB = {
  5001: () => { const c = [-60, 120], a = 0.55, gt = 1.3, d = 3.8, y = wfH(c[0], c[1]); const fb = fbArc(c[0] - 30, c[1] - 40, c[0] + 10, c[1] - 10, 0.55, 5, 14);
    return { preset: 'wfRed', sat: 1.35, wf: BASE(1, { fb: [fb] }), nofit: true, minD: 0.5,
    cam: [WFX + c[0] + Math.sin(a) * d, y + 0.9, c[1] + Math.cos(a) * d], look: [WFX + c[0], y + 1.6, c[1]], fov: 50,
    actors: [A('fkid', c[0], c[1], { expr: 'angry', mouth: 'grin', L: 'up', R: 'up', props: ['flame', 'flame2'] }, gt, a + 0.3)] }; },
  5002: () => { const c = [62, 120], a = -0.5, gt = 1.3, d = 3.8, y = wfH(c[0], c[1]);
    return { preset: 'wfDay', sat: 1.35, wf: BASE(1, { rain: [WFX + c[0], y, c[1], 1.4], sky: 0, wv: [[c[0] + 6, y - 1, c[1] - 22, 12, -Math.PI / 2 + 0.5]] }), nofit: true, minD: 0.5, key: 1.6,
    cam: [WFX + c[0] + Math.sin(a) * d, y + 0.9, c[1] + Math.cos(a) * d], look: [WFX + c[0], y + 1.6, c[1]], fov: 50,
    actors: [A('wkid', c[0], c[1], { expr: 'angry', mouth: 'grin', L: 'up', R: 'up', props: ['orb', 'orb2'] }, gt, a - 0.3)] }; },
};
