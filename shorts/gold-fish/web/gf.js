// ===== WHY DID HE THROW BACK EVERY GOLD FISH: harbor, open sea, underwater wreck, gold fish =====
Object.assign(B3OUT, {
  gSam: { kind: 'puffer', top: '#f2c21a', pants: '#2a3a5a', skin: '#e8b08a', hair: '#eeeef0', beard: '#f4f4f6', must: '#f4f4f6', hat: 'beanie', hatCol: '#1e3a6a', shoeCol: '#2a1a10' },
  gSamW: { kind: 'jacket', top: '#e8dcc0', shirt: '#e8dcc0', pants: '#2a3a5a', skin: '#e8b08a', hair: '#eeeef0', beard: '#f4f4f6', must: '#f4f4f6', hat: 'beanie', hatCol: '#1e3a6a', shoeCol: '#2a1a10' },
  gRex: { kind: 'coat', top: '#1c2a5a', trim: '#f0c040', shirt: '#ffffff', tie: '#f0c040', pants: '#f2f0ea', skin: '#f6d2b4', hair: '#2a1a10', hairStyle: 'slick', glasses: 1, shoeCol: '#f4f4f4', must: '#2a1a10' },
  gSell: { kind: 'waiter', top: '#f4f2ec', tie: '#2a6ab0', pants: '#3a3a44', skin: '#c88a5e', hair: '#1a1210', hat: 'flat', hatCol: '#2a6ab0', shoeCol: '#2a1a10', must: '#1a1210' },
  gF1: { kind: 'sweater', top: '#2a6a9a', pants: '#3a3a34', skin: '#f2d0b0', hair: '#8a4a1a', hat: 'beanie', hatCol: '#c8281e', shoeCol: '#2a1a10', beard: '#8a4a1a' },
  gF2: { kind: 'jacket', top: '#d8501e', shirt: '#f4ead8', pants: '#2a3048', skin: '#5a3a24', hair: '#0e0a08', hairStyle: 'curly', shoeCol: '#1a1a1a' },
  gF3: { kind: 'gown', top: '#2a9a8a', skirt: '#1e7a6a', trim: '#f8f0e0', skin: '#ffe0c8', hair: '#c88a3a', hairStyle: 'updo', lips: 1, shoeCol: '#3a2414' },
  gF4: { kind: 'sweater', top: '#8a2a4a', pants: '#2a2a3a', skin: '#d8a47e', hair: '#1a1210', hat: 'flat', hatCol: '#3a3430', shoeCol: '#2a1a10', must: '#1a1210' },
  gF5: { kind: 'jacket', top: '#f4f4f0', shirt: '#2a6ab0', pants: '#2a5aa8', skin: '#ffdcc0', hair: '#e8c040', hairStyle: 'long', lips: 1, shoeCol: '#f4f4f4' },
  gF6: { kind: 'puffer', top: '#3a8a3a', pants: '#3a3048', skin: '#b87850', hair: '#1a1210', hairStyle: 'messy', blush: 1, freckles: 1, shoeCol: '#e8e2d8' },
});
const GFR = (s) => { let x = Math.sin(s * 91.7) * 43758.5; return () => { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }; };
const gfM = (c, r = 0.35, cc = 1, o = {}) => wPh({ color: c, roughness: r, clearcoat: cc, ...o });
const gfT = (w, h, fn, rx = 1, ry = 1) => { const t = canvasTex(w, h, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; return t; };
// ---------- gold fish ----------
const GFSCALE = gfT(512, 256, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#d86a08'); gr.addColorStop(0.45, '#ffb81e'); gr.addColorStop(0.7, '#ffe070'); gr.addColorStop(1, '#fff4c8'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(150,60,0,0.45)'; g.lineWidth = 3; for (let y = 0; y < H + 20; y += 18) for (let x = (y / 18) % 2 ? 0 : 11; x < W + 22; x += 22) { g.beginPath(); g.arc(x, y, 11, 0.15, Math.PI - 0.15); g.stroke(); }
  g.fillStyle = 'rgba(255,255,220,0.35)'; for (let y = 0; y < H; y += 18) for (let x = (y / 18) % 2 ? 0 : 11; x < W; x += 22) { g.beginPath(); g.arc(x, y + 4, 4, 0, 7); g.fill(); } });
const GFSCALES = gfT(512, 256, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3a5a7a'); gr.addColorStop(0.5, '#a8c0d0'); gr.addColorStop(1, '#f0f4f8'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(30,50,70,0.35)'; g.lineWidth = 3; for (let y = 0; y < H + 20; y += 18) for (let x = (y / 18) % 2 ? 0 : 11; x < W + 22; x += 22) { g.beginPath(); g.arc(x, y, 11, 0.15, Math.PI - 0.15); g.stroke(); } });
const GFFINT = gfT(256, 256, (g, W, H) => { g.fillStyle = '#ffa418'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(190,80,0,0.7)'; g.lineWidth = 4; for (let k = 0; k < 14; k++) { g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, (k / 13) * H); g.stroke(); } });
const GFGOLD = new THREE.MeshPhysicalMaterial({ map: GFSCALE, bumpMap: GFSCALE, bumpScale: 1.2, color: '#ffffff', metalness: 0.45, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, emissive: '#6a2a00', emissiveIntensity: 0.25, envMapIntensity: 1.4 });
const GFSILV = new THREE.MeshPhysicalMaterial({ map: GFSCALES, bumpMap: GFSCALES, bumpScale: 1, metalness: 0.5, roughness: 0.25, clearcoat: 1, envMapIntensity: 1.3 });
const GFFIN = new THREE.MeshPhysicalMaterial({ map: GFFINT, color: '#ffffff', side: THREE.DoubleSide, transparent: true, opacity: 0.92, roughness: 0.3, clearcoat: 1, emissive: '#5a2000', emissiveIntensity: 0.2 });
const GFFINS = new THREE.MeshPhysicalMaterial({ color: '#9ab0c4', side: THREE.DoubleSide, transparent: true, opacity: 0.85, roughness: 0.3, clearcoat: 1 });
const GFEYE = gfM('#ffffff', 0.15), GFPUP = gfM('#0a0a10', 0.1), GFRIB = gfM('#e0101e', 0.4, 0.6, { side: THREE.DoubleSide });
const GFTAILS = []; // [pivot, phase, speed]
const gfShape = (pts) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]); return new THREE.ShapeGeometry(s); };
const gfFishMk = (silver = false, ribbon = false) => { const G = new THREE.Group(); const bm = silver ? GFSILV : GFGOLD, fm = silver ? GFFINS : GFFIN;
  const body = wA(new THREE.SphereGeometry(1, 28, 18), bm, 0, 0, 0.04, G); body.scale.set(0.1, 0.16, 0.42);
  const head = wA(new THREE.SphereGeometry(1, 20, 14), bm, 0, 0.0, 0.3, G); head.scale.set(0.095, 0.13, 0.17);
  const tp = new THREE.Group(); tp.position.set(0, 0, -0.34); G.add(tp); const ped = wA(new THREE.SphereGeometry(1, 14, 10), bm, 0, 0, -0.04, tp); ped.scale.set(0.05, 0.07, 0.1);
  const tg = gfShape([[0, 0], [-0.22, 0.2], [-0.3, 0.24], [-0.2, 0.06], [-0.24, 0], [-0.2, -0.06], [-0.3, -0.24], [-0.22, -0.2]]); tg.rotateY(Math.PI / 2); const tail = wA(tg, fm, 0, 0, -0.06, tp); tail.castShadow = true;
  const dg = gfShape([[0.18, 0], [0.08, 0.13], [-0.06, 0.15], [-0.16, 0.04], [-0.18, 0]]); dg.rotateY(Math.PI / 2); wA(dg, fm, 0, 0.13, 0.02, G);
  const ag = gfShape([[0.06, 0], [-0.04, -0.07], [-0.12, -0.06], [-0.14, 0]]); ag.rotateY(Math.PI / 2); wA(ag, fm, 0, -0.13, -0.12, G);
  for (const s of [-1, 1]) { const pg = gfShape([[0, 0], [-0.12, 0.05], [-0.14, -0.02], [-0.06, -0.05]]); const p = wA(pg, fm, s * 0.09, -0.05, 0.22, G); p.rotation.y = s * 0.5 - Math.PI / 2 * 0; p.rotation.x = 0.3;
    wA(new THREE.SphereGeometry(0.042, 14, 10), GFEYE, s * 0.075, 0.035, 0.36, G); wA(new THREE.SphereGeometry(0.024, 12, 8), GFPUP, s * 0.1, 0.04, 0.375, G);
    const hl = wA(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), s * 0.118, 0.052, 0.385, G); hl.castShadow = false; }
  const mo = wA(new THREE.TorusGeometry(0.03, 0.01, 8, 16), silver ? gfM('#5a6a7a') : gfM('#c85a08'), 0, -0.015, 0.46, G);
  if (ribbon) { const rg = new THREE.PlaneGeometry(0.05, 0.7, 1, 16); rg.translate(0, -0.35, 0); rg.rotateX(Math.PI / 2); const pa = rg.attributes.position; for (let i = 0; i < pa.count; i++) { const z = pa.getZ(i); pa.setX(i, pa.getX(i) + Math.sin(z * 9) * 0.05); pa.setY(i, pa.getY(i) + Math.sin(z * 6) * 0.02); } rg.computeVertexNormals(); const rb = wA(rg, GFRIB, 0, 0.02, -0.1, tp); rb.castShadow = false;
    const knot = wA(new THREE.TorusGeometry(0.035, 0.014, 8, 14), GFRIB, 0, 0, -0.08, tp); knot.rotation.y = Math.PI / 2; G.userData.rib = rb; }
  GFTAILS.push([tp, GFTAILS.length * 1.7, 1]); G.userData.tail = tp; return G; };
