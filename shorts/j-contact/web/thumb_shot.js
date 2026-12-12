  actors: [A('jRyanP', AP + 0.45, -1.1, { expr: t > 0.8 ? 'smug' : 'stern', L: 'down', R: 'down' }, t)] }));
// THUMB: Jake on one knee proposing to Lila, Ryan heartbroken in front
shot(63.0, (t, d) => ({ preset: 'qst', cam: [QSX - 0.6, 1.4, 8.8], look: [QSX - 0.6, 1.45, -3], fov: 58, nofit: true,
  actors: [LI(QSX - 2.0, -1.1, { expr: 'joy', L: 'cheek', R: 'cheek', blush: 1, headTilt: -8 }, 0.5), JK(QSX - 1.15, -0.3, { expr: 'smile', L: 'belly', R: 'down', headTilt: -10 }, 0.5, { y: -0.42, props: [{ kind: 'flowers', hand: 0, s: 2.6 }] }),
    RY(QSX - 0.15, 5.7, { expr: 'furycry', L: 'fist', R: 'fist', tears: 2, blush: 1 }, 0.5)] }));
