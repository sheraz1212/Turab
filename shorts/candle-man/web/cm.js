// ===== THE CANDLE MAN: wax giant rig, church plaza (L), dining room (N), wax props, the mouth =====
Object.assign(B3OUT, {
  cmKid: { kind: 'sweater', top: '#f4c414', hstripe: '#141418', pants: '#111114', skin: '#f6d2b4', hair: '#f4cc3a', hairStyle: 'messy', blush: 1, shoeCol: '#1a1a1e' },
  cmDad: { kind: 'jacket', top: '#6a4428', shirt: '#f4f0e8', vest: '#a8c890', pants: '#141418', skin: '#f2c8a6', hair: '#1a1208', hairStyle: 'messy', stubble: 1, shoeCol: '#1a1210' },
  cmDadK: { kind: 'sweater', top: '#3a6a8a', hstripe: '#e8e0d0', pants: '#3a2a1a', skin: '#f2c8a6', hair: '#1a1208', hairStyle: 'messy', blush: 1, shoeCol: '#2a1a10' },
  cmNb: { kind: 'sweater', top: '#1e2a52', pants: '#141418', skin: '#e8b890', hair: '#5a3418', hairStyle: 'messy', shoeCol: '#1a1a1a' },
  cmTk: { kind: 'jacket', top: '#8a8a26', shirt: '#2a4a2a', pants: '#121216', skin: '#c89070', hair: '#3a2010', shoeCol: '#1a1a1a' },
  cmT1: { kind: 'jacket', top: '#c8201e', cuffs: 1, trim: '#ffffff', shirt: '#ffffff', pants: '#121216', skin: '#f2c8a6', hair: '#3a2010', shoeCol: '#f4f4f4' },
  cmT2: { kind: 'puffer', top: '#f06a1a', pants: '#121216', skin: '#8a5a3a', hair: '#0a0a0a', shoeCol: '#1a1a1a' },
  cmT3: { kind: 'sweater', top: '#2a4ad8', pants: '#4a3420', skin: '#f6d8c0', hair: '#0a0a0a', hairStyle: 'long', shoeCol: '#f4f4f4' },
  cmT4: { kind: 'sweater', top: '#f4c8d4', pants: '#121216', skin: '#f6d8c0', hair: '#3a1a2a', hairStyle: 'bun', lips: 1, shoeCol: '#1a1a1a' },
  cmT5: { kind: 'puffer', top: '#e8d040', pants: '#121216', skin: '#d8a880', hair: '#0a0a0a', scarf: '#c8281e', shoeCol: '#1a1a1a' },
  cmT6: { kind: 'coat', top: '#2a5a3a', trim: '#e8c060', shirt: '#f4f0e8', pants: '#2a2a32', skin: '#5a3a28', hair: '#0a0a0a', hat: 'beanie', hatCol: '#e8e8e8', shoeCol: '#1a1a1a' },
  cmT7: { kind: 'coat', top: '#5a4aa8', trim: '#e8c060', shirt: '#ffffff', pants: '#4a3020', skin: '#f6d8c0', hair: '#b8401a', hairStyle: 'long', shoeCol: '#2a1a10' },
  cmT8: { kind: 'coat', top: '#6a4a2a', trim: '#c8a040', shirt: '#f4f0e8', tie: '#8a1a1a', pants: '#3a2a1a', skin: '#e8b890', hair: '#eeeeee', must: '#eeeeee', glasses: 1, shoeCol: '#2a1a10' },
  cmT9: { kind: 'puffer', top: '#7a2a6a', pants: '#2a2a32', skin: '#a8704a', hair: '#2a1a10', hairStyle: 'curly', shoeCol: '#1a1a1a' },
});
const CMR = (s) => { let a = (s * 9301 + 49297) % 233280; return () => ((a = (a * 9301 + 49297) % 233280) / 233280); };
const cmPh = (c, r = 0.35, cc = 0.7, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: cc, clearcoatRoughness: 0.22, ...o });
const CMW = {
  wax: cmPh('#f4d498', 0.3, 0.85, { sheen: 0.8, sheenColor: new THREE.Color('#fff0c0'), emissive: '#9a5a14', emissiveIntensity: 0.3 }),
  wax2: cmPh('#e8c47e', 0.32, 0.85, { emissive: '#8a4a10', emissiveIntensity: 0.26 }),
  rod: cmPh('#d8a070', 0.3, 0.9, { emissive: '#4a2008', emissiveIntensity: 0.1 }),
  eye: cmPh('#060302', 0.18, 1), tear: cmPh('#2a1406', 0.2, 1), wick: cmPh('#141010', 0.6, 0.2),
  snow: XM.snow, metal: cmPh('#9aa4b0', 0.25, 1, { metalness: 0.85, envMapIntensity: 1.4 }), metalD: cmPh('#5a6470', 0.3, 1, { metalness: 0.8 }),
  wood: cmPh('#8a5a30', 0.45, 0.8), red: cmPh('#c81a1a', 0.25, 1), gum: cmPh('#7a1028', 0.3, 1), gum2: cmPh('#c84a6a', 0.3, 1), tooth: cmPh('#f6f0e2', 0.2, 1), mouthIn: new THREE.MeshBasicMaterial({ color: '#030104' }),
};
const cmFl = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false });
const CMF = { o: cmFl('#ff4a0a'), m: cmFl('#ff9a14'), i: cmFl('#ffe24a'), c: cmFl('#fffbe0') };
// teardrop flame (round bottom, pointy top)
const cmTearG = (() => { const pts = []; for (let i = 0; i <= 20; i++) { const k = i / 20; pts.push(new THREE.Vector2(Math.max(0.0001, Math.sin(Math.PI * Math.pow(k, 0.62)) * (1 - k * 0.2)), k)); } return new THREE.LatheGeometry(pts, 22); })();
const cmFlame = (s = 1) => { const F = new THREE.Group(); const L = [[CMF.o, 0.2, 0.46], [CMF.m, 0.15, 0.36], [CMF.i, 0.1, 0.26], [CMF.c, 0.05, 0.14]];
  L.forEach(([m, r, h], i) => { const f = new THREE.Mesh(cmTearG, m); f.scale.set(r * s, h * s, r * s); f.position.set(0, -0.02 * s + i * 0.008 * s, i * 0.012 * s); f.renderOrder = 4 + i; f.userData.ndSkip = true; F.add(f); });
  F.userData.k = 1; return F; };
// merge helper: list of [geo, x,y,z, sx,sy,sz, rx,ry,rz]
const cmMerge = (list, mat, parent, cast = true) => { const gs = list.map(([g, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0]) => { const q = g.index ? g.toNonIndexed() : g.clone(); const M = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)); q.applyMatrix4(M); const o = new THREE.BufferGeometry(); o.setAttribute('position', q.attributes.position); o.setAttribute('normal', q.attributes.normal); o.setAttribute('uv', q.attributes.uv); return o; });
  const m = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(gs), mat); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
const CG = { cap: (r, l) => new THREE.CapsuleGeometry(r, l, 4, 10), sph: new THREE.SphereGeometry(1, 16, 12), cyl: (a, b, h) => new THREE.CylinderGeometry(a, b, h, 20, 1) };
// drips hanging down a round surface (radius r around the y axis) between y0..y1
const cmDripL = (L, n, r, y0, y1, l0, l1, seed, th = 0.032, a0 = 0, a1 = 6.283) => { const rr = CMR(seed); for (let i = 0; i < n; i++) { const a = a0 + rr() * (a1 - a0), len = l0 + rr() * (l1 - l0), w = th * (0.7 + rr() * 0.6), y = y0 + rr() * (y1 - y0), c = Math.cos(a), s = Math.sin(a), R = r + w * 0.25;
  L.push([CG.cap(w, len), c * R, y - len / 2, s * R]); L.push([CG.sph, c * (R + w * 0.1), y - len - w * 0.2, s * (R + w * 0.1), w * 1.45, w * 1.6, w * 1.45]); } };
// long knobby hand (palm + 4 fingers in 3 segments + thumb). curl 0..1 via userData.segs
const cmHand = (parent, s = 1) => { const H = new THREE.Group(); parent.add(H); const segs = [];
  wA(new THREE.SphereGeometry(0.075 * s, 14, 10), CMW.wax, 0, -0.06 * s, 0, H).scale.set(1.05, 1.25, 0.55);
  for (let f = 0; f < 4; f++) { let g = new THREE.Group(); g.position.set((-0.055 + f * 0.037) * s, -0.14 * s, 0); g.rotation.z = (-0.18 + f * 0.12); H.add(g); const ls = [0.085, 0.065, 0.05].map((v) => v * (f === 0 || f === 3 ? 0.85 : 1));
    ls.forEach((l, k) => { wA(CG.cap(0.016 * s, l * s), CMW.wax, 0, -l * s / 2, 0, g); wA(new THREE.SphereGeometry(0.021 * s, 10, 8), CMW.wax2, 0, 0, 0, g); const n = new THREE.Group(); n.position.y = -l * s - 0.01 * s; g.add(n); segs.push([g, k]); g = n; }); }
  { let g = new THREE.Group(); g.position.set(-0.07 * s, -0.07 * s, 0.02 * s); g.rotation.set(0.3, 0, -0.9); H.add(g); [0.06, 0.05].forEach((l, k) => { wA(CG.cap(0.018 * s, l * s), CMW.wax, 0, -l * s / 2, 0, g); wA(new THREE.SphereGeometry(0.022 * s, 10, 8), CMW.wax2, 0, 0, 0, g); const n = new THREE.Group(); n.position.y = -l * s; g.add(n); segs.push([g, k + 4]); g = n; }); }
  H.userData.segs = segs; return H; };
