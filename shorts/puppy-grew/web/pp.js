// ===== THE PUPPY THAT GREW: cast, procedural animals (puppy / wolf / dogs / cats), sets =====
Object.assign(B3OUT, {
  pKid: { kind: 'puffer', top: '#2a8a5a', pants: '#2a3048', skin: '#f2c8a0', hair: '#3a2214', hairStyle: 'messy', freckles: 1, blush: 1, shoeCol: '#c82a2a' },
  pKidR: { kind: 'coat', top: '#f4c21c', trim: '#e89a10', shirt: '#2a8a5a', pants: '#2a3048', skin: '#f2c8a0', hair: '#3a2214', hairStyle: 'messy', freckles: 1, blush: 1, shoeCol: '#c82a2a' },
  pKidP: { kind: 'pj', top: '#3a6ac8', pants: '#3a6ac8', skin: '#f2c8a0', hair: '#3a2214', hairStyle: 'messy', freckles: 1, blush: 1, shoeCol: '#e8e0d0' },
  pMom: { kind: 'sweater', top: '#b83a5a', hstripe: '#f4e0e4', pants: '#2a3048', skin: '#c8906a', hair: '#1a1210', hairStyle: 'bun', lips: 1, shoeCol: '#3a2414' },
  pHunt: { kind: 'coat', top: '#7a2a1e', trim: '#3a2a1a', shirt: '#d8c8a0', pants: '#4a4a32', skin: '#e0a882', hair: '#d8d8dc', hairStyle: 'bald', beard: '#e8e8ec', must: '#e8e8ec', hat: 'flat', hatCol: '#4a3a2a', shoeCol: '#2a1a10', cuffs: 4 },
  pHale: { kind: 'gown', top: '#6a4a8a', skirt: '#5a3a7a', trim: '#e8d8f0', skin: '#f6d6c0', hair: '#e8e8ee', hairStyle: 'bun', glasses: 1, lips: 1, shoeCol: '#2a1a24' },
  pMan: { kind: 'jacket', top: '#2a5a8a', shirt: '#f4ead8', pants: '#5a4a32', skin: '#8a5a3a', hair: '#1a1210', hairStyle: 'slick', must: '#1a1210', shoeCol: '#2a1a10' },
  pWom: { kind: 'sweater', top: '#e8902a', pants: '#3a3048', skin: '#ffe0c8', hair: '#c8401e', hairStyle: 'long', lips: 1, shoeCol: '#3a2414' },
});
const PPX = 1600; const PPS = {};
const ppForest = (N, fn, seed, g) => { let i = 0; forest(N, () => fn(i++), seed, g); };
const ppL = (c, k) => '#' + new THREE.Color(c).offsetHSL(0, 0, k).getHexString();
const ppSet = (k, x) => wmSet(k, x);
// ---------- fur textures ----------
const PPFUR = nkMemo(function ppfur(c, stripe = 0) { return cqT(512, 512, (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); const r = nkR(c.charCodeAt(1) * 13 + c.charCodeAt(3) + stripe);
  if (stripe) { g.fillStyle = qDk(c, 0.62); for (let k = 0; k < 9; k++) { g.beginPath(); const y = k * 58 + r() * 20; g.moveTo(0, y); for (let x = 0; x <= W; x += 32) g.lineTo(x, y + Math.sin(x * 0.03 + k) * 10 + (r() - 0.5) * 8); g.lineTo(W, y + 22); for (let x = W; x >= 0; x -= 32) g.lineTo(x, y + 22 + Math.sin(x * 0.03 + k) * 10); g.fill(); } }
  for (let i = 0; i < 5200; i++) { const x = r() * W, y = r() * H, l = 6 + r() * 14, a = -0.4 + (r() - 0.5) * 0.6; g.strokeStyle = r() > 0.5 ? qDk(c, 0.78 + r() * 0.12) : ppL(c, 0.06 + r() * 0.08); g.lineWidth = 1 + r() * 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * l, y + Math.cos(a) * l); g.stroke(); } }, 2, 2); });
const ppFM = nkMemo(function ppfm(c, stripe = 0) { return wPh({ map: PPFUR(c, stripe), bumpMap: PPFUR(c, stripe), bumpScale: 1.2, roughness: 0.62, clearcoat: 0.3, clearcoatRoughness: 0.4 }); });
const PPK = {
  pup: { fur: '#8a909c', belly: '#eef0f4', eye: '#2a9cff', head: 1.5, leg: 0.72, body: 0.85, ear: 1.25, tail: 0.8, ruff: 0.5, snout: 0.8 },
  pupB: { fur: '#868c98', belly: '#eceef2', eye: '#2a9cff', head: 1.25, leg: 0.88, body: 0.95, ear: 1.1, tail: 0.95, ruff: 0.8, snout: 0.95 },
  wolf: { fur: '#7e8492', belly: '#e8eaee', eye: '#2a9cff', head: 1.08, leg: 1, body: 1, ear: 1, tail: 1, ruff: 1.1, snout: 1.1 },
  mom: { fur: '#2c2e36', belly: '#6a6e7a', eye: '#ffc81e', glow: 1, head: 1.0, leg: 1.05, body: 1.1, ear: 1, tail: 1.1, ruff: 1.4, snout: 1.15, brow: 0.5 },
  pack: { fur: '#40444e', belly: '#8a8e98', eye: '#ffd23a', glow: 1, head: 1.0, leg: 1, body: 1, ear: 1, tail: 1, ruff: 1, snout: 1.1 },
  dog: { fur: '#b06a2a', belly: '#f6eee2', eye: '#5a3010', head: 1.25, leg: 0.8, body: 0.95, ear: 1, floppy: 1, tail: 0.8, collar: '#d82a2a', snout: 1 },
  dog2: { fur: '#f2eee6', belly: '#ffffff', eye: '#4a2a10', head: 1.25, leg: 0.75, body: 0.9, ear: 1, floppy: 1, tail: 0.7, collar: '#2a6ad8', snout: 0.85, spots: '#3a2a20' },
  cat: { fur: '#ec8e2a', belly: '#fbe6cc', eye: '#5ad03a', head: 1.15, leg: 0.8, body: 0.72, ear: 1.15, tail: 1.5, cat: 1, snout: 0.45, stripe: 1, collar: '#2a6ad8' },
  cat2: { fur: '#26262c', belly: '#3a3a42', eye: '#f2c81e', head: 1.15, leg: 0.8, body: 0.72, ear: 1.15, tail: 1.5, cat: 1, snout: 0.45, collar: '#d82a2a' },
  cat3: { fur: '#9a9aa4', belly: '#e8e8ee', eye: '#3ab8e8', head: 1.15, leg: 0.8, body: 0.72, ear: 1.15, tail: 1.5, cat: 1, snout: 0.45, stripe: 1, collar: '#e8b020' },
};
const PPM = { white: wPh({ color: '#ffffff', roughness: 0.15, clearcoat: 1 }), black: wPh({ color: '#08080a', roughness: 0.1, clearcoat: 1 }), nose: wPh({ color: '#141418', roughness: 0.12, clearcoat: 1 }),
  mouth: wPh({ color: '#5a1418', roughness: 0.5 }), tongue: wPh({ color: '#e8687a', roughness: 0.3, clearcoat: 0.8 }), tooth: wPh({ color: '#fffaf0', roughness: 0.2, clearcoat: 1 }), pink: wPh({ color: '#e8a0a8', roughness: 0.6 }),
  gold: wPh({ color: '#ffc838', metalness: 1, roughness: 0.2, clearcoat: 1 }), whisk: new THREE.MeshBasicMaterial({ color: '#f4f4f4' }) };