const GFG = new THREE.Group(); scene.add(GFG);
const GFPOOL = { g: [], s: [], r: [] };
const gfGet = (k, i) => { const P = GFPOOL[k]; while (P.length <= i) { const f = gfFishMk(k === 's', k === 'r'); GFG.add(f); P.push(f); } return P[i]; };
// fish held in a hand / watch on a wrist (Rig3 prop extension)
{ const P0 = Rig3.prototype.prop; Rig3.prototype.prop = function (key, on, hand = 1) { const name = key.replace(/2$/, ''); if (!this.props[key] && ['gfish', 'gfishR', 'sfish', 'watch', 'needle', 'cash'].includes(name)) { const g = new THREE.Group(); this.arms[hand === 1 ? 0 : 1].hand.add(g);
    if (name === 'watch') { const w = wA(new THREE.TorusGeometry(0.05, 0.016, 10, 20), gfM('#ffc830', 0.12, 1, { metalness: 1 }), 0, 0.12, 0, g); w.rotation.x = Math.PI / 2; const f = wA(cyl(0.04, 0.04, 0.02, 20), gfM('#ffd040', 0.1, 1, { metalness: 1 }), 0.0, 0.12, 0.055, g); f.rotation.x = Math.PI / 2; wA(cyl(0.03, 0.03, 0.022, 20), gfM('#f8f4e8', 0.1), 0, 0.12, 0.06, g).rotation.x = Math.PI / 2; }
    else if (name === 'needle') { const n = wA(cyl(0.006, 0.006, 0.16, 6), gfM('#d8d8e0', 0.2, 1, { metalness: 1 }), 0, 0.0, 0.08, g); n.rotation.x = Math.PI / 2; }
    else if (name === 'cash') { for (let k = 0; k < 3; k++) { const b = wA(box(0.16, 0.002, 0.07), new THREE.MeshStandardMaterial({ color: '#7ab07a', roughness: 0.7 }), 0, 0.01 + k * 0.004, 0.1, g); b.rotation.y = 0.3 * k; } }
    else { const f = gfFishMk(name === 'sfish', name === 'gfishR'); f.scale.setScalar(0.42); f.position.set(0, -0.02, 0.06); f.rotation.set(0, Math.PI / 2, 0.25); g.add(f); g.userData.fish = f; }
    this.props[key] = g; } return P0.call(this, key, on, hand); }; }
// ---------- boats ----------
const gfHullGeo = (L, W, D, o = {}) => { const NU = 40, NV = 16, pos = [], uv = [], idx = []; const bow = o.bow ?? 0.0, st = o.stern ?? 0.55, vee = o.vee ?? 1.6;
  for (let i = 0; i <= NU; i++) { const u = i / NU, z = (u - 0.5) * L; const fw = u < 0.5 ? st + (1 - st) * Math.sin(u / 0.5 * Math.PI / 2) : bow + (1 - bow) * Math.pow(Math.cos((u - 0.5) / 0.5 * Math.PI / 2), 0.8); const w = W / 2 * fw; const sh = (o.sheer || 0.12) * Math.pow(Math.abs(u - 0.45) * 2, 2) * D;
    const dd = D * (u > 0.7 ? 1 - (u - 0.7) / 0.3 * 0.65 : 1);
    for (let j = 0; j <= NV; j++) { const v = j / NV * 2 - 1, th = v * Math.PI / 2; pos.push(Math.sin(th) * w, -Math.pow(Math.cos(th), 1 / vee) * dd + sh, z); uv.push(j / NV, u); } }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
const gfRim = (L, W, D, o, r, mat, parent) => { const pts = []; for (let k = 0; k <= 60; k++) { const a = k / 60 * Math.PI * 2; const s = Math.sin(a) >= 0 ? 1 : -1, u = 0.5 + 0.5 * Math.cos(a) * 0.999; const st = o.stern ?? 0.55, bow = o.bow ?? 0; const fw = u < 0.5 ? st + (1 - st) * Math.sin(u / 0.5 * Math.PI / 2) : bow + (1 - bow) * Math.pow(Math.cos((u - 0.5) / 0.5 * Math.PI / 2), 0.8); const sh = (o.sheer || 0.12) * Math.pow(Math.abs(u - 0.45) * 2, 2) * D; pts.push(new THREE.Vector3(s * W / 2 * fw * Math.abs(Math.sin(a)) ** 0 * 1.0, sh + 0.01, (u - 0.5) * L)); }
  const c = new THREE.CatmullRomCurve3(pts, true); const m = wA(new THREE.TubeGeometry(c, 120, r, 8, true), mat, 0, 0, 0, parent); return m; };
const GFPLANK = (base, seed, patch) => gfT(512, 512, (g, W, H) => { g.fillStyle = base; g.fillRect(0, 0, W, H); const r = GFR(seed); for (let y = 0; y < H; y += 32) { g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(0, y, W, 3); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(0, y + 4, W, 2); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${0.04 + r() * 0.06})`; g.fillRect(r() * W, y + 6 + r() * 24, 20 + r() * 80, 1.5); } }
  for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(120,90,60,${0.15 + r() * 0.3})`; g.beginPath(); g.ellipse(r() * W, r() * H, 3 + r() * 14, 2 + r() * 6, 0, 0, 7); g.fill(); }
  if (patch) for (let k = 0; k < 7; k++) { const x = r() * (W - 80), y = r() * (H - 60); g.fillStyle = ['#b8905a', '#8a6a44', '#c8a070'][k % 3]; g.fillRect(x, y, 50 + r() * 40, 26 + r() * 20); g.fillStyle = '#2a2a2e'; for (const [px, py] of [[x + 4, y + 4], [x + 44, y + 4], [x + 4, y + 20], [x + 44, y + 20]]) { g.beginPath(); g.arc(px, py, 2.5, 0, 7); g.fill(); } } });
const GFROWT = GFPLANK('#4a7aa0', 3, true);
const gfRowboat = (parent) => { const G = new THREE.Group(); parent.add(G); const o = { stern: 0.55, bow: 0.0, sheer: 0.18, vee: 1.3 };
  const hm = new THREE.MeshPhysicalMaterial({ map: GFROWT, roughness: 0.6, clearcoat: 0.3, side: THREE.DoubleSide }); const h = wA(gfHullGeo(3.4, 1.3, 0.55, o), hm, 0, 0, 0, G);
  gfRim(3.4, 1.3, 0.55, o, 0.04, gfM('#e8dcc0', 0.5, 0.4), G); const wd = gfM('#a87a4a', 0.6, 0.3);
  for (const [z, w] of [[-0.9, 1.0], [0.1, 1.18], [0.95, 0.9]]) wA(box(w, 0.05, 0.26), wd, 0, -0.18, z, G);
  wA(box(0.86, 0.04, 2.4), gfM('#6a4a2a', 0.7, 0.1), 0, -0.46, 0.0, G); const tr = wA(box(0.72, 0.28, 0.06), hm, 0, -0.18, -1.68, G);
  for (const s of [-1, 1]) { const ol = wA(cyl(0.025, 0.025, 0.08, 8), gfM('#c8a040', 0.2, 1, { metalness: 1 }), s * 0.63, 0.04, 0.1, G); }
  // oars resting
  const OARS = []; for (const s of [-1, 1]) { const P = new THREE.Group(); P.position.set(s * 0.64, 0.06, 0.1); G.add(P); const sh = wA(cyl(0.025, 0.025, 2.3, 8), wd, 0, 0, 0, P); sh.rotation.z = Math.PI / 2; sh.position.x = s * 0.5; const bl = wA(box(0.5, 0.02, 0.15), gfM('#e8dcc0', 0.5, 0.4), s * 1.5, 0, 0, P); OARS.push(P); }
  // rope coil + bucket
  const rc = wA(new THREE.TorusGeometry(0.14, 0.04, 8, 18), gfM('#c8a870', 0.9, 0), 0.25, -0.4, 1.1, G); rc.rotation.x = Math.PI / 2;
  const bk = wA(cyl(0.14, 0.11, 0.24, 16), gfM('#c8c8cc', 0.3, 1, { metalness: 0.7 }), -0.25, -0.32, -1.15, G);
  G.userData.oars = OARS; return G; };
const gfSpeedboat = (parent) => { const G = new THREE.Group(); parent.add(G); const o = { stern: 0.82, bow: 0.0, sheer: 0.16, vee: 0.8 };
  const ht = gfT(512, 256, (g, W, H) => { g.fillStyle = '#f8f8f6'; g.fillRect(0, 0, W, H); g.fillStyle = '#c81e2a'; g.fillRect(0, 0, W, 26); g.fillRect(W - 26, 0, 26, H); g.fillStyle = '#f0c040'; g.fillRect(0, 30, W, 8); g.fillRect(W - 40, 0, 8, H); });
  const hm = new THREE.MeshPhysicalMaterial({ map: ht, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.03, side: THREE.DoubleSide, envMapIntensity: 1.3 }); wA(gfHullGeo(5.2, 2.0, 0.85, o), hm, 0, 0, 0, G);
  const chr = gfM('#e8eef4', 0.08, 1, { metalness: 1 }); gfRim(5.2, 2.0, 0.85, o, 0.035, chr, G);
  const deck = wA(box(1.7, 0.05, 3.4), gfM('#c89a62', 0.45, 0.8), 0, -0.25, -0.3, G);
  const ws = new THREE.CylinderGeometry(0.85, 0.85, 0.45, 24, 1, true, -1.1, 2.2); const wsm = wA(ws, new THREE.MeshPhysicalMaterial({ color: '#9ad0f0', roughness: 0.02, transmission: 0.2, transparent: true, opacity: 0.45, clearcoat: 1, side: THREE.DoubleSide }), 0, 0.2, 0.4, G); wsm.rotation.x = -0.35;
  for (const x of [-0.45, 0.45]) { wA(box(0.55, 0.12, 0.55), gfM('#f4f0e8', 0.35, 0.6), x, -0.12, -0.35, G); wA(box(0.55, 0.55, 0.12), gfM('#f4f0e8', 0.35, 0.6), x, 0.1, -0.62, G); }
  wA(box(1.6, 0.12, 0.6), gfM('#f4f0e8', 0.35, 0.6), 0, -0.12, -1.7, G); const wh = wA(new THREE.TorusGeometry(0.15, 0.02, 8, 20), chr, -0.4, 0.12, 0.05, G); wh.rotation.x = -0.6;
  const mot = new THREE.Group(); mot.position.set(0, 0.0, -2.7); G.add(mot); wA(rbox(0.42, 0.55, 0.4, 0.08), gfM('#141418', 0.2, 1), 0, 0.15, 0, mot); wA(box(0.12, 0.8, 0.14), gfM('#141418', 0.3, 1), 0, -0.45, -0.05, mot); wA(box(0.43, 0.06, 0.41), chr, 0, 0.0, 0, mot);
  for (const s of [-1, 1]) { const rl = wA(cyl(0.02, 0.02, 1.6, 8), chr, s * 0.62, 0.22, 1.3, G); rl.rotation.x = Math.PI / 2; }
  const nm = gfT(512, 128, (g, W, H) => { g.clearRect(0, 0, W, H); g.font = '900 96px Georgia'; g.textAlign = 'center'; g.fillStyle = '#c8901e'; g.fillText('GOLDEN REX', W / 2, 96); g.fillStyle = '#ffd860'; g.fillText('GOLDEN REX', W / 2 - 3, 93); });
  for (const s of [-1, 1]) { const p = wA(new THREE.PlaneGeometry(1.4, 0.35), new THREE.MeshBasicMaterial({ map: nm, transparent: true, side: THREE.DoubleSide }), s * 0.93, -0.32, 0.6, G); p.rotation.y = s * Math.PI / 2 - s * 0.12; p.castShadow = false; }
  return G; };
