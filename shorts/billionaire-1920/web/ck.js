// ===== THE $1 MILLION CLOCK: auction hall (A), Sam's empty room (R), night town square with fountain + dig (Q) =====
Object.assign(B3OUT, {
  ckAuc: { kind: 'tails', top: '#141418', shirt: '#ffffff', tie: '#141418', pants: '#141418', skin: '#f2c8a8', hair: '#c8c8cc', hairStyle: 'slick', glasses: 1, must: '#c8c8cc', shoeCol: '#0a0a0a' },
  ckB1: { kind: 'gown', top: '#8a1428', skirt: '#8a1428', skin: '#8a5a3a', hair: '#1a1008', hairStyle: 'long', pearls: 1, lips: '#c8283a', shoeCol: '#1a1a1a' },
  ckB2: { kind: 'coat', top: '#2a2a32', trim: '#c8a040', shirt: '#ffffff', tie: '#8a1428', pants: '#2a2a32', skin: '#f4d0b0', hair: '#7a4a20', hairStyle: 'slick', shoeCol: '#0a0a0a' },
  ckB3: { kind: 'gown', top: '#1a3a7a', skirt: '#1a3a7a', skin: '#f6d8c0', hair: '#e8c060', hairStyle: 'long', pearls: 1, lips: '#d8384a', shoeCol: '#1a1a1a' },
  ckB4: { kind: 'coat', top: '#3a1a40', trim: '#e8c060', shirt: '#ffffff', tie: '#e8c060', pants: '#2a2a32', skin: '#5a3a28', hair: '#0a0a0a', hairStyle: 'bald', must: '#0a0a0a', glasses: 1, shoeCol: '#0a0a0a' },
  ckB5: { kind: 'gown', top: '#0e5a4a', skirt: '#0e5a4a', skin: '#d8a880', hair: '#2a1a10', hairStyle: 'bun', pearls: 1, lips: '#b8283a', shoeCol: '#1a1a1a' },
  ckB6: { kind: 'coat', top: '#5a4a3a', trim: '#d8b060', shirt: '#f4f0e8', tie: '#1a3a7a', pants: '#3a3a40', skin: '#e8b890', hair: '#eeeef0', hairStyle: 'slick', beard: '#eeeef0', shoeCol: '#2a1a10' },
  ckT1: { kind: 'jacket', top: '#7a2a2a', shirt: '#f4f0e8', pants: '#2a3a5a', skin: '#c88a60', hair: '#2a1a10', shoeCol: '#2a1a10', scarf: '#e8c060' },
  ckT2: { kind: 'puffer', top: '#2a6a8a', pants: '#2a2a32', skin: '#f2c8a8', hair: '#c8602a', hairStyle: 'long', shoeCol: '#2a1a10' },
  ckT3: { kind: 'sweater', top: '#4a6a2a', pants: '#3a2a1a', skin: '#6a4430', hair: '#0a0a0a', shoeCol: '#1a1a1a', hat: 'beanie', hatCol: '#c8281e' },
});
const CKR = (s) => { let a = s * 9301 + 49297; return () => ((a = (a * 9301 + 49297) % 233280) / 233280); };
const ckM = (c, r = 0.45, cc = 0.6, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: cc, clearcoatRoughness: 0.2, ...o });
const ckT = (w, h, fn, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
const CKM = {
  gold: ckM('#f2c040', 0.16, 1, { metalness: 1, envMapIntensity: 1.7 }), goldD: ckM('#c8901e', 0.25, 1, { metalness: 1, envMapIntensity: 1.4 }),
  maho: ckM('#5a1e10', 0.28, 1), mahoD: ckM('#3a120a', 0.3, 1), velvet: ckM('#8a0a1e', 0.75, 0.1, { sheen: 1, sheenColor: new THREE.Color('#ff6070') }), velvetB: ckM('#1a2a6a', 0.75, 0.1, { sheen: 1, sheenColor: new THREE.Color('#7090ff') }),
  white: ckM('#f6f2ea', 0.35, 0.6), marbleW: ckM('#f4f2ee', 0.12, 1), black: ckM('#121216', 0.3, 0.8), iron: ckM('#2a2a30', 0.4, 0.5, { metalness: 0.7 }), glass: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.02, transmission: 0, transparent: true, opacity: 0.18, clearcoat: 1 }),
  rust: ckM('#6a3a20', 0.8, 0.1, { metalness: 0.4 }), dirt: pbr('excavated_soil_wall', [2, 2], { color: '#a8886a' }), water: new THREE.MeshPhysicalMaterial({ color: '#7ad0ff', roughness: 0.05, transparent: true, opacity: 0.75, clearcoat: 1, emissive: '#1a5a8a', emissiveIntensity: 0.4 }),
  lampE: new THREE.MeshStandardMaterial({ color: '#fff4d0', emissive: '#ffd080', emissiveIntensity: 1.6 }), crystal: new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff0c8', emissiveIntensity: 1.3, roughness: 0.05 }),
};
CKM.marble = pbr('marble_01', [3, 3], { color: '#ffffff', roughness: 0.15 }); CKM.marble.roughness = 0.12;
CKM.sand = pbr('white_sandstone_bricks', [2, 2], { color: '#fff6e8' });
CKM.planks = pbr('old_planks_02', [2, 2], { color: '#c8a888' }); CKM.wood = pbr('fine_grained_wood', [1, 1], { color: '#a86a3a' });
CKM.plaster = pbr('plastered_wall_02', [2, 1], { color: '#c8b8a0' }); CKM.cobble = pbr('cobblestone_floor_04', [10, 10], { color: '#c8c0b8' });
CKM.tiles = pbr('floor_tiles_06', [12, 12], { color: '#f4ece0' });
const ckA = (geo, mat, x, y, z, p, cast = true) => wA(geo, mat, x, y, z, p, cast);
// ---------- the antique bracket clock (front faces +z, origin at the base) ----------
const CKDIAL = ckT(512, 512, (g, W, H) => { const c = W / 2; const rg = g.createRadialGradient(c, c, 20, c, c, c); rg.addColorStop(0, '#fffaf0'); rg.addColorStop(1, '#e8dcc0'); g.fillStyle = rg; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#1a1410'; g.lineWidth = 6; g.beginPath(); g.arc(c, c, 236, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(c, c, 196, 0, 7); g.stroke();
  for (let k = 0; k < 60; k++) { const a = k / 60 * Math.PI * 2; const r0 = k % 5 ? 222 : 208; g.lineWidth = k % 5 ? 2 : 6; g.beginPath(); g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); g.lineTo(c + Math.sin(a) * 234, c - Math.cos(a) * 234); g.stroke(); }
  const R = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; g.fillStyle = '#1a1410'; g.font = '700 46px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle';
  R.forEach((s, k) => { const a = k / 12 * Math.PI * 2; g.save(); g.translate(c + Math.sin(a) * 160, c - Math.cos(a) * 160); g.rotate(a); g.fillText(s, 0, 0); g.restore(); });
  g.font = 'italic 700 26px Georgia'; g.fillStyle = '#6a4a20'; g.fillText('E. Holloway', c, c + 70); g.font = '700 18px Georgia'; g.fillText('1824', c, c + 98);
  // crack lines
  g.strokeStyle = 'rgba(40,40,50,0.75)'; g.lineWidth = 2.5; const r = CKR(4); for (let s = 0; s < 3; s++) { let x = c + 60, y = c - 40; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - 0.3) * 50 * (s === 1 ? -1 : 1); y += (r() - 0.5) * 60 + (s - 1) * 18; g.lineTo(x, y); } g.stroke(); } });
