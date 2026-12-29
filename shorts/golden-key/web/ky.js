// ===== THE KEY THAT OPENS EVERYTHING: gold->silver key, doors, jewelry store (J), bank vault (V), airfield + jet (F), night alley + cell (N), sports car =====
Object.assign(B3OUT, {
  kyBoy: { kind: 'sweater', top: '#7a6650', pants: '#3a3a44', skin: '#f2c8a8', hair: '#6a3a18', hairStyle: 'messy', hat: 'flat', hatCol: '#4a3e30', freckles: 1, blush: 1, shoeCol: '#3a2414' },
  kyBoyR: { kind: 'coat', top: '#f6f2ea', trim: '#e8b840', shirt: '#ffffff', tie: '#d8a830', pants: '#f6f2ea', skin: '#f2c8a8', hair: '#6a3a18', hairStyle: 'slick', freckles: 1, blush: 1, shoeCol: '#e8c060' },
  kyOwn: { kind: 'coat', top: '#121216', trim: '#2a2a32', shirt: '#f4f4f4', tie: '#8a1420', pants: '#121216', skin: '#ecd8c8', hair: '#a8a8b0', hairStyle: 'slick', must: '#a8a8b0', hat: 'top', hatCol: '#0c0c10', shoeCol: '#0a0a0a' },
  kyCop1: { kind: 'jacket', top: '#1c2c5c', shirt: '#cfd8ea', tie: '#141418', pants: '#1c2c5c', skin: '#c88a60', hair: '#1a1008', hat: 'capt', hatCol: '#141c34', shoeCol: '#0a0a0a' },
  kyCop2: { kind: 'jacket', top: '#1c2c5c', shirt: '#cfd8ea', tie: '#141418', pants: '#1c2c5c', skin: '#f2c8a8', hair: '#c86a2a', must: '#c86a2a', hat: 'capt', hatCol: '#141c34', shoeCol: '#0a0a0a' },
  kyCop3: { kind: 'jacket', top: '#1c2c5c', shirt: '#cfd8ea', tie: '#141418', pants: '#1c2c5c', skin: '#5a3a28', hair: '#0a0a0a', hat: 'capt', hatCol: '#141c34', shoeCol: '#0a0a0a' },
});
const kyR = (s) => { let x = Math.sin(s * 91.7) * 43758.5; return () => { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }; };
const kyM = (c, r = 0.4, cc = 0.6, o = {}) => wPh({ color: c, roughness: r, clearcoat: cc, ...o });
const kyT = (w, h, fn, rx = 1, ry = 1) => { const t = canvasTex(w, h, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const kyA = (geo, mat, x, y, z, p, cast = true) => wA(geo, mat, x, y, z, p, cast);
// ---------- KEY (segments turn silver from the bit up to the bow) ----------
const KYG = new THREE.MeshPhysicalMaterial({ color: '#f6c440', metalness: 1, roughness: 0.16, clearcoat: 1, emissive: '#a06a08', emissiveIntensity: 0.35, envMapIntensity: 1.8 });
const KYS = new THREE.MeshPhysicalMaterial({ color: '#e4e8f0', metalness: 1, roughness: 0.12, clearcoat: 1, emissive: '#5a6070', emissiveIntensity: 0.22, envMapIntensity: 1.8 });
const KYALL = [];
const kyKey = () => { const G = new THREE.Group(); const segs = [];
  const seg = (geo, x, y, z, ord, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, KYG); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; G.add(m); segs.push([m, ord]); return m; };
  // bow: big ring + 4 petal loops + centre jewel (ord 0.85..1)
  seg(new THREE.TorusGeometry(0.034, 0.008, 12, 36), 0, 0, 0, 0.02);
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; seg(new THREE.TorusGeometry(0.012, 0.0045, 8, 20), Math.cos(a) * 0.017, Math.sin(a) * 0.017, 0, 0.08); }
  seg(new THREE.SphereGeometry(0.008, 14, 10), 0, 0, 0, 0.12);
  // collar + shaft (ord 0.3..0.8)
  seg(new THREE.CylinderGeometry(0.009, 0.009, 0.012, 16), 0, -0.048, 0, 0.2); seg(new THREE.TorusGeometry(0.0085, 0.003, 8, 18), 0, -0.056, 0, 0.25, Math.PI / 2);
  for (let k = 0; k < 5; k++) seg(new THREE.CylinderGeometry(0.0055, 0.0055, 0.022, 14), 0, -0.068 - k * 0.022, 0, 0.3 + k * 0.1);
  seg(new THREE.TorusGeometry(0.0075, 0.0028, 8, 18), 0, -0.1, 0, 0.55, Math.PI / 2);
  // bit with teeth (ord 0..0.2)
  seg(new THREE.BoxGeometry(0.026, 0.03, 0.006), 0.016, -0.168, 0, 0.88); seg(new THREE.BoxGeometry(0.008, 0.008, 0.006), 0.032, -0.158, 0, 0.95); seg(new THREE.BoxGeometry(0.008, 0.012, 0.006), 0.032, -0.176, 0, 0.98);
  seg(new THREE.BoxGeometry(0.006, 0.01, 0.006), 0.022, -0.186, 0, 0.99); seg(new THREE.CylinderGeometry(0.006, 0.004, 0.01, 12), 0, -0.186, 0, 0.9);
  G.userData.segs = segs; KYALL.push(G); return G; };
