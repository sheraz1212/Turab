// ===== THE OCEAN PULLS BACK: cliff town, dry seabed, wrecks, coral, whale bones, pirate ship, giant wave, rooms =====
const OQX = 130000, OCH = 28, ORM = 133000; // town x, cliff height, interiors x
const ORN = (s) => NRN(s * 13 + 7);
const oHash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const oVn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = oHash(xi, yi), b = oHash(xi + 1, yi), c = oHash(xi, yi + 1), d = oHash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const oFbm = (x, y, o = 5) => { let s = 0, a = 0.5; for (let k = 0; k < o; k++) { s += a * oVn(x, y); x *= 2.03; y *= 2.03; a *= 0.5; } return s; };
const oTex = (c, rx = 1, ry = 1) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
const oData = (W, H, fn) => { const [c, g] = cv(W, H); const img = g.createImageData(W, H), d = img.data; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const [r, gg, b, a] = fn(x / W, y / H); const i = (y * W + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = a ?? 255; } g.putImageData(img, 0, 0); return c; };
const OSKIP = (m) => { m.userData.ndSkip = true; return m; };

// ---------- skies (dawn pink, bright day with cumulus, dusk) ----------
const ocSkyTex = (top, mid, hor, sunU, sunV, sunCol, cloudCol, cloudAmt, seed) => { const W = 1024, H = 512; const lerp = (a, b, k) => a + (b - a) * k;
  const c = oData(W, H, (u, v) => { let col; if (v < 0.25) { const k = v / 0.25; col = [0, 1, 2].map((i) => lerp(top[i], mid[i], k)); } else if (v < 0.5) { const k = (v - 0.25) / 0.25; col = [0, 1, 2].map((i) => lerp(mid[i], hor[i], Math.pow(k, 0.8))); } else col = hor.map((x) => x * 0.8);
    const du = Math.min(Math.abs(u - sunU), 1 - Math.abs(u - sunU)) * 2.2, dv = (v - sunV), sd = Math.sqrt(du * du + dv * dv * 4); const sg = Math.exp(-sd * sd * 60) + 0.35 * Math.exp(-sd * 5);
    col = col.map((x, i) => x + (sunCol[i] - x) * Math.min(1, sg));
    const band = v < 0.5 ? Math.exp(-Math.pow((v - 0.36) / 0.13, 2)) : 0; const n = oFbm(u * 14 + seed, v * 7); const cu = Math.max(0, Math.min(1, (n - (0.62 - cloudAmt * 0.18)) * 3.6)) * band; const sh = 0.72 + 0.28 * oFbm(u * 14 + seed + 2.1, v * 7 - 0.25);
    const ci = Math.max(0, oFbm(u * 5 + seed, v * 38) - 0.55) * 2 * Math.exp(-Math.pow((v - 0.2) / 0.1, 2)) * cloudAmt;
    const cw = Math.min(1, cu + ci * 0.5); col = col.map((x, i) => x + (cloudCol[i] * sh - x) * cw + sunCol[i] * 0.25 * cw * Math.exp(-sd * 3));
    return col.map((x) => Math.max(0, Math.min(255, x))); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t; };
const OSKY = {};
for (const [k, a] of Object.entries({
  dawn: [[60, 80, 160], [200, 130, 160], [255, 170, 120], 0.52, 0.47, [255, 236, 190], [255, 196, 178], 1.0, 3],
  day: [[22, 84, 200], [70, 140, 228], [165, 205, 240], 0.3, 0.12, [255, 252, 235], [252, 252, 255], 1.25, 7],
  dusk: [[22, 30, 80], [70, 70, 140], [190, 140, 170], 0.5, 0.5, [255, 200, 160], [150, 140, 190], 0.7, 11] })) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1300, 48, 24), new THREE.MeshBasicMaterial({ map: ocSkyTex(...a), side: THREE.BackSide, depthWrite: false, fog: false })); OSKIP(m); m.renderOrder = -2; m.visible = false; scene.add(m); OSKY[k] = m; }

ZONE = 'ocean';
// ---------- materials ----------
const ORIP = (() => { // wet sand with ripples: colour + bump
  const c = oData(512, 512, (u, v) => { const w = Math.sin((v * 34 + oFbm(u * 6, v * 3) * 5) * Math.PI * 2); const n = oFbm(u * 40, v * 40); const k = 0.5 + 0.5 * w; const wet = oFbm(u * 3 + 7, v * 3) > 0.55 ? 0.78 : 1; return [(130 + k * 50 + n * 30) * wet, (100 + k * 40 + n * 24) * wet, (66 + k * 28 + n * 14) * wet]; });
  const b = oData(512, 512, (u, v) => { const w = Math.sin((v * 34 + oFbm(u * 6, v * 3) * 5) * Math.PI * 2); const k = 128 + w * 100 + (oFbm(u * 60, v * 60) - 0.5) * 50; return [k, k, k]; });
  return { map: oTex(c, 90, 90), bump: oTex(b, 90, 90) }; })();
const OSAND = new THREE.MeshStandardMaterial({ map: ORIP.map, bumpMap: ORIP.bump, bumpScale: 2.2, roughness: 0.38, metalness: 0.0, envMapIntensity: 1.0, color: '#ffffff' });
const OPUD = new THREE.MeshPhysicalMaterial({ color: '#3a6a8e', roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.88, envMapIntensity: 1.6 });
const OSTRATA = oTex(oData(1024, 1024, (u, v) => { const n = oFbm(u * 4, v * 24); const band = Math.sin(v * 46 + n * 6); const pal = band > 0.5 ? [232, 196, 150] : band > -0.2 ? [214, 140, 82] : band > -0.6 ? [190, 110, 64] : [240, 214, 170]; const l2 = 0.9 + 0.1 * Math.sin(v * 260 + oFbm(u * 10, v * 12) * 10); const streak = 0.82 + 0.18 * oFbm(u * 90, v * 2.5); const gro = Math.pow(Math.abs(Math.sin(u * 160 + oFbm(u * 6, v * 3) * 8)), 0.35); const k = l2 * streak * (0.78 + 0.22 * gro); const wet = v > 0.86 ? Math.max(0.45, 1 - (v - 0.86) * 4) : 1; const moss = v > 0.9 ? [0.85, 0.95, 0.8] : [1, 1, 1]; return pal.map((c, i) => c * k * wet * moss[i]); }), 10, 1);
const OCLIFF = new THREE.MeshStandardMaterial({ map: OSTRATA, normalMap: TX.red_sandstone_wallnor ? (() => { const t = TX.red_sandstone_wallnor.clone(); t.repeat.set(160, 6); t.needsUpdate = true; return t; })() : null, normalScale: new THREE.Vector2(1.0, 1.0), roughness: 0.85 });
const OWOOD = pbr('weathered_brown_planks', [1, 4], { color: '#b08a60' }), ORUST = new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0.3, map: oTex(oData(512, 512, (u, v) => { const n = oFbm(u * 9, v * 9), m = oFbm(u * 40 + 3, v * 40); const st = Math.pow(oFbm(u * 70, v * 3), 2); return [70 + n * 60 - m * 24 + st * 40, 48 + n * 26 - m * 12 + st * 14, 38 + n * 12]; }), 3, 2) });
const OIRON = new THREE.MeshStandardMaterial({ color: '#2a2a2e', roughness: 0.5, metalness: 0.7 }), OWHITE = new THREE.MeshStandardMaterial({ color: '#f4f2ec', roughness: 0.45 });
const OSTONE = pbr('cobblestone_floor_04', [560, 4], { color: '#e6ddd0' }), OGRASS = pbr('leafy_grass', [500, 1.2], { color: '#b8d890' });
const OROOF = pbr('clay_roof_tiles', [3, 3], { color: '#ffb898' });

// ---------- cliff wall (face at z=0, top y=OCH), long along x ----------
const OCL = new THREE.Group(); scene.add(OCL);
{ const W = 1400, g = new THREE.PlaneGeometry(W, OCH + 4, 700, 40); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const n = oFbm(x * 0.05, y * 0.12) - 0.5, ledge = Math.sin(y * 1.7 + oFbm(x * 0.02, 0) * 4) * 0.18; const gro = (oFbm(x * 0.9, y * 0.05) - 0.5) * 1.3; p.setZ(i, n * 2.4 + ledge * 2 + gro + Math.sin(x * 0.013) * 2.2); }
  g.computeVertexNormals(); const m = add(g, OCLIFF, OQX, OCH / 2 - 2, 0, OCL, false); m.receiveShadow = true;
  // cliff top cap (grass lip + stone wall), seabed boulders at the base
  add(box(W, 1.2, 3), pbr('medieval_blocks_02', [300, 1], { color: '#e8d8bc' }), OQX, OCH - 0.1, -1.2, OCL);
  const rk = []; const r = ORN(4); for (let i = 0; i < 260; i++) { const gg = new THREE.DodecahedronGeometry(0.6 + r() * 1.6, 1); gg.scale(1.3, 0.7, 1); gg.translate(OQX - 690 + r() * 1380, 0.2, 1.8 + r() * 3.5 + Math.sin((i * 7) * 0.013) * 2); rk.push(gg); }
  const rm = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(rk), pbr('rock_wall_08', [2, 2], { color: '#8a7a62' })); rm.castShadow = rm.receiveShadow = true; OCL.add(rm); }
