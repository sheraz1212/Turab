const THUMB = { 5000: () => ({ preset: 'gnight', cam: [WX + 0.4, 1.6, 3.9], look: [WX + 0.3, 1.55, 0.3], fov: 50, winOpen: 1, sill: 70, minD: 0.6,
  coins: [{ x: WX + 0.2, y: 1.45, z: 0.9, rx: 1.2, ry: 0.4 }, { x: WX + 0.05, y: 2.45, z: 0.8, rx: 0.4, rz: 0.9 }, { x: WX + 0.3, y: 2.2, z: 0.8, rx: 2.0 }, { x: WX + 1.05, y: 1.6, z: 1.1, rx: 0.9, rz: 0.3 }, { x: WX - 0.1, y: 1.95, z: 0.7, rx: 1.6, rz: 0.6 }],
  actors: [A('gBarlow', WX - 0.45, -0.55, { expr: 'wink', L: 'hip', R: 'point', headTilt: 6 }, 0.3, { crop: true }),
    A('gThief', WX + 0.68, 1.3, { expr: 'laugh', L: 'reach', R: 'up', headTilt: -8 }, 0.3, { crop: true, props: [sackP(1, 1.5)] }),
    twinkle(0.2, WX - 0.2, SY + 0.25, SZ + 0.1, 0.35), twinkle(0.5, WX + 0.25, SY + 0.22, SZ + 0.1, 0.3), twinkle(0.1, WX + 0.6, 2.0, 1.0, 0.3)] }) };
