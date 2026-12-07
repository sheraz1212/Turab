const THUMB = { 5000: () => {
  const arc = Array.from({ length: 34 }, (_, i) => { const sd = i % 2 ? 1 : -1, ph = ((i >> 1) + 0.5) / 17; return nb(-0.1 - ph * 0.75 + sd * 0.06, 0.62 + Math.sin(ph * 2.6) * 0.5 - ph * 0.25 + sd * 0.05, 0.05 + ph * 0.3, { rx: -0.5 + Math.sin(i * 1.3) * 0.5, ry: sd * 0.5, rz: sd * (0.3 + ph * 1.2), s: 1.25 }); });
  const spill = Array.from({ length: 12 }, (_, i) => { const sd = i % 2 ? 1 : -1, ph = (i >> 1) / 5; return nb(sd * (0.05 + ph * 0.38), 0.11 - ph * 0.1, 0.36 + ph * 0.25, { rx: -1.35 + Math.sin(i) * 0.2, ry: sd * 0.3, rz: sd * ph * 0.6, s: 1.2 }); });
  const pile = Array.from({ length: 10 }, (_, i) => nb((i - 4.5) * 0.1, 0.004 + i * 0.002, 0.6 + (i % 3) * 0.07, { rx: -Math.PI / 2, rz: (i - 4.5) * 0.3, s: 1.2 }));
  return { preset: 'mstudy', mbox: BOX({ drawer: 0.75, glow: 0.3, needle: 1.3, pilot: 2.5 }), notes: [...arc, ...spill, ...pile],
    stacks: [{ x: BX - 0.68, y: BY, z: BZ + 0.32, h: 0.18, ry: -0.3 }, { x: BX - 0.66, y: BY + 0.18, z: BZ + 0.3, h: 0.1, ry: -0.1 }],
    cam: [BX + 0.3, BY + 0.45, 1.5], look: [BX + 0.3, BY + 0.6, BZ + 0.2], fov: 56, minD: 0.4,
    actors: [A('mLustig', BX + 0.6, BZ + 0.6, { expr: 'shock', L: 'point', R: 'cheek', sweat: true, tilt: -6 }, 0, { crop: true, y: 0, s: 1.1 })] }; } };
