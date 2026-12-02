
// ======================================================================================
// SHARED SPACE WORLD: modern London-style junction (LCX), which morphs into one open paved square;
// London terraces + glass towers, UK traffic lights, zebra crossings with beacons, guard rails, signs,
// modern cars / black cab / double-decker bus / van, supermarket parking lot (PLX), engineer's office (OFX)
// ======================================================================================
const LCX = 40000, PLX = LCX + 400, OFX = LCX + 700; ZONE = 'city';
const LCITY = new THREE.Group(); scene.add(LCITY);
const ctx_ = (g, s, x, y, size, col, font = 'Arial Black', align = 'center', w = 2000) => { g.font = `${/^(italic|bold|\d)/.test(font) ? '' : '900 '}${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y, w); };
const SM = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, ...o });
const GL_ = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.45, ...o });
const MT = (tex, o = {}) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65, ...o });
const PL = (w, h, mat, x, y, z, ry = 0, rx_ = 0, parent = LCITY, cast = false) => { const m = add(new THREE.PlaneGeometry(w, h), mat, x, y, z, parent, cast); m.rotation.set(rx_, ry, 0); return m; };
const MG = (geos, mat, parent = LCITY, cast = true) => { if (!geos.length) return null; const g = BufferGeometryUtils.mergeGeometries(geos.map((x) => (x.index ? x.toNonIndexed() : x))); const m = new THREE.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
const XG = (geo, x, y, z, rx_ = 0, ry_ = 0, rz_ = 0) => { const g = geo.clone(); if (rx_ || ry_ || rz_) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx_, ry_, rz_))); g.translate(x, y, z); return g; };

// ---------------- textures ----------------
const stockBrick = (seed, base) => canvasTex(512, 512, (g) => { const r = R(seed); g.fillStyle = '#b8a890'; g.fillRect(0, 0, 512, 512);
  for (let y = 0, row = 0; y < 512; y += 16, row++) for (let x = -(row % 2) * 24; x < 512; x += 48) { const h = base[0] + (r() - 0.5) * 10, s = base[1] + (r() - 0.5) * 14, l = base[2] + (r() - 0.5) * 14; g.fillStyle = `hsl(${h},${s}%,${l}%)`; g.fillRect(x + 1.5, y + 1.5, 45, 13); if (r() < 0.25) { g.fillStyle = 'rgba(40,30,20,.18)'; g.fillRect(x + 1.5, y + 1.5, 45, 13); } } }, 1, 1);
const BRK_Y = MT(stockBrick(11, [38, 42, 64]), { roughness: 0.85 }), BRK_R = MT(stockBrick(12, [12, 48, 46]), { roughness: 0.85 }), BRK_B = MT(stockBrick(13, [24, 30, 36]), { roughness: 0.85 });
[BRK_Y, BRK_R, BRK_B].forEach((m) => { m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; });
const STUCCO = SM('#f4f0e6', { roughness: 0.55 }), STUCCO2 = SM('#ece2cc', { roughness: 0.55 }), SLATE = SM('#3e4450', { roughness: 0.5 }), LIRON = SM('#141618', { roughness: 0.35, metalness: 0.6 });
const sashTex = (seed, lit) => canvasTex(128, 256, (g) => { const r = R(seed); const gr = g.createLinearGradient(0, 0, 128, 256); gr.addColorStop(0, '#a8c8e8'); gr.addColorStop(0.5, '#4a6a8a'); gr.addColorStop(1, '#22344a'); g.fillStyle = gr; g.fillRect(0, 0, 128, 256);
  if (lit) { g.fillStyle = 'rgba(255,214,140,.75)'; g.fillRect(0, 0, 128, 256); } g.fillStyle = r() < 0.5 ? 'rgba(240,236,224,.85)' : 'rgba(180,60,60,.6)'; g.fillRect(0, 0, 128, 30 + r() * 80);
  g.strokeStyle = '#f8f6f0'; g.lineWidth = 9; g.strokeRect(4, 4, 120, 248); g.lineWidth = 6; g.beginPath(); g.moveTo(0, 128); g.lineTo(128, 128); g.moveTo(64, 0); g.lineTo(64, 256); g.moveTo(0, 64); g.lineTo(128, 64); g.moveTo(0, 192); g.lineTo(128, 192); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 10; g.beginPath(); g.moveTo(10, 250); g.lineTo(100, 10); g.stroke(); });
const SASH = [0, 1, 2, 3].map((k) => new THREE.MeshPhysicalMaterial({ map: sashTex(40 + k, false), roughness: 0.08, clearcoat: 1, envMapIntensity: 0.6 }));
const shopTexL = (name, bg, fg, kind, seed) => canvasTex(1024, 640, (g) => { const r = R(seed); const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, '#fff6e0'); gr.addColorStop(1, '#8a6a4a'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 640);
  // interior goods
  for (let s = 0; s < 3; s++) { const y = 200 + s * 140; g.fillStyle = '#7a5030'; g.fillRect(30, y, 964, 14); for (let x = 40; x < 980; x += 26 + r() * 20) { const h = 30 + r() * 70; g.fillStyle = kind === 'cafe' ? ['#f4e4c8', '#8a4a24', '#e8b860'][Math.floor(r() * 3)] : kind === 'pharm' ? ['#ffffff', '#2a9a5a', '#e84a5a', '#3a7ad8'][Math.floor(r() * 4)] : ['#e83a3a', '#f4c43a', '#3a8a3a', '#f4f0e8', '#3a6ad8', '#8a3a8a'][Math.floor(r() * 6)]; g.fillRect(x, y - h, 18 + r() * 10, h); } }
  g.fillStyle = 'rgba(30,20,10,.55)'; g.fillRect(380, 360, 260, 280); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(60, 640); g.lineTo(440, 0); g.lineTo(500, 0); g.lineTo(120, 640); g.fill(); g.strokeStyle = bg; g.lineWidth = 22; g.strokeRect(0, 0, 1024, 640); g.lineWidth = 12; g.beginPath(); g.moveTo(512, 0); g.lineTo(512, 640); g.stroke(); });
const fasciaTex = (name, bg, fg) => canvasTex(1024, 128, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 1024, 128); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 6; g.strokeRect(8, 8, 1008, 112); ctx_(g, name, 512, 68, 78, fg, 'Georgia'); });
const SHOPS = [['THE CORNER CAFE', '#1e4a3a', '#f4e4b8', 'cafe'], ['LCITY PHARMACY', '#2a8a5a', '#ffffff', 'pharm'], ['MARKET FOODS', '#7a1a2a', '#f8e8c8', 'food'], ['BOOKS & CO', '#1e2a4a', '#e8c86a', 'food'], ['FLOWER STUDIO', '#6a2a5a', '#ffe8f0', 'food'], ['NEWS & COFFEE', '#2a2a30', '#f4c43a', 'cafe'], ['HAIR SALON', '#3a3a8a', '#ffffff', 'pharm'], ['BAKERY', '#8a4a1a', '#fff0c8', 'cafe']];
const SHOPM = SHOPS.map(([n, b, f, k], i) => [new THREE.MeshPhysicalMaterial({ map: shopTexL(n, b, f, k, 60 + i), roughness: 0.1, clearcoat: 1, envMapIntensity: 0.5, emissive: '#ffffff', emissiveMap: shopTexL(n, b, f, k, 60 + i), emissiveIntensity: 0.18 }), MT(fasciaTex(n, b, f), { roughness: 0.4 }), SM(b, { roughness: 0.4 })]);
const awnTex2 = (c1, c2) => canvasTex(512, 256, (g) => { for (let x = 0; x < 512; x += 64) { g.fillStyle = (x / 64) % 2 ? c1 : c2; g.fillRect(x, 0, 64, 256); } g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, 210, 512, 46); });

// ---------------- London terrace builder (merged per material) ----------------
// a terrace runs along local +x, front faces local -z at z = 0; G placed/rotated in the world
const BUILD = { brickY: [], brickR: [], brickB: [], stucco: [], stucco2: [], slate: [], iron: [], white: [], chim: [], pots: [], glass: [[], [], [], []] };
const terrace = (G, x0, len, seed) => { const r = R(seed); let x = x0; const parts = [];
  while (x < x0 + len - 4) { const w = 6 + Math.floor(r() * 3) * 1.2, fl = 3 + Math.floor(r() * 3), fh = 3.3, gh = 4.4, H = gh + fl * fh, kind = r(), brick = kind < 0.4 ? 'brickY' : kind < 0.7 ? 'brickR' : 'brickB', stuccoAll = r() < 0.3, cx = x + w / 2;
    const M4 = G.matrixWorld; const T_ = (geo, px, py, pz, ry_ = 0) => { const g = XG(geo, px, py, pz, 0, ry_, 0); g.applyMatrix4(G.matrix); return g; };
    BUILD[stuccoAll ? 'stucco' : brick].push(T_(box(w, H - gh, 10), cx, gh + (H - gh) / 2, 5));
    BUILD.stucco.push(T_(box(w, gh, 10), cx, gh / 2, 5)); BUILD.white.push(T_(box(w + 0.1, 0.35, 0.4), cx, gh, -0.1)); BUILD.white.push(T_(box(w + 0.3, 0.45, 0.6), cx, H, -0.15));
    // upper windows with stucco surrounds + iron balconies on the first floor
    const bays = Math.max(2, Math.round(w / 2.2)), bw = w / bays;
    for (let f = 0; f < fl; f++) for (let b = 0; b < bays; b++) { const wx = x + bw * (b + 0.5), wy = gh + 0.6 + f * fh + 1.0;
      BUILD.glass[(f + b + seed) % 4].push(T_(new THREE.PlaneGeometry(1.15, 1.9), wx, wy, -0.02, Math.PI)); BUILD.white.push(T_(box(1.45, 0.16, 0.25), wx, wy + 1.05, -0.05)); BUILD.white.push(T_(box(1.5, 0.14, 0.32), wx, wy - 1.02, -0.08));
      BUILD.white.push(T_(box(0.12, 2.05, 0.18), wx - 0.66, wy, -0.04)); BUILD.white.push(T_(box(0.12, 2.05, 0.18), wx + 0.66, wy, -0.04));
      if (f === 0 && (b + seed) % 2 === 0) { BUILD.white.push(T_(box(bw * 0.9, 0.14, 0.75), wx, wy - 1.05, -0.4)); BUILD.iron.push(T_(box(bw * 0.9, 0.05, 0.05), wx, wy - 0.15, -0.76)); for (let k = 0; k <= 8; k++) BUILD.iron.push(T_(cyl(0.015, 0.015, 0.85, 5), wx - bw * 0.45 + k * bw * 0.9 / 8, wy - 0.58, -0.76)); } }
    // mansard roof + dormers + chimney stacks with pots
    const rf = new THREE.CylinderGeometry(0.01, 1, 1, 4, 1); BUILD.slate.push(T_(box(w, 2.2, 9.2), cx, H + 1.1, 5.2)); for (let b = 0; b < bays; b++) { const dx = x + bw * (b + 0.5); BUILD.white.push(T_(box(1.1, 1.3, 0.8), dx, H + 1.2, 0.6)); BUILD.glass[b % 4].push(T_(new THREE.PlaneGeometry(0.8, 1.0), dx, H + 1.15, 0.19, Math.PI)); }
    for (const sx of [x + 0.4, x + w - 0.4]) { BUILD.chim.push(T_(box(0.9, 1.8, 1.6), sx, H + 2.9, 5)); for (let k = 0; k < 3; k++) BUILD.pots.push(T_(cyl(0.11, 0.13, 0.45, 8), sx, H + 4.0, 4.5 + k * 0.5)); }
    parts.push({ cx, w, gh, shop: Math.floor(r() * SHOPS.length) }); x += w + 0.05; }
  return parts; };
const terraceShops = (G, parts) => { for (const p of parts) { const [glass, fascia, paint] = SHOPM[p.shop]; const S_ = new THREE.Group(); S_.position.set(p.cx, 0, 0); G.add(S_);
  add(new THREE.PlaneGeometry(p.w - 1.4, 2.7), glass, 0, 1.75, -0.06, S_, false).rotation.y = Math.PI; add(box(p.w - 0.6, 0.65, 0.3), fascia, 0, 3.55, -0.2, S_); add(box(p.w - 0.4, 0.2, 0.45), paint, 0, 3.95, -0.25, S_);
  add(box(p.w - 0.4, 0.4, 0.2), paint, 0, 0.2, -0.12, S_); for (const s of [-1, 1]) add(box(0.3, 3.4, 0.35), paint, s * (p.w / 2 - 0.35), 1.9, -0.15, S_); add(box(0.08, 2.7, 0.08), paint, 0.5, 1.75, -0.1, S_);
  if (p.shop % 2 === 0) { const aw = new THREE.Mesh(new THREE.PlaneGeometry(p.w - 0.8, 1.6, 1, 4), new THREE.MeshStandardMaterial({ map: awnTex2(SHOPS[p.shop][1], '#f4f0e6'), roughness: 0.8, side: THREE.DoubleSide })); aw.position.set(0, 3.0, -0.75); aw.rotation.x = -1.05; aw.rotation.y = Math.PI; aw.castShadow = true; S_.add(aw); } } };
const BLOCKS = [];
const block = (x, z, ry, len, seed) => { const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; LCITY.add(G); G.updateMatrix(); const parts = terrace(G, 0, len, seed); terraceShops(G, parts); BLOCKS.push(G); return G; };
// four corners of the junction (roads along x and z, carriageway half-width 5.5, pavements 5 m)
const RW = 5.5, PW = 5.0, LFZ = RW + PW;
block(LCX + LFZ, LCX ? LFZ : 0, 0, 60, 1);            // north side of the x-road, east of the junction (faces -z)
block(LCX - LFZ - 60, LFZ, 0, 60, 2);                 // north side, west
block(LCX + LFZ + 60, -LFZ, Math.PI, 60, 3);          // south side, east (faces +z)
block(LCX - LFZ, -LFZ, Math.PI, 60, 4);               // south side, west
block(LCX + LFZ, LFZ + 60, Math.PI / 2, 60, 5);      // along the z-road, east side (faces -x)
block(LCX - LFZ, LFZ, -Math.PI / 2, 60, 6);            // west side north (faces +x)
block(LCX + LFZ, -LFZ, Math.PI / 2, 60, 7);          // east side south
block(LCX - LFZ, -LFZ - 60, -Math.PI / 2, 60, 8);      // west side south
MG(BUILD.brickY, BRK_Y); MG(BUILD.brickR, BRK_R); MG(BUILD.brickB, BRK_B); MG(BUILD.stucco, STUCCO); MG(BUILD.slate, SLATE); MG(BUILD.iron, LIRON); MG(BUILD.white, SM('#f8f6f0', { roughness: 0.45 }));
MG(BUILD.chim, BRK_R); MG(BUILD.pots, SM('#b8643a', { roughness: 0.7 })); BUILD.glass.forEach((g, i) => MG(g, SASH[i], LCITY, false));
[BRK_Y, BRK_R, BRK_B].forEach((m) => m.map.repeat.set(1, 1));
// UV fix for merged bricks: use world-space-ish repeat via texture repeat on box faces (boxes are 6-30 m) -> set repeat by a typical size
BRK_Y.map.repeat.set(4, 5); BRK_R.map.repeat.set(4, 5); BRK_B.map.repeat.set(4, 5);
// modern glass towers in the distance (the City skyline)
const towerTex = (seed, tint) => canvasTex(256, 512, (g) => { const r = R(seed); const gr = g.createLinearGradient(0, 0, 256, 512); gr.addColorStop(0, tint[0]); gr.addColorStop(1, tint[1]); g.fillStyle = gr; g.fillRect(0, 0, 256, 512); g.strokeStyle = 'rgba(230,240,255,.5)'; g.lineWidth = 2; for (let x = 0; x < 256; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } for (let y = 0; y < 512; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.25})`; g.fillRect(Math.floor(r() * 16) * 16, Math.floor(r() * 42) * 12, 16, 12); } g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(0, 512); g.lineTo(256, 100); g.lineTo(256, 160); g.lineTo(0, 512); g.fill(); }, 2, 4);
const TOWERS = [[LCX - 30, 150, 26, 120, '#7ab0e0', '#2a4a7a', 0], [LCX + 40, 170, 30, 150, '#9ac0e8', '#3a5a8a', 1], [LCX + 95, 140, 22, 95, '#c8d8e8', '#5a6a8a', 2], [LCX - 90, 160, 24, 110, '#8ab8d8', '#2a3a5a', 3], [LCX + 160, 40, 26, 130, '#9ab8e0', '#3a4a7a', 4], [LCX - 170, -30, 28, 125, '#a8c8e8', '#3a5a8a', 5], [LCX + 10, -170, 30, 140, '#88b0d8', '#2a4a6a', 6]];
for (const [x, z, w, h, a, b, s] of TOWERS) { const m = add(s % 3 === 1 ? cyl(w / 2, w / 2 * 0.8, h, 24) : box(w, h, w), new THREE.MeshPhysicalMaterial({ map: towerTex(s, [a, b]), roughness: 0.1, metalness: 0.3, clearcoat: 1, envMapIntensity: 0.8 }), x, h / 2, z, LCITY, false); if (s === 2) { const c = add(new THREE.ConeGeometry(w * 0.62, 40, 4), m.material, x, h + 20, z, LCITY, false); c.rotation.y = Math.PI / 4; } }
// background terraces filling the far streets
{ const r = R(9); const far = []; for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2, d = 85 + r() * 60, x = LCX + Math.cos(a) * d, z = Math.sin(a) * d, w = 8 + r() * 10, h = 14 + r() * 14; if (Math.abs(x - LCX) < 14 || Math.abs(z) < 14) continue; far.push(XG(box(w, h, w), x, h / 2, z)); } MG(far, BRK_Y, LCITY, false); }

