const THUMB = { 5000: () => { const bx = 40, bz = 58, B = { x: LK + bx, y: 0.35, z: bz, ry: toC(bx, bz) + Math.PI * 0.85, rz: 0.08, rx: 0.03 }; const f = bp(B, -1.2, 0, 0);
  return { preset: 'lday', swirl: 1.5, spinRate: 2, foamK: 1, rig: { tb: 20, spin: 0, rz: 0.45, y: -38, ry: 0.9 }, barges: bargesAt(0.3).slice(0, 7), boat: { ...B, steer: 0.4, prop: 0 }, shake: 0, handheld: 0,
    cam: [LK + bx * 1.075, 6.5, bz * 1.075], look: [LK + bx * 0.25, -14, bz * 0.25], fov: 60, shadowExt: 60,
    emit: [{ p: [LK, -4, 0], v: [0, 7, 0], spread: [10, 3, 10], n: 120, life: 1.2, size: 3, box: [26, 2, 26] }, { p: bp(B, -2.5, 0, 0), v: [0, 2, 0], spread: [1.5, 1, 1.5], n: 30, life: 0.7, size: 0.7 }],
    actors: [inBoat(B, 'lFisher', -1.2, 0.1, { expr: 'terror', L: 'up', R: 'point', sweat: true, tilt: 6 }, 0.3, 0, 1.7), inBoat(B, 'lNephew', 0.9, -0.1, { expr: 'scream', L: 'cheek', R: 'cheek', sweat: true }, 0.3, 0, 1.5), hookT('THE LAKE', 'DRAINED INTO A HOLE', 1)] }; } };
