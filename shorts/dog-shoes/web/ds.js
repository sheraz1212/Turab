// ===== WHY DID THE DOG STEAL EVERY SHOE: shoes, Biscuit's mouth prop, the shoe wall =====
Object.assign(B3OUT, {
  dKid: { kind: 'puffer', top: '#e8a020', pants: '#2a3048', skin: '#f2c8a0', hair: '#5a3218', hairStyle: 'messy', freckles: 1, blush: 1, shoeCol: '#2a6ad8' },
  dKidP: { kind: 'jacket', top: '#2a5ad8', shirt: '#2a5ad8', pants: '#2a5ad8', skin: '#f2c8a0', hair: '#5a3218', hairStyle: 'messy', freckles: 1, blush: 1, shoeCol: '#e8e2d8' },
  dGrant: { kind: 'jacket', top: '#3a6a2a', shirt: '#e8dcc0', pants: '#4a3a2a', skin: '#e8b48e', hair: '#6a3a1a', hairStyle: 'bald', beard: '#6a3a1a', must: '#6a3a1a', shoeCol: '#e8e2d8' },
  dLopez: { kind: 'gown', top: '#d83a6a', skirt: '#b82a5a', trim: '#f8e0ea', skin: '#b87850', hair: '#1a1210', hairStyle: 'curly', lips: 1, shoeCol: '#e8a0c0' },
  dMay: { kind: 'coat', top: '#a81e24', trim: '#f0c040', shirt: '#f4ead8', tie: '#f0c040', pants: '#2a1a14', skin: '#f6d0b0', hair: '#eeeef2', beard: '#f4f4f6', must: '#f4f4f6', cuffs: 4, hat: 'top', hatCol: '#1a1a1e', shoeCol: '#0e0e12' },
  dMan2: { kind: 'jacket', top: '#6a3a8a', shirt: '#f4ead8', pants: '#2a2a3a', skin: '#5a3a24', hair: '#0e0a08', hairStyle: 'curly', must: '#0e0a08', shoeCol: '#2a1a10' },
  dWom2: { kind: 'sweater', top: '#2a9a8a', pants: '#3a3048', skin: '#ffe0c8', hair: '#e8c040', hairStyle: 'long', lips: 1, shoeCol: '#3a2414' },
});
PPK.bisc = { ...PPK.dog, fur: '#a8642a', belly: '#f8eedc', eye: '#3a1e0a', head: 1.4, leg: 0.78, collar: '#2a6ad8' };
// one floppy ear: after building, the right ear stands up