// ---------------- ground: asphalt roads, pavements, curbs, markings (OLD) + paved square (NEW) ----------------
const asphaltTex = canvasTex(512, 512, (g) => { const r = R(21); g.fillStyle = '#56544f'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { const l = 26 + r() * 24; g.fillStyle = `hsl(35,4%,${l}%)`; g.fillRect(r() * 512, r() * 512, 2, 2); } for (let i = 0; i < 8; i++) { g.strokeStyle = 'rgba(20,20,24,.25)'; g.lineWidth = 2; g.beginPath(); let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 80; y += (r() - 0.5) * 80; g.lineTo(x, y); } g.stroke(); } }, 30, 30);
const slabTex = canvasTex(512, 512, (g) => { const r = R(22); g.fillStyle = '#9a9890'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 64) for (let x = 0; x < 512; x += 64) { const l = 62 + r() * 10; g.fillStyle = `hsl(40,5%,${l}%)`; g.fillRect(x + 2, y + 2, 60, 60); for (let k = 0; k < 30; k++) { g.fillStyle = 'rgba(0,0,0,.06)'; g.fillRect(x + r() * 60, y + r() * 60, 2, 2); } } }, 40, 40);
const granTex = canvasTex(1024, 1024, (g) => { const r = R(23); g.fillStyle = '#7a6a5a'; g.fillRect(0, 0, 1024, 1024); for (let y = 0, row = 0; y < 1024; y += 32, row++) for (let x = -(row % 2) * 32; x < 1024; x += 64) { const h = 18 + r() * 20, s = 18 + r() * 16, l = 52 + r() * 16; g.fillStyle = `hsl(${h},${s}%,${l}%)`; g.fillRect(x + 1.5, y + 1.5, 61, 29); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x + 1.5, y + 1.5, 61, 4); } }, 18, 18);
const ROADM = new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.95, envMapIntensity: 0.15 }), SLABM = new THREE.MeshStandardMaterial({ map: slabTex, roughness: 0.85 }), GRANM = new THREE.MeshStandardMaterial({ map: granTex, roughness: 0.8, envMapIntensity: 0.3 });
const OLD = new THREE.Group(); LCITY.add(OLD); const NEW = new THREE.Group(); LCITY.add(NEW);
{ const g0 = add(new THREE.PlaneGeometry(400, 400), SLABM, LCX, 0.0, 0, LCITY, false); g0.rotation.x = -Math.PI / 2;
  for (const [w, d, x, z] of [[400, RW * 2, LCX, 0], [RW * 2, 400, LCX, 0]]) { const m = add(new THREE.PlaneGeometry(w, d), ROADM, x, 0.015, z, OLD, false); m.rotation.x = -Math.PI / 2; } }
