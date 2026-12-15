// ===== TITANIC DREAM: the ship, night North Atlantic, iceberg, deck sets, wheelhouse, corridor, bedroom =====
const TIX = 150000, TIN = 153000; // ship x, interiors x
const tiT = (w, h, fn, rx = 1, ry = 1) => { const [c, g] = cv(w, h); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
const tiR = (s) => { let x = Math.sin(s * 91.7) * 43758.5; return () => { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }; };
const tiSkip = (m) => { m.userData.ndSkip = true; return m; };
const TWHITE = toon('#f4f2ea'), TBLK = toon('#16161a'), TBUFF = toon('#d8963a'), TWOOD = toon('#9a6a3e'), TBRASS = new THREE.MeshStandardMaterial({ color: '#d8a84a', roughness: 0.25, metalness: 1, envMapIntensity: 1.4 }), TRAIL = toon('#f8f8f4');
const TDECK = (rx, ry) => toonMap(tiT(512, 512, (g, W, H) => { g.fillStyle = '#c89a62'; g.fillRect(0, 0, W, H); const r = tiR(3); for (let y = 0; y < H; y += 32) { for (let x = -((y / 32) % 4) * 60; x < W; x += 240) { g.fillStyle = `hsl(30,${38 + r() * 10}%,${50 + r() * 10}%)`; g.fillRect(x, y + 2, 236, 28); } g.fillStyle = '#3a2614'; g.fillRect(0, y, W, 3); } }, rx, ry));
// ---------- hull ----------
const TSL = 160, TBEAM = 9;
const tiW = (x) => { if (x > 30) return TBEAM * Math.sqrt(Math.max(0, 1 - Math.pow((x - 30) / 50, 1.8))); if (x < -58) return TBEAM * Math.sqrt(Math.max(0, 1 - Math.pow((-58 - x) / 22, 2))); return TBEAM; };
const tiTop = (x) => 14 + 0.00028 * x * x + (x > 58 ? (x - 58) * 0.06 : 0);
const TSHIP = new THREE.Group(); TSHIP.position.set(TIX, 0, 0); scene.add(TSHIP);
const TIHULLT = (() => { const W = 4096, H = 512; const mk = (lit) => tiT(W, H, (g) => { const py = (y) => H - (y + 9) / 25 * H;
  if (!lit) { g.fillStyle = '#7a1c16'; g.fillRect(0, py(0), W, H); g.fillStyle = '#141418'; g.fillRect(0, 0, W, py(0)); g.fillStyle = '#d8b040'; g.fillRect(0, py(13.2), W, 3); g.fillStyle = '#f2f0e8'; g.fillRect(0, py(16), W, py(13.6) - py(16)); g.fillStyle = '#e8e4dc'; g.fillRect(0, py(0) - 2, W, 4);
    g.strokeStyle = 'rgba(255,255,255,0.05)'; for (let x = 0; x < W; x += 40) { g.beginPath(); g.moveTo(x, py(13)); g.lineTo(x, py(0)); g.stroke(); } } else { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  const r = tiR(lit ? 7 : 7); for (const [yy, k] of [[4.5, 0.55], [7.2, 0.6], [9.8, 0.65], [12.2, 0.7]]) for (let x = 120; x < W - 120; x += 26) { const on = r() < k; const yv = py(yy); if (lit && !on) continue; g.fillStyle = lit ? (r() < 0.2 ? '#ffd890' : '#ffe8b0') : (on ? '#ffe0a0' : '#2a2a30'); g.beginPath(); g.arc(x, yv, 5, 0, 7); g.fill(); } });
  return [mk(false), mk(true)]; })();
const tiHull = () => { const N = 120, sec = (w, top) => [[-w, top], [-w, -6], [-0.82 * w, -8.2], [0, -8.8], [0.82 * w, -8.2], [w, -6], [w, top]];
  const pos = [], uv = [], idx = []; const M = 7; for (let i = 0; i <= N; i++) { const x = -80 + i / N * 160, w = Math.max(0.05, tiW(x)), top = tiTop(x); const s = sec(w, top); for (let j = 0; j < M; j++) { pos.push(x, s[j][1], s[j][0]); uv.push((x + 80) / 160, (s[j][1] + 9) / 25); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = a + M, c = a + 1, d = b + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
{ const hm = new THREE.MeshToonMaterial({ map: TIHULLT[0], gradientMap: TG, emissive: '#ffffff', emissiveMap: TIHULLT[1], emissiveIntensity: 1.4, side: THREE.DoubleSide }); add(tiHull(), hm, 0, 0, 0, TSHIP);
  // deck surface following the sheer
  const sh = new THREE.Shape(); const P = []; for (let i = 0; i <= 80; i++) { const x = -80 + i * 2; P.push([x, tiW(x)]); } sh.moveTo(P[0][0], -P[0][1]); P.forEach(([x, w]) => sh.lineTo(x, -w)); P.slice().reverse().forEach(([x, w]) => sh.lineTo(x, w));
  const dg = new THREE.ShapeGeometry(sh, 4); dg.rotateX(-Math.PI / 2); { const p = dg.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, tiTop(p.getX(i)) + 0.02); dg.computeVertexNormals(); const uvs = dg.attributes.uv; for (let i = 0; i < p.count; i++) uvs.setXY(i, p.getX(i) / 4, p.getZ(i) / 4); }
  add(dg, TDECK(1, 1), 0, 0, 0, TSHIP, false);
  // bow name plates
  const nameT = tiT(1024, 160, (g, W, H) => { g.clearRect(0, 0, W, H); g.font = '900 120px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e8c860'; g.fillText('T I T A N I C', W / 2, H / 2 + 6); });
  for (const s of [-1, 1]) { const x = 66, w = tiW(x); const m = add(new THREE.PlaneGeometry(9, 1.4), new THREE.MeshBasicMaterial({ map: nameT, transparent: true, depthWrite: false }), x, tiTop(x) - 2.4, s * (tiW(x - 4.6) + 0.1), TSHIP, false); m.rotation.y = s > 0 ? 0 : Math.PI; tiSkip(m); }
  // railings along the deck edge
  const posts = [], rails = [[], []]; for (let x = -78; x <= 79; x += 1.4) { const w = tiW(x); if (w < 0.4) continue; for (const s of [-1, 1]) posts.push([x, tiTop(x), s * (w - 0.08)]); }
  const PI = new THREE.InstancedMesh(cyl(0.035, 0.035, 1.1, 6), TRAIL, posts.length); const m4 = new THREE.Matrix4(); posts.forEach((p, i) => { m4.makeTranslation(p[0], p[1] + 0.55, p[2]); PI.setMatrixAt(i, m4); }); PI.castShadow = true; TSHIP.add(PI);
  for (const s of [-1, 1]) for (const hh of [1.1, 0.6]) { const pts = []; for (let x = -78; x <= 79.5; x += 1) { const w = tiW(x); pts.push(new THREE.Vector3(x, tiTop(x) + hh, s * Math.max(0.05, w - 0.08))); } add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.045, 6), TRAIL, 0, 0, 0, TSHIP); } }
// ---------- superstructure (white decks with lit windows) ----------
const TWIN = (n, lit = 0.7) => { const W = 1024, H = 128; const r = tiR(n); const base = tiT(W, H, (g) => { g.fillStyle = '#f2f0e8'; g.fillRect(0, 0, W, H); g.fillStyle = '#d8d4c8'; g.fillRect(0, H - 10, W, 10); for (let x = 16; x < W; x += 48) { g.fillStyle = r() < lit ? '#ffe2a0' : '#2c3038'; g.fillRect(x, 34, 28, 48); g.strokeStyle = '#8a8478'; g.lineWidth = 3; g.strokeRect(x, 34, 28, 48); } }); const r2 = tiR(n);
  const em = tiT(W, H, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); for (let x = 16; x < W; x += 48) { if (r2() < lit) { g.fillStyle = '#ffd890'; g.fillRect(x, 34, 28, 48); } } }); return [base, em]; };