let KYSILV = 0; const kySetSil = (s) => { KYSILV = s; for (const G of KYALL) for (const [m, o] of G.userData.segs) m.material = s > o + 0.001 ? KYS : KYG; };
const KYKEY = kyKey(); scene.add(KYKEY); KYKEY.visible = false;
const KYSPK = glow(0, -99, 0, 0.6, '255,230,150', 0.9); KYSPK.userData.zone = 'fx';
// ---------- hand props: key, loaf, necklace, bars stack ----------
const KYBREAD = kyM('#c87a2a', 0.55, 0.4), KYBREADL = kyM('#e8b070', 0.6, 0.2);
const kyLoaf = (p, x, y, z, s = 1, ry = 0) => { const L = new THREE.Group(); L.position.set(x, y, z); L.rotation.y = ry; L.scale.setScalar(s); p.add(L); const b = kyA(new THREE.SphereGeometry(0.1, 18, 12), KYBREAD, 0, 0.05, 0, L); b.scale.set(1.7, 0.75, 0.85); for (let k = -1; k <= 1; k++) { const c = kyA(box(0.012, 0.02, 0.11), KYBREADL, k * 0.055, 0.12, 0, L); c.rotation.y = 0.5; } return L; };
const KYDIA = new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0, roughness: 0.02, transmission: 0, clearcoat: 1, emissive: '#bcd8ff', emissiveIntensity: 0.5, envMapIntensity: 3, flatShading: true });
{ const P0 = Rig3.prototype.prop; Rig3.prototype.prop = function (key, on, hand = 1) { const name = key.replace(/2$/, '');
  if (['key', 'loaf', 'neck'].includes(name) && !this.props[key]) { const g = new THREE.Group(); this.arms[hand === 1 ? 0 : 1].hand.add(g);
    if (name === 'key') { const k = kyKey(); k.position.set(0, 0.09, 0.05); k.scale.setScalar(1.25); g.add(k); }
    if (name === 'loaf') kyLoaf(g, 0, -0.02, 0.1, 1.1, Math.PI / 2);
    if (name === 'neck') { for (let i = 0; i < 18; i++) { const a = i / 17 * Math.PI; kyA(new THREE.SphereGeometry(0.012, 8, 6), BNM.gold, Math.cos(a) * 0.09, -0.04 - Math.sin(a) * 0.12, 0.08, g); } kyA(new THREE.OctahedronGeometry(0.03), KYDIA, 0, -0.17, 0.08, g); }
    this.props[key] = g; }
  return P0.call(this, key, on, hand); }; }
// ---------- DOOR prop (lock plate + keyhole; inner face can be jail bars) ----------
const KYDOORM = { oak: pbr('fine_grained_wood', [1, 2], { color: '#9a5a2a' }), gold: kyM('#f4f0e6', 0.3, 1), steel: new THREE.MeshPhysicalMaterial({ color: '#4a4e56', metalness: 0.85, roughness: 0.38, clearcoat: 0.3 }) };
const KYFP = kyT(256, 256, (c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = 'rgba(120,255,240,0.95)'; c.lineWidth = 5; for (let r = 12; r < 110; r += 13) { c.beginPath(); c.ellipse(W / 2, H / 2 + r * 0.1, r * 0.8, r, 0, 0.2 + r * 0.01, Math.PI * 2 - 0.4); c.stroke(); } });
const KYFPM = new THREE.MeshBasicMaterial({ map: KYFP, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
const kyDoorMk = (kind) => { const G = new THREE.Group(); scene.add(G); G.visible = false; const M = KYDOORM[kind]; const trim = kind === 'steel' ? BNM.iron : BNM.gold;
  // frame
  kyA(box(0.18, 2.5, 0.3), kind === 'steel' ? BNM.iron : BNM.white, -0.68, 1.25, 0, G); kyA(box(0.18, 2.5, 0.3), kind === 'steel' ? BNM.iron : BNM.white, 0.68, 1.25, 0, G); kyA(box(1.54, 0.2, 0.3), kind === 'steel' ? BNM.iron : BNM.white, 0, 2.6, 0, G);
  const H = new THREE.Group(); H.position.set(-0.59, 0, 0); G.add(H); const D = new THREE.Group(); D.position.set(0.59, 0, 0); H.add(D);
  kyA(box(1.18, 2.4, 0.08), M, 0, 1.2, 0, D);
  if (kind === 'steel') { for (let i = 0; i < 6; i++) for (const s of [-1, 1]) kyA(new THREE.SphereGeometry(0.02, 8, 6), BNM.iron, s * 0.5, 0.2 + i * 0.4, 0.045, D); kyA(box(1.1, 0.06, 0.02), BNM.iron, 0, 0.8, 0.045, D); kyA(box(1.1, 0.06, 0.02), BNM.iron, 0, 1.7, 0.045, D);
    // inner face: jail bars (the cell side)
    for (let i = 0; i < 7; i++) kyA(cyl(0.022, 0.022, 2.3, 10), BNM.iron, -0.48 + i * 0.16, 1.2, -0.08, D); for (const y of [0.25, 1.2, 2.2]) kyA(box(1.1, 0.06, 0.04), BNM.iron, 0, y, -0.08, D); }
  else { for (const [y, h] of [[0.6, 0.8], [1.7, 0.9]]) for (const s of [-1, 1]) { kyA(box(0.42, h, 0.03), M, s * 0.25, y, 0.05, D); kyA(box(0.44, 0.03, 0.035), trim, s * 0.25, y + h / 2, 0.06, D); kyA(box(0.44, 0.03, 0.035), trim, s * 0.25, y - h / 2, 0.06, D); } kyA(new THREE.SphereGeometry(0.045, 14, 10), BNM.gold, -0.45, 1.15, 0.1, D); }
  // lock plate + keyhole
  const LP = new THREE.Group(); LP.position.set(-0.45, 1.0, 0.05); D.add(LP); kyA(rbox(0.09, 0.2, 0.02, 0.008), kind === 'steel' ? KYS : BNM.gold, 0, 0, 0, LP); kyA(cyl(0.012, 0.012, 0.025, 12).rotateX(Math.PI / 2), BNM.black, 0, 0.02, 0.003, LP, false); kyA(box(0.008, 0.03, 0.025), BNM.black, 0, 0.0, 0.003, LP, false);
  const FP = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), KYFPM); FP.position.set(0, 0.25, 0.03); FP.userData.ndSkip = true; LP.add(FP); FP.visible = false;
  const KH = new THREE.Group(); KH.position.set(0, 0.015, 0.02); LP.add(KH); // key insertion point
  G.userData = { H, LP, KH, FP }; return G; };