// curbs (stone) around the four corners, raised pavement edges
const CURBS = []; { const cm = SM('#b8b8b0', { roughness: 0.6 }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const G = new THREE.Group(); G.position.set(LCX + sx * (RW + 0.15), 0, sz * (RW + 0.15)); OLD.add(G);
    add(box(0.3, 0.16, 190), cm, 0, 0.08, sz * 95, G); add(box(190, 0.16, 0.3), cm, sx * 95, 0.08, 0, G); add(box(190, 0.15, 190), SLABM, sx * 95.15, 0.075, sz * 95.15, G, false).visible = true; CURBS.push(G); } }
// road markings: lane lines, stop lines, zebra crossings, bus lane, cycle lane, box junction hatch
const MARK = new THREE.Group(); OLD.add(MARK); const WHITE = new THREE.MeshBasicMaterial({ color: '#f4f4ee' }), YEL = new THREE.MeshBasicMaterial({ color: '#f2c41a' }), REDL = new THREE.MeshStandardMaterial({ color: '#b8322a', roughness: 0.85 }), BLUEL = new THREE.MeshStandardMaterial({ color: '#2a6ad8', roughness: 0.85 });
{ const fl = (w, d, m, x, z, ry = 0) => { const p = add(new THREE.PlaneGeometry(w, d), m, x, 0.03, z, MARK, false); p.rotation.set(-Math.PI / 2, 0, ry); return p; };
  for (let i = -18; i <= 18; i++) { if (Math.abs(i) < 2) continue; fl(3, 0.15, WHITE, LCX + i * 5, 0); fl(0.15, 3, WHITE, LCX, i * 5); }
  for (const s of [-1, 1]) { fl(160, 1.6, REDL, LCX + s * 0 , s * (RW - 0.8)); fl(1.6, 160, BLUEL, LCX + s * (RW - 0.8), 0); for (let k = 0; k < 2; k++) { fl(0.2, 160, WHITE, LCX + s * (RW - 1.6), 0); fl(160, 0.2, WHITE, LCX, s * (RW - 1.6)); } }
  // zebras on all four arms + stop lines + double yellow edges
  for (const s of [-1, 1]) { for (let k = 0; k < 8; k++) { fl(0.6, 3.2, WHITE, LCX + s * 8.6, -RW + 0.7 + k * 1.4); fl(3.2, 0.6, WHITE, LCX - RW + 0.7 + k * 1.4, s * 8.6); }
    fl(0.35, RW, WHITE, LCX + s * 10.8, -s * RW / 2); fl(RW, 0.35, WHITE, LCX + s * RW / 2, s * 10.8);
    for (const e of [-1, 1]) { fl(150, 0.1, YEL, LCX + s * 85, e * (RW - 0.1)); fl(150, 0.1, YEL, LCX + s * 85, e * (RW - 0.3)); fl(0.1, 150, YEL, LCX + e * (RW - 0.1), s * 85); fl(0.1, 150, YEL, LCX + e * (RW - 0.3), s * 85); } }
  // yellow box junction
  const bx = canvasTex(512, 512, (g) => { g.clearRect(0, 0, 512, 512); g.strokeStyle = '#f2c41a'; g.lineWidth = 10; g.strokeRect(8, 8, 496, 496); for (let k = -512; k < 1024; k += 70) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 512, 512); g.moveTo(k + 512, 0); g.lineTo(k, 512); g.stroke(); } });
  const yb = add(new THREE.PlaneGeometry(RW * 2 - 0.6, RW * 2 - 0.6), new THREE.MeshBasicMaterial({ map: bx, transparent: true }), LCX, 0.032, 0, MARK, false); yb.rotation.x = -Math.PI / 2;
  const txtM = (s) => new THREE.MeshBasicMaterial({ map: canvasTex(512, 256, (g) => { g.clearRect(0, 0, 512, 256); ctx_(g, s, 256, 128, 120, '#f4f4ee', 'Arial'); }), transparent: true });
  for (const [s, x, z, ry] of [['BUS LANE', LCX + 22, -RW + 0.8, -Math.PI / 2], ['BUS LANE', LCX - 22, RW - 0.8, Math.PI / 2], ['LOOK RIGHT', LCX + 8.6, -RW - 1.0, 0], ['LOOK LEFT', LCX - 8.6, RW + 1.0, Math.PI]]) { const p = add(new THREE.PlaneGeometry(3.2, 1.6), txtM(s), x, 0.18, z, MARK, false); p.rotation.set(-Math.PI / 2, 0, ry); } }
// UK traffic signals: black pole, yellow-edged backboard, red/amber/green lamps; pedestrian box
const SIGNALS = []; const LAMPC = { r: ['#3a0a0a', '#ff2a1a'], a: ['#3a2a0a', '#ffb01a'], g: ['#0a2a14', '#2aff7a'] };
const signal = (x, z, ry) => { const G = new THREE.Group(); G.position.set(x, 0.15, z); G.rotation.y = ry; OLD.add(G); add(cyl(0.07, 0.08, 3.6, 10), LIRON, 0, 1.8, 0, G); add(cyl(0.12, 0.14, 0.3, 10), LIRON, 0, 0.15, 0, G);
  const H = new THREE.Group(); H.position.set(0, 3.0, -0.12); G.add(H); add(rbox(0.36, 0.95, 0.24, 0.05), GL_('#141418'), 0, 0, 0, H); add(box(0.56, 1.15, 0.03), SM('#141418'), 0, 0, 0.11, H); add(box(0.6, 1.19, 0.025), SM('#f2c41a'), 0, 0, 0.125, H);
  const L = {}; ['r', 'a', 'g'].forEach((k, i) => { const m = new THREE.MeshBasicMaterial({ color: LAMPC[k][0] }); const lp = add(cyl(0.11, 0.11, 0.05, 20), m, 0, 0.3 - i * 0.3, -0.13, H, false); lp.rotation.x = Math.PI / 2; add(new THREE.CylinderGeometry(0.135, 0.135, 0.14, 20, 1, true, Math.PI * 0.1, Math.PI * 0.8), SM('#141418', { side: THREE.DoubleSide }), 0, 0.33 - i * 0.3, -0.19, H).rotation.x = Math.PI / 2; L[k] = m; });
  const ped = new THREE.Group(); ped.position.set(0, 2.0, -0.1); G.add(ped); add(rbox(0.3, 0.5, 0.18, 0.04), GL_('#141418'), 0, 0, 0, ped); const pm = new THREE.MeshBasicMaterial({ map: canvasTex(64, 128, (g) => { g.fillStyle = '#0a0a0a'; g.fillRect(0, 0, 64, 128); g.fillStyle = '#e83a2a'; g.beginPath(); g.arc(32, 30, 8, 0, 7); g.fill(); g.fillRect(26, 40, 12, 24); g.fillStyle = '#3aff7a'; g.beginPath(); g.arc(32, 80, 7, 0, 7); g.fill(); g.fillRect(27, 88, 10, 20); }) });
  PL(0.22, 0.42, pm, 0, 0, -0.095, Math.PI, 0, ped); add(rbox(0.12, 0.18, 0.1, 0.02), SM('#f2c41a'), 0, -1.0, -0.08, G).position.y = 1.15; SIGNALS.push({ G, L }); return G; };
const FALLEN = signal(LCX - RW - 3.0, -RW - 1.4, 0); FALLEN.rotation.set(0, 0.3, Math.PI / 2 - 0.08); FALLEN.position.y = 0.32; SIGNALS.pop(); FALLEN.visible = false; const FALLEN_L = FALLEN;
for (const [sx, sz, ry] of [[1, 1, Math.PI], [-1, -1, 0], [1, -1, Math.PI / 2], [-1, 1, -Math.PI / 2], [1, 1, Math.PI / 2], [-1, -1, -Math.PI / 2]]) signal(LCX + sx * (RW + 0.6), sz * (RW + 0.6), ry);
// Belisha beacons (striped poles + amber globes) at the zebras
const BEACONM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.3, 0.3) }); const stripeTex = canvasTex(32, 256, (g) => { for (let y = 0; y < 256; y += 32) { g.fillStyle = (y / 32) % 2 ? '#141414' : '#f4f4ee'; g.fillRect(0, y, 32, 32); } });
for (const s of [-1, 1]) for (const e of [-1, 1]) { for (const [x, z] of [[LCX + s * 8.6, e * (RW + 0.5)], [LCX + e * (RW + 0.5), s * 8.6]]) { add(cyl(0.06, 0.06, 2.8, 10), MT(stripeTex), x, 1.55, z, OLD); add(new THREE.SphereGeometry(0.2, 16, 12), BEACONM, x, 3.1, z, OLD, false); } }
// guard railings along the pavement edges near the junction
{ const rails = []; for (const s of [-1, 1]) for (const e of [-1, 1]) for (const ax of [0, 1]) { for (let k = 0; k < 9; k++) { const along = 11 + k * 2.2, x = ax ? LCX + e * (RW + 0.45) : LCX + s * along, z = ax ? s * along : e * (RW + 0.45); const ry = ax ? Math.PI / 2 : 0;
      rails.push(XG(box(2.0, 0.06, 0.05), x, 0.95, z, 0, ry, 0)); rails.push(XG(box(2.0, 0.05, 0.05), x, 0.35, z, 0, ry, 0)); for (let q = 0; q < 6; q++) { const dx = -0.9 + q * 0.36; rails.push(XG(box(0.025, 0.65, 0.025), x + (ax ? 0 : dx), 0.65, z + (ax ? dx : 0))); } rails.push(XG(cyl(0.04, 0.04, 1.0, 8), x + (ax ? 0 : 1.0), 0.6, z + (ax ? 1.0 : 0))); } }
  MG(rails, new THREE.MeshStandardMaterial({ color: '#c8ccd2', metalness: 0.7, roughness: 0.3, envMapIntensity: 1.0 }), OLD); }
