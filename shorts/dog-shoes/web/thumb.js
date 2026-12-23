const TD = (cam, look, fov, pre) => () => (at('Y'), { preset: pre, handheld: 0, nofit: true, cam: X(cam), look: X(look), fov,
  an: [BIS(-0.1, 0, 8.5, 0.75, { pose: 'stand', shoe: 'boot', jaw: 0.25, tailUp: 1, wag: 1, hy: -0.1 })],
  shoes: [SHO('sneaker', 0.55, 0, 8.6, 0.6), SHO('slipper', -0.6, 0, 8.7, -0.4), SHO('heel', 0.3, 0, 9.0, 2.2), SHO('rain', -0.35, 0, 9.1, 1.0)],
  actors: [A(GRANT, -0.95, 0, 6.2, { expr: 'angry', L: 'fist', R: 'point' }, 0.5, 0.2), A(MAY, 0.15, 0, 5.9, { expr: 'angry', L: 'hip', R: 'point' }, 0.5, 0),
    A(LOPEZ, 1.0, 0, 6.2, { expr: 'shock', L: 'cheek', R: 'cheek' }, 0.5, -0.25)] });
const THUMB = { 9000: TD([0, 0.8, 10.7], [0, 1.25, 6.5], 64, 'ppYnT'), 9001: TD([0.3, 0.7, 10.5], [0, 1.25, 6.5], 64, 'ppYnT2') };