const tiHouse = (x0, x1, w, y, h, seed, parent = TSHIP) => { const L = x1 - x0, [b, e] = TWIN(seed); b.repeat.set(L / 20, 1); e.repeat.set(L / 20, 1); const sideM = new THREE.MeshToonMaterial({ map: b, gradientMap: TG, emissive: '#ffffff', emissiveMap: e, emissiveIntensity: 1.3 });
  const [b2, e2] = TWIN(seed + 3); b2.repeat.set(w * 2 / 20, 1); e2.repeat.set(w * 2 / 20, 1); const endM = new THREE.MeshToonMaterial({ map: b2, gradientMap: TG, emissive: '#ffffff', emissiveMap: e2, emissiveIntensity: 1.3 });
  const m = add(box(L, h, w * 2), [endM, endM, TWHITE, TWHITE, sideM, sideM], (x0 + x1) / 2, y + h / 2, 0, parent); add(box(L + 0.6, 0.25, w * 2 + 0.6), TWHITE, (x0 + x1) / 2, y + h + 0.12, 0, parent); return m; };
tiHouse(-56, 52, 7.4, 14.3, 3.2, 11); tiHouse(-50, 48, 6.6, 17.6, 2.8, 21); // A + B decks
{ const top = 20.65; const bd = add(new THREE.PlaneGeometry(100, 16), TDECK(25, 4), -3, top + 0.01, 0, TSHIP, false); bd.rotation.x = -Math.PI / 2; } // boat deck planks (on top of B)
// boat deck: officers' quarters + wheelhouse + raised roofs
tiHouse(30, 48, 4.2, 20.7, 2.6, 31); tiHouse(-20, 10, 3.6, 20.7, 2.4, 41); tiHouse(-46, -30, 3.6, 20.7, 2.4, 51);
{ const WH = new THREE.Group(); WH.position.set(48.6, 20.7, 0); TSHIP.add(WH); add(box(2.4, 2.8, 9), TWHITE, 0, 1.4, 0, WH); const wl = tiT(512, 64, (g) => { g.fillStyle = '#f2f0e8'; g.fillRect(0, 0, 512, 64); for (let x = 8; x < 512; x += 42) { g.fillStyle = '#ffe2a0'; g.fillRect(x, 10, 32, 34); } });
  const wf = add(new THREE.PlaneGeometry(9, 1.2), new THREE.MeshBasicMaterial({ map: wl }), 1.22, 1.9, 0, WH, false); wf.rotation.y = Math.PI / 2; for (const s of [-1, 1]) add(box(3.2, 0.2, 1.8), TWHITE, -0.2, 2.6, s * 5.2, WH); // bridge wings
  add(box(2.8, 0.18, 9.6), TWHITE, -0.1, 2.9, 0, WH); }