const ppMk = (kind) => { const K = PPK[kind], fm = ppFM(K.fur, K.stripe || 0), bm = ppFM(K.belly, 0), b = K.body, H = 0.55 * K.leg, cat = !!K.cat; const S = (r, m, x, y, z, sx = 1, sy = 1, sz = 1, p) => { const o = wA(new THREE.SphereGeometry(r, 24, 18), m, x, y, z, p); o.scale.set(sx, sy, sz); return o; };
  const root = new THREE.Group(); scene.add(root); const R0 = new THREE.Group(); root.add(R0); const U = { K, H, root, R0, legs: [], kind };
  // body pivoted at the hips
  const B = new THREE.Group(); B.position.set(0, H + 0.06, -0.32 * b); R0.add(B); U.B = B; const bz = (z) => z + 0.32 * b, by = (y) => y - (H + 0.06);
  const tw = cat ? 0.78 : 1; S(0.27, fm, 0, by(H + 0.08), bz(0.02), 0.95 * tw, 1, 1.75 * b, B); S(0.27 * b + 0.02, fm, 0, by(H + 0.12), bz(0.3 * b), 1.0 * tw, 1.02, 1, B); S(0.25 * b, fm, 0, by(H + 0.08), bz(-0.32 * b), tw, 0.98, 1, B);
  S(0.21, bm, 0, by(H - 0.02), bz(0.12), 0.8 * tw, 0.7, 1.55 * b, B); S(0.2 * b, bm, 0, by(H + 0.02), bz(0.42 * b), 0.85 * tw, 1.05, 0.7, B);
  if (K.spots) { const sm = wPh({ color: K.spots, roughness: 0.6, clearcoat: 0.3 }); S(0.12, sm, 0.15, by(H + 0.2), bz(-0.1), 0.6, 0.8, 1.2, B); S(0.1, sm, -0.12, by(H + 0.22), bz(0.15), 0.7, 0.7, 1, B); }
  // ruff (spiky fur collar)
  if (K.ruff) for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; const c = wA(new THREE.ConeGeometry(0.055 * K.ruff, 0.2 * K.ruff, 7), k % 2 ? fm : bm, Math.cos(a) * 0.2 * tw, by(H + 0.2) + Math.sin(a) * 0.2, bz(0.46 * b), B); c.rotation.set(Math.PI / 2 + 0.6, 0, a - Math.PI / 2); c.rotation.order = 'ZXY'; }
  // neck + head
  const nk = wA(cyl(0.12 * tw, 0.16 * tw, 0.34, 14), fm, 0, by(H + 0.3), bz(0.5 * b), B); nk.rotation.x = 0.75;
  const HD = new THREE.Group(); HD.position.set(0, by(H + 0.44), bz(0.58 * b + 0.06)); B.add(HD); const HS = new THREE.Group(); HS.scale.setScalar(K.head); HD.add(HS); U.HD = HD;
  S(0.17, fm, 0, 0, 0, cat ? 1.08 : 1, cat ? 0.95 : 1, 1, HS); for (const s of [-1, 1]) S(0.075, bm, s * 0.1, -0.075, 0.07, 1, 0.85, 1, HS);
  if (cat) for (const s of [-1, 1]) { const ck = wA(new THREE.ConeGeometry(0.05, 0.12, 6), fm, s * 0.18, -0.04, 0, HS); ck.rotation.z = s * 1.9; }
  const sn = K.snout; const SN = new THREE.Group(); SN.position.set(0, -0.05, 0.12); SN.scale.set(1, 1, sn); HS.add(SN);
  const st = wA(cyl(0.07, 0.095, 0.2, 16), bm, 0, 0, 0.08, SN); st.rotation.x = Math.PI / 2; S(0.072, bm, 0, 0, 0.18, 1, 0.95, 0.8, SN); S(0.08, fm, 0, 0.045, 0.06, 0.9, 0.5, 1.3, SN);
  const nose = S(cat ? 0.022 : 0.038, cat ? PPM.pink : PPM.nose, 0, 0.03, 0.235, 1.25, 0.85, 0.9, SN);
  // jaw
  const JW = new THREE.Group(); JW.position.set(0, -0.045, 0.0); SN.add(JW); U.JW = JW; S(0.065, bm, 0, -0.02, 0.13, 0.95, 0.5, 1.4, JW); const mi = S(0.06, PPM.mouth, 0, 0.012, 0.12, 0.9, 0.3, 1.3, JW);
  S(0.04, PPM.tongue, 0, 0.02, 0.14, 0.9, 0.3, 1.2, JW); for (const s of [-1, 1]) { const t = wA(new THREE.ConeGeometry(0.012, 0.045, 6), PPM.tooth, s * 0.04, 0.035, 0.18, JW); }
  for (const s of [-1, 1]) for (const zz of [0.2, 0.15]) { const t = wA(new THREE.ConeGeometry(0.011, 0.04, 6), PPM.tooth, s * (zz > 0.17 ? 0.045 : 0.06), -0.045, zz, SN); t.rotation.x = Math.PI; }
  if (cat) for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { const w = wA(cyl(0.002, 0.002, 0.22, 3), PPM.whisk, s * 0.12, 0.0 + k * 0.012, 0.2, SN, false); w.rotation.set(0, 0, Math.PI / 2 + k * 0.15 * s); }
  // eyes
  U.eyes = []; for (const s of [-1, 1]) { const E = new THREE.Group(); E.position.set(s * 0.075, 0.03, 0.135); E.rotation.y = s * 0.28; HS.add(E); S(0.055, PPM.white, 0, 0, 0, 1, 1.12, 0.6, E);
    const im = K.glow ? wPh({ color: K.eye, emissive: new THREE.Color(K.eye), emissiveIntensity: 2.4, roughness: 0.2 }) : wPh({ color: K.eye, roughness: 0.1, clearcoat: 1 }); const ir = S(0.04, im, 0, 0, 0.022, 1, 1.12, 0.5, E);
    const pu = S(cat ? 0.012 : 0.021, PPM.black, 0, 0, 0.036, 1, cat ? 2.6 : 1.1, 0.5, E); const hl = S(0.011, PPM.white, 0.014, 0.02, 0.045, 1, 1, 0.5, E); hl.material = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const lid = S(0.059, fm, 0, 0, 0.004, 1, 1.14, 0.62, E); lid.visible = false; const ln = wA(box(0.09, 0.008, 0.01), PPM.black, 0, -0.005, 0.04, E); ln.visible = false;
    const br = wA(box(0.06, 0.012, 0.025), K.glow ? PPM.black : ppFM(qDk(K.fur, 0.8), 0), 0, 0.072, 0.03, E); U.eyes.push({ E, ir, pu, hl, lid, ln, br, s }); }
  // ears
  U.ears = []; for (const s of [-1, 1]) { const EG = new THREE.Group(); HS.add(EG); if (K.floppy) { EG.position.set(s * 0.15, 0.06, -0.02); S(0.08, ppFM(qDk(K.fur, 0.7), 0), 0, -0.09, 0, 0.45, 1.25, 0.9, EG); EG.rotation.z = s * 0.25; }
    else { EG.position.set(s * 0.1, 0.13, -0.02); const e = wA(new THREE.ConeGeometry(0.07 * K.ear, 0.17 * K.ear, 4), fm, 0, 0.08 * K.ear, 0, EG); e.rotation.y = Math.PI / 4; e.scale.z = 0.55; const ei = wA(new THREE.ConeGeometry(0.045 * K.ear, 0.12 * K.ear, 4), PPM.pink, 0, 0.065 * K.ear, 0.02, EG); ei.rotation.y = Math.PI / 4; ei.scale.z = 0.3; EG.rotation.z = -s * 0.28; }
    U.ears.push({ EG, s, z0: EG.rotation.z }); }
  if (K.collar) { const c = wA(new THREE.TorusGeometry(0.15 * tw, 0.025, 8, 24), wPh({ color: K.collar, roughness: 0.4, clearcoat: 1 }), 0, by(H + 0.26), bz(0.5 * b), B); c.rotation.x = 0.85; const tg = wA(new THREE.CylinderGeometry(0.035, 0.035, 0.008, 16), PPM.gold, 0, by(H + 0.13), bz(0.6 * b), B); tg.rotation.x = 1.3; }
  // tail
  const TL = new THREE.Group(); TL.position.set(0, by(H + 0.16), bz(-0.52 * b)); B.add(TL); U.tail = []; let par = TL; const nT = cat ? 5 : 3; for (let k = 0; k < nT; k++) { const sg = new THREE.Group(); if (k) sg.position.y = 0.17 * K.tail * (cat ? 0.75 : 1); par.add(sg); const tr = cat ? 0.04 : 0.075 - k * 0.012;
    wA(cyl(tr * 0.8, tr, 0.2 * K.tail * (cat ? 0.75 : 1), 10), k === nT - 1 && !cat ? bm : fm, 0, 0.09 * K.tail, 0, sg); if (!cat) S(tr * 1.15, k === nT - 1 ? bm : fm, 0, 0.18 * K.tail, 0, 1, 1.4, 1, sg); U.tail.push(sg); par = sg; }
  // legs
  for (const [sx, fz, fr] of [[-1, 0.32, 1], [1, 0.32, 1], [-1, -0.34, 0], [1, -0.34, 0]]) { const LG = new THREE.Group(); LG.position.set(sx * 0.15 * tw, H + 0.02, fz * b); (fr ? B : R0).add(LG); if (fr) LG.position.set(sx * 0.15 * tw, by(H + 0.02), bz(fz * b));
    const th = fr ? 0.075 : 0.095; wA(cyl(th * 0.8, th, H * 0.55, 12), fm, 0, -H * 0.25, 0, LG); if (!fr) S(0.11, fm, 0, -0.02, -0.01, 1, 1.3, 1.2, LG); const KN = new THREE.Group(); KN.position.y = -H * 0.5; LG.add(KN);
    wA(cyl(0.05, 0.06, H * 0.52, 12), fr ? bm : fm, 0, -H * 0.25, 0, KN); const pw = S(0.07, bm, 0, -H * 0.5 + 0.02, 0.03, 1, 0.6, 1.35, KN); for (const tx of [-0.035, 0, 0.035]) S(0.022, bm, tx, -H * 0.5 + 0.0, 0.1, 1, 0.8, 1, KN);
    U.legs.push({ LG, KN, fr, sx }); }
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return U; };
const PPPOOL = {}; const ppGet = (kind, i) => { const P = PPPOOL[kind] || (PPPOOL[kind] = []); while (P.length <= i) P.push(ppMk(kind)); return P[i]; };
const ppPose = (U, o, t) => { const K = U.K, H = U.H, pose = o.pose || 'stand', ph = (o.ph ?? t) * (o.f || (pose === 'run' ? 2.6 : pose === 'walk' ? 1.6 : 1)), w = Math.PI * 2;
  let bodyY = 0, bodyP = 0, hp = o.hp || 0, hy = o.hy || 0, jaw = o.jaw || 0, closed = !!o.closed, brow = o.brow || 0, earB = o.earB || 0, tailUp = o.tailUp ?? 0.9, wag = o.wag ?? 0.3;
  const L = U.legs.map(() => [0, 0]);
  if (pose === 'run' || pose === 'walk') { const A = pose === 'run' ? 0.8 : 0.42; U.legs.forEach((l, i) => { const p = ph * w + (l.fr ? 0 : Math.PI) + (l.sx > 0 ? (pose === 'run' ? 0.5 : Math.PI) : 0); L[i] = [Math.sin(p) * A, Math.max(0, -Math.cos(p)) * A * 1.3 * (l.fr ? -1 : 1)]; });
    bodyY = Math.abs(Math.sin(ph * w)) * (pose === 'run' ? 0.06 : 0.025); bodyP = Math.sin(ph * w * 2) * 0.04; tailUp = o.tailUp ?? 0.5; wag = o.wag ?? 0.6; }
  if (pose === 'sit' || pose === 'howl') { bodyP = -0.55; bodyY = -H * 0.28; U.legs.forEach((l, i) => { L[i] = l.fr ? [0.55, 0] : [-1.25, 2.3]; }); hp += 0.5; tailUp = -0.5; wag = o.wag ?? 0.15; }
  if (pose === 'howl') { hp = o.hp ?? -0.55; jaw = o.jaw ?? 0.7; closed = o.closed ?? true; earB = 0.5; }
  if (pose === 'lie' || pose === 'sleep') { bodyY = -H * 0.86; U.legs.forEach((l, i) => { L[i] = l.fr ? [-1.45, 0.1] : [-1.35, 2.7]; }); tailUp = -1.2; wag = o.wag ?? 0.1; }
  if (pose === 'sleep') { hp = (o.hp ?? 0) + 0.38; closed = true; }
  if (pose === 'growl') { bodyY = -H * 0.12; U.legs.forEach((l, i) => { L[i] = l.fr ? [-0.25, 0.45] : [0.2, -0.1]; }); hp = o.hp ?? 0.3; jaw = o.jaw ?? 0.5; brow = o.brow ?? 1; earB = 0.8; tailUp = -0.3; wag = 0; }
  U.legs.forEach((l, i) => { l.LG.rotation.x = L[i][0]; l.KN.rotation.x = L[i][1]; });
  U.R0.position.y = bodyY; U.B.rotation.x = bodyP; U.HD.rotation.set(hp - bodyP * 0.6, hy, o.hr || 0);
  U.JW.rotation.x = jaw * 0.55 + (o.talk ? Math.max(0, Math.sin(t * 22)) * 0.25 : 0);
  const blink = !closed && ((t * 0.7 + (o.seed || 0)) % 3.1) < 0.09;
  U.eyes.forEach((e) => { const c = closed || blink; e.lid.visible = c; e.ln.visible = c; e.ir.visible = e.pu.visible = e.hl.visible = !c; e.ir.position.x = e.pu.position.x = (o.lx || 0) * 0.01; e.ir.position.y = e.pu.position.y = (o.ly || 0) * 0.01; e.pu.scale.setScalar(o.pup || 1); e.br.rotation.z = -e.s * brow * 0.45; e.br.position.y = 0.07 - Math.abs(brow) * 0.012; });
  U.ears.forEach((e) => { if (!K.floppy) { e.EG.rotation.x = -earB * 0.9; e.EG.rotation.z = e.z0 - e.s * earB * 0.4; } else e.EG.rotation.x = Math.sin(t * 6) * 0.05; });
  U.tail.forEach((sg, k) => { sg.rotation.x = k === 0 ? -(0.6 + tailUp) : (K.cat ? 0.25 : 0.18); sg.rotation.z = Math.sin(t * 9 + k * 0.6) * wag * (k + 1) * 0.35; });
};
const ppAnim = (S, t) => { for (const k in PPPOOL) PPPOOL[k].forEach((U) => (U.root.visible = false)); const cnt = {}; (S.an || []).forEach((a) => { const i = cnt[a.k] || 0; cnt[a.k] = i + 1; const U = ppGet(a.k, i); U.root.visible = true; U.root.position.set(a.p[0], a.p[1], a.p[2]); U.root.rotation.set(a.rx || 0, a.ry || 0, a.rz || 0); U.root.scale.setScalar(a.s || 1); ppPose(U, a, t); }); };
// ---------- shared pieces ----------
const PPWET = wPh({ color: '#1a2a44', roughness: 0.04, clearcoat: 1, metalness: 0.2, transparent: true, opacity: 0.92 });
const PPGR = nTB(NKGRS.clone ? NKGRS : NKGRS, 1);
const ppGrass = (g, w, d, x = 0, z = 0) => { const t = NKGRS.clone(); t.needsUpdate = true; t.repeat.set(w / 6, d / 6); const m = wA(new THREE.PlaneGeometry(w, d), nTB(t, 1), x, 0.0, z, g, false); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m; };
const ppTuft = (g, n, x0, x1, z0, z1, seed, y = 0) => { const geo = new THREE.ConeGeometry(0.035, 0.35, 4); const im = new THREE.InstancedMesh(geo, wPh({ color: '#3a8a2a', roughness: 0.8 }), n); const r = nkR(seed), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  for (let i = 0; i < n; i++) { E.set((r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5); Q.setFromEuler(E); const s = 0.6 + r() * 0.9; M.compose(new THREE.Vector3(x0 + r() * (x1 - x0), y + 0.1 * s, z0 + r() * (z1 - z0)), Q, new THREE.Vector3(s, s, s)); im.setMatrixAt(i, M); im.setColorAt(i, new THREE.Color().setHSL(0.27 + r() * 0.06, 0.55, 0.22 + r() * 0.14)); }
  im.castShadow = false; im.receiveShadow = true; im.userData.ndSkip = true; g.add(im); return im; };
const ppFence = (g, x0, x1, z, gate = null) => { const m = wPh({ color: '#f6f4ee', roughness: 0.4, clearcoat: 0.6 }); for (let x = x0; x <= x1; x += 0.32) { if (gate && x > gate[0] && x < gate[1]) continue; wA(box(0.1, 0.95, 0.05), m, x, 0.48, z, g); const tp = wA(new THREE.ConeGeometry(0.07, 0.12, 4), m, x, 1.01, z, g); tp.rotation.y = Math.PI / 4; } for (const y of [0.3, 0.75]) { if (gate) { wA(box(gate[0] - x0, 0.07, 0.04), m, (x0 + gate[0]) / 2, y, z - 0.04, g); wA(box(x1 - gate[1], 0.07, 0.04), m, (x1 + gate[1]) / 2, y, z - 0.04, g); } else wA(box(x1 - x0, 0.07, 0.04), m, (x0 + x1) / 2, y, z - 0.04, g); } };
const ppLampPost = (g, x, z, zone, I = 9) => { wA(cyl(0.07, 0.11, 4.2, 10), NM.iron, x, 2.1, z, g); wA(cyl(0.18, 0.2, 0.2, 10), NM.iron, x, 0.1, z, g); const hd = wA(new THREE.CylinderGeometry(0.12, 0.3, 0.45, 6), NM.iron, x, 4.35, z, g); wA(new THREE.CylinderGeometry(0.22, 0.22, 0.32, 6), NM.glassN, x, 4.05, z, g, false); wA(new THREE.ConeGeometry(0.34, 0.25, 6), NM.iron, x, 4.62, z, g);
  nkL(g, x, 4.0, z, '#ffc878', I, 16, zone); };
const PPPOST = nkMemo(function pppost(title, name, kind) { return cqT(512, 700, (g, W, H) => { g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#c82a2a'; g.lineWidth = 14; g.strokeRect(10, 10, W - 20, H - 20); g.fillStyle = '#c82a2a'; g.font = '900 96px Georgia'; g.textAlign = 'center'; g.fillText(title, W / 2, 120);
  g.fillStyle = '#e8e0cc'; g.fillRect(70, 160, W - 140, 330); g.save(); g.translate(W / 2, 360); const c = kind === 'cat' ? '#ec8e2a' : '#b06a2a'; g.fillStyle = c; g.beginPath(); g.ellipse(0, 40, 130, 80, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, -60, 85, 0, 7); g.fill();
  g.fillStyle = kind === 'cat' ? c : '#7a4418'; if (kind === 'cat') { for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 30, -130); g.lineTo(s * 80, -175); g.lineTo(s * 85, -100); g.fill(); } } else for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 85, -40, 30, 70, s * 0.3, 0, 7); g.fill(); }
  g.fillStyle = '#fff'; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 32, -70, 20, 0, 7); g.fill(); } g.fillStyle = '#111'; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 32, -66, 11, 0, 7); g.fill(); } g.beginPath(); g.ellipse(0, -30, 18, 12, 0, 0, 7); g.fill(); g.restore();
  g.fillStyle = '#1a1a1a'; g.font = '900 70px Georgia'; g.fillText(name, W / 2, 575); g.font = '700 34px Georgia'; g.fillText('PLEASE CALL 555-0142', W / 2, 640); }); });