const gfTrawler = (parent, x, z, ry, col) => { const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; parent.add(G); const o = { stern: 0.7, bow: 0.05, sheer: 0.2, vee: 1.2 };
  const hm = new THREE.MeshPhysicalMaterial({ map: GFPLANK(col, x | 0, false), roughness: 0.5, clearcoat: 0.6, side: THREE.DoubleSide }); wA(gfHullGeo(9, 3.2, 1.8, o), hm, 0, 0, 0, G); gfRim(9, 3.2, 1.8, o, 0.08, gfM('#f4f0e6', 0.5, 0.4), G);
  wA(box(2.8, 0.1, 7), gfM('#a87a4a', 0.6, 0.2), 0, -0.3, 0, G); const cab = wA(rbox(1.9, 1.8, 2.0, 0.12), gfM('#f4f2ea', 0.4, 0.6), 0, 0.6, -1.2, G); wA(rbox(2.1, 0.15, 2.2, 0.05), gfM(col, 0.4, 0.8), 0, 1.55, -1.2, G);
  for (const s of [-1, 1]) wA(box(0.02, 0.5, 1.2), gfM('#2a4a6a', 0.05, 1), s * 0.96, 0.9, -1.2, G); wA(box(1.2, 0.5, 0.02), gfM('#2a4a6a', 0.05, 1), 0, 0.9, -0.19, G);
  wA(cyl(0.07, 0.09, 5, 10), gfM('#d8d0c0', 0.5, 0.2), 0, 2.2, 1.6, G); const bm = wA(cyl(0.05, 0.05, 3.2, 8), gfM('#d8d0c0', 0.5, 0.2), 0, 1.6, 2.6, G); bm.rotation.x = 1.0;
  const nt = wA(new THREE.SphereGeometry(0.6, 12, 8), gfM('#3a6a4a', 0.9, 0), 0.6, -0.1, 2.6, G); nt.scale.set(1.2, 0.5, 1.4); const fl = wA(new THREE.PlaneGeometry(0.6, 0.4), gfM('#e8281e', 0.6, 0, { side: THREE.DoubleSide }), 0.3, 4.5, 1.6, G);
  for (let k = 0; k < 4; k++) wA(new THREE.TorusGeometry(0.25, 0.08, 8, 16), gfM(['#ff7a1a', '#f4f4f4'][k % 2], 0.4, 0.6), 1.62, 0.0, -2 + k * 1.2, G).rotation.y = Math.PI / 2;
  return G; };
// ---------- water ----------
const GFWNOR = (() => { const t = lWaterNor.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 60); t.needsUpdate = true; return t; })();
const GFWNOR2 = (() => { const t = lWaterNor.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(160, 160); t.needsUpdate = true; return t; })();
const GFWATH = new THREE.MeshPhysicalMaterial({ color: '#0c5a7a', roughness: 0.06, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05, normalMap: GFWNOR, normalScale: new THREE.Vector2(0.55, 0.55), envMapIntensity: 1.0, transparent: true, opacity: 0.97 });
const GFWATO = new THREE.MeshPhysicalMaterial({ color: '#0e5a80', roughness: 0.05, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05, normalMap: GFWNOR2, normalScale: new THREE.Vector2(0.5, 0.5), envMapIntensity: 1.0, transparent: true, opacity: 0.6 });
const GFDARK = gfT(512, 512, (g, W, H) => { const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2); gr.addColorStop(0, 'rgba(2,8,16,0.92)'); gr.addColorStop(0.6, 'rgba(2,10,20,0.8)'); gr.addColorStop(1, 'rgba(2,10,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
// ---------- splashes ----------
const GFSPL = []; { const rm = () => new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }); for (let i = 0; i < 6; i++) { const G = new THREE.Group(); GFG.add(G); G.visible = false; const rings = [0, 1].map(() => { const r = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 40), rm()); r.rotation.x = -Math.PI / 2; r.userData.ndSkip = true; G.add(r); return r; });
  const dm = new THREE.MeshStandardMaterial({ color: '#f4fbff', roughness: 0.1, transparent: true, opacity: 0.9 }); const drops = []; for (let k = 0; k < 22; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), dm); d.userData.ndSkip = true; G.add(d); drops.push(d); } G.userData = { rings, drops }; GFSPL.push(G); } }
// ---------- gulls ----------
const GFGULL = []; { const bm = gfM('#f6f6f4', 0.6, 0.2), wm = gfM('#e8eaec', 0.6, 0.2), tm = gfM('#2a2a2e', 0.6, 0); for (let i = 0; i < 8; i++) { const G = new THREE.Group(); GFG.add(G); const b = wA(new THREE.SphereGeometry(0.16, 10, 8), bm, 0, 0, 0, G); b.scale.set(0.8, 0.7, 1.8); wA(new THREE.ConeGeometry(0.03, 0.1, 6), gfM('#f0b020', 0.4), 0, 0, 0.32, G).rotation.x = Math.PI / 2;
  const W = [-1, 1].map((s) => { const P = new THREE.Group(); P.position.set(s * 0.1, 0.03, 0); G.add(P); const w = wA(box(0.7, 0.02, 0.22), wm, s * 0.35, 0, 0, P); wA(box(0.2, 0.025, 0.2), tm, s * 0.62, 0, -0.01, P); return P; }); G.userData.w = W; GFGULL.push(G); } }