// forest of signs (these fly off and burst when he removes them)
const signTexL = (kind) => canvasTex(256, 256, (g) => { g.clearRect(0, 0, 256, 256); const c = 128;
  if (kind === 'blue') { g.fillStyle = '#1e5ac8'; g.beginPath(); g.arc(c, c, 120, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 8; g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(70, 112); g.lineTo(150, 112); g.lineTo(150, 80); g.lineTo(200, 128); g.lineTo(150, 176); g.lineTo(150, 144); g.lineTo(70, 144); g.fill(); }
  if (kind === 'noentry') { g.fillStyle = '#d8202a'; g.beginPath(); g.arc(c, c, 120, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(50, 108, 156, 40); }
  if (kind === 'warn' || kind === 'give') { g.fillStyle = '#fff'; g.strokeStyle = '#d8202a'; g.lineWidth = 26; g.lineJoin = 'round'; g.beginPath(); if (kind === 'warn') { g.moveTo(c, 22); g.lineTo(236, 220); g.lineTo(20, 220); } else { g.moveTo(20, 36); g.lineTo(236, 36); g.lineTo(c, 234); } g.closePath(); g.fill(); g.stroke(); if (kind === 'warn') { g.fillStyle = '#141414'; g.fillRect(118, 90, 20, 70); g.beginPath(); g.arc(c, 186, 12, 0, 7); g.fill(); } }
  if (kind === 'speed') { g.fillStyle = '#fff'; g.beginPath(); g.arc(c, c, 118, 0, 7); g.fill(); g.strokeStyle = '#d8202a'; g.lineWidth = 26; g.stroke(); ctx_(g, '20', c, c + 6, 110, '#141414', 'Arial'); }
  if (kind === 'bike') { g.fillStyle = '#1e5ac8'; g.beginPath(); g.arc(c, c, 120, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 10; g.beginPath(); g.arc(80, 150, 34, 0, 7); g.arc(176, 150, 34, 0, 7); g.stroke(); g.beginPath(); g.moveTo(80, 150); g.lineTo(120, 100); g.lineTo(176, 150); g.moveTo(120, 100); g.lineTo(150, 100); g.stroke(); } });
const SIGNM = {}; for (const k of ['blue', 'noentry', 'warn', 'give', 'speed', 'bike']) SIGNM[k] = new THREE.MeshStandardMaterial({ map: signTexL(k), transparent: true, alphaTest: 0.5, roughness: 0.4, side: THREE.DoubleSide });
const SIGNS = []; { const kinds = ['blue', 'warn', 'give', 'speed', 'noentry', 'bike']; let i = 0; for (const s of [-1, 1]) for (const e of [-1, 1]) for (let k = 0; k < 3; k++) { const G = new THREE.Group(); const x = LCX + s * (RW + 0.9 + k * 0.1), z = e * (RW + 3 + k * 2.6); G.position.set(x, 0.15, z); G.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; OLD.add(G);
    add(cyl(0.04, 0.04, 2.6, 8), SM('#9aa0aa', { metalness: 0.7, roughness: 0.3 }), 0, 1.3, 0, G); const p1 = add(new THREE.PlaneGeometry(0.75, 0.75), SIGNM[kinds[i % 6]], 0, 2.45, -0.05, G); const p2 = add(new THREE.PlaneGeometry(0.7, 0.7), SIGNM[kinds[(i + 2) % 6]], 0, 1.65, -0.05, G); p1.castShadow = p2.castShadow = true;
    G.userData = { base: G.position.clone(), r0: G.rotation.y, seed: i }; SIGNS.push(G); i++; } }
// lamp posts (modern tall), bins, trees in pavement pits, bus stop shelter, red phone box
const LAMPM = SM('#20242a', { metalness: 0.6, roughness: 0.35 });
const lampL = (x, z, ry) => { const G = new THREE.Group(); G.position.set(x, 0.15, z); G.rotation.y = ry; LCITY.add(G); add(cyl(0.08, 0.12, 7.5, 10), LAMPM, 0, 3.75, 0, G); add(box(0.08, 0.08, 1.4), LAMPM, 0, 7.4, -0.6, G); add(rbox(0.3, 0.12, 0.7, 0.04), LAMPM, 0, 7.35, -1.2, G); add(box(0.24, 0.02, 0.6), new THREE.MeshBasicMaterial({ color: '#fff8e0' }), 0, 7.28, -1.2, G, false); };
for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { lampL(LCX + 14 + k * 14, s * (RW + 0.5), s > 0 ? 0 : Math.PI); lampL(LCX - 14 - k * 14, s * (RW + 0.5), s > 0 ? 0 : Math.PI); lampL(LCX + s * (RW + 0.5), 14 + k * 14, s > 0 ? Math.PI / 2 : -Math.PI / 2); lampL(LCX + s * (RW + 0.5), -14 - k * 14, s > 0 ? Math.PI / 2 : -Math.PI / 2); }
forest(40, (r) => { const k = Math.floor(r() * 10), s = r() < 0.5 ? 1 : -1, ax = r() < 0.5; const d = 20 + k * 9; return ax ? [LCX + s * (RW + 2.2), (r() < 0.5 ? 1 : -1) * d] : [LCX + (r() < 0.5 ? 1 : -1) * d, s * (RW + 2.2)]; }, 404, LCITY);
const PHONE = (() => { const G = new THREE.Group(); G.position.set(LCX + 13.5, 0.15, RW + 3.6); LCITY.add(G); const red = GL_('#c8141e'); add(rbox(1.0, 2.5, 1.0, 0.05), red, 0, 1.25, 0, G); add(rbox(1.1, 0.25, 1.1, 0.06), red, 0, 2.6, 0, G); add(new THREE.CylinderGeometry(0.55, 0.62, 0.2, 4, 1), red, 0, 2.8, 0, G).rotation.y = Math.PI / 4;
  for (const [ry, dx, dz] of [[0, 0, -0.51], [Math.PI, 0, 0.51], [Math.PI / 2, -0.51, 0], [-Math.PI / 2, 0.51, 0]]) { const p = PL(0.75, 1.5, new THREE.MeshPhysicalMaterial({ map: canvasTex(96, 192, (g) => { g.fillStyle = '#2a3a4a'; g.fillRect(0, 0, 96, 192); g.strokeStyle = '#c8141e'; g.lineWidth = 8; for (let y = 0; y <= 192; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(96, y); g.stroke(); } g.beginPath(); g.moveTo(32, 0); g.lineTo(32, 192); g.moveTo(64, 0); g.lineTo(64, 192); g.stroke(); }), roughness: 0.1, clearcoat: 1 }), dx, 1.25, dz, ry + Math.PI, 0, G); p.position.set(dx, 1.25, dz); p.rotation.y = ry + (ry === 0 ? Math.PI : 0); }
  PL(0.8, 0.18, MT(canvasTex(256, 64, (g) => { g.fillStyle = '#141414'; g.fillRect(0, 0, 256, 64); ctx_(g, 'TELEPHONE', 128, 34, 40, '#ffffff', 'Arial'); }), { emissive: '#ffffff', emissiveIntensity: 0.3 }), 0, 2.32, -0.56, Math.PI, 0, G); return G; })();
const SHELTER = (() => { const G = new THREE.Group(); G.position.set(LCX - 24, 0.15, -RW - 1.8); LCITY.add(G); const fr = SM('#2a2e36', { metalness: 0.6, roughness: 0.35 }); for (const x of [-2, 2]) for (const z of [-0.7, 0.7]) add(cyl(0.05, 0.05, 2.6, 8), fr, x, 1.3, z, G); add(rbox(4.6, 0.12, 1.7, 0.04), fr, 0, 2.65, 0, G);
  add(box(4.2, 2.2, 0.03), new THREE.MeshPhysicalMaterial({ color: '#dff0ff', roughness: 0.05, transparent: true, opacity: 0.25, clearcoat: 1 }), 0, 1.4, 0.72, G, false); add(box(1.3, 2.0, 0.08), MT(canvasTex(256, 384, (g) => { const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#ffd84a'); gr.addColorStop(1, '#ff6a3a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 384); ctx_(g, 'SUMMER', 128, 90, 50, '#1a1a2a'); ctx_(g, 'SALE', 128, 160, 70, '#ffffff'); ctx_(g, '-50%', 128, 280, 64, '#1a1a2a'); }), { emissive: '#ffffff', emissiveIntensity: 0.25 }), 2.0, 1.3, 0.0, G);
  add(box(3, 0.08, 0.4), SM('#8a5a34'), -0.4, 0.5, 0.45, G); const sign = add(rbox(0.5, 0.5, 0.06, 0.2), GL_('#d8202a'), -2.2, 3.1, -0.7, G); return G; })();

// ---------------- NEW: one open paved square, round planted island, bollards, benches ----------------
const SQUARE = add(new THREE.CircleGeometry(1, 96), GRANM, LCX, 0.17, 0, NEW, false); SQUARE.rotation.x = -Math.PI / 2;
const ISLAND = (() => { const G = new THREE.Group(); G.position.set(LCX, 0.17, 0); NEW.add(G); const rim = SM('#d8d0c0', { roughness: 0.5 });
  add(cyl(4.2, 4.3, 0.35, 64), rim, 0, 0.17, 0, G); add(cyl(3.95, 3.95, 0.36, 64), MT(canvasTex(256, 256, (g) => { g.fillStyle = '#4a9a3a'; g.fillRect(0, 0, 256, 256); const r = R(5); for (let i = 0; i < 3000; i++) { g.fillStyle = `hsl(${95 + r() * 30},55%,${30 + r() * 25}%)`; g.fillRect(r() * 256, r() * 256, 2, 4); } }, 4, 4), { roughness: 0.9 }), 0, 0.2, 0, G);
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2; const f = add(new THREE.SphereGeometry(0.32, 10, 8), SM(['#e83a6a', '#f4d84a', '#ffffff', '#c84ae8'][k % 4], { roughness: 0.7 }), Math.cos(a) * 3.4, 0.5, Math.sin(a) * 3.4, G); f.scale.y = 0.6; }
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; add(cyl(0.09, 0.1, 0.9, 10), SM('#2a2e36', { metalness: 0.5, roughness: 0.4 }), Math.cos(a) * 9, 0.45, Math.sin(a) * 9, G); }
  for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + 0.785, B = new THREE.Group(); B.position.set(Math.cos(a) * 4.8, 0, Math.sin(a) * 4.8); B.rotation.y = -a; G.add(B); for (let q = 0; q < 4; q++) add(box(2, 0.06, 0.1), pbr('fine_grained_wood', [1, 1], { color: '#a8703a' }), 0, 0.48, -0.15 + q * 0.11, B); for (const x of [-0.8, 0.8]) add(box(0.06, 0.45, 0.5), SM('#2a2e36'), x, 0.24, 0, B); }
  G.userData.tree = new THREE.Group(); G.add(G.userData.tree); return G; })();
forest(1, () => [LCX, 0], 77, ISLAND.userData.tree); ISLAND.userData.tree.position.set(-LCX, 0.4, 0);
// sparkle ring when the square "pops" in
const RINGFX = add(new THREE.RingGeometry(0.96, 1.0, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.2, 1.6), transparent: true, depthWrite: false }), LCX, 0.25, 0, LCITY, false); RINGFX.rotation.x = -Math.PI / 2; RINGFX.userData.ndSkip = true;

// ---------------- modern vehicles ----------------
const TYRE = new THREE.MeshStandardMaterial({ color: '#16161a', roughness: 0.85 }), ALLOY = new THREE.MeshStandardMaterial({ color: '#c8ccd4', metalness: 1, roughness: 0.22, envMapIntensity: 1.3 });
const CGLASS = new THREE.MeshPhysicalMaterial({ color: '#22303e', roughness: 0.05, metalness: 0.3, clearcoat: 1, envMapIntensity: 1.1, transparent: true, opacity: 0.62, depthWrite: false });
const LIGHTF = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.0) }), LIGHTR = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 0.1, 0.08) });
const plateTex = (txt, yellow) => canvasTex(256, 56, (g) => { g.fillStyle = yellow ? '#f4c81a' : '#f8f8f4'; g.fillRect(0, 0, 256, 56); g.fillStyle = '#1a4ab8'; g.fillRect(0, 0, 22, 56); ctx_(g, txt, 140, 30, 38, '#141414', 'Arial Black'); });
const wheelM = (r, w) => { const W = new THREE.Group(), S = new THREE.Group(); W.add(S); const t = add(cyl(r, r, w, 28), TYRE, 0, 0, 0, S); t.rotation.x = Math.PI / 2; const rim = add(cyl(r * 0.62, r * 0.62, w + 0.01, 24), ALLOY, 0, 0, 0, S); rim.rotation.x = Math.PI / 2;
  for (let k = 0; k < 5; k++) { const sp = add(box(r * 0.12, r * 1.1, 0.02), SM('#5a5e66', { metalness: 0.8, roughness: 0.3 }), 0, 0, w / 2 + 0.006, S); sp.rotation.z = k / 5 * Math.PI * 2; } add(cyl(r * 0.16, r * 0.16, w + 0.02, 12), SM('#1a1a1e'), 0, 0, 0, S).rotation.x = Math.PI / 2; return W; };