const ppPoster = (g, x, y, z, ry, title, name, kind) => { const m = wA(new THREE.PlaneGeometry(0.42, 0.58), new THREE.MeshStandardMaterial({ map: PPPOST(title, name, kind), roughness: 0.8, side: THREE.DoubleSide }), x, y, z, g, false); m.rotation.y = ry; m.rotation.z = (Math.sin(x * 9) * 0.06); return m; };
const ppKennel = (g, x, z, ry, name) => { const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; g.add(G); const wm = nTB(NKPLANK('#b04a2a'), 1.2); wA(box(1.2, 0.9, 1.4), wm, 0, 0.45, 0, G); const sh = new THREE.Shape(); sh.moveTo(-0.75, 0); sh.lineTo(0, 0.6); sh.lineTo(0.75, 0); sh.closePath(); const rg = new THREE.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }); rg.translate(0, 0, -0.8); wA(rg, nTB(NKROOF('#3a3a4a'), 1), 0, 0.9, 0, G);
  const hole = wA(new THREE.CircleGeometry(0.33, 24), PPM.black, 0, 0.42, 0.705, G, false); const hb = wA(box(0.66, 0.42, 0.02), PPM.black, 0, 0.21, 0.705, G, false); const pl = cqT(256, 64, (gg, W, H) => { gg.fillStyle = '#f4e8c8'; gg.fillRect(0, 0, W, H); gg.fillStyle = '#5a2a10'; gg.font = '900 46px Georgia'; gg.textAlign = 'center'; gg.fillText(name, W / 2, 48); });
  wA(new THREE.PlaneGeometry(0.5, 0.13), new THREE.MeshStandardMaterial({ map: pl, roughness: 0.6 }), 0, 0.82, 0.71, G, false); const bw = wA(cyl(0.16, 0.12, 0.09, 20), wPh({ color: '#d82a2a', roughness: 0.3, clearcoat: 1 }), 0.55, 0.045, 1.0, G); wA(cyl(0.13, 0.13, 0.02, 20), wPh({ color: '#8a5a2a', roughness: 0.9 }), 0.55, 0.08, 1.0, G);
  // broken chain on the ground
  for (let k = 0; k < 9; k++) { const l = wA(new THREE.TorusGeometry(0.035, 0.01, 6, 12), NM.iron, -0.4 + k * 0.06, 0.012, 0.9 + Math.sin(k) * 0.05, G); l.rotation.set(Math.PI / 2, 0, k % 2 ? 0 : Math.PI / 2); } return G; };
