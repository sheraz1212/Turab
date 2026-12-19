const THUMB = {
  5001: () => { at('V'); return { preset: 'nkVT', handheld: 0, nofit: true, minD: 0.5, vig: 0.08, ...{ cam: X([0.25, 1.35, 4.3]), look: X([0, 1.55, 1.5]) }, fov: 50,
    actors: [A(MAD, 0, 0, 1.5, { expr: 'angry', mouth: 'O', collar: 1, L: 'fist', R: 'up' }, 0.4, 0.1)] }; },
};
