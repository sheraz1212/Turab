const TH = (pose) => () => (at('P'), { preset: 'fsP', handheld: 0, nofit: true, cam: X(ML('P', -0.4, 3.0, 1.5)), look: X(ML('P', -0.3, 0, 1.45)), fov: 56,
  actors: [A(RICHF, ML('P', -0.62, 1.1, 0)[0], 0, ML('P', -0.62, 1.1, 0)[2], { expr: 'terror', hmask: '@fSam:terror', hmR: [0, 0, 0], ...pose }, 0.5, MIR.P[2] + 0.35),
    A(RICH, ML('P', 0.1, -0.8, 0)[0], 0, ML('P', 0.1, -0.8, 0)[2], { expr: 'smug', L: 'wave', R: 'down' }, 0.5, MIR.P[2] - 0.15)] });
const THUMB = { 9000: TH({ L: 'reach', R: 'head' }), 9001: TH({ L: 'up', R: 'head' }), 9002: TH({ L: 'down', R: 'head' }) };