// ---------- R: rainy bridge (night) ----------
{ const g = ppSet('R', PPX); const gm = ppGrass(g, 80, 80);
  // stream channel
  const wat = wA(new THREE.PlaneGeometry(9, 80), PPWET, 0, -0.55, 0, g, false); wat.rotation.x = -Math.PI / 2; PPS.water = wat; for (const s of [-1, 1]) { const bk = wA(box(3.2, 1.4, 80), NM.dirt, s * 6.0, -0.7, 0, g); bk.rotation.z = s * 0.35; } gm.position.y = 0.01; gm.scale.set(1, 1, 1);
  // cut the grass over the channel by placing two grass strips instead
  gm.visible = false; ppGrass(g, 36, 80, -24.5, 0); ppGrass(g, 36, 80, 24.5, 0); wA(box(9.5, 0.1, 80), NM.dirt, 0, -0.62, 0, g, false);
  // stone arch bridge across the stream (along x)
  const sm = nTB(NKSTONE('#8a8478', 3), 2); sm.map = sm.map.clone(); sm.map.needsUpdate = true; sm.map.repeat.set(3, 1); const sh = new THREE.Shape(); sh.moveTo(-11, -0.7); sh.lineTo(-11, 0); sh.lineTo(-6, 2.2); sh.lineTo(6, 2.2); sh.lineTo(11, 0); sh.lineTo(11, -0.7); sh.lineTo(2.6, -0.7); sh.absarc(0, -0.7, 2.6, 0, Math.PI, false); sh.lineTo(-11, -0.7);
  const bg = new THREE.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: false, curveSegments: 24 }); bg.translate(0, 0, -1.5); wA(bg, sm, 0, 0, 0, g); for (const s of [-1, 1]) { wA(box(12, 0.6, 0.3), NM.stoneD, 0, 2.5, s * 1.4, g); for (let x = -6; x <= 6; x += 2) wA(box(0.4, 0.8, 0.4), NM.stoneD, x, 2.6, s * 1.4, g); }
  wA(box(12, 0.05, 2.6), NM.cob, 0, 2.22, 0, g, false); { const LP = new THREE.Group(); LP.position.y = 2.2; g.add(LP); ppLampPost(LP, 5.4, 1.8, 'wmR', 10); } wA(box(2.2, 0.25, 3.0), NM.stone, -1.4, -0.47, 0, g); PPS.ledge = -0.35;
  // dry spot under the arch: cardboard box + straw
  const cb = wPh({ color: '#b08a5a', roughness: 0.9 }); wA(box(0.55, 0.32, 0.42), cb, -1.9, -0.19, -0.6, g); const fl = wA(box(0.55, 0.02, 0.3), cb, -1.9, -0.15, -0.25, g); fl.rotation.x = 0.9;
  for (let k = 0; k < 40; k++) { const s = wA(cyl(0.006, 0.006, 0.25, 3), wPh({ color: '#e8c860', roughness: 0.8 }), -1.5 + Math.sin(k * 7.1) * 0.5, -0.33, 0.2 + Math.cos(k * 3.3) * 0.5, g, false); s.rotation.set(Math.PI / 2, k, 0.3); }
  ppTuft(g, 900, -30, -6.5, -30, 30, 3, 0); ppTuft(g, 900, 6.5, 30, -30, 30, 4, 0);
  for (let k = 0; k < 30; k++) { const x = (k % 2 ? 1 : -1) * (4.6 + Math.sin(k * 3.7) * 0.4), z = -14 + k; const c = wA(cyl(0.012, 0.012, 1.1, 4), wPh({ color: '#4a6a2a' }), x, -0.1, z, g, false); const h = wA(cyl(0.035, 0.035, 0.22, 8), wPh({ color: '#5a3a1a', roughness: 0.8 }), x, 0.5, z, g); }
  ppForest(26, (i) => { const a = i * 2.399, d = 12 + (i % 7) * 3.2; const x = Math.cos(a) * d, z = Math.sin(a) * d - 8; return [Math.abs(x) < 7 ? x + Math.sign(x || 1) * 8 : x, z]; }, 41, g);
  nkL(g, -1.4, 0.9, 2.4, '#8ab0ff', 2.5, 7, 'wmR'); nkL(g, -1.0, 1.2, 0.6, '#ffc078', 2.2, 5, 'wmR'); }