const ckClockMk = () => { const G = new THREE.Group(); const M = CKM;
  ckA(rbox(0.62, 0.06, 0.4, 0.02), M.gold, 0, 0.03, 0, G); for (const sx of [-1, 1]) for (const sz of [-1, 1]) ckA(new THREE.SphereGeometry(0.045, 12, 10), M.gold, sx * 0.26, 0.02, sz * 0.15, G);
  ckA(rbox(0.56, 0.62, 0.34, 0.03), M.maho, 0, 0.37, 0, G); ckA(rbox(0.6, 0.05, 0.38, 0.02), M.gold, 0, 0.69, 0, G);
  // arched top
  const ar = new THREE.Shape(); ar.moveTo(-0.28, 0); ar.lineTo(0.28, 0); ar.lineTo(0.28, 0.08); ar.absarc(0, 0.08, 0.28, 0, Math.PI, false); ar.lineTo(-0.28, 0);
  const ag = new THREE.ExtrudeGeometry(ar, { depth: 0.32, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 24 }); ag.translate(0, 0, -0.16); ckA(ag, M.maho, 0, 0.71, 0, G);
  ckA(new THREE.TorusGeometry(0.29, 0.018, 8, 32, Math.PI), M.gold, 0, 0.79, 0.17, G);
  ckA(cyl(0.02, 0.05, 0.12, 12), M.gold, 0, 1.13, 0, G); ckA(new THREE.SphereGeometry(0.055, 14, 10), M.gold, 0, 1.22, 0, G); ckA(new THREE.ConeGeometry(0.03, 0.1, 10), M.gold, 0, 1.3, 0, G);
  for (const s of [-1, 1]) { ckA(cyl(0.022, 0.022, 0.6, 10), M.gold, s * 0.29, 0.37, 0.17, G); ckA(new THREE.SphereGeometry(0.04, 12, 8), M.gold, s * 0.29, 0.7, 0.17, G); ckA(new THREE.TorusGeometry(0.05, 0.012, 6, 16), M.gold, s * 0.3, 0.86, 0, G).rotation.y = Math.PI / 2; }
  // dial
  const dg = new THREE.Group(); dg.position.set(0, 0.86, 0.2); G.add(dg); ckA(new THREE.CircleGeometry(0.2, 48), new THREE.MeshStandardMaterial({ map: CKDIAL, roughness: 0.4 }), 0, 0, 0.002, dg, false);
  ckA(new THREE.TorusGeometry(0.205, 0.022, 10, 48), M.gold, 0, 0, 0.01, dg); const gl = ckA(new THREE.CircleGeometry(0.2, 48), M.glass, 0, 0, 0.03, dg, false); gl.renderOrder = 4;
  const hand = (L, w) => { const p = new THREE.Group(); p.position.z = 0.012; dg.add(p); const s = new THREE.Shape(); s.moveTo(-w, -0.03); s.lineTo(w, -0.03); s.lineTo(w * 0.6, L * 0.7); s.lineTo(w * 2.2, L * 0.74); s.lineTo(0, L); s.lineTo(-w * 2.2, L * 0.74); s.lineTo(-w * 0.6, L * 0.7); s.lineTo(-w, -0.03);
    ckA(new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }), new THREE.MeshPhysicalMaterial({ color: '#1a1410', metalness: 0.6, roughness: 0.25, clearcoat: 1 }), 0, 0, 0, p, false); return p; };
  G.userData.hH = hand(0.11, 0.008); G.userData.hM = hand(0.17, 0.006); ckA(new THREE.SphereGeometry(0.014, 10, 8), M.gold, 0, 0, 0.022, dg, false);
  // pendulum window
  ckA(new THREE.PlaneGeometry(0.3, 0.3), ckM('#1a0a06', 0.6, 0), 0, 0.33, 0.171, G, false); ckA(new THREE.TorusGeometry(0.17, 0.012, 6, 4), M.gold, 0, 0.33, 0.172, G).rotation.z = Math.PI / 4;
  const pd = new THREE.Group(); pd.position.set(0, 0.47, 0.175); G.add(pd); ckA(cyl(0.005, 0.005, 0.2, 6), M.gold, 0, -0.1, 0, pd, false); ckA(cyl(0.05, 0.05, 0.012, 20), M.gold, 0, -0.21, 0, pd, false).rotation.x = Math.PI / 2; G.userData.pend = pd;
  ckA(new THREE.PlaneGeometry(0.3, 0.3), M.glass, 0, 0.33, 0.185, G, false);
  // ornaments on the sides
  for (const s of [-1, 1]) { const sc = new THREE.Group(); sc.position.set(s * 0.282, 0.37, 0); sc.rotation.y = s * Math.PI / 2; G.add(sc); ckA(new THREE.TorusGeometry(0.07, 0.01, 6, 20), M.gold, 0, 0.08, 0, sc); ckA(new THREE.TorusGeometry(0.05, 0.01, 6, 20), M.gold, 0, -0.08, 0, sc); }
  return G; };
const CKCLOCK = ckClockMk(); scene.add(CKCLOCK); CKCLOCK.visible = false;
const CKCLOCK2 = ckClockMk(); scene.add(CKCLOCK2); CKCLOCK2.visible = false;
// ---------- hand props ----------
{ const P0 = Rig3.prototype.prop; Rig3.prototype.prop = function (key, on, hand = 1) { const name = key.replace(/2$/, '');
  if (['shovel', 'gavel', 'paddle', 'bar', 'lantern', 'cash'].includes(name) && !this.props[key]) { const g = new THREE.Group(); this.arms[hand === 1 ? 0 : 1].hand.add(g); const M = CKM;
    if (name === 'shovel') { ckA(cyl(0.022, 0.022, 1.25, 8), M.wood, 0, -0.3, 0, g); ckA(new THREE.TorusGeometry(0.06, 0.015, 6, 12), M.black, 0, 0.34, 0, g); const b = ckA(rbox(0.22, 0.28, 0.025, 0.01), ckM('#8a8a94', 0.35, 0.5, { metalness: 0.8 }), 0, -1.02, 0.02, g); const d2 = ckA(box(0.2, 0.08, 0.02), CKM.dirt, 0, -1.12, 0.04, g); }
    if (name === 'gavel') { ckA(cyl(0.015, 0.015, 0.3, 8), M.maho, 0, -0.08, 0.05, g); const h = ckA(cyl(0.045, 0.045, 0.16, 14), M.maho, 0, -0.24, 0.05, g); h.rotation.z = Math.PI / 2; for (const s of [-1, 1]) ckA(cyl(0.048, 0.048, 0.02, 14), M.gold, s * 0.06, -0.24, 0.05, g).rotation.z = Math.PI / 2; }
    if (name === 'paddle') { ckA(cyl(0.012, 0.012, 0.25, 8), M.wood, 0, 0.05, 0.05, g); const t = ckT(128, 128, (c, W, H) => { c.fillStyle = '#ffffff'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.strokeStyle = '#c8901e'; c.lineWidth = 8; c.stroke(); c.fillStyle = '#1a1a1a'; c.font = '900 60px Georgia'; c.textAlign = 'center'; c.fillText(String(10 + (key.length * 7) % 89), 64, 84); });
      const m = ckA(new THREE.CircleGeometry(0.11, 24), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.5 }), 0, 0.27, 0.05, g, false); }
    if (name === 'bar') { const b = ckA(rbox(0.26, 0.07, 0.12, 0.015), CKM.goldBar || M.gold, 0, -0.1, 0.1, g); b.rotation.x = 0.3; }
    if (name === 'lantern') { ckA(box(0.16, 0.24, 0.16), M.black, 0, -0.18, 0, g); ckA(box(0.12, 0.18, 0.12), M.lampE, 0, -0.18, 0, g); ckA(new THREE.TorusGeometry(0.05, 0.01, 6, 12), M.black, 0, -0.02, 0, g); }
    if (name === 'cash') { for (let k = 0; k < 3; k++) ckA(box(0.16, 0.03, 0.08), ckM('#4a8a4a', 0.6, 0.2), 0, -0.08 + k * 0.03, 0.08, g); }
    this.props[key] = g; }
  return P0.call(this, key, on, hand); }; }