const KYDOORS = { oak: kyDoorMk('oak'), gold: kyDoorMk('gold'), steel: kyDoorMk('steel') };
// ---------- SPORTS CAR (lofted side profile) ----------
const KYCAR = (() => { const G = new THREE.Group(); scene.add(G); G.visible = false; const paint = new THREE.MeshPhysicalMaterial({ color: '#d0101a', metalness: 0.3, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05 });
  const sh = new THREE.Shape(); const P = [[-2.2, 0.32], [-2.25, 0.55], [-2.05, 0.72], [-0.9, 0.82], [-0.35, 1.12], [0.55, 1.15], [1.35, 0.86], [2.15, 0.72], [2.25, 0.5], [2.15, 0.3]]; sh.moveTo(...P[0]); P.slice(1).forEach((p) => sh.lineTo(...p)); sh.lineTo(-2.2, 0.32);
  const body = new THREE.ExtrudeGeometry(sh, { depth: 1.7, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 4, curveSegments: 6 }); body.translate(0, 0, -0.85); kyA(body, paint, 0, 0, 0, G);
  const gl = new THREE.Shape(); const Q = [[-0.82, 0.86], [-0.3, 1.14], [0.52, 1.17], [1.25, 0.9]]; gl.moveTo(...Q[0]); Q.slice(1).forEach((p) => gl.lineTo(...p)); gl.lineTo(-0.82, 0.86);
  const gg = new THREE.ExtrudeGeometry(gl, { depth: 1.5, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 2 }); gg.translate(0, 0.02, -0.75); kyA(gg, new THREE.MeshPhysicalMaterial({ color: '#10141c', metalness: 0.2, roughness: 0.05, clearcoat: 1 }), 0, 0, 0, G);
  for (const [x, z] of [[-1.45, 0.92], [1.4, 0.92], [-1.45, -0.92], [1.4, -0.92]]) { const W = new THREE.Group(); W.position.set(x, 0.36, z); G.add(W); kyA(cyl(0.36, 0.36, 0.28, 28).rotateX(Math.PI / 2), BNM.black, 0, 0, 0, W); kyA(cyl(0.25, 0.25, 0.3, 24).rotateX(Math.PI / 2), BNM.gold, 0, 0, 0, W); for (let k = 0; k < 5; k++) { const s = kyA(box(0.05, 0.42, 0.04), BNM.black, 0, 0, Math.sign(z) * 0.16, W); s.rotation.z = k * Math.PI / 5; } }
  for (const s of [-1, 1]) { kyA(new THREE.SphereGeometry(0.11, 14, 10), kyM('#fffbe8', 0.1, 1, { emissive: '#fff0c0', emissiveIntensity: 0.8 }), 2.2, 0.62, s * 0.6, G).scale.set(0.5, 0.6, 1.3); kyA(box(0.06, 0.08, 0.5), kyM('#ff1a1a', 0.2, 1, { emissive: '#ff0000', emissiveIntensity: 0.6 }), -2.32, 0.65, s * 0.55, G); }
  kyA(box(0.35, 0.05, 1.9), paint, -2.0, 1.02, 0, G); for (const s of [-0.7, 0.7]) kyA(box(0.08, 0.25, 0.06), BNM.black, -1.98, 0.88, s, G); kyA(box(0.1, 0.18, 1.2), BNM.black, 2.32, 0.42, 0, G);
  const badge = kyA(cyl(0.07, 0.07, 0.02, 20).rotateZ(Math.PI / 2), BNM.gold, 2.3, 0.72, 0, G); return G; })();
// ---------- PRIVATE JET ----------
const KYJET = (() => { const G = new THREE.Group(); scene.add(G); G.visible = false; const wh = new THREE.MeshPhysicalMaterial({ color: '#f8f8fa', metalness: 0.1, roughness: 0.18, clearcoat: 1 }), gd = BNM.gold;
  const pts = []; const prof = [[0, 0], [0.35, 0.1], [0.75, 0.4], [1.05, 1.2], [1.15, 2.5], [1.15, 9], [1.0, 11], [0.6, 12.6], [0.15, 13.4], [0, 13.5]]; for (const [r, y] of prof) pts.push(new THREE.Vector2(r, y));
  const fu = new THREE.LatheGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p.x, p.y, 0))).getPoints(60).map((p) => new THREE.Vector2(p.x, p.y)), 40); fu.rotateZ(-Math.PI / 2); fu.translate(6.5, 0, 0);
  kyA(fu, wh, 0, 2.2, 0, G); // nose at +x 6.5, tail at -7
  const band = new THREE.CylinderGeometry(1.165, 1.165, 0.18, 40, 1, true); band.rotateZ(Math.PI / 2); for (const x of [-1, 3.4]) kyA(band, gd, x, 2.2, 0, G);
  for (let k = 0; k < 7; k++) for (const s of [-1, 1]) { const w = kyA(new THREE.SphereGeometry(0.13, 14, 10), new THREE.MeshPhysicalMaterial({ color: '#3a4a64', roughness: 0.05, clearcoat: 1, metalness: 0.3 }), 3.0 - k * 1.0, 2.45, s * 1.09, G); w.scale.set(1, 1.3, 0.25); }
  const ck = kyA(new THREE.SphereGeometry(0.7, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#141a24', roughness: 0.05, clearcoat: 1 }), 5.6, 2.45, 0, G); ck.scale.set(0.9, 0.55, 1.15);
  const wS = new THREE.Shape(); wS.moveTo(1.2, 0); wS.lineTo(-1.2, 0); wS.lineTo(-2.4, 7.2); wS.lineTo(-1.5, 7.2); wS.lineTo(1.2, 0);
  for (const s of [-1, 1]) { const wg = new THREE.ExtrudeGeometry(wS, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 }); wg.rotateX(s * Math.PI / 2); const m = kyA(wg, wh, 0.6, 1.6, 0, G); m.rotation.x = s * -0.05;
    kyA(box(0.9, 1.0, 0.12), wh, -1.95, 2.05, s * 7.2, G).rotation.x = s * 0.2; kyA(box(0.9, 0.05, 0.14), gd, -1.95, 1.6, s * 7.15, G); }
  for (const s of [-1, 1]) { kyA(cyl(0.48, 0.42, 2.2, 24).rotateZ(Math.PI / 2), wh, -4.4, 2.75, s * 1.5, G); kyA(cyl(0.38, 0.38, 0.05, 24).rotateZ(Math.PI / 2), BNM.black, -3.28, 2.75, s * 1.5, G); kyA(cyl(0.5, 0.5, 0.2, 24, 1, true).rotateZ(Math.PI / 2), gd, -3.4, 2.75, s * 1.5, G); kyA(box(0.8, 0.2, 0.6), wh, -4.3, 2.85, s * 1.1, G); }
  const fin = new THREE.Shape(); fin.moveTo(0, 0); fin.lineTo(-2.0, 0); fin.lineTo(-2.9, 3.0); fin.lineTo(-2.0, 3.0); fin.lineTo(0, 0); const fg = new THREE.ExtrudeGeometry(fin, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04 }); fg.translate(0, 0, -0.08); kyA(fg, wh, -4.6, 3.0, 0, G);
  const tp = kyA(box(1.2, 0.12, 5.0), wh, -7.0, 5.95, 0, G); kyA(box(1.25, 0.04, 5.05), gd, -7.0, 6.02, 0, G);
  for (const [x, z] of [[4.8, 0], [-0.6, 1.4], [-0.6, -1.4]]) { kyA(cyl(0.06, 0.06, 1.2, 8), BNM.iron, x, 0.9, z, G); kyA(cyl(0.3, 0.3, 0.2, 18).rotateX(Math.PI / 2), BNM.black, x, 0.3, z, G); }
  // open airstair
  const ST = new THREE.Group(); ST.position.set(4.0, 0, 1.15); G.add(ST); kyA(box(0.9, 0.08, 1.6), wh, 0, 1.2, 0.85, ST).rotation.x = -0.75; for (let k = 0; k < 6; k++) kyA(box(0.85, 0.05, 0.24), kyM('#8a1420', 0.6, 0.2), 0, 0.25 + k * 0.33, 1.6 - k * 0.27, ST); for (const s of [-0.45, 0.45]) kyA(cyl(0.02, 0.02, 2.2, 6), gd, s, 1.4, 0.85, ST).rotation.x = 0.75;
  const tx = kyT(1024, 128, (c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = '#c89a30'; c.font = 'italic 900 92px Georgia'; c.textAlign = 'center'; c.fillText('GOLDEN KEY', W / 2, 96); }); for (const s of [-1, 1]) { const m = kyA(new THREE.PlaneGeometry(4.2, 0.52), new THREE.MeshBasicMaterial({ map: tx, transparent: true }), 0.6, 2.85, s * 1.17, G, false); m.rotation.y = s > 0 ? 0 : Math.PI; }
  return G; })();