const cmCurl = (H, c) => H.userData.segs.forEach(([g, k]) => { if (k >= 4) g.rotation.x = -c * 0.7; else g.rotation.x = -c * (k === 0 ? 0.9 : 1.2); });

// ---------- the Candle Man ----------
class CandleMan {
  constructor(seed = 1) { const R = this; R.root = new THREE.Group(); scene.add(R.root); R.root.visible = false;
    R.hips = new THREE.Group(); R.hips.position.y = 1.32; R.root.add(R.hips);
    cmMerge([[CG.sph, 0, 0, 0, 0.27, 0.2, 0.2]], CMW.wax, R.hips);
    R.spine = new THREE.Group(); R.hips.add(R.spine);
    // torso: lumpy lathe + drips + the orange drip rod down the chest + rib lumps
    const tp = []; for (let i = 0; i <= 14; i++) { const k = i / 14; tp.push(new THREE.Vector2(0.22 + 0.1 * Math.sin(Math.PI * (0.25 + k * 0.6)) + 0.018 * Math.sin(k * 23), 0.02 + k * 0.82)); }
    const TL = [[new THREE.LatheGeometry(tp, 22), 0, 0, 0, 1, 1, 0.78]]; cmDripL(TL, 22, 0.27, 0.6, 0.86, 0.08, 0.34, seed * 7, 0.05); cmDripL(TL, 12, 0.26, 0.25, 0.5, 0.06, 0.2, seed * 7 + 3, 0.04);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) TL.push([CG.sph, s * 0.13, 0.42 + k * 0.1, 0.21, 0.07, 0.035, 0.035]);
    TL.forEach((e) => { if (e[0] !== TL[0][0]) { e[3] *= 0.78; } }); cmMerge(TL, CMW.wax, R.spine);
    cmMerge([[CG.cap(0.04, 0.42), 0.01, 0.42, 0.235], [CG.sph, 0.01, 0.18, 0.24, 0.055, 0.065, 0.055], [CG.cap(0.03, 0.24), -0.1, 0.6, 0.22], [CG.sph, -0.1, 0.46, 0.225, 0.045, 0.055, 0.045]], CMW.rod, R.spine);
    // shoulders (collar lumps)
    cmMerge([[CG.sph, -0.32, 0.84, 0, 0.13, 0.12, 0.12], [CG.sph, 0.32, 0.84, 0, 0.13, 0.12, 0.12], [CG.cap(0.09, 0.5), 0, 0.88, 0, 1, 1, 1, 0, 0, Math.PI / 2]], CMW.wax, R.spine);
    R.neck = new THREE.Group(); R.neck.position.y = 0.9; R.spine.add(R.neck); cmMerge([[CG.cyl(0.07, 0.08, 0.16), 0, 0.06, 0]], CMW.wax2, R.neck);
    R.head = new THREE.Group(); R.head.position.y = 0.12; R.neck.add(R.head);
    // candle head: lumpy cylinder, melted crown rim, drips over the face
    const hp = []; for (let i = 0; i <= 12; i++) { const k = i / 12; hp.push(new THREE.Vector2(0.22 + 0.04 * k + 0.02 * Math.sin(k * Math.PI) + 0.01 * Math.sin(k * 17), k * 0.5)); } hp.push(new THREE.Vector2(0.21, 0.53)); hp.push(new THREE.Vector2(0.05, 0.47)); hp.push(new THREE.Vector2(0.0001, 0.46));
    const HL = [[new THREE.LatheGeometry(hp, 26), 0, 0, 0]]; const rr = CMR(seed * 31);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; HL.push([CG.sph, Math.cos(a) * 0.25, 0.5 + rr() * 0.04, Math.sin(a) * 0.25, 0.065 + rr() * 0.025, 0.06, 0.065]); }
    for (let i = 0; i < 6; i++) { const a = 0.6 + (i / 6) * 2.0 + rr() * 0.2; if (Math.abs(a - Math.PI / 2) < 0.35) continue; } // spacing
    cmDripL(HL, 16, 0.26, 0.48, 0.52, 0.08, 0.3, seed * 11, 0.045, 2.2, 7.2); cmDripL(HL, 5, 0.25, 0.48, 0.52, 0.05, 0.12, seed * 13, 0.04, 0.95, 2.2);
    cmMerge(HL, CMW.wax, R.head);
    // hollow black eyes with dark wax tears + small line mouth
    const EL = [], TE = [];
    for (const s of [-1, 1]) { EL.push([CG.sph, s * 0.1, 0.26, 0.205, 0.085, 0.11, 0.06]); TE.push([CG.cap(0.022, 0.12), s * 0.085, 0.13, 0.24], [CG.sph, s * 0.085, 0.06, 0.243, 0.032, 0.04, 0.03], [CG.cap(0.017, 0.06), s * 0.13, 0.16, 0.23], [CG.sph, s * 0.13, 0.12, 0.233, 0.024, 0.03, 0.022]); }
    EL.push([new THREE.BoxGeometry(1, 1, 1), 0, 0.07, 0.245, 0.08, 0.01, 0.012]);
    cmMerge(EL, CMW.eye, R.head, false); cmMerge(TE, CMW.tear, R.head, false);
    wA(new THREE.CylinderGeometry(0.014, 0.016, 0.12, 8), CMW.wick, 0, 0.52, 0, R.head);
    R.flame = cmFlame(1.3); R.flame.position.y = 0.51; R.head.add(R.flame);
    R.glow = glow(0, -99, 0, 2.2, '255,150,40', 0.75); R.glow.userData.zone = 'fx'; R.light = new THREE.PointLight('#ffb060', 0, 14, 1.4); scene.add(R.light);
    // arms: [shoulder, elbow, hand]
    R.arms = [-1, 1].map((s) => { const sh = new THREE.Group(); sh.position.set(s * 0.36, 0.84, 0); R.spine.add(sh);
      cmMerge([[CG.cap(0.082, 0.52), 0, -0.33, 0], [CG.sph, 0, -0.02, 0, 0.11, 0.11, 0.11], [CG.sph, 0.05 * s, -0.2, 0.04, 0.065, 0.1, 0.065], [CG.cap(0.032, 0.16), -0.05 * s, -0.27, 0.06], [CG.sph, -0.05 * s, -0.36, 0.064, 0.045, 0.052, 0.045]], CMW.wax, sh);
      const el = new THREE.Group(); el.position.y = -0.66; sh.add(el); cmMerge([[CG.sph, 0, 0, 0, 0.1, 0.1, 0.1], [CG.cap(0.068, 0.48), 0, -0.31, 0], [CG.sph, 0.03, -0.22, 0.04, 0.05, 0.08, 0.05], [CG.sph, 0, -0.6, 0, 0.075, 0.075, 0.075]], CMW.wax, el);
      const hand = cmHand(el, 1.35); hand.position.y = -0.62; return { s, sh, el, hand, on: true }; });
    R.legs = [-1, 1].map((s) => { const hp2 = new THREE.Group(); hp2.position.set(s * 0.12, -0.05, 0); R.hips.add(hp2);
      cmMerge([[CG.cap(0.1, 0.46), 0, -0.32, 0], [CG.sph, 0.04 * s, -0.18, 0.05, 0.08, 0.12, 0.08], [CG.cap(0.025, 0.16), 0.06 * s, -0.3, 0.05], [CG.sph, 0.06 * s, -0.4, 0.06, 0.034, 0.04, 0.034]], CMW.wax, hp2);
      const kn = new THREE.Group(); kn.position.y = -0.64; hp2.add(kn); cmMerge([[CG.sph, 0, 0, 0, 0.12, 0.12, 0.12], [CG.cap(0.085, 0.44), 0, -0.3, 0], [CG.sph, 0.03 * s, -0.25, 0.06, 0.05, 0.09, 0.05], [CG.sph, 0, -0.6, 0.06, 0.12, 0.07, 0.17], [CG.sph, 0.05 * s, -0.62, 0.15, 0.06, 0.04, 0.07], [CG.sph, -0.04 * s, -0.63, 0.14, 0.05, 0.035, 0.07], [CG.sph, 0, -0.64, -0.03, 0.08, 0.03, 0.08]], CMW.wax, kn);
      return { s, hp: hp2, kn }; });
    // broken arm stubs (shown when arms are off)
    R.stub = cmMerge([[CG.sph, -0.31, 0.8, 0, 0.09, 0.11, 0.09], [CG.sph, 0.31, 0.8, 0, 0.09, 0.11, 0.09], [CG.cap(0.02, 0.12), -0.33, 0.66, 0.02], [CG.cap(0.02, 0.1), 0.33, 0.68, 0.02]], CMW.wax2, R.spine); R.stub.visible = false;
    R.root.traverse((m) => { if (m.isMesh && !m.userData.ndSkip) m.userData.ink = 1; });
  }
  // a = [raise, fwd, elbow, elbowFwd]
  arm(i, a) { const A = this.arms[i], s = A.s; A.sh.rotation.set(a[1], 0, s * a[0]); A.el.rotation.set(a[3] || 0, 0, s * a[2]); }
  pose(o, t) { const R = this, ph = (o.ph ?? t * 1.2) * Math.PI * 2, P = o.pose || 'stand';
    R.hips.position.set(0, 1.32, 0); R.hips.rotation.set(0, 0, 0); R.spine.rotation.set(0, 0, 0); R.neck.rotation.set(0, 0, 0); R.head.rotation.set(0, 0, 0);
    const cup = [2.5, 0.28, 1.72, 0.1], hang = [0.12, 0.04, 0.05, -0.15]; let aR = cup, aL = hang, lg = [[0, 0], [0, 0]];
    const breathe = Math.sin(t * 2.2) * 0.025; R.spine.rotation.x = 0.06 + breathe; R.head.rotation.z = Math.sin(t * 0.9) * 0.05;
    if (P === 'walk' || P === 'run') { const run = P === 'run', A = run ? 0.75 : 0.42; lg = [[Math.sin(ph) * A, Math.max(0, -Math.cos(ph)) * (run ? 1.3 : 0.7) + 0.05], [Math.sin(ph + Math.PI) * A, Math.max(0, -Math.cos(ph + Math.PI)) * (run ? 1.3 : 0.7) + 0.05]];
      R.hips.position.y = 1.32 - (run ? 0.12 : 0.04) + Math.abs(Math.sin(ph)) * (run ? 0.08 : 0.04); R.spine.rotation.x = run ? 0.42 : 0.12; R.hips.rotation.y = Math.sin(ph) * 0.12; aL = [0.15, -Math.sin(ph) * (run ? 0.9 : 0.45), 0.1, -0.35]; R.head.rotation.x = run ? -0.3 : -0.05; }
    if (P === 'reach' || P === 'grab') { aL = [0.25, -1.35, 0.1, -0.3]; R.spine.rotation.x = 0.28; R.head.rotation.x = 0.1; }
    if (P === 'bend') { R.spine.rotation.x = 0.85; R.head.rotation.x = -0.25; aL = [0.15, -1.1, 0.1, -0.5]; lg = [[-0.25, 0.35], [-0.2, 0.3]]; R.hips.position.y = 1.26; }
    if (P === 'drag') { R.spine.rotation.x = 0.3; aL = [0.35, -0.6, 0.2, -0.6]; lg = [[Math.sin(ph) * 0.4, Math.max(0, -Math.cos(ph)) * 0.6 + 0.05], [Math.sin(ph + Math.PI) * 0.4, Math.max(0, -Math.cos(ph + Math.PI)) * 0.6 + 0.05]]; }
    if (P === 'shield') { aL = [1.2, -1.0, 0.4, -0.4]; R.spine.rotation.x = 0.2; R.hips.rotation.y = -0.3; }
    if (P === 'pour') { aL = [0.9, -1.6, 0.2, 0.2]; R.spine.rotation.x = 0.15; }
    if (P === 'crawl') { R.hips.position.y = 0.62; R.spine.rotation.x = 1.25; R.head.rotation.x = -1.0; const k = Math.sin(ph); aL = [0.25, -1.45 - k * 0.3, 0.1, -0.2]; aR = [0.25, -1.45 + k * 0.3, 0.1, -0.2]; lg = [[-1.25 + k * 0.2, 1.6], [-1.25 - k * 0.2, 1.6]]; }
    if (P === 'kneel') { R.hips.position.y = 0.72; lg = [[-1.45, 1.55], [-0.2, 1.5]]; R.spine.rotation.x = 0.35; aL = [0.2, -0.6, 0.4, -0.3]; }
    if (P === 'fall') { R.hips.position.y = 0.8; R.spine.rotation.x = 0.9; lg = [[-1.4, 1.7], [-1.3, 1.6]]; R.head.rotation.x = 0.4; }
    if (P === 'flame') { aR = [2.1, -0.5, 0.4, 0]; aL = [2.1, -0.5, 0.4, 0]; R.spine.rotation.x = -0.12; R.head.rotation.x = -0.25; }
    if (o.aR) aR = o.aR; if (o.aL) aL = o.aL; if (o.lean !== undefined) R.spine.rotation.x = o.lean;
    R.arm(0, aR); R.arm(1, aL); lg.forEach(([hx, kx], i) => { R.legs[i].hp.rotation.set(-hx, 0, R.legs[i].s * 0.04); R.legs[i].kn.rotation.set(kx, 0, 0); });
    cmCurl(R.arms[0].hand, o.curlR ?? 0.35); cmCurl(R.arms[1].hand, o.curlL ?? (P === 'grab' ? 0.95 : 0.2)); R.arms[0].hand.rotation.set(o.handR ?? -0.4, 0, 0.5); R.arms[1].hand.rotation.set(-0.2, 0, -0.15);
    const off = o.armsOff || 0; R.arms.forEach((A) => (A.sh.visible = !off)); R.stub.visible = !!off; }
}
const CMMEN = [new CandleMan(1), new CandleMan(2)];
// ---------- wax puddles ----------
const CMPUDT = xmT(1024, 1024, (g, W, H) => { const r = CMR(9); const blobs = [[W / 2, H / 2, W * 0.3]]; for (let i = 0; i < 22; i++) { const a = r() * 6.283, d = W * (0.12 + r() * 0.24); blobs.push([W / 2 + Math.cos(a) * d, H / 2 + Math.sin(a) * d, W * (0.05 + r() * 0.1)]); }
  g.fillStyle = '#b89060'; blobs.forEach(([x, y, rr]) => { g.beginPath(); g.arc(x, y + 4, rr + 3, 0, 7); g.fill(); }); g.fillStyle = '#ecd8a8'; blobs.forEach(([x, y, rr]) => { g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); });
  blobs.forEach(([x, y, rr]) => { const rg = g.createRadialGradient(x - rr * 0.3, y - rr * 0.3, 0, x, y, rr); rg.addColorStop(0, 'rgba(255,250,230,0.85)'); rg.addColorStop(0.5, 'rgba(255,240,200,0.15)'); rg.addColorStop(1, 'rgba(200,160,100,0)'); g.fillStyle = rg; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); }); });
