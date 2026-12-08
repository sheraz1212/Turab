const THUMB = { 5000: () => ({ preset: 'jschool', jet: { ...HOV(0.6, 6.4), x: JSY - 1.5, heat: 2, dust: 1.6 }, papers: 1.2, papersAt: [JSY, 0, 6],
  check: CHK(JSY + 0.85, 1.05, 14.75, { ry: -0.2, rz: 0.04, s: 1.05 }),
  cam: [JSY + 1.5, 0.75, 16.9], look: [JSY - 0.3, 3.4, 4], fov: 68, nofit: true,
  actors: [A('jJohn', JSY + 0.75, 14.45, { expr: 'shock', L: 'down', R: 'down', sweat: true, tilt: 3 }, 0, { crop: true })] }) };