// funnels
const TFUN = []; for (const [i, x] of [[0, 34], [1, 14], [2, -6], [3, -26]].map(([i, x]) => [i, x])) { const G = new THREE.Group(); G.position.set(x, 20.7, 0); G.rotation.z = 0.12; TSHIP.add(G); const f = add(cyl(2.6, 2.6, 18, 28), TBUFF, 0, 9, 0, G); f.scale.z = 0.72; const tp = add(cyl(2.66, 2.66, 3.6, 28), TBLK, 0, 16.4, 0, G); tp.scale.z = 0.72; add(new THREE.TorusGeometry(2.62, 0.12, 6, 28), TBLK, 0, 4, 0, G).rotation.x = Math.PI / 2; for (const s of [-1, 1]) add(cyl(0.16, 0.16, 2.2, 8), TBUFF, s * 1.6, 18.6, 0, G); TFUN.push(G); }
// masts, crow's nest, rigging
const TMAST = (x, h) => { add(cyl(0.38, 0.5, h, 12), toon('#c8a46a'), x, tiTop(x) + h / 2, 0, TSHIP); return tiTop(x) + h; };
const FMT = TMAST(60, 30); TMAST(-62, 28); const NESTY = tiTop(60) + 15.5;
{ const n = add(cyl(1.0, 0.9, 1.3, 20, 1, true), new THREE.MeshToonMaterial({ color: '#f4f2ea', gradientMap: TG, side: THREE.DoubleSide }), 60, NESTY, 0, TSHIP); add(cyl(1.0, 1.0, 0.1, 20), TWOOD, 60, NESTY - 0.6, 0, TSHIP); const bl = add(new THREE.SphereGeometry(0.22, 12, 8, 0, Math.PI * 2, 0, 1.6), TBRASS, 60.7, NESTY + 1.0, 0.6, TSHIP); }
{ const wire = (a, b) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); const m = add(cyl(0.035, 0.035, L, 4), TBLK, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, TSHIP, false); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z); wire(V(60, FMT, 0), V(-62, tiTop(-62) + 28, 0)); for (const s of [-1, 1]) { wire(V(60, FMT - 2, 0), V(56, tiTop(56) + 0.5, s * 8.5)); wire(V(60, FMT - 2, 0), V(78, tiTop(78), 0)); wire(V(-62, tiTop(-62) + 26, 0), V(-58, tiTop(-58) + 0.5, s * 8.5)); } }
// lifeboats on davits (boat deck edges)
const TBOAT = (() => { const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10; pts.push(new THREE.Vector2(0.95 * Math.sin(a * Math.PI / 2) + 0.05, -0.75 + a * 0.75)); } const g = new THREE.LatheGeometry(pts, 20); g.scale(4.0, 1, 1); return g; })();
const tiLifeboat = (parent, x, y, z, ry = 0) => { const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; parent.add(G); const h = add(TBOAT, TWHITE, 0, 0, 0, G); add(new THREE.TorusGeometry(1, 0.06, 6, 24), TWOOD, 0, 0, 0, G).scale.set(4.0, 1, 1); G.children[1].rotation.x = Math.PI / 2; add(box(7.0, 0.06, 1.7), TWOOD, 0, -0.25, 0, G); for (const k of [-2, 0, 2]) add(box(0.25, 0.08, 1.8), TWOOD, k, -0.1, 0, G); return G; };
const TBOATS = []; for (const s of [-1, 1]) for (let k = 0; k < 7; k++) { const x = 44 - k * 9 - (k > 3 ? 18 : 0); const G = tiLifeboat(TSHIP, x, 22.6, s * 6.0); TBOATS.push(G); for (const dx of [-3.2, 3.2]) { const dv = add(new THREE.TorusGeometry(1.0, 0.09, 6, 12, Math.PI * 0.6), TBLK, x + dx, 22.0, s * 6.6, TSHIP); dv.rotation.set(0, 0, 0); dv.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; } }
// deck furniture: benches, vents, lamps, capstans, cranes, hatches
{ const ben = (x, y, z, ry) => { const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; TSHIP.add(G); for (let k = 0; k < 4; k++) add(box(2.0, 0.05, 0.1), TWOOD, 0, 0.45 + (k < 2 ? 0 : 0.1 + (k - 2) * 0.18), k < 2 ? k * 0.14 - 0.07 : -0.16, G); for (const sx of [-0.9, 0.9]) add(box(0.06, 0.9, 0.4), TBLK, sx, 0.45, -0.05, G); };
  for (let x = -40; x < 40; x += 10) for (const s of [-1, 1]) ben(x + 3, 20.7, s * 4.0, s > 0 ? Math.PI : 0);
  const vent = (x, y, z, ry, h = 2.2) => { const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; TSHIP.add(G); add(cyl(0.35, 0.35, h, 14), TWHITE, 0, h / 2, 0, G); const c = add(new THREE.TorusGeometry(0.45, 0.28, 10, 18, Math.PI), TWHITE, 0, h, 0.2, G); c.rotation.y = Math.PI / 2; add(new THREE.CircleGeometry(0.45, 16), TBLK, 0, h + 0.05, 0.62, G, false); };
  for (const [x, z] of [[24, 2.6], [24, -2.6], [4, 2.8], [-14, -2.8], [-36, 2.6], [40, -3]]) vent(x, 20.7, z, z > 0 ? 0.4 : -0.4);
  const cap = (x, z) => { const y = tiTop(x); add(cyl(0.45, 0.55, 0.7, 16), toon('#e8c040'), x, y + 0.35, z, TSHIP); add(cyl(0.55, 0.55, 0.12, 16), toon('#e8c040'), x, y + 0.72, z, TSHIP); };
  for (const [x, z] of [[70, 2.5], [70, -2.5], [74, 0], [64, 3.8], [64, -3.8]]) cap(x, z);
  for (const x of [56, 64]) { add(box(4, 0.8, 5), toon('#6a4a2e'), x, tiTop(x) + 0.4, 0, TSHIP); } // hatches
  for (const x of [52, 68]) { const y = tiTop(x); add(cyl(0.3, 0.4, 5, 10), TBLK, x, y + 2.5, 3.2, TSHIP); const bm = add(cyl(0.12, 0.12, 6, 8), TBLK, x - 2, y + 4.4, 3.2, TSHIP); bm.rotation.z = 1.1; }
  for (let x = -44; x <= 44; x += 11) for (const s of [-1, 1]) { add(cyl(0.05, 0.06, 2.6, 8), TBLK, x, 20.7 + 1.3, s * 6.7, TSHIP); ZONE = 'ti'; glow(TIX + x, 23.4, s * 6.7, 1.4, '255,210,150', 0.8); } }