const dsM = (c, r = 0.35, cc = 1) => wPh({ color: c, roughness: r, clearcoat: cc });
const DSMAT = { brown: dsM('#7a4422', 0.5, 0.6), brownD: dsM('#3a2010', 0.6, 0.3), sole: dsM('#2a1a12', 0.7, 0.1), black: dsM('#0e0e14', 0.15, 1), white: dsM('#f4f2ee', 0.5, 0.4), red: dsM('#d0222a', 0.2, 1), pink: wPh({ color: '#f6a0c4', roughness: 0.95, clearcoat: 0 }), pinkD: dsM('#e0709a', 0.8, 0), yellow: dsM('#f4c41c', 0.2, 1), lace: dsM('#f0e8d8', 0.6, 0), gold: dsM('#f0c040', 0.2, 1), blue: dsM('#2a6ad8', 0.4, 0.6), green: dsM('#2a8a4a', 0.3, 0.8) };
const dsSph = (m, x, y, z, sx, sy, sz, g) => { const s = wA(new THREE.SphereGeometry(1, 20, 14), m, x, y, z, g); s.scale.set(sx, sy, sz); return s; };
const DSSHOE = {
  boot: (g) => { wA(box(0.1, 0.03, 0.29), DSMAT.sole, 0, 0.015, 0.0, g); dsSph(DSMAT.brown, 0, 0.055, 0.04, 0.052, 0.045, 0.11, g); wA(cyl(0.056, 0.06, 0.2, 16), DSMAT.brown, 0, 0.13, -0.07, g); wA(cyl(0.06, 0.06, 0.02, 16), DSMAT.brownD, 0, 0.23, -0.07, g); for (let k = 0; k < 4; k++) wA(box(0.07, 0.008, 0.01), DSMAT.lace, 0, 0.09 + k * 0.03, -0.02 - k * 0.005, g); },
  slipper: (g) => { wA(box(0.1, 0.025, 0.27), DSMAT.pinkD, 0, 0.012, 0, g); dsSph(DSMAT.pink, 0, 0.04, 0.05, 0.056, 0.04, 0.09, g); dsSph(DSMAT.pink, 0, 0.09, 0.08, 0.035, 0.035, 0.035, g); dsSph(DSMAT.white, 0, 0.03, -0.08, 0.05, 0.012, 0.06, g); },
  dress: (g) => { wA(box(0.09, 0.02, 0.28), DSMAT.sole, 0, 0.01, 0, g); dsSph(DSMAT.black, 0, 0.045, 0.02, 0.048, 0.04, 0.135, g); wA(box(0.06, 0.04, 0.05), DSMAT.sole, 0, 0.02, -0.11, g); wA(box(0.05, 0.01, 0.06), DSMAT.gold, 0, 0.08, 0.03, g); },
  sneaker: (g) => { wA(box(0.1, 0.04, 0.28), DSMAT.white, 0, 0.02, 0, g); dsSph(DSMAT.white, 0, 0.06, 0.01, 0.052, 0.045, 0.13, g); for (const s of [-1, 1]) { const st = wA(box(0.004, 0.025, 0.12), DSMAT.red, s * 0.05, 0.065, 0.0, g); st.rotation.x = -0.4; } for (let k = 0; k < 3; k++) wA(box(0.06, 0.008, 0.01), DSMAT.red, 0, 0.1 - k * 0.005, 0.04 - k * 0.025, g); },
  heel: (g) => { dsSph(DSMAT.red, 0, 0.06, 0.06, 0.042, 0.03, 0.08, g); const b = wA(box(0.07, 0.012, 0.16), DSMAT.red, 0, 0.08, -0.04, g); b.rotation.x = -0.45; wA(cyl(0.01, 0.006, 0.12, 8), DSMAT.black, 0, 0.06, -0.11, g); },
  rain: (g) => { wA(box(0.1, 0.03, 0.28), DSMAT.sole, 0, 0.015, 0, g); dsSph(DSMAT.yellow, 0, 0.055, 0.04, 0.052, 0.045, 0.11, g); wA(cyl(0.06, 0.062, 0.24, 16), DSMAT.yellow, 0, 0.15, -0.07, g); },
  bootG: (g) => { wA(box(0.1, 0.03, 0.29), DSMAT.sole, 0, 0.015, 0.0, g); dsSph(DSMAT.green, 0, 0.055, 0.04, 0.052, 0.045, 0.11, g); wA(cyl(0.056, 0.06, 0.18, 16), DSMAT.green, 0, 0.12, -0.07, g); },
  sneakB: (g) => { wA(box(0.1, 0.04, 0.28), DSMAT.white, 0, 0.02, 0, g); dsSph(DSMAT.blue, 0, 0.06, 0.01, 0.052, 0.045, 0.13, g); },
};
const DSTYPES = Object.keys(DSSHOE);
const dsShoe = (t) => { const g = new THREE.Group(); DSSHOE[t](g); return g; };
const DSPOOL = {}; const DSG = new THREE.Group(); scene.add(DSG);
const dsGet = (t, i) => { const P = DSPOOL[t] || (DSPOOL[t] = []); while (P.length <= i) { const s = dsShoe(t); DSG.add(s); P.push(s); } return P[i]; };
// the shoe wall at the forest edge (F set)
const DSLINE = new THREE.Group(); WMSET.F.add(DSLINE); { const seq = ['boot', 'boot', 'slipper', 'slipper', 'dress', 'sneaker', 'heel', 'rain', 'bootG', 'sneakB', 'dress', 'boot', 'heel', 'slipper', 'sneaker', 'rain', 'bootG', 'sneakB', 'boot', 'dress', 'heel', 'sneaker', 'slipper', 'rain', 'bootG', 'boot', 'sneakB', 'dress', 'heel', 'sneaker', 'boot', 'slipper', 'rain', 'dress'];
  seq.forEach((t, i) => { const s = dsShoe(t); const x = -8.5 + i * 0.52; s.position.set(x, 0, -0.6 + Math.sin(i * 1.7) * 0.06); s.rotation.y = Math.PI + Math.sin(i * 2.3) * 0.12; s.scale.setScalar(1.25); DSLINE.add(s); }); }
