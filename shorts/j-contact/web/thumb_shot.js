  actors: [A('jRyanP', AP + 0.45, -1.1, { expr: t > 0.8 ? 'smug' : 'stern', L: 'down', R: 'down' }, t)] }));
// THUMB
shot(63.0, (t, d) => ({ preset: 'qst', cam: [QSX - 0.6, 1.4, 8.8], look: [QSX - 0.6, 1.45, -3], fov: 58, nofit: true,
  actors: [LI(QSX - 1.85, -2.6, { expr: 'smug', L: 'down', R: 'hip', headTilt: -10 }, 0.5), JK(QSX - 1.38, -2.7, { expr: 'smug', L: 'reach', R: 'belly', headTilt: 8 }, 0.5, { props: [{ kind: 'purse', hand: 1, s: 1.7 }] }),
    RY(QSX - 0.15, 5.7, { expr: 'shock', L: 'cheek', R: 'cheek', sweat: 1 }, 0.5)] }));