// ---------- Y: our street + yard (day / night) ----------
const PPY = 1800;
{ const g = ppSet('Y', PPY); ppGrass(g, 160, 120, 0, -20); const rd = wA(new THREE.PlaneGeometry(160, 7), NM.cob, 0, 0.012, 9, g, false); rd.rotation.x = -Math.PI / 2; for (const zz of [5.2, 12.8]) wA(box(160, 0.16, 1.4), NM.stone, 0, 0.08, zz, g);
  // our house (front door at z = -1)
  nkHouse(g, 0, -4, 0, { w: 7, d: 6, plast: '#f4e8d0', roof: '#3a5a8a', door: '#c82a2a', dx: -1.4 }); PPS.door = [-1.4, -0.96];
  const po = wA(box(2.4, 0.18, 1.6), NM.wood, -1.4, 0.09, -0.2, g); for (const s of [-1, 1]) wA(box(0.14, 2.6, 0.14), NM.beam, -1.4 + s * 1.1, 1.3, 0.5, g); wA(box(2.6, 0.12, 1.8), NM.beam, -1.4, 2.65, -0.15, g);
  for (const [y, z] of [[0.27, 0.75], [0.45, 0.95]]) wA(box(2.2, 0.08, 0.3), NM.wood, -1.4, y - 0.12, z, g); const pl = wA(new THREE.SphereGeometry(0.1, 12, 10), NM.glassN, -0.6, 2.3, -0.9, g, false); nkL(g, -1.4, 2.3, 0.2, '#ffc070', 6, 9, 'wmYn');
  ppFence(g, -8, 8, 5.0, [-2.0, -0.8]); const path = wA(new THREE.PlaneGeometry(1.1, 5.8), NM.stone, -1.4, 0.02, 2.2, g, false); path.rotation.x = -Math.PI / 2;
  // mailbox
  wA(cyl(0.04, 0.04, 1.1, 8), NM.beam, 1.6, 0.55, 5.3, g); wA(box(0.28, 0.3, 0.5), wPh({ color: '#2a4ab8', roughness: 0.3, clearcoat: 1 }), 1.6, 1.2, 5.3, g); wA(box(0.04, 0.16, 0.06), NM.red, 1.77, 1.3, 5.25, g);
  // neighbours: dog owner (right) + Mrs Hale (left)
  nkHouse(g, 12, -4, 0, { w: 7, d: 6, plast: '#e8f0dc', roof: '#8a3a24', door: '#2a5a3a' }); ppKennel(g, 8.6, 0.8, -0.3, 'MAX'); ppFence(g, 8.5, 16, 5.0, [11.4, 12.6]);
  nkHouse(g, -12, -4, 0, { w: 7, d: 6, plast: '#ead8f0', roof: '#5a3a6a', door: '#6a4a8a', dx: 1.2 }); ppFence(g, -16, -8.5, 5.0, [-11.4, -10.2]);
  for (const [x, c] of [[-10.0, '#e8c8f0'], [-9.4, '#f0d0e0']]) { wA(cyl(0.12, 0.1, 0.06, 18), wPh({ color: c, roughness: 0.3, clearcoat: 1 }), x, 0.2, -0.6, g); } wA(box(2.2, 0.18, 1.4), NM.wood, -10.8, 0.09, -0.3, g);
  // the little bell in the grass
  const bl = new THREE.Group(); bl.position.set(-9.6, 0.05, 2.4); g.add(bl); wA(new THREE.SphereGeometry(0.05, 16, 12), PPM.gold, 0, 0, 0, bl); wA(new THREE.TorusGeometry(0.03, 0.006, 6, 12), PPM.gold, 0, 0.05, 0, bl); const rb = wA(new THREE.TorusGeometry(0.11, 0.012, 6, 24), wPh({ color: '#c82a2a', roughness: 0.4, clearcoat: 1 }), 0, 0.01, 0.06, bl); rb.rotation.x = Math.PI / 2; PPS.bell = bl;
  // more houses along the street + across the road
  const RF = ['#9a3a24', '#3a5a8a', '#5a6a3a', '#7a3a5a', '#2a4a5a']; const PL = ['#f4e8d0', '#e0ecf4', '#f4e0d0', '#e8f4e0', '#f0e8f8'];
  for (let k = 0; k < 6; k++) { const x = (k < 3 ? -1 : 1) * (24 + (k % 3) * 12); nkHouse(g, x, -4, 0, { w: 7, d: 6, plast: PL[k % 5], roof: RF[k % 5] }); ppFence(g, x - 4, x + 4, 5.0, [x - 0.8, x + 0.4]); }
  for (let k = 0; k < 9; k++) { const x = -40 + k * 10; nkHouse(g, x, 20, Math.PI, { w: 7, d: 6, plast: PL[(k + 2) % 5], roof: RF[(k + 3) % 5] }); }
  for (let x = -36; x <= 36; x += 12) { ppLampPost(g, x + 3, 5.9, 'wmYn', 8); ppLampPost(g, x - 3, 12.2, 'wmYn', 8); }
  // missing posters + fox warning on posts
  ppPoster(g, 3.0, 1.9, 6.04, 0, 'MISSING', 'MAX', 'dog'); ppPoster(g, -9.0, 1.9, 6.04, 0, 'MISSING', 'LULU', 'cat'); ppPoster(g, 15.0, 1.9, 6.04, 0, 'MISSING', 'BINGO', 'dog'); ppPoster(g, -21.0, 1.9, 6.04, 0, 'MISSING', 'SOOTY', 'cat');
  // trees in yards + forest behind the houses + rocky hill with the cave
  ppForest(30, (i) => [-70 + i * 4.8 + Math.sin(i * 5.1) * 1.5, -16 - (i % 4) * 4.5], 7, g); ppForest(24, (i) => [-60 + i * 5.3, -36 - (i % 3) * 5], 9, g);
  ppForest(8, (i) => [-34 + i * 9.5, 2.6 + (i % 2) * 0.6], 11, g);
  const hill = new THREE.SphereGeometry(1, 48, 32), hp = hill.attributes.position; for (let i = 0; i < hp.count; i++) { const x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i), n = 1 + 0.12 * Math.sin(x * 7 + z * 5) + 0.08 * Math.sin(y * 11 + x * 3); hp.setXYZ(i, x * n, y * n, z * n); } hill.computeVertexNormals();
  const H1 = wA(hill, NM.rock, 7, -1.2, -16, g); H1.scale.set(7, 5.2, 5); const H2 = wA(hill.clone(), NM.rock, 13, -1.5, -18, g); H2.scale.set(5, 4, 4);
  const cm = wA(new THREE.CircleGeometry(1, 40), PPM.black, 7, 1.6, -11.15, g, false); cm.scale.set(1.9, 2.0, 1); wA(new THREE.RingGeometry(0.95, 1.12, 40), NM.stoneD, 7, 1.6, -11.13, g, false).scale.set(1.9, 2.0, 1); PPS.cave = [7, -11.1];
  const pathC = wA(new THREE.PlaneGeometry(1.4, 8), NM.dirt, 4, 0.02, -8, g, false); pathC.rotation.set(-Math.PI / 2, 0, 0.5);
  ppTuft(g, 1600, -40, 40, -14, 4.6, 12, 0); ppTuft(g, 400, -40, 40, 13.6, 16, 13, 0);
  // pack eyes at the forest edge (night)
  ppForest(36, (i) => [-70 + i * 4 + Math.sin(i * 3.3) * 1.5, 30 + (i % 4) * 4.5], 19, g); ppTuft(g, 600, -40, 40, 24, 34, 14, 0); const EG = new THREE.Group(); g.add(EG); PPS.eyesY = EG; const em = new THREE.MeshBasicMaterial({ color: '#ffd84a' }); for (let i = 0; i < 90; i++) { const x = -40 + (i * 37 % 80) + Math.sin(i) * 2, z = 26 + (i * 13 % 12), y = 0.7 + (i % 5) * 0.3; for (const s of [-1, 1]) { const e = wA(new THREE.SphereGeometry(0.07, 8, 6), em, x + s * 0.12, y, z, EG, false); e.scale.y = 0.7; } } }
