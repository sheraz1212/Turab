// ===== FACE SWAP — the face shop (inside/outside), wall of faces, mirror box, mansion hall, props =====
// loaded AFTER body3d.js (uses b3face / B3OUT)
Object.assign(B3OUT, {
  fSam: { kind: 'sweater', top: '#8a4a2a', plaid: '#5a2a18', scarf: '#d83a2a', pants: '#3a3a48', skin: '#ffd8b8', hair: '#6a3a1a', hairStyle: 'messy', freckles: 1, blush: 1, shoeCol: '#3a2414', torn: '#5a3a20' },
  fRich: { kind: 'tails', top: '#1c2e78', vest: '#f0c040', trim: '#f0c040', crest: 1, shirt: '#ffffff', tie: '#b01e2e', pants: '#141418', skin: '#fff0e2', hair: '#f8dc60', hairStyle: 'curly', blush: 1, shoeCol: '#0e0e10', cuffs: 4 },
  fBeg: { kind: 'jacket', top: '#5a4a3a', shirt: '#a89880', pants: '#4a3a2e', skin: '#ffd8b8', hair: '#6a3a1a', hairStyle: 'messy', freckles: 1, blush: 1, shoeCol: '#2a1a10', torn: '#3a2a1a', mud: 1 },
  fOld: { kind: 'coat', top: '#3a1a4e', trim: '#d8a840', shirt: '#2a1a24', tie: '#d8a840', pants: '#1e1422', skin: '#d8a682', hair: '#ececf0', hairStyle: 'long', beard: '#f4f4f6', must: '#f4f4f6', glasses: 1, hat: 'top', hatCol: '#1a1020', shoeCol: '#140c10', cuffs: 4 },
  fOldSam: { kind: 'coat', top: '#3a1a4e', trim: '#d8a840', shirt: '#2a1a24', tie: '#d8a840', pants: '#1e1422', skin: '#ffd8b8', hair: '#6a3a1a', hairStyle: 'messy', freckles: 1, blush: 1, hat: 'top', hatCol: '#1a1020', shoeCol: '#140c10', cuffs: 4 },
  fSwap: { kind: 'sweater', top: '#8a4a2a', plaid: '#5a2a18', scarf: '#d83a2a', pants: '#3a3a48', skin: '#fff0e2', hair: '#f8dc60', hairStyle: 'curly', blush: 1, shoeCol: '#3a2414', torn: '#5a3a20' },
  fBut: { kind: 'waiter', top: '#fbfbf6', pants: '#16161a', skin: '#a86a48', hair: '#d8d8dc', hairStyle: 'bald', tie: '#141416', shoeCol: '#141416', must: '#d8d8dc' },
  fMaid: { kind: 'gown', top: '#16161e', skirt: '#16161e', bib: '#ffffff', skin: '#ffdcc4', hair: '#7a4a24', hairStyle: 'bun', lips: 1, shoeCol: '#141416' },
  fMaid2: { kind: 'gown', top: '#16161e', skirt: '#16161e', bib: '#ffffff', skin: '#c89070', hair: '#1a1210', hairStyle: 'bun', lips: 1, shoeCol: '#141416' },
});
const FSX = 1000; const FSS = {};
const fsGlow = (x, y, z, rgb, size, zone) => { const z0 = ZONE; ZONE = zone; const m = glow(x, y, z, size, rgb, 0.9); ZONE = z0; return m; };
const hex2 = (h) => { const c = new THREE.Color(h); return `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`; };
// face patch texture: crop of the character's own head texture, oval alpha
const FSFT = {}; const FSP = [Math.PI / 2 - 0.9, 1.8, 0.9, 1.4];
const FSSKIN = ['#ffe0c8', '#f0c09a', '#d89a6a', '#b87848', '#8a5634', '#6a3e24', '#f8d0b8', '#c88a5a', '#a0663e', '#e8b48a'];
const fsFace = (key, ex = 'smile', blink = 0, skin) => { const k = key + ex + blink + (skin || ''); if (FSFT[k]) return FSFT[k]; const O = skin ? { ...B3OUT[key], skin } : B3OUT[key]; const src = b3face(O, ex, undefined, blink).image; const W = src.width, H = src.height;
  const t = cqT(512, 512, (g) => { g.drawImage(src, FSP[0] / (2 * Math.PI) * W, FSP[2] / Math.PI * H, FSP[1] / (2 * Math.PI) * W, FSP[3] / Math.PI * H, 0, 0, 512, 512);
    g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.ellipse(256, 262, 238, 250, 0, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; g.strokeStyle = 'rgba(120,70,40,0.35)'; g.lineWidth = 8; g.beginPath(); g.ellipse(256, 262, 232, 244, 0, 0, 7); g.stroke(); });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return (FSFT[k] = t); };
const fsFaceMesh = (g, key, ex, x, y, z, s = 1, ry = 0, skin) => { const m = new THREE.Mesh(WMMASKG, wPh({ map: fsFace(key, ex, 0, skin), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.45, clearcoat: 0.6 })); const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; G.scale.setScalar(s); m.position.z = -0.25; m.castShadow = true; G.add(m); g.add(G); G.userData.m = m; G.userData.key = key; G.userData.ex = ex; G.userData.skin = skin; return G; };
const FSKEYS = ['mmilo', 'mmay', 'mmom', 'mdoc', 'mboy', 'mgirl', 'mman', 'nben', 'nmad', 'cleo', 'cmom', 'cdad', 'cmail', 'cgibbs', 'cgirl', 'leo', 'zmax', 'zmom', 'capt', 'offc', 'sail', 'look', 'wait', 'rich1', 'lady1', 'lady2', 'poor1', 'kid1', 'kid2', 'sens', 'mom', 'dad', 'fkid', 'wkid', 'fwom', 'wwom', 'fMaid2', 'fBut', 'mfox', 'mvip', 'nghost', 'ckR', 'ckG', 'ckP', 'zs1', 'zs2'].filter((k) => B3OUT[k]);
const FSEX = ['smile', 'calm', 'sad', 'worried', 'smile', 'joy', 'stern', 'calm', 'smug', 'shock'];
// ---------- mirror (panel with oval hole + gold frame + reflection box behind) ----------
const FSGLASS = wPh({ color: '#dfe8ff', transparent: true, opacity: 0.14, roughness: 0.02, clearcoat: 1, depthWrite: false });
const FSSTREAK = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.22, depthWrite: false });
const fsMirror = (g, x, z, ry, plast) => { const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; g.add(G); const cy = 1.3, ax = 0.48, ay = 0.82;
  const sh = new THREE.Shape(); sh.moveTo(-0.62, 0.32); sh.lineTo(0.62, 0.32); sh.lineTo(0.62, 2.3); sh.lineTo(-0.62, 2.3); sh.closePath(); const ho = new THREE.Path(); ho.absellipse(0, cy, ax, ay, 0, Math.PI * 2, true); sh.holes.push(ho);
  wA(new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), NM.dkwood, 0, 0, -0.04, G);
  const fr = wA(new THREE.TorusGeometry(1, 0.045, 12, 64), NM.gold, 0, cy, 0.06, G); fr.scale.set(ax + 0.02, ay + 0.02, 1); fr.geometry.scale(1, 1, 1);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; wA(new THREE.SphereGeometry(0.035, 10, 8), NM.gold, Math.cos(a) * (ax + 0.03), cy + Math.sin(a) * (ay + 0.03), 0.08, G); }
  wA(new THREE.SphereGeometry(0.09, 14, 10), NM.gold, 0, 2.38, 0.02, G); for (const s of [-1, 1]) wA(box(0.08, 0.36, 0.3), NM.dkwood, s * 0.5, 0.18, 0, G);
  const gl = wA(new THREE.CircleGeometry(1, 48), FSGLASS, 0, cy, 0.03, G, false); gl.scale.set(ax, ay, 1); gl.renderOrder = 5;
  for (const [dx, w2] of [[-0.12, 0.06], [0.05, 0.025]]) { const st = wA(new THREE.PlaneGeometry(w2, 1.1), FSSTREAK, dx, cy + 0.05, 0.035, G, false); st.rotation.z = -0.5; st.renderOrder = 6; }
  // the 'reflection room' behind the glass
  const pm = nTB(NKPLAST(plast), 0.5); const B = new THREE.Group(); B.position.set(0, 0, -0.05); G.add(B); { const fw = nTB(NKPLANK('#8a5a34'), 1.0); wA(box(1.3, 0.05, 2.2), fw, 0, 0.0, -1.1, B); } wA(box(1.3, 2.4, 0.05), pm, 0, 1.2, -2.2, B); for (const s of [-1, 1]) wA(box(0.05, 2.4, 2.2), pm, s * 0.64, 1.2, -1.1, B); wA(box(1.3, 0.05, 2.2), NM.beam, 0, 2.35, -1.1, B);
  const lt = new THREE.PointLight('#ffd8a8', 1.6, 4, 1.5); lt.position.set(0, 1.8, -0.6); B.add(lt); G.userData.floorY = 0.3; return G; };