// side profile (x forward, y up) extruded across the width; types: hatch, suv, sedan, cab, van
const PROF = { hatch: [[-2.0, 0.32], [-2.05, 0.95], [-1.8, 1.03], [0.7, 1.03], [1.95, 0.88], [2.05, 0.55], [1.95, 0.32]], suv: [[-2.3, 0.4], [-2.35, 1.15], [1.1, 1.2], [2.25, 1.05], [2.35, 0.6], [2.25, 0.4]], sedan: [[-2.4, 0.32], [-2.45, 0.88], [-2.0, 0.99], [1.05, 0.99], [2.35, 0.86], [2.45, 0.5], [2.35, 0.32]],
  cab: [[-2.25, 0.36], [-2.3, 1.15], [1.1, 1.2], [2.2, 1.0], [2.3, 0.6], [2.2, 0.36]], van: [[-2.6, 0.42], [-2.65, 2.25], [0.95, 2.25], [0.95, 1.2], [2.55, 1.05], [2.6, 0.55], [2.5, 0.42]] };
const GLASSP = { hatch: [[-1.85, 1.0], [-1.6, 1.46], [0.1, 1.49], [0.75, 1.0]], suv: [[-2.25, 1.13], [-2.15, 1.76], [0.35, 1.79], [1.12, 1.17]], sedan: [[-1.95, 0.96], [-1.3, 1.41], [0.45, 1.43], [1.1, 0.96]], cab: [[-2.2, 1.12], [-2.05, 1.86], [0.7, 1.89], [1.12, 1.17]], van: [[0.9, 1.18], [0.9, 2.2], [1.0, 2.2], [1.75, 1.23]] };
const chaikin = (pts, it = 2) => { let P = pts; for (let k = 0; k < it; k++) { const Q = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; Q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } P = Q; } return P; };
const extr = (pts0, depth, bevel = 0.08) => { const pts = chaikin(pts0, 2); const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 6 }); g.translate(0, 0, -depth / 2); return g; };
const VEH = {}; const vlist = [];
const mkVeh = (name, type, col, plate = 'LD24 XYZ') => { const G = new THREE.Group(); scene.add(G); G.visible = false; const wid = type === 'van' ? 2.0 : type === 'suv' ? 1.9 : 1.78, B = paintCar(col, { envMapIntensity: 0.55 }), BL = SM('#141418', { roughness: 0.45 });
  const body = add(extr(PROF[type], wid - 0.16), B, 0, 0, 0, G); const GP = GLASSP[type]; const gp = add(extr(GP, wid - 0.34, 0.05), CGLASS, 0, 0.0, 0, G, false);
  // roof panel + A/B/C pillars in body colour so the glass reads as separate windows
  { const [p0, p1, p2, p3] = GP; const rl = p2[0] - p1[0]; add(rbox(rl + 0.1, 0.07, wid - 0.2, 0.03), B, (p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2 + 0.05, 0, G);
    const pillar = (a, b, w = 0.09) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); for (const sz of [-1, 1]) { const m = add(box(w, L, 0.05), B, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, sz * (wid / 2 - 0.19), G); m.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; } };
    if (type !== 'van') { const seat = SM('#2a2a30', { roughness: 0.8 }); for (const sx of [p0[0] + 0.55, p0[0] + 1.35]) for (const sz of [-1, 1]) { add(box(0.45, 0.5, 0.5), seat, sx, p0[1] + 0.1, sz * 0.4, G); add(box(0.12, 0.55, 0.48), seat, sx - 0.25, p0[1] + 0.35, sz * 0.4, G); } add(box(0.35, 0.25, wid - 0.4), SM('#1a1a1e'), p3[0] - 0.1, p3[1] + 0.05, 0, G); const sw = add(new THREE.TorusGeometry(0.17, 0.025, 6, 18), SM('#1a1a1e'), p3[0] - 0.35, p3[1] + 0.2, -0.4, G); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0.4; }
    pillar(p0, p1, 0.12); pillar(p3, p2, 0.1); if (type !== 'van') pillar([(p1[0] + p2[0]) / 2 + 0.25, p0[1]], [(p1[0] + p2[0]) / 2 + 0.25, p1[1]], 0.08); }
  if (type !== 'van') { const ws = PROF[type]; } // side window band already via glass extrusion slightly wider than body
  // bumpers, grille, lights, mirrors, handles, door seams, roof rails, plates
  const fx = Math.max(...PROF[type].map((p) => p[0])), bx = Math.min(...PROF[type].map((p) => p[0]));
  add(rbox(0.22, 0.32, wid + 0.02, 0.08), BL, fx + 0.05, 0.42, 0, G); add(rbox(0.22, 0.3, wid + 0.02, 0.08), BL, bx - 0.05, 0.45, 0, G);
  add(rbox(0.06, 0.22, wid * 0.42, 0.03), SM('#0e0e12', { metalness: 0.4, roughness: 0.3 }), fx + 0.1, 0.68, 0, G);
  for (const s of [-1, 1]) { add(rbox(0.06, 0.09, 0.36, 0.03), LIGHTF, fx + 0.06, type === 'van' ? 0.9 : 0.8, s * (wid / 2 - 0.25), G, false); add(box(0.05, 0.03, 0.5), LIGHTF, fx + 0.05, (type === 'van' ? 0.9 : 0.8) + 0.08, s * (wid / 2 - 0.3), G, false);
    add(rbox(0.06, 0.14, 0.32, 0.03), LIGHTR, bx - 0.06, type === 'van' ? 1.2 : 0.95, s * (wid / 2 - 0.22), G, false);
    const mr = add(rbox(0.14, 0.12, 0.2, 0.04), B, (GLASSP[type][3][0]) - 0.05, GLASSP[type][0][1] + 0.05, s * (wid / 2 + 0.08), G); add(box(0.01, 0.09, 0.15), new THREE.MeshStandardMaterial({ color: '#dfe8f0', metalness: 1, roughness: 0.05 }), GLASSP[type][3][0] - 0.12, GLASSP[type][0][1] + 0.05, s * (wid / 2 + 0.1), G);
    for (const dx of [-0.5, 0.55]) { add(box(0.18, 0.035, 0.02), SM('#1a1a1e'), dx, 1.0, s * (wid / 2 - 0.02), G); } add(box(0.01, 0.62, 0.012), SM('#1a1a1e'), 0.08, 0.66, s * (wid / 2 - 0.035), G); add(box(0.01, 0.62, 0.012), SM('#1a1a1e'), -1.05, 0.66, s * (wid / 2 - 0.035), G); }
  if (type === 'suv' || type === 'van') for (const s of [-1, 1]) add(box(2.4, 0.04, 0.05), SM('#1a1a1e', { metalness: 0.5 }), -0.6, PROF[type][2][1] + 0.05, s * (wid / 2 - 0.2), G);
  if (type === 'cab') { add(rbox(0.6, 0.16, 0.3, 0.06), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.6, 0.4) }), -0.4, 2.0, 0, G, false); }
  PL(0.52, 0.11, MT(plateTex(plate, false)), fx + 0.17, 0.42, 0, Math.PI / 2, 0, G); PL(0.52, 0.11, MT(plateTex(plate, true)), bx - 0.17, 0.45, 0, -Math.PI / 2, 0, G);
  const W = []; const wr = type === 'van' ? 0.4 : type === 'suv' ? 0.42 : 0.36; const axf = fx - (type === 'van' ? 0.95 : 0.8), axb = bx + (type === 'van' ? 1.0 : 0.75);
  for (const [x, s] of [[axf, 1], [axf, -1], [axb, 1], [axb, -1]]) { const w = wheelM(wr, 0.24); w.position.set(x, wr, s * (wid / 2 - 0.1)); if (s < 0) w.rotation.y = Math.PI; G.add(w); W.push(w); }
  for (const [x, s2] of [[axf, 1], [axf, -1], [axb, 1], [axb, -1]]) { const ar = add(new THREE.TorusGeometry(wr + 0.06, 0.06, 6, 20, Math.PI), SM('#141418', { roughness: 0.6 }), x, wr, s2 * (wid / 2 - 0.02), G); }
  add(box(Math.abs(fx - bx) * 0.7, 0.05, 0.02), SM('#ffffff', { roughness: 0.3, transparent: true, opacity: 0.35 }), (fx + bx) / 2, 0.82, wid / 2 - 0.02, G, false); add(box(Math.abs(fx - bx) * 0.7, 0.05, 0.02), SM('#ffffff', { roughness: 0.3, transparent: true, opacity: 0.35 }), (fx + bx) / 2, 0.82, -wid / 2 + 0.02, G, false);
  G.userData = { W, wr, type, len: fx - bx }; VEH[name] = G; vlist.push(G); return G; };
