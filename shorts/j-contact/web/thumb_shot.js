  actors: [A('jRyanP', AP + 0.45, -1.1, { expr: t > 0.8 ? 'smug' : 'stern', L: 'down', R: 'down' }, t)] }));
// THUMB
shot(63.0, (t, d) => ({ preset: 'qst', cam: [QSX - 0.6, 1.4, 8.8], look: [QSX - 0.6, 1.45, -3], fov: 58, nofit: true,
  actors: [LI(QSX - 1.55, -2.6, { expr: 'smug', L: 'down', R: 'hip' }, 0.5), JK(QSX - 1.0, -2.7, { expr: 'smug', L: 'reach', R: 'hip' }, 0.5),
    RY(QSX - 0.15, 5.7, { expr: 'shock', L: 'cheek', R: 'cheek', sweat: 1 }, 0.5)] }));