// ---------- V: the cave (inside) ----------
{ const g = ppSet('V', 2000); const dg = new THREE.SphereGeometry(1, 64, 40, 0, Math.PI * 2, 0, Math.PI * 0.62), dp = dg.attributes.position; for (let i = 0; i < dp.count; i++) { const x = dp.getX(i), y = dp.getY(i), z = dp.getZ(i), n = 1 + 0.06 * Math.sin(x * 13 + z * 7) + 0.05 * Math.sin(y * 17 + x * 5) + 0.04 * Math.sin(z * 23); dp.setXYZ(i, x * n, y * n, z * n); } dg.computeVertexNormals();
  const rk = nTB(NKROCK('#6a5a50', 21), 2.5); rk.side = THREE.BackSide; const D = wA(dg, rk, 0, -0.3, 0, g, false); D.scale.set(8, 5, 8); D.receiveShadow = true;
  const fl = wA(new THREE.CircleGeometry(8.2, 48), NM.dirt, 0, 0, 0, g, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  // straw bed
  const st = new THREE.InstancedMesh(cyl(0.012, 0.012, 0.45, 3), wPh({ color: '#e8c058', roughness: 0.8 }), 1400); const r = nkR(5), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); for (let i = 0; i < 1400; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 3.6; E.set(Math.PI / 2 + (r() - 0.5) * 0.3, r() * 6.28, 0); Q.setFromEuler(E); M.compose(new THREE.Vector3(Math.cos(a) * d, 0.03 + r() * 0.08, Math.sin(a) * d - 0.5), Q, new THREE.Vector3(1, 1, 1)); st.setMatrixAt(i, M); st.setColorAt(i, new THREE.Color().setHSL(0.12 + r() * 0.03, 0.6, 0.45 + r() * 0.2)); } st.userData.ndSkip = true; st.receiveShadow = true; g.add(st);
  nkRocks(g, 26, 7, 0, 0, NM.rock, 33, 0.3, 1.0, (x, z) => Math.hypot(x, z + 0.5) < 4.5 || (z > 3 && Math.abs(x) < 2.5));
  // entrance with moonlight + mushrooms glowing softly
  const mo = wA(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({ color: '#2a3c78' }), 0, 1.8, 7.5, g, false); mo.scale.set(2, 2.2, 1); mo.rotation.y = Math.PI; nkL(g, 0, 3, 6, '#8aa8ff', 4, 14, 'wmV'); nkL(g, -2.5, 2.5, -1, '#ffb868', 3.5, 10, 'wmV');
  for (let k = 0; k < 18; k++) { const a = k * 2.4, d = 5.2 + (k % 3) * 0.6, x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > 4 && Math.abs(x) < 3) continue; wA(cyl(0.025, 0.03, 0.14, 6), wPh({ color: '#f0ece0' }), x, 0.07, z, g); wA(new THREE.SphereGeometry(0.09, 12, 8, 0, 6.3, 0, 1.6), wPh({ color: '#6ae8f0', emissive: new THREE.Color('#2ac8e8'), emissiveIntensity: 1.4 }), x, 0.14, z, g); }
  { const fm = ppFM('#868c98', 0), fb = ppFM('#d8dce4', 0); for (let k = 0; k < 16; k++) { const a = k / 16 * 6.28, d = 1.5 + Math.sin(k * 3.1) * 0.25; const m = wA(new THREE.SphereGeometry(0.5, 20, 14), k % 3 ? fm : fb, Math.cos(a) * d, 0.18, Math.sin(a) * d * 0.8 - 0.4, g); m.scale.set(1.3, 0.55, 0.9); m.rotation.y = -a; } const c = wA(new THREE.CircleGeometry(1.6, 32), fm, 0, 0.06, -0.4, g, false); c.rotation.x = -Math.PI / 2; c.scale.set(1, 0.8, 1); }
  // the pets' things: bowls, a ball, a ribbon
  wA(cyl(0.16, 0.12, 0.09, 20), wPh({ color: '#d82a2a', roughness: 0.3, clearcoat: 1 }), 2.4, 0.05, 1.6, g); wA(new THREE.SphereGeometry(0.12, 16, 12), wPh({ color: '#e8f040', roughness: 0.5 }), -2.6, 0.12, 1.8, g); }