// ---------- ocean + night sky ----------
const TSEA = (() => { const g = new THREE.PlaneGeometry(1600, 1600, 180, 180); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#0e1e34', roughness: 0.22, metalness: 0.15, envMapIntensity: 1.2, flatShading: false })); m.receiveShadow = true; m.visible = false; scene.add(m); m.userData.base = Float32Array.from(g.attributes.position.array); return m; })();
const TSKYM = (() => { const W = 2048, H = 1024; const t = tiT(W, H, (g) => { const gr = g.createLinearGradient(0, 0, 0, H / 2); gr.addColorStop(0, '#050914'); gr.addColorStop(0.55, '#0e1a34'); gr.addColorStop(1, '#2a3a5a'); g.fillStyle = gr; g.fillRect(0, 0, W, H / 2); g.fillStyle = '#0a1424'; g.fillRect(0, H / 2, W, H / 2);
  const r = tiR(77); for (let i = 0; i < 1600; i++) { const y = Math.pow(r(), 1.6) * H * 0.48; g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.7})`; const s = r() < 0.06 ? 2.4 : 1.2; g.fillRect(r() * W, y, s, s); }
  for (let i = 0; i < 70; i++) { const x = r() * W, y = H * (0.18 + r() * 0.3), w = 120 + r() * 380, h = 14 + r() * 40; const cg = g.createRadialGradient(x, y, 0, x, y, w / 2); cg.addColorStop(0, 'rgba(120,140,180,0.22)'); cg.addColorStop(1, 'rgba(120,140,180,0)'); g.fillStyle = cg; g.save(); g.translate(x, y); g.scale(1, h / w); g.beginPath(); g.arc(0, 0, w / 2, 0, 7); g.fill(); g.restore(); } });
  const m = new THREE.Mesh(new THREE.SphereGeometry(1400, 48, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, depthWrite: false, fog: false })); tiSkip(m); m.renderOrder = -2; m.visible = false; scene.add(m); return m; })();
// ---------- iceberg ----------
const TBERG = (() => { const g = new THREE.IcosahedronGeometry(1, 4); const p = g.attributes.position, r = tiR(5); const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = 0.75 + 0.35 * Math.sin(v.x * 3.1 + 1) * Math.cos(v.z * 2.7) + 0.18 * Math.sin(v.y * 7 + v.x * 5) + (v.y > 0 ? 0.25 * Math.max(0, Math.sin(v.x * 2.2 + v.z * 1.4)) : 0); v.multiplyScalar(n); if (v.y > 0) v.y *= 1.3 + 0.5 * Math.max(0, Math.cos(v.x * 1.7)); p.setXYZ(i, v.x, v.y, v.z); }
  const ng = g.toNonIndexed(); ng.computeVertexNormals(); const G = new THREE.Group(); scene.add(G); G.visible = false;
  const m = new THREE.Mesh(ng, new THREE.MeshStandardMaterial({ color: '#e4f0fb', roughness: 0.35, metalness: 0, flatShading: true, emissive: '#3a5a7a', emissiveIntensity: 0.35, envMapIntensity: 1.3 })); m.castShadow = true; m.receiveShadow = true; m.scale.set(48, 42, 36); m.position.y = -6; G.add(m);
  const m2 = new THREE.Mesh(ng, new THREE.MeshStandardMaterial({ color: '#cfe4f4', roughness: 0.4, flatShading: true, emissive: '#2a4a6a', emissiveIntensity: 0.3 })); m2.scale.set(26, 28, 22); m2.position.set(36, -4, 12); m2.rotation.y = 1.3; G.add(m2); const m3 = m2.clone(); m3.scale.set(22, 20, 18); m3.position.set(-34, -4, -6); m3.rotation.y = 2.4; G.add(m3); return G; })();
// ---------- people in the water, floating debris ----------
// (rigs are placed by the shots)
// ---------- interiors ----------
ZONE = 'tiwh';
const TIWH = new THREE.Group(); TIWH.position.set(TIN, 0, 0); scene.add(TIWH); // wheelhouse: 10 x 6 room, windows look +z
{ const G = TIWH; const panel = toonMap(tiT(512, 256, (g, W, H) => { g.fillStyle = '#7a4a26'; g.fillRect(0, 0, W, H); g.strokeStyle = '#4a2a14'; g.lineWidth = 6; for (let x = 0; x < W; x += 128) { g.strokeRect(x + 10, 20, 108, H - 40); } g.fillStyle = 'rgba(255,220,160,0.12)'; for (let x = 0; x < W; x += 128) g.fillRect(x + 16, 26, 20, H - 52); }, 4, 1));
  const fl = add(new THREE.PlaneGeometry(12, 8), TDECK(3, 2), 0, 0, 0, G, false); fl.rotation.x = -Math.PI / 2;
  const back = add(new THREE.PlaneGeometry(12, 1.2), panel, 0, 0.6, -4, G); add(new THREE.PlaneGeometry(12, 2.2), TWHITE, 0, 2.3, -4, G); add(new THREE.PlaneGeometry(12, 3.4), TWHITE, 0, 1.7, -4.01, G);
  for (const s of [-1, 1]) { const w = add(new THREE.PlaneGeometry(8, 3.4), TWHITE, s * 6, 1.7, 0, G); w.rotation.y = -s * Math.PI / 2; const p = add(new THREE.PlaneGeometry(8, 1.2), panel, s * 5.99, 0.6, 0, G); p.rotation.y = -s * Math.PI / 2; }
  const ce = add(new THREE.PlaneGeometry(12, 8), toon('#f0ece0'), 0, 3.4, 0, G, false); ce.rotation.x = Math.PI / 2; for (let x = -5; x <= 5; x += 2) add(box(0.14, 0.18, 8), toon('#e4dccc'), x, 3.3, 0, G);
  // front wall with windows (+z), window panes show the night sea
  const frontT = tiT(1024, 256, (g, W, H) => { g.fillStyle = '#f2f0e8'; g.fillRect(0, 0, W, H); for (let x = 30; x < W - 60; x += 140) { g.clearRect(x, 60, 110, 130); g.strokeStyle = '#3a2a1a'; g.lineWidth = 8; g.strokeRect(x, 60, 110, 130); } g.fillStyle = '#7a4a26'; g.fillRect(0, 200, W, 56); });
  add(new THREE.PlaneGeometry(12, 3.4), new THREE.MeshToonMaterial({ map: frontT, gradientMap: TG, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), 0, 1.7, 4, G).rotation.y = Math.PI;
  // ship wheel on a brass pedestal
  const WHL = new THREE.Group(); WHL.position.set(0, 1.35, 1.6); G.add(WHL); add(cyl(0.12, 0.18, 1.2, 14), TBRASS, 0, -0.75, -0.25, WHL); add(box(0.5, 0.5, 0.5), TBRASS, 0, -0.3, -0.25, WHL);
  const rim = add(new THREE.TorusGeometry(0.55, 0.05, 10, 32), TWOOD, 0, 0, 0, WHL); add(new THREE.TorusGeometry(0.42, 0.025, 8, 32), TBRASS, 0, 0, 0.01, WHL); add(cyl(0.1, 0.1, 0.16, 14), TBRASS, 0, 0, 0, WHL).rotation.x = Math.PI / 2;
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; const sp = add(cyl(0.025, 0.035, 1.5, 8), TWOOD, Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0, WHL); sp.rotation.z = a - Math.PI / 2; const kn = add(new THREE.SphereGeometry(0.05, 8, 6), TWOOD, Math.cos(a) * 0.76, Math.sin(a) * 0.76, 0, WHL); kn.scale.set(1, 1, 1); }
  G.userData.wheel = WHL;
  // engine telegraphs + binnacle
  for (const s of [-1, 1]) { add(cyl(0.12, 0.16, 1.1, 14), TBRASS, s * 1.7, 0.55, 1.8, G); const hd = add(cyl(0.32, 0.32, 0.16, 24), TBRASS, s * 1.7, 1.25, 1.8, G); hd.rotation.x = Math.PI / 2; const dial = add(new THREE.CircleGeometry(0.27, 24), new THREE.MeshBasicMaterial({ map: tiT(256, 256, (g) => { g.fillStyle = '#f4ecd8'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.strokeStyle = '#2a1a10'; g.lineWidth = 3; for (let k = 0; k < 9; k++) { const a = Math.PI + k / 8 * Math.PI; g.beginPath(); g.moveTo(128 + Math.cos(a) * 80, 128 + Math.sin(a) * 80); g.lineTo(128 + Math.cos(a) * 120, 128 + Math.sin(a) * 120); g.stroke(); } g.font = '900 20px Georgia'; g.fillStyle = '#a81a10'; g.textAlign = 'center'; g.fillText('FULL', 128, 60); g.fillText('STOP', 128, 150); }) }), s * 1.7, 1.25, 1.89, G, false); }
  add(cyl(0.22, 0.3, 1.1, 16), TBRASS, -3.2, 0.55, 2.0, G); add(new THREE.SphereGeometry(0.3, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#cfe8ff', transmission: 0.5, roughness: 0.05, transparent: true, opacity: 0.5 }), -3.2, 1.1, 2.0, G);
  for (const x of [-3, 0, 3]) { add(new THREE.SphereGeometry(0.22, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.3) }), x, 3.15, 0, G, false); const l = new THREE.PointLight('#ffdcaa', 5, 9, 1.5); l.position.set(TIN + x, 2.9, 0); scene.add(l); l.userData = { zone: 'tiwh', I0: 5 }; pLights.push(l); }
  // window backdrop: the night sea (+ iceberg drawn when S.ti.wberg)
  const bdT = tiT(2048, 512, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0a1222'); gr.addColorStop(0.55, '#1c2c4a'); gr.addColorStop(0.56, '#0c1a2c'); gr.addColorStop(1, '#061020'); g.fillStyle = gr; g.fillRect(0, 0, W, H); const r = tiR(9); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${r()})`; g.fillRect(r() * W, r() * H * 0.5, 1.6, 1.6); } });
  const bd = add(new THREE.PlaneGeometry(40, 10), new THREE.MeshBasicMaterial({ map: bdT }), 0, 1.5, 12, G, false); bd.rotation.y = Math.PI; tiSkip(bd);
  const bgT = tiT(1024, 512, (g, W, H) => { g.clearRect(0, 0, W, H); g.fillStyle = '#dceaf6'; g.beginPath(); g.moveTo(100, H * 0.62); g.lineTo(260, 170); g.lineTo(360, 230); g.lineTo(470, 60); g.lineTo(600, 200); g.lineTo(760, 150); g.lineTo(930, H * 0.62); g.closePath(); g.fill(); g.fillStyle = '#9ab8d4'; g.beginPath(); g.moveTo(470, 60); g.lineTo(520, H * 0.62); g.lineTo(600, 200); g.fill(); g.fillStyle = '#b8d0e4'; g.beginPath(); g.moveTo(260, 170); g.lineTo(300, H * 0.62); g.lineTo(360, 230); g.fill(); });
  const wb = add(new THREE.PlaneGeometry(14, 7), new THREE.MeshBasicMaterial({ map: bgT, transparent: true }), 0, 2.0, 11.9, G, false); wb.rotation.y = Math.PI; tiSkip(wb); G.userData.wberg = wb; }
// corridor: enclosed promenade (A deck) along x, windows on +z side
ZONE = 'ticor';
const TICOR = new THREE.Group(); TICOR.position.set(TIN + 100, 0, 0); scene.add(TICOR);
{ const G = TICOR; const fl = add(new THREE.PlaneGeometry(40, 4), TDECK(10, 1), 0, 0, 0, G, false); fl.rotation.x = -Math.PI / 2; const ce = add(new THREE.PlaneGeometry(40, 4), toon('#f0ece0'), 0, 3.0, 0, G, false); ce.rotation.x = Math.PI / 2;
  const back = add(new THREE.PlaneGeometry(40, 3), toonMap(tiT(1024, 128, (g, W, H) => { g.fillStyle = '#f2f0e8'; g.fillRect(0, 0, W, H); for (let x = 20; x < W; x += 100) { g.strokeStyle = '#c8c0b0'; g.lineWidth = 4; g.strokeRect(x, 20, 70, 80); } g.fillStyle = '#8a5a30'; g.fillRect(0, 104, W, 24); }, 4, 1)), 0, 1.5, -2, G);
  const winT = tiT(512, 256, (g, W, H) => { g.fillStyle = '#f2f0e8'; g.fillRect(0, 0, W, H); g.clearRect(80, 40, 352, 150); g.strokeStyle = '#7a5a3a'; g.lineWidth = 10; g.strokeRect(80, 40, 352, 150); g.beginPath(); g.moveTo(256, 40); g.lineTo(256, 190); g.stroke(); g.fillStyle = '#8a5a30'; g.fillRect(0, 214, W, 42); });
  for (let x = -18; x < 20; x += 4) { const w = add(new THREE.PlaneGeometry(4, 3), new THREE.MeshToonMaterial({ map: winT, gradientMap: TG, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), x, 1.5, 2, G); w.rotation.y = Math.PI; add(box(0.2, 3, 0.2), TWHITE, x - 2, 1.5, 1.9, G); }
  const sea = add(new THREE.PlaneGeometry(60, 12), new THREE.MeshBasicMaterial({ color: '#0c1830' }), 0, 0, 10, G, false); sea.rotation.y = Math.PI; tiSkip(sea);
  for (let x = -16; x < 20; x += 6) { add(new THREE.SphereGeometry(0.2, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.3) }), x, 2.85, 0, G, false); const l = new THREE.PointLight('#ffdcaa', 4, 7, 1.6); l.position.set(TIN + 100 + x, 2.6, 0); scene.add(l); l.userData = { zone: 'ticor', I0: 4 }; pLights.push(l); }
  for (const x of [-12, -6, 8, 14]) { for (const dz of [-0.4, 0.4]) { const c = new THREE.Group(); c.position.set(x + dz * 2, 0, 1.2); G.add(c); add(cyl(0.3, 0.26, 0.45, 12), toon('#c8a46a'), 0, 0.22, 0, c); add(cyl(0.32, 0.32, 0.6, 12, 1, true), toon('#b8945a'), 0, 0.6, -0.12, c); } add(cyl(0.35, 0.35, 0.05, 16), toon('#6a3a1a'), x, 0.62, 1.2, G); } }
