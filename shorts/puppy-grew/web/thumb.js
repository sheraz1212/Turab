const TH = (cam, look, fov, kid) => () => (at('Y'), { preset: 'ppYn', handheld: 0, nofit: true, pp: { eyes: 1 }, cam: X(cam), look: X(look), fov,
  an: [AN('wolf', -1.4, 0, 5.6, 0.45, 11, { pose: 'stand', hp: 0.9, hy: 0.5, jaw: 0.2 })],
  actors: [A('pKidP', kid[0], 0, kid[1], { expr: 'terror', L: 'up', R: 'cheek' }, 0.5, kid[2])] });
const THUMB = { 9000: TH([12.5, 1.4, 17], [-1.4, 7.6, 6], 64, [10.4, 15.6, 0.9]), 9001: TH([13, 1.6, 17.5], [-1.4, 8.2, 6], 68, [10.6, 15.8, 0.9]), 9002: TH([12.5, 1.4, 17], [-1.4, 7.6, 6], 64, [10.1, 15.1, 0.7]) };
