const TH = (cam, look, fov, kid, pre = 'ppY') => () => (at('Y'), { preset: pre, handheld: 0, nofit: true, pp: { eyes: 1 }, cam: X(cam), look: X(look), fov,
  an: [AN('wolf', -1.4, 0, 5.6, 0.45, 11, { pose: 'stand', hp: 0.9, hy: 0.5, jaw: 0.2 }), AN('pup', kid[0] + (kid[3] || 0), 0, kid[1] + (kid[4] || 0), 0.72, kid[5] || 0.8, { pose: 'sit', hp: -0.25, hy: 0.3, wag: 0.8 })],
  actors: [A('pKidP', kid[0], 0, kid[1], { expr: 'terror', L: 'up', R: 'cheek' }, 0.5, kid[2])] });
const THUMB = { 9000: TH([12.5, 1.4, 17], [-1.4, 7.6, 6], 64, [10.1, 15.1, 0.7, -1.6, -2.7, 0.8]), 9001: TH([12.5, 1.4, 17], [-1.4, 7.6, 6], 64, [10.1, 15.1, 0.7, -2.9, -1.0, 0.8]), 9002: TH([12.5, 1.4, 17], [-1.4, 7.6, 6], 64, [10.1, 15.1, 0.7, -1.2, -1.9, 0.7]) };