// bedroom (modern): wake-up at the end
ZONE = 'tibed';
const TIBED = new THREE.Group(); TIBED.position.set(TIN + 200, 0, 0); scene.add(TIBED);
{ const G = TIBED; const fl = add(new THREE.PlaneGeometry(8, 8), toonMap(tiT(256, 256, (g) => { g.fillStyle = '#7ab86a'; g.fillRect(0, 0, 256, 256); const r = tiR(4); for (let i = 0; i < 4000; i++) { g.fillStyle = r() < 0.5 ? '#6aa85a' : '#8ac87a'; g.fillRect(r() * 256, r() * 256, 2, 2); } }, 4, 4)), 0, 0, 0, G, false); fl.rotation.x = -Math.PI / 2;
  const wallT = toonMap(tiT(256, 256, (g) => { g.fillStyle = '#cfe6d8'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#bcd8c8'; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256); }, 4, 1));
  add(new THREE.PlaneGeometry(8, 3.2), wallT, 0, 1.6, -3, G); for (const s of [-1, 1]) add(new THREE.PlaneGeometry(8, 3.2), wallT, s * 4, 1.6, 1, G).rotation.y = -s * Math.PI / 2;
  // bed
  const B = new THREE.Group(); B.position.set(0, 0, -1.6); G.add(B); add(box(1.4, 0.35, 2.2), TWOOD, 0, 0.3, 0, B); add(box(1.5, 1.0, 0.12), TWOOD, 0, 0.6, -1.12, B); add(box(1.5, 0.6, 0.1), TWOOD, 0, 0.4, 1.12, B);
  add(rbox(1.32, 0.22, 2.1, 0.08), toon('#f8f8f4'), 0, 0.56, 0, B); const bl = add(rbox(1.42, 0.16, 1.5, 0.07), toon('#3a7ad8'), 0, 0.66, 0.32, B); add(rbox(0.9, 0.2, 0.42, 0.1), toon('#ffffff'), 0, 0.74, -0.8, B);
  // nightstand, lamp, alarm clock, window, posters
  add(box(0.5, 0.55, 0.45), TWOOD, 1.2, 0.28, -2.4, G); add(cyl(0.06, 0.1, 0.35, 12), TBRASS, 1.2, 0.72, -2.4, G); add(cyl(0.12, 0.2, 0.22, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#fff0c8', emissive: '#ffc870', emissiveIntensity: 1.0, side: THREE.DoubleSide }), 1.2, 0.95, -2.4, G);
  { const l = new THREE.PointLight('#ffd8a0', 6, 8, 1.4); l.position.set(TIN + 200 + 1.1, 1.3, -2.2); scene.add(l); l.userData = { zone: 'tibed', I0: 6 }; pLights.push(l); const l2 = new THREE.PointLight('#e8f0ff', 5, 12, 1.2); l2.position.set(TIN + 200, 2.8, 1.5); scene.add(l2); l2.userData = { zone: 'tibed', I0: 5 }; pLights.push(l2); }
  add(box(0.24, 0.16, 0.08), toon('#e83a3a'), 1.3, 0.64, -2.3, G);
  const winT = tiT(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0e1a3a'); gr.addColorStop(1, '#3a4a7a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.fillStyle = '#f4f0d8'; g.beginPath(); g.arc(180, 70, 22, 0, 7); g.fill(); g.strokeStyle = '#f4f4f4'; g.lineWidth = 14; g.strokeRect(0, 0, 256, 256); g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke(); });
  add(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: winT }), -1.8, 1.8, -2.98, G, false);
  const post = tiT(256, 360, (g) => { g.fillStyle = '#0e1a34'; g.fillRect(0, 0, 256, 360); g.fillStyle = '#141418'; g.fillRect(20, 200, 216, 60); g.fillStyle = '#f2f0e8'; g.fillRect(50, 160, 150, 40); g.fillStyle = '#d8963a'; for (const x of [70, 105, 140, 175]) g.fillRect(x, 100, 18, 60); g.fillStyle = '#e8c860'; g.font = '900 30px Georgia'; g.textAlign = 'center'; g.fillText('TITANIC', 128, 320); g.font = '700 16px Georgia'; g.fillText('WHITE STAR LINE', 128, 60); });
  add(new THREE.PlaneGeometry(0.8, 1.12), new THREE.MeshBasicMaterial({ map: post }), 1.8, 1.8, -2.98, G, false); }

// ---------- open promenade / boat deck set (deck at y 14, sea far below) ----------
ZONE = 'tidk';
const TIDK = new THREE.Group(); TIDK.position.set(TIN + 400, 14, 0); scene.add(TIDK);
{ const G = TIDK; const fl = add(new THREE.PlaneGeometry(80, 13.6), TDECK(20, 4), 0, 0, 0, G, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  // rail on the sea side (+z)
  const pg = new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6); const pm = new THREE.InstancedMesh(pg, TWHITE, 70); const M4 = new THREE.Matrix4(); for (let i = 0; i < 70; i++) { M4.makeTranslation(-40 + i * 1.16, 0.55, 6.6); pm.setMatrixAt(i, M4); } G.add(pm); pm.castShadow = true;
  for (const [y, r, m] of [[1.12, 0.07, TWOOD], [0.6, 0.03, TWHITE], [0.25, 0.03, TWHITE]]) add(cyl(r, r, 80, 8), m, 0, y, 6.6, G).rotation.z = Math.PI / 2;
  add(box(80, 0.18, 0.3), TWOOD, 0, 0.09, 6.75, G);
  // hull side dropping to the sea, with lit portholes
  const hullT = tiT(2048, 512, (g, W, H) => { g.fillStyle = '#141418'; g.fillRect(0, 0, W, H); g.fillStyle = '#e8c060'; g.fillRect(0, 22, W, 6); g.fillStyle = '#8a1c18'; g.fillRect(0, H - 60, W, 60); const r = tiR(41); for (const y of [110, 220, 320]) for (let x = 12; x < W; x += 34) { g.fillStyle = r() < 0.7 ? '#ffe0a0' : '#2a2a30'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } });
  const hullE = tiT(2048, 512, (g, W, H) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const r = tiR(41); for (const y of [110, 220, 320]) for (let x = 12; x < W; x += 34) { if (r() < 0.7) { g.fillStyle = '#ffd890'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } } });
  const hs = add(new THREE.PlaneGeometry(80, 15), new THREE.MeshToonMaterial({ map: hullT, gradientMap: TG, emissive: '#ffffff', emissiveMap: hullE, emissiveIntensity: 1.2 }), 0, -7.4, 6.95, G); hs.userData.ndSkip = false;
  // superstructure wall on the inboard side (-z) with lit windows and doors
  const SW = new THREE.Group(); SW.position.z = -9.6; G.add(SW); tiHouse(-40, 40, 3.6, 0, 3.6, 61, SW); tiHouse(-30, 26, 3.2, 3.85, 3.0, 64, SW);
  for (let x = -36; x <= 36; x += 12) { add(box(1.1, 2.3, 0.12), toon('#7a4a26'), x, 1.15, 3.62, SW); add(box(0.9, 0.9, 0.13), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.5, 1.0) }), x, 1.7, 3.63, SW, false); }
  // funnels above
  for (const x of [-14, 12]) { const F = new THREE.Group(); F.position.set(x, 6.85, -10); F.rotation.z = 0.12; G.add(F); const f = add(cyl(2.6, 2.6, 18, 28), TBUFF, 0, 9, 0, F); f.scale.z = 0.72; const tp = add(cyl(2.66, 2.66, 3.6, 28), TBLK, 0, 16.4, 0, F); tp.scale.z = 0.72; }
  // upper-deck rail
  for (let i = 0; i < 48; i++) add(cyl(0.03, 0.03, 0.9, 5), TWHITE, -28 + i * 1.15, 7.3, -6.2, G); add(cyl(0.05, 0.05, 56, 6), TWOOD, -1, 7.75, -6.2, G).rotation.z = Math.PI / 2;
  // lifeboats on davits along the rail (+ one that can be lowered)
  const davit = (x) => { for (const dx of [-3.3, 3.3]) { add(cyl(0.09, 0.11, 3.2, 8), TBLK, x + dx, 1.6, 6.3, G); const arm = add(new THREE.TorusGeometry(0.9, 0.08, 6, 12, Math.PI * 0.55), TBLK, x + dx, 3.1, 7.0, G); arm.rotation.y = Math.PI / 2; } };
  for (const x of [-28, -16]) { davit(x); tiLifeboat(G, x, 3.0, 7.3); }
  davit(10); const LB = tiLifeboat(G, 10, 3.0, 7.6); G.userData.lb = LB; for (const dx of [-3.2, 3.2]) { const rope = add(cyl(0.025, 0.025, 1, 4), toon('#d8c8a0'), 10 + dx, 3.5, 7.6, G, false); (G.userData.ropes ||= []).push(rope); }
  // benches, lamps, deck chairs
  const ben = (x, z, ry) => { const B = new THREE.Group(); B.position.set(x, 0, z); B.rotation.y = ry; G.add(B); for (let k = 0; k < 4; k++) add(box(2.0, 0.05, 0.1), TWOOD, 0, 0.45 + (k < 2 ? 0 : 0.1 + (k - 2) * 0.18), k < 2 ? k * 0.14 - 0.07 : -0.16, B); for (const sx of [-0.9, 0.9]) add(box(0.06, 0.9, 0.4), TBLK, sx, 0.45, -0.05, B); };
  for (const x of [-33, -21, -9, 15, 27]) ben(x, -5.4, 0);
  for (let x = -38; x <= 38; x += 8) { add(cyl(0.05, 0.07, 2.6, 8), TBLK, x, 1.3, -5.9, G); add(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.0, 1.4) }), x, 2.65, -5.9, G, false); glow(TIN + 400 + x, 14 + 2.65, -5.9, 1.2, '255,210,150', 0.8); }
  for (const x of [-30, 0, 30]) { const l = new THREE.PointLight('#ffd8a8', 9, 18, 1.3); l.position.set(TIN + 400 + x, 14 + 3.2, -2); scene.add(l); l.userData = { zone: 'tidk', I0: 9 }; pLights.push(l); }
  // dinner tables (white cloth, candles, plates, glasses) + chairs
  const TAB = []; for (const [x, z] of [[-6, 1.4], [-1.5, -1.6], [3.5, 1.6], [-11, -1.4]]) { const T = new THREE.Group(); T.position.set(x, 0, z); G.add(T); TAB.push(T); add(cyl(0.75, 0.82, 0.74, 28), toon('#fbfbf6'), 0, 0.37, 0, T); add(cyl(0.78, 0.78, 0.02, 28), toon('#ffffff'), 0, 0.75, 0, T);
    for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + 0.4; add(cyl(0.16, 0.12, 0.02, 16), toon('#f4f4f4'), Math.cos(a) * 0.5, 0.77, Math.sin(a) * 0.5, T); add(cyl(0.03, 0.02, 0.14, 8), new THREE.MeshStandardMaterial({ color: '#e8f4ff', roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.7 }), Math.cos(a + 0.4) * 0.42, 0.83, Math.sin(a + 0.4) * 0.42, T);
      const ch = new THREE.Group(); ch.position.set(Math.cos(a) * 1.15, 0, Math.sin(a) * 1.15); ch.rotation.y = -a - Math.PI / 2; T.add(ch); add(box(0.48, 0.06, 0.48), toon('#7a2a2a'), 0, 0.46, 0, ch); add(box(0.48, 0.6, 0.06), TWOOD, 0, 0.78, -0.22, ch); for (const [sx, sz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) add(cyl(0.025, 0.025, 0.46, 6), TWOOD, sx, 0.23, sz, ch); }
    add(cyl(0.05, 0.07, 0.12, 10), TBRASS, 0, 0.82, 0, T); add(cyl(0.02, 0.02, 0.22, 8), toon('#fff8e8'), 0, 0.99, 0, T); add(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.2, 1) }), 0, 1.13, 0, T, false); glow(TIN + 400 + x, 14 + 1.14, z, 0.35, '255,200,120', 0.9); }
  G.userData.tables = TAB;
  add(box(80, 3.5, 0.3), toon('#16161a'), 0, -1.75, -6.9, G); }