let DSMOON = null; WMSET.F.children.forEach((c) => { if (c.geometry && c.geometry.type === 'CircleGeometry' && c.scale.x === 9) DSMOON = c; });
const dsUpdate = (S, t) => {
  for (const k in DSPOOL) DSPOOL[k].forEach((s) => (s.visible = false));
  const cnt = {}; (S.shoes || []).forEach((a) => { const [ty, x, y, z, ry = 0, s = 1, rx = 0, rz = 0] = a; const i = cnt[ty] || 0; cnt[ty] = i + 1; const m = dsGet(ty, i); m.visible = true; m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.setScalar(s); });
  const D = S.ds || {}; if (typeof dsRocks === 'function') dsRocks(S); DSLINE.visible = !!D.line; if (DSMOON) DSMOON.visible = D.moon ?? true;
  const c2 = {}; (S.an || []).forEach((a) => { const i = c2[a.k] || 0; c2[a.k] = i + 1; const U = ppGet(a.k, i);
    if (U.K === PPK.bisc && !U.oneEar) { U.oneEar = 1; const e = U.ears[1]; if (e) { e.EG.rotation.z = 2.75; e.EG.position.y = 0.1; } }
    if (!U.MOUTH) { U.MOUTH = {}; }
    for (const k in U.MOUTH) U.MOUTH[k].visible = false;
    if (a.shoe) { let m = U.MOUTH[a.shoe]; if (!m) { m = dsShoe(a.shoe); m.position.set(0.0, -0.02, 0.17); m.rotation.set(0, Math.PI / 2, 0); m.scale.setScalar(0.85); U.JW.add(m); U.MOUTH[a.shoe] = m; } m.visible = true; } });
};
Object.assign(PRESET, {
  dsF: wmP({ hemi: ['#8a9ce0', '#262640', 1.8], key: ['#e8eeff', 1.9], sun: [0.3, 0.7, 0.65], env: WME.night, wmsky: 'night', zones: ['wm', 'wmF', 'fx'] }),
  dsFr: wmP({ hemi: ['#8a9ce0', '#262640', 1.9], key: ['#eef2ff', 2.0], sun: [0.3, 0.7, -0.65], env: WME.night, wmsky: 'night', zones: ['wm', 'wmF', 'fx'] }),
  dsFd: wmP({ hemi: ['#d8e8ff', '#7a6a4a', 1.45], key: ['#fff2dc', 2.7], sun: [0.45, 0.85, 0.65], env: WME.day, wmsky: 'day', zones: ['wm', 'wmF', 'fx'] }),
});
const DSROCKS = WMSET.F.children.filter((c) => c.geometry && c.geometry.type === 'SphereGeometry' && c.scale.x >= 2.3 && c.scale.x < 4);
DSROCKS.forEach((r) => (r.userData.s0 = r.scale.clone()));
const dsRocks = (S) => { const v = (S.ds || {}).rocks ?? true; DSROCKS.forEach((r) => { if (v) r.scale.copy(r.userData.s0); else r.scale.setScalar(0.0001); }); };