// ---------- F: forest of eyes (night, moon) ----------
{ const g = ppSet('F', 2200); ppGrass(g, 120, 120, 0, -20); ppForest(70, (i) => { const a = i * 2.399, d = 9 + Math.sqrt(i) * 5; return [Math.cos(a) * d, Math.sin(a) * d - 18]; }, 17, g);
  const rk = new THREE.SphereGeometry(1, 32, 20), rp = rk.attributes.position; for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), y = rp.getY(i), z = rp.getZ(i), n = 1 + 0.1 * Math.sin(x * 6 + z * 4) + 0.06 * Math.sin(y * 9); rp.setXYZ(i, x * n, y * n, z * n); } rk.computeVertexNormals();
  for (const [x, z, sx, sy, sz] of [[0, -6, 3.2, 2.0, 2.6], [-5, -9, 2.4, 1.5, 2], [5, -10, 2.6, 1.7, 2.2], [-2, -14, 3, 2.4, 2.5]]) { const m = wA(rk, NM.rock, x, 0, z, g); m.scale.set(sx, sy, sz); }
  PPS.rockTop = [0, 2.0, -6];
  const moon = wA(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: '#fff6dc' }), 0, 26, -70, g, false); moon.scale.setScalar(9); nkL(g, 0, 20, -30, '#c8d8ff', 6, 90, 'wmF');
  const EG = new THREE.Group(); g.add(EG); PPS.eyesF = EG; const em = new THREE.MeshBasicMaterial({ color: '#ffd84a' }); for (let i = 0; i < 160; i++) { const a = i * 2.399, d = 10 + (i % 23) * 1.6; const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.7 - 16, y = 0.6 + (i % 6) * 0.35; if (z > -3) continue; for (const s of [-1, 1]) { const e = wA(new THREE.SphereGeometry(0.09, 8, 6), em, x + s * 0.15, y, z, EG, false); e.scale.y = 0.7; } } }