const CMPUDM = cmPh('#ffffff', 0.25, 1, { map: CMPUDT, transparent: false, alphaTest: 0.5, polygonOffset: true, polygonOffsetFactor: -4 });
{ const c = document.createElement('canvas'); }
CMPUDT.format = THREE.RGBAFormat;
const CMPUD = [...Array(16)].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), CMPUDM); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; m.userData.ndSkip = true; m.renderOrder = 2; m.visible = false; scene.add(m); return m; });
// lumpy wax mound with blobs (for the puddle relief)
const CMBLOB = [...Array(16)].map((_, i) => { const L = []; const r = CMR(50 + i); for (let k = 0; k < 9; k++) { const a = r() * 6.283, d = r() * 0.32; L.push([CG.sph, Math.cos(a) * d, 0, Math.sin(a) * d, 0.08 + r() * 0.1, 0.035 + r() * 0.03, 0.08 + r() * 0.1]); } const G = new THREE.Group(); cmMerge(L, CMW.wax, G); G.visible = false; scene.add(G); return G; });
// ---------- door wax curtain (grows down from the lintel) ----------
const cmDoorWax = (w, h, seed) => { const G = new THREE.Group(); const r = CMR(seed); const drips = [];
  cmMerge([[CG.cap(0.09, w), 0, 0, 0, 1, 1, 1, 0, 0, Math.PI / 2]], CMW.wax, G); for (let i = 0; i < 8; i++) cmMerge([[CG.sph, -w / 2 + (i + 0.5) * w / 8, 0.05, 0.02, 0.1, 0.08, 0.1]], CMW.wax, G);
  const n = Math.round(w * 9); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * (w / n) + (r() - 0.5) * 0.04, len = h * (0.25 + r() * 0.75), th = 0.035 + r() * 0.03; const D = new THREE.Group(); D.position.set(x, 0, 0.03 + r() * 0.06); G.add(D);
    const body = wA(CG.cap(th, 1), r() > 0.25 ? CMW.wax : CMW.wax2, 0, -0.5, 0, D); const tip = wA(new THREE.SphereGeometry(th * 1.5, 12, 10), CMW.wax, 0, -1, 0, D); drips.push({ D, body, tip, len, th }); }
  G.userData.drips = drips; G.visible = false; scene.add(G); return G; };
const cmDoorSet = (G, grow) => G.userData.drips.forEach((d, i) => { const k = Math.max(0.02, Math.min(1, grow * (1.3 - (i % 5) * 0.07))); const L = d.len * k; d.body.scale.set(1, L / (1 + d.th * 2), 1); d.body.position.y = -L / 2; d.tip.position.y = -L; });
const CMDOOR = [cmDoorWax(1.6, 2.4, 3), cmDoorWax(1.6, 2.4, 7)];
// ---------- candles (standing), tiny candle on a mound ----------
const cmCandle = (h = 0.25) => { const G = new THREE.Group(); const L = [[CG.cyl(0.04, 0.045, 1), 0, 0.5, 0, 1, 1, 1]]; cmMerge(L, CMW.wax, G); G.children[0].scale.y = h;
  wA(new THREE.CylinderGeometry(0.006, 0.006, 0.04, 6), CMW.wick, 0, h + 0.02, 0, G); const f = cmFlame(0.22); f.position.y = h + 0.03; G.add(f); const gl = glow(0, 0, 0, 0.55, '255,190,90', 0.6); scene.remove(gl); gl.position.set(0, h + 0.08, 0); G.add(gl); gl.userData.zone = 'fx'; G.userData = { f, gl, body: G.children[0] }; return G; };
const CMCAND = [...Array(64)].map(() => { const G = cmCandle(); G.visible = false; scene.add(G); return G; });
const CMTINY = (() => { const G = new THREE.Group(); const L = []; const r = CMR(77); L.push([CG.sph, 0, 0.02, 0, 0.22, 0.08, 0.2]); for (let k = 0; k < 10; k++) { const a = r() * 6.283, d = 0.1 + r() * 0.1; L.push([CG.sph, Math.cos(a) * d, 0.04 + r() * 0.03, Math.sin(a) * d, 0.04 + r() * 0.03, 0.03, 0.04 + r() * 0.03]); } L.push([CG.cyl(0.035, 0.045, 0.08), 0, 0.1, 0]); cmMerge(L, CMW.wax, G);
  wA(new THREE.CylinderGeometry(0.004, 0.004, 0.03, 6), CMW.wick, 0, 0.15, 0, G); const f = cmFlame(0.12); f.position.y = 0.155; G.add(f); G.userData.f = f; G.visible = false; scene.add(G); return G; })();