// ---------- sets ----------
const CKA = wmSet('A', 3600), CKRm = wmSet('G', 3800), CKQ = wmSet('Q', 4000); const CKS = {};
const ckChand = (g, x, y, z, s, zone) => { const C = new THREE.Group(); C.position.set(x, y, z); C.scale.setScalar(s); g.add(C); ckA(cyl(0.02, 0.02, 2.0, 6), CKM.gold, 0, 1.0, 0, C);
  for (const [r, yy, n] of [[0.9, 0, 12], [0.6, 0.35, 8], [0.3, 0.65, 6]]) { ckA(new THREE.TorusGeometry(r, 0.035, 8, 40), CKM.gold, 0, yy, 0, C).rotation.x = Math.PI / 2;
    for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; ckA(cyl(0.035, 0.03, 0.18, 8), CKM.white, Math.cos(a) * r, yy + 0.1, Math.sin(a) * r, C); ckA(new THREE.SphereGeometry(0.05, 10, 8), CKM.lampE, Math.cos(a) * r, yy + 0.24, Math.sin(a) * r, C);
      for (let q = 0; q < 3; q++) ckA(new THREE.OctahedronGeometry(0.035), CKM.crystal, Math.cos(a) * r, yy - 0.08 - q * 0.08, Math.sin(a) * r, C); } }
  for (let q = 0; q < 6; q++) ckA(new THREE.OctahedronGeometry(0.06 - q * 0.005), CKM.crystal, 0, -0.15 - q * 0.12, 0, C);
  const gl = glow(WMX + g.position.x + x, y + 0.2 * s, z, 3.2 * s, '255,220,150', 0.85); gl.userData.zone = zone; cqLamp(x, y - 0.3, z, '#ffd8a0', 9, 16, zone, g); };