// double-decker bus (modern, red, two window bands, curved front)
const mkBus = (name) => { const G = new THREE.Group(); scene.add(G); G.visible = false; const red = paintCar('#d0141a', { envMapIntensity: 0.5 }), BL = SM('#141418');
  add(rbox(11.2, 3.9, 2.5, 0.35), red, 0, 2.3, 0, G); add(rbox(11.0, 0.3, 2.52, 0.1), SM('#f2c41a'), 0, 0.55, 0, G);
  for (const y of [1.75, 3.45]) add(rbox(10.4, 0.95, 2.53, 0.12), CGLASS, -0.2, y, 0, G, false); add(rbox(0.2, 2.4, 2.3, 0.15), CGLASS, 5.55, 2.4, 0, G, false);
  for (let k = 0; k < 8; k++) for (const y of [1.75, 3.45]) for (const s of [-1, 1]) add(box(0.08, 0.95, 0.02), red, -5.0 + k * 1.35, y, s * 1.27, G);
  PL(2.0, 0.42, MT(canvasTex(512, 108, (g) => { g.fillStyle = '#0a0a0a'; g.fillRect(0, 0, 512, 108); ctx_(g, '24  VICTORIA', 256, 56, 64, '#ffb01a', 'Arial Black'); }), { emissive: '#ffb01a', emissiveIntensity: 0.6 }), 5.62, 4.1, 0, Math.PI / 2, 0, G);
  for (const s of [-1, 1]) { add(rbox(0.06, 0.14, 0.4, 0.03), LIGHTF, 5.62, 0.9, s * 0.9, G, false); add(rbox(0.06, 0.25, 0.25, 0.03), LIGHTR, -5.62, 1.0, s * 1.0, G, false); }
  PL(3.0, 0.55, MT(canvasTex(512, 96, (g) => { const gr = g.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, '#2a1a4a'); gr.addColorStop(1, '#6a2a8a'); g.fillStyle = gr; g.fillRect(0, 0, 512, 96); ctx_(g, 'LCITY MUSEUM - OPEN LATE', 256, 50, 34, '#ffffff', 'Arial Black'); })), -1.5, 2.75, 1.27, 0, 0, G);
  const W = []; for (const [x, s] of [[3.6, 1], [3.6, -1], [-3.2, 1], [-3.2, -1]]) { const w = wheelM(0.52, 0.3); w.position.set(x, 0.52, s * 1.12); if (s < 0) w.rotation.y = Math.PI; G.add(w); W.push(w); }
  G.userData = { W, wr: 0.52, type: 'bus', len: 11.2 }; VEH[name] = G; vlist.push(G); return G; };

// ---------------- imported CC0 cars (Kenney Car Kit) re-materialised: glossy clearcoat paint, tinted reflective glass, glowing lights ----------------
const KC = {}; const KMAP = { hatch: 'hatchback-sports', suv: 'suv-luxury', sedan: 'sedan-sports', cab: 'taxi', van: 'van', sedan2: 'sedan', suv2: 'suv', delivery: 'delivery' };
await Promise.all([...new Set(Object.values(KMAP))].map((n) => new Promise((res) => loader.load(`kcars/${n}.glb`, (g) => { KC[n] = g.scene; res(); }, undefined, (e) => { console.log('kcar fail ' + n + ' ' + e); res(); }))));
// read the shared colour atlas so every triangle can be classified as paint / glass / light / trim
const KPIX = (() => { let img = null; for (const n in KC) KC[n].traverse((o) => { if (!img && o.isMesh && o.material.map) img = o.material.map.image; }); if (!img) return null; const [c, g] = cv(img.width, img.height); g.drawImage(img, 0, 0); return { d: g.getImageData(0, 0, img.width, img.height).data, w: img.width, h: img.height }; })();
const kclass = (r, g, b) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (b - r > 15 && mn > 170) return 'glass'; if (mn > 225) return 'light'; if (mx - mn > 55) return (r > 200 && g < 90 && b < 90) ? 'tail' : 'paint'; return 'trim'; };
const KGEO = {}; // per model: body geometry split into groups [paint, glass, light, tail, trim]
const kbody = (n) => { if (KGEO[n]) return KGEO[n]; let body = null; KC[n].traverse((o) => { if (o.isMesh && o.name === 'body') body = o; }); if (!body) KC[n].traverse((o) => { if (!body && o.isMesh && !/wheel/.test(o.name)) body = o; });
  const g0 = body.geometry.index ? body.geometry.toNonIndexed() : body.geometry.clone(); const P = g0.attributes.position, UV = g0.attributes.uv, N = g0.attributes.normal; const order = ['paint', 'glass', 'light', 'tail', 'trim']; const bins = order.map(() => []);
  for (let i = 0; i < P.count; i += 3) { const u = (UV.getX(i) + UV.getX(i + 1) + UV.getX(i + 2)) / 3, v = (UV.getY(i) + UV.getY(i + 1) + UV.getY(i + 2)) / 3; const px = Math.min(KPIX.w - 1, Math.max(0, Math.floor(u * KPIX.w))), py = Math.min(KPIX.h - 1, Math.max(0, Math.floor(v * KPIX.h))); const k = (py * KPIX.w + px) * 4;
    bins[order.indexOf(kclass(KPIX.d[k], KPIX.d[k + 1], KPIX.d[k + 2]))].push(i); }
  const pos = [], nor = [], uv = []; const g = new THREE.BufferGeometry(); let start = 0;
  bins.forEach((b, gi) => { for (const i of b) for (let q = 0; q < 3; q++) { pos.push(P.getX(i + q), P.getY(i + q), P.getZ(i + q)); nor.push(N.getX(i + q), N.getY(i + q), N.getZ(i + q)); uv.push(UV.getX(i + q), UV.getY(i + q)); } g.addGroup(start, b.length * 3, gi); start += b.length * 3; });
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  body.updateWorldMatrix(true, false); g.applyMatrix4(body.matrixWorld); try { const cg = BufferGeometryUtils.toCreasedNormals(g.clone(), Math.PI / 5); if (cg.attributes.normal.count === g.attributes.normal.count) g.setAttribute('normal', cg.attributes.normal); } catch (e) { console.log('crease fail ' + e); }
  KGEO[n] = { g, tex: body.material.map }; return KGEO[n]; };
const KS = 1.72; // Kenney units -> metres
const mkVehK = (name, type, col, plate = 'LD24 XYZ') => { const n = KMAP[type]; if (!KC[n] || !KPIX) return null; const G = new THREE.Group(); scene.add(G); G.visible = false;
  const I = new THREE.Group(); I.rotation.y = Math.PI / 2; I.scale.setScalar(KS); G.add(I); // Kenney cars face +z; ours face +x
  const { g, tex } = kbody(n); const paint = paintCar(col, { envMapIntensity: 0.6, clearcoat: 1, clearcoatRoughness: 0.04, roughness: 0.22, metalness: 0.25 });
  const glass = new THREE.MeshPhysicalMaterial({ color: '#16202c', roughness: 0.04, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.5, transparent: true, opacity: 0.9 });
  const light = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 2.1, 1.9) }), tail = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 0.12, 0.1) });
  const trim = new THREE.MeshStandardMaterial({ color: '#2a2c32', roughness: 0.35, metalness: 0.5, envMapIntensity: 0.9 });
  const body = new THREE.Mesh(g, [paint, glass, light, tail, trim]); body.castShadow = true; body.receiveShadow = true; I.add(body);
  // wheels (spin about their own axle)
  const W = []; let wr = 0.36; KC[n].traverse((o) => { if (o.isMesh && /wheel/.test(o.name)) { o.updateWorldMatrix(true, false); const m = new THREE.Mesh(o.geometry, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.4, envMapIntensity: 0.9 })); const pv = new THREE.Group(); const p = new THREE.Vector3(); o.getWorldPosition(p); pv.position.copy(p); const q = new THREE.Quaternion(); o.getWorldQuaternion(q); pv.quaternion.copy(q); pv.userData.sgn = new THREE.Vector3(1, 0, 0).applyQuaternion(q).x >= 0 ? 1 : -1; I.add(pv);
      o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox; const c = new THREE.Vector3(); bb.getCenter(c); m.position.copy(c).multiplyScalar(-1); pv.add(m); pv.userData.spinX = true; wr = (bb.max.y - bb.min.y) / 2 * KS; m.castShadow = true; W.push({ children: [pv], isK: true, sgn: pv.userData.sgn }); } });
  // UK plates front (white) and rear (yellow)
  const bb = new THREE.Box3().setFromObject(I); const L = bb.max.x - bb.min.x; const PLT = (t, y) => { const p = PL(0.52, 0.11, MT(plateTex(plate, y)), 0, 0.42, 0, 0, 0, G); return p; };
  const pf = PLT(plate, false); pf.position.set(bb.max.x + 0.01, 0.45, 0); pf.rotation.y = Math.PI / 2; const pr = PLT(plate, true); pr.position.set(bb.min.x - 0.01, 0.5, 0); pr.rotation.y = -Math.PI / 2;
  G.userData = { W, wr, type, len: L, glass }; VEH[name] = G; vlist.push(G); return G; };