const CMTINYG = glow(0, -99, 0, 1.0, '255,200,110', 0.8); CMTINYG.userData.zone = 'fx'; const CMTINYL = new THREE.PointLight('#ffc070', 0, 4, 1.5); scene.add(CMTINYL);
// floating flame (end) + giant hand
const CMFF = cmFlame(1); CMFF.visible = false; scene.add(CMFF); const CMFFG = glow(0, -99, 0, 2.4, '255,180,80', 0.8); CMFFG.userData.zone = 'fx';
const CMBH = (() => { const G = new THREE.Group(); const A = new THREE.Group(); G.add(A); cmMerge([[CG.cap(0.06, 0.7), 0, -0.45, 0], [CG.sph, 0, -0.85, 0, 0.09, 0.09, 0.09]], CMW.wax, A); const H = cmHand(A, 1.4); H.rotation.x = Math.PI; H.position.y = 0.02; G.userData.H = H; G.visible = false; scene.add(G); return G; })();
// ---------- snowballs + splashes, fallen arms, sled, buckets ----------
const CMSB = [...Array(40)].map(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), XM.snow); m.castShadow = true; m.visible = false; scene.add(m); return m; });
const CMARMS = [0, 1].map(() => { const G = new THREE.Group(); cmMerge([[CG.cap(0.062, 0.56), 0, -0.33, 0], [CG.sph, 0, -0.68, 0, 0.085, 0.085, 0.085], [CG.cap(0.052, 0.52), 0, -0.97, 0]], CMW.wax, G); const h = cmHand(G, 1.35); h.position.y = -1.28; cmCurl(h, 0.5); G.visible = false; scene.add(G); return G; });
const CMSLED = (() => { const G = new THREE.Group(); for (let k = 0; k < 5; k++) wA(rbox(0.16, 0.04, 1.0, 0.015), CMW.wood, -0.36 + k * 0.18, 0.2, 0, G); for (const s of [-1, 1]) { wA(rbox(0.06, 0.06, 1.0, 0.02), CMW.wood, s * 0.38, 0.24, 0, G); wA(rbox(0.06, 0.06, 0.85, 0.02), CMW.wood, 0, 0.25, s * 0.4, G).rotation.y = Math.PI / 2;
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(s * 0.4, 0.17, -0.55), new THREE.Vector3(s * 0.4, 0.03, -0.45), new THREE.Vector3(s * 0.4, 0.02, 0.4), new THREE.Vector3(s * 0.4, 0.12, 0.66), new THREE.Vector3(s * 0.4, 0.3, 0.6)]); wA(new THREE.TubeGeometry(c, 30, 0.028, 8), CMW.red, 0, 0, 0, G); for (const z of [-0.3, 0.3]) wA(cyl(0.02, 0.02, 0.18, 8), CMW.red, s * 0.4, 0.11, z, G); }
  const rope = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.38, 0.3, 0.6), new THREE.Vector3(0, 0.36, 0.9), new THREE.Vector3(0.38, 0.3, 0.6)]); wA(new THREE.TubeGeometry(rope, 20, 0.012, 6), cmPh('#c8a060', 0.8, 0.1), 0, 0, 0, G); G.visible = false; scene.add(G); return G; })();
const cmBucketMk = (s = 1) => { const G = new THREE.Group(); const b = wA(new THREE.CylinderGeometry(0.15 * s, 0.11 * s, 0.24 * s, 20, 1, true), CMW.metal, 0, 0, 0, G); b.material.side = THREE.DoubleSide; wA(new THREE.CircleGeometry(0.11 * s, 18), CMW.metalD, 0, -0.12 * s, 0, G).rotation.x = -Math.PI / 2;
  for (const y of [-0.07, 0.07]) wA(new THREE.TorusGeometry((y < 0 ? 0.125 : 0.145) * s, 0.008 * s, 6, 24), CMW.metalD, 0, y * s, 0, G).rotation.x = Math.PI / 2; wA(new THREE.TorusGeometry(0.152 * s, 0.012 * s, 6, 24), CMW.metal, 0, 0.12 * s, 0, G).rotation.x = Math.PI / 2;
  const sn = wA(new THREE.SphereGeometry(0.15 * s, 16, 10, 0, 6.3, 0, Math.PI / 2), XM.snow, 0, 0.1 * s, 0, G); sn.scale.y = 0.55; for (let k = 0; k < 4; k++) wA(new THREE.SphereGeometry(0.05 * s, 10, 8), XM.snow, Math.cos(k * 1.7) * 0.07 * s, 0.17 * s, Math.sin(k * 1.7) * 0.07 * s, G);
  wA(new THREE.TorusGeometry(0.15 * s, 0.007 * s, 6, 24, Math.PI), CMW.metalD, 0, 0.12 * s, 0, G); return G; };
const CMBUCK = [...Array(24)].map(() => { const G = cmBucketMk(); G.visible = false; scene.add(G); return G; });
// hand props: bucket, candle, snowball
{ const P0 = Rig3.prototype.prop; Rig3.prototype.prop = function (key, on, hand = 1) { const base = key.replace(/2$/, ''); if (['bucket', 'candle', 'snowball', 'tiny'].includes(base) && !this.props[key]) { const g = new THREE.Group(); this.arms[hand === 1 ? 0 : 1].hand.add(g);
    if (base === 'bucket') { const B = cmBucketMk(1); B.position.set(0, -0.2, 0); B.children.at(-1).rotation.set(0, 0, 0); g.add(B); }
    if (base === 'candle') { const C = cmCandle(0.2); C.position.set(0, -0.06, 0.08); g.add(C); this._cand = C; }
    if (base === 'tiny') { const C = new THREE.Group(); const L = [[CG.sph, 0, 0, 0, 0.08, 0.04, 0.08], [CG.cyl(0.03, 0.035, 0.06), 0, 0.04, 0]]; cmMerge(L, CMW.wax, C); const f = cmFlame(0.12); f.position.y = 0.08; C.add(f); const gl = glow(0, 0, 0, 0.7, '255,190,90', 0.8); scene.remove(gl); gl.position.y = 0.12; C.add(gl); C.position.set(0, 0.02, 0.12); g.add(C); }
    if (base === 'snowball') { wA(new THREE.IcosahedronGeometry(0.08, 2), XM.snow, 0, -0.06, 0.06, g); }
    this.props[key] = g; } return P0.call(this, key, on, hand); }; }
// ---------- the giant mouth ----------
const CMMOUTH = (() => { const G = new THREE.Group(); const I = new THREE.Group(); G.add(I); const r = CMR(5);
  const dt = xmT(512, 512, (g, W, H) => { const rg = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2); rg.addColorStop(0, '#000000'); rg.addColorStop(0.6, '#07020a'); rg.addColorStop(0.85, '#2a0812'); rg.addColorStop(1, '#4a0a1c'); g.fillStyle = rg; g.fillRect(0, 0, W, H); });
  wA(new THREE.CircleGeometry(4, 48), new THREE.MeshBasicMaterial({ map: dt }), 0, 0, -0.4, I, false);
  const tor = (R, t, m, z) => { const o = wA(new THREE.TorusGeometry(R, t, 14, 64), m, 0, 0, z, I); return o; }; tor(4.35, 0.55, CMW.gum, 0.1); tor(3.95, 0.3, CMW.gum2, 0.05); tor(4.9, 0.25, cmPh('#3a0614', 0.4, 0.6), -0.1);
  const TG = new THREE.ConeGeometry(1, 1, 10); [[34, 3.95, 0.95, 0.22], [28, 3.5, 0.7, -0.15]].forEach(([n, R, h, z]) => { for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + (z < 0 ? 0.1 : 0), hh = h * (0.75 + r() * 0.5); const t = wA(TG, CMW.tooth, Math.cos(a) * R, Math.sin(a) * R, z, I); t.scale.set(0.3 * hh, hh, 0.22 * hh); t.rotation.set(0.35 * (z < 0 ? -1 : 1) * 0, 0, a + Math.PI / 2); } });
  // drool strands
  for (let i = 0; i < 6; i++) { const x = -2.5 + i, c = new THREE.CatmullRomCurve3([new THREE.Vector3(x, 3.5 - Math.abs(x) * 0.3, 0), new THREE.Vector3(x + 0.2, 0.5 + r(), 0.1), new THREE.Vector3(x + 0.1, -3.4 + Math.abs(x) * 0.3, 0)]); wA(new THREE.TubeGeometry(c, 16, 0.03, 5), cmPh('#c88a9a', 0.1, 1, { transparent: true, opacity: 0.55 }), 0, 0, 0, I, false); }
  G.userData.I = I; G.visible = false; scene.add(G); return G; })();