// ---------- sets ----------
const KYJS = wmSet('J', 4600), KYVS = wmSet('V', 4800), KYFS = wmSet('F', 5000), KYNS = wmSet('N', 5200); const KYS_ = {};
// === J: jewelry store ===
{ const g = KYJS; const Z = 'wmJ';
  const fl = kyA(new THREE.PlaneGeometry(14, 12), pbr('marble_01', [4, 4], { color: '#ffffff', roughness: 0.12 }), 0, 0, -3, g, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  const dm = kyT(512, 512, (c, W, H) => { c.fillStyle = '#1a2a4a'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(232,192,96,0.35)'; c.lineWidth = 4; for (let y = 0; y < H; y += 128) for (let x = 0; x < W; x += 128) { c.beginPath(); c.ellipse(x + 64, y + 64, 30, 52, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x + 64, y + 12); c.lineTo(x + 64, y + 116); c.stroke(); } }, 4, 2);
  const wm_ = new THREE.MeshStandardMaterial({ map: dm, roughness: 0.6 }); kyA(box(14, 5.5, 0.2), wm_, 0, 2.75, -9, g); for (const s of [-1, 1]) kyA(box(0.2, 5.5, 12), wm_, s * 7, 2.75, -3, g); kyA(box(14, 0.2, 12), kyM('#f4ecd8', 0.4, 0.4), 0, 5.5, -3, g);
  for (let k = 0; k < 7; k++) { kyA(box(0.3, 5.4, 0.3), BNM.gold, -6 + k * 2, 2.7, -8.85, g); } kyA(box(14, 0.25, 0.35), BNM.gold, 0, 5.3, -8.8, g); kyA(box(14, 0.2, 0.3), BNM.gold, 0, 0.1, -8.8, g);
  // display cases: U shape
  const caseAt = (x, z, ry, w) => { const C = new THREE.Group(); C.position.set(x, 0, z); C.rotation.y = ry; g.add(C); kyA(rbox(w, 0.9, 0.9, 0.04), kyM('#141418', 0.2, 1), 0, 0.45, 0, C); kyA(box(w + 0.06, 0.06, 0.96), BNM.gold, 0, 0.93, 0, C); kyA(box(w - 0.1, 0.05, 0.8), kyM('#4a0e1a', 0.85, 0), 0, 0.97, 0, C);
    const gl = kyA(box(w, 0.4, 0.9), BNM.glass, 0, 1.2, 0, C, false); gl.userData.ndSkip = true; for (const sx of [-1, 1]) for (const sz of [-1, 1]) kyA(box(0.03, 0.42, 0.03), BNM.gold, sx * w / 2, 1.2, sz * 0.45, C); kyA(box(w + 0.04, 0.03, 0.94), BNM.gold, 0, 1.41, 0, C);
    const n = Math.floor(w / 0.22); for (let i = 0; i < n; i++) { const xx = -w / 2 + 0.15 + i * 0.22; const r = kyA(new THREE.TorusGeometry(0.035, 0.008, 8, 20), BNM.gold, xx, 1.03, -0.2, C); r.rotation.x = -0.4; kyA(new THREE.OctahedronGeometry(0.022), KYDIA, xx, 1.075, -0.21, C); kyA(new THREE.OctahedronGeometry(0.045), KYDIA, xx, 1.04, 0.15, C).rotation.y = i; }
    return C; };
  KYS_.case = caseAt(0, -4.2, 0, 4.0); caseAt(-3.6, -2.8, Math.PI / 2, 3.0); caseAt(3.6, -2.8, -Math.PI / 2, 3.0);
  // wall vitrines with necklaces
  for (let k = 0; k < 3; k++) { const V = new THREE.Group(); V.position.set(-4 + k * 4, 2.4, -8.7); g.add(V); kyA(box(2.2, 2.0, 0.3), kyM('#141418', 0.2, 1), 0, 0, 0, V); kyA(box(1.9, 1.7, 0.05), kyM('#4a0e1a', 0.85, 0), 0, 0, 0.16, V); kyA(box(2.3, 0.08, 0.35), BNM.gold, 0, 1.04, 0, V); kyA(box(2.3, 0.08, 0.35), BNM.gold, 0, -1.04, 0, V);
    for (let j = 0; j < 3; j++) { for (let i = 0; i < 16; i++) { const a = i / 15 * Math.PI; kyA(new THREE.SphereGeometry(0.018, 8, 6), BNM.gold, -0.6 + j * 0.6 + Math.cos(a) * 0.2, 0.45 - Math.sin(a) * 0.35, 0.2, V, false); } kyA(new THREE.OctahedronGeometry(0.06), KYDIA, -0.6 + j * 0.6, 0.04, 0.22, V); } }
  // chandeliers
  for (const [x, z] of [[-3, -3], [3, -3], [0, -6]]) { const C = new THREE.Group(); C.position.set(x, 4.4, z); g.add(C); kyA(cyl(0.01, 0.01, 1.0, 4), BNM.gold, 0, 0.6, 0, C); kyA(new THREE.TorusGeometry(0.45, 0.03, 8, 30), BNM.gold, 0, 0, 0, C).rotation.x = Math.PI / 2;
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; kyA(new THREE.OctahedronGeometry(0.06), KYDIA, Math.cos(a) * 0.45, -0.12, Math.sin(a) * 0.45, C); kyA(new THREE.SphereGeometry(0.05, 10, 8), kyM('#fff4d0', 0.1, 0, { emissive: '#ffe0a0', emissiveIntensity: 3 }), Math.cos(a) * 0.45, 0.08, Math.sin(a) * 0.45, C); }
    cqLamp(x, 4.0, z, '#ffe8c0', 8, 10, Z, g); }
  const sg = kyT(1024, 200, (c, W, H) => { c.fillStyle = '#141418'; c.fillRect(0, 0, W, H); c.fillStyle = '#f2c040'; c.font = 'italic 900 110px Georgia'; c.textAlign = 'center'; c.fillText('Diamond House', W / 2, 135); });
  kyA(new THREE.PlaneGeometry(5, 1.0), new THREE.MeshStandardMaterial({ map: sg, roughness: 0.3 }), 0, 4.3, -8.84, g, false);
}
// === V: bank vault ===
{ const g = KYVS; const Z = 'wmV'; const steel = new THREE.MeshPhysicalMaterial({ color: '#a8acb4', metalness: 0.9, roughness: 0.3, clearcoat: 0.6 });
  const fl = kyA(new THREE.PlaneGeometry(16, 16), pbr('floor_tiles_06', [6, 6], { color: '#d8d8dc', roughness: 0.15 }), 0, 0, -2, g, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  // front wall with round opening (vault door plane at z = 0)
  const sh = new THREE.Shape(); sh.moveTo(-8, 0); sh.lineTo(8, 0); sh.lineTo(8, 6); sh.lineTo(-8, 6); sh.lineTo(-8, 0); const hole = new THREE.Path(); hole.absarc(0, 2.0, 1.75, 0, Math.PI * 2, true); sh.holes.push(hole);
  kyA(new THREE.ExtrudeGeometry(sh, { depth: 0.8, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: '#c8c0b0', roughness: 0.6 }), 0, 0, -0.8, g); kyA(new THREE.TorusGeometry(1.78, 0.12, 12, 60), steel, 0, 2.0, 0.05, g);
  // vault door on hinge at x = +1.8
  const H = new THREE.Group(); H.position.set(1.85, 2.0, 0.3); g.add(H); KYS_.vault = H; const D = new THREE.Group(); D.position.set(-1.85, 0, 0); H.add(D);
  kyA(cyl(1.72, 1.72, 0.6, 60).rotateX(Math.PI / 2), steel, 0, 0, 0, D); kyA(cyl(1.4, 1.4, 0.64, 60).rotateX(Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#d8dce2', metalness: 0.95, roughness: 0.22 }), 0, 0, 0, D);
  for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; kyA(cyl(0.07, 0.07, 0.4, 12).rotateZ(a + Math.PI / 2), BNM.gold, Math.cos(a) * 1.85, Math.sin(a) * 1.85, 0, D); kyA(new THREE.SphereGeometry(0.05, 10, 8), BNM.gold, Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0.33, D); }
  kyA(cyl(0.22, 0.22, 0.3, 24).rotateX(Math.PI / 2), BNM.gold, 0, 0, 0.42, D); const WH = new THREE.Group(); WH.position.set(0, 0, 0.55); D.add(WH); KYS_.wheel = WH; for (let k = 0; k < 3; k++) { const sp = kyA(cyl(0.04, 0.04, 1.6, 10), BNM.gold, 0, 0, 0, WH); sp.rotation.z = k * Math.PI / 3; kyA(new THREE.SphereGeometry(0.08, 12, 8), BNM.gold, Math.cos(k * Math.PI / 3 + Math.PI / 2) * 0.8, Math.sin(k * Math.PI / 3 + Math.PI / 2) * 0.8, 0, WH); kyA(new THREE.SphereGeometry(0.08, 12, 8), BNM.gold, -Math.cos(k * Math.PI / 3 + Math.PI / 2) * 0.8, -Math.sin(k * Math.PI / 3 + Math.PI / 2) * 0.8, 0, WH); }
  { const LP = new THREE.Group(); LP.position.set(0.9, 0.2, 0.33); D.add(LP); kyA(rbox(0.16, 0.3, 0.04, 0.01), BNM.gold, 0, 0, 0, LP); kyA(box(0.014, 0.06, 0.05), BNM.black, 0, 0.02, 0.003, LP, false); KYS_.vLP = LP; const FP = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), KYFPM); FP.position.set(-0.3, 0.4, 0.03); FP.userData.ndSkip = true; LP.add(FP); KYS_.vFP = FP; FP.visible = false; }
  // vault interior (z -1..-9): steel walls, shelves of gold bars, money bags
  for (const s of [-1, 1]) kyA(box(0.2, 5, 9), steel, s * 4, 2.5, -5, g); kyA(box(8, 5, 0.2), steel, 0, 2.5, -9.4, g); kyA(box(8.2, 0.2, 9), steel, 0, 5, -5, g);
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) kyA(box(0.05, 4.6, 0.05), BNM.gold, s * 3.88, 2.4, -1.5 - k * 1.8, g);
  const bar = new THREE.BoxGeometry(0.28, 0.08, 0.12); const BARM = new THREE.MeshPhysicalMaterial({ color: '#f6c440', metalness: 1, roughness: 0.18, clearcoat: 1, emissive: '#a06a08', emissiveIntensity: 0.3 }); const L = [];
  for (const s of [-1, 1]) for (let sh2 = 0; sh2 < 4; sh2++) { kyA(box(1.2, 0.06, 7), steel, s * 3.3, 0.6 + sh2 * 1.0, -5, g); for (let i = 0; i < 24; i++) for (let j = 0; j < 3; j++) for (let h = 0; h < 3 - j % 2; h++) L.push([s * 3.3 + (j - 1) * 0.3, 0.67 + sh2 * 1.0 + h * 0.08, -1.8 - i * 0.29]); }
  for (let i = 0; i < 9; i++) for (let j = 0; j < 7 - i % 2; j++) for (let h = 0; h < 4; h++) if (h <= 3 - Math.abs(j - 3) * 0.6) L.push([-0.9 + j * 0.3, 0.05 + h * 0.08, -4 - i * 0.14]);
  const m = new THREE.InstancedMesh(bar, BARM, L.length); const tmp = new THREE.Object3D(); L.forEach((p, i) => { tmp.position.set(...p); tmp.rotation.set(0, 0, 0); tmp.updateMatrix(); m.setMatrixAt(i, tmp.matrix); }); m.castShadow = true; m.userData.ndSkip = true; m.frustumCulled = false; g.add(m);
  for (const [x, z] of [[1.6, -3.5], [2.0, -4.2], [1.3, -4.6]]) { const b = kyA(new THREE.SphereGeometry(0.35, 16, 12), kyM('#c8b890', 0.9, 0), x, 0.33, z, g); b.scale.set(1, 1.1, 1); kyA(cyl(0.06, 0.1, 0.18, 10), kyM('#c8b890', 0.9, 0), x, 0.75, z, g); }
  for (const z of [-2.5, -6]) { cqLamp(0, 4.5, z, '#fff0d0', 10, 12, Z, g); kyA(box(1.6, 0.06, 0.3), kyM('#ffffff', 0.1, 0, { emissive: '#fff4e0', emissiveIntensity: 2 }), 0, 4.88, z, g); }
  cqLamp(0, 3.2, 3.5, '#fff4e0', 6, 12, Z, g);
  // outside hall: marble columns
  for (const x of [-5, -3, 3, 5]) kyA(cyl(0.3, 0.34, 6, 20), pbr('marble_01', [1, 2], { color: '#ffffff', roughness: 0.2 }), x, 3, 1.2, g);
}
// === F: airfield ===
{ const g = KYFS; const tar = kyT(1024, 1024, (c, W, H) => { c.fillStyle = '#4a4c52'; c.fillRect(0, 0, W, H); const r = kyR(4); for (let k = 0; k < 30000; k++) { c.fillStyle = `rgba(${r() < 0.5 ? '20,20,24' : '120,120,128'},${0.15 + r() * 0.2})`; c.fillRect(r() * W, r() * H, 2, 2); } }, 30, 30);
  const tm = kyA(new THREE.PlaneGeometry(300, 300), new THREE.MeshStandardMaterial({ map: tar, roughness: 0.85 }), 0, 0, 0, g, false); tm.rotation.x = -Math.PI / 2; tm.receiveShadow = true;
  for (let k = -12; k < 12; k++) { const l = kyA(new THREE.PlaneGeometry(4, 0.4), new THREE.MeshStandardMaterial({ color: '#f4f0e0', roughness: 0.7 }), k * 9, 0.01, 10, g, false); l.rotation.x = -Math.PI / 2; }
  for (const z of [6, 14]) { const l = kyA(new THREE.PlaneGeometry(220, 0.25), new THREE.MeshStandardMaterial({ color: '#f2c21c', roughness: 0.7 }), 0, 0.01, z, g, false); l.rotation.x = -Math.PI / 2; }
  // hangar (corrugated arch)
  { const Hh = new THREE.Group(); Hh.position.set(-6, 0, -22); g.add(Hh); const cm = pbr('corrugated_iron', [10, 4], { color: '#e8ecf2' }); const a = kyA(new THREE.CylinderGeometry(12, 12, 30, 40, 1, true, -Math.PI / 2, Math.PI), cm, 0, 0, 0, Hh); a.rotation.z = Math.PI / 2; a.rotation.y = Math.PI / 2; a.material.side = THREE.DoubleSide;
    kyA(new THREE.CircleGeometry(12, 40, 0, Math.PI), kyM('#2a3a5a', 0.5, 0.3), 0, 0, -15, Hh, false); const sgn = kyT(1024, 160, (c, W, H) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8901c'; c.font = '900 110px Georgia'; c.textAlign = 'center'; c.fillText('GOLDEN KEY AIR', W / 2, 120); }); kyA(new THREE.PlaneGeometry(14, 2.2), new THREE.MeshStandardMaterial({ map: sgn }), 0, 9.5, 14.9, Hh, false); }
  // control tower + windsock + cones + red carpet
  { const T = new THREE.Group(); T.position.set(26, 0, -18); g.add(T); kyA(cyl(1.6, 2, 14, 20), BNM.white, 0, 7, 0, T); kyA(cyl(3.2, 2.6, 2.6, 8), new THREE.MeshPhysicalMaterial({ color: '#2a4a6a', metalness: 0.4, roughness: 0.05, clearcoat: 1 }), 0, 15.3, 0, T); kyA(cyl(3.4, 3.4, 0.3, 8), BNM.white, 0, 16.7, 0, T); }
  const rc = kyA(new THREE.PlaneGeometry(1.6, 9), kyM('#a8101a', 0.8, 0), 4.0, 0.02, 7.5, g, false); rc.rotation.x = -Math.PI / 2;
  for (const z of [3.5, 5.5, 7.5, 9.5, 11.5]) for (const s of [-1, 1]) { kyA(cyl(0.03, 0.03, 1.0, 6), BNM.gold, 4 + s * 1.0, 0.5, z, g); kyA(new THREE.SphereGeometry(0.06, 8, 6), BNM.gold, 4 + s * 1.0, 1.02, z, g); }
  for (let k = 0; k < 8; k++) gfPalm(g, -30 + k * 9, -6 - (k % 2) * 3, 7, 0.1, k);
}
// === N: night alley (runs along -z), steel door at z = -20, cell behind it ===
{ const g = KYNS; const Z = 'wmN';
  const cob = pbr('cobblestone_floor_04', [6, 24], { color: '#8a8a94', roughness: 0.25 }); const fl = kyA(new THREE.PlaneGeometry(6, 44), cob, 0, 0, -2, g, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  const st = kyA(new THREE.PlaneGeometry(60, 20), pbr('cobblestone_floor_04', [16, 6], { color: '#7a7a84', roughness: 0.3 }), 0, -0.01, 28, g, false); st.rotation.x = -Math.PI / 2; st.receiveShadow = true;
  const br = pbr('red_brick_03', [6, 4], { color: '#b89a8a' }); for (const s of [-1, 1]) { kyA(box(0.5, 12, 40), br, s * 2.6, 6, -2, g); for (let k = 0; k < 8; k++) { kyA(box(0.12, 1.3, 1.0), kyM('#1a2030', 0.1, 1, { emissive: k % 3 ? '#000000' : '#ffb860', emissiveIntensity: k % 3 ? 0 : 0.8 }), s * 2.33, 4.5 + (k % 2) * 3, 8 - k * 4.5, g); } }
  for (const s of [-1, 1]) kyA(box(2.0, 12, 0.5), br, s * 1.6, 6, -20.6, g); kyA(box(1.2, 9.4, 0.5), br, 0, 7.3, -20.6, g); // end wall with door opening
  // pipes, fire escape, bins, crates, puddles
  for (const s of [-1, 1]) { kyA(cyl(0.07, 0.07, 12, 10), BNM.iron, s * 2.25, 6, -6 + s * 3, g); for (let k = 0; k < 3; k++) { const F = new THREE.Group(); F.position.set(s * 1.9, 4 + k * 3, 2 - k * 6); g.add(F); kyA(box(0.8, 0.06, 2.4), BNM.iron, 0, 0, 0, F); for (let i = 0; i < 9; i++) kyA(cyl(0.015, 0.015, 0.9, 4), BNM.iron, -s * 0.38, 0.45, -1.2 + i * 0.3, F); kyA(box(0.04, 0.04, 2.4), BNM.iron, -s * 0.38, 0.9, 0, F); } }
  const bin = (x, z, r) => { const B = new THREE.Group(); B.position.set(x, 0, z); B.rotation.y = r; g.add(B); kyA(rbox(1.4, 1.1, 0.9, 0.05), kyM('#2a5a3a', 0.5, 0.4), 0, 0.55, 0, B); kyA(rbox(1.45, 0.1, 0.95, 0.03), kyM('#1a3a2a', 0.5, 0.4), 0, 1.15, 0, B).rotation.z = 0.15; };
  bin(-1.6, -4, 0); bin(1.65, -12, 0.1); for (const [x, z] of [[1.7, -2], [-1.8, -9], [-1.7, -15]]) kyA(box(0.8, 0.7, 0.8), pbr('weathered_brown_planks', [1, 1]), x, 0.35, z, g);
  for (const [x, z, s] of [[0.4, -3, 1.2], [-0.6, -10, 1.6], [0.5, -16, 1.0], [-0.3, 3, 1.4]]) { const p = kyA(new THREE.CircleGeometry(s, 24), new THREE.MeshPhysicalMaterial({ color: '#202838', metalness: 0.6, roughness: 0.02, clearcoat: 1 }), x, 0.012, z, g, false); p.rotation.x = -Math.PI / 2; p.scale.y = 0.6; }
  // lamps
  for (const [x, z, I] of [[-2.0, -8, 8], [2.0, -17.5, 10], [0, 6, 8]]) { kyA(box(0.6, 0.06, 0.06), BNM.iron, x * 0.85, 4.2, z, g); kyA(new THREE.SphereGeometry(0.16, 12, 8), kyM('#fff0c8', 0.1, 0, { emissive: '#ffd890', emissiveIntensity: 3 }), x * 0.75, 4.05, z, g); cqLamp(x * 0.75, 3.8, z, '#ffc878', I, 14, Z, g); }
  // street at the alley mouth: facade opposite
  { const P = new THREE.Group(); P.position.set(0, 0, 37); P.rotation.y = Math.PI; g.add(P); let x = -20; for (const [w, f, i] of [[9, 4, 2], [10, 5, 0], [9, 4, 4], [10, 4, 1]]) { gfLux(P, x + w / 2, 0, w, f, i, 0); x += w + 0.3; } }
  for (const s of [-1, 1]) { const P = new THREE.Group(); P.position.set(s * 13, 0, 6); g.add(P); gfLux(P, 0, 0, 20, 4, s > 0 ? 3 : 5, 0); }
  // cell behind the steel door (z -20.85 .. -26)
  const con = kyT(512, 512, (c, W, H) => { c.fillStyle = '#7a7a80'; c.fillRect(0, 0, W, H); const r = kyR(8); for (let k = 0; k < 20000; k++) { c.fillStyle = `rgba(${r() < 0.5 ? '40,40,46' : '160,160,170'},${0.1 + r() * 0.15})`; c.fillRect(r() * W, r() * H, 3, 3); } c.strokeStyle = 'rgba(30,30,36,0.5)'; c.lineWidth = 3; for (let y = 0; y < H; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }, 2, 2);
  const cm = new THREE.MeshStandardMaterial({ map: con, roughness: 0.8 }); for (const s of [-1, 1]) kyA(box(0.3, 3.4, 5.4), cm, s * 2.0, 1.7, -23.6, g); kyA(box(4.3, 3.4, 0.3), cm, 0, 1.7, -26.3, g); kyA(box(4.3, 0.3, 5.4), cm, 0, 3.45, -23.6, g);
  const cf = kyA(new THREE.PlaneGeometry(4, 5.4), cm, 0, 0.005, -23.6, g, false); cf.rotation.x = -Math.PI / 2;
  kyA(box(1.8, 0.1, 0.6), BNM.woodD, 1.0, 0.5, -25.7, g); for (const x of [0.2, 1.8]) kyA(box(0.08, 0.5, 0.5), BNM.iron, x, 0.25, -25.7, g);
  kyA(box(0.5, 0.6, 0.2), cm, -1.6, 2.6, -26.1, g); for (let i = 0; i < 4; i++) kyA(cyl(0.015, 0.015, 0.6, 6), BNM.iron, -1.75 + i * 0.1, 2.6, -26.0, g);
  kyA(cyl(0.006, 0.006, 0.6, 4), BNM.black, 0, 3.0, -23.4, g); kyA(new THREE.SphereGeometry(0.08, 12, 8), kyM('#fff0c8', 0.1, 0, { emissive: '#ffe0a0', emissiveIntensity: 4 }), 0, 2.68, -23.4, g); KYS_.bulb = cqLamp(0, 2.5, -23.4, '#ffd8a0', 7, 9, Z, g);
  KYS_.strobe = [cqLamp(-1.2, 1.5, -14, '#ff2020', 0, 18, Z, g), cqLamp(1.2, 1.5, -14, '#2050ff', 0, 18, Z, g)];
}
// ---------- presets ----------
const KYE = { in: skyEnv('#2a2a3a', '#f4dcb0', '#1a1410'), cold: skyEnv('#8a90a0', '#e8ecf4', '#3a3c44'), day: skyEnv('#5a9ae0', '#fff0d8', '#8a7a60'), night: skyEnv('#0a1430', '#3a4a80', '#05060a') };
Object.assign(PRESET, {
  kyJ: wmP({ expo: 1.0, sat: 1.2, wink: 0.45, bloomK: 0.12, thr: 1.2, hemi: ['#fff0dc', '#3a2a30', 1.0], key: ['#fff4e0', 1.6], sun: [0.2, 0.85, 0.7], env: KYE.in, wmsky: 'day', zones: ['wm', 'wmJ', 'fx'] }),
  kyV: wmP({ expo: 1.0, sat: 1.15, wink: 0.45, bloomK: 0.12, thr: 1.2, hemi: ['#f4f4ff', '#3a3a40', 1.1], key: ['#ffffff', 1.8], sun: [0.3, 0.8, 0.8], env: KYE.cold, wmsky: 'day', zones: ['wm', 'wmV', 'fx'] }),
  kyF: wmP({ expo: 0.95, sat: 1.22, wink: 0.45, bloomK: 0.06, hemi: ['#d8ecff', '#7a7a80', 1.2], key: ['#fff0d8', 2.7], sun: [0.5, 0.8, 0.7], env: KYE.day, wmsky: 'day', zones: ['wm', 'wmF', 'fx'] }),
  kyN: wmP({ expo: 1.1, sat: 1.2, wink: 0.5, bloomK: 0.18, thr: 1.1, hemi: ['#aab4d8', '#2a2a34', 1.2], key: ['#e0e4ff', 1.2], sun: [-0.3, 0.8, 0.5], env: KYE.night, wmsky: 'night', zones: ['wm', 'wmN', 'fx'] }),
});
PRESET.kyM = { ...PRESET.mexo, bloomK: 0.1 };
// ---------- per-frame ----------
const _kq = new THREE.Vector3(), _kq2 = new THREE.Quaternion();
const kyPut = (G, o) => { G.visible = !!o; if (!o) return; G.position.set(o.x, o.y || 0, o.z); G.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); G.scale.setScalar(o.s || 1); };
const kyUpdate = (S, t) => { const O = S.ky || {};
  kySetSil(O.sil ?? 0);
  for (const k in KYDOORS) { const D = KYDOORS[k], o = O.door && O.door.kind === k ? O.door : null; kyPut(D, o); if (o) { D.userData.H.rotation.y = -(o.open || 0) * 1.5; D.userData.FP.visible = !!o.fp; if (o.fp) D.userData.FP.material.opacity = 0.6 + 0.4 * Math.sin(t * 6); } }
  // world key: free placement or inserted into the active door / vault lock
  let kp = O.key; KYKEY.visible = !!kp; KYSPK.position.y = -99;
  if (kp) { if (kp.in) { const host = kp.in === 'vault' ? KYS_.vLP : KYDOORS[O.door.kind].userData.KH; host.parent.updateMatrixWorld(true); host.updateMatrixWorld(true); host.getWorldPosition(_kq); host.getWorldQuaternion(_kq2); KYKEY.position.copy(_kq); KYKEY.quaternion.copy(_kq2);
      KYKEY.rotateX(-Math.PI / 2); KYKEY.rotateY(kp.turn || 0); KYKEY.translateY(0.17 - (kp.depth ?? 1) * 0.12); KYKEY.scale.setScalar(kp.s || 1.6); }
    else { KYKEY.position.set(kp.x, kp.y, kp.z); KYKEY.rotation.set(kp.rx || 0, kp.ry || 0, kp.rz || 0); KYKEY.scale.setScalar(kp.s || 1); }
    if (kp.spark) { KYKEY.updateMatrixWorld(true); _kq.set(0.0, 0.0, 0.02); KYKEY.localToWorld(_kq); KYSPK.position.copy(_kq); KYSPK.scale.setScalar(kp.spark * 0.14 * (0.8 + 0.3 * Math.sin(t * 9))); KYSPK.quaternion.copy(camera.quaternion); } }
  kyPut(KYCAR, O.car); kyPut(KYJET, O.jet);
  if (KYS_.vault) { KYS_.vault.rotation.y = (O.vault || 0) * 1.7; KYS_.wheel.rotation.z = (O.wheel || 0); KYS_.vFP.visible = !!O.vfp; }
  const st = O.strobe; KYS_.strobe.forEach((l, i) => { l.userData.I0 = st ? ((Math.floor(t * 6) + i) % 2 ? 60 : 0) : 0; });
  if (KYS_.bulb) KYS_.bulb.userData.I0 = 7 * (O.flick ? (Math.sin(t * 29) > 0.4 ? 0.2 : 1) : 1);
};
// bakery: sign overlay + bread on the grocery counter
{ const t = kyT(1024, 180, (c, W, H) => { c.fillStyle = '#1e4a34'; c.fillRect(0, 0, W, H); c.strokeStyle = '#f2c040'; c.lineWidth = 14; c.strokeRect(10, 10, W - 20, H - 20); c.fillStyle = '#f6d060'; c.font = '900 110px Georgia'; c.textAlign = 'center'; c.fillText('HOLLIS BAKERY', W / 2, 128); });
  bnA(new THREE.PlaneGeometry(9.6, 1.65), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.3, clearcoat: 1 }), 0, 4.95, 0.045, BNS.front, false);
  const C = BNS.counter; for (let k = 0; k < 7; k++) kyLoaf(C, -0.9 + k * 0.28, 1.13, -0.05 + (k % 2) * 0.25, 1.1, k * 0.4);
  for (const [x, z] of [[-3.0, -1.8], [-2.0, -1.4]]) { const B = new THREE.Group(); B.position.set(x, 0.17, z); BNS.inside.add(B); kyA(cyl(0.45, 0.35, 0.5, 18), BNM.woodL, 0, 0.25, 0, B); for (let k = 0; k < 6; k++) kyLoaf(B, Math.cos(k) * 0.2, 0.5, Math.sin(k) * 0.2, 1.0, k); }
  // shelves: bread rows in front of the canned goods (top 3 shelves of the back shelf)
  for (let r = 0; r < 3; r++) for (let k = 0; k < 14; k++) kyLoaf(BNS.inside, -4.5 + k * 0.5, 0.17 + 0.48 + r * 0.6 + 0.02, -7.45, 0.9, 0); }