// promenade on top: stone paving, white balustrade, lamps, benches, bunting
const OBAL = (x0, x1, z, y, gap) => { const posts = [], rails = []; for (let x = x0; x <= x1; x += 0.42) { if (gap && gap(x)) continue; const gp = new THREE.CylinderGeometry(0.06, 0.08, 0.85, 8); gp.translate(x, y + 0.48, z); posts.push(gp); } for (let x = x0; x < x1; x += 4) { const gr = new THREE.BoxGeometry(4.02, 0.12, 0.22); gr.translate(x + 2, y + 0.96, z); rails.push(gr); const gb = new THREE.BoxGeometry(4.02, 0.1, 0.2); gb.translate(x + 2, y + 0.08, z); rails.push(gb); const pp = new THREE.BoxGeometry(0.3, 1.1, 0.3); pp.translate(x, y + 0.55, z); rails.push(pp); }
  const m1 = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(posts), OWHITE), m2 = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(rails), OWHITE); [m1, m2].forEach((m) => { m.castShadow = m.receiveShadow = true; OCL.add(m); }); };
const OLADZ = (x, y) => 4.2 + Math.sin(x * 0.013) * 2.2 - (y / (OCH + 1.4)) * (3.9 + Math.sin(x * 0.013) * 2.2); const OLAD = []; for (let k = -40; k <= 40; k++) OLAD.push(OQX + k * 9 + (k % 3) * 0.7);
{ add(box(1400, 0.3, 9), OSTONE, OQX, OCH, -4.6, OCL).receiveShadow = true;
  add(box(1400, 0.32, 3), OGRASS, OQX, OCH + 0.02, -10.4, OCL);
  OBAL(OQX - 360, OQX + 360, -0.35, OCH + 0.15, (x) => OLAD.some((l) => Math.abs(x - l) < 0.5));
  const r = ORN(9); const LMP = new THREE.MeshPhysicalMaterial({ color: '#1e2a2a', metalness: 0.6, roughness: 0.35, clearcoat: 0.6 });
  for (let x = OQX - 300; x <= OQX + 300; x += 12) { const G = new THREE.Group(); G.position.set(x + 4.5, OCH + 0.15, -1.2); OCL.add(G); add(cyl(0.07, 0.11, 3.6, 10), LMP, 0, 1.8, 0, G); add(cyl(0.05, 0.05, 1.0, 6), LMP, 0, 4.4, 0, G); add(cyl(0.16, 0.2, 0.3, 10), LMP, 0, 0.15, 0, G); add(box(0.34, 0.5, 0.34), new THREE.MeshStandardMaterial({ color: '#fff2c0', emissive: '#ffcc70', emissiveIntensity: 0.6, transparent: true, opacity: 0.9 }), 0, 3.75, 0, G); add(new THREE.ConeGeometry(0.32, 0.25, 4), LMP, 0, 4.12, 0, G).rotation.y = Math.PI / 4; }
  for (let x = OQX - 297; x <= OQX + 297; x += 24) { const B = put('painted_wooden_bench', x, OCH + 0.15, -3.2, Math.PI, 1, OCL); }
  // bunting lines between lamp posts
  const BC = ['#d8322f', '#f2c94a', '#2a6ad8', '#f4f4f4', '#2a9a6a', '#e86aa0']; const tri = [];
  for (let x = OQX + 34.5; x < OQX + 80; x += 12) for (let i = 0; i < 14; i++) { const u = i / 14, px = x + 4.5 + u * 12, py = OCH + 4.6 - Math.sin(u * Math.PI) * 0.6; const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute([px - 0.3, py, -1.2, px + 0.3, py, -1.2, px, py - 0.55, -1.2], 3)); gg.computeVertexNormals(); const col = new THREE.Color(BC[(i + Math.round(x)) % 6]); gg.setAttribute('color', new THREE.Float32BufferAttribute([col.r, col.g, col.b, col.r, col.g, col.b, col.r, col.g, col.b], 3)); tri.push(gg); }
  const bm = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(tri), new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 })); OCL.add(bm);
}
// sign: BACK ON SHORE BEFORE SUNSET
const OSIGN = new THREE.Group(); OCL.add(OSIGN); OSIGN.position.set(OQX + 60, OCH + 0.15, -2.2); OSIGN.rotation.y = Math.PI;
{ const tx = canvasTex(1024, 420, (g, W, H) => { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, W, H); g.strokeStyle = '#1a2a4a'; g.lineWidth = 26; g.strokeRect(13, 13, W - 26, H - 26); g.strokeStyle = '#c8322f'; g.lineWidth = 6; g.beginPath(); g.moveTo(160, H / 2); g.lineTo(W - 160, H / 2); g.stroke(); txt(g, 'BACK ON SHORE', W / 2, 130, 110, '#1a2a4a', 'Georgia'); txt(g, 'BEFORE SUNSET', W / 2, 300, 110, '#1a2a4a', 'Georgia'); });
  add(box(3.0, 1.3, 0.12), new THREE.MeshStandardMaterial({ color: '#1a2a4a' }), 0, 2.0, 0, OSIGN); add(new THREE.PlaneGeometry(2.86, 1.18), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 }), 0, 2.0, 0.07, OSIGN, false);
  for (const s of [-1, 1]) add(box(0.14, 2.7, 0.14), new THREE.MeshStandardMaterial({ color: '#1a2a4a' }), s * 1.5, 1.35, 0, OSIGN); add(box(3.3, 0.14, 0.3), new THREE.MeshStandardMaterial({ color: '#1a2a4a' }), 0, 2.72, 0, OSIGN);
  add(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshPhysicalMaterial({ color: '#d8a845', metalness: 1, roughness: 0.25 }), -1.5, 2.85, 0, OSIGN); add(new THREE.SphereGeometry(0.16, 12, 8), new THREE.MeshPhysicalMaterial({ color: '#d8a845', metalness: 1, roughness: 0.25 }), 1.5, 2.85, 0, OSIGN); }
// ladders down the cliff with hanging lanterns
{ const rails = [], rungs = [], lan = []; for (const lx of OLAD) { const zb = OLADZ(lx, 0), zt = OLADZ(lx, OCH + 1.4), Lh = Math.hypot(OCH + 1.4, zb - zt), ang = Math.atan2(zb - zt, OCH + 1.4); for (const s of [-1, 1]) { const g = new THREE.BoxGeometry(0.09, Lh, 0.09); g.rotateX(ang); g.translate(lx + s * 0.28, (OCH + 1.4) / 2, (zb + zt) / 2); rails.push(g); } for (let y = 0.3; y < OCH + 1.2; y += 0.34) { const g = new THREE.CylinderGeometry(0.025, 0.025, 0.56, 6); g.rotateZ(Math.PI / 2); g.translate(lx, y, OLADZ(lx, y)); rungs.push(g); } for (let y = 4; y < OCH; y += 7.5) { const g = new THREE.BoxGeometry(0.16, 0.24, 0.16); g.translate(lx + 0.42, y, OLADZ(lx, y)); lan.push(g); } }
  const L = new THREE.MeshStandardMaterial({ color: '#7a4a2a', roughness: 0.7 }); [[rails, L], [rungs, new THREE.MeshStandardMaterial({ color: '#8a5a34', roughness: 0.7 })], [lan, new THREE.MeshStandardMaterial({ color: '#fff0b0', emissive: '#ffb850', emissiveIntensity: 1.2 })]].forEach(([a, m]) => { const mm = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(a), m); mm.castShadow = true; mm.receiveShadow = true; OCL.add(mm); }); }

