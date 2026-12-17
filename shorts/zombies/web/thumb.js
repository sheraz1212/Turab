const THUMB = {
  5001: () => { const hx = STX - 11, gt = 0.42; return { preset: 'zbStreet', nofit: true, minD: 0.5, vig: 0.1, cam: [hx - 2.3, 1.0, 0.6], look: [hx + 0.5, 1.45, 0.6], fov: 54,
    actors: [A('leo', hx, 0, 0.6, { expr: 'terror', speed: 7, L: 'up', R: 'up' }, gt, -Math.PI / 2, HS),
      Z(0, hx + 0.75, 0, -0.2, gt, -Math.PI / 2 + 0.35, { speed: 5, lean: 0.25, expr: 'zombieO' }), Z(1, hx + 0.75, 0, 1.4, gt, -Math.PI / 2 - 0.35, { speed: 5, lean: 0.25, expr: 'zombieO' }),
      Z(2, hx + 2.6, 0, 0.6, gt, -Math.PI / 2, { speed: 5, expr: 'zombieO' }), Z(4, hx + 3.8, 0, -1.4, gt, -Math.PI / 2, { speed: 5 }), Z(5, hx + 4.0, 0, 2.7, gt, -Math.PI / 2, { speed: 5 })] }; },
};