// ---------- per-frame ----------
const PPRAIN = (() => { const n = 2600; const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.5, 0.012), new THREE.MeshBasicMaterial({ color: '#c8d8ff', transparent: true, opacity: 0.42, depthWrite: false }), n); im.userData.ndSkip = true; im.frustumCulled = false; im.visible = false; scene.add(im); return im; })();
const ppUpdate = (S, t) => { ppAnim(S, t); const O = S.pp || {}; if (PPS.eyesY) PPS.eyesY.visible = !!O.eyes; if (PPS.eyesF) PPS.eyesF.visible = O.eyesF ?? true; if (PPS.bell) PPS.bell.visible = O.bell ?? true; };
const ppPost = (S, t) => { const r = S.rain; PPRAIN.visible = !!r; if (!r) return; const c = camera.position, M = new THREE.Matrix4(); for (let i = 0; i < PPRAIN.count; i++) { const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12345.678, d = Math.sin(i * 39.425) * 9876.5; const fx = a - Math.floor(a), fz = b - Math.floor(b), fy = d - Math.floor(d);
  const x = c.x + (fx - 0.5) * 16, z = c.z + (fz - 0.5) * 16, y = c.y + 6 - ((fy * 12 + t * 11) % 12); if (Math.hypot(fx - 0.5, fz - 0.5) * 16 < 2.4) { M.makeTranslation(0, -999, 0); PPRAIN.setMatrixAt(i, M); continue; } M.makeTranslation(x, y, z); PPRAIN.setMatrixAt(i, M); } PPRAIN.instanceMatrix.needsUpdate = true; };
Object.assign(PRESET, {
  ppR: wmP({ hemi: ['#5a70b8', '#141420', 1.3], key: ['#9ab0ff', 1.1], sun: [0.3, 0.8, 0.45], env: WME.night, wmsky: 'night', zones: ['wm', 'wmR', 'fx'] }),
  ppY: wmP({ hemi: ['#d8e8ff', '#7a6a4a', 1.45], key: ['#fff2dc', 2.7], sun: [0.45, 0.85, 0.65], env: WME.day, wmsky: 'day', zones: ['wm', 'wmY', 'fx'] }),
  ppYs: wmP({ hemi: ['#ffc8a0', '#5a3a3a', 1.35], key: ['#ffb070', 2.3], sun: [0.8, 0.35, 0.5], env: WME.day, wmsky: 'day', sat: 1.2, zones: ['wm', 'wmY', 'wmYn', 'fx'] }),
  ppYnT: wmP({ hemi: ['#a8b4e8', '#3a3a52', 2.1], key: ['#fff6ec', 2.2], sun: [0.5, 0.7, 0.9], env: WME.night, wmsky: 'night', zones: ['wm', 'wmY', 'wmYn', 'fx'] }),
  ppYnT2: wmP({ hemi: ['#94a4e0', '#2a2a40', 1.8], key: ['#fff2e6', 1.8], sun: [0.5, 0.7, 0.9], env: WME.night, wmsky: 'night', zones: ['wm', 'wmY', 'wmYn', 'fx'] }),
  ppYn: wmP({ hemi: ['#6a80c8', '#141420', 1.3], key: ['#a8b8ff', 1.15], sun: [0.3, 0.8, 0.45], env: WME.night, wmsky: 'night', zones: ['wm', 'wmY', 'wmYn', 'fx'] }),
  ppV: wmP({ hemi: ['#8a90c8', '#3a2a20', 1.2], key: ['#a8b8ff', 0.6], sun: [0.3, 0.8, 0.5], env: WME.inN, zones: ['wm', 'wmV', 'fx'] }),
  ppF: wmP({ hemi: ['#6a80c8', '#101018', 1.25], key: ['#c8d8ff', 1.3], sun: [0.1, 0.5, -0.9], env: WME.night, wmsky: 'night', zones: ['wm', 'wmF', 'fx'] }),
  ppB: PRESET.wmBd, ppBn: PRESET.wmB,
});