// ---------- shop interior (P) ----------
{ const g = wmSet('P', FSX); wmRoom(g, 7.2, 6.4, 3.6, '#6a3e5a');
  const rug = wA(new THREE.PlaneGeometry(3.6, 2.6), wPh({ map: WMRUG, roughness: 0.8 }), 0, 0.01, 0.6, g, false); rug.rotation.x = -Math.PI / 2;
  // wall of faces: 6 rows x 10 on the back wall + 2 columns on each side wall
  const F = new THREE.Group(); g.add(F); FSS.wall = F; FSS.faces = []; let n = 0;
  for (let r = 0; r < 6; r++) { wA(box(6.8, 0.05, 0.16), NM.dkwood, 0, 0.62 + r * 0.5 - 0.22, -3.08, F); for (let c = 0; c < 10; c++) { const key = FSKEYS[(n * 7) % FSKEYS.length], ex = FSEX[(n * 3) % FSEX.length]; const x = -3.06 + c * 0.68 + (r % 2) * 0.12, y = 0.62 + r * 0.5;
    const f = fsFaceMesh(F, key, ex, x, y, -3.02, 0.62, 0, FSSKIN[(n * 7 + r) % FSSKIN.length]); f.userData.key = key; f.userData.ex = ex; FSS.faces.push(f); wA(cyl(0.012, 0.012, 0.06, 6), NM.gold, x, y + 0.2, -3.05, F); n++; } }
  for (const s of [-1, 1]) for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { const key = FSKEYS[(n * 5) % FSKEYS.length]; const f = fsFaceMesh(F, key, FSEX[n % FSEX.length], s * 3.48, 0.9 + r * 0.5, -2.2 + c * 0.7, 0.6, -s * Math.PI / 2, FSSKIN[(n * 3) % FSSKIN.length]); FSS.faces.push(f); n++; }
  { const f = FSS.faces[24]; f.userData.key = 'fRich'; f.userData.ex = 'smug'; f.userData.skin = undefined; f.userData.m.material.map = fsFace('fRich', 'smug'); }
  // counter with bell, ledger, candles, jar of memories
  const C = new THREE.Group(); C.position.set(0.4, 0, -1.45); g.add(C); wA(box(2.8, 1.0, 0.75), NM.dkwood, 0, 0.5, 0, C); wA(box(2.95, 0.07, 0.86), NM.wood, 0, 1.03, 0, C); for (let k = 0; k < 5; k++) wA(box(0.42, 0.7, 0.03), NM.beam, -1.12 + k * 0.56, 0.5, 0.39, C); wA(box(2.8, 0.05, 0.03), NM.gold, 0, 0.92, 0.39, C);
  wA(new THREE.SphereGeometry(0.07, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), NM.gold, -0.9, 1.07, 0.1, C); wA(cyl(0.012, 0.012, 0.05, 6), NM.gold, -0.9, 1.15, 0.1, C);
  const led = wA(box(0.36, 0.04, 0.26), wPh({ color: '#5a1e1e', roughness: 0.6 }), -1.25, 1.09, 0.12, C); led.rotation.y = 0.2;
  const jarM = wPh({ color: '#e8f4ff', transparent: true, opacity: 0.25, roughness: 0.02, clearcoat: 1, depthWrite: false }); const J = new THREE.Group(); J.position.set(0.9, 1.07, 0.05); C.add(J); wA(cyl(0.16, 0.16, 0.42, 24, true), jarM, 0, 0.21, 0, J, false); wA(cyl(0.17, 0.17, 0.05, 24), NM.gold, 0, 0.44, 0, J);
  FSS.jar = J; FSS.orbs = []; for (let k = 0; k < 7; k++) { const o = wA(new THREE.SphereGeometry(0.045, 14, 10), wPh({ color: ['#7ad8ff', '#ffd27a', '#ff8ad8', '#9aff9a'][k % 4], emissive: ['#3aa8ff', '#ffaa2a', '#ff3aa8', '#3aff6a'][k % 4], emissiveIntensity: 1.6 }), 0, 0, 0, J, false); FSS.orbs.push(o); }
  fsGlow(NX0(FSX + 0.4 + 0.9), 1.3, -1.4, hex2('#9ad8ff'), 0.6, 'wmP'); for (const x of [-0.95, 1.6]) { wA(cyl(0.03, 0.03, 0.18, 10), wPh({ color: '#f4ecd8' }), x, 1.16, -1.35, g); fsGlow(NX0(FSX + x), 1.3, -1.35, hex2('#ffb060'), 0.35, 'wmP'); }
  // diary (for the empty-shop beat)
  const D = new THREE.Group(); D.position.set(-0.2, 1.08, -1.32); g.add(D); FSS.diary = D; const dt = cqT(512, 360, (q, W, H) => { q.fillStyle = '#f2e6c8'; q.fillRect(0, 0, W, H); q.fillStyle = '#c8b48a'; q.fillRect(W / 2 - 3, 0, 6, H); q.fillStyle = '#3a2416'; q.font = 'italic 600 24px Georgia';
    const L1 = ['They want me', 'DEAD.', 'Tomorrow I sell', 'my face.', '', '— J.']; const L2 = ['Some fool will', 'buy it...', '', 'and he dies', 'instead', 'of me.']; L1.forEach((s, i) => q.fillText(s, 22, 48 + i * 48)); L2.forEach((s, i) => q.fillText(s, W / 2 + 18, 48 + i * 48)); q.strokeStyle = '#a01e1e'; q.lineWidth = 4; q.beginPath(); q.ellipse(70, 98, 60, 26, 0, 0, 7); q.stroke(); });
  wA(box(0.62, 0.03, 0.44), wPh({ color: '#4a1e14', roughness: 0.6 }), 0, 0, 0, D); const pg = wA(new THREE.PlaneGeometry(0.58, 0.4), wPh({ map: dt, roughness: 0.9 }), 0, 0.02, 0, D, false); pg.rotation.x = -Math.PI / 2;
  // velvet curtains, lanterns, shelves of boxes
  const vel = wPh({ color: '#7a1428', roughness: 0.75, sheen: 1, sheenColor: '#ff6a8a' }); for (const s of [-1, 1]) for (let k = 0; k < 5; k++) wA(cyl(0.09, 0.12, 3.4, 10), vel, s * (3.3 - k * 0.13), 1.7, 2.9, g);
  for (const x of [-2.2, 0, 2.2]) { nkLantern(g, x, 3.0, -0.6, 'wmP', 3.5); wA(cyl(0.01, 0.01, 0.45, 4), NM.iron, x, 3.35, -0.6, g); }
  nkL(g, 0, 2.2, 1.4, '#ffd6a0', 3, 12, 'wmP');
  FSS.mirP = fsMirror(g, -2.35, -0.95, 0.35, '#6a3e5a');
}
// ---------- shop exterior street (E) ----------
const FSSIGN = cqT(1024, 256, (g, W, H) => { g.fillStyle = '#141018'; g.fillRect(0, 0, W, H); g.strokeStyle = '#e8b840'; g.lineWidth = 10; g.strokeRect(14, 14, W - 28, H - 28); g.fillStyle = '#f4c848'; g.font = '900 150px Georgia'; g.textAlign = 'center'; g.fillText('FACES', W / 2, 165); g.font = 'italic 600 34px Georgia'; g.fillText('~ any face you want ~', W / 2, 222); });
const FSNORET = cqT(512, 256, (g, W, H) => { g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#1a0e08'; g.lineWidth = 8; g.strokeRect(10, 10, W - 20, H - 20); g.fillStyle = '#a01818'; g.font = '900 92px Georgia'; g.textAlign = 'center'; g.fillText('NO', W / 2, 108); g.fillText('RETURNS', W / 2, 210); });
{ const g = wmSet('E', FSX + 200); const gr = wA(new THREE.PlaneGeometry(80, 80), NM.cob, 0, 0, 0, g, false); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true;
  const fm = nTB(NKPLANK('#1e4a4a'), 1.0); fm.map.repeat.set(2, 1); const P2 = new THREE.Group(); P2.position.set(0, 0, -2); g.add(P2);
  // facade with a big window (left) and door (right)
  wA(box(0.5, 4, 0.4), fm, -2.75, 2, 0, P2); wA(box(0.5, 4, 0.4), fm, 2.75, 2, 0, P2); wA(box(0.4, 4, 0.4), fm, 0.75, 2, 0, P2); wA(box(6, 1.1, 0.4), fm, 0, 3.45, 0, P2); wA(box(3.0, 0.9, 0.4), fm, -1.0, 0.45, 0, P2); wA(box(1.6, 0.4, 0.4), fm, 1.75, 3.0, 0, P2);
  for (const [x, y, w, h] of [[-1.0, 0.92, 3.1, 0.1], [-1.0, 2.86, 3.1, 0.1], [0.75, 2, 0.1, 4], [-2.5, 1.9, 0.08, 2.0], [2.5, 1.9, 0.08, 2.0]]) wA(box(w, h, 0.46), NM.gold, x, y, 0, P2);
  const sg = wA(new THREE.PlaneGeometry(3.6, 0.9), wPh({ map: FSSIGN, roughness: 0.3, clearcoat: 1, emissive: '#2a1a08', emissiveMap: FSSIGN, emissiveIntensity: 0.4 }), 0, 3.45, 0.21, P2, false);
  wA(box(6.6, 0.18, 1.2), NM.beam, 0, 4.05, 0.3, P2); nkHouse(P2, 0, -4.1, 0, { w: 6.4, d: 5.4, st: 2, plast: '#d8c8e8', roof: '#3a2a4a' });
  // window: glass + lit display with faces on stands
  const wg = wA(new THREE.PlaneGeometry(3.0, 1.9), FSGLASS, -1.0, 1.9, 0.05, P2, false); wg.renderOrder = 5; const disp = new THREE.Group(); disp.position.set(-1.0, 0, -0.6); P2.add(disp); wA(box(3.1, 2.2, 0.05), nTB(NKPLAST('#6a3e5a'), 0.5), 0, 1.9, -0.6, disp); wA(box(3.0, 0.06, 1.0), vel2(), 0, 0.92, -0.1, disp);
  for (let k = 0; k < 7; k++) { const x = -1.25 + k * 0.42, y = 1.3 + (k % 2) * 0.55; wA(cyl(0.012, 0.03, y - 0.95, 8), NM.gold, x, (y + 0.95) / 2 - 0.15, -0.2, disp); fsFaceMesh(disp, FSKEYS[(k * 11) % FSKEYS.length], FSEX[k % FSEX.length], x, y, -0.05, 0.6, 0, FSSKIN[(k * 3 + 1) % FSSKIN.length]); }
  nkL(disp, 0, 2.3, 0.2, '#ffc078', 3.5, 6, 'wmE');
  // door + NO RETURNS sign
  const dr = wA(box(1.5, 2.65, 0.1), NM.dkwood, 1.75, 1.33, -0.05, P2); for (let k = 0; k < 3; k++) wA(box(1.3, 0.04, 0.12), NM.gold, 1.75, 0.4 + k * 0.9, 0.0, P2); wA(new THREE.SphereGeometry(0.05, 12, 8), NM.gold, 1.25, 1.25, 0.05, P2);
  FSS.noret = wA(new THREE.PlaneGeometry(0.8, 0.4), wPh({ map: FSNORET, roughness: 0.8 }), 1.75, 1.7, 0.03, P2, false); wA(cyl(0.008, 0.008, 0.5, 4), NM.iron, 1.75, 2.05, 0.03, P2).rotation.z = 0.6;
  // hanging bracket sign with a face, lanterns, steps
  wA(box(1.1, 0.05, 0.05), NM.iron, 3.1, 3.1, 0.6, P2).rotation.y = Math.PI / 2; fsFaceMesh(P2, 'mmay', 'smug', 3.1, 2.65, 0.9, 0.9, Math.PI / 2);
  for (const x of [-3.2, 3.3]) nkLantern(P2, x, 2.6, 0.35, 'wmE', 3);
  wA(box(6.4, 0.12, 0.8), NM.stoneD, 0, 0.06, 0.45, P2);
  // neighbours + street opposite
  nkHouse(g, -7.5, -4.6, 0, { w: 6, d: 5, st: 2, plast: '#f0dcb0', roof: '#9a3a24' }); nkHouse(g, 7.6, -4.6, 0, { w: 6, d: 5, st: 2, plast: '#c8e0d8', roof: '#2a4a6a' });
  nkHouse(g, -13.5, -4.0, 0, { w: 5, d: 5, st: 2, plast: '#e8c8b8', roof: '#6a2a1a' }); nkHouse(g, 13.5, -4.0, 0, { w: 5, d: 5, st: 2, plast: '#e8e0c0', roof: '#4a2a1a' });
  for (let k = -2; k <= 2; k++) nkHouse(g, k * 7, 11, Math.PI, { w: 6, d: 5, st: 2, plast: ['#e8dcc0', '#d8e8f0', '#f0d0c0', '#e0d8f0', '#f0e8c8'][k + 2], roof: ['#9a3a24', '#2a4a6a', '#5a2a1a', '#3a5a3a', '#7a2a2a'][k + 2] });
  for (const x of [-4.6, 4.6]) { wA(cyl(0.07, 0.1, 3.4, 10), NM.iron, x, 1.7, 1.4, g); nkLantern(g, x, 3.2, 1.4, 'wmE', 4); }
  for (let k = 0; k < 4; k++) wA(cyl(0.3, 0.26, 0.7, 14), nTB(NKPLANK('#7a4a24'), 0.8), -4.0 + (k % 2) * 0.62, 0.35, -1.0 + Math.floor(k / 2) * 0.6, g);
  // the bedroom-window wall the old man stands at in the final shot (night)
  const WW = new THREE.Group(); WW.position.set(0, 0, 7.5); g.add(WW); FSS.ww = WW;
}
function vel2() { return wPh({ color: '#7a1428', roughness: 0.75, sheen: 1, sheenColor: '#ff6a8a' }); }
function NX0(x) { return WMX + x; }
// ---------- mansion hall (M) ----------
const FSMARB = cqT(1024, 1024, (g, W, H) => { const r = wR(91); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#f4f0e8' : '#1e1a1e'; g.fillRect(x * W / 4, y * H / 4, W / 4, H / 4); } for (let i = 0; i < 120; i++) { g.strokeStyle = `rgba(160,150,150,${0.1 + r() * 0.2})`; g.lineWidth = 1 + r() * 2; g.beginPath(); let x = r() * W, y = r() * H; g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (r() - 0.5) * 80; y += r() * 40; g.lineTo(x, y); } g.stroke(); } g.strokeStyle = '#c8a040'; g.lineWidth = 6; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(k * W / 4, 0); g.lineTo(k * W / 4, H); g.stroke(); g.beginPath(); g.moveTo(0, k * H / 4); g.lineTo(W, k * H / 4); g.stroke(); } }, 6, 6);
const FSPORT = (key) => cqT(512, 640, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2a1a3a'); gr.addColorStop(1, '#6a2a3a'); g.fillStyle = gr; g.fillRect(0, 0, W, H); const O = B3OUT[key]; g.fillStyle = O.top; g.beginPath(); g.ellipse(W / 2, H + 60, 220, 260, 0, 0, 7); g.fill(); g.fillStyle = O.vest || '#fff'; g.beginPath(); g.moveTo(W / 2 - 50, H - 180); g.lineTo(W / 2, H); g.lineTo(W / 2 + 50, H - 180); g.fill();
  const f = b3face(O, 'smug').image; g.save(); g.beginPath(); g.ellipse(W / 2, 290, 150, 170, 0, 0, 7); g.clip(); g.drawImage(f, 1024 * 0.25 - 220, 512 * 0.5 - 150, 440, 300, W / 2 - 190, 150, 380, 300); g.restore(); g.fillStyle = O.hair; g.beginPath(); g.ellipse(W / 2, 150, 160, 80, 0, Math.PI, 0); g.fill(); });
{ const g = wmSet('M', FSX + 400); const fl = wA(new THREE.PlaneGeometry(14, 12), wPh({ map: FSMARB, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }), 0, 0, 0, g, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  const wallT = cqT(512, 512, (q, W, H) => { q.fillStyle = '#5a1424'; q.fillRect(0, 0, W, H); q.fillStyle = 'rgba(240,190,80,0.35)'; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const cx = x * 64 + (y % 2) * 32 + 16, cy = y * 64 + 32; q.beginPath(); q.moveTo(cx, cy - 22); q.quadraticCurveTo(cx + 18, cy, cx, cy + 22); q.quadraticCurveTo(cx - 18, cy, cx, cy - 22); q.fill(); } }, 4, 2);
  const wm = wPh({ map: wallT, roughness: 0.6 }); wA(box(14, 6, 0.3), wm, 0, 3, -6, g); for (const s of [-1, 1]) wA(box(0.3, 6, 12), wm, s * 7, 3, 0, g); wA(box(14, 0.3, 12), wPh({ color: '#f4ead4', roughness: 0.5 }), 0, 6.1, 0, g);
  wA(box(14, 0.5, 0.4), NM.gold, 0, 5.75, -5.85, g); wA(box(14, 0.3, 0.35), wPh({ color: '#f4ead4' }), 0, 0.15, -5.85, g);
  const col = wPh({ color: '#f6f0e4', roughness: 0.2, clearcoat: 1 }); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const x = s * 6.3, z = -4.6 + k * 3.6; wA(cyl(0.32, 0.36, 5.4, 24), col, x, 2.95, z, g); wA(box(0.9, 0.3, 0.9), NM.gold, x, 5.55, z, g); wA(box(0.9, 0.3, 0.9), NM.gold, x, 0.15, z, g); }
  // tall windows with drapes
  for (const s of [-1, 1]) { const wv = wA(new THREE.PlaneGeometry(1.6, 3.2), wPh({ map: WMNIGHTVIEW, emissive: '#ffffff', emissiveMap: WMNIGHTVIEW, emissiveIntensity: 0.5 }), s * 3.4, 2.8, -5.83, g, false); for (const d of [-1, 1]) wA(cyl(0.12, 0.18, 4.2, 10), vel2(), s * 3.4 + d * 0.95, 2.6, -5.7, g); wA(box(2.3, 0.2, 0.2), NM.gold, s * 3.4, 4.6, -5.75, g); }
  // portrait of the rich boy
  const pf = new THREE.Group(); pf.position.set(0, 3.2, -5.8); g.add(pf); wA(box(1.9, 2.3, 0.12), NM.gold, 0, 0, 0, pf); wA(new THREE.PlaneGeometry(1.6, 2.0), wPh({ map: FSPORT('fRich'), roughness: 0.4 }), 0, 0, 0.07, pf, false);
  // red carpet + long dining table with gold spoons, plates, goblets, candelabras
  const cp = wA(new THREE.PlaneGeometry(2.4, 11), wPh({ color: '#a8142a', roughness: 0.9 }), 0, 0.012, 0, g, false); cp.rotation.x = -Math.PI / 2; for (const s of [-1, 1]) { const b = wA(new THREE.PlaneGeometry(0.1, 11), NM.gold, s * 1.15, 0.014, 0, g, false); b.rotation.x = -Math.PI / 2; }
  const T = new THREE.Group(); T.position.set(0, 0, -1.6); g.add(T); FSS.table = T; wA(box(1.6, 0.08, 4.6), NM.dkwood, 0, 0.8, 0, T); wA(box(1.7, 0.02, 4.7), wPh({ color: '#fbf6ec', roughness: 0.8 }), 0, 0.85, 0, T); for (const s of [-1, 1]) wA(box(0.02, 0.22, 4.7), wPh({ color: '#fbf6ec', roughness: 0.8 }), s * 0.85, 0.75, 0, T);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) wA(cyl(0.06, 0.05, 0.8, 10), NM.dkwood, sx * 0.65, 0.4, sz * 2.1, T);
  const gold = wPh({ color: '#ffc838', metalness: 1, roughness: 0.18, clearcoat: 1 }); FSS.spoons = [];
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const z = -1.8 + k * 0.9, x = s * 0.5; wA(cyl(0.2, 0.17, 0.02, 28), wPh({ color: '#ffffff', roughness: 0.15, clearcoat: 1 }), x, 0.87, z, T); wA(cyl(0.2, 0.2, 0.008, 28, true), gold, x, 0.875, z, T);
    const sp = new THREE.Group(); sp.position.set(x + s * 0.27, 0.865, z); sp.rotation.y = Math.PI / 2; sp.scale.setScalar(1.5); T.add(sp); wA(box(0.2, 0.01, 0.022), gold, 0.05, 0, 0, sp); const bw = wA(new THREE.SphereGeometry(0.04, 14, 8), gold, -0.08, 0, 0, sp); bw.scale.set(1.2, 0.3, 0.8); FSS.spoons.push(sp);
    const gb = new THREE.Group(); gb.position.set(x - s * 0.2, 0.86, z - 0.22); T.add(gb); wA(cyl(0.045, 0.06, 0.012, 16), gold, 0, 0.006, 0, gb); wA(cyl(0.008, 0.008, 0.1, 8), gold, 0, 0.06, 0, gb); wA(cyl(0.05, 0.02, 0.09, 16, true), gold, 0, 0.15, 0, gb); }
  for (const z of [-1.4, 1.4]) { const cd = new THREE.Group(); cd.position.set(0, 0.86, z); T.add(cd); wA(cyl(0.1, 0.13, 0.04, 16), gold, 0, 0.02, 0, cd); wA(cyl(0.025, 0.03, 0.4, 10), gold, 0, 0.22, 0, cd); for (let a = 0; a < 5; a++) { const ang = a / 5 * Math.PI * 2, rx = a ? Math.cos(ang) * 0.16 : 0, rz = a ? Math.sin(ang) * 0.16 : 0; if (a) wA(box(0.16, 0.015, 0.015), gold, rx / 2, 0.42, rz / 2, cd).rotation.y = -ang; wA(cyl(0.03, 0.03, 0.04, 10), gold, rx, 0.44, rz, cd); wA(cyl(0.016, 0.016, 0.14, 8), wPh({ color: '#fff8ec' }), rx, 0.53, rz, cd); }
    fsGlow(NX0(FSX + 400), 1.5, -1.6 + z, hex2('#ffb860'), 0.45, 'wmM'); }
  for (let k = 0; k < 4; k++) { const z = -1.8 + k * 1.2; for (const s of [-1, 1]) { const ch = new THREE.Group(); ch.position.set(s * 1.15, 0, z); T.add(ch); wA(box(0.5, 0.08, 0.5), vel2(), 0, 0.5, 0, ch); wA(box(0.08, 0.9, 0.5), vel2(), s * 0.22, 0.95, 0, ch); wA(box(0.06, 1.42, 0.06), gold, s * 0.24, 0.71, 0.22, ch); wA(box(0.06, 1.42, 0.06), gold, s * 0.24, 0.71, -0.22, ch); } }
  const thr = new THREE.Group(); thr.position.set(0, 0, -2.75); T.add(thr); wA(box(0.7, 0.1, 0.65), vel2(), 0, 0.55, 0, thr); wA(box(0.8, 1.7, 0.12), gold, 0, 1.2, -0.32, thr); wA(box(0.62, 1.4, 0.06), vel2(), 0, 1.15, -0.25, thr); wA(new THREE.SphereGeometry(0.09, 12, 8), gold, -0.36, 2.1, -0.32, thr); wA(new THREE.SphereGeometry(0.09, 12, 8), gold, 0.36, 2.1, -0.32, thr); for (const s of [-1, 1]) wA(box(0.08, 0.35, 0.6), gold, s * 0.38, 0.75, 0, thr);
  // chandelier
  const CH = new THREE.Group(); CH.position.set(0, 4.6, -1.6); g.add(CH); for (const [r, y] of [[1.0, 0], [0.6, 0.35]]) { const tr = wA(new THREE.TorusGeometry(r, 0.035, 8, 48), gold, 0, y, 0, CH); tr.rotation.x = Math.PI / 2; for (let a = 0; a < 10; a++) { const ang = a / 10 * Math.PI * 2; wA(cyl(0.016, 0.016, 0.12, 8), wPh({ color: '#fff8ec' }), Math.cos(ang) * r, y + 0.08, Math.sin(ang) * r, CH); wA(new THREE.SphereGeometry(0.03, 8, 6), wPh({ color: '#ffffff', transparent: true, opacity: 0.6, roughness: 0 }), Math.cos(ang) * r, y - 0.12, Math.sin(ang) * r, CH); } }
  wA(cyl(0.02, 0.02, 1.5, 6), gold, 0, 1.1, 0, CH); fsGlow(NX0(FSX + 400), 4.7, -1.6, hex2('#ffd890'), 1.6, 'wmM');
  nkL(g, 0, 4.2, -1.6, '#ffd8a0', 6, 16, 'wmM'); nkL(g, 0, 3.5, 3.5, '#ffe4c0', 3, 14, 'wmM');
  FSS.mirM = fsMirror(g, 4.4, 1.6, -Math.PI / 2 + 0.25, '#5a1424');
  // grand staircase on the right back
  for (let k = 0; k < 9; k++) wA(box(2.4, 0.2, 0.38), wPh({ color: '#f4ecdc', roughness: 0.2, clearcoat: 1 }), 4.8, 0.1 + k * 0.2, -1.6 - k * 0.38, g);
}
// ---------- bedroom extras (B): curtain with a knife shadow, note on the pillow ----------
const FSSHAD = cqT(512, 768, (g, W, H) => { g.fillStyle = '#eadcc0'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(120,90,60,0.25)'; for (let x = 0; x < W; x += 36) g.fillRect(x, 0, 10, H); });
const FSSHAD2 = cqT(512, 768, (g, W, H) => { g.fillStyle = '#eadcc0'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(120,90,60,0.25)'; for (let x = 0; x < W; x += 36) g.fillRect(x, 0, 10, H); g.fillStyle = 'rgba(16,10,18,0.9)';
  g.beginPath(); g.moveTo(170, 180); g.lineTo(240, 150); g.lineTo(310, 180); g.lineTo(290, 200); g.lineTo(190, 200); g.fill(); g.fillRect(205, 90, 90, 95); g.fillRect(180, 180, 140, 6); g.beginPath(); g.ellipse(250, 250, 62, 70, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(170, 300); g.quadraticCurveTo(250, 280, 330, 300); g.lineTo(380, 768); g.lineTo(120, 768); g.fill();
  g.beginPath(); g.moveTo(320, 320); g.lineTo(410, 230); g.lineTo(430, 250); g.lineTo(340, 345); g.fill(); g.beginPath(); g.moveTo(405, 232); g.lineTo(470, 110); g.lineTo(480, 120); g.lineTo(425, 250); g.fill(); });
const FSNOTE = cqT(512, 320, (g, W, H) => { g.fillStyle = '#f6eedc'; g.fillRect(0, 0, W, H); g.fillStyle = '#9a1414'; g.font = '900 64px Georgia'; g.textAlign = 'center'; g.fillText('I KNOW', W / 2, 120); g.fillText('WHAT YOU DID', W / 2, 220); });
{ const g = WMSET.B; const C = new THREE.Group(); C.position.set(0.9, 1.75, -2.3); g.add(C); FSS.curt = []; for (const s of [-1, 1]) { const pg2 = new THREE.PlaneGeometry(0.8, 1.9); { const uv = pg2.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 0.5 + (s > 0 ? 0.5 : 0)); } const m = wA(pg2, wPh({ map: FSSHAD, side: THREE.DoubleSide, roughness: 0.9, emissive: '#3a3448', emissiveIntensity: 0.25 }), s * 0.4, 0, 0, C, false); FSS.curt.push(m); }
  wA(cyl(0.02, 0.02, 1.9, 6), NM.gold, 0, 0.98, 0, C).rotation.z = Math.PI / 2;
  const nt = new THREE.Group(); nt.position.set(-1.6, 0.9, -1.75); g.add(nt); FSS.note = nt; const np = wA(new THREE.PlaneGeometry(0.34, 0.21), wPh({ map: FSNOTE, roughness: 0.9 }), 0, 0, 0, nt, false); np.rotation.x = -Math.PI / 2 + 0.25; }
// ---------- per-frame ----------
const fsUpdate = (S, t) => { const O = S.fs || {};
  FSS.faces.forEach((f, i) => { const want = O.wall === 0 ? null : (O.blink === i ? 'blink' : (O.wex && O.wex[i]) || null); const m = f.userData.m; const sk = f.userData.skin; const key = want === 'blink' ? f.userData.key + 'b' : want ? f.userData.key + want : f.userData.key + f.userData.ex; if (m.userData.k !== key) { m.userData.k = key; m.material.map = want === 'blink' ? fsFace(f.userData.key, 'calm', 1, sk) : fsFace(f.userData.key, want || f.userData.ex, 0, sk); m.material.needsUpdate = true; } });
  FSS.wall.visible = O.wall !== 0; FSS.diary.visible = !!O.diary; FSS.noret.visible = !!O.noret; FSS.note.visible = !!O.note;
  const sh = O.shadow ? FSSHAD2 : FSSHAD; FSS.curt.forEach((m, i) => { if (m.material.map !== sh) { m.material.map = sh; m.material.needsUpdate = true; } const op = O.curtain || 0; m.position.x = (i ? 1 : -1) * (0.4 + op * 0.55); m.scale.x = 1 - op * 0.55; });
  FSS.orbs.forEach((o, k) => { const a = t * 0.9 + k * 0.9; o.position.set(Math.cos(a) * 0.08, 0.08 + ((k * 0.13 + t * 0.05) % 0.3), Math.sin(a) * 0.08); });
  FSS.spoons.forEach((s, k) => (s.rotation.z = O.spin ? Math.sin(t * 6 + k) * 0.1 : 0)); };
// memory orb that flies out of a head (S.orb = [x,y,z,s], world coords)
const FSORB = new THREE.Group(); scene.add(FSORB); { const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 18, 12), wPh({ color: '#ffd8f0', emissive: '#ff8ad8', emissiveIntensity: 2.2 })); FSORB.add(m); const rg = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.008, 6, 32), new THREE.MeshBasicMaterial({ color: '#ffe8ff', transparent: true, opacity: 0.6 })); FSORB.add(rg); FSORB.userData.rg = rg; }
const fsPost = (S, t) => { const o = S.orb; FSORB.visible = !!o; if (o) { FSORB.position.set(o[0], o[1], o[2]); FSORB.scale.setScalar(o[3] || 1); FSORB.userData.rg.quaternion.copy(camera.quaternion); FSORB.userData.rg.rotation.z = t * 3; } };
Object.assign(PRESET, {
  fsP: wmP({ hemi: ['#ffd8c0', '#3a1a2a', 1.2], key: ['#ffe0c0', 1.2], sun: [0.3, 0.8, 0.6], env: WME.in, sat: 1.18, zones: ['wm', 'wmP', 'fx'] }),
  fsPe: wmP({ hemi: ['#b8b0d8', '#1a1020', 0.95], key: ['#c8c8ff', 0.8], sun: [0.3, 0.8, 0.6], env: WME.inN, zones: ['wm', 'wmP', 'fx'] }),
  fsE: wmP({ hemi: ['#d8e8ff', '#8a6a4a', 1.45], key: ['#fff2dc', 2.6], sun: [0.45, 0.85, 0.65], env: WME.day, wmsky: 'day', zones: ['wm', 'wmE', 'fx'] }),
  fsEn: wmP({ hemi: ['#7a90d8', '#1a1a2a', 1.2], key: ['#a8b8ff', 1.0], sun: [0.3, 0.8, 0.45], env: WME.night, wmsky: 'night', zones: ['wm', 'wmE', 'fx'] }),
  fsM: wmP({ hemi: ['#ffe8d0', '#4a1a20', 1.35], key: ['#fff0d8', 1.6], sun: [0.3, 0.8, 0.6], env: WME.in, sat: 1.16, zones: ['wm', 'wmM', 'fx'] }),
});
