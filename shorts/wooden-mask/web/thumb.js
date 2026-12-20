const THUMB = {
  9000: () => (at('S'), { preset: 'wmT', handheld: 0, nofit: true, wm: { conf: 1 }, cam: X([0.15, 1.85, 2.9]), look: X([0.15, 1.95, 0]), fov: 56,
    actors: [A(KID, 0.1, 0.3, 0.45, { expr: 'smile', mask: 'wood', mexpr: 'terror', spike: 1, L: 'head', R: 'head', lean: -0.06 }, 0.5, 0.05),
      A(MILO, 0.25, 1.35, -1.4, { expr: 'joy', mask: 'demon', wings: 1, flap: 0.05, L: 'fist', R: 'fist' }, 0.5, 0)] }),
};