// ---------- luxury harbor buildings ----------
const GFGOLDM = gfM('#f0c040', 0.15, 1, { metalness: 1, envMapIntensity: 1.6 });
const gfBay = (wall, trim, shut, lit) => gfT(256, 290, (c, W, H) => { c.fillStyle = wall; c.fillRect(0, 0, W, H); const r = GFR(wall.length + lit);
  for (let k = 0; k < 900; k++) { c.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},0.03)`; c.fillRect(r() * W, r() * H, 3, 3); }
  c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(0, H - 14, W, 14); c.fillStyle = trim; c.fillRect(0, H - 18, W, 6);
  const wx = 78, wy = 66, ww = 100, wh = 170; c.fillStyle = shut; c.fillRect(wx - 40, wy, 36, wh); c.fillRect(wx + ww + 4, wy, 36, wh); c.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = wy + 8; y < wy + wh; y += 10) { c.fillRect(wx - 38, y, 32, 2); c.fillRect(wx + ww + 6, y, 32, 2); }
  c.fillStyle = trim; c.fillRect(wx - 10, wy - 10, ww + 20, wh + 22); c.beginPath(); c.moveTo(wx - 18, wy - 12); c.lineTo(wx + ww / 2, wy - 46); c.lineTo(wx + ww + 18, wy - 12); c.fill(); c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(wx - 18, wy - 12, ww + 36, 4);
  const gr = c.createLinearGradient(0, wy, 0, wy + wh); if (lit) { gr.addColorStop(0, '#fff0c0'); gr.addColorStop(1, '#e8a850'); } else { gr.addColorStop(0, '#9ad0f0'); gr.addColorStop(0.5, '#3a6a9a'); gr.addColorStop(1, '#1a3a5a'); } c.fillStyle = gr; c.fillRect(wx, wy, ww, wh);
  c.fillStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.moveTo(wx + 10, wy + wh); c.lineTo(wx + 40, wy); c.lineTo(wx + 56, wy); c.lineTo(wx + 26, wy + wh); c.fill();
  c.fillStyle = trim; c.fillRect(wx + ww / 2 - 3, wy, 6, wh); for (const y of [wy + wh / 3, wy + wh * 2 / 3]) c.fillRect(wx, y - 2, ww, 4); c.fillStyle = '#c89a30'; c.fillRect(wx + ww / 2 - 5, wy + wh / 2, 10, 4); });
const gfShop = (wall, aw1, aw2, name) => gfT(512, 360, (c, W, H) => { c.fillStyle = wall; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 0; y < H; y += 36) c.fillRect(0, y, W, 3);
  for (const x0 of [24, 268]) { c.fillStyle = '#1a1a1e'; c.fillRect(x0, 80, 220, 280); c.beginPath(); c.arc(x0 + 110, 80, 110, Math.PI, 0); c.fill(); const gr = c.createLinearGradient(0, 40, 0, 360); gr.addColorStop(0, '#ffe8b0'); gr.addColorStop(1, '#d89040'); c.fillStyle = gr; c.fillRect(x0 + 10, 90, 200, 270); c.beginPath(); c.arc(x0 + 110, 90, 100, Math.PI, 0); c.fill();
    c.strokeStyle = '#c89a30'; c.lineWidth = 6; c.strokeRect(x0 + 10, 90, 200, 270); c.beginPath(); c.moveTo(x0 + 110, -10); c.lineTo(x0 + 110, 360); c.stroke(); const r = GFR(x0); for (let k = 0; k < 10; k++) { c.fillStyle = ['#c8281e', '#2a6ab0', '#f0c040', '#ffffff', '#2a8a4a'][k % 5]; c.fillRect(x0 + 20 + r() * 170, 220 + r() * 120, 16, 24); } }
  c.fillStyle = '#1a1a1e'; c.fillRect(0, 0, W, 40); c.fillStyle = '#f0c040'; c.font = '900 30px Georgia'; c.textAlign = 'center'; c.fillText(name, W / 2, 30); });
const GFSHOPS = [['#f4ece0', 'HARBOR CAFE'], ['#f8e0d0', 'PEARL JEWELERS'], ['#e8f0f4', 'CAPTAIN\'S GRILL'], ['#f4f0d8', 'BOUTIQUE MARIN'], ['#f0e4ec', 'GELATO'], ['#e8ecdc', 'YACHT SUPPLY']];
const GFPAL = [['#f6e6c8', '#ffffff', '#2a5a8a'], ['#f4c8b0', '#fffaf0', '#2a6a5a'], ['#cfe4ee', '#ffffff', '#1a3a6a'], ['#f8f0e0', '#e8dcc0', '#6a2a2a'], ['#f2d8e0', '#ffffff', '#2a4a7a'], ['#e8e0b8', '#ffffff', '#3a5a3a']];
const GFROOF = pbr('roof_tiles_14', [4, 3], { color: '#b8c4d8', roughness: 0.5 }), GFSAND = pbr('white_sandstone_bricks', [2, 2], { color: '#ffffff' });
const gfLux = (g, x, z, w, fl, i, dome) => { const G = new THREE.Group(); G.position.set(x, 0, z); g.add(G); const [wall, trim, shut] = GFPAL[i % GFPAL.length]; const FH = 3.4, d = 9, H = 4.2 + fl * FH;
  const sh = GFSHOPS[i % GFSHOPS.length]; const st = gfShop(sh[0], 0, 0, sh[1]); const gm = new THREE.MeshStandardMaterial({ map: st, roughness: 0.5, emissive: '#ffffff', emissiveMap: st, emissiveIntensity: 0.15 }); st.repeat.set(Math.max(1, Math.round(w / 6)), 1);
  wA(box(w, 4.2, d), [GFSAND, GFSAND, GFSAND, GFSAND, gm, GFSAND], 0, 2.1, 0, G);
  const bt = gfBay(wall, trim, shut, i % 3 === 1 ? 1 : 0); bt.repeat.set(Math.round(w / 3), fl); const bm = new THREE.MeshStandardMaterial({ map: bt, roughness: 0.6 });
  wA(box(w, fl * FH, d), bm, 0, 4.2 + fl * FH / 2, 0, G);
  for (let k = 0; k <= fl; k++) wA(box(w + 0.3, 0.22, d + 0.3), gfM(trim, 0.4, 0.6), 0, 4.2 + k * FH, 0, G);
  wA(box(w + 0.7, 0.5, d + 0.7), gfM(trim, 0.4, 0.6), 0, H + 0.2, 0, G); for (const s of [-1, 1]) wA(box(0.5, H, 0.5), gfM(trim, 0.4, 0.6), s * (w / 2 - 0.1), H / 2, d / 2 - 0.1, G);
  // balconies with gold rails on floor 1
  const nb = Math.round(w / 3); for (let k = 0; k < nb; k++) { const bx = -w / 2 + (k + 0.5) * w / nb; wA(box(1.6, 0.14, 0.8), gfM(trim, 0.4, 0.6), bx, 4.2 + FH + 0.05, d / 2 + 0.4, G); wA(box(1.6, 0.05, 0.05), GFGOLDM, bx, 4.2 + FH + 1.0, d / 2 + 0.78, G); for (let q = 0; q < 9; q++) wA(cyl(0.02, 0.02, 0.9, 6), GFGOLDM, bx - 0.76 + q * 0.19, 4.2 + FH + 0.55, d / 2 + 0.78, G); }
  // awnings over shops
  const aw = gfT(256, 64, (c, W) => { for (let x = 0; x < W; x += 32) { c.fillStyle = (x / 32) % 2 ? '#ffffff' : ['#1e4a8a', '#8a1e2a', '#1e6a4a'][i % 3]; c.fillRect(x, 0, 32, 64); } }); aw.repeat.set(Math.round(w / 2), 1);
  const awm = wA(box(w - 0.6, 0.05, 1.8), new THREE.MeshStandardMaterial({ map: aw, roughness: 0.6 }), 0, 3.6, d / 2 + 0.9, G); awm.rotation.x = 0.28;
  // roof
  if (dome) { const db = wA(cyl(w * 0.32, w * 0.34, 1.6, 32), gfM(trim, 0.4, 0.6), 0, H + 1.2, 0, G); const dm = wA(new THREE.SphereGeometry(w * 0.3, 32, 16, 0, 6.3, 0, Math.PI / 2), GFGOLDM, 0, H + 2.0, 0, G); wA(cyl(0.08, 0.08, 2.4, 8), GFGOLDM, 0, H + 2 + w * 0.3 + 1, 0, G); wA(new THREE.SphereGeometry(0.25, 12, 8), GFGOLDM, 0, H + 2 + w * 0.3 + 2.2, 0, G); }
  else { const rf = new THREE.ConeGeometry(1, 1, 4, 1); rf.rotateY(Math.PI / 4); const r = wA(rf, GFROOF, 0, H + 0.45 + 1.6, 0, G); r.scale.set((w + 0.8) * 0.72, 3.2, (d + 0.8) * 0.72);
    for (const s of [-1, 1]) { wA(box(0.7, 1.8, 0.7), GFSAND, s * w * 0.28, H + 1.6, -1.5, G); wA(box(0.85, 0.15, 0.85), gfM(trim, 0.4, 0.6), s * w * 0.28, H + 2.55, -1.5, G); }
    const dr = new THREE.Group(); dr.position.set(0, H + 1.0, d / 2 - 0.4); G.add(dr); wA(box(1.4, 1.4, 1.2), gfM(wall, 0.5, 0.4), 0, 0.6, 0, dr); const drr = new THREE.ConeGeometry(1, 1, 4, 1); drr.rotateY(Math.PI / 4); wA(drr, GFROOF, 0, 1.6, 0, dr).scale.set(1.15, 0.8, 1.0); wA(box(0.8, 0.9, 0.05), gfM('#2a4a6a', 0.05, 1), 0, 0.6, 0.62, dr); }
  return G; };
const gfPalm = (g, px, pz, h, lean, ry) => { const G = new THREE.Group(); G.position.set(px, 0, pz); G.rotation.y = ry; g.add(G); const TRK = pbr('eucalyptus_bark', [1, 2], { color: '#c8a070' }), FR = new THREE.MeshStandardMaterial({ color: '#2a8a3a', roughness: 0.5, side: THREE.DoubleSide });
  let x = 0, y = 0; for (let k = 0; k < 10; k++) { const s = wA(cyl(0.16 - k * 0.006, 0.18 - k * 0.006, h / 10 + 0.02, 10), TRK, x, y + h / 20, 0, G); s.rotation.z = -lean * k / 10; x += Math.sin(lean * k / 10) * h / 10; y += Math.cos(lean * k / 10) * h / 10; }
  for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2, L = 2.8; const shp = new THREE.Shape(); shp.moveTo(0, 0); shp.quadraticCurveTo(L * 0.5, 0.4, L, 0); shp.quadraticCurveTo(L * 0.5, -0.4, 0, 0); const f = wA(new THREE.ShapeGeometry(shp, 8), FR, x, y, 0, G); f.rotation.set(0, -a, -0.5 - (i % 2) * 0.25); }
  wA(cyl(0.45, 0.4, 0.5, 16), gfM('#f4f0e8', 0.3, 0.8), 0, 0.25, 0, G); wA(new THREE.TorusGeometry(0.45, 0.04, 6, 24), GFGOLDM, 0, 0.5, 0, G).rotation.x = Math.PI / 2; };
const gfLamp = (g, x, z) => { const blk = gfM('#141418', 0.25, 1, { metalness: 0.5 }); wA(cyl(0.22, 0.28, 0.5, 12), blk, x, 0.25, z, g); wA(cyl(0.07, 0.1, 3.8, 10), blk, x, 2.2, z, g); for (const y of [0.7, 2.2, 3.9]) wA(new THREE.TorusGeometry(0.11, 0.03, 6, 14), GFGOLDM, x, y, z, g).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) { const arm = wA(new THREE.TorusGeometry(0.4, 0.035, 6, 14, Math.PI), blk, x + s * 0.4, 3.9, z, g); wA(cyl(0.16, 0.12, 0.45, 8), new THREE.MeshStandardMaterial({ color: '#fff4d0', emissive: '#ffd890', emissiveIntensity: 0.8 }), x + s * 0.8, 3.75, z, g); wA(new THREE.ConeGeometry(0.22, 0.25, 8), blk, x + s * 0.8, 4.08, z, g); } };
const gfLuxRow = (g) => { let x = -58; const L = [[9, 3, 0], [8, 4, 1], [10, 3, 2], [12, 4, 3, 1], [8, 3, 4], [9, 4, 5], [10, 3, 0], [8, 4, 1], [9, 3, 2], [10, 4, 3], [9, 3, 4], [8, 4, 5]];
  for (const [w, fl, i, dome] of L) { gfLux(g, x + w / 2, -17, w, fl, i, dome); x += w + 0.3; }
  x = -60; for (const [w, fl, i] of [[12, 4, 3], [10, 5, 1], [12, 4, 5], [11, 5, 2], [12, 4, 0], [10, 5, 4], [12, 4, 2], [11, 5, 1], [12, 4, 3], [10, 5, 0]]) { const G = gfLux(g, x + w / 2, -28, w, fl, i + 1, 0); G.position.y = 3; x += w + 0.3; }
  // promenade dressing
  for (let x2 = -50; x2 <= 50; x2 += 10) { gfPalm(g, x2, -6.5, 5.5 + (x2 % 20 === 0 ? 1 : 0), 0.25, x2 * 0.3); gfLamp(g, x2 + 5, -3.4); }
  for (let x2 = -48; x2 <= 48; x2 += 10) { wA(box(1.8, 0.08, 0.5), gfM('#8a5a34', 0.4, 0.8), x2 + 2.5, 0.48, -8.6, g); wA(box(1.8, 0.5, 0.06), gfM('#8a5a34', 0.4, 0.8), x2 + 2.5, 0.75, -8.85, g); for (const s of [-1, 1]) wA(box(0.06, 0.46, 0.5), gfM('#141418', 0.3, 1, { metalness: 0.5 }), x2 + 2.5 + s * 0.85, 0.23, -8.6, g);
    const pl = wA(box(1.2, 0.6, 0.6), gfM('#f4f0e8', 0.3, 0.8), x2 - 2.5, 0.3, -9.0, g); for (let k = 0; k < 7; k++) wA(new THREE.SphereGeometry(0.13, 8, 6), gfM(['#e8304a', '#f4f4f4', '#f0c040', '#c84ad8'][k % 4], 0.6, 0.2), x2 - 3 + k * 0.17, 0.66, -9.0 + (k % 2) * 0.15, g); }
  // cafe tables
  for (let k = 0; k < 6; k++) { const cx = -30 + k * 11, cz = -11.5; wA(cyl(0.4, 0.4, 0.04, 16), gfM('#f4f4f0', 0.2, 1), cx, 0.75, cz, g); wA(cyl(0.04, 0.04, 0.75, 8), GFGOLDM, cx, 0.38, cz, g); const um = wA(new THREE.ConeGeometry(1.5, 0.5, 12, 1, true), gfM(['#f4f4f0', '#1e4a8a'][k % 2], 0.5, 0.3, { side: THREE.DoubleSide }), cx, 2.5, cz, g); wA(cyl(0.03, 0.03, 2.4, 6), GFGOLDM, cx, 1.3, cz, g); }
  // bunting
  { const pts = []; for (let k = 0; k <= 30; k++) pts.push(new THREE.Vector3(-30 + k * 2, 5.2 - Math.sin(k / 5 * Math.PI) * 0.0 - Math.abs(Math.sin(k * Math.PI / 6)) * 0.6, -7)); for (let k = 0; k < 30; k++) { const f = wA(new THREE.ConeGeometry(0.22, 0.45, 3), gfM(['#c8281e', '#f4f4f0', '#1e4a8a', '#f0c040'][k % 4], 0.5, 0.3), pts[k].x + 1, pts[k].y - 0.25, -7, g); f.rotation.z = Math.PI; } }
  // luxury yachts in the marina
  for (const [yx, yz, ry] of [[-30, 14, 0.1], [24, 20, -0.2], [-44, 26, 0.3]]) { const Y = gfSpeedboat(g); Y.position.set(yx, -0.6, yz); Y.rotation.y = ry; Y.scale.setScalar(2.4); const cab = wA(rbox(1.4, 0.7, 2.0, 0.15), gfM('#f8f8f6', 0.1, 1), 0, 0.35, -0.5, Y); wA(box(1.42, 0.25, 1.6), gfM('#1a2a3a', 0.05, 1), 0, 0.45, -0.4, Y); wA(rbox(1.0, 0.35, 1.0, 0.1), gfM('#f8f8f6', 0.1, 1), 0, 0.85, -0.8, Y); }
};
// ---------- sets ----------
const GFH = wmSet('H', 2400), GFO = wmSet('O', 2600), GFU = wmSet('U', 2800);
const GFS = {};
{ const g = GFH; const wat = wA(new THREE.PlaneGeometry(900, 900), GFWATH, 0, -1.0, 300, g, false); wat.rotation.x = -Math.PI / 2; wat.receiveShadow = true;
  const flo = wA(new THREE.PlaneGeometry(900, 900), new THREE.MeshStandardMaterial({ color: '#0e4a5a', roughness: 1 }), 0, -4, 300, g, false); flo.rotation.x = -Math.PI / 2;
  // quay
  const qs = pbr('marble_01', [48, 14], { color: '#ffffff', roughness: 0.35 }); const q = wA(new THREE.PlaneGeometry(160, 46), qs, 0, 0.0, -25, g, false); q.rotation.x = -Math.PI / 2; q.receiveShadow = true;
  const wallT = gfT(512, 256, (c, W, H) => { c.fillStyle = '#9a8e7e'; c.fillRect(0, 0, W, H); const r = GFR(4); for (let y = 0; y < H; y += 40) for (let x = (y / 40) % 2 ? -30 : 0; x < W; x += 60) { c.fillStyle = `rgb(${140 + r() * 40},${128 + r() * 36},${112 + r() * 30})`; c.fillRect(x + 2, y + 2, 56, 36); } c.fillStyle = 'rgba(20,60,40,0.55)'; c.fillRect(0, H * 0.72, W, H * 0.28); }, 40, 1);
  wA(box(160, 1.6, 0.8), pbr('white_sandstone_bricks', [60, 1], { color: '#f4ece0' }), 0, -0.8, -2.4, g); wA(box(160, 0.18, 0.75), gfM('#f4f0e8', 0.25, 0.8), 0, 0.09, -2.35, g); wA(box(160, 0.05, 0.05), gfM('#f0c040', 0.15, 1, { metalness: 1 }), 0, 0.19, -1.99, g);
  for (let x = -60; x <= 60; x += 7) { if (Math.abs(x) < 3) continue; wA(cyl(0.16, 0.2, 0.5, 14), gfM('#1a1a20', 0.3, 1, { metalness: 0.6 }), x, 0.25, -2.6, g); wA(new THREE.SphereGeometry(0.2, 14, 8, 0, 6.3, 0, 1.6), gfM('#1a1a20', 0.3, 1, { metalness: 0.6 }), x, 0.5, -2.6, g); }
  // jetty
  const pl = pbr('weathered_brown_planks', [2, 10], { color: '#c09a6a' }); const dk = wA(box(3.2, 0.2, 18), pl, 0, -0.1, 7, g); dk.receiveShadow = true;
  for (let z = -1; z <= 16; z += 2) for (const s of [-1, 1]) { wA(cyl(0.15, 0.16, 2.6, 10), gfM('#5a4028', 0.8, 0), s * 1.55, -1.1, z, g); wA(new THREE.TorusGeometry(0.17, 0.035, 6, 14), gfM('#c8a870', 0.9, 0), s * 1.55, -0.6, z, g).rotation.x = Math.PI / 2; }
  for (const z of [3, 9, 15]) for (const s of [-1, 1]) { wA(cyl(0.12, 0.12, 0.6, 10), gfM('#5a4028', 0.8, 0), s * 1.45, 0.3, z, g); }
  GFS.jetEnd = 16;
  // fish market stall
  { const M = new THREE.Group(); M.position.set(-7, 0, -5.5); g.add(M); const aw = gfT(512, 128, (c, W, H) => { for (let x = 0; x < W; x += 64) { c.fillStyle = (x / 64) % 2 ? '#f4f2ea' : '#2a6ab0'; c.fillRect(x, 0, 64, H); } c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(0, H - 14, W, 14); });
    wA(box(4.4, 0.9, 1.3), gfM('#8a5a34', 0.6, 0.3), 0, 0.45, 0, M); wA(box(4.5, 0.08, 1.4), gfM('#e8eef4', 0.2, 1, { metalness: 0.6 }), 0, 0.94, 0, M);
    const ice = wA(box(4.2, 0.12, 1.2), new THREE.MeshPhysicalMaterial({ color: '#e8f6ff', roughness: 0.25, clearcoat: 1, transmission: 0.1 }), 0, 1.02, 0, M);
    for (const x of [-2.15, 2.15]) for (const z of [-0.6, 0.6]) wA(cyl(0.06, 0.06, 2.6, 8), gfM('#e8eef4', 0.3, 1, { metalness: 0.6 }), x, 1.3, z, M);
    const awm = wA(box(4.7, 0.06, 1.8), new THREE.MeshStandardMaterial({ map: aw, roughness: 0.7 }), 0, 2.65, 0.1, M); awm.rotation.x = -0.18;
    const sgT = gfT(512, 160, (c, W, H) => { c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, W, H); c.strokeStyle = '#f0c040'; c.lineWidth = 8; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = '#ffffff'; c.font = '900 64px Georgia'; c.textAlign = 'center'; c.fillText('FRESH FISH', W / 2, 104); });
    const sg = wA(new THREE.PlaneGeometry(3.2, 1.0), new THREE.MeshStandardMaterial({ map: sgT, roughness: 0.4 }), 0, 3.25, 0.62, M); sg.castShadow = false;
    const prT = gfT(256, 320, (c, W, H) => { c.fillStyle = '#2a2018'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c8a060'; c.lineWidth = 10; c.strokeRect(5, 5, W - 10, H - 10); c.fillStyle = '#ffd040'; c.font = '900 52px Georgia'; c.textAlign = 'center'; c.fillText('GOLD', W / 2, 74); c.fillText('FISH', W / 2, 130); c.fillStyle = '#ffffff'; c.font = '900 110px Georgia'; c.fillText('$50', W / 2, 262); });
    const pr = wA(new THREE.PlaneGeometry(0.62, 0.78), new THREE.MeshStandardMaterial({ map: prT, roughness: 0.4 }), 1.4, 1.5, 0.45, M); pr.rotation.x = -0.25; pr.castShadow = false; wA(cyl(0.015, 0.015, 0.5, 6), gfM('#3a2a1a'), 1.4, 1.2, 0.45, M);
    const r = GFR(8); for (let i = 0; i < 12; i++) { const f = gfFishMk(i >= 3, false); f.scale.setScalar(i < 3 ? 0.55 : 0.4); f.position.set(i < 3 ? 1.0 + i * 0.32 : -1.8 + (i - 3) * 0.35, 1.13, (i % 2 ? -0.2 : 0.25)); f.rotation.set(0, 0.6 + r() * 0.4, Math.PI / 2); M.add(f); }
    for (let i = 0; i < 6; i++) wA(box(0.6, 0.35, 0.45), gfM('#b8905a', 0.7, 0.1), -3.2 + (i % 3) * 0.1, 0.18 + Math.floor(i / 3) * 0.36, -1.0 + (i % 3) * 0.6, M);
    GFS.market = M; }
  // nets + barrels + lobster pots + rack
  { const nT = gfT(256, 256, (c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = 'rgba(40,90,70,1)'; c.lineWidth = 3; for (let k = -W; k < W * 2; k += 22) { c.beginPath(); c.moveTo(k, 0); c.lineTo(k + H, H); c.stroke(); c.beginPath(); c.moveTo(k, H); c.lineTo(k + H, 0); c.stroke(); } }, 3, 2);
    const nm = new THREE.MeshStandardMaterial({ map: nT, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.9 });
    for (const x of [5.5, 9.5]) { wA(cyl(0.06, 0.06, 2.6, 8), gfM('#5a4028'), x, 1.3, -5, g); } wA(cyl(0.05, 0.05, 4.2, 8), gfM('#5a4028'), 7.5, 2.55, -5, g).rotation.z = Math.PI / 2;
    const net = wA(new THREE.PlaneGeometry(3.8, 2.3, 8, 6), nm, 7.5, 1.35, -5, g); const pa = net.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 2) * 0.1); net.geometry.computeVertexNormals();
    for (let i = 0; i < 5; i++) wA(new THREE.TorusGeometry(0.18, 0.06, 8, 16), gfM(['#ff7a1a', '#f4f4f4', '#e8c020'][i % 3], 0.4, 0.6), 5.8 + i * 0.8, 0.9 + (i % 2) * 0.4, -4.9, g);
    for (let i = 0; i < 4; i++) { const b = wA(cyl(0.32, 0.32, 0.85, 16), gfM('#7a4a24', 0.6, 0.3), -1.8 - i * 0.75, 0.42, -4.5 - (i % 2) * 0.5, g); for (const y of [0.15, 0.7]) wA(new THREE.TorusGeometry(0.325, 0.02, 6, 20), gfM('#2a2a2e', 0.4, 0.5, { metalness: 0.6 }), b.position.x, y, b.position.z, g).rotation.x = Math.PI / 2; }
    for (let i = 0; i < 3; i++) { const P = wA(cyl(0.35, 0.35, 0.5, 10, 1, true), nm, 12 + i * 0.8, 0.25, -4.2, g); wA(cyl(0.36, 0.36, 0.04, 10), gfM('#8a5a34'), 12 + i * 0.8, 0.0, -4.2, g); }
    // net pile + crate where Sam mends
    const np = wA(new THREE.SphereGeometry(0.6, 14, 10), new THREE.MeshStandardMaterial({ color: '#3a6a5a', roughness: 0.95, bumpMap: nT, bumpScale: 3 }), -0.6, 0.12, 1.2, g); np.scale.set(1.1, 0.35, 0.9);
    wA(box(0.6, 0.45, 0.5), gfM('#a87a4a', 0.7, 0.1), 0.6, 0.22, 1.0, g); GFS.netM = nm; }
  // houses along the quay
  gfLuxRow(g);
  const hill = wA(new THREE.SphereGeometry(1, 24, 12), new THREE.MeshStandardMaterial({ color: '#5a8a4a', roughness: 1 }), 0, -10, -60, g, false); hill.scale.set(120, 40, 30);
  // lighthouse + breakwater
  { const L = new THREE.Group(); L.position.set(26, -1, 58); g.add(L); const sT = gfT(64, 512, (c, W, H) => { for (let y = 0; y < H; y += 128) { c.fillStyle = '#f4f2ee'; c.fillRect(0, y, W, 64); c.fillStyle = '#d0202a'; c.fillRect(0, y + 64, W, 64); } });
    wA(cyl(1.4, 2.2, 14, 24), gfM('#ffffff', 0.35, 0.8, { map: sT }), 0, 8, 0, L); wA(cyl(2.0, 2.0, 0.4, 24), gfM('#2a2a2e', 0.3, 0.8), 0, 15.2, 0, L); wA(cyl(1.15, 1.15, 1.8, 16), new THREE.MeshPhysicalMaterial({ color: '#fff4c0', emissive: '#ffd060', emissiveIntensity: 0.6, roughness: 0.1, clearcoat: 1 }), 0, 16.3, 0, L);
    wA(new THREE.ConeGeometry(1.4, 1.4, 24), gfM('#d0202a', 0.3, 1), 0, 17.9, 0, L); const r = GFR(11);
    for (let i = 0; i < 40; i++) { const k = wA(new THREE.DodecahedronGeometry(1 + r() * 1.4, 0), gfM('#6a6460', 0.9, 0.1), -26 + i * 1.6 + r(), -0.6 + r() * 0.4, -2 + r() * 4, L); k.rotation.set(r() * 3, r() * 3, 0); } }
  // moored trawlers
  gfTrawler(g, -12, 10, 0.2, '#c84a2a').position.y = -1.1; gfTrawler(g, 13, 13, -0.15, '#2a6a4a').position.y = -1.1; gfTrawler(g, -22, 22, 0.5, '#2a4a8a').position.y = -1.1;
  GFS.row = gfRowboat(g); GFS.speed = gfSpeedboat(g);
  // gold coin piles (end): in Sam's boat
}
{ const g = GFO; const wat = wA(new THREE.PlaneGeometry(2400, 2400), GFWATO, 0, 0, 0, g, false); wat.rotation.x = -Math.PI / 2; wat.receiveShadow = true;
  const fl = wA(new THREE.PlaneGeometry(2400, 2400), new THREE.MeshBasicMaterial({ color: '#1a6474' }), 0, -7, 0, g, false); fl.rotation.x = -Math.PI / 2;
  const dk = wA(new THREE.PlaneGeometry(90, 90), new THREE.MeshBasicMaterial({ map: GFDARK, transparent: true, depthWrite: false }), 0, 0.03, -60, g, false); dk.rotation.x = -Math.PI / 2; dk.userData.ndSkip = true; GFS.dark = dk;
  // the wreck silhouette under the black water
  const sil = new THREE.Group(); sil.position.set(0, -5.5, -60); g.add(sil); const sm = new THREE.MeshBasicMaterial({ color: '#03090c' }); const hb = wA(new THREE.SphereGeometry(1, 20, 10), sm, 0, 0, 0, sil, false); hb.scale.set(3.2, 1.2, 12); wA(box(0.4, 0.3, 9), sm, 2.5, 1.4, -3, sil, false).rotation.y = 0.4; GFS.sil = sil;
  // sea stacks / rocks
  const r = GFR(21); const rm = new THREE.MeshStandardMaterial({ color: '#5a5650', roughness: 0.92, bumpMap: GFSCALES, bumpScale: 0.2 });
  for (const [x, z, s] of [[9, -12, 3], [12, -16, 4.5], [6.5, -18, 2.5], [-11, -20, 3.5], [-14, -24, 5], [-8, -26, 2.2], [30, -40, 6], [-34, -46, 7]]) { const k = wA(new THREE.DodecahedronGeometry(1, 1), rm, x, s * 0.4, z, g); k.scale.set(s * 0.8, s * 1.3, s * 0.7); k.rotation.set(r(), r() * 3, r() * 0.3);
    const f = wA(new THREE.RingGeometry(s * 0.7, s * 1.0, 24), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, depthWrite: false }), x, 0.04, z, g, false); f.rotation.x = -Math.PI / 2; f.userData.ndSkip = true; }
  // warning buoy
  { const B = new THREE.Group(); B.position.set(-5, 0, -34); g.add(B); wA(new THREE.SphereGeometry(0.6, 16, 10), gfM('#d0202a', 0.3, 1), 0, 0.1, 0, B); wA(cyl(0.12, 0.2, 1.6, 10), gfM('#f4f4f0', 0.3, 1), 0, 1.0, 0, B); wA(new THREE.ConeGeometry(0.3, 0.5, 4), gfM('#141418', 0.3, 1), 0, 2.0, 0, B); GFS.buoy = B; }
  // far coast + harbor town silhouette
  const co = wA(new THREE.SphereGeometry(1, 24, 12), new THREE.MeshStandardMaterial({ color: '#4a7a4a', roughness: 1 }), 60, -30, 380, g, false); co.scale.set(400, 50, 60);
  const co2 = wA(new THREE.SphereGeometry(1, 24, 12), new THREE.MeshStandardMaterial({ color: '#5a6a7a', roughness: 1 }), -300, -40, -500, g, false); co2.scale.set(300, 60, 60);
  for (let i = 0; i < 4; i++) { const tw = gfTrawler(g, 40 + i * 28, 70 + i * 12, 1.2 + i * 0.3, ['#c84a2a', '#2a6a4a', '#2a4a8a', '#c8a020'][i]); tw.position.y = -0.1; }
  GFS.rowO = gfRowboat(g); }
{ const g = GFU; const sand = wA(new THREE.PlaneGeometry(220, 220, 60, 60), new THREE.MeshStandardMaterial({ map: ORIP.map, bumpMap: ORIP.bump, bumpScale: 2, color: '#e8d8b0', roughness: 0.8 }), 0, 0, 0, g, false); sand.rotation.x = -Math.PI / 2; sand.receiveShadow = true;
  { const pa = sand.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, Math.sin(x * 0.15) * 0.4 + Math.cos(y * 0.11) * 0.5 + Math.sin((x + y) * 0.05) * 0.8); } sand.geometry.computeVertexNormals(); }
  // caustics
  const caT = gfT(512, 512, (c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = 'rgba(200,255,255,0.75)'; c.lineWidth = 5; const r = GFR(31); for (let i = 0; i < 70; i++) { c.beginPath(); const x = r() * W, y = r() * H, rr = 20 + r() * 40; for (let a = 0; a < 7; a += 0.7) { const q = rr * (0.7 + r() * 0.5); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.stroke(); } }, 30, 30);
  const ca = wA(new THREE.PlaneGeometry(220, 220), new THREE.MeshBasicMaterial({ map: caT, transparent: true, opacity: 0.09, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 1.1, 0, g, false); ca.rotation.x = -Math.PI / 2; ca.userData.ndSkip = true; GFS.caus = ca;
  // the ship (ocean.js galleon) + chest
  { const W = new THREE.Group(); W.position.set(3, 1.0, -15); W.rotation.set(0.05, 0.55, 0.32); g.add(W); GFS.wreck = W; const o = { stern: 0.75, bow: 0.05, sheer: 0.35, vee: 1.4 };
    const wt = gfT(512, 512, (c, Wd, H) => { c.fillStyle = '#4a3624'; c.fillRect(0, 0, Wd, H); const r = GFR(5); for (let y = 0; y < H; y += 24) { c.fillStyle = 'rgba(0,0,0,0.4)'; c.fillRect(0, y, Wd, 3); } for (let k = 0; k < 160; k++) { c.fillStyle = `rgba(${40 + r() * 40},${90 + r() * 60},${60 + r() * 30},${0.25 + r() * 0.4})`; c.beginPath(); c.ellipse(r() * Wd, r() * H, 6 + r() * 30, 4 + r() * 14, 0, 0, 7); c.fill(); } for (let k = 0; k < 6; k++) { c.fillStyle = '#060a0c'; c.beginPath(); c.ellipse(80 + r() * 350, 150 + r() * 250, 18 + r() * 30, 10 + r() * 20, r(), 0, 7); c.fill(); } }, 2, 1);
    const hm = new THREE.MeshStandardMaterial({ map: wt, roughness: 0.85, side: THREE.DoubleSide }); wA(gfHullGeo(18, 6, 3.6, o), hm, 0, 0, 0, W); gfRim(18, 6, 3.6, o, 0.14, gfM('#3a2a1a', 0.8, 0), W);
    wA(box(5, 0.2, 14), hm, 0, -0.5, -0.5, W); const cab = wA(box(5, 2.4, 3.6), hm, 0, 0.8, -6.6, W); for (let k = 0; k < 4; k++) { const wn = wA(box(0.6, 0.5, 0.05), gfM('#0a1a1a', 0.3, 0.5), -1.6 + k * 1.05, 1.1, -8.42, W); }
    for (let k = 0; k < 5; k++) { const cn = wA(cyl(0.16, 0.2, 1.4, 10), gfM('#2a2a24', 0.6, 0.2, { metalness: 0.6 }), 2.95, -0.6, -4 + k * 2, W); cn.rotation.z = Math.PI / 2; }
    const m1 = wA(cyl(0.22, 0.28, 9, 10), gfM('#4a3624', 0.8, 0), 0, 4, 2, W); const m2 = wA(cyl(0.2, 0.26, 5, 10), gfM('#4a3624', 0.8, 0), 0.5, 2, -3, W); m2.rotation.z = 0.5;
    const yard = wA(cyl(0.12, 0.12, 6, 8), gfM('#4a3624', 0.8, 0), 0, 7, 2, W); yard.rotation.z = Math.PI / 2;
    const sail = wA(new THREE.PlaneGeometry(5, 3.5, 6, 6), new THREE.MeshStandardMaterial({ color: '#b8b098', roughness: 0.9, side: THREE.DoubleSide, transparent: true, opacity: 0.85, alphaMap: gfT(256, 256, (c, Wd, H) => { c.fillStyle = '#fff'; c.fillRect(0, 0, Wd, H); c.fillStyle = '#000'; const r = GFR(3); for (let k = 0; k < 9; k++) { c.beginPath(); c.ellipse(r() * Wd, r() * H, 10 + r() * 30, 8 + r() * 24, r(), 0, 7); c.fill(); } }) }), 0, 5.2, 2.15, W);
    const fT = gfT(256, 170, (c, Wd, H) => { c.fillStyle = '#141416'; c.fillRect(0, 0, Wd, H); c.fillStyle = '#f0ece0'; c.beginPath(); c.arc(128, 70, 34, 0, 7); c.fill(); c.fillRect(104, 90, 48, 26); c.fillStyle = '#141416'; for (const x of [114, 142]) { c.beginPath(); c.arc(x, 66, 9, 0, 7); c.fill(); } c.strokeStyle = '#f0ece0'; c.lineWidth = 12; c.beginPath(); c.moveTo(60, 120); c.lineTo(196, 156); c.moveTo(196, 120); c.lineTo(60, 156); c.stroke(); });
    wA(new THREE.PlaneGeometry(1.6, 1.05), new THREE.MeshStandardMaterial({ map: fT, side: THREE.DoubleSide, roughness: 0.9 }), 0.85, 8.0, 2, W);
    const fig = wA(new THREE.SphereGeometry(0.5, 12, 10), gfM('#c8a040', 0.4, 0.4, { metalness: 0.7 }), 0, 0.3, 9.3, W);
    for (let k = 0; k < 30; k++) { const r = GFR(k + 90); const b = wA(new THREE.SphereGeometry(0.12 + r() * 0.2, 8, 6), gfM(['#ff6a8a', '#f4e04a', '#4ad8c8'][k % 3], 0.6, 0.3), (r() - 0.5) * 5, -0.2 + r() * 0.5, (r() - 0.5) * 16, W); } }
  g.add(OCHEST); OCHEST.position.set(-1.5, 0.35, -2); OCHEST.rotation.set(0.05, 0.4, 0.12); OCHEST.scale.setScalar(1.3);
  // gold coins: spill + mound in the chest
  { const C = coinPool(900, g); const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); const r = GFR(41); let n = 0; const put = (x, y, z, s = 1.5) => { E.set(r() * 0.6 - 0.3 + (r() < 0.3 ? 1.3 : 0), r() * 6, r() * 0.6 - 0.3); Q.setFromEuler(E); M4.compose(new THREE.Vector3(x, y, z), Q, new THREE.Vector3(s, s, s)); C.setMatrixAt(n++, M4); };
    for (let i = 0; i < 520; i++) { const a = r() * 6.28, d = Math.pow(r(), 0.6) * 2.6; const x = -1.5 + 1.2 + Math.cos(a) * d * 1.3, z = -2 + 0.9 + Math.sin(a) * d; put(x, 0.35 + Math.max(0, 0.6 - d * 0.25) * r() + r() * 0.05, z); }
    for (let i = 0; i < 330; i++) { const x = (r() - 0.5) * 1.5, z = (r() - 0.5) * 0.9; const h = 0.95 * (1 - (x * x / 0.6 + z * z / 0.25) * 0.5); E.set(0, 0, 0); const P = new THREE.Vector3(x, h * r() * 0.3 + h * 0.75, z).applyEuler(OCHEST.rotation).multiplyScalar(1.3).add(OCHEST.position); put(P.x, P.y, P.z, 1.6); }
    C.count = n; C.instanceMatrix.needsUpdate = true; GFS.coins = C; }
  // rocks, seaweed, coral
  const r = GFR(51); const rm = new THREE.MeshStandardMaterial({ color: '#5a6a6a', roughness: 0.9 });
  for (let i = 0; i < 30; i++) { const a = r() * 6.28, d = 8 + r() * 40; const k = wA(new THREE.DodecahedronGeometry(0.6 + r() * 2.2, 1), rm, Math.cos(a) * d, 0.2, Math.sin(a) * d - 8, g); k.scale.y = 0.6; k.rotation.set(r(), r() * 3, 0); }
  const SW = []; const swm = new THREE.MeshStandardMaterial({ color: '#2a8a4a', roughness: 0.6, side: THREE.DoubleSide }); for (let i = 0; i < 70; i++) { const a = r() * 6.28, d = 3.5 + r() * 22; const h = 1 + r() * 2.5; const gg = new THREE.PlaneGeometry(0.18, h, 1, 8); gg.translate(0, h / 2, 0); const m = wA(gg, swm, Math.cos(a) * d - 2, 0.2, Math.sin(a) * d - 6, g); m.rotation.y = r() * 3; m.userData.p = gg.attributes.position.array.slice(); SW.push(m); } GFS.weed = SW;
  const corC = ['#ff6a8a', '#ff9a3a', '#c85ad8', '#f4e04a', '#4ad8c8', '#ff4a4a']; for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = 4 + r() * 20; const x = Math.cos(a) * d - 2, z = Math.sin(a) * d - 4; const c = corC[i % 6]; const t = i % 3;
    if (t === 0) { for (let k = 0; k < 5; k++) { const b = wA(cyl(0.05, 0.08, 0.6 + r() * 0.6, 8), gfM(c, 0.5, 0.5), x + (r() - 0.5) * 0.4, 0.4, z + (r() - 0.5) * 0.4, g); b.rotation.set((r() - 0.5) * 0.8, 0, (r() - 0.5) * 0.8); wA(new THREE.SphereGeometry(0.09, 8, 6), gfM(c, 0.4, 0.6), b.position.x, 0.75 + r() * 0.3, b.position.z, g); } }
    else if (t === 1) { const b = wA(new THREE.SphereGeometry(0.4 + r() * 0.4, 16, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, bumpMap: GFSCALE, bumpScale: 3 }), x, 0.2, z, g); b.scale.y = 0.7; }
    else { const f = wA(new THREE.CircleGeometry(0.4, 16), new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }), x, 0.8, z, g); f.rotation.y = r() * 3; } }
  // light rays
  const rayT = gfT(64, 256, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(220,255,255,0.7)'); gr.addColorStop(1, 'rgba(220,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H); const g2 = c.getImageData(0, 0, W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = Math.sin(Math.PI * x / W); g2.data[(y * W + x) * 4 + 3] *= k; } c.putImageData(g2, 0, 0); });
  const RAYS = []; for (let i = 0; i < 14; i++) { const m = wA(new THREE.PlaneGeometry(1.5 + r() * 2.5, 26), new THREE.MeshBasicMaterial({ map: rayT, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), -14 + i * 2.4 + r(), 11, -14 + r() * 16, g, false); m.rotation.set(0, r() * 3, 0.25); m.userData.ndSkip = true; RAYS.push(m); } GFS.rays = RAYS;
  // surface seen from below
  const sT = gfT(512, 512, (c, W, H) => { c.fillStyle = '#5ac8e8'; c.fillRect(0, 0, W, H); const r2 = GFR(61); for (let i = 0; i < 140; i++) { c.fillStyle = `rgba(230,255,255,${0.2 + r2() * 0.4})`; c.beginPath(); c.ellipse(r2() * W, r2() * H, 6 + r2() * 26, 3 + r2() * 10, r2() * 3, 0, 7); c.fill(); } }, 20, 20);
  const su = wA(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ map: sT, side: THREE.DoubleSide, toneMapped: false, color: '#9ae0f0' }), 0, 16, 0, g, false); su.rotation.x = Math.PI / 2; su.userData.ndSkip = true;
  // background gradient (underwater "sky")
  const bgT = gfT(64, 512, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#6ad8f0'); gr.addColorStop(0.45, '#1a8ab8'); gr.addColorStop(0.75, '#0a4a7a'); gr.addColorStop(1, '#062a4a'); c.fillStyle = gr; c.fillRect(0, 0, W, H); });
  const bg = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 16), new THREE.MeshBasicMaterial({ map: bgT, side: THREE.BackSide, depthWrite: false, toneMapped: false })); bg.userData.ndSkip = true; bg.renderOrder = -9; g.add(bg); GFS.ubg = bg;
  // marine snow + bubbles
  const BUB = []; const bm = new THREE.MeshStandardMaterial({ color: '#e8ffff', roughness: 0.05, transparent: true, opacity: 0.6, emissive: '#5ac8e8', emissiveIntensity: 0.3 }); for (let i = 0; i < 40; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), bm); b.userData.ndSkip = true; GFG.add(b); BUB.push(b); } GFS.bub = BUB; }
// coins in Sam's boat at the end (harbor)
{ const C = coinPool(500, GFS.row); const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(); const r = GFR(77); let n = 0; for (let i = 0; i < 500; i++) { const x = (r() - 0.5) * 0.95, z = -0.6 + r() * 1.5; const h = 0.32 * (1 - Math.abs(x) * 1.3) * (1 - Math.abs(z - 0.15) * 0.8); E.set(r() * 0.8, r() * 6, r() * 0.8); Q.setFromEuler(E); M4.compose(new THREE.Vector3(x, -0.42 + Math.max(0, h) * (0.4 + r() * 0.6) + 0.04, z), Q, new THREE.Vector3(1.6, 1.6, 1.6)); C.setMatrixAt(n++, M4); } C.count = 0; C.instanceMatrix.needsUpdate = true; GFS.boatCoins = C; }
// ---------- skies ----------
const GFSUNSET = cqT(2048, 1024, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2a2a6a'); gr.addColorStop(0.25, '#7a3a8a'); gr.addColorStop(0.4, '#e8607a'); gr.addColorStop(0.48, '#ffa84a'); gr.addColorStop(0.5, '#ffd88a'); gr.addColorStop(0.52, '#c8603a'); gr.addColorStop(1, '#3a1a2a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const sx = W * 0.5, sy = H * 0.475; const sg = g.createRadialGradient(sx, sy, 0, sx, sy, 160); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(0.18, 'rgba(255,230,150,1)'); sg.addColorStop(0.22, 'rgba(255,190,90,0.6)'); sg.addColorStop(1, 'rgba(255,140,60,0)'); g.fillStyle = sg; g.fillRect(0, 0, W, H * 0.5);
  const r = GFR(9); for (let i = 0; i < 26; i++) { const x = r() * W, y = H * (0.2 + r() * 0.24), w = 120 + r() * 260; g.fillStyle = `rgba(${255},${120 + r() * 80},${100 + r() * 60},${0.35 + r() * 0.3})`; g.beginPath(); g.ellipse(x, y, w, 10 + r() * 14, 0, 0, 7); g.fill(); } });
const GFMORN = cqT(2048, 1024, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1a5ec8'); gr.addColorStop(0.25, '#3a8ae8'); gr.addColorStop(0.44, '#8ac8f8'); gr.addColorStop(0.5, '#f4f0e0'); gr.addColorStop(0.52, '#8ab8d8'); gr.addColorStop(1, '#4a6a88'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const r = GFR(13); const puff = (x, y, rr) => { const rg = g.createRadialGradient(x - rr * 0.25, y - rr * 0.35, rr * 0.1, x, y, rr); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.6, 'rgba(250,250,255,0.97)'); rg.addColorStop(1, 'rgba(190,210,235,0.9)'); g.fillStyle = rg; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); };
  for (let i = 0; i < 22; i++) { const x = r() * W, y = H * (0.2 + r() * 0.24), s = 50 + r() * 70; const n = 6 + (r() * 5 | 0); g.fillStyle = 'rgba(160,185,215,0.5)'; g.beginPath(); g.ellipse(x + n * s * 0.25, y + s * 0.35, n * s * 0.32, s * 0.25, 0, 0, 7); g.fill(); for (let k = 0; k < n; k++) puff(x + k * s * 0.5, y - Math.sin(k / (n - 1) * Math.PI) * s * 0.55 + r() * 10, s * (0.45 + Math.sin(k / (n - 1) * Math.PI) * 0.35)); }
  for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(r() * W, H * (0.05 + r() * 0.15), 100 + r() * 200, 6 + r() * 8, 0, 0, 7); g.fill(); } });
const GFE = { day: skyEnv('#4a9ae8', '#e8f4ff', '#3a6a7a'), sun: skyEnv('#5a3a8a', '#ffa860', '#3a2030'), sea: skyEnv('#1a6a9a', '#6ad0f0', '#0a3a5a') };
Object.assign(PRESET, {
  gfH: wmP({ expo: 0.92, sat: 1.2, hemi: ['#d8ecff', '#5a6a5a', 1.25], key: ['#fff0d8', 2.6], sun: [0.45, 0.85, 0.7], env: GFE.day, wmsky: 'day', gfsky: 'morn', zones: ['wm', 'wmH', 'fx'] }),
  gfHs: wmP({ hemi: ['#ffd8c8', '#5a4a5a', 1.4], key: ['#ffc890', 2.4], sun: [0.4, 0.5, 0.8], env: GFE.sun, wmsky: 'day', gfsky: 'sunset', zones: ['wm', 'wmH', 'fx'] }),
  gfO: wmP({ expo: 0.92, sat: 1.2, hemi: ['#d8ecff', '#3a6a8a', 1.25], key: ['#fff0d8', 2.5], sun: [0.4, 0.8, 0.7], env: GFE.day, wmsky: 'day', gfsky: 'morn', zones: ['wm', 'wmO', 'fx'] }),
  gfOs: wmP({ hemi: ['#ffd0c0', '#6a4a6a', 2.0], key: ['#ffc080', 3.0], sun: [0.3, 0.45, 0.85], env: GFE.sun, wmsky: 'day', gfsky: 'sunset', zones: ['wm', 'wmO', 'fx'] }),
  gfU: wmP({ hemi: ['#8ae0ff', '#0a3a5a', 1.6], key: ['#d8ffff', 2.2], sun: [0.1, 1, 0.2], env: GFE.sea, sat: 1.18, zones: ['wm', 'wmU', 'fx'] }),
});
// ---------- per-frame ----------
const gfPlace = (G, a, base) => { G.visible = !!a; if (!a) return; G.position.set(a[0], a[1] + (base || 0), a[2]); G.rotation.set(a[4] || 0, a[3] || 0, a[5] || 0); };
const gfUpdate = (S, t) => { const L = PRESET[S.preset || 'snow']; const on = (L.zones || []).includes('wm'); GFG.visible = on; if (!on) return; const O = S.gf || {};
  if (WMSKY.visible && L.gfsky) WMSKY.material.map = L.gfsky === 'sunset' ? GFSUNSET : GFMORN;
  GFWNOR.offset.set(t * 0.012, t * 0.02); GFWNOR2.offset.set(t * 0.006, t * 0.01);
  // tails
  for (const [tp, ph] of GFTAILS) tp.rotation.y = Math.sin(t * 9 + ph) * 0.45;
  // fish pool: S.fish = [[kind g|s|r, x,y,z (world), ry, s, rx, rz]]
  const cnt = { g: 0, s: 0, r: 0 }; for (const k in GFPOOL) GFPOOL[k].forEach((f) => (f.visible = false));
  (S.fish || []).forEach((a) => { const k = a[0], f = gfGet(k, cnt[k]++); f.visible = true; f.position.set(a[1], a[2], a[3]); f.rotation.set(a[6] || 0, a[4] || 0, a[7] || 0, 'YXZ'); f.scale.setScalar(a[5] || 0.4); });
  // rig props: wiggle held fish
  // boats: S.gf.row = [x,y,z,ry,rx,rz] world; .speed same
  gfPlace(GFS.row, O.row); gfPlace(GFS.speed, O.speed); gfPlace(GFS.rowO, O.rowO);
  for (const B of [GFS.row, GFS.rowO]) if (B && B.visible) { const k = O.rowK ?? null; B.userData.oars.forEach((P, i) => { const s = i ? 1 : -1; if (k === null) { P.rotation.set(0, s * 1.35, 0); return; } const a = k * Math.PI * 2; P.rotation.set(0, s * (Math.sin(a) * 0.5), s * (-0.25 + Math.cos(a) * 0.18)); }); }
  GFS.boatCoins.count = O.coins ? 500 : 0;
  GFS.sil.visible = O.sil !== 0; GFWATO.opacity = O.wop ?? 0.6; GFS.dark.visible = O.dark !== 0; GFS.buoy.rotation.z = Math.sin(t * 1.3) * 0.12; GFS.buoy.position.y = Math.sin(t * 1.7) * 0.08;
  // splashes: S.gf.spl = [[x,z,t0,y]] world
  GFSPL.forEach((G, i) => { const a = (O.spl || [])[i]; G.visible = !!a && t >= a[2] && t < a[2] + 1.6; if (!G.visible) return; const u = t - a[2]; G.position.set(a[0], a[3] ?? -1, a[1]); const sc = a[4] || 1;
    G.userData.rings.forEach((r, k) => { const uu = Math.max(0, u - k * 0.25); r.scale.setScalar((0.1 + uu * 1.4) * sc); r.material.opacity = Math.max(0, 0.75 - uu * 0.55); });
    G.userData.drops.forEach((d, k) => { const ang = k * 2.4, v = (1.2 + (k % 5) * 0.35) * sc, up = (2.2 + (k % 3) * 0.8) * sc; const x = Math.cos(ang) * v * u * 0.6, z = Math.sin(ang) * v * u * 0.6, y = up * u - 4.9 * u * u; d.visible = y > -0.05; d.position.set(x, Math.max(0, y), z); d.scale.setScalar(0.035 * sc * (1 - u * 0.4)); }); });
  // gulls: S.gf.gulls = [cx,cy,cz,r] world
  GFGULL.forEach((G, i) => { const gl = O.gulls; G.visible = !!gl; if (!gl) return; const a = t * (0.35 + i * 0.03) + i * 0.8, rr = gl[3] * (0.6 + (i % 3) * 0.25); G.position.set(gl[0] + Math.cos(a) * rr, gl[1] + (i % 4) * 0.9 + Math.sin(t + i) * 0.3, gl[2] + Math.sin(a) * rr); G.rotation.set(0, -a, 0.3); G.userData.w.forEach((P, k) => (P.rotation.z = (k ? 1 : -1) * Math.sin(t * 7 + i) * 0.5)); });
  // underwater
  if (GFU.visible) { GFS.caus.material.map.offset.set(Math.sin(t * 0.3) * 0.05, t * 0.02); GFS.rays.forEach((m, i) => (m.material.opacity = 0.14 + 0.1 * Math.sin(t * 0.8 + i))); GFS.weed.forEach((m, i) => { const p = m.geometry.attributes.position, b = m.userData.p; for (let k = 0; k < p.count; k++) { const y = b[k * 3 + 1]; p.setX(k, b[k * 3] + Math.sin(t * 1.4 + i + y * 0.8) * 0.12 * y); } p.needsUpdate = true; }); }
  const bb = O.bub; GFS.bub.forEach((b, i) => { b.visible = !!bb; if (!bb) return; const u = (t * 0.6 + i / 40) % 1; b.position.set(bb[0] + Math.sin(i * 7.1 + t * 2) * 0.25, bb[1] + u * (bb[3] || 3), bb[2] + Math.cos(i * 3.3) * 0.25); b.scale.setScalar(0.02 + (i % 5) * 0.012); });
};
const gfPost = (S, t) => { if (GFU.visible) GFS.ubg.position.copy(camera.position).sub(GFU.getWorldPosition(new THREE.Vector3())); };