// ---------- black-out plane (in front of the camera) ----------
const CMBLACK = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0, depthTest: false, depthWrite: false })); CMBLACK.renderOrder = 999; CMBLACK.userData.ndSkip = true; scene.add(CMBLACK);
// ---------- set L: church plaza in the snowy town ----------
const CML = wmSet('L', 3600); CML.userData.ox = 3600; const CMS = {}; XMBULB.L = []; XMBS = 'L';
{ const g = CML; const gp = wA(new THREE.PlaneGeometry(420, 420), XM.ground, 0, 0, 0, g, false); gp.rotation.x = -Math.PI / 2; gp.receiveShadow = true;
  // cobbled plaza under the snow edge + paths
  const rd = new THREE.MeshStandardMaterial({ map: XMROAD, roughness: 0.6 }); const r1 = wA(new THREE.PlaneGeometry(140, 7), rd, 0, 0.012, 8, g, false); r1.rotation.x = -Math.PI / 2; const r2 = wA(new THREE.PlaneGeometry(7, 40), rd, 0, 0.012, -8, g, false); r2.rotation.x = -Math.PI / 2;
  // premium red-brick church with rose window, bell tower, clock, spire
  const C = new THREE.Group(); C.position.set(0, 0, -24); g.add(C); CMS.church = C; const brick = new THREE.MeshStandardMaterial({ map: XMBRICK('#9a3a2a'), roughness: 0.8, color: '#ffffff' }); brick.map.repeat.set(5, 4);
  const stone = XMSTONE(2, 1);
  wA(box(14, 12, 22), brick, 0, 6, 0, C); wA(box(14.6, 1.2, 22.6), stone, 0, 0.6, 0, C); wA(xmPrism(15.4, 7, 23), new THREE.MeshStandardMaterial({ map: XMSLATE, roughness: 0.55 }), 0, 12, 0, C); wA(xmPrism(15.8, 7.3, 23.4), XM.snow, 0, 12.15, 0, C).scale.set(1, 0.98, 1);
  // front gable wall with trim
  for (const s of [-1, 1]) { wA(box(1.0, 13, 1.2), stone, s * 7.2, 6.5, 11.2, C); wA(new THREE.ConeGeometry(0.6, 1.6, 4), stone, s * 7.2, 13.8, 11.2, C).rotation.y = Math.PI / 4; }
  const roseT = xmT(512, 512, (q, W, H) => { q.fillStyle = '#2a1a10'; q.fillRect(0, 0, W, H); const cols = ['#e83a2a', '#2a6ae8', '#f0c030', '#30b060', '#a040d0', '#ff8a20']; for (let k = 0; k < 16; k++) { q.fillStyle = cols[k % 6]; q.beginPath(); q.moveTo(W / 2, H / 2); q.arc(W / 2, H / 2, W * 0.46, (k / 16) * 6.283 + 0.03, ((k + 1) / 16) * 6.283 - 0.03); q.fill(); } q.fillStyle = '#2a1a10'; q.beginPath(); q.arc(W / 2, H / 2, W * 0.2, 0, 7); q.fill(); for (let k = 0; k < 8; k++) { q.fillStyle = cols[(k + 2) % 6]; q.beginPath(); q.moveTo(W / 2, H / 2); q.arc(W / 2, H / 2, W * 0.18, (k / 8) * 6.283 + 0.05, ((k + 1) / 8) * 6.283 - 0.05); q.fill(); } q.fillStyle = '#fff0b0'; q.beginPath(); q.arc(W / 2, H / 2, W * 0.06, 0, 7); q.fill(); });
  wA(new THREE.CircleGeometry(2.0, 40), new THREE.MeshStandardMaterial({ map: roseT, emissive: '#ffffff', emissiveMap: roseT, emissiveIntensity: 0.9, roughness: 0.3 }), 0, 13.6, 11.04, C, false); wA(new THREE.TorusGeometry(2.05, 0.22, 10, 40), stone, 0, 13.6, 11.05, C);
  const arch = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true); s.lineTo(w / 2, 0); s.lineTo(-w / 2, 0); return new THREE.ShapeGeometry(s, 16); };
  const winM = new THREE.MeshStandardMaterial({ color: '#ffd890', emissive: '#ffb850', emissiveIntensity: 1.1, roughness: 0.2 });
  for (const s of [-1, 1]) { wA(arch(1.4, 3.6), winM, s * 4.2, 4.2, 11.03, C, false); const fr = wA(new THREE.TorusGeometry(0.72, 0.1, 8, 20, Math.PI), stone, s * 4.2, 7.1, 11.05, C); for (let k = -2; k <= 2; k++) wA(arch(1.2, 3.2), winM, 7.03 * s, 4.2, k * 4, C, false).rotation.y = s * Math.PI / 2; }
  // doors: big arched double doors + steps + lanterns
  wA(arch(3.4, 5.6), stone, 0, 1.2, 11.02, C, false); wA(arch(2.8, 5.0), cmPh('#6a2a14', 0.45, 0.8), 0, 1.2, 11.06, C, false); wA(box(0.06, 4.9, 0.04), cmPh('#2a1008', 0.5, 0.5), 0, 3.6, 11.08, C);
  for (const s of [-1, 1]) for (const y of [2.4, 4.4]) wA(box(1.0, 0.08, 0.04), XM.iron, s * 0.7, y, 11.09, C);
  for (let k = 0; k < 3; k++) wA(box(6 - k * 0.6, 0.4, 1.2), stone, 0, 0.2 + k * 0.4, 11.6 + (2 - k) * 0.9 - 0.9, C);
  for (const s of [-1, 1]) { const L = new THREE.Group(); L.position.set(s * 2.2, 3.4, 11.3); C.add(L); wA(box(0.4, 0.6, 0.4), XM.iron, 0, 0, 0, L); wA(box(0.3, 0.48, 0.3), XM.glassW, 0, 0, 0, L, false); wA(new THREE.ConeGeometry(0.34, 0.3, 4), XM.iron, 0, 0.45, 0, L).rotation.y = Math.PI / 4; glow(WMX + 3600 + s * 2.2, 3.4, -24 + 11.3, 1.6, '255,200,120', 0.9).userData.zone = 'wmL'; }
  // bell tower with a clock face and spire (front left corner)
  const T = new THREE.Group(); T.position.set(-9.5, 0, 9); C.add(T); wA(box(5, 22, 5), brick, 0, 11, 0, T); wA(box(5.4, 1, 5.4), stone, 0, 0.5, 0, T); wA(box(5.6, 0.6, 5.6), stone, 0, 15, 0, T); wA(box(5.6, 0.6, 5.6), stone, 0, 22, 0, T);
  const clk = xmT(256, 256, (q, W, H) => { q.fillStyle = '#f4ecd8'; q.beginPath(); q.arc(W / 2, H / 2, W / 2 - 4, 0, 7); q.fill(); q.strokeStyle = '#2a1a10'; q.lineWidth = 8; q.stroke(); q.fillStyle = '#2a1a10'; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; q.fillRect(W / 2 + Math.sin(a) * 96 - 4, H / 2 - Math.cos(a) * 96 - 10, 8, 20); } q.lineWidth = 10; q.beginPath(); q.moveTo(W / 2, H / 2); q.lineTo(W / 2, H / 2 - 70); q.moveTo(W / 2, H / 2); q.lineTo(W / 2 + 50, H / 2 + 20); q.stroke(); });
  wA(new THREE.CircleGeometry(1.6, 32), new THREE.MeshStandardMaterial({ map: clk, emissive: '#ffe8b0', emissiveMap: clk, emissiveIntensity: 0.6 }), 0, 18.5, 2.52, T, false); wA(new THREE.TorusGeometry(1.65, 0.14, 8, 32), XM.gold, 0, 18.5, 2.55, T);
  for (const s of [-1, 1]) wA(arch(1.2, 3), new THREE.MeshStandardMaterial({ color: '#1a1008' }), s * 0, 23.5, 2.52, T, false);
  wA(new THREE.ConeGeometry(3.6, 10, 4), new THREE.MeshStandardMaterial({ map: XMSLATE, roughness: 0.55 }), 0, 27.6, 0, T).rotation.y = Math.PI / 4; wA(new THREE.ConeGeometry(3.66, 4, 4), XM.snow, 0, 24.3, 0, T).rotation.y = Math.PI / 4; wA(new THREE.SphereGeometry(0.3, 12, 8), XM.gold, 0, 32.8, 0, T); wA(box(0.14, 1.6, 0.14), XM.gold, 0, 33.6, 0, T); wA(box(0.9, 0.14, 0.14), XM.gold, 0, 33.8, 0, T);
  // icicles along the church eaves
  for (const s of [-1, 1]) for (let k = 0; k < 40; k++) wA(new THREE.ConeGeometry(0.06, 0.3 + (k * 37 % 7) * 0.08, 6), cmPh('#dff0ff', 0.05, 1, { transparent: true, opacity: 0.85 }), s * 7.4, 11.6, -11 + k * 0.55, C, false).rotation.x = Math.PI;
  // houses round the plaza (luxury, from xm)
  const HS = [[-22, -6, Math.PI / 2, 1, '#1e3a2a', '#8a1420'], [-22, 8, Math.PI / 2, 2, '#1e3a5a', '#1e3a5a'], [-22, 22, Math.PI / 2, 5, '#5a1a2a', '#2a4a2a'], [22, -6, -Math.PI / 2, 3, '#2a2a3a', '#8a1420'], [22, 22, -Math.PI / 2, 6, '#3a2a1a', '#d8a020'], [-12, 34, Math.PI, 4, '#1e4a4a', '#5a1a2a'], [2, 34, Math.PI, 7, '#1e3a2a', '#8a1420'], [16, 34, Math.PI, 0, '#2a2a3a', '#2a4a2a'], [-34, -24, Math.PI / 2, 2, '#1e3a5a', '#8a1420'], [34, -24, -Math.PI / 2, 5, '#5a1a2a', '#1e3a5a']];
  CMS.houses = HS.map(([x, z, ry, wall, shut, door], i) => xmHouse(g, x, z, { ry, wall, shut, door, w: 10, d: 9, fl: i % 3 ? 2 : 3, chim: i % 2 ? 2.8 : -2.6, light: true }));
  // neighbor's house (right side, real open door + hallway behind)
  { const NB = new THREE.Group(); NB.position.set(22, 0, 8); NB.rotation.y = -Math.PI / 2; g.add(NB); CMS.nb = NB; const wm = xmWallM(4, 4, 2.6);
    const fs = new THREE.Shape(); fs.moveTo(-5, 0); fs.lineTo(5, 0); fs.lineTo(5, 6.6); fs.lineTo(-5, 6.6); fs.lineTo(-5, 0); const hp = new THREE.Path(); hp.moveTo(-0.8, 0.5); hp.lineTo(-0.8, 3.0); hp.lineTo(0.8, 3.0); hp.lineTo(0.8, 0.5); hp.lineTo(-0.8, 0.5); fs.holes.push(hp);
    const fg = new THREE.ExtrudeGeometry(fs, { depth: 0.3, bevelEnabled: false }); fg.translate(0, 0, -0.3); for (let i = 0; i < fg.attributes.uv.count; i++) fg.attributes.uv.setXY(i, fg.attributes.position.getX(i) / 2.5, fg.attributes.position.getY(i) / 2.5); wA(fg, xmWallM(4, 1, 1), 0, 0, 0, NB);
    for (const s of [-1, 1]) wA(box(0.3, 6.6, 9), xmWallM(4, 3.6, 2.6), s * 4.85, 3.3, -4.5, NB); wA(box(10, 6.6, 0.3), xmWallM(4, 4, 2.6), 0, 3.3, -9, NB);
    wA(xmPrism(10.8, 3.4, 9.8), XMROOFM(4, 2), 0, 6.6, -4.5, NB); wA(xmPrism(11.0, 3.5, 10.0), XM.snow, 0, 6.66, -4.5, NB).scale.set(1, 0.96, 1);
    wA(box(10.4, 0.5, 0.5), XM.white, 0, 6.5, 0.1, NB); wA(box(10.2, 0.9, 0.4), XMSTONE(4, 0.4), 0, 0.45, 0.05, NB);
    // door frame, open green door (hinged), steps, lantern, windows, icicles
    for (const s of [-1, 1]) wA(box(0.22, 2.7, 0.2), XM.white, s * 0.92, 1.75, 0.08, NB); wA(box(2.1, 0.26, 0.22), XM.white, 0, 3.15, 0.08, NB); wA(new THREE.ConeGeometry(1.25, 0.5, 4, 1), XM.white, 0, 3.5, 0.1, NB).rotation.y = Math.PI / 4;
    const DH = new THREE.Group(); DH.position.set(-0.78, 0.5, -0.05); NB.add(DH); CMS.nbDoor = DH; const dslab = cmPh('#1e4a32', 0.3, 1); wA(box(1.56, 2.48, 0.08), dslab, 0.78, 1.24, 0, DH); for (const yy of [0.6, 1.75]) for (const s of [-1, 1]) wA(box(0.5, 0.75, 0.04), cmPh('#163a26', 0.35, 1), 0.78 + s * 0.34, yy, 0.05, DH); wA(new THREE.SphereGeometry(0.05, 10, 8), XM.gold, 1.4, 1.2, 0.08, DH);
    for (let k = 0; k < 3; k++) wA(box(2.4 - k * 0.3, 0.17, 0.5), XMSTONE(1, 0.2), 0, 0.085 + k * 0.17, 0.25 + (2 - k) * 0.35, NB);
    { const L = new THREE.Group(); L.position.set(1.4, 2.4, 0.2); NB.add(L); wA(box(0.22, 0.34, 0.22), XM.iron, 0, 0, 0, L); wA(box(0.16, 0.26, 0.16), XM.glassW, 0, 0, 0, L, false); }
    for (const [x, y] of [[-3, 1.2], [3, 1.2], [-3, 4.3], [0, 4.3], [3, 4.3]]) { wA(new THREE.PlaneGeometry(1.2, 1.6), new THREE.MeshStandardMaterial({ map: XMWIN(x * 7 + y, true), emissive: '#ffffff', emissiveMap: XMWIN(x * 7 + y, true), emissiveIntensity: 0.6 }), x, y + 0.8, 0.02, NB, false); wA(box(1.5, 0.14, 0.25), XM.white, x, y, 0.1, NB); wA(box(1.5, 0.18, 0.2), XM.white, x, y + 1.7, 0.1, NB); for (const s of [-1, 1]) wA(box(0.4, 1.7, 0.06), cmPh('#1e4a32', 0.4, 0.8), x + s * 0.85, y + 0.8, 0.06, NB); }
    for (let k = 0; k < 28; k++) wA(new THREE.ConeGeometry(0.05, 0.25 + (k * 29 % 5) * 0.08, 6), cmPh('#dff0ff', 0.05, 1, { transparent: true, opacity: 0.85 }), -5 + k * 0.37, 6.15, 0.3, NB, false).rotation.x = Math.PI;
    // hallway behind the door
    const hw = xmT(256, 256, (q, W, H) => { q.fillStyle = '#7a5a3a'; q.fillRect(0, 0, W, H); q.fillStyle = 'rgba(255,230,180,0.12)'; for (let x = 0; x < W; x += 32) q.fillRect(x, 0, 14, H); }, 3, 1);
    const hm = new THREE.MeshStandardMaterial({ map: hw, roughness: 0.8 }); for (const s of [-1, 1]) wA(box(0.1, 3, 5), hm, s * 1.4, 2.0, -2.8, NB); wA(box(2.8, 3, 0.1), hm, 0, 2.0, -5.3, NB); wA(box(2.8, 0.1, 5), XM.wood, 0, 0.5, -2.8, NB); wA(box(2.8, 0.1, 5), XM.white, 0, 3.4, -2.8, NB);
    wA(box(1.2, 0.02, 3.2), cmPh('#8a1a1a', 0.9, 0.1), 0, 0.56, -2.6, NB); wA(box(0.5, 0.9, 0.35), XM.wood, -1.1, 0.95, -3.5, NB); wA(box(0.6, 0.8, 0.05), XM.gold, 0, 2.2, -5.2, NB); 
    CMS.nbLamp = cqLamp(0, 2.8, -2.5, '#ffc890', 5, 7, 'wmL', NB); }
  // garage (for 'as big as a garage') next to the left house row
  { const GR = new THREE.Group(); GR.position.set(-17, 0, -16); GR.rotation.y = Math.PI / 2; g.add(GR); CMS.garage = GR; const wm = xmWallM(2, 2, 1.4);
    wA(box(6, 3.6, 6.5), wm, 0, 1.8, -3.25, GR); wA(xmPrism(6.6, 1.8, 7), XMROOFM(2, 1.4), 0, 3.6, -3.25, GR); wA(xmPrism(6.8, 1.9, 7.2), XM.snow, 0, 3.66, -3.25, GR).scale.set(1, 0.95, 1);
    const gd = xmT(256, 256, (q, W, H) => { q.fillStyle = '#e8e4dc'; q.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 32) { q.fillStyle = '#b8b4ac'; q.fillRect(0, y + 28, W, 4); q.fillStyle = 'rgba(0,0,0,0.08)'; for (let x = 8; x < W; x += 64) q.fillRect(x, y + 6, 48, 18); } });
    wA(new THREE.PlaneGeometry(4.4, 2.9), new THREE.MeshStandardMaterial({ map: gd, roughness: 0.5 }), 0, 1.45, 0.02, GR, false); wA(box(4.8, 0.2, 0.2), XM.white, 0, 3.0, 0.08, GR); for (const s of [-1, 1]) wA(box(0.2, 3, 0.2), XM.white, s * 2.3, 1.5, 0.08, GR);
    const L = new THREE.Group(); L.position.set(2.8, 2.6, 0.15); GR.add(L); wA(box(0.22, 0.34, 0.22), XM.iron, 0, 0, 0, L); wA(box(0.16, 0.26, 0.16), XM.glassW, 0, 0, 0, L, false); }
  // lamps + pines + the dark forest ring
  for (const [x, z] of [[-9, 4], [9, 4], [-9, 16], [9, 16], [-15, -8], [15, -8], [-30, 8], [30, 8]]) xmLamp(g, x, z, 'wmL');
  for (const [x, z, h] of [[-12, -6, 8], [13, -14, 9], [-16, 26, 7], [16, 15, 6], [-28, 30, 9], [28, -14, 8], [-6, -40, 10], [8, -42, 11]]) xmPine(g, x, z, h);
  { const rr = CMR(12); const tmp = new THREE.Object3D(); const pines = []; for (let i = 0; i < 420; i++) { const a = rr() * 6.283, rad = 46 + rr() * 110; pines.push([Math.cos(a) * rad, Math.sin(a) * rad - 10, 7 + rr() * 8]); }
    const pg = new THREE.InstancedMesh(xmTier, XMPINEM, pines.length * 3), ps = new THREE.InstancedMesh(xmSnowTier, XM.snow, pines.length * 3); let n = 0;
    pines.forEach(([x, z, h]) => { for (let k = 0; k < 3; k++) { tmp.position.set(x, h * (0.3 + k * 0.25), z); tmp.rotation.set(0, k, 0); tmp.scale.set(h * (0.34 - k * 0.08), h * 0.42, h * (0.34 - k * 0.08)); tmp.updateMatrix(); pg.setMatrixAt(n, tmp.matrix); tmp.position.y += h * 0.06; tmp.scale.multiplyScalar(0.8); tmp.updateMatrix(); ps.setMatrixAt(n, tmp.matrix); n++; } });
    pg.castShadow = true; pg.userData.ndSkip = ps.userData.ndSkip = true; pg.frustumCulled = ps.frustumCulled = false; g.add(pg); g.add(ps); }
  // snow banks along the plaza edge
  { const L = []; const rr = CMR(33); for (let i = 0; i < 60; i++) { const a = rr() * 6.283, d = 15 + rr() * 3; L.push([CG.sph, Math.cos(a) * d, 0, Math.sin(a) * d + 6, 0.6 + rr() * 0.8, 0.25 + rr() * 0.25, 0.6 + rr() * 0.8]); } cmMerge(L, XM.snow, g); }
}
{ const B = XMBULB.L; const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), B.length); const t = new THREE.Object3D(); B.forEach((b, i) => { t.position.set(b[0], b[1], b[2]); t.updateMatrix(); m.setMatrixAt(i, t.matrix); m.setColorAt(i, new THREE.Color(XMBC[b[3]]).multiplyScalar(2.4)); }); m.userData.ndSkip = true; m.frustumCulled = false; CML.add(m); }
// ---------- set N: dining room (blue panels, wall clock, candle) ----------
const CMN = wmSet('N', 3800); CMN.userData.ox = 3800;
{ const g = CMN; const pan = xmT(512, 512, (q, W, H) => { q.fillStyle = '#2a4a7a'; q.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 128) { q.fillStyle = '#1e3a64'; q.fillRect(x + 12, 40, 104, H - 80); q.fillStyle = '#3a5a8e'; q.fillRect(x + 16, 44, 96, 4); q.fillRect(x + 16, 44, 4, H - 88); q.fillStyle = 'rgba(0,0,0,0.3)'; q.fillRect(x, 0, 6, H); } }, 4, 1);
  const wallM = new THREE.MeshStandardMaterial({ map: pan, roughness: 0.6 }); wA(box(10, 3.6, 0.2), wallM, 0, 1.8, -3, g); for (const s of [-1, 1]) wA(box(0.2, 3.6, 7), wallM, s * 5, 1.8, 0.5, g);
  wA(box(10, 0.2, 7), new THREE.MeshStandardMaterial({ map: pbr('wood_floor_worn', [3, 2]).map, roughness: 0.5, color: '#d8a878' }), 0, -0.05, 0.5, g); wA(box(10, 0.1, 7), XM.white, 0, 3.6, 0.5, g);
  for (const y of [0.1, 3.5]) wA(box(10, 0.18, 0.1), XM.white, 0, y, -2.88, g); wA(box(10, 0.08, 0.08), XM.white, 0, 1.1, -2.86, g);
  wA(box(4.5, 0.02, 3), cmPh('#7a1a2a', 0.9, 0.1), 0, 0.01, 0, g); wA(box(4.3, 0.025, 2.8), cmPh('#c8a040', 0.9, 0.1), 0, 0.012, 0, g); wA(box(4.0, 0.03, 2.5), cmPh('#8a2030', 0.9, 0.1), 0, 0.014, 0, g);
  // table + plates + mugs + candle
  const T = new THREE.Group(); g.add(T); wA(rbox(2.2, 0.08, 1.1, 0.03), cmPh('#5a2a14', 0.3, 1), 0, 0.78, 0, T); for (const [x, z] of [[-1, -0.45], [1, -0.45], [-1, 0.45], [1, 0.45]]) wA(cyl(0.04, 0.03, 0.76, 10), cmPh('#4a2210', 0.35, 1), x, 0.39, z, T);
  for (const [x, z] of [[-0.6, 0.2], [0.6, 0.2], [0, -0.3]]) { wA(cyl(0.16, 0.12, 0.02, 24), XM.white, x, 0.83, z, T); wA(new THREE.TorusGeometry(0.15, 0.012, 6, 24), cmPh('#2a5ab0', 0.3, 1), x, 0.845, z, T).rotation.x = Math.PI / 2; }
  wA(cyl(0.05, 0.045, 0.12, 14), cmPh('#8a2a1a', 0.3, 1), -0.95, 0.88, -0.2, T); wA(cyl(0.05, 0.045, 0.12, 14), cmPh('#2a4a8a', 0.3, 1), 0.95, 0.88, -0.25, T);
  const cd = cmCandle(0.3); cd.position.set(0, 0.82, 0.05); T.add(cd); CMS.tableCandle = cd; wA(cyl(0.08, 0.1, 0.03, 16), XM.gold, 0, 0.83, 0.05, T); cqLamp(0, 1.4, 0.05, '#ffb060', 1.0, 3, 'wmN', g);
  for (const [x, z, ry] of [[-0.6, 0.85, Math.PI], [0.6, 0.85, Math.PI], [0, -0.95, 0]]) { const C = new THREE.Group(); C.position.set(x, 0, z); C.rotation.y = ry; g.add(C); wA(rbox(0.5, 0.06, 0.5, 0.02), cmPh('#5a2a14', 0.35, 1), 0, 0.48, 0, C); wA(rbox(0.5, 0.7, 0.06, 0.02), cmPh('#5a2a14', 0.35, 1), 0, 0.85, -0.24, C); for (const [a, b] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) wA(cyl(0.025, 0.025, 0.46, 8), cmPh('#4a2210', 0.35, 1), a, 0.23, b, C); }
  // big wall clock (midnight), vase with flowers, bookshelf, window with red curtains
  const ck = xmT(256, 256, (q, W, H) => { q.fillStyle = '#ffffff'; q.beginPath(); q.arc(W / 2, H / 2, W / 2 - 6, 0, 7); q.fill(); q.strokeStyle = '#1a1a1a'; q.lineWidth = 12; q.stroke(); q.fillStyle = '#1a1a1a'; for (let k = 0; k < 60; k++) { const a = k / 60 * 6.283, L = k % 5 ? 8 : 20; q.save(); q.translate(W / 2, H / 2); q.rotate(a); q.fillRect(-2, -108, 4, L); q.restore(); } q.lineWidth = 9; q.beginPath(); q.moveTo(W / 2, H / 2); q.lineTo(W / 2, H / 2 - 62); q.stroke(); q.lineWidth = 6; q.beginPath(); q.moveTo(W / 2, H / 2); q.lineTo(W / 2 + 4, H / 2 - 92); q.stroke(); });
  wA(new THREE.CircleGeometry(0.55, 40), new THREE.MeshStandardMaterial({ map: ck, roughness: 0.3 }), 0, 2.4, -2.88, g, false); wA(new THREE.TorusGeometry(0.56, 0.05, 10, 40), cmPh('#1a1a1a', 0.3, 1), 0, 2.4, -2.87, g);
  wA(cyl(0.09, 0.12, 0.35, 14), cmPh('#2a3a8a', 0.2, 1), 1.9, 1.15, -2.6, g); wA(box(0.9, 0.9, 0.5), cmPh('#5a2a14', 0.35, 1), 1.9, 0.45, -2.6, g); for (let k = 0; k < 7; k++) { wA(new THREE.SphereGeometry(0.06, 8, 6), cmPh(['#e83a3a', '#f0c030', '#e85a9a'][k % 3], 0.4, 0.6), 1.9 + Math.cos(k) * 0.12, 1.45 + (k % 3) * 0.06, -2.6 + Math.sin(k) * 0.12, g); wA(cyl(0.008, 0.008, 0.3, 4), XM.green, 1.9 + Math.cos(k) * 0.06, 1.32, -2.6 + Math.sin(k) * 0.06, g); }
  const bs = new THREE.Group(); bs.position.set(-3.2, 0, -2.75); g.add(bs); wA(box(1.6, 2.4, 0.4), cmPh('#4a2210', 0.4, 0.8), 0, 1.2, 0, bs); const rr = CMR(4); for (let sh = 0; sh < 4; sh++) for (let k = 0; k < 9; k++) wA(box(0.12, 0.4 + rr() * 0.12, 0.3), cmPh(['#8a1a1a', '#1a3a7a', '#2a5a2a', '#c8a040', '#5a2a5a'][(k + sh) % 5], 0.5, 0.5), -0.66 + k * 0.155, 0.35 + sh * 0.58, 0.04, bs);
  wA(new THREE.PlaneGeometry(1.4, 1.6), new THREE.MeshBasicMaterial({ color: '#0e1a3a' }), 4.88, 1.9, 0.6, g, false).rotation.y = -Math.PI / 2; for (const s of [-1, 1]) wA(box(0.1, 2.4, 0.5), cmPh('#a8101c', 0.8, 0.1, { sheen: 1, sheenColor: new THREE.Color('#ff5060') }), 4.82, 1.9, 0.6 + s * 0.95, g);
  wA(box(10, 3.6, 0.2), wallM, 0, 1.8, 4.0, g); wA(box(1.2, 2.3, 0.08), cmPh('#5a2a14', 0.35, 1), -2.5, 1.15, 3.88, g); wA(new THREE.SphereGeometry(0.05, 10, 8), XM.gold, -2.05, 1.1, 3.82, g); wA(box(1.6, 0.1, 0.12), XM.white, 2.4, 0.9, 3.86, g); wA(new THREE.PlaneGeometry(1.4, 1.4), new THREE.MeshBasicMaterial({ color: '#0e1a3a' }), 2.4, 1.7, 3.88, g, false).rotation.y = Math.PI; for (const sx of [-1, 1]) wA(box(0.5, 2.0, 0.1), cmPh('#a8101c', 0.8, 0.1, { sheen: 1, sheenColor: new THREE.Color('#ff5060') }), 2.4 + sx * 0.95, 1.7, 3.82, g); wA(box(0.9, 0.6, 0.05), XM.gold, 0.4, 2.2, 3.88, g);
  cqLamp(0, 3.2, 1.5, '#fff0dc', 5, 12, 'wmN', g); cqLamp(-3, 2.6, 2.4, '#ffe8c8', 2, 8, 'wmN', g); }