// === A: auction hall ===
{ const g = CKA; const Z = 'wmA';
  const fl = ckA(new THREE.PlaneGeometry(30, 34), CKM.tiles, 0, 0, 0, g, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  const car = ckA(new THREE.PlaneGeometry(3, 26), CKM.velvet, 0, 0.012, 2, g, false); car.rotation.x = -Math.PI / 2; for (const s of [-1, 1]) { const e = ckA(new THREE.PlaneGeometry(0.12, 26), CKM.gold, s * 1.56, 0.014, 2, g, false); e.rotation.x = -Math.PI / 2; }
  // walls: wood panels + gold trim + damask
  const dam = ckT(256, 256, (c, W, H) => { c.fillStyle = '#5a0e16'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(240,190,90,0.35)'; c.lineWidth = 3; for (let y = 0; y < H; y += 64) for (let x = 0; x < W; x += 64) { c.beginPath(); c.ellipse(x + 32, y + 32, 14, 26, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x + 32, y + 2); c.lineTo(x + 32, y + 62); c.stroke(); } }, 8, 3);
  const wall = new THREE.MeshStandardMaterial({ map: dam, roughness: 0.6 });
  ckA(box(30, 9, 0.3), wall, 0, 4.5, -12, g); for (const s of [-1, 1]) ckA(box(0.3, 9, 34), wall, s * 15, 4.5, 2, g); ckA(box(30, 9, 0.3), wall, 0, 4.5, 18.5, g);
  for (const [w, x, z, ry] of [[30, 0, -11.8, 0], [34, -14.8, 2, Math.PI / 2], [34, 14.8, 2, -Math.PI / 2], [30, 0, 18.3, Math.PI]]) { const P = new THREE.Group(); P.position.set(x, 0, z); P.rotation.y = ry; g.add(P);
    ckA(box(w, 1.6, 0.12), CKM.maho, 0, 0.8, 0, P); ckA(box(w, 0.1, 0.18), CKM.gold, 0, 1.62, 0, P); ckA(box(w, 0.6, 0.2), CKM.white, 0, 8.7, 0, P); ckA(box(w, 0.08, 0.24), CKM.gold, 0, 8.38, 0, P);
    for (let k = -Math.floor(w / 4) + 1; k < Math.floor(w / 4); k++) { ckA(box(1.4, 1.0, 0.04), CKM.mahoD, k * 4, 0.8, 0.08, P); ckA(box(0.25, 6.6, 0.3), CKM.marbleW, k * 4 + 2, 5.0, 0.1, P); ckA(box(0.45, 0.3, 0.4), CKM.gold, k * 4 + 2, 8.2, 0.1, P); ckA(box(0.45, 0.3, 0.4), CKM.gold, k * 4 + 2, 1.75, 0.1, P); } }
  // tall arched windows with velvet curtains (side walls)
  const nightV = ckT(256, 512, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0a1440'); gr.addColorStop(1, '#2a3a7a'); c.fillStyle = gr; c.fillRect(0, 0, W, H); const r = CKR(3); for (let k = 0; k < 120; k++) { c.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.7})`; c.fillRect(r() * W, r() * H * 0.6, 2, 2); } c.fillStyle = '#ffd890'; for (let k = 0; k < 30; k++) c.fillRect(r() * W, H * 0.7 + r() * H * 0.3, 6, 10); });
  for (const s of [-1, 1]) for (const z of [-6, 2, 10]) { const P = new THREE.Group(); P.position.set(s * 14.75, 0, z); P.rotation.y = -s * Math.PI / 2; g.add(P);
    const sh = new THREE.Shape(); sh.moveTo(-1.1, 0); sh.lineTo(1.1, 0); sh.lineTo(1.1, 3.4); sh.absarc(0, 3.4, 1.1, 0, Math.PI, false); sh.lineTo(-1.1, 0);
    ckA(new THREE.ShapeGeometry(sh, 24), new THREE.MeshBasicMaterial({ map: nightV }), 0, 2.4, 0.1, P, false); ckA(new THREE.TorusGeometry(1.15, 0.08, 8, 24, Math.PI), CKM.gold, 0, 5.8, 0.15, P); for (const q of [-1, 1]) ckA(box(0.12, 3.4, 0.14), CKM.gold, q * 1.15, 4.1, 0.15, P);
    for (const q of [-1, 1]) { const cu = ckA(cyl(0.45, 0.6, 6.0, 12, 1, true), CKM.velvet, q * 1.55, 4.2, 0.3, P); cu.scale.z = 0.4; ckA(new THREE.TorusGeometry(0.42, 0.05, 6, 14), CKM.gold, q * 1.55, 3.3, 0.35, P); }
    ckA(box(4.4, 0.5, 0.4), CKM.velvet, 0, 7.4, 0.35, P); ckA(box(4.4, 0.08, 0.42), CKM.gold, 0, 7.15, 0.35, P); }
  // stage, podium, pedestal, board
  ckA(box(16, 0.8, 5), CKM.maho, 0, 0.4, -9.3, g); ckA(box(16.1, 0.1, 5.1), CKM.gold, 0, 0.82, -9.3, g); for (let k = 0; k < 3; k++) ckA(box(5, 0.27, 0.45), CKM.velvet, 0, 0.13 + k * 0.27, -6.6 + 0.45 * (2 - k) - 0.45 * 2 + 0.45 * k * 0, g);
  const stp = []; for (let k = 0; k < 3; k++) stp.push(ckA(box(5, 0.27 * (k + 1), 0.45), CKM.velvet, 0, 0.135 * (k + 1), -5.9 - k * 0.45, g));
  { const P = new THREE.Group(); P.position.set(-3.2, 0.8, -8.6); g.add(P); ckA(rbox(1.2, 0.92, 0.7, 0.05), CKM.maho, 0, 0.46, 0, P); ckA(box(1.3, 0.08, 0.8), CKM.gold, 0, 0.95, 0, P); ckA(box(1.3, 0.08, 0.8), CKM.gold, 0, 0.04, 0, P);
    const pl = ckT(512, 128, (c, W, H) => { c.fillStyle = '#f2c040'; c.fillRect(0, 0, W, H); c.strokeStyle = '#8a5a10'; c.lineWidth = 8; c.strokeRect(6, 6, W - 12, H - 12); c.fillStyle = '#3a1a06'; c.font = '900 64px Georgia'; c.textAlign = 'center'; c.fillText('AUCTION', W / 2, 88); });
    ckA(new THREE.PlaneGeometry(0.95, 0.24), new THREE.MeshPhysicalMaterial({ map: pl, metalness: 0.7, roughness: 0.2, clearcoat: 1 }), 0, 0.6, 0.36, P, false); ckA(cyl(0.12, 0.14, 0.05, 16), CKM.maho, 0.35, 1.01, 0.1, P); CKS.podium = P; }
  { const P = new THREE.Group(); P.position.set(0, 0.8, -8.9); g.add(P); ckA(cyl(0.45, 0.55, 1.0, 24), CKM.marbleW, 0, 0.5, 0, P); ckA(cyl(0.6, 0.6, 0.1, 24), CKM.gold, 0, 1.03, 0, P); ckA(cyl(0.56, 0.6, 0.08, 24), CKM.velvet, 0, 1.1, 0, P); ckA(cyl(0.58, 0.58, 0.08, 24), CKM.gold, 0, 0.04, 0, P);
    const sp = glow(WMX + 3600, 4.6, -8.9, 1.6, '255,230,180', 0.4); sp.userData.zone = Z; cqLamp(0, 6.5, -6.5, '#fff0d0', 14, 12, Z, g); CKS.ped = P; }
  CKS.boardC = document.createElement('canvas'); CKS.boardC.width = 768; CKS.boardC.height = 432; CKS.boardT = new THREE.CanvasTexture(CKS.boardC); CKS.boardT.colorSpace = THREE.SRGBColorSpace;
  { const P = new THREE.Group(); P.position.set(3.6, 4.4, -11.6); g.add(P); ckA(box(5.6, 3.3, 0.2), CKM.gold, 0, 0, 0, P); ckA(new THREE.PlaneGeometry(5.2, 2.92), new THREE.MeshStandardMaterial({ map: CKS.boardT, emissive: '#ffffff', emissiveMap: CKS.boardT, emissiveIntensity: 0.55 }), 0, 0, 0.11, P, false); }
  CKS.board = (txt, sub, k) => { const c = CKS.boardC.getContext('2d'), W = 768, H = 432; const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1a0e08'); gr.addColorStop(1, '#3a1e10'); c.fillStyle = gr; c.fillRect(0, 0, W, H); c.strokeStyle = '#f2c040'; c.lineWidth = 10; c.strokeRect(14, 14, W - 28, H - 28);
    c.fillStyle = '#e8c890'; c.font = '700 44px Georgia'; c.textAlign = 'center'; c.fillText(sub, W / 2, 96); c.fillStyle = '#ffd84a'; c.font = `900 ${Math.round(118 * (0.85 + 0.15 * k))}px Georgia`; c.shadowColor = '#ff9a20'; c.shadowBlur = 24 * k; c.fillText(txt, W / 2, 270); c.shadowBlur = 0; c.fillStyle = '#c8a070'; c.font = 'italic 600 34px Georgia'; c.fillText(window.CKLOT ?? 'Lot 47 · Antique Holloway Clock', W / 2, 360); CKS.boardT.needsUpdate = true; };
  CKS.board('$1,000', 'CURRENT BID', 0);
  // seats: velvet chairs with gold frames
  const chairs = []; for (let r = 0; r < 6; r++) for (const s of [-1, 1]) for (let c = 0; c < 5; c++) chairs.push([s * (2.2 + c * 1.15), r * 1.9 - 2.5]);
  CKS.chairs = chairs; for (const [x, z] of chairs) { const C = new THREE.Group(); C.position.set(x, 0, z); g.add(C); ckA(rbox(0.8, 0.14, 0.75, 0.05), CKM.velvet, 0, 0.5, 0, C); ckA(rbox(0.8, 0.95, 0.12, 0.05), CKM.velvet, 0, 1.0, 0.36, C); ckA(new THREE.TorusGeometry(0.4, 0.03, 6, 16, Math.PI), CKM.gold, 0, 1.45, 0.36, C);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) ckA(cyl(0.03, 0.025, 0.45, 8), CKM.gold, sx * 0.34, 0.22, sz * 0.3, C); }
  ckChand(g, 0, 7.4, -2, 1.3, Z); ckChand(g, 0, 7.4, 7, 1.3, Z); ckChand(g, -8, 7.6, 3, 0.9, Z); ckChand(g, 8, 7.6, 3, 0.9, Z);
  // gold framed paintings on the back wall
  for (const x of [-10, -6.5, 6.5, 10]) { const pt = ckT(192, 240, (c, W, H) => { const r = CKR(x * 3 + 50); const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, ['#2a3a5a', '#5a3a2a', '#2a4a3a', '#4a2a4a'][(x + 20) % 4 | 0]); gr.addColorStop(1, '#1a1208'); c.fillStyle = gr; c.fillRect(0, 0, W, H); for (let k = 0; k < 40; k++) { c.fillStyle = `hsla(${r() * 60 + 20},50%,${30 + r() * 40}%,0.5)`; c.beginPath(); c.ellipse(r() * W, H * 0.4 + r() * H * 0.5, 20 + r() * 40, 8 + r() * 20, 0, 0, 7); c.fill(); } c.fillStyle = '#e8d0a0'; c.beginPath(); c.ellipse(W / 2, H * 0.35, 30, 38, 0, 0, 7); c.fill(); });
    ckA(box(2.0, 2.5, 0.12), CKM.gold, x, 4.6, -11.78, g); ckA(new THREE.PlaneGeometry(1.7, 2.2), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.6 }), x, 4.6, -11.71, g, false); }
  cqLamp(-6, 5, 4, '#ffd8a0', 8, 14, Z, g); cqLamp(6, 5, 4, '#ffd8a0', 8, 14, Z, g); cqLamp(0, 5, 12, '#ffd8a0', 8, 14, Z, g);
}
// === R: Sam's empty little room ===
{ const g = CKRm; const Z = 'wmG';
  const fl = ckA(new THREE.PlaneGeometry(8, 8), CKM.planks, 0, 0, 0, g, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  const wp = ckT(256, 256, (c, W, H) => { c.fillStyle = '#6a7a5a'; c.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 32) { c.fillStyle = 'rgba(240,220,160,0.18)'; c.fillRect(x, 0, 10, H); } const r = CKR(8); for (let k = 0; k < 14; k++) { c.fillStyle = 'rgba(200,180,140,0.55)'; c.beginPath(); c.ellipse(r() * W, r() * H, 10 + r() * 24, 6 + r() * 14, r() * 3, 0, 7); c.fill(); } c.fillStyle = 'rgba(0,0,0,0.12)'; for (let k = 0; k < 400; k++) c.fillRect(r() * W, r() * H, 2, 2); }, 3, 1);
  const wm = new THREE.MeshStandardMaterial({ map: wp, roughness: 0.85 });
  ckA(box(8, 3.6, 0.2), wm, 0, 1.8, -3, g); for (const s of [-1, 1]) ckA(box(0.2, 3.6, 8), wm, s * 3.5, 1.8, 1, g); ckA(box(8, 3.6, 0.2), wm, 0, 1.8, 4.5, g); ckA(box(8, 0.15, 8), CKM.wood, 0, 3.6, 1, g);
  ckA(box(8, 0.25, 0.06), CKM.wood, 0, 0.12, -2.88, g); for (const s of [-1, 1]) ckA(box(0.06, 0.25, 8), CKM.wood, s * 3.38, 0.12, 1, g);
  // window with moonlight
  const mv = ckT(256, 256, (c, W, H) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0a1440'); gr.addColorStop(1, '#2a4080'); c.fillStyle = gr; c.fillRect(0, 0, W, H); c.fillStyle = '#fff8e0'; c.beginPath(); c.arc(180, 70, 34, 0, 7); c.fill(); const r = CKR(9); for (let k = 0; k < 60; k++) { c.fillStyle = '#ffffff'; c.fillRect(r() * W, r() * H * 0.7, 2, 2); } c.fillStyle = '#ffd080'; for (let k = 0; k < 20; k++) c.fillRect(r() * W, H * 0.75 + r() * 40, 5, 8); });
  ckA(new THREE.PlaneGeometry(1.4, 1.4), new THREE.MeshBasicMaterial({ map: mv }), -1.8, 2.1, -2.88, g, false); ckA(box(1.6, 0.1, 0.12), CKM.wood, -1.8, 2.82, -2.85, g); ckA(box(1.7, 0.1, 0.25), CKM.wood, -1.8, 1.38, -2.8, g); for (const s of [-1, 0, 1]) ckA(box(0.07, 1.45, 0.1), CKM.wood, -1.8 + s * 0.72, 2.1, -2.84, g); ckA(box(1.45, 0.07, 0.1), CKM.wood, -1.8, 2.1, -2.84, g);
  cqLamp(-1.8, 2.2, -2.0, '#9ab4ff', 3, 6, Z, g);
  // table, chair, candle, bed mat, nail marks of sold furniture (outlines)
  const T = new THREE.Group(); T.position.set(0.6, 0, -1.4); g.add(T); ckA(rbox(1.4, 0.07, 0.8, 0.02), CKM.wood, 0, 0.78, 0, T); for (const sx of [-1, 1]) for (const sz of [-1, 1]) ckA(box(0.07, 0.76, 0.07), CKM.wood, sx * 0.62, 0.38, sz * 0.32, T);
  ckA(cyl(0.035, 0.035, 0.18, 10), new THREE.MeshStandardMaterial({ color: '#f4ecd8' }), -0.5, 0.9, 0.15, T); ckA(cyl(0.07, 0.07, 0.02, 14), CKM.gold, -0.5, 0.82, 0.15, T); const cg = glow(WMX + 3800 + 0.1, 1.04, -1.25, 0.6, '255,190,90', 1); cg.userData.zone = Z; CKS.candle = cg;
  cqLamp(0.1, 1.3, -1.1, '#ffb060', 6, 7, Z, g); CKS.candleL = pLights[pLights.length - 1];
  { const C = new THREE.Group(); C.position.set(0.5, 0, -0.5); g.add(C); ckA(box(0.5, 0.05, 0.5), CKM.wood, 0, 0.48, 0, C); for (const sx of [-1, 1]) for (const sz of [-1, 1]) ckA(box(0.05, 0.48, 0.05), CKM.wood, sx * 0.22, 0.24, sz * 0.22, C); ckA(box(0.5, 0.6, 0.05), CKM.wood, 0, 0.78, 0.23, C); }
  { const m = ckA(rbox(1.0, 0.12, 2.0, 0.05), ckM('#8a7a6a', 0.9, 0), 2.4, 0.06, 2.6, g); ckA(rbox(0.6, 0.12, 0.35, 0.05), ckM('#e8e0d0', 0.9, 0), 2.4, 0.16, 1.85, g); }
  for (const [x, z, w, d] of [[-2.4, 1.8, 1.6, 0.9], [2.2, -2.0, 1.4, 1.6]]) { const o = ckA(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.18, depthWrite: false }), x, 0.006, z, g, false); o.rotation.x = -Math.PI / 2; }
  for (const [x, y] of [[-2.8, 2.4], [1.2, 2.6], [2.4, 2.2]]) { ckA(box(0.9, 0.7, 0.01), new THREE.MeshBasicMaterial({ color: '#8a9a7a' }), x, y, -2.89, g, false); ckA(cyl(0.02, 0.02, 0.05, 6), CKM.iron, x, y + 0.42, -2.87, g).rotation.x = Math.PI / 2; }
  const bulb = ckA(new THREE.SphereGeometry(0.07, 12, 10), ckM('#f8f4e0', 0.1, 1), 0, 3.0, 0.5, g); ckA(cyl(0.006, 0.006, 0.6, 4), CKM.black, 0, 3.3, 0.5, g);
}
// === Q: night town square ===
{ const g = CKQ; const Z = 'wmQ';
  // plaza floor with a dig hole at (-6, 0, 3)
  CKS.dig = [-6, 3]; const sh = new THREE.Shape(); sh.moveTo(-60, -60); sh.lineTo(60, -60); sh.lineTo(60, 60); sh.lineTo(-60, 60); sh.lineTo(-60, -60); const hp = new THREE.Path(); hp.absarc(-6, -3, 0.9, 0, Math.PI * 2, true); sh.holes.push(hp);
  const pg = new THREE.ShapeGeometry(sh, 40); for (let i = 0; i < pg.attributes.uv.count; i++) pg.attributes.uv.setXY(i, pg.attributes.position.getX(i) / 2.2, pg.attributes.position.getY(i) / 2.2); const pm = pbr('cobblestone_floor_04', [1, 1], { color: '#d8d0c8' }); pm.map.repeat.set(1, 1);
  const pl = ckA(pg, pm, 0, 0, 0, g, false); pl.rotation.x = -Math.PI / 2; pl.receiveShadow = true;
  // marble ring pattern around the fountain
  for (const [r0, r1, m] of [[4.4, 5.2, CKM.marble], [8.6, 9.1, CKM.marble]]) { const rg = ckA(new THREE.RingGeometry(r0, r1, 64), m, 0, 0.01, 0, g, false); rg.rotation.x = -Math.PI / 2; rg.receiveShadow = true; }
  // tile cover over the hole (hidden when dug)
  CKS.cover = ckA(new THREE.CircleGeometry(0.95, 32), pm, -6, 0.004, 3, g, false); CKS.cover.rotation.x = -Math.PI / 2;
  // pit, dirt mound, box, gold
  CKS.pit = new THREE.Group(); CKS.pit.position.set(-6, 0, 3); g.add(CKS.pit); const pw = ckA(new THREE.CylinderGeometry(0.9, 0.8, 1, 32, 1, true), new THREE.MeshStandardMaterial({ map: CKM.dirt.map, normalMap: CKM.dirt.normalMap, color: '#8a6a4a', side: THREE.BackSide, roughness: 1 }), 0, -0.5, 0, CKS.pit, false);
  const pb = ckA(new THREE.CircleGeometry(0.82, 32), CKM.dirt, 0, -1, 0, CKS.pit, false); pb.rotation.x = -Math.PI / 2; CKS.pitW = pw; CKS.pitB = pb;
  CKS.mound = ckA(new THREE.SphereGeometry(1, 24, 12, 0, 6.3, 0, Math.PI / 2), CKM.dirt, -7.6, 0, 4.0, g); const r = CKR(77); CKS.clods = []; for (let k = 0; k < 14; k++) CKS.clods.push(ckA(new THREE.DodecahedronGeometry(0.09 + r() * 0.08), CKM.dirt, -7.6 + (r() - 0.5) * 2.6, 0.05, 4.0 + (r() - 0.5) * 2.2, g));
  CKS.tiles = []; for (let k = 0; k < 8; k++) { const t = ckA(box(0.35, 0.06, 0.3), pm, -6 + Math.cos(k * 0.8) * 1.4, 0.03, 3 + Math.sin(k * 0.8) * 1.4, g); t.rotation.set(r() * 0.4, r() * 3, r() * 0.4); CKS.tiles.push(t); }
  // rusty box with lid + gold bars
  const BX = new THREE.Group(); g.add(BX); CKS.box = BX; const rustT = ckT(256, 256, (c, W, H) => { c.fillStyle = '#5a2e18'; c.fillRect(0, 0, W, H); const rr = CKR(21); for (let k = 0; k < 2600; k++) { c.fillStyle = `rgba(${110 + rr() * 90},${50 + rr() * 45},${20 + rr() * 20},${0.25 + rr() * 0.4})`; c.fillRect(rr() * W, rr() * H, 1 + rr() * 4, 1 + rr() * 3); } for (let k = 0; k < 40; k++) { c.fillStyle = 'rgba(40,20,10,0.35)'; c.beginPath(); c.ellipse(rr() * W, rr() * H, 6 + rr() * 16, 3 + rr() * 6, rr() * 3, 0, 7); c.fill(); } for (let k = 0; k < 60; k++) { c.fillStyle = 'rgba(20,10,5,0.5)'; c.fillRect(rr() * W, rr() * H, 3, 3); } });
  const rustM = new THREE.MeshStandardMaterial({ map: rustT, roughness: 0.85, metalness: 0.35 });
  ckA(box(1.2, 0.08, 0.7), rustM, 0, 0.04, 0, BX); for (const s of [-1, 1]) { ckA(box(1.2, 0.55, 0.06), rustM, 0, 0.3, s * 0.32, BX); ckA(box(0.06, 0.55, 0.7), rustM, s * 0.57, 0.3, 0, BX); }
  for (const s of [-0.4, 0, 0.4]) ckA(box(0.06, 0.58, 0.74), CKM.iron, s, 0.3, 0, BX);
  const lid = new THREE.Group(); lid.position.set(0, 0.57, -0.35); BX.add(lid); CKS.lid = lid; const lg = new THREE.CylinderGeometry(0.36, 0.36, 1.2, 20, 1, false, 0, Math.PI); lg.rotateZ(Math.PI / 2); lg.rotateX(-Math.PI / 2); const lm = ckA(lg, rustM, 0, 0, 0.35, lid); lm.scale.set(1, 0.5, 1); lm.rotation.y = Math.PI / 2; lm.rotation.set(0, 0, 0);
  ckA(box(1.22, 0.12, 0.72), rustM, 0, 0.06, 0.35, lid); const nt = ckT(512, 128, (c, W, H) => { c.fillStyle = '#c8a050'; c.fillRect(0, 0, W, H); c.strokeStyle = '#5a3a10'; c.lineWidth = 8; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = '#3a1e06'; c.font = '900 52px Georgia'; c.textAlign = 'center'; c.fillText('E. HOLLOWAY', W / 2, 62); c.font = '700 30px Georgia'; c.fillText('CLOCKMAKER · 1824', W / 2, 102); });
  ckA(new THREE.PlaneGeometry(0.72, 0.18), new THREE.MeshPhysicalMaterial({ map: nt, metalness: 0.6, roughness: 0.35, clearcoat: 0.6 }), 0, 0.125, 0.35, lid, false).rotation.x = -Math.PI / 2;
  ckA(box(0.16, 0.14, 0.05), CKM.iron, 0, -0.02, 0.73, lid);
  // gold bars stacked inside + spill (instanced)
  const barG = new THREE.BoxGeometry(0.22, 0.06, 0.1); const bars = []; for (let y = 0; y < 8; y++) { const nx = Math.max(1, 4 - Math.floor(y / 2)), nz = Math.max(1, 5 - Math.floor(y / 2)); for (let x = 0; x < nx; x++) for (let z = 0; z < nz; z++) bars.push([(x - (nx - 1) / 2) * 0.24 + (y % 2) * 0.04, 0.12 + y * 0.065, (z - (nz - 1) / 2) * 0.12]); }
  CKM.goldBar = ckM('#ffcf40', 0.12, 1, { metalness: 0.85, envMapIntensity: 2.0, emissive: '#c07810', emissiveIntensity: 0.55 }); const BI = new THREE.InstancedMesh(barG, CKM.goldBar, bars.length); const tmp = new THREE.Object3D(); bars.forEach((b, i) => { tmp.position.set(...b); tmp.rotation.set(0, (i % 3 - 1) * 0.05, 0); tmp.updateMatrix(); BI.setMatrixAt(i, tmp.matrix); }); BI.castShadow = true; BI.frustumCulled = false; BI.userData.ndSkip = true; BX.add(BI);
  for (let k = 0; k < 6; k++) { const b = ckA(rbox(0.22, 0.06, 0.1, 0.01), CKM.goldBar, 0.75 + (k % 3) * 0.12, 0.03 + Math.floor(k / 3) * 0.06, -0.2 + k * 0.08, BX); b.rotation.y = k * 0.7; }
  CKS.gglow = glow(0, -99, 0, 1.2, '255,200,80', 0.45); CKS.gglow.userData.zone = 'fx'; CKS.glight = new THREE.PointLight('#ffc860', 0, 8, 1.6); g.add(CKS.glight);
  // fountain: three marble tiers with gold trim + water
  { const F = new THREE.Group(); g.add(F); CKS.fount = F; ckA(cyl(4.2, 4.4, 0.7, 48), CKM.marble, 0, 0.35, 0, F); ckA(new THREE.TorusGeometry(4.25, 0.12, 10, 64), CKM.marbleW, 0, 0.72, 0, F).rotation.x = Math.PI / 2; ckA(new THREE.TorusGeometry(4.3, 0.04, 6, 64), CKM.gold, 0, 0.6, 0, F).rotation.x = Math.PI / 2;
    const w1 = ckA(cyl(4.0, 4.0, 0.05, 48), CKM.water, 0, 0.6, 0, F, false); CKS.w1 = w1;
    ckA(cyl(0.6, 0.9, 2.2, 24), CKM.marbleW, 0, 1.7, 0, F); ckA(cyl(2.0, 0.7, 0.5, 40), CKM.marble, 0, 2.9, 0, F); ckA(new THREE.TorusGeometry(2.0, 0.08, 8, 48), CKM.gold, 0, 3.15, 0, F).rotation.x = Math.PI / 2; ckA(cyl(1.85, 1.85, 0.04, 40), CKM.water, 0, 3.12, 0, F, false);
    ckA(cyl(0.3, 0.45, 1.4, 20), CKM.marbleW, 0, 3.8, 0, F); ckA(cyl(1.0, 0.35, 0.35, 32), CKM.marble, 0, 4.6, 0, F); ckA(new THREE.TorusGeometry(1.0, 0.06, 8, 40), CKM.gold, 0, 4.78, 0, F).rotation.x = Math.PI / 2;
    ckA(cyl(0.12, 0.18, 0.8, 12), CKM.gold, 0, 5.15, 0, F); ckA(new THREE.SphereGeometry(0.25, 16, 12), CKM.gold, 0, 5.65, 0, F);
    // water sheets falling from the tiers (animated via map offset)
    const wt = ckT(64, 256, (c, W, H) => { for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 2) { c.fillStyle = `rgba(210,240,255,${0.15 + 0.5 * Math.abs(Math.sin(x * 0.7 + y * 0.13))})`; c.fillRect(x, y, 2, 4); } }, 8, 1);
    const wm2 = new THREE.MeshBasicMaterial({ map: wt, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }); CKS.wt = wt;
    ckA(new THREE.CylinderGeometry(2.0, 2.15, 2.35, 48, 1, true), wm2, 0, 1.95, 0, F, false).userData.ndSkip = true; ckA(new THREE.CylinderGeometry(1.0, 1.1, 1.5, 40, 1, true), wm2, 0, 3.9, 0, F, false).userData.ndSkip = true;
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; const j = ckA(new THREE.CylinderGeometry(0.03, 0.06, 1.2, 8, 1, true), wm2, Math.cos(a) * 0.5, 5.6, Math.sin(a) * 0.5, F, false); j.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); j.userData.ndSkip = true; }
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + 0.2; const L = glow(WMX + 4000 + Math.cos(a) * 3.6, 0.7, Math.sin(a) * 3.6, 1.2, '120,210,255', 0.6); L.userData.zone = Z; }
    cqLamp(0, 1.2, 0, '#7ad0ff', 7, 9, Z, g); for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + 0.78; ckA(new THREE.SphereGeometry(0.18, 12, 10), CKM.lampE, Math.cos(a) * 4.32, 0.82, Math.sin(a) * 4.32, F); } }
  // luxury buildings around the square (fronts face the fountain)
  const ring = (cx, cz, ry, list) => { const P = new THREE.Group(); P.position.set(cx, 0, cz); P.rotation.y = ry; g.add(P); let x = -list.reduce((a, b) => a + b[0] + 0.3, 0) / 2; for (const [w, fl, i, dome] of list) { gfLux(P, x + w / 2, 0, w, fl, i, dome); x += w + 0.3; } };
  ring(0, -21, 0, [[10, 3, 0], [9, 4, 1], [12, 4, 3, 1], [9, 4, 5], [10, 3, 2]]); ring(-21, 0, Math.PI / 2, [[10, 4, 4], [11, 3, 1], [10, 4, 0], [9, 3, 2]]); ring(21, 0, -Math.PI / 2, [[9, 3, 5], [10, 4, 3], [11, 3, 1], [10, 4, 4]]); ring(0, 23, Math.PI, [[10, 4, 2], [9, 3, 0], [12, 4, 5, 1], [10, 3, 1]]);
  // Holloway clock tower on the north side (behind the buildings, tall)
  { const T = new THREE.Group(); T.position.set(0, 0, -30); g.add(T); ckA(box(6, 26, 6), CKM.sand, 0, 13, 0, T); for (let k = 1; k < 5; k++) ckA(box(6.4, 0.4, 6.4), CKM.white, 0, k * 5.5, 0, T); ckA(box(7, 1.2, 7), CKM.white, 0, 26.4, 0, T);
    const tc = new THREE.Group(); tc.position.set(0, 21, 3.05); T.add(tc); ckA(new THREE.CircleGeometry(2.0, 48), new THREE.MeshStandardMaterial({ map: CKDIAL, emissive: '#ffe8b0', emissiveMap: CKDIAL, emissiveIntensity: 0.65 }), 0, 0, 0.02, tc, false); ckA(new THREE.TorusGeometry(2.05, 0.15, 10, 48), CKM.gold, 0, 0, 0.05, tc);
    for (const [L, w] of [[1.1, 0.07], [1.6, 0.05]]) { const h = ckA(box(w, L, 0.04), CKM.black, 0, L / 2 - 0.1, 0.1, tc); h.geometry.translate(0, 0, 0); } const roof = new THREE.ConeGeometry(4.6, 7, 4); roof.rotateY(Math.PI / 4); ckA(roof, GFROOF, 0, 30.5, 0, T); ckA(cyl(0.12, 0.12, 3, 8), CKM.gold, 0, 35, 0, T); ckA(new THREE.SphereGeometry(0.4, 14, 10), CKM.gold, 0, 36.6, 0, T);
    const tg = glow(WMX + 4000, 21, -26.9, 6, '255,230,170', 0.55); tg.userData.zone = Z; }
  // ornate lamps, benches, flower urns around the plaza
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + 0.26; const x = Math.cos(a) * 11, z = Math.sin(a) * 11; gfLamp(g, x, z); const L = glow(WMX + 4000 + x + 0.8, 3.75, z, 1.6, '255,214,140', 0.9); L.userData.zone = Z; const L2 = glow(WMX + 4000 + x - 0.8, 3.75, z, 1.6, '255,214,140', 0.9); L2.userData.zone = Z; if (k % 2 === 0) cqLamp(x, 3.6, z, '#ffc880', 9, 14, Z, g);
    const ux = Math.cos(a + 0.26) * 11, uz = Math.sin(a + 0.26) * 11; ckA(cyl(0.45, 0.3, 0.7, 16), CKM.marbleW, ux, 0.35, uz, g); ckA(new THREE.TorusGeometry(0.45, 0.04, 6, 18), CKM.gold, ux, 0.7, uz, g).rotation.x = Math.PI / 2; for (let q = 0; q < 9; q++) ckA(new THREE.SphereGeometry(0.14, 8, 6), ckM(['#d8203a', '#f4f4f0', '#f2c040', '#c84ad8', '#2a8a3a'][q % 5], 0.6, 0.2), ux + Math.cos(q * 2.4) * 0.28, 0.82 + (q % 3) * 0.08, uz + Math.sin(q * 2.4) * 0.28, g); }
  // a few parked luxury cars? (no) -> string lights across the square
  for (const [a0, a1] of [[0.26, 0.26 + Math.PI], [0.26 + Math.PI / 2, 0.26 + 3 * Math.PI / 2]]) { const A = [Math.cos(a0) * 11, 5.2, Math.sin(a0) * 11], B = [Math.cos(a1) * 11, 5.2, Math.sin(a1) * 11]; for (let k = 0; k <= 40; k++) { const q = k / 40; const x = A[0] + (B[0] - A[0]) * q, z = A[2] + (B[2] - A[2]) * q, y = 5.2 - Math.sin(q * Math.PI) * 1.4; ckA(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: ['#fff0b0', '#ffd080', '#fff8e0'][k % 3], toneMapped: false }), x, y, z, g, false); } }
}
// ---------- skies / presets ----------
const CKE = { in: skyEnv('#4a2a1a', '#f0c890', '#2a1a10'), night: skyEnv('#0a1440', '#3a4a8a', '#141420') };
Object.assign(PRESET, {
  ckA: wmP({ expo: 1.0, sat: 1.15, wink: 0.45, bloomK: 0.16, thr: 1.25, hemi: ['#ffe8d0', '#5a3020', 1.35], key: ['#fff0d8', 1.8], sun: [0.3, 0.9, 0.5], env: CKE.in, zones: ['wm', 'wmA', 'fx'] }),
  ckG: wmP({ expo: 1.0, sat: 1.12, wink: 0.45, bloomK: 0.14, thr: 1.25, hemi: ['#9ab0e0', '#3a2a20', 1.0], key: ['#a8b8ff', 0.9], sun: [-0.6, 0.7, 0.4], env: CKE.in, zones: ['wm', 'wmG', 'fx'] }),
  ckQ: wmP({ expo: 1.0, sat: 1.2, wink: 0.5, bloomK: 0.2, thr: 1.15, hemi: ['#6a88e0', '#3a3040', 1.15], key: ['#a8bcff', 1.4], sun: [-0.35, 0.8, 0.5], env: CKE.night, wmsky: 'night', zones: ['wm', 'wmQ', 'fx'] }),
});
// ---------- per-frame ----------
const ckPlace = (G, a) => { G.visible = !!a; if (!a) return; G.position.set(a[0], a[1], a[2]); G.rotation.set(a[5] || 0, a[3] || 0, a[6] || 0); G.scale.setScalar(a[4] || 1); };
const ckUpdate = (S, t) => { const O = S.ck || {}; const L = PRESET[S.preset || 'snow'];
  ckPlace(CKCLOCK, O.clock); ckPlace(CKCLOCK2, O.clock2);
  for (const C of [CKCLOCK, CKCLOCK2]) { const h = O.hands || [Math.PI * 2 * (10 / 12), Math.PI * 2 * (10 / 60)]; C.userData.hH.rotation.z = -h[0]; C.userData.hM.rotation.z = -h[1]; C.userData.pend.rotation.z = O.swing ? Math.sin(t * 6) * 0.25 : 0; }
  if (O.board) CKS.board(O.board[0], O.board[1], O.board[2] ?? 1);
  if (CKS.wt) CKS.wt.offset.y = -t * 1.6;
  const dg = O.dig || 0; CKS.cover.visible = dg <= 0.01; CKS.pit.visible = dg > 0.01; CKS.pit.scale.set(1, Math.max(0.02, dg * 1.3), 1); CKS.mound.scale.set(1.0 * dg + 0.01, 0.55 * dg + 0.01, 0.9 * dg + 0.01); CKS.clods.forEach((c) => (c.visible = dg > 0.2)); CKS.tiles.forEach((c) => (c.visible = dg > 0.05));
  const bx = O.box; CKS.box.visible = !!bx; if (bx) { CKS.box.position.set(-6 + (bx[0] || 0), bx[1] ?? -1.25, 3 + (bx[2] || 0)); CKS.box.rotation.y = bx[3] || 0.15; }
  const lid = O.lid || 0; CKS.lid.rotation.x = -lid * 1.9;
  const gk = (O.gold || 0) * (bx ? 1 : 0); CKS.glight.intensity = gk * 5 + (bx ? 1.5 : 0); CKS.glight.position.set(-6, (bx ? bx[1] ?? -1.25 : -1) + 1.0, 3); if (gk > 0) { CKS.gglow.position.set(WMX + 4000 - 6, (bx[1] ?? -1.25) + 0.7, 3); CKS.gglow.scale.setScalar(1.3 + gk * 0.5 + Math.sin(t * 7) * 0.05); } else CKS.gglow.position.y = -99;
  if (CKS.candle) CKS.candle.scale.setScalar(0.6 + Math.sin(t * 13) * 0.05 + Math.sin(t * 7.3) * 0.04);
};
Object.assign(B3OUT, { ckOld: { kind: 'coat', top: '#4a3020', trim: '#c8a040', shirt: '#f4ecd8', tie: '#6a1a1a', pants: '#3a2a1a', skin: '#f0c8a0', hair: '#f4f4f4', beard: '#f4f4f4', must: '#f4f4f4', glasses: 1, shoeCol: '#1a0e08' } });