const mkV = (...a) => mkVehK(...a) || mkVeh(...a);
mkV('teal', 'hatch', '#1a8a9a', 'LK21 TEA'); mkV('yellow', 'hatch', '#f2b81a', 'YL70 SUN'); mkV('red', 'hatch', '#d8202a', 'RD19 CAR'); mkV('cab', 'cab', '#141418', 'TX67 CAB'); mkV('cab2', 'cab', '#141418', 'TX68 CAB');
mkV('white', 'van', '#f4f4f2', 'VN22 WHT'); mkV('suvB', 'suv', '#1e3a7a', 'BL23 SUV'); mkV('suvG', 'suv', '#6a7078', 'GR20 SUV'); mkV('sedS', 'sedan', '#c8ccd4', 'SL72 EVX'); mkV('sedW', 'sedan', '#6a1426', 'WN71 LUX'); mkV('green', 'hatch', '#2a8a4a', 'GN18 ECO'); mkV('orange', 'suv', '#e8641e', 'OR22 SUV');
mkBus('bus');

// ---------------- supermarket parking lot (PLX) ----------------
ZONE = 'city';
const PARK = (() => { const G = new THREE.Group(); G.position.set(PLX, 0, 0); scene.add(G);
  const g0 = add(new THREE.PlaneGeometry(140, 120), ROADM, 0, 0.01, 0, G, false); g0.rotation.x = -Math.PI / 2;
  const lines = []; for (const row of [-14, -4, 6, 16]) for (let k = -10; k <= 10; k++) { lines.push(XG(new THREE.PlaneGeometry(0.12, 5), k * 2.7, 0.025, row, -Math.PI / 2)); } MG(lines, WHITE, G, false);
  const arrows = canvasTex(256, 256, (g) => { g.clearRect(0, 0, 256, 256); g.fillStyle = '#f4f4ee'; g.beginPath(); g.moveTo(128, 20); g.lineTo(200, 110); g.lineTo(150, 110); g.lineTo(150, 236); g.lineTo(106, 236); g.lineTo(106, 110); g.lineTo(56, 110); g.closePath(); g.fill(); });
  for (const [x, z, r] of [[-6, 1, 0], [6, 1, Math.PI], [-12, 11, 0], [12, 11, Math.PI], [0, -9, Math.PI / 2], [-18, 1, 0], [18, 1, Math.PI]]) { const p = add(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: arrows, transparent: true }), x, 0.03, z, G, false); p.rotation.set(-Math.PI / 2, 0, r); }
  // the store
  const S = new THREE.Group(); S.position.set(0, 0, 30); G.add(S); add(box(70, 8, 14), SM('#eceef0', { roughness: 0.5 }), 0, 4, 7, S); add(box(70.4, 1.8, 14.4), GL_('#d8202a'), 0, 7.4, 7, S);
  PL(24, 1.5, MT(canvasTex(1024, 96, (g) => { g.fillStyle = '#d8202a'; g.fillRect(0, 0, 1024, 96); ctx_(g, 'SUPERMARKET', 512, 52, 78, '#ffffff', 'Arial Black'); }), { emissive: '#ffffff', emissiveIntensity: 0.3 }), 0, 7.4, -0.25, Math.PI, 0, S);
  add(box(14, 4.5, 0.2), new THREE.MeshPhysicalMaterial({ color: '#2a3a4a', roughness: 0.05, clearcoat: 1, envMapIntensity: 1.0 }), 0, 2.3, -0.05, S); add(box(14.6, 0.3, 2.4), SM('#d8d8dc'), 0, 4.7, -1.1, S);
  for (const [x, f] of [[-24, '#e83a3a'], [-16, '#f4c43a'], [16, '#6ad83a'], [24, '#e8843a']]) { PL(5, 3.4, MT(canvasTex(256, 192, (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 192); g.fillStyle = f; g.beginPath(); g.arc(128, 90, 56, 0, 7); g.fill(); g.fillStyle = '#3a8a2a'; g.fillRect(124, 20, 10, 30); ctx_(g, 'FRESH', 128, 168, 30, '#2a2a30'); })), x, 3.4, -0.06, Math.PI, 0, S); }
  // trolley bay + trolleys
  const TR = new THREE.Group(); TR.position.set(-12, 0, 22); G.add(TR); add(box(5, 2.2, 0.08), SM('#2a2e36'), 0, 1.1, 1.0, TR); add(box(5, 0.08, 2.4), SM('#d8202a'), 0, 2.2, 0, TR);
  for (let k = 0; k < 6; k++) { const c = add(box(0.6, 0.55, 0.9), new THREE.MeshStandardMaterial({ color: '#c8ccd4', metalness: 0.8, roughness: 0.3, wireframe: false, transparent: true, opacity: 0.85 }), -2 + k * 0.7, 0.75, 0, TR); }
  // lamp posts + trees + static parked cars
  for (let k = -3; k <= 3; k++) for (const z of [-9, 11]) { add(cyl(0.08, 0.1, 8, 8), LAMPM, k * 16, 4, z, G); add(rbox(0.4, 0.15, 1.2, 0.05), LAMPM, k * 16, 8, z, G); }
  return G; })();
const PARKED = []; { const r = R(88); const cols = ['#d8202a', '#1a8a9a', '#f2b81a', '#f4f4f2', '#141418', '#1e3a7a', '#6a7078', '#2a8a4a', '#c8ccd4', '#e8641e', '#6a1426', '#3a5ab8']; const types = ['hatch', 'suv', 'sedan', 'hatch', 'van'];
  let i = 0; for (const row of [-14, -4, 6, 16]) for (let k = -9; k <= 9; k++) { if (r() < 0.3 || (Math.abs(k) < 2 && row === 6)) continue; const name = 'park' + i++; const v = mkV(name, types[Math.floor(r() * 5)], cols[Math.floor(r() * cols.length)], 'PK' + (10 + i) + ' ' + ['ABC', 'XYZ', 'MKT', 'SHP'][i % 4]); v.visible = true; v.position.set(PLX + k * 2.7 + 1.35, 0, row + (r() < 0.5 ? 0.3 : -0.3)); v.rotation.y = (row === -4 || row === 16 ? -1 : 1) * Math.PI / 2; v.userData.parked = true; PARKED.push(v); } }