// ---------- presets ----------
Object.assign(PRESET, {
  cmN: wmP({ wink: 0.6, expo: 1.02, sat: 1.18, bloomK: 0.2, thr: 1.15, hemi: ['#5a78d8', '#4a5a98', 1.1], key: ['#9ab4ff', 1.35], sun: [-0.35, 0.8, 0.5], env: XME.night, wmsky: 'night', xmsky: 'n', zones: ['wm', 'wmL', 'fx'] }),
  cmK: wmP({ wink: 0.6, expo: 0.95, sat: 1.15, bloomK: 0.24, thr: 1.1, hemi: ['#3a4a98', '#2a3060', 0.85], key: ['#7a90e0', 0.9], sun: [-0.35, 0.8, 0.5], env: XME.night, wmsky: 'night', xmsky: 'n', zones: ['wm', 'wmL', 'fx'] }),
  cmM: wmP({ wink: 0.6, expo: 0.85, sat: 1.25, bloomK: 0.05, hemi: ['#cfdcff', '#a8b4d0', 0.75], key: ['#ffdcb8', 3.2], sun: [0.6, 0.5, 0.6], env: XME.morn, wmsky: 'day', xmsky: 'm', zones: ['wm', 'wmL', 'fx'] }),
  cmXM: wmP({ wink: 0.6, expo: 0.85, sat: 1.25, bloomK: 0.05, hemi: ['#cfdcff', '#a8b4d0', 0.75], key: ['#ffdcb8', 3.2], sun: [0.6, 0.5, 0.6], env: XME.morn, wmsky: 'day', xmsky: 'm', zones: ['wm', 'wmX', 'fx'] }),
  cmX: wmP({ wink: 0.6, expo: 1.02, sat: 1.18, bloomK: 0.2, thr: 1.15, hemi: ['#5a78d8', '#4a5a98', 1.1], key: ['#9ab4ff', 1.35], sun: [-0.35, 0.8, 0.5], env: XME.night, wmsky: 'night', xmsky: 'n', zones: ['wm', 'wmX', 'xmLeoRoom', 'fx'] }),
  cmD: wmP({ wink: 0.5, expo: 1.0, sat: 1.1, bloomK: 0.12, thr: 1.35, hemi: ['#eef0ff', '#5a4a48', 1.3], key: ['#fff2e4', 1.0], sun: [0.3, 0.8, 0.6], env: XME.night, zones: ['wm', 'wmN', 'fx'] }),
});
// ---------- per-frame ----------
const CMV = new THREE.Vector3();
const cmUpdate = (S, t) => { const O = S.cm || {}; const W = (p) => p;
  // candle men
  CMMEN.forEach((R, i) => { const o = (O.men || [])[i]; R.root.visible = !!o; if (!o) { R.light.intensity = 0; R.glow.position.y = -99; return; }
    R.root.position.set(...o.p); R.root.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); const s = o.s || 1; R.root.scale.set(s, s * (1 - (o.melt || 0) * 0.75), s); R.pose(o, t);
    const fk = o.fire ?? 1; const fl = 1 + 0.08 * Math.sin(t * 17 + i) + 0.06 * Math.sin(t * 29); R.flame.scale.set(fk * (1 + 0.05 * Math.sin(t * 13)), fk * fl, fk); R.flame.rotation.z = Math.sin(t * 6 + i) * 0.08; R.flame.visible = fk > 0.01;
    R.root.updateMatrixWorld(true); R.flame.getWorldPosition(CMV); CMV.y += 0.18 * s * fk; R.light.position.copy(CMV); R.light.intensity = fk > 0.01 ? (o.li ?? 2.2) * Math.min(2.5, s) * fl * Math.min(1.5, fk) : 0; R.light.distance = 10 * Math.max(1, s);
    R.glow.position.copy(CMV); R.glow.scale.setScalar((o.gs ?? 1.1) * s * Math.max(0.3, fk) * fl); R.glow.material.opacity = fk > 0.01 ? 0.5 : 0; });
  // wax puddles + blobs
  CMPUD.forEach((m, i) => { const p = (O.pud || [])[i]; m.visible = !!p; CMBLOB[i].visible = !!(p && p[2] >= 0.6 && p[4] !== 0); if (!p) return; m.position.set(p[0], (p[5] ?? 0) + 0.025, p[1]); m.scale.set(p[2] * 2, p[2] * 2, 1); m.rotation.z = p[3] || 0; const B = CMBLOB[i]; B.position.set(p[0], (p[5] ?? 0) + 0.02, p[1]); B.scale.setScalar(p[2] * 0.9); B.rotation.y = p[3] || 0; });
  CMDOOR.forEach((G, i) => { const d = (O.door || [])[i]; G.visible = !!d; if (!d) return; G.position.set(d[0], d[1], d[2]); G.rotation.y = d[3] || 0; cmDoorSet(G, d[4] ?? 1); });
  CMCAND.forEach((G, i) => { const c = (O.cand || [])[i]; G.visible = !!c; if (!c) return; G.position.set(c[0], c[1], c[2]); const h = c[3] || 0.25; G.userData.body.scale.y = h; G.userData.f.position.y = h + 0.03; G.userData.gl.position.y = h + 0.08; const fk = c[4] ?? 1; G.userData.f.visible = fk > 0.01; G.userData.f.scale.setScalar(fk * (1 + 0.1 * Math.sin(t * 19 + i * 2.1))); G.userData.gl.material.opacity = 0.6 * Math.min(1, fk); });
  { const c = O.tiny; CMTINY.visible = !!c; CMTINYG.position.y = -99; CMTINYL.intensity = 0; if (c) { CMTINY.position.set(c[0], c[1], c[2]); CMTINY.scale.setScalar(c[3] || 1); const fk = c[4] ?? 1; const f = CMTINY.userData.f; f.visible = fk > 0.01; f.scale.setScalar(fk * (1 + 0.12 * Math.sin(t * 21))); CMTINY.updateMatrixWorld(true); f.getWorldPosition(CMV); CMTINYG.position.copy(CMV); CMTINYG.position.y += 0.05 * (c[3] || 1) * fk; CMTINYG.scale.setScalar(0.5 + fk * (c[3] || 1) * 0.6); CMTINYG.material.opacity = Math.min(1, fk) * 0.85; CMTINYL.position.copy(CMV); CMTINYL.intensity = fk * (c[5] ?? 2.5); } }
  { const f = O.ff; CMFF.visible = !!f; CMFFG.position.y = -99; if (f) { CMFF.position.set(f[0], f[1], f[2]); const k = (f[3] || 1) * (1 + 0.07 * Math.sin(t * 15)); CMFF.scale.setScalar(k); CMFFG.position.set(f[0], f[1] + 0.2 * k, f[2]); CMFFG.scale.setScalar(2.4 * k); } }
  { const h = O.bh; CMBH.visible = !!h; if (h) { CMBH.position.set(h[0], h[1], h[2]); CMBH.rotation.set(h[6] || 0, h[3] || 0, 0); CMBH.scale.setScalar(h[4] || 1); cmCurl(CMBH.userData.H, h[5] || 0); } }
  CMSB.forEach((m, i) => { const b = (O.sb || [])[i]; m.visible = !!b; if (b) { m.position.set(b[0], b[1], b[2]); m.scale.set(b[3], b[3] * (b[4] ?? 1), b[3]); } });
  CMARMS.forEach((G, i) => { const a = (O.arms || [])[i]; G.visible = !!a; if (a) { G.position.set(a[0], a[1], a[2]); G.rotation.set(a[3] || 0, a[4] || 0, a[5] || 0); G.scale.setScalar(a[6] || 1); } });
  { const s = O.sled; CMSLED.visible = !!s; if (s) { CMSLED.position.set(s[0], s[1], s[2]); CMSLED.rotation.set(s[4] || 0, s[3] || 0, s[5] || 0); } }
  CMBUCK.forEach((G, i) => { const b = (O.buck || [])[i]; G.visible = !!b; if (b) { G.position.set(b[0], b[1] + 0.12, b[2]); G.rotation.set(b[4] || 0, b[3] || 0, 0); } });
  { const m = O.mouth; CMMOUTH.visible = !!m; if (m) { CMMOUTH.position.set(m[0], m[1], m[2]); CMMOUTH.rotation.y = m[3] || 0; const s = m[4] || 1, op = m[5] ?? 1; CMMOUTH.scale.set(s, s * (0.15 + 0.85 * op), s); const I = CMMOUTH.userData.I; I.scale.setScalar(1 + 0.03 * Math.sin(t * 2.6)); } }
  if (CMS.nbDoor) CMS.nbDoor.rotation.y = (O.nbOpen || 0) * 1.7;
  if (O.lampOut) { const [z0, x0, dir] = O.lampOut; XMLG.forEach((gl) => { if (gl.userData.zone === z0 && gl.userData.lx * dir > x0 * dir) gl.visible = false; }); }
  if (CMS.tableCandle) CMS.tableCandle.userData.f.scale.setScalar(1 + 0.1 * Math.sin(t * 17));
};
const cmPost = (S, t) => { const b = (S.cm && S.cm.black) || 0; CMBLACK.visible = b > 0; if (!b) return; CMBLACK.material.opacity = b; CMBLACK.position.copy(camera.position); CMBLACK.quaternion.copy(camera.quaternion); CMBLACK.translateZ(-0.3); };
// keep held candles / buckets upright (world-aligned, yaw kept)
{ const P0 = Rig3.prototype.pose; const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(); Rig3.prototype.pose = function (o, t) { P0.call(this, o, t); const al = (o.props || []).filter((n) => /^(candle|bucket|tiny)2?$/.test(n)); if (!al.length) return; this.root.updateMatrixWorld(true); this.root.getWorldQuaternion(q1);
  for (const n of al) { const g = this.props[n]; if (!g) continue; g.parent.getWorldQuaternion(q2); g.quaternion.copy(q2.invert().multiply(q1)); } }; }