// ---------- distress flare ----------
const TFL = (() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTex('255,240,220'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.visible = false; scene.add(m); tiSkip(m); return m; })();
// ---------- presets ----------
Object.assign(PRESET, {
  tiNight: { sky: false, cardTint: '#ffffff', vig: 0.25, hemi: ['#8a9ad8', '#2a2a40', 1.6], key: ['#c8d4ff', 1.6], fog: ['#000', 0], sun: [0.5, 0.7, 0.6], expo: 1.1, sat: 1.1, env: skyEnv('#0a1430', '#3a4a70', '#0a1424'), bloomK: 0.55, thr: 0.95, zones: ['ti', 'fx'], tisky: true },
  tiWh: { sky: false, cardTint: '#ffffff', vig: 0.2, hemi: ['#ffe8d0', '#5a4030', 1.5], key: ['#fff0dc', 1.0], fog: ['#000', 0], sun: [0.3, 0.9, 0.4], expo: 1.08, sat: 1.1, env: skyEnv('#3a3020', '#8a7050', '#3a2a1a'), bloomK: 0.35, thr: 1.0, zones: ['tiwh', 'fx'] },
  tiCor: { sky: false, cardTint: '#ffffff', vig: 0.2, hemi: ['#ffe8d0', '#5a4030', 1.5], key: ['#fff0dc', 1.0], fog: ['#000', 0], sun: [0.3, 0.9, 0.4], expo: 1.08, sat: 1.1, env: skyEnv('#3a3020', '#8a7050', '#3a2a1a'), bloomK: 0.35, thr: 1.0, zones: ['ticor', 'fx'] },
  tiDeck: { sky: false, cardTint: '#ffffff', vig: 0.25, hemi: ['#a8b6e8', '#4a4050', 2.2], key: ['#d0dcff', 1.5], fog: ['#000', 0], sun: [0.5, 0.75, 0.55], expo: 1.12, sat: 1.1, env: skyEnv('#0a1430', '#3a4a70', '#0a1424'), bloomK: 0.5, thr: 0.95, zones: ['tidk', 'fx'], tisky: true, noship: true },
  tiBed: { sky: false, cardTint: '#ffffff', vig: 0.2, hemi: ['#e8f0ff', '#6a8a6a', 1.6], key: ['#fff4e0', 1.2], fog: ['#000', 0], sun: [0.4, 0.9, 0.5], expo: 1.1, sat: 1.12, env: skyEnv('#5a6a8a', '#a8b8c8', '#4a6a4a'), bloomK: 0.3, thr: 1.05, zones: ['tibed', 'fx'] },
});
const tiUpdate = (S, t) => { const L = PRESET[S.preset || 'snow']; const on = !!L.tisky, O = S.ti || {}; TSEA.visible = on; TSKYM.visible = on;
  TSHIP.visible = (on && !L.noship) || !!O.ship; const lb = TIDK.userData.lb, ly = O.lb ?? 3.0; lb.position.y = ly; lb.rotation.z = O.lbTilt || 0; TIDK.userData.ropes.forEach((r) => { const h = Math.max(0.3, 3.8 - ly); r.scale.y = h; r.position.y = ly + 0.3 + h / 2; });
  TFL.visible = !!O.flare; if (O.flare) { TFL.position.set(O.flare[0], O.flare[1], O.flare[2]); TFL.scale.setScalar(O.flare[3] || 8); } TBERG.visible = !!O.berg; if (O.berg) { TBERG.position.set(O.berg[0], O.berg[1] ?? 0, O.berg[2]); TBERG.rotation.y = O.bergRy || 0; TBERG.scale.setScalar(O.bergS || 1); }
  const sk = O.sink || 0; TSHIP.position.set(TIX + (O.shipX || 0), -sk * 14, 0); TSHIP.rotation.set(O.list || 0, O.yaw || 0, -sk * 0.32);
  if (TIWH.userData.wheel) TIWH.userData.wheel.rotation.z = O.wheel || 0; TIWH.userData.wberg.visible = !!O.wberg; if (O.wberg) TIWH.userData.wberg.scale.setScalar(O.wberg);
};
const tiPost = (S, t) => { const L = PRESET[S.preset || 'snow']; if (!L.tisky) return; TSKYM.position.copy(camera.position);
  const cx = Math.round(camera.position.x / 8) * 8, cz = Math.round(camera.position.z / 8) * 8; TSEA.position.set(cx, (S.ti && S.ti.seaY) || 0, cz); TFL.quaternion.copy(camera.quaternion); const p = TSEA.geometry.attributes.position, b = TSEA.userData.base, ch = (S.ti && S.ti.chop) ?? 1;
  for (let i = 0; i < p.count; i++) { const x = b[i * 3] + cx, z = b[i * 3 + 2] + cz; p.setY(i, ch * (0.35 * Math.sin(x * 0.11 + t * 1.3) + 0.25 * Math.sin(z * 0.17 - t * 1.1 + x * 0.05) + 0.12 * Math.sin((x + z) * 0.45 + t * 2.2))); }
  p.needsUpdate = true; TSEA.geometry.computeVertexNormals(); };