// ---------------- engineer's office (OFX): city model on a big table, framed map ----------------
const OFFICE = (() => { const G = new THREE.Group(); G.position.set(OFX, 0, 0); scene.add(G); const wall = SM('#f0e6d0', { roughness: 0.8 }), wood = pbr('fine_grained_wood', [2, 1], { color: '#b8784a' });
  add(box(12, 0.1, 10), pbr('wood_floor_worn', [5, 4], { color: '#9a6a44' }), 0, -0.05, 0, G); add(box(12, 3.6, 0.15), wall, 0, 1.8, 4, G); for (const s of [-1, 1]) add(box(0.15, 3.6, 10), wall, s * 6, 1.8, 0, G); add(box(12, 0.1, 10), SM('#f8f4ea'), 0, 3.6, 0, G);
  add(box(12, 0.12, 0.2), SM('#f8f4ea'), 0, 0.06, 3.9, G); add(box(12, 0.1, 0.12), SM('#f8f4ea'), 0, 2.4, 3.9, G);
  // framed city map
  add(box(2.6, 1.8, 0.08), SM('#6a3a1e'), 0.6, 2.3, 3.88, G); PL(2.4, 1.6, MT(canvasTex(512, 340, (g) => { g.fillStyle = '#e8e0c8'; g.fillRect(0, 0, 512, 340); const r = R(4); for (let i = 0; i < 160; i++) { g.fillStyle = ['#c86a4a', '#d88a5a', '#b8584a'][i % 3]; g.fillRect(r() * 512, r() * 340, 14 + r() * 20, 10 + r() * 14); } g.strokeStyle = '#5a5a62'; g.lineWidth = 14; g.beginPath(); g.moveTo(0, 170); g.lineTo(512, 170); g.moveTo(256, 0); g.lineTo(256, 340); g.stroke(); g.strokeStyle = '#d8202a'; g.lineWidth = 5; g.beginPath(); g.arc(256, 170, 30, 0, 7); g.stroke(); g.strokeStyle = '#3a9ad8'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 300); g.bezierCurveTo(150, 260, 350, 320, 512, 280); g.stroke(); })), 0.6, 2.3, 3.83, Math.PI, 0, G);
  // big model table with a miniature junction (buildings + crossroads)
  add(rbox(3.6, 0.1, 2.4, 0.03), wood, 0, 0.95, 0.6, G); for (const [x, z] of [[-1.7, -0.5], [1.7, -0.5], [-1.7, 1.7], [1.7, 1.7]]) add(box(0.1, 0.9, 0.1), wood, x, 0.45, z, G);
  add(box(3.3, 0.02, 2.1), SM('#9a9890'), 0, 1.01, 0.6, G); add(box(3.3, 0.022, 0.24), ROADM, 0, 1.012, 0.6, G); add(box(0.24, 0.022, 2.1), ROADM, 0, 1.012, 0.6, G);
  { const r = R(31); const minis = { r: [], y: [], s: [] }; for (let i = 0; i < 46; i++) { let x = (r() - 0.5) * 3.1, z = 0.6 + (r() - 0.5) * 1.9; if (Math.abs(x) < 0.25 || Math.abs(z - 0.6) < 0.25) continue; const h = 0.1 + r() * 0.22; minis[['r', 'y', 's'][i % 3]].push(XG(box(0.16 + r() * 0.1, h, 0.16 + r() * 0.1), x, 1.02 + h / 2, z)); }
    MG(minis.r, BRK_R, G); MG(minis.y, BRK_Y, G); MG(minis.s, STUCCO, G); const rf = []; for (let i = 0; i < 20; i++) rf.push(XG(new THREE.ConeGeometry(0.1, 0.08, 4), (r() - 0.5) * 3, 1.3, 0.6 + (r() - 0.5) * 1.8, 0, 0.785, 0)); }
  // desk, chair, lamp, plans, mug, plant, shelf of binders
  add(rbox(1.8, 0.08, 0.8, 0.02), wood, -3.8, 0.78, 2.8, G); add(box(1.7, 0.75, 0.05), wood, -3.8, 0.38, 3.15, G); const rolls = []; for (let k = 0; k < 4; k++) add(cyl(0.05, 0.05, 0.7, 10), SM('#f4f0e0'), -3.9 + k * 0.12, 0.86, 2.7, G).rotation.z = Math.PI / 2;
  for (let k = 0; k < 10; k++) add(box(0.12, 0.38, 0.32), SM(['#2a4a9a', '#c8282a', '#2a8a5a', '#e8b820'][k % 4]), 3.0 + k * 0.14, 1.75, 3.7, G); add(box(1.8, 0.04, 0.4), wood, 3.6, 1.54, 3.7, G);
  add(cyl(0.22, 0.17, 0.4, 14), GL_('#c8582a'), 4.8, 0.2, 2.8, G); for (let k = 0; k < 6; k++) { const lf = add(new THREE.SphereGeometry(0.2, 10, 8), SM('#3a8a3a'), 4.8 + Math.cos(k) * 0.18, 0.62 + (k % 3) * 0.14, 2.8 + Math.sin(k) * 0.18, G); lf.scale.set(1, 1.6, 0.5); }
  // window with London skyline
  PL(2.4, 1.8, new THREE.MeshBasicMaterial({ map: canvasTex(512, 384, (g) => { const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#6ab0ec'); gr.addColorStop(1, '#d8ecff'); g.fillStyle = gr; g.fillRect(0, 0, 512, 384); const r = R(7); for (let i = 0; i < 18; i++) { const x = i * 30, h = 80 + r() * 200; g.fillStyle = ['#8aa8c8', '#9ab8d8', '#c8b098', '#b89878'][i % 4]; g.fillRect(x, 384 - h, 26 + r() * 10, h); } g.fillStyle = '#f8f6f0'; g.fillRect(250, 0, 12, 384); g.fillRect(0, 186, 512, 12); }) }), -5.9, 2.0, 0.8, Math.PI / 2, 0, G);
  return G; })();
const lampO = lamp(OFX, 3.2, 0.6, '#fff0d0', 4, 9, 0.5); lampO.userData.zone = 'office';

// ---------------- chart board: CRASHES BEFORE / NOW ----------------
const CHART = (() => { const G = new THREE.Group(); scene.add(G); G.visible = false; add(box(2.6, 1.9, 0.08), SM('#1e3a8a'), 0, 1.9, 0, G); for (const x of [-1.0, 1.0]) add(cyl(0.05, 0.05, 1.4, 8), SM('#b8b8c0', { metalness: 0.7 }), x, 0.7, 0, G);
  const [c, g] = cv(1024, 720); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; PL(2.4, 1.7, MT(t, { roughness: 0.4 }), 0, 1.9, -0.045, Math.PI, 0, G); G.userData = { g, t, k: -1 }; return G; })();
const carIcon = (g, x, y, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(x - 34, y - 8, 68, 22, 8); g.fill(); g.beginPath(); g.roundRect(x - 20, y - 24, 40, 20, 8); g.fill(); g.fillStyle = '#141414'; g.beginPath(); g.arc(x - 20, y + 15, 9, 0, 7); g.arc(x + 20, y + 15, 9, 0, 7); g.fill(); };
const drawChart = (k) => { const U = CHART.userData; const q = Math.round(k * 20) / 20; if (U.k === q) return; U.k = q; const g = U.g; g.fillStyle = '#f8f8f4'; g.fillRect(0, 0, 1024, 720); g.fillStyle = '#1e3a8a'; g.fillRect(0, 0, 1024, 120); ctx_(g, 'CRASHES PER YEAR', 512, 64, 70, '#ffffff');
  ctx_(g, 'BEFORE', 60, 220, 52, '#1a1a1a', 'Arial Black', 'left'); for (let i = 0; i < 8; i++) carIcon(g, 110 + i * 110, 320, '#d8202a'); ctx_(g, 'NOW', 60, 470, 52, '#1a1a1a', 'Arial Black', 'left'); const n = Math.round(4 * Math.min(1, k * 1.3)); for (let i = 0; i < n; i++) carIcon(g, 110 + i * 110, 570, '#2aa84a');
  if (k > 0.8) { g.save(); g.translate(800, 560); g.rotate(-0.15); g.strokeStyle = '#2aa84a'; g.lineWidth = 10; g.strokeRect(-150, -60, 300, 120); ctx_(g, '-50%', 0, 6, 96, '#2aa84a'); g.restore(); } U.t.needsUpdate = true; };

// ---------------- golden-hour sky dome ----------------
const GSKY = new THREE.Mesh(new THREE.SphereGeometry(1300, 48, 24), new THREE.MeshBasicMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, map: (() => { const [c, g] = cv(1024, 1024); const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, '#3a5ab8'); gr.addColorStop(0.3, '#8a7ac8'); gr.addColorStop(0.44, '#f8a0a0'); gr.addColorStop(0.5, '#ffd090'); gr.addColorStop(0.52, '#c8a080'); gr.addColorStop(1, '#5a4a4a'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  const r = R(12); for (let i = 0; i < 26; i++) { const x = r() * 1024, y = 220 + r() * 260, w = 80 + r() * 160; for (let k = 0; k < 6; k++) { const gg = g.createRadialGradient(x + k * w * 0.18, y - Math.sin(k) * 12, 0, x + k * w * 0.18, y, w * 0.3); gg.addColorStop(0, 'rgba(255,214,200,.75)'); gg.addColorStop(1, 'rgba(255,190,190,0)'); g.fillStyle = gg; g.fillRect(x - w, y - w, w * 3, w * 2); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })() }));
GSKY.userData.ndSkip = true; GSKY.renderOrder = -2; GSKY.visible = false; scene.add(GSKY);
const LSUNG = glow(0, 0, 0, 260, '255,220,150', 0.9); LSUNG.userData.zone = 'fx'; LSUNG.visible = false;

// ---------------- presets ----------------
Object.assign(PRESET, {
  ssday: { sky: true, cardTint: '#ffffff', vig: 0.16, hemi: ['#eef4ff', '#8a8478', 1.15], key: ['#fff4e4', 2.9], fog: ['#cfe0ff', 0.0], sun: [-0.5, 0.7, -0.5], expo: 1.0, sat: 1.15, env: ENV.snow, bloomK: 0.16, thr: 1.35, zones: ['city'] },
  ssgold: { sky: true, gsky: true, cardTint: '#fff2e4', vig: 0.2, hemi: ['#ffd8c0', '#6a4a5a', 1.05], key: ['#ffb878', 3.2], fog: ['#f8c8a0', 0.0], sun: [-0.85, 0.28, -0.45], expo: 1.02, sat: 1.18, env: ENV.snow, bloomK: 0.26, thr: 1.15, zones: ['city'] },
  ssoffice: { sky: false, cardTint: '#fff8f0', vig: 0.18, hemi: ['#fff4e4', '#8a6a4a', 1.25], key: ['#fff0d8', 1.6], fog: ['#f4e6c4', 0.0], sun: [0.3, 0.9, -0.6], expo: 1.05, sat: 1.12, env: ENV.snow, bloomK: 0.18, thr: 1.3, zones: ['office'] },
});

// ---------------- per-frame update ----------------
const cityUpdate = (S, t) => { const C = S.ss || {}; const L = PRESET[S.preset || 'snow'];
  // golden sky override
  GSKY.visible = !!L.gsky; LSUNG.visible = !!L.gsky; if (L.gsky) { GSKY.position.copy(camera.position); if (typeof SKYR !== 'undefined') SKYR.visible = false; SKY.visible = false; const sd = new THREE.Vector3(...L.sun).normalize(); LSUNG.position.copy(camera.position).addScaledVector(sd, 900); LSUNG.quaternion.copy(camera.quaternion); }
  // junction state: old furniture (0..1 removal progress per family) and the new square
  const sig = C.sigOff ?? 0, sgn = C.signsOff ?? 0, crb = C.curbsOff ?? 0, mk = C.marksOff ?? 0, sq = C.square ?? 0;
  for (const s of SIGNALS) { s.G.visible = sig < 1; s.G.position.y = 0.15 + sig * 6; s.G.rotation.z = sig * 2.5; const st = C.light || 'r'; for (const k of ['r', 'a', 'g']) s.L[k].color.set(LAMPC[k][st === k ? 1 : 0]); }
  SIGNS.forEach((G, i) => { const k = Math.max(0, Math.min(1, sgn * 1.4 - (i % 6) * 0.07)); G.visible = k < 0.98; const b = G.userData.base; G.position.set(b.x + Math.sin(i) * k * 4, b.y + k * 14 + Math.sin(k * 3) * 2, b.z + Math.cos(i * 1.7) * k * 4); G.rotation.set(k * 6 * Math.sin(i), G.userData.r0 + k * 8, k * 5); });
  CURBS.forEach((G, i) => { G.position.y = crb * (3 + i) * (1 - crb) * 4; G.visible = crb < 0.96; });
  MARK.visible = mk < 0.5; OLD.children.forEach((c) => { if (c.isMesh && c.material === ROADM) c.visible = sq < 0.6; });
  SQUARE.visible = sq > 0; SQUARE.scale.setScalar(Math.max(0.01, sq) * 70); ISLAND.visible = sq > 0.55; ISLAND.scale.setScalar(Math.min(1, Math.max(0.01, (sq - 0.55) / 0.3)));
  RINGFX.visible = sq > 0 && sq < 1; if (RINGFX.visible) { RINGFX.scale.setScalar(sq * 70); RINGFX.material.opacity = 1 - sq; }
  // vehicles
  vlist.forEach((v) => { if (!v.userData.parked) v.visible = false; }); for (const c of S.cars || []) { const v = VEH[c.name]; if (!v) continue; v.visible = true; v.position.set(c.x, c.y || 0, c.z); v.rotation.set(c.roll || 0, c.ry || 0, c.pitch || 0); const sp = c.spin ?? 0; v.userData.W.forEach((w) => { if (w.isK) w.children[0].rotation.x = w.sgn * sp / v.userData.wr; else w.children[0].rotation.z = -sp / v.userData.wr; }); if (v.userData.glass) v.userData.glass.opacity = c.clear ? 0.45 : 0.9; }
  // chart
  FALLEN.visible = !!C.fallen; if (C.fallen) { FALLEN.rotation.z = (Math.PI / 2 - 0.08) * Math.min(1, C.fallen); FALLEN.position.y = 0.15 + 0.17 * Math.min(1, C.fallen); }
  CHART.visible = !!C.chart; if (C.chart) { CHART.position.set(...C.chart.p); CHART.rotation.y = C.chart.ry || 0; drawChart(C.chart.k ?? 1); } };