// ---------- town: colourful plastered houses with terracotta hip roofs, shutters, balconies, flowers ----------
const OFAC = ['#f2b8a8', '#f4dcb0', '#e8a088', '#f6f0e4', '#a8c8e0', '#f0c8d0', '#e8c070', '#c8e0c8', '#f4e8c8', '#d89890'].map((col, i) => { const sh = ['#2a6a5a', '#2a4a8a', '#7a3a2a', '#3a7a9a', '#5a3a6a'][i % 5];
  const tx = canvasTex(512, 512, (g, W, H) => { g.fillStyle = col; g.fillRect(0, 0, W, H); const r = ORN(40 + i); for (let k = 0; k < 1600; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '90,60,40'},${0.04 + r() * 0.05})`; g.fillRect(r() * W, r() * H, 3 + r() * 6, 3 + r() * 6); }
    for (const [x, y] of [[128, 150], [384, 150], [128, 380], [384, 380]]) { g.fillStyle = '#efe8da'; g.fillRect(x - 54, y - 80, 108, 160); g.fillStyle = '#26303a'; g.fillRect(x - 40, y - 66, 80, 132); g.fillStyle = '#8ab0c8'; g.fillRect(x - 36, y - 62, 34, 58); g.fillRect(x + 2, y - 62, 34, 58); g.fillRect(x - 36, y, 34, 58); g.fillRect(x + 2, y, 34, 58); g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x - 32, y - 58, 8, 40);
      g.fillStyle = sh; for (const s of [-1, 1]) { g.fillRect(x + s * 46 - (s < 0 ? 28 : 0), y - 68, 28, 136); g.fillStyle = 'rgba(0,0,0,.22)'; for (let yy = y - 60; yy < y + 64; yy += 10) g.fillRect(x + s * 46 - (s < 0 ? 26 : -2), yy, 24, 3); g.fillStyle = sh; }
      if (y > 300) { g.fillStyle = '#7a4a2a'; g.fillRect(x - 50, y + 64, 100, 16); for (let k = 0; k < 9; k++) { g.fillStyle = ['#e8322f', '#f2c94a', '#f06aa0', '#ffffff'][k % 4]; g.beginPath(); g.arc(x - 44 + k * 11, y + 62, 7, 0, 7); g.fill(); g.fillStyle = '#3a8a3a'; g.fillRect(x - 46 + k * 11, y + 64, 6, 6); } } }
    g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, 0, W, 14); });
  return new THREE.MeshStandardMaterial({ map: tx, roughness: 0.82 }); });
const OHOUSES = [];
const oHouse = (x, y, z, w, d, h, i, ry = 0, parent = OCL) => { const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; parent.add(G); const F = OFAC[i % OFAC.length]; const fx = F.clone(); fx.map = F.map.clone(); fx.map.repeat.set(Math.max(1, Math.round(w / 4.5)), Math.max(1, Math.round(h / 4.5))); fx.map.needsUpdate = true;
  const b = add(box(w, h, d), fx, 0, h / 2, 0, G); const rh = Math.min(w, d) * 0.32; const roof = add(new THREE.ConeGeometry(1, 1, 4, 1), OROOF, 0, h + rh / 2 + 0.05, 0, G); roof.rotation.y = Math.PI / 4; roof.scale.set(w * 0.78, rh, d * 0.78);
  add(box(w + 0.5, 0.25, d + 0.5), new THREE.MeshStandardMaterial({ color: '#f4ece0', roughness: 0.6 }), 0, h + 0.05, 0, G);
  add(box(0.7, 1.6, 0.7), new THREE.MeshStandardMaterial({ color: '#e8d8c4' }), w * 0.25, h + rh * 0.7, -d * 0.15, G); add(box(0.9, 0.18, 0.9), new THREE.MeshStandardMaterial({ color: '#b85a3a' }), w * 0.25, h + rh * 0.7 + 0.85, -d * 0.15, G);
  // front door + step
  add(box(1.2, 2.3, 0.12), new THREE.MeshPhysicalMaterial({ color: ['#2a5a8a', '#8a2a2a', '#2a6a4a', '#c8a040'][i % 4], roughness: 0.3, clearcoat: 0.8 }), w * -0.3, 1.15, d / 2 + 0.06, G);
  if (i % 3 === 0) { add(box(w * 0.6, 0.14, 1.0), OWHITE, 0, h * 0.55, d / 2 + 0.5, G); for (let k = -3; k <= 3; k++) add(cyl(0.03, 0.03, 0.8, 6), OIRON, k * w * 0.085, h * 0.55 + 0.45, d / 2 + 0.95, G); add(box(w * 0.6, 0.05, 0.05), OIRON, 0, h * 0.55 + 0.85, d / 2 + 0.95, G); }
  OHOUSES.push(G); return G; };
{ const r = ORN(21); for (let row = 0; row < 5; row++) { let x = OQX - 330 + r() * 4; const z = -15 - row * 13, y = OCH + 0.1 + row * 1.6; while (x < OQX + 330) { const w = 6 + r() * 4, d = 8 + r() * 2, h = 6 + r() * 5.5; oHouse(x + w / 2, y, z, w, d, h, (r() * 1000) | 0); x += w + 0.6 + (r() < 0.12 ? 4 : 0); } }
  add(box(1400, 0.3, 80), pbr('cobblestone_floor_04', [560, 32], { color: '#d8ccbc' }), OQX, OCH - 0.05, -48, OCL);
  for (let i = 0; i < 40; i++) { const x = OQX - 320 + i * 16.5 + r() * 4, z = -22 - (i % 4) * 13; const T = new THREE.Group(); T.position.set(x, OCH, z); OCL.add(T); add(cyl(0.25, 0.35, 5, 8), pbr('eucalyptus_bark', [1, 2]), 0, 2.5, 0, T); const cr = new THREE.SphereGeometry(3, 12, 8); cr.scale(1.4, 0.55, 1.4); add(cr, new THREE.MeshStandardMaterial({ color: '#3a6a2a', roughness: 0.8 }), 0, 5.6, 0, T); } }

// ---------- seabed ----------
const OSEA = new THREE.Group(); scene.add(OSEA);
{ const g = new THREE.PlaneGeometry(4000, 4000, 200, 200); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); if (z > -1998) p.setY(i, (oFbm(x * 0.01, z * 0.01) - 0.5) * 0.3 - 0.02); } g.computeVertexNormals();
  const m = add(g, OSAND, OQX, 0, 2000, OSEA, false); m.receiveShadow = true;
  const r = ORN(31); const pg = []; for (let i = 0; i < 260; i++) { const cx = OQX - 300 + r() * 600, cz = 8 + Math.pow(r(), 1.3) * 1200; const s = new THREE.CircleGeometry(1, 20); s.rotateX(-Math.PI / 2); s.scale(2 + r() * 9, 1, 0.8 + r() * 3); s.rotateY(r() * 0.6 - 0.3); s.translate(cx, 0.06, cz); pg.push(s); }
  add(BufferGeometryUtils.mergeGeometries(pg), OPUD, 0, 0, 0, OSEA, false); }
// scattered shells, pebbles, starfish, crabs (instanced, around hero zones)
const OSCAT = [];
{ const r = ORN(55); const zones = [[OQX, 30, 70, 40], [OQX + 20, 150, 90, 70], [OQX, 900, 70, 60], [OQX - 30, 230, 60, 50], [OQX + 60, 95, 40, 40]];
  const kinds = [{ g: (() => { const g = new THREE.ConeGeometry(0.09, 0.16, 9); g.rotateX(Math.PI / 2); return g; })(), cols: ['#fff6ea', '#f8d0c0', '#f4a890', '#e8e0d0'], n: 3200 },
    { g: (() => { const g = new THREE.SphereGeometry(0.1, 8, 6); g.scale(1, 0.35, 1.2); return g; })(), cols: ['#fffaf2', '#f0e4d4', '#f6c8b4'], n: 2600 },
    { g: new THREE.DodecahedronGeometry(0.12, 0), cols: ['#3a3634', '#5a544e', '#7a6e62', '#2a2826'], n: 2600 },
    { g: (() => { const s = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, rr = k % 2 ? 0.07 : 0.2; k ? s.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : s.moveTo(rr, 0); } const g = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }); g.rotateX(-Math.PI / 2); return g; })(), cols: ['#f06a3a', '#e8a030', '#d84a6a'], n: 260 } ];
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), Sc = new THREE.Vector3(), C = new THREE.Color();
  for (const K of kinds) { const im = new THREE.InstancedMesh(K.g, new THREE.MeshStandardMaterial({ roughness: 0.35, envMapIntensity: 1 }), K.n); for (let i = 0; i < K.n; i++) { const z = zones[i % zones.length]; V.set(z[0] + (r() - 0.5) * z[2], 0.12, z[1] + (r() - 0.5) * z[3]); E.set(r() * 0.4, r() * 6.3, r() * 0.4); Q.setFromEuler(E); const s = 0.7 + r() * 1.3; Sc.set(s, s, s); M.compose(V, Q, Sc); im.setMatrixAt(i, M); im.setColorAt(i, C.set(K.cols[(r() * K.cols.length) | 0])); } im.castShadow = true; im.receiveShadow = true; OSKIP(im); OSEA.add(im); OSCAT.push(im); } }
// seaweed rocks
{ const r = ORN(61); for (let i = 0; i < 70; i++) { const x = OQX - 200 + r() * 400, z = 20 + Math.pow(r(), 1.2) * 1000; const m = put(r() < 0.5 ? 'rock_07' : 'rock_09', x, 0.4, z, r() * 6, 1.2 + r() * 2.5, OSEA); if (m) m.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.set('#7a8a5a'); } }); } }

// ---------- coral towers (pink/purple/orange, glowing tips) ----------
const OCOR = new THREE.Group(); OSEA.add(OCOR); const OCGLOW = [];
{ const r = ORN(71); const cols = ['#f07aa8', '#b85ad8', '#f0a050', '#e8506a', '#f4d0e0', '#7ad0c8'];
  for (let t = 0; t < 9; t++) { const cx = OQX + 45 + (t % 3) * 11 + r() * 4, cz = 78 + ((t / 3) | 0) * 12 + r() * 4, H = 5 + r() * 6; const col = cols[t % cols.length];
    const M1 = new THREE.MeshStandardMaterial({ color: col, roughness: 0.55, bumpMap: ORIP.bump, bumpScale: 3 }); let y = 0.5, rr = 2.4 + r();
    while (y < H) { const g = new THREE.DodecahedronGeometry(rr, 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i)); const k = 1 + (oFbm(v.x * 1.3 + t, v.y * 1.3 + v.z) - 0.5) * 0.5; p.setXYZ(i, v.x * k, v.y * k * 0.7, v.z * k); } g.computeVertexNormals(); add(g, M1, cx + (r() - 0.5) * 0.8, y, cz + (r() - 0.5) * 0.8, OCOR); y += rr * 0.9; rr *= 0.82; }
    for (let b = 0; b < 26; b++) { const a = r() * 6.3, yy = 0.5 + r() * H, rad = (2.4 - yy / H * 1.6); const bc = cols[(t + b) % cols.length]; const br = new THREE.Group(); br.position.set(cx + Math.cos(a) * rad, yy, cz + Math.sin(a) * rad); br.rotation.set(Math.cos(a) * 0.6, 0, -Math.sin(a) * 0.6); OCOR.add(br);
      const glowOn = b % 3 === 0; const bm = new THREE.MeshStandardMaterial({ color: bc, roughness: 0.4, emissive: glowOn ? bc : '#000000', emissiveIntensity: glowOn ? 0.0 : 0 }); if (glowOn) OCGLOW.push(bm);
      for (let k = 0; k < 4; k++) { const c = add(cyl(0.05, 0.09, 0.8 + r() * 0.6, 6), bm, (k - 1.5) * 0.14, 0.4, 0, br); c.rotation.z = (k - 1.5) * 0.35; add(new THREE.SphereGeometry(0.09, 8, 6), bm, (k - 1.5) * 0.14 + (k - 1.5) * 0.2, 0.85, 0, br); }
      if (b % 5 === 0) { const fan = new THREE.CircleGeometry(0.7, 16, 0, Math.PI); add(fan, new THREE.MeshStandardMaterial({ color: bc, side: THREE.DoubleSide, transparent: true, opacity: 0.9, roughness: 0.6 }), 0, 0.3, 0, br); } } }
  // small coral heads along the walk
  for (let i = 0; i < 60; i++) { const x = OQX - 80 + r() * 200, z = 60 + r() * 240; const g = new THREE.DodecahedronGeometry(0.5 + r() * 0.8, 1); g.scale(1, 0.6, 1); add(g, new THREE.MeshStandardMaterial({ color: cols[i % 6], roughness: 0.6, bumpMap: ORIP.bump, bumpScale: 2 }), x, 0.1, z, OCOR); } }

// ---------- rusty steel wreck (bow up), whale bones, treasure chest ----------
const OWRK = new THREE.Group(); OSEA.add(OWRK); OWRK.position.set(OQX + 64, -1.5, 178); OWRK.rotation.set(0.0, -0.5, 0.3); OWRK.scale.setScalar(0.62);
{ const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(30, 0); s.quadraticCurveTo(40, 2, 44, 10); s.lineTo(44, 13); s.lineTo(0, 13); s.lineTo(0, 0); const hull = new THREE.ExtrudeGeometry(s, { depth: 9, bevelEnabled: true, bevelSize: 0.6, bevelThickness: 0.6, curveSegments: 12 }); hull.translate(-22, -2, -4.5); add(hull, ORUST, 0, 0, 0, OWRK);
  for (let k = 0; k < 6; k++) add(new THREE.CylinderGeometry(0.4, 0.4, 0.2, 14), new THREE.MeshStandardMaterial({ color: '#1a1410' }), -12 + k * 5, 6, 4.7, OWRK).rotation.x = Math.PI / 2;
  add(box(12, 5, 7), ORUST, -12, 12.5, 0, OWRK); add(cyl(1.1, 1.3, 6, 14), ORUST, -12, 18, 0, OWRK); for (let k = 0; k < 8; k++) add(box(0.1, 1.2, 0.1), OIRON, -20 + k * 5, 11.6, 4.6, OWRK); add(box(42, 0.1, 0.1), OIRON, 0, 12.2, 4.6, OWRK); }
const OWHALE = new THREE.Group(); OSEA.add(OWHALE); OWHALE.position.set(OQX - 30, 0.4, 230); OWHALE.rotation.y = 0.35;
{ const BN = new THREE.MeshStandardMaterial({ color: '#e8dcc4', roughness: 0.6, bumpMap: ORIP.bump, bumpScale: 1 }); for (let k = 0; k < 11; k++) { const z = k * 2.6 - 13, R0 = 6.5 * Math.sin(Math.PI * (k + 1) / 12) + 1.5; const rib = new THREE.TorusGeometry(R0, 0.32 - k * 0.012, 10, 30, Math.PI); add(rib, BN, 0, 0, z, OWHALE).rotation.z = 0; add(new THREE.SphereGeometry(0.55, 10, 8), BN, 0, R0, z, OWHALE); }
  const sp = new THREE.CylinderGeometry(0.45, 0.3, 30, 10); sp.rotateX(Math.PI / 2); add(sp, BN, 0, 7.2, 0, OWHALE);
  const sk = new THREE.SphereGeometry(4.2, 20, 14); sk.scale(1.3, 0.75, 2.2); add(sk, BN, 0, 1.6, 21, OWHALE); const jaw = new THREE.TorusGeometry(5, 0.4, 8, 20, Math.PI * 0.6); add(jaw, BN, 3, 0.5, 26, OWHALE).rotation.set(Math.PI / 2, 0, 0.8); add(jaw.clone(), BN, -3, 0.5, 26, OWHALE).rotation.set(Math.PI / 2, 0, 1.6); }
const OCHEST = new THREE.Group(); OSEA.add(OCHEST); OCHEST.position.set(OQX - 36, -0.05, 212); OCHEST.rotation.y = 0.1;
{ const WD = pbr('weathered_brown_planks', [1, 1], { color: '#8a5a34' }), GLD = new THREE.MeshPhysicalMaterial({ color: '#c8a040', metalness: 1, roughness: 0.3, clearcoat: 0.5 }); add(box(1.4, 0.7, 0.85), WD, 0, 0.35, 0, OCHEST); for (const x of [-0.5, 0, 0.5]) add(box(0.08, 0.74, 0.9), GLD, x, 0.35, 0, OCHEST);
  const LID = new THREE.Group(); LID.position.set(0, 0.7, -0.42); OCHEST.add(LID); const lg = new THREE.CylinderGeometry(0.43, 0.43, 1.4, 16, 1, false, 0, Math.PI); lg.rotateZ(Math.PI / 2); add(lg, WD, 0, 0, 0.42, LID); LID.rotation.x = -1.9; OCHEST.userData.lid = LID;
  const sm = new THREE.SphereGeometry(0.62, 16, 10, 0, 6.3, 0, 1.4); sm.scale(1.05, 0.4, 0.6); add(sm, new THREE.MeshStandardMaterial({ color: '#d8b888', roughness: 0.9, bumpMap: ORIP.bump, bumpScale: 2 }), 0, 0.62, 0, OCHEST); add(box(0.2, 0.25, 0.05), GLD, 0, 0.6, 0.44, OCHEST); }

// ---------- pirate ship lying on its side (far out, z~900) ----------
const OSHIP = new THREE.Group(); OSEA.add(OSHIP); OSHIP.position.set(OQX, 0, 900);
const OSHIPR = new THREE.Group(); OSHIP.add(OSHIPR); OSHIPR.rotation.z = 1.0; OSHIPR.position.set(0, 2.2, 0); // rolled ~57 deg toward +x so masts slant up-left
const OMAST = []; let ONEST = null;
{ const HW = pbr('weathered_brown_planks', [6, 2], { color: '#b08a60' }), DK = pbr('weathered_planks', [6, 2], { color: '#9a7a58' }); const DARK = new THREE.MeshStandardMaterial({ color: '#2a1e16', roughness: 0.8 });
  const pts = []; for (let i = 0; i <= 16; i++) { const v = i / 16; pts.push(new THREE.Vector2(0.4 + Math.sin(v * Math.PI * 0.5) * 4.6, v * 5 - 3)); } const lg = new THREE.LatheGeometry(pts, 32, Math.PI * 0.5, Math.PI); lg.scale(1, 1, 1);
  const hull = new THREE.Group(); OSHIPR.add(hull); for (let k = 0; k < 10; k++) { const seg = add(lg.clone(), HW, 0, 0, 0, hull); seg.scale.set(1 - Math.pow(Math.abs(k - 4.5) / 6, 2) * 0.7, 1, 1); seg.position.z = (k - 4.5) * 3; seg.rotation.y = 0; }
  const hs = new THREE.Shape(); hs.moveTo(-4.8, 0); hs.quadraticCurveTo(-4.6, -3.5, 0, -4); hs.quadraticCurveTo(4.6, -3.5, 4.8, 0); hs.lineTo(-4.8, 0); const hg = new THREE.ExtrudeGeometry(hs, { depth: 30, bevelEnabled: false, curveSegments: 16 }); hg.translate(0, 2, -15); hull.clear(); add(hg, HW, 0, 0, 0, hull);
  const bow = new THREE.ConeGeometry(4.8, 9, 3, 1); bow.rotateX(Math.PI / 2); bow.scale(1, 0.85, 1); add(bow, HW, 0, 0.6, 19.4, hull); add(box(9.4, 4, 3), HW, 0, 3.5, -14.8, hull); add(box(9.8, 0.4, 32), DK, 0, 2, 0, hull);
  for (let k = 0; k < 7; k++) for (const s of [-1, 1]) add(box(0.2, 0.7, 0.9), DARK, s * 4.82, 0.8, -12 + k * 4, hull);
  for (let k = 0; k < 18; k++) for (const s of [-1, 1]) add(box(0.25, 1.0, 0.25), OWOOD, s * 4.6, 2.6, -15 + k * 1.75, hull);
  const MW = new THREE.MeshStandardMaterial({ color: '#5a3e28', roughness: 0.7 }); const SAIL = new THREE.MeshStandardMaterial({ color: '#d8ccb0', side: THREE.DoubleSide, roughness: 0.9, transparent: true, opacity: 0.95, map: canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#d8ccb0'; g.fillRect(0, 0, W, H); const r = ORN(81); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(90,70,40,.18)'; g.fillRect(r() * W, r() * H, 20 + r() * 50, 10 + r() * 30); } g.fillStyle = 'rgba(0,0,0,1)'; g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(r() * W, r() * H, 8 + r() * 20, 0, 7); g.fill(); } g.beginPath(); g.moveTo(0, H); g.lineTo(60, H - 40); g.lineTo(120, H); g.lineTo(200, H - 30); g.lineTo(W, H); g.fill(); }) });
  for (const [mz, mh] of [[8, 24], [-1, 28], [-10, 21]]) { const M = new THREE.Group(); M.position.set(0, 2, mz); hull.add(M); add(cyl(0.32, 0.45, mh, 12), MW, 0, mh / 2, 0, M); OMAST.push(M);
    for (const [y, w] of (mz === -1 ? [[mh * 0.4, 12], [mh * 0.6, 9]] : [[mh * 0.45, 12], [mh * 0.72, 9], [mh * 0.92, 6]])) { const yd = add(cyl(0.16, 0.16, w, 8), MW, 0, y, 0, M); yd.rotation.z = Math.PI / 2; const sl = add(new THREE.PlaneGeometry(w * 0.92, mh * 0.2, 6, 3), SAIL, 0, y - mh * 0.11, 0.3, M, false); const p = sl.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.6 * Math.cos(p.getX(i) / w * 3)); sl.geometry.computeVertexNormals(); }
    // rope ladders (shrouds) as thin lines
    const ln = []; for (let k = -4; k <= 4; k++) ln.push(new THREE.Vector3(k * 0.6, 0, 0), new THREE.Vector3(k * 0.05, mh * 0.88, 0)); for (let y = 1; y < mh * 0.85; y += 0.9) { const f = 1 - y / (mh * 0.88); ln.push(new THREE.Vector3(-2.4 * f - 0.2, y, 0), new THREE.Vector3(2.4 * f + 0.2, y, 0)); }
    const L = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ln), new THREE.LineBasicMaterial({ color: '#2a1a10' })); L.position.z = 0.5; M.add(L); }
  // crow's nest on the main mast + skull flag on top
  const M = OMAST[1]; ONEST = new THREE.Group(); ONEST.position.set(0, 24, 0); M.add(ONEST); const ring = new THREE.CylinderGeometry(1.3, 1.1, 1.3, 20, 1, true); add(ring, OWOOD, 0, 0.6, 0, ONEST).material.side = THREE.DoubleSide; add(cyl(1.1, 1.1, 0.15, 20), OWOOD, 0, 0, 0, ONEST);
  for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; add(box(0.12, 1.5, 0.12), MW, Math.cos(a) * 1.3, 0.75, Math.sin(a) * 1.3, ONEST); } add(new THREE.TorusGeometry(1.32, 0.09, 6, 24), MW, 0, 1.45, 0, ONEST).rotation.x = Math.PI / 2;
  const FL = add(new THREE.PlaneGeometry(4.2, 2.8, 12, 4), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9, map: canvasTex(512, 340, (g, W, H) => { g.fillStyle = '#141416'; g.fillRect(0, 0, W, H); g.fillStyle = '#f4f2ea'; g.beginPath(); g.ellipse(256, 140, 70, 66, 0, 0, 7); g.fill(); g.fillRect(212, 180, 88, 40); g.fillStyle = '#141416'; g.beginPath(); g.ellipse(228, 140, 20, 24, 0, 0, 7); g.ellipse(284, 140, 20, 24, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(256, 160); g.lineTo(246, 182); g.lineTo(266, 182); g.fill(); g.fillStyle = '#f4f2ea'; g.save(); g.translate(256, 270); for (const a of [0.6, -0.6]) { g.save(); g.rotate(a); g.fillRect(-120, -12, 240, 24); g.beginPath(); g.arc(-122, -12, 16, 0, 7); g.arc(-122, 12, 16, 0, 7); g.arc(122, -12, 16, 0, 7); g.arc(122, 12, 16, 0, 7); g.fill(); g.restore(); } g.restore(); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(W, i * 40); g.lineTo(W - 30, i * 40 + 20); g.lineTo(W, i * 40 + 40); g.fill(); } }) }), 2.2, 28.6, 0, M, false); OSHIP.userData.flag = FL; }

// ---------- open sea (far line / full tide), the giant wave ----------
const OSEAW = new THREE.Group(); scene.add(OSEAW);
const OWATN = oTex(oData(512, 512, (u, v) => { const n = oFbm(u * 16, v * 16, 4); const k = 128 + (n - 0.5) * 120; return [k, k, k]; }), 60, 60);
const OWATM = new THREE.MeshPhysicalMaterial({ color: '#1e6a8a', roughness: 0.12, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.08, bumpMap: OWATN, bumpScale: 1.4, envMapIntensity: 1.2 });
const OWAT = add(new THREE.PlaneGeometry(6000, 6000), OWATM, OQX, 0, 0, OSEAW, false); OWAT.rotation.x = -Math.PI / 2;
const OWAV = new THREE.Group(); scene.add(OWAV); OWAV.visible = false;
const OWAVM = (() => { const NU = 160, NV = 40, W = 3200; const pos = [], col = [], uv = [], idx = []; const prof = (v) => { // v 0..1 along the face, returns [z, y] for unit height; face looks toward -z
    if (v < 0.82) { const k = v / 0.82; return [-0.18 * Math.pow(k, 2.4), k * 0.94]; } const k = (v - 0.82) / 0.18; const a = k * Math.PI * 1.05; return [-0.18 - Math.sin(a) * 0.16, 0.94 + Math.sin(a * 0.5 + 0.0) * 0.06 - (k > 0.6 ? (k - 0.6) * 0.25 : 0)]; };
  const cB = new THREE.Color('#06302e'), cM = new THREE.Color('#138a6e'), cT = new THREE.Color('#5ae0b8'), cF = new THREE.Color('#ffffff'), c = new THREE.Color();
  for (let j = 0; j <= NV; j++) { const v = j / NV; const [z, y] = prof(v); for (let i = 0; i <= NU; i++) { const u = i / NU, x = (u - 0.5) * W; const wob = Math.sin(x * 0.02) * 0.03 + Math.sin(x * 0.0071 + 1) * 0.04; pos.push(x, y * (1 + wob), z * (1 + wob)); if (v < 0.45) c.copy(cB).lerp(cM, v / 0.45); else if (v < 0.78) c.copy(cM).lerp(cT, (v - 0.45) / 0.33); else c.copy(cT).lerp(cF, Math.min(1, (v - 0.78) / 0.1)); col.push(c.r, c.g, c.b); uv.push(u * 40, v); } }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, d = a + NU + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const streak = oTex(oData(512, 256, (u, v) => { const n = oFbm(u * 60, v * 3, 4); const s = Math.pow(Math.max(0, Math.sin(u * 300 + n * 20)), 18) * (0.3 + v * 0.7); const k = 200 + s * 55 + (n - 0.5) * 40; return [k, k, k]; }), 1, 1);
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: streak, roughness: 0.18, metalness: 0, side: THREE.DoubleSide, emissive: '#0a5a48', emissiveIntensity: 0.35, envMapIntensity: 1.1 });
  const mesh = new THREE.Mesh(g, m); mesh.castShadow = false; mesh.receiveShadow = false; return mesh; })();
OWAV.add(OWAVM);
const OFOAMT = oTex(oData(512, 128, (u, v) => { const n = oFbm(u * 30, v * 8, 5); const a = Math.max(0, Math.min(1, (n - 0.35) * 3)) * (1 - Math.abs(v - 0.5) * 1.6); return [255, 255, 255, Math.max(0, a) * 255]; }), 30, 1);
const OFOAMTOP = new THREE.Mesh(new THREE.PlaneGeometry(3200, 0.16, 1, 1), new THREE.MeshStandardMaterial({ map: OFOAMT, transparent: true, depthWrite: false, roughness: 0.9, side: THREE.DoubleSide, emissive: '#ffffff', emissiveIntensity: 0.25 })); OSKIP(OFOAMTOP); OWAV.add(OFOAMTOP); OFOAMTOP.position.set(0, 0.985, -0.3);
const OFOAMB = new THREE.Mesh(new THREE.PlaneGeometry(3200, 0.5, 1, 1), new THREE.MeshStandardMaterial({ map: OFOAMT, transparent: true, depthWrite: false, roughness: 0.9, emissive: '#ffffff', emissiveIntensity: 0.3 })); OFOAMB.rotation.x = -Math.PI / 2; OSKIP(OFOAMB); OWAV.add(OFOAMB); OFOAMB.position.set(0, 0.02, -0.12);
const OBACK = new THREE.Mesh(new THREE.PlaneGeometry(3200, 3000), OWATM); OBACK.rotation.x = -Math.PI / 2; OWAV.add(OBACK);
// spray / dust / rain / rings / gulls particles
const OSPR = []; { const tx = glowTex('255,255,255'); for (let i = 0; i < 260; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: P.tex(P.radial('255,255,255', 1)), transparent: true, depthWrite: false, opacity: 0.9, fog: false })); OSKIP(m); m.visible = false; scene.add(m); OSPR.push(m); } }
const ORINGT = canvasTex(256, 256, (g, W) => { g.strokeStyle = 'rgba(255,214,110,1)'; g.lineWidth = 14; g.shadowColor = '#ffcc55'; g.shadowBlur = 24; g.beginPath(); g.arc(128, 128, 96, 0, 7); g.stroke(); g.lineWidth = 5; g.strokeStyle = 'rgba(255,250,220,1)'; g.beginPath(); g.arc(128, 128, 96, 0, 7); g.stroke(); });
const ORING = []; for (let i = 0; i < 36; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ORINGT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); OSKIP(m); m.visible = false; scene.add(m); ORING.push(m); }
const ORAIN = (() => { const n = 2600, g = new THREE.BufferGeometry(); const p = new Float32Array(n * 6); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#e8f0ff', transparent: true, opacity: 0.55 })); OSKIP(m); m.visible = false; m.frustumCulled = false; scene.add(m); return m; })();
const ORBOW = (() => { const tx = canvasTex(64, 512, (g, W, H) => { const gr = g.createLinearGradient(0, 0, W, 0); ['#ff3030', '#ff9a30', '#fff040', '#40e060', '#40a0ff', '#8050ff'].forEach((c, i) => gr.addColorStop(i / 5, c)); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
  const m = new THREE.Mesh(new THREE.RingGeometry(150, 175, 64, 1, 0, Math.PI), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { a: { value: 0.4 } }, vertexShader: 'varying vec3 vp; void main(){ vp = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: 'uniform float a; varying vec3 vp; vec3 hue(float h){ return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); } void main(){ float r = (length(vp.xy)-150.)/25.; gl_FragColor = vec4(hue(r*0.8), a*sin(r*3.1416)); }' })); OSKIP(m); m.visible = false; scene.add(m); return m; })();
const OGULL = []; { const BM = new THREE.MeshStandardMaterial({ color: '#f6f6f4', roughness: 0.6 }), WM = new THREE.MeshStandardMaterial({ color: '#e8eaec', side: THREE.DoubleSide, roughness: 0.6 }), TM = new THREE.MeshStandardMaterial({ color: '#3a3e44', side: THREE.DoubleSide });
  for (let i = 0; i < 46; i++) { const G = new THREE.Group(); const b = new THREE.SphereGeometry(0.16, 10, 8); b.scale(1, 0.9, 2.4); add(b, BM, 0, 0, 0, G); add(new THREE.ConeGeometry(0.04, 0.16, 6), new THREE.MeshStandardMaterial({ color: '#f0b030' }), 0, 0, 0.45, G).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) { const W = new THREE.Group(); W.position.set(s * 0.12, 0.04, 0); G.add(W); const sh = new THREE.Shape(); sh.moveTo(0, 0.12); sh.lineTo(s * 0.55, 0.02); sh.lineTo(s * 0.95, -0.15); sh.lineTo(s * 0.5, -0.18); sh.lineTo(0, -0.14); const wg = new THREE.ShapeGeometry(sh); wg.rotateX(-Math.PI / 2); add(wg, WM, 0, 0, 0, W); const tg = new THREE.ShapeGeometry((() => { const t = new THREE.Shape(); t.moveTo(s * 0.7, 0.02); t.lineTo(s * 0.95, -0.15); t.lineTo(s * 0.62, -0.17); return t; })()); tg.rotateX(-Math.PI / 2); add(tg, TM, 0, 0.002, 0, W); G.userData['w' + s] = W; }
    G.visible = false; scene.add(G); OGULL.push(G); } }

// ---------- interiors: Milo's shell room, town hall ----------
const OROOM = new THREE.Group(); scene.add(OROOM);
{ const X = ORM; const WL = new THREE.MeshStandardMaterial({ color: '#3a5a8a', roughness: 0.8 }), WN = pbr('fine_grained_wood', [2, 2], { color: '#e8c8a0' }), FL = pbr('wood_floor_worn', [3, 3], { color: '#e8c8a0' });
  add(box(8, 0.2, 8), FL, X, -0.1, 0, OROOM); add(box(8, 5, 0.2), WL, X, 2.5, -4, OROOM); add(box(0.2, 5, 8), WL, X - 4, 2.5, 0, OROOM); add(box(0.2, 5, 8), WL, X + 4, 2.5, 0, OROOM); add(box(8, 0.2, 8), new THREE.MeshStandardMaterial({ color: '#f4f0e8' }), X, 5, 0, OROOM);
  add(box(8, 1.2, 0.24), pbr('weathered_plank_siding', [4, 1], { color: '#f4ead8' }), X, 0.6, -3.9, OROOM); add(box(0.24, 1.2, 8), pbr('weathered_plank_siding', [4, 1], { color: '#f4ead8' }), X - 3.9, 0.6, 0, OROOM);
  for (let k = 0; k < 6; k++) add(box(0.14, 0.2, 8), new THREE.MeshStandardMaterial({ color: '#f4f0e8' }), X - 2.5 + k, 4.85, 0, OROOM);
  // shelves stuffed with shells (back wall + left wall)
  const SH = new THREE.MeshStandardMaterial({ color: '#f4ece0', roughness: 0.5 }); const shells = []; const r = ORN(91);
  for (const [sx, sz, ry, w] of [[X - 1.2, -3.75, 0, 3.4], [X + 2.2, -3.75, 0, 2.6], [X - 3.75, -1, Math.PI / 2, 4.2]]) { const G = new THREE.Group(); G.position.set(sx, 0, sz); G.rotation.y = ry; OROOM.add(G); add(box(w, 4.2, 0.08), SH, 0, 2.1, -0.2, G); for (const s of [-1, 1]) add(box(0.1, 4.2, 0.45), SH, s * w / 2, 2.1, 0, G);
    for (let y = 0.3; y < 4.2; y += 0.55) { add(box(w, 0.05, 0.45), SH, 0, y, 0, G); add(box(w - 0.1, 0.03, 0.02), new THREE.MeshStandardMaterial({ color: '#fff0c8', emissive: '#ffe0a0', emissiveIntensity: 0.8 }), 0, y + 0.5, 0.2, G);
      for (let x = -w / 2 + 0.12; x < w / 2 - 0.1; x += 0.11 + r() * 0.05) { const kind = r(); const g = kind < 0.5 ? new THREE.ConeGeometry(0.05 + r() * 0.03, 0.1 + r() * 0.08, 9) : new THREE.SphereGeometry(0.05 + r() * 0.03, 9, 6); if (kind >= 0.5) g.scale(1, 0.6, 1.3); g.rotateZ((r() - 0.5) * 1.2); g.translate(x, y + 0.08, (r() - 0.5) * 0.25); g.applyMatrix4(G.matrixWorld.clone().compose(G.position, G.quaternion, new THREE.Vector3(1, 1, 1))); const c = new THREE.Color(['#fff6ea', '#f8d0c0', '#f4b0a0', '#e8dcc8', '#f0c8a0', '#ffffff'][(r() * 6) | 0]); const n = g.attributes.position.count, ca = new Float32Array(n * 3); for (let i = 0; i < n; i++) { ca[i * 3] = c.r; ca[i * 3 + 1] = c.g; ca[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(ca, 3)); shells.push(g.index ? g.toNonIndexed() : g); } } }
  const sm = new THREE.Mesh(BufferGeometryUtils.mergeGeometries(shells.map((g) => { if (g.attributes.uv) g.deleteAttribute('uv'); return g; })), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35 })); sm.castShadow = sm.receiveShadow = true; OSKIP(sm); OROOM.add(sm);
  // window with sea view, desk with shell tray, round rug, framed 'Last Low Tide' picture
  add(box(2.2, 2.0, 0.1), new THREE.MeshBasicMaterial({ color: '#a8d8f8' }), X + 3.88, 2.6, 0.8, OROOM).rotation.y = Math.PI / 2; add(box(0.25, 2.3, 2.5), OWHITE, X + 3.95, 2.6, 0.8, OROOM); add(box(0.3, 0.08, 2.2), OWHITE, X + 3.85, 2.6, 0.8, OROOM); add(box(0.3, 2.0, 0.08), OWHITE, X + 3.85, 2.6, 0.8, OROOM);
  const DK = pbr('fine_grained_wood', [1, 1], { color: '#c8945a' }); add(box(1.8, 0.08, 0.9), DK, X + 2.6, 1.0, 0.8, OROOM); for (const [dx, dz] of [[-0.8, -0.38], [0.8, -0.38], [-0.8, 0.38], [0.8, 0.38]]) add(box(0.07, 1.0, 0.07), DK, X + 2.6 + dx, 0.5, 0.8 + dz, OROOM);
  add(box(0.8, 0.06, 0.6), new THREE.MeshStandardMaterial({ color: '#f0e4d0' }), X + 2.5, 1.07, 0.7, OROOM);
  const rug = canvasTex(512, 512, (g, W) => { for (let k = 12; k > 0; k--) { g.fillStyle = ['#e85a4a', '#f4ead8', '#3a6aa8', '#f4ead8'][k % 4]; g.beginPath(); g.arc(256, 256, k * 21, 0, 7); g.fill(); } }); add(new THREE.CircleGeometry(1.8, 40), new THREE.MeshStandardMaterial({ map: rug, roughness: 0.95 }), X + 0.5, 0.01, 1.2, OROOM, false).rotation.x = -Math.PI / 2;
  const pic = canvasTex(512, 380, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#e8dcc0'); gr.addColorStop(1, '#c8a878'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#b08858'; g.fillRect(0, 250, W, 130); for (let k = 0; k < 9; k++) { const x = 50 + k * 50, y = 270 - (k % 3) * 6; g.fillStyle = '#4a3a2a'; g.fillRect(x - 12, y - 50, 24, 50); g.fillStyle = '#e8d0b0'; g.beginPath(); g.arc(x, y - 62, 14, 0, 7); g.fill(); } g.fillStyle = '#3a2a1a'; g.font = 'italic 34px Georgia'; g.textAlign = 'center'; g.fillText('Low Tide, 1925', W / 2, 52); });
  add(new THREE.PlaneGeometry(1.5, 1.1), new THREE.MeshStandardMaterial({ map: pic, roughness: 0.6 }), X + 3.86, 2.7, -2.4, OROOM, false).rotation.y = -Math.PI / 2; add(box(0.04, 1.3, 1.7), new THREE.MeshPhysicalMaterial({ color: '#8a5a2a', roughness: 0.4, clearcoat: 0.6 }), X + 3.92, 2.7, -2.4, OROOM);
  add(box(0.06, 0.08, 1.2), new THREE.MeshPhysicalMaterial({ color: '#c8a040', metalness: 1, roughness: 0.3 }), X + 3.85, 3.42, -2.4, OROOM);
  ZONE = 'oroom'; lamp(X - 1, 4.4, 0.5, '#ffe0b0', 8, 12, 0.8); lamp(X + 2.5, 4.4, -1.5, '#ffe0b0', 6, 10, 0.8); ZONE = 'ocean'; }
const OHALL = new THREE.Group(); scene.add(OHALL);
{ const X = ORM + 100; const WD = pbr('weathered_plank_siding', [6, 3], { color: '#f0d8b8' }), FL = pbr('wood_floor_worn', [5, 5], { color: '#c89a68' });
  add(box(16, 0.2, 16), FL, X, -0.1, 0, OHALL); add(box(16, 8, 0.3), WD, X, 4, -8, OHALL); add(box(0.3, 8, 16), WD, X - 8, 4, 0, OHALL); add(box(0.3, 8, 16), WD, X + 8, 4, 0, OHALL);
  for (let k = 0; k < 7; k++) { const b = add(box(0.35, 0.5, 16), new THREE.MeshStandardMaterial({ color: '#5a3a24' }), X - 6 + k * 2, 7.6, 0, OHALL); }
  for (const wx of [-4.5, 4.5]) { add(box(2.6, 4, 0.1), new THREE.MeshBasicMaterial({ color: '#cfe8f8' }), X + wx, 4.2, -7.8, OHALL); add(box(2.9, 0.15, 0.3), OWHITE, X + wx, 2.15, -7.75, OHALL); for (const dx of [-1.35, 0, 1.35]) add(box(0.12, 4.1, 0.2), OWHITE, X + wx + dx, 4.2, -7.75, OHALL); add(box(2.8, 0.12, 0.2), OWHITE, X + wx, 4.2, -7.75, OHALL); }
  // plaque: NEXT LOW TIDE / BLOW AT NOON + conch on a shelf
  const tx = canvasTex(1024, 300, (g, W, H) => { g.fillStyle = '#1e2436'; g.fillRect(0, 0, W, H); g.strokeStyle = '#c8a040'; g.lineWidth = 14; g.strokeRect(14, 14, W - 28, H - 28); txt(g, 'NEXT LOW TIDE', W / 2, 105, 96, '#f4ead0', 'Georgia'); txt(g, 'BLOW AT NOON', W / 2, 215, 96, '#f4ead0', 'Georgia'); });
  add(new THREE.PlaneGeometry(3.4, 1.0), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.45 }), X, 4.6, -7.79, OHALL, false); add(box(3.6, 1.2, 0.08), new THREE.MeshPhysicalMaterial({ color: '#5a3a1a', clearcoat: 0.7, roughness: 0.3 }), X, 4.6, -7.86, OHALL);
  add(box(1.2, 0.1, 0.4), new THREE.MeshPhysicalMaterial({ color: '#5a3a1a', clearcoat: 0.7 }), X, 3.3, -7.7, OHALL); add(new THREE.PlaneGeometry(0.5, 0.22), new THREE.MeshStandardMaterial({ color: '#c8a040', metalness: 1, roughness: 0.3 }), X, 3.05, -7.84, OHALL, false);
  const ck = canvasTex(256, 256, (g) => { g.fillStyle = '#f8f4e8'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 10; g.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.fillStyle = '#1a1a1a'; g.fillRect(128 + Math.cos(a) * 100 - 4, 128 + Math.sin(a) * 100 - 4, 8, 8); } g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 50); g.moveTo(128, 128); g.lineTo(180, 128); g.stroke(); });
  add(new THREE.CircleGeometry(0.6, 30), new THREE.MeshStandardMaterial({ map: ck }), X - 4.5, 6.8, -7.82, OHALL, false); add(new THREE.TorusGeometry(0.62, 0.06, 8, 30), new THREE.MeshPhysicalMaterial({ color: '#5a3a1a', clearcoat: 0.7 }), X - 4.5, 6.8, -7.8, OHALL);
  for (let row = 0; row < 4; row++) for (const s of [-1, 1]) { const z = -3 + row * 2.4; add(box(5, 0.12, 0.7), new THREE.MeshPhysicalMaterial({ color: '#7a2a2a', roughness: 0.4, clearcoat: 0.5 }), X + s * 3.4, 0.55, z, OHALL); add(box(5, 0.9, 0.1), new THREE.MeshPhysicalMaterial({ color: '#2a6a5a', roughness: 0.4, clearcoat: 0.5 }), X + s * 3.4, 1.0, z + 0.35, OHALL); }
  ZONE = 'ohall'; lamp(X, 6.5, -2, '#ffe0b0', 10, 18, 0.8); lamp(X, 6.5, 4, '#ffe0b0', 8, 16, 0.8); ZONE = 'ocean'; }
// 3D conch (hand-sized; shown on the hall shelf and as a hero macro prop)
const OCONCH = new THREE.Group(); scene.add(OCONCH); OCONCH.visible = false;
{ const M = new THREE.MeshPhysicalMaterial({ color: '#f6d6c2', roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.15, bumpMap: ORIP.bump, bumpScale: 0.3 }), IN = new THREE.MeshPhysicalMaterial({ color: '#ff8fa0', roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide, emissive: '#5a1a20', emissiveIntensity: 0.2 });
  const pr = []; for (let i = 0; i <= 40; i++) { const v = i / 40; const r = 0.15 * Math.sin(Math.min(1, v * 1.6) * Math.PI * 0.5) * (1 - Math.pow(v, 1.4) * 0.92) + 0.002; pr.push(new THREE.Vector2(r * (1 + 0.12 * Math.max(0, Math.sin(v * 70))), v * 0.42 - 0.12)); }
  const body = new THREE.LatheGeometry(pr, 40); body.rotateZ(Math.PI / 2 + 0.2); add(body, M, 0, 0, 0, OCONCH);
  for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; const sp = add(new THREE.ConeGeometry(0.018, 0.07, 6), M, -0.06, Math.cos(a) * 0.13, Math.sin(a) * 0.13, OCONCH); sp.rotation.x = a; }
  const lip = new THREE.SphereGeometry(0.17, 24, 16, 0, Math.PI * 1.2, 0, Math.PI * 0.75); lip.scale(0.5, 1.1, 1.0); add(lip, IN, 0.08, -0.03, 0, OCONCH).rotation.set(0, -Math.PI / 2 - 0.3, 0.2); }
const PRESET_OC = {
  ocDawn: { sky: false, ocsky: 'dawn', cardTint: '#fff2ec', vig: 0.16, hemi: ['#ffd8c8', '#c8906a', 1.1], key: ['#ffd0a0', 2.4], fog: ['#000', 0], sun: [0.1, 0.32, 1.0], expo: 1.0, sat: 1.15, env: skyEnv('#5a6aa8', '#ffc8a0', '#a87a5a'), bloomK: 0.45, thr: 1.0, zones: ['ocean', 'fx'] },
  ocDay: { sky: false, ocsky: 'day', cardTint: '#fffaf2', vig: 0.12, hemi: ['#c8e4ff', '#d8b888', 1.25], key: ['#fff6e0', 2.9], fog: ['#000', 0], sun: [-0.45, 0.8, 0.55], expo: 1.0, sat: 1.18, env: skyEnv('#4a8ad8', '#f0f4ff', '#c8a878'), bloomK: 0.3, thr: 1.12, zones: ['ocean', 'fx'] },
  ocNight: { sky: false, ocsky: 'dusk', cardTint: '#e8e8ff', vig: 0.2, hemi: ['#7a8ad8', '#3a3050', 1.1], key: ['#b8c0ff', 1.4], fog: ['#000', 0], sun: [0.3, 0.6, 0.8], expo: 1.05, sat: 1.12, env: skyEnv('#1a2050', '#6a6aa8', '#2a2030'), bloomK: 0.55, thr: 0.95, zones: ['ocean', 'fx'] },
  ocRoom: { sky: false, ocsky: 'day', cardTint: '#fff8f0', vig: 0.16, hemi: ['#fff0e0', '#a88a6a', 1.2], key: ['#fff0d8', 1.8], fog: ['#000', 0], sun: [0.8, 0.7, 0.3], expo: 1.02, sat: 1.12, env: MENV.lobby, bloomK: 0.3, thr: 1.1, zones: ['oroom', 'fx'] },
  ocHall: { sky: false, ocsky: 'day', cardTint: '#fff8f0', vig: 0.16, hemi: ['#fff0e0', '#a88a6a', 1.2], key: ['#fff0d8', 2.0], fog: ['#000', 0], sun: [0.3, 0.8, 0.6], expo: 1.02, sat: 1.12, env: MENV.lobby, bloomK: 0.3, thr: 1.1, zones: ['ohall', 'fx'] } };
Object.assign(PRESET, PRESET_OC);

const ocUpdate = (S, t) => { const L = PRESET[S.preset || 'snow']; const on = !!L.ocsky; const O = S.oc || {};
  OCL.visible = OSEA.visible = OSEAW.visible = on && !['ocRoom', 'ocHall'].includes(S.preset); OROOM.visible = S.preset === 'ocRoom'; OHALL.visible = S.preset === 'ocHall';
  // sea level: full tide (O.sea ~ 20) or the far water line (O.edge = z of the water's edge)
  const sea = O.sea ?? 0.15, edge = O.edge ?? 1900; OWAT.position.set(OQX, sea, edge + 3000);
  if (O.sea !== undefined && O.sea > 1) OWAT.position.z = 0;
  OWATN.offset.set(t * 0.004, t * 0.006);
  // the wave
  OWAV.visible = !!O.wave && OSEAW.visible; if (OWAV.visible) { const w = O.wave; OWAV.position.set(OQX + (w.x || 0), 0, w.z); OWAV.scale.set(1, w.h, w.h * (w.lean ?? 1)); OBACK.position.set(0, 0.95, 1500 / Math.max(1, w.h * (w.lean ?? 1)) + 0.0); OBACK.scale.set(1, 1 / Math.max(1, w.h * (w.lean ?? 1)), 1); OFOAMT.offset.x = t * 0.08; OWAVM.material.map.offset.y = -t * 0.15; }
  // coral glow + chest lid + flag flutter + ship
  OCGLOW.forEach((m) => { m.emissiveIntensity = (O.glow ?? 0) * (0.7 + 0.3 * Math.sin(t * 3 + m.id)); });
  OCHEST.userData.lid.rotation.x = -(O.lid ?? 1.9);
  { const F = OSHIP.userData.flag, p = F.geometry.attributes.position; if (!F.userData.b) F.userData.b = p.array.slice(); const b = F.userData.b; for (let i = 0; i < p.count; i++) { const x = b[i * 3]; p.setZ(i, Math.sin(x * 2 - t * 8) * 0.25 * (x + 2.1) / 4.2); } p.needsUpdate = true; }
  // gulls: flock along O.gulls = {x,y,z,dx,dy,dz,n,spread}
  OGULL.forEach((G, i) => { const g = O.gulls; G.visible = !!g && i < (g.n || 30); if (!G.visible) return; const r1 = oHash(i, 1), r2 = oHash(i, 2), r3 = oHash(i, 3); const sp = g.spread || 12, k = t - (g.t0 || 0) + r1 * 3;
    G.position.set(g.x + (r1 - 0.5) * sp + g.dx * k, g.y + (r2 - 0.5) * sp * 0.4 + g.dy * k + Math.sin(t * 2 + i) * 0.3, g.z + (r3 - 0.5) * sp + g.dz * k); G.rotation.set(0, Math.atan2(g.dx, g.dz), Math.sin(t * 3 + i) * 0.15); G.scale.setScalar(g.s || 2.2); const fl = Math.sin(t * 14 + i * 1.7) * 0.7; G.userData['w-1'].rotation.z = -fl; G.userData['w1'].rotation.z = fl; });
  OCONCH.visible = !!O.conch; if (O.conch) { const c = O.conch; OCONCH.position.set(c.x, c.y, c.z); OCONCH.rotation.set(c.rx || 0, c.ry || 0, c.rz || 0); OCONCH.scale.setScalar(c.s || 1); }
};
const ocPost = (S, t) => { const L = PRESET[S.preset || 'snow']; for (const k in OSKY) OSKY[k].visible = false; if (L.ocsky && !['ocRoom', 'ocHall'].includes(S.preset)) { const sk = OSKY[(S.oc && S.oc.sky) || L.ocsky]; sk.visible = true; sk.position.copy(camera.position); }
  const O = S.oc || {}; const cp = camera.position;
  // particles: spray burst (O.spray = seconds since impact), thunder dust ring (O.boom = {x,z,r}), surf dust at wave base
  OSPR.forEach((m, i) => { m.visible = false; });
  let used = 0; const sprite = (x, y, z, s, a, col) => { if (used >= OSPR.length) return; const m = OSPR[used++]; m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.quaternion.copy(camera.quaternion); m.material.opacity = a; m.material.color.set(col || '#ffffff'); };
  if (O.spray !== undefined) { const k = O.spray; for (let i = 0; i < 170; i++) { const r1 = oHash(i, 5), r2 = oHash(i, 6), r3 = oHash(i, 7); const x = OQX + (r1 - 0.5) * (O.sprayW || 120) + (O.sprayX || 0), v = 22 + r2 * 22; const tt = Math.max(0, k - r3 * 0.25); const y = 2 + v * tt - 9.8 * tt * tt * 0.5; const z = 2 - tt * (4 + r3 * 18); if (tt <= 0) continue; sprite(x, Math.max(0, y), z, 6 + tt * 14 * r2, Math.max(0, 0.95 - tt * 0.18), '#ffffff'); } }
  if (O.boom) { const b = O.boom; for (let i = 0; i < 80; i++) { const a = i / 80 * Math.PI * 2 + oHash(i, 8) * 0.05; sprite(b.x + Math.cos(a) * b.r, 0.9 + oHash(i, 9) * 1.4, b.z + Math.sin(a) * b.r, 2.5 + oHash(i, 10) * 2.5 + b.r * 0.01, 0.8, '#f8f0e0'); } }
  if (O.wave && O.surf !== false) { const w = O.wave; for (let i = 0; i < 70; i++) { const x = OQX + (w.x || 0) + (oHash(i, 11) - 0.5) * 260 + (cp.x - OQX) * 0.9; sprite(x, 0.6 + oHash(i, 12) * w.h * 0.12, w.z - 1 - oHash(i, 13) * 4, 3 + oHash(i, 14) * w.h * 0.1, 0.85, '#ffffff'); } }
  // singing rings: O.rings = [[x,y,z], ...]
  ORING.forEach((m) => (m.visible = false)); if (O.rings) { let n = 0; O.rings.forEach((p, j) => { for (let k = 0; k < 3 && n < ORING.length; k++) { const ph = (t * 0.9 + k / 3 + j * 0.37) % 1; const m = ORING[n++]; m.visible = true; m.position.set(p[0], p[1], p[2]); m.scale.setScalar((p[3] || 0.4) + ph * (p[4] || 1.6)); m.quaternion.copy(camera.quaternion); m.material.opacity = (1 - ph) * 0.95; } }); }
  // rain around the camera
  ORAIN.visible = !!O.rain; if (O.rain) { const p = ORAIN.geometry.attributes.position.array; for (let i = 0; i < p.length / 6; i++) { const x = cp.x + (oHash(i, 21) - 0.5) * 40, z = cp.z + (oHash(i, 22) - 0.5) * 40; const y = cp.y + 15 - ((t * 18 + oHash(i, 23) * 30) % 30); p[i * 6] = x; p[i * 6 + 1] = y; p[i * 6 + 2] = z; p[i * 6 + 3] = x + 0.05; p[i * 6 + 4] = y - 0.7; p[i * 6 + 5] = z; } ORAIN.geometry.attributes.position.needsUpdate = true; ORAIN.material.opacity = 0.5 * O.rain; }
  ORBOW.visible = !!O.rainbow; if (O.rainbow) { ORBOW.position.set(OQX + (O.rbx || 0), OCH - 60, -420); ORBOW.material.uniforms.a.value = 0.45 * O.rainbow; }
};
