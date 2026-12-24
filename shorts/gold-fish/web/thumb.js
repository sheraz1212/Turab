const TG = (cam, look, fov) => () => (at('H'), { preset: 'gfH', handheld: 0, nofit: true, cam: X(cam), look: X(look), fov, gf: { row: ROW, speed: SPD, gulls: [0, 6, 10, 6], spl: [] },
  fish: [FI('g', 0.45, 1.62, 16.0, 1.3, 0.62, -0.5, 0.25)],
  actors: [A(GSAM, -0.12, 0, 15.3, { expr: 'joy', L: 'reach', R: 'up', props: ['gfish'] }, 0.5, 0.15),
    A(GREX, 0.95, 0, 14.4, { expr: 'shock', L: 'cheek', R: 'point', props: ['watch2'] }, 0.5, -0.35)] });
const THUMB = { 9000: TG([0.35, 1.2, 17.7], [0.35, 1.45, 14.6], 60), 9001: TG([0.45, 0.95, 18.0], [0.38, 1.5, 14.6], 64) };
