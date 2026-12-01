
// ======================================================================================
// PICKPOCKET WORLD: luxury street extras (post box, newsstand, chalkboard), wallet macro desk,
// police station, thief hideout (soap + key wall), night suburb + clock tower, front door lock, kitchen
// ======================================================================================
const PKX = 20000; ZONE = 'pk';
const ptx = (g, s, x, y, size, col, font = 'Arial Black', align = 'center', w = 900) => { g.font = `${font.includes('px') ? '' : '900 '}${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y, w); };
const hand = (g, s, x, y, size, col = '#1e2a6a') => { g.font = `italic ${size}px "Z003", "URW Chancery L", "DejaVu Serif", serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); };
const PKG = new THREE.Group(); scene.add(PKG);
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, ...o });
const GLOSS = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.45, ...o });
const BRASS = new THREE.MeshStandardMaterial({ color: '#e8b848', metalness: 1, roughness: 0.2, envMapIntensity: 1.5 });
const SILV = new THREE.MeshStandardMaterial({ color: '#dfe4ea', metalness: 1, roughness: 0.18, envMapIntensity: 1.5 });
const tm = (tex, o = {}) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, ...o });
const pplane = (w, h, mat, x, y, z, ry = 0, rx_ = 0, parent = PKG) => { const m = add(new THREE.PlaneGeometry(w, h), mat, x, y, z, parent, false); m.rotation.set(rx_, ry, 0); return m; };

// ---------------- paper / card textures ----------------
const leatherTex = (base = '#6a3a1e') => canvasTex(512, 512, (g) => { const r = R(71); g.fillStyle = base; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,220,180'},${0.03 + r() * 0.05})`; g.fillRect(r() * 512, r() * 512, 2 + r() * 3, 1 + r() * 2); }
  const gr = g.createRadialGradient(200, 160, 20, 256, 256, 400); gr.addColorStop(0, 'rgba(255,220,170,.22)'); gr.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#e8c890'; g.lineWidth = 5; g.setLineDash([14, 10]); g.strokeRect(22, 22, 468, 468); g.setLineDash([]); });
const LEATHER = new THREE.MeshPhysicalMaterial({ map: leatherTex(), roughness: 0.45, clearcoat: 0.6, clearcoatRoughness: 0.25, envMapIntensity: 0.4 });
const LEATHER_IN = new THREE.MeshPhysicalMaterial({ map: leatherTex('#4a2614'), roughness: 0.5, clearcoat: 0.3, envMapIntensity: 0.3 });
const coinTex = (v, gold) => canvasTex(256, 256, (g) => { const c = 128; const gr = g.createRadialGradient(90, 80, 10, c, c, 130); gr.addColorStop(0, gold ? '#fff2b0' : '#ffffff'); gr.addColorStop(0.6, gold ? '#e0a830' : '#c8ccd4'); gr.addColorStop(1, gold ? '#9a6a10' : '#7a7e88'); g.fillStyle = gr; g.beginPath(); g.arc(c, c, 126, 0, 7); g.fill();
  g.strokeStyle = gold ? '#8a5a08' : '#6a6e78'; g.lineWidth = 8; g.beginPath(); g.arc(c, c, 108, 0, 7); g.stroke(); for (let k = 0; k < 60; k++) { const a = k / 60 * 6.283; g.fillStyle = gold ? '#a87a20' : '#8a8e98'; g.fillRect(c + Math.cos(a) * 118 - 2, c + Math.sin(a) * 118 - 2, 4, 4); } ptx(g, String(v), c, c + 6, 96, gold ? '#8a5a08' : '#5a5e68'); });
const photoTex = canvasTex(512, 384, (g) => { g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, 512, 384); const gr = g.createLinearGradient(0, 24, 0, 330); gr.addColorStop(0, '#8ac8f0'); gr.addColorStop(1, '#e8f4ff'); g.fillStyle = gr; g.fillRect(24, 24, 464, 300); g.fillStyle = '#6ab84a'; g.fillRect(24, 250, 464, 74);
  g.fillStyle = '#f4e0c0'; g.fillRect(300, 140, 150, 110); g.fillStyle = '#c8323a'; g.beginPath(); g.moveTo(290, 145); g.lineTo(375, 80); g.lineTo(460, 145); g.fill(); g.fillStyle = '#7a4a2a'; g.fillRect(360, 190, 30, 60); g.fillStyle = '#8ac8f0'; g.fillRect(318, 160, 30, 26); g.fillRect(405, 160, 30, 26);
  const kid = (x, y, s, c, hat) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y + 40 * s, 20 * s, 34 * s, 0, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1a1a'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 22 * s, 24 * s, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#2a1a1a'; g.fillRect(x - 9 * s, y - 4 * s, 4, 6); g.fillRect(x + 6 * s, y - 4 * s, 4, 6); g.beginPath(); g.arc(x, y + 8 * s, 7 * s, 0, 3.14); g.stroke(); if (hat) { g.fillStyle = hat; g.fillRect(x - 24 * s, y - 26 * s, 48 * s, 10 * s); } };
  kid(90, 170, 1.2, '#2a3a6a', '#2a2a30'); kid(160, 175, 1.15, '#c8406a', null); kid(215, 215, 0.8, '#e8b820', null); kid(255, 222, 0.7, '#4a9a5a', null);
  g.fillStyle = 'rgba(255,240,200,.12)'; g.fillRect(0, 0, 512, 384); hand(g, 'Summer 1952', 40, 352, 30, '#3a3a4a'); });
const ticketTex = canvasTex(256, 384, (g) => { g.fillStyle = '#fbf3dc'; g.fillRect(0, 0, 256, 384); g.fillStyle = '#c8283a'; g.fillRect(0, 0, 256, 64); ptx(g, 'CITY TRAM', 128, 34, 36, '#ffffff'); ptx(g, 'ADMIT ONE', 128, 100, 26, '#2a2a30'); ptx(g, 'FARE 10¢', 128, 170, 46, '#1a1a20');
  ptx(g, 'No 004213', 128, 240, 26, '#c8283a', 'Courier New'); g.strokeStyle = '#2a2a30'; g.lineWidth = 2; for (let y = 280; y < 360; y += 16) { g.beginPath(); g.moveTo(30, y); g.lineTo(226, y); g.stroke(); } g.fillStyle = '#c8c0a8'; for (let x = 8; x < 256; x += 20) { g.beginPath(); g.arc(x, 384, 6, 0, 7); g.fill(); } });
const idTex = canvasTex(512, 320, (g) => { g.fillStyle = '#f4f6fb'; g.fillRect(0, 0, 512, 320); g.fillStyle = '#2a4a9a'; g.fillRect(0, 0, 512, 58); ptx(g, 'CITY IDENTITY CARD', 256, 31, 34, '#ffffff'); g.fillStyle = '#dfe6f2'; g.fillRect(26, 80, 140, 170); g.strokeStyle = '#2a4a9a'; g.lineWidth = 3; g.strokeRect(26, 80, 140, 170);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 4; g.beginPath(); g.ellipse(96, 150, 40, 44, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#1e1e24'; g.fillRect(52, 100, 88, 16); g.fillRect(64, 84, 64, 20); g.fillStyle = '#2a2a3a'; g.beginPath(); g.ellipse(96, 240, 50, 36, 0, 3.14, 0); g.fill();
  ptx(g, 'NAME', 190, 92, 18, '#7a8090', 'Arial', 'left'); ptx(g, 'HENRY  PEABODY', 190, 120, 30, '#1a1a20', 'Arial Black', 'left', 300); ptx(g, 'ADDRESS', 190, 162, 18, '#7a8090', 'Arial', 'left'); ptx(g, '14 ELM STREET', 190, 196, 40, '#c8141e', 'Arial Black', 'left', 300);
  g.strokeStyle = '#8a90a0'; g.lineWidth = 2; g.beginPath(); g.moveTo(190, 262); g.lineTo(480, 262); g.stroke(); hand(g, 'H. Peabody', 200, 246, 30, '#1e2a6a'); });
const noteTex = (l1, l2) => canvasTex(640, 400, (g) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 640, 400); g.strokeStyle = '#d8d0c0'; g.lineWidth = 6; g.strokeRect(10, 10, 620, 380); hand(g, l1, 50, 140, 74); hand(g, l2, 50, 260, 74); g.strokeStyle = '#1e2a6a'; g.lineWidth = 3; g.beginPath(); g.moveTo(50, 310); g.bezierCurveTo(200, 300, 400, 320, 580, 300); g.stroke(); });
const NOTE1 = noteTex('Found this.', 'Be more careful.'), NOTE2 = noteTex('Told you to be', 'more careful.');
const paperTex = canvasTex(768, 1024, (g) => { g.fillStyle = '#f4efe0'; g.fillRect(0, 0, 768, 1024); ptx(g, 'The Daily Courier', 384, 70, 64, '#1a1a1a', 'italic 900 64px Georgia'); g.fillStyle = '#1a1a1a'; g.fillRect(30, 112, 708, 5); g.fillRect(30, 124, 708, 2);
  ptx(g, 'THE GENTLEMAN', 384, 205, 92, '#141414', 'Arial Black', 'center', 708); ptx(g, 'THIEF STRIKES', 384, 305, 92, '#141414', 'Arial Black', 'center', 708); ptx(g, 'AGAIN!', 384, 405, 92, '#c8141e', 'Arial Black', 'center', 708);
  g.fillStyle = '#d8d2c0'; g.fillRect(40, 470, 330, 330); g.fillStyle = '#1e1e24'; g.beginPath(); g.ellipse(205, 600, 120, 30, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(120, 600); g.quadraticCurveTo(130, 500, 205, 500); g.quadraticCurveTo(280, 500, 290, 600); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(205, 700, 70, 80, 0, 3.4, 6.0); g.fill(); ptx(g, '?', 205, 700, 90, '#1e1e24');
  ptx(g, 'WALLETS COME HOME', 560, 490, 26, '#141414', 'Arial Black', 'center', 330); for (let y = 530; y < 990; y += 22) { g.fillStyle = '#8a8478'; g.fillRect(400, y, 330 - ((y * 7) % 60), 8); } for (let y = 830; y < 990; y += 22) { g.fillStyle = '#8a8478'; g.fillRect(40, y, 330 - ((y * 3) % 50), 8); } });
const wantedTex = (n) => canvasTex(256, 360, (g) => { g.fillStyle = '#f0e2b8'; g.fillRect(0, 0, 256, 360); ptx(g, 'WANTED', 128, 40, 46, '#5a1a10'); g.fillStyle = '#ffffff'; g.strokeStyle = '#1a1a1a'; g.lineWidth = 5; g.beginPath(); g.ellipse(128, 170, 62, 70, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#1a1a1a'; g.fillRect(98, 160, 14, 6); g.fillRect(146, 160, 14, 6); g.beginPath(); g.moveTo(100, 205); g.lineTo(156, 200); g.stroke();
  if (n === 0) { g.fillStyle = '#6e6e78'; g.fillRect(40, 100, 176, 26); g.fillRect(80, 78, 96, 30); g.fillStyle = '#2a1e18'; g.fillRect(100, 185, 56, 10); } else if (n === 1) { g.fillStyle = '#2a1e18'; g.fillRect(70, 110, 116, 30); } else { g.fillStyle = '#8a3a1a'; g.beginPath(); g.arc(128, 210, 50, 0.2, 2.9); g.fill(); }
  ptx(g, ['GENTLEMAN?', 'BIG LOU', 'RED JACK'][n], 128, 280, 32, '#1a1a1a'); ptx(g, 'REWARD $' + [500, 200, 300][n], 128, 326, 26, '#5a1a10'); });
const boardTex = canvasTex(768, 512, (g) => { g.fillStyle = '#b8864a'; g.fillRect(0, 0, 768, 512); const r = R(5); for (let i = 0; i < 800; i++) { g.fillStyle = `rgba(90,50,20,${r() * 0.2})`; g.fillRect(r() * 768, r() * 512, 3, 3); } g.fillStyle = '#f4f0e0'; g.fillRect(200, 60, 360, 260); g.strokeStyle = '#8aa0c0'; g.lineWidth = 3; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(200 + k * 45, 60); g.lineTo(200 + k * 45, 320); g.stroke(); g.beginPath(); g.moveTo(200, 60 + k * 32); g.lineTo(560, 60 + k * 32); g.stroke(); }
  const pins = [[260, 120], [420, 160], [330, 260], [500, 280], [470, 100]]; g.strokeStyle = '#d8141e'; g.lineWidth = 4; g.beginPath(); pins.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); for (const [x, y] of pins) { g.fillStyle = '#d8141e'; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); }
  for (let k = 0; k < 4; k++) { g.fillStyle = ['#fff6a0', '#a0e8ff', '#ffc8d8', '#c8ffb0'][k]; g.fillRect(40 + (k % 2) * 600, 80 + Math.floor(k / 2) * 200, 110, 100); g.fillStyle = '#3a3a4a'; for (let l = 0; l < 4; l++) g.fillRect(52 + (k % 2) * 600, 100 + Math.floor(k / 2) * 200 + l * 18, 80, 6); } ptx(g, 'CASE 117', 384, 400, 54, '#3a1a10'); ptx(g, 'WHO IS HE?', 384, 460, 40, '#c8141e'); });

// ---------------- wallet ----------------
// open angle a: 0 = closed, PI = flat open. Origin at the spine bottom, leaves extend in +/- x.
const mkWallet = (s = 1) => { const G = new THREE.Group(); PKG.add(G); G.scale.setScalar(s); const W = 0.11, H = 0.09, T = 0.008;
  const leaf = (side) => { const P = new THREE.Group(); G.add(P); const sh = add(rbox(W, T, H, 0.004, 2), LEATHER, side * W / 2, T / 2, 0, P); const inner = add(rbox(W * 0.94, 0.002, H * 0.92, 0.0015, 2), LEATHER_IN, side * W / 2, T + 0.001, 0, P);
    if (side < 0) { for (let k = 0; k < 3; k++) add(rbox(W * 0.86, 0.0025, H * 0.3, 0.001, 2), LEATHER, -W / 2, T + 0.003 + k * 0.0012, -H * 0.24 + k * H * 0.2, P); const id = pplane(W * 0.78, H * 0.48, tm(idTex), -W / 2, T + 0.0028, -H * 0.2, 0, -Math.PI / 2, P); id.position.z = -H * 0.16; }
    else { for (let k = 0; k < 3; k++) { const b = add(box(W * 0.84, 0.0008, H * 0.5), M(['#5aa86a', '#4a985a', '#6ab87a'][k], { roughness: 0.8 }), W / 2, T + 0.002 + k * 0.0009, -H * 0.2 + k * 0.004, P, false); } add(rbox(W * 0.9, 0.003, H * 0.42, 0.001, 2), LEATHER, W / 2, T + 0.005, H * 0.22, P); }
    return P; };
  const L = leaf(-1), Rt = leaf(1); G.userData = { L, R: Rt, W, H }; G.visible = false; return G; };
const setWallet = (G, o) => { G.visible = true; G.position.set(...o.p); G.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); const a = o.open ?? Math.PI; G.userData.L.rotation.z = -(Math.PI - a) / 2; G.userData.R.rotation.z = (Math.PI - a) / 2; G.scale.setScalar(o.s || 1); };

// ---------------- 1) street extras on the luxury downtown (TWX) ----------------
const PBX = TWX + 3.4, PBZ = 6.55; // red pillar post box on the north sidewalk, next to a lamp
const POSTBOX = (() => { const G = new THREE.Group(); G.position.set(PBX, 0.18, PBZ); TOWN.add(G); const red = GLOSS('#c8141e');
  add(cyl(0.34, 0.36, 0.12, 28), M('#1a1a1e', { roughness: 0.4 }), 0, 0.06, 0, G); add(cyl(0.3, 0.3, 1.3, 32), red, 0, 0.77, 0, G); add(cyl(0.34, 0.34, 0.08, 32), red, 0, 1.44, 0, G);
  const cap = add(new THREE.SphereGeometry(0.32, 32, 12, 0, 6.283, 0, Math.PI / 2), red, 0, 1.48, 0, G); add(cyl(0.05, 0.07, 0.08, 12), red, 0, 1.8, 0, G);
  add(rbox(0.36, 0.06, 0.08, 0.02), M('#0a0a0c', { roughness: 0.3 }), 0, 1.24, -0.27, G); add(rbox(0.42, 0.03, 0.12, 0.012), red, 0, 1.29, -0.3, G);
  const plq = pplane(0.3, 0.12, tm(canvasTex(256, 100, (g) => { g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, 256, 100); g.strokeStyle = '#1a1a1a'; g.lineWidth = 6; g.strokeRect(4, 4, 248, 92); ptx(g, 'LETTERS', 128, 52, 46, '#1a1a1a'); })), 0, 1.08, -0.302, Math.PI, 0, G);
  const crest = pplane(0.2, 0.2, new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (g) => { g.clearRect(0, 0, 128, 128); ptx(g, 'POST', 64, 64, 34, '#f2c84a'); }), transparent: true, metalness: 0.6, roughness: 0.3 }), 0, 0.85, -0.302, Math.PI, 0, G);
  add(box(0.34, 0.5, 0.02), red, 0, 0.55, -0.295, G); add(cyl(0.025, 0.025, 0.02, 10), BRASS, 0.12, 0.6, -0.31, G).rotation.x = Math.PI / 2;
  return G; })();
const NEWS = (() => { const G = new THREE.Group(); G.position.set(TWX - 9.5, 0.18, 8.7); TOWN.add(G); const grn = GLOSS('#1e5a3a');
  add(rbox(3.2, 2.4, 1.6, 0.06), grn, 0, 1.2, 0, G); add(rbox(3.6, 0.14, 2.0, 0.05), grn, 0, 2.5, -0.1, G);
  const sg = pplane(3.0, 0.4, tm(canvasTex(1024, 140, (g) => { g.fillStyle = '#f4ead0'; g.fillRect(0, 0, 1024, 140); ptx(g, 'NEWS  ·  PAPERS  ·  MAGAZINES', 512, 72, 72, '#1e3a2a'); })), 0, 2.2, -0.82, Math.PI, 0, G);
  const mags = pplane(2.9, 1.3, tm(canvasTex(1024, 460, (g) => { g.fillStyle = '#1a3a2a'; g.fillRect(0, 0, 1024, 460); const r = R(9); for (let y = 0; y < 2; y++) for (let x = 0; x < 8; x++) { const X = 14 + x * 126, Y = 14 + y * 222, c = ['#e8b820', '#c8283a', '#2a6ad8', '#f4f0e0', '#8a2a8a', '#2a9a6a'][Math.floor(r() * 6)]; g.fillStyle = c; g.fillRect(X, Y, 116, 206); g.fillStyle = '#ffffff'; g.fillRect(X + 10, Y + 12, 96, 26); g.fillStyle = 'rgba(0,0,0,.6)'; g.beginPath(); g.arc(X + 58, Y + 120, 34, 0, 7); g.fill(); g.fillStyle = '#ffffff'; for (let l = 0; l < 3; l++) g.fillRect(X + 12, Y + 168 + l * 10, 80, 5); } })), 0, 1.35, -0.81, Math.PI, 0, G);
  for (let k = 0; k < 3; k++) { const st = add(box(0.9, 0.18, 0.6), tm(paperTex), -1 + k * 1.0, 0.92, -1.05, G); st.rotation.x = -0.25; } add(box(3.2, 0.06, 0.7), M('#5a3a20'), 0, 0.82, -1.05, G);
  return G; })();
const CHALK = (() => { const [c, g] = cv(512, 640); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const G = new THREE.Group(); G.position.set(TWX - 3.2, 0.18, 7.4); TOWN.add(G); const wd = M('#8a5a2a');
  for (const s of [-1, 1]) { const f = new THREE.Group(); f.rotation.x = s * 0.2; f.position.z = 0; G.add(f); add(box(0.86, 1.1, 0.04), wd, 0, 0.62, s * 0.12, f); const bd = pplane(0.74, 0.96, tm(t, { roughness: 0.9 }), 0, 0.64, s * 0.12 + s * 0.025, s > 0 ? 0 : Math.PI, 0, f); }
  G.rotation.y = 0.5; G.userData = { c, g, t, v: -1 }; return G; })();
const drawChalk = (n) => { const U = CHALK.userData; if (U.v === n) return; U.v = n; const g = U.g; g.fillStyle = '#1e3a2e'; g.fillRect(0, 0, 512, 640); const r = R(3); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.05})`; g.fillRect(r() * 512, r() * 640, 30, 2); }
  ptx(g, 'WALLETS', 256, 110, 74, '#f4f4ee', 'Comic Sans MS'); ptx(g, 'RETURNED', 256, 200, 74, '#f4f4ee', 'Comic Sans MS'); g.strokeStyle = '#f4f4ee'; g.lineWidth = 5; g.beginPath(); g.moveTo(60, 250); g.lineTo(452, 250); g.stroke(); ptx(g, String(n), 256, 400, 190, '#fff8c0', 'Comic Sans MS'); ptx(g, 'so far!', 256, 560, 50, '#ffd84a', 'Comic Sans MS'); U.t.needsUpdate = true; };
drawChalk(100);

// ---------------- 2) wallet macro desk (thief's workshop) ----------------
const WD = { x: PKX, y: 0.82, z: 0 }; ZONE = 'pkdesk';
const DESK = (() => { const G = new THREE.Group(); G.position.set(WD.x, 0, WD.z); PKG.add(G); const wood = pbr('fine_grained_wood', [2, 1], { color: '#b8784a' });
  add(rbox(2.4, 0.08, 1.1, 0.02), wood, 0, WD.y - 0.04, 0, G); add(box(1.6, 0.01, 0.8), M('#2a6a44', { roughness: 0.95 }), 0, WD.y + 0.005, 0, G); for (const x of [-1.05, 1.05]) add(box(0.25, 0.78, 1.0), wood, x, 0.39, 0, G);
  for (let k = 0; k < 3; k++) { add(box(0.24, 0.2, 0.02), wood, 1.05, 0.2 + k * 0.24, -0.51, G); add(new THREE.SphereGeometry(0.02, 10, 8), BRASS, 1.05, 0.2 + k * 0.24, -0.53, G); }
  // back wall + window
  const wp = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g) => { g.fillStyle = '#6a5a8a'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#7a6a9a'; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256); g.fillStyle = '#e8c25a55'; for (let y = 16; y < 256; y += 64) for (let x = 16; x < 256; x += 64) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } }, 6, 3), roughness: 0.8 });
  add(box(6, 3.4, 0.1), wp, 0, 1.7, 0.95, G); add(box(6, 0.9, 0.12), pbr('fine_grained_wood', [3, 1], { color: '#7a4a2a' }), 0, 0.45, 0.92, G);
  add(box(6, 0.1, 4), pbr('wood_floor_worn', [3, 2], { color: '#a8704a' }), 0, -0.05, -1, G);
  // corkboard with pinned notes on the wall
  add(box(1.2, 0.8, 0.04), M('#b8864a'), -0.9, 1.8, 0.88, G); for (let k = 0; k < 5; k++) { const n = pplane(0.18, 0.14, M(['#fff6a0', '#ffffff', '#a0e8ff', '#ffc8d8', '#fbf8ee'][k]), -1.3 + k * 0.2, 1.75 + (k % 2) * 0.2, 0.855, Math.PI, 0, G); n.rotation.z = (k - 2) * 0.08; }
  // desk lamp (brass + green shade) with warm glow
  add(cyl(0.09, 0.11, 0.03, 20), BRASS, 0.7, WD.y + 0.015, 0.25, G); add(cyl(0.012, 0.012, 0.36, 8), BRASS, 0.7, WD.y + 0.2, 0.25, G); const sh = add(cyl(0.06, 0.16, 0.12, 24, 1, true), GLOSS('#1e7a4a', { side: THREE.DoubleSide }), 0.62, WD.y + 0.4, 0.2, G); sh.rotation.z = 0.5;
  // pen pot, ink, rubber stamp, envelopes
  add(cyl(0.05, 0.05, 0.12, 16), GLOSS('#2a4a9a'), -0.65, WD.y + 0.06, 0.3, G); for (let k = 0; k < 4; k++) { const p = add(cyl(0.006, 0.006, 0.18, 6), M(['#c8141e', '#1a1a1a', '#e8b820', '#2a6ad8'][k]), -0.65 + (k - 1.5) * 0.015, WD.y + 0.14, 0.3, G); p.rotation.z = (k - 1.5) * 0.15; }
  add(cyl(0.035, 0.04, 0.05, 16), new THREE.MeshPhysicalMaterial({ color: '#1a2a4a', roughness: 0.05, transmission: 0, clearcoat: 1 }), -0.45, WD.y + 0.025, 0.35, G);
  for (let k = 0; k < 4; k++) add(box(0.22, 0.004, 0.11), M('#f4ecd8'), -0.55, WD.y + 0.01 + k * 0.005, -0.25, G).rotation.y = k * 0.1;
  return G; })();
const lampD = lamp(WD.x + 0.62, WD.y + 0.35, 0.2, '#ffd08a', 3, 6, 0.4);

// ---------------- REALISTIC wallet + coins (overrides the simple ones) ----------------
// leather: pebbled grain (colour map + matching bump map), darker worn edges, waxed sheen
const grainCanvas = (w, h, seed, base, dark, light, edge) => { const [c, g] = cv(w, h); const r = R(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 26; i++) { const x = r() * w, y = r() * h, s = 1.5 + r() * 3.5; g.fillStyle = r() < 0.5 ? dark : light; g.globalAlpha = 0.18 + r() * 0.22; g.beginPath(); g.ellipse(x, y, s, s * (0.6 + r() * 0.5), r() * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1; for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(0,0,0,${0.05 + r() * 0.08})`; g.lineWidth = 0.8 + r(); g.beginPath(); let x = r() * w, y = r() * h; g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 60; y += (r() - 0.5) * 30; g.lineTo(x, y); } g.stroke(); }
  if (edge) { const gr = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.max(w, h) * 0.62); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(20,8,2,.55)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d8b484'; g.lineWidth = 3.2; g.setLineDash([9, 6]); g.strokeRect(26, 26, w - 52, h - 52); g.setLineDash([]); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 1.5; g.setLineDash([9, 6]); g.strokeRect(27.5, 28.5, w - 52, h - 52); g.setLineDash([]); }
  return c; };
const LTEX = (seed, base, dark, light, edge = true) => { const c = grainCanvas(1024, 820, seed, base, dark, light, edge); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const b = grainCanvas(1024, 820, seed, '#808080', '#303030', '#d0d0d0', false); const bt = new THREE.CanvasTexture(b); return [t, bt]; };
const [LT1, LB1] = LTEX(71, '#5a2c14', '#2a1006', '#8a5030'), [LT2, LB2] = LTEX(72, '#3e1c0c', '#1a0804', '#6a3a20');
const LEATHER_R = new THREE.MeshPhysicalMaterial({ map: LT1, bumpMap: LB1, bumpScale: 0.6, roughness: 0.5, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new THREE.Color('#c89a6a'), clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.5 });
const LEATHER_RI = new THREE.MeshStandardMaterial({ map: LT2, bumpMap: LB2, bumpScale: 0.5, roughness: 0.6, envMapIntensity: 0.4 });
const EDGE_R = new THREE.MeshStandardMaterial({ color: '#2a1206', roughness: 0.35 });
// bank cards / banknotes
const bankCard = (seed, c1, c2, name) => canvasTex(512, 324, (g) => { const r = R(seed); const gr = g.createLinearGradient(0, 0, 512, 324); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); g.roundRect(0, 0, 512, 324, 26); g.fill();
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(420, 40, 160, 0, 7); g.fill(); ptx(g, name, 30, 48, 34, '#ffffff', 'Arial Black', 'left'); const cg = g.createLinearGradient(40, 110, 120, 170); cg.addColorStop(0, '#f8e0a0'); cg.addColorStop(1, '#b8902a'); g.fillStyle = cg; g.beginPath(); g.roundRect(40, 108, 82, 62, 10); g.fill(); g.strokeStyle = '#8a6a1a'; g.lineWidth = 2; for (const y of [128, 148]) { g.beginPath(); g.moveTo(40, y); g.lineTo(122, y); g.stroke(); }
  ptx(g, '4021  8890  1352  ' + String(1000 + Math.floor(r() * 8999)), 40, 222, 34, '#f4f4f4', 'Courier New', 'left'); ptx(g, 'H. PEABODY', 40, 280, 26, '#f4f4f4', 'Courier New', 'left'); });
const noteBill = canvasTex(1024, 440, (g) => { g.fillStyle = '#dfe8d4'; g.fillRect(0, 0, 1024, 440); g.strokeStyle = '#3a5a3a'; g.lineWidth = 10; g.strokeRect(14, 14, 996, 412); g.lineWidth = 2; for (let k = 0; k < 60; k++) { g.strokeStyle = `rgba(40,80,50,${0.15})`; g.beginPath(); g.ellipse(512, 220, 80 + k * 6, 40 + k * 3, 0, 0, 7); g.stroke(); }
  g.fillStyle = '#efe8d8'; g.beginPath(); g.ellipse(512, 220, 120, 150, 0, 0, 7); g.fill(); g.strokeStyle = '#3a5a3a'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#5a6a5a'; g.beginPath(); g.ellipse(500, 200, 60, 74, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(510, 330, 90, 60, 0, 3.14, 0); g.fill();
  ptx(g, 'CITY RESERVE NOTE', 512, 60, 48, '#2a4a2a', 'Georgia'); ptx(g, '10', 90, 90, 90, '#2a4a2a', 'Georgia'); ptx(g, '10', 934, 350, 90, '#2a4a2a', 'Georgia'); ptx(g, 'TEN DOLLARS', 512, 400, 44, '#2a4a2a', 'Georgia'); ptx(g, 'B 04213977 A', 220, 300, 30, '#2a6a3a', 'Courier New'); });
const NOTEB = new THREE.MeshStandardMaterial({ map: noteBill, roughness: 0.85, side: THREE.DoubleSide });
const CARDS = [bankCard(1, '#1a2a6a', '#3a6ad8', 'CITY BANK'), bankCard(2, '#6a1a2a', '#c8384a', 'MERCHANTS'), bankCard(3, '#2a2a2a', '#7a7a7a', 'CLUB CARD')].map((t) => new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.6 }));
const PVC = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transparent: true, opacity: 0.22, clearcoat: 1, envMapIntensity: 1.2, depthWrite: false });
// real proportions (metres): bifold 0.112 x 0.09 per leaf, closed thickness ~0.018
const mkWalletR = () => { const G = new THREE.Group(); PKG.add(G); const W = 0.112, H = 0.09, T = 0.0035;
  const leaf = (side) => { const P = new THREE.Group(); G.add(P); const cx_ = side * (W / 2 + 0.002);
    add(box(W, T, H), LEATHER_R, cx_, T / 2, 0, P); add(box(W - 0.002, 0.0012, H - 0.002), LEATHER_R, cx_, -0.0002, 0, P);
    add(box(W * 0.97, 0.0016, H * 0.97), LEATHER_RI, cx_, T + 0.0006, 0, P);
    const flat = (w, h, mat, x, y, z) => { const m = pplane(w, h, mat, x, y, z, 0, -Math.PI / 2, P); m.rotation.z = Math.PI; m.castShadow = true; return m; };
    if (side < 0) { // card slots: staggered leather pockets, each card's top edge peeks out (far edge = +z)
      for (let k = 0; k < 3; k++) { const top = H / 2 - 0.007 - k * 0.013, y = T + 0.0012 + k * 0.0013;
        flat(0.092, 0.058, CARDS[k], cx_, y, top - 0.029);
        add(box(W * 0.94, 0.0011, top - 0.009 + H / 2 - 0.004), LEATHER_RI, cx_, y + 0.0007, (top - 0.009 - H / 2 + 0.004) / 2, P); }
      flat(0.06, 0.012, new THREE.MeshBasicMaterial({ map: canvasTex(256, 52, (g) => { g.fillStyle = '#e0c08a'; g.fillRect(0, 0, 256, 52); ptx(g, 'GENUINE LEATHER', 128, 28, 26, '#6a3a1a', 'Georgia'); }) }), cx_, T + 0.0055, -H / 2 + 0.01); }
    else { // bill compartment (bills peek out of the top) + front panel with a clear ID window
      for (let k = 0; k < 4; k++) { const b = flat(0.104, 0.046, NOTEB, cx_ + (k - 1.5) * 0.0015, T + 0.0012 + k * 0.0005, H / 2 - 0.02 - k * 0.0025); b.rotation.z = Math.PI + (k - 1.5) * 0.02; }
      add(box(W * 0.95, 0.0014, H * 0.68), LEATHER_RI, cx_, T + 0.0042, -H * 0.15, P);
      flat(0.066, 0.042, tm(idTex, { roughness: 0.35 }), cx_, T + 0.0051, -H * 0.17); add(box(0.07, 0.0004, 0.046), PVC, cx_, T + 0.0056, -H * 0.17, P, false); }
    return P; };
  const L = leaf(-1), Rt = leaf(1); for (const P of [L, Rt]) { const Y0 = T + 0.006; P.children.forEach((c) => (c.position.y -= Y0)); P.position.y = Y0; } add(cyl(0.0035, 0.0035, H * 0.98, 12), LEATHER_R, 0, T + 0.003, 0, G).rotation.x = Math.PI / 2; G.userData = { L, R: Rt, W, H }; G.visible = false; return G; };
// coins: true size, reeded / smooth edges, relief face from a bump map, copper / nickel / brass alloys
const coinFace = (label, year, alloy) => { const make = (bump) => canvasTex(512, 512, (g) => { const c = 256; const col = bump ? null : alloy;
    if (bump) { g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, 512, 512); } else { const gr = g.createRadialGradient(170, 150, 20, c, c, 260); gr.addColorStop(0, col[0]); gr.addColorStop(0.55, col[1]); gr.addColorStop(1, col[2]); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
      const r = R(label.length * 7); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${r() * 0.06})`; g.fillRect(r() * 512, r() * 512, 2, 2); } }
    const hi = bump ? '#e8e8e8' : 'rgba(255,255,255,.35)', lo = bump ? '#303030' : 'rgba(0,0,0,.35)';
    g.lineWidth = 10; g.strokeStyle = hi; g.beginPath(); g.arc(c, c, 236, 0, 7); g.stroke(); g.strokeStyle = lo; g.lineWidth = 4; g.beginPath(); g.arc(c, c, 228, 0, 7); g.stroke();
    // profile bust (relief)
    g.fillStyle = hi; g.beginPath(); g.moveTo(190, 380); g.bezierCurveTo(170, 300, 170, 200, 230, 150); g.bezierCurveTo(290, 110, 350, 150, 345, 210); g.lineTo(362, 250); g.lineTo(342, 262); g.lineTo(348, 290); g.bezierCurveTo(330, 310, 310, 318, 300, 330); g.lineTo(320, 380); g.closePath(); g.fill();
    g.strokeStyle = lo; g.lineWidth = 3; g.stroke(); for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(250, 190, 30 + k * 9, 3.6, 4.9); g.stroke(); }
    g.save(); g.translate(c, c); g.font = '900 40px Georgia'; g.fillStyle = hi; g.textAlign = 'center'; const txt0 = 'LIBERTY'; for (let i = 0; i < txt0.length; i++) { g.save(); g.rotate(-0.75 + i * 0.22); g.fillText(txt0[i], 0, -186); g.restore(); } g.restore();
    g.font = '900 34px Georgia'; g.fillStyle = hi; g.textAlign = 'center'; g.fillText(year, 400, 400); g.font = '900 30px Georgia'; g.fillText(label, 120, 330); });
  return [make(false), make(true)]; };
const edgeTex = (alloy, reeded) => canvasTex(512, 16, (g) => { g.fillStyle = alloy[1]; g.fillRect(0, 0, 512, 16); if (reeded) for (let x = 0; x < 512; x += 4) { g.fillStyle = alloy[2]; g.fillRect(x, 0, 2, 16); } });
const ALLOY = { gold: ['#fff4c0', '#e8b43a', '#8a5a0a'], gold2: ['#fff0b0', '#d8a028', '#7a4a08'], copper: ['#ffcfa0', '#c8743a', '#6a3416'], nickel: ['#f4f2ee', '#b4b2ae', '#5e5c58'], brass: ['#fff2b0', '#d8a838', '#7a5a10'] };
const COIN_SPECS = [['25¢', 'gold', 0.01213, 0.00175, true], ['10¢', 'gold2', 0.00895, 0.00135, true], ['5¢', 'gold', 0.0106, 0.00195, true], ['1¢', 'gold2', 0.0095, 0.00152, false], ['$1', 'brass', 0.0132, 0.002, true]];
const COINS_R = COIN_SPECS.map(([lab, al, rad_, th, reed], i) => { const A = ALLOY[al]; const [ft, fb] = coinFace(lab, String(1948 + i), A);
  const face = new THREE.MeshStandardMaterial({ map: ft, bumpMap: fb, bumpScale: 1.4, metalness: 0.75, roughness: 0.36, envMapIntensity: 0.55 }); const side = new THREE.MeshStandardMaterial({ map: edgeTex(A, reed), metalness: 0.75, roughness: 0.35, envMapIntensity: 0.55 });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rad_, rad_, th, 48), [side, face, face]); m.castShadow = true; m.receiveShadow = true; m.userData.th = th; PKG.add(m); m.visible = false; return m; });

// ---------------- DETAILED gold coins: lathe body (raised rim, recessed field, bevelled edge) + engraved face discs ----------------
const coinArt = (label, year, alloy, seed, bump) => canvasTex(1024, 1024, (g) => { const c = 512, r = R(seed);
  const base = bump ? null : alloy; const HI = bump ? '#ffffff' : alloy[0], MID = bump ? '#909090' : alloy[1], LO = bump ? '#202020' : alloy[2];
  // field: brushed metal with soft radial sheen
  if (bump) { g.fillStyle = '#808080'; g.fillRect(0, 0, 1024, 1024); } else { const gr = g.createRadialGradient(360, 300, 40, c, c, 560); gr.addColorStop(0, alloy[0]); gr.addColorStop(0.5, alloy[1]); gr.addColorStop(1, alloy[2]); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,250,220'},${r() * 0.05})`; g.fillRect(r() * 1024, r() * 1024, 1 + r() * 3, 1); } }
  // embossed helper: draws a shape 3 times (shadow offset, highlight offset, face) for a raised look
  const emboss = (fn) => { g.save(); g.translate(5, 6); g.fillStyle = LO; g.strokeStyle = LO; fn(); g.restore(); g.save(); g.translate(-3, -3); g.fillStyle = HI; g.strokeStyle = HI; fn(); g.restore(); g.fillStyle = bump ? '#d0d0d0' : MID; g.strokeStyle = bump ? '#d0d0d0' : MID; fn(); };
  // inner bead ring + rim line
  g.lineWidth = 6; emboss(() => { g.beginPath(); g.arc(c, c, 462, 0, 7); g.stroke(); });
  for (let k = 0; k < 120; k++) { const a = k / 120 * Math.PI * 2; emboss(() => { g.beginPath(); g.arc(c + Math.cos(a) * 440, c + Math.sin(a) * 440, 5, 0, 7); g.fill(); }); }
  // profile bust facing left, with hair waves, laurel and neck truncation
  emboss(() => { g.beginPath(); g.moveTo(400, 720); g.bezierCurveTo(360, 620, 350, 470, 420, 380); g.bezierCurveTo(470, 300, 590, 280, 640, 340); g.bezierCurveTo(680, 380, 690, 430, 676, 470); g.lineTo(706, 520); g.lineTo(672, 534); g.lineTo(684, 566);
    g.lineTo(664, 580); g.bezierCurveTo(668, 610, 640, 630, 610, 640); g.lineTo(640, 720); g.closePath(); g.fill(); });
  g.lineWidth = 5; g.strokeStyle = LO; for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(510, 420, 50 + k * 16, 3.5, 4.8); g.stroke(); }
  g.strokeStyle = HI; g.lineWidth = 3; for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(507, 417, 50 + k * 16, 3.5, 4.8); g.stroke(); }
  for (let k = 0; k < 8; k++) { const x = 470 + k * 22, y = 340 + Math.sin(k) * 8; emboss(() => { g.beginPath(); g.ellipse(x, y, 16, 7, -0.5 + k * 0.12, 0, 7); g.fill(); }); }
  g.strokeStyle = LO; g.lineWidth = 4; g.beginPath(); g.moveTo(642, 452); g.lineTo(660, 456); g.stroke(); g.beginPath(); g.arc(606, 470, 10, 0, 7); g.stroke();
  // lettering around the rim
  const arcText = (txt0, rad_, a0, step, size, inv) => { g.save(); g.translate(c, c); g.font = `900 ${size}px Georgia`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < txt0.length; i++) { g.save(); g.rotate(a0 + i * step); g.translate(0, inv ? rad_ : -rad_); if (inv) g.rotate(Math.PI); emboss(() => g.fillText(txt0[i], 0, 0)); g.restore(); } g.restore(); };
  arcText('LIBERTY', 360, -0.82, 0.27, 86, false); arcText('UNITED CITY', 372, 1.35, -0.25, 58, true);
  for (let k = 0; k < 7; k++) { const a = -2.35 + k * 0.12; emboss(() => { g.save(); g.translate(c + Math.cos(a) * 370, c + Math.sin(a) * 370); g.beginPath(); for (let q = 0; q < 10; q++) { const rr = q % 2 ? 9 : 22, aa = q / 10 * Math.PI * 2; g.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } g.closePath(); g.fill(); g.restore(); }); }
  g.font = '900 64px Georgia'; g.textAlign = 'center'; emboss(() => g.fillText(year, 770, 760)); g.font = '900 80px Georgia'; emboss(() => g.fillText(label, 250, 640));
  if (!bump) { const sh = g.createLinearGradient(200, 150, 800, 900); sh.addColorStop(0, 'rgba(255,255,240,.18)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = sh; g.fillRect(0, 0, 1024, 1024); } });
const reedTex = (alloy, reeded) => canvasTex(1024, 32, (g) => { const gr = g.createLinearGradient(0, 0, 0, 32); gr.addColorStop(0, alloy[0]); gr.addColorStop(0.5, alloy[1]); gr.addColorStop(1, alloy[2]); g.fillStyle = gr; g.fillRect(0, 0, 1024, 32); if (reeded) for (let x = 0; x < 1024; x += 6) { g.fillStyle = alloy[2]; g.fillRect(x, 0, 2, 32); g.fillStyle = 'rgba(255,255,230,.5)'; g.fillRect(x + 2, 0, 1, 32); } });
const mkCoinD = (lab, al, rad_, th, reed, i) => { const A = ALLOY[al]; const G = new THREE.Group(); PKG.add(G); G.visible = false;
  const body = new THREE.MeshStandardMaterial({ color: A[1], metalness: 0.85, roughness: 0.3, envMapIntensity: 0.6, side: THREE.DoubleSide });
  const edge = new THREE.MeshStandardMaterial({ map: reedTex(A, reed), metalness: 0.85, roughness: 0.32, envMapIntensity: 0.6 });
  // edge band (cylinder side only) + raised rim rings (lathe) on both faces
  const ed = new THREE.Mesh(new THREE.CylinderGeometry(rad_, rad_, th * 0.86, 64, 1, true), edge); ed.castShadow = true; G.add(ed);
  const prof = [[rad_ * 0.84, th * 0.36], [rad_ * 0.9, th * 0.5], [rad_ * 0.975, th * 0.5], [rad_, th * 0.43]].map(([x, y]) => new THREE.Vector2(x, y));
  for (const s of [1, -1]) { const lg = new THREE.LatheGeometry(prof, 64); const m = new THREE.Mesh(lg, body); m.scale.y = s; m.visible = s > 0; m.castShadow = true; G.add(m);
    const ft = coinArt(lab, String(1948 + i), A, 40 + i, false), fb = coinArt(lab, String(1948 + i), A, 40 + i, true);
    for (const tx of [ft, fb]) { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(-1, -1); tx.offset.set(1, 1); tx.needsUpdate = true; }
    const fm = new THREE.MeshStandardMaterial({ map: ft, bumpMap: fb, bumpScale: 2.0, metalness: 0.8, roughness: 0.34, envMapIntensity: 0.6 });
    const f = new THREE.Mesh(new THREE.CircleGeometry(rad_ * 0.86, 64), fm); f.rotation.x = -s * Math.PI / 2; f.position.y = s * th * 0.36; f.rotation.z = s > 0 ? Math.PI : 0; f.receiveShadow = true; G.add(f); }
  G.userData.th = th; return G; };
const COINS_D = COIN_SPECS.map(([lab, al, rad_, th, reed], i) => mkCoinD(lab, al, rad_, th, reed, i));
COINS_R.forEach((c) => (c.visible = false));

const W1 = mkWalletR(); // hero wallet (realistic)
const coinM = [[25, true], [10, true], [5, false], [10, false], [1, false]].map(([v, gd]) => [tm(coinTex(v, gd), { metalness: 0.9, roughness: 0.25, envMapIntensity: 1.3 }), new THREE.MeshStandardMaterial({ color: gd ? '#c8962a' : '#a8acb4', metalness: 1, roughness: 0.3 })]);
const COINS_OLD = coinM.map(([top, side]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.002, 28), [side, top, top]); m.castShadow = true; PKG.add(m); return m; });
const PHOTO = pplane(0.075, 0.056, tm(photoTex, { roughness: 0.4 }), 0, 0, 0, 0, -Math.PI / 2); PHOTO.castShadow = true;
const TICKET = pplane(0.03, 0.045, tm(ticketTex), 0, 0, 0, 0, -Math.PI / 2);
const IDC = pplane(0.08, 0.05, tm(idTex, { roughness: 0.3 }), 0, 0, 0, 0, -Math.PI / 2);
const NOTEC = pplane(0.08, 0.05, tm(NOTE1), 0, 0, 0, 0, -Math.PI / 2);
const NOTEK = pplane(0.34, 0.21, tm(NOTE2), 0, 0, 0, 0, -Math.PI / 2);
// brass key (shape extruded): bow ring + shaft + bit teeth
const keyGeo = (() => { const s = new THREE.Shape(); s.absarc(0, 0, 0.012, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, 0.005, 0, Math.PI * 2, true); s.holes.push(h);
  const b = new THREE.Shape(); b.moveTo(0.01, -0.0028); b.lineTo(0.058, -0.0028); b.lineTo(0.058, -0.009); b.lineTo(0.054, -0.009); b.lineTo(0.052, -0.006); b.lineTo(0.048, -0.0095); b.lineTo(0.044, -0.006); b.lineTo(0.04, -0.009); b.lineTo(0.036, -0.0028 - 0.001); b.lineTo(0.034, -0.0028); b.lineTo(0.034, 0.0028); b.lineTo(0.01, 0.0028); b.lineTo(0.01, -0.0028);
  const g1 = new THREE.ExtrudeGeometry(s, { depth: 0.002, bevelEnabled: true, bevelSize: 0.0006, bevelThickness: 0.0006, bevelSegments: 2 }); const g2 = new THREE.ExtrudeGeometry(b, { depth: 0.002, bevelEnabled: true, bevelSize: 0.0004, bevelThickness: 0.0004, bevelSegments: 1 }); return BufferGeometryUtils.mergeGeometries([g1.toNonIndexed(), g2.toNonIndexed()]); })();
const mkKey = (mat = BRASS, tag = true) => { const G = new THREE.Group(); PKG.add(G); const k = add(keyGeo, mat, 0, 0, 0, G); if (tag) { const t = add(rbox(0.018, 0.026, 0.002, 0.002), M('#d8202a', { roughness: 0.5 }), -0.022, -0.012, 0.001, G); t.rotation.z = 0.5; add(new THREE.TorusGeometry(0.004, 0.0008, 6, 12), SILV, -0.012, -0.004, 0.001, G); } G.visible = false; return G; };
const KEY1 = mkKey(), KEYC = mkKey(new THREE.MeshStandardMaterial({ color: '#c8ccd4', metalness: 1, roughness: 0.25, envMapIntensity: 1.4 }), false);
// soap bar with key imprint
const SOAP = (() => { const G = new THREE.Group(); PKG.add(G); const pink = new THREE.MeshPhysicalMaterial({ color: '#f4a8c8', roughness: 0.35, clearcoat: 0.5, sheen: 0.5, envMapIntensity: 0.4 }); add(rbox(0.1, 0.03, 0.065, 0.012, 3), pink, 0, 0.015, 0, G);
  const imp = add(keyGeo, new THREE.MeshStandardMaterial({ color: '#c8789a', roughness: 0.6 }), -0.03, 0.0302, 0.0, G); imp.rotation.x = -Math.PI / 2; imp.scale.set(1, 1, 0.1); G.userData.imp = imp; G.visible = false; return G; })();
// CITY POST mail bag
const MAILBAG = (() => { const G = new THREE.Group(); PKG.add(G); const cv_ = M('#d8c8a0', { roughness: 0.9 }); const b = add(new THREE.SphereGeometry(0.22, 20, 14), cv_, 0, 0.26, 0, G); b.scale.set(1, 1.3, 0.85); add(cyl(0.1, 0.16, 0.08, 16), cv_, 0, 0.56, 0, G);
  pplane(0.2, 0.12, new THREE.MeshStandardMaterial({ map: canvasTex(256, 160, (g) => { g.clearRect(0, 0, 256, 160); ptx(g, 'CITY', 128, 50, 54, '#2a3a8a'); ptx(g, 'POST', 128, 110, 54, '#2a3a8a'); }), transparent: true }), 0, 0.26, -0.19, Math.PI, 0, G); G.visible = false; return G; })();

// ---------------- 3) police station ----------------
const PSX = PKX + 60; ZONE = 'pkpolice';
const POLICE = (() => { const G = new THREE.Group(); G.position.set(PSX, 0, 0); PKG.add(G); const teal = M('#4a8a84'), cream = M('#e8e4cc'), wood = pbr('fine_grained_wood', [2, 1], { color: '#8a5a34' });
  add(box(10, 0.1, 8), pbr('wood_floor_worn', [5, 4], { color: '#a8784a' }), 0, -0.05, 0, G); add(box(10, 0.1, 8), M('#f0ecd8'), 0, 3.65, 0, G); add(box(10, 1.2, 0.12), teal, 0, 0.6, 3.5, G); add(box(10, 2.4, 0.1), cream, 0, 2.4, 3.55, G); add(box(10, 0.08, 0.16), wood, 0, 1.22, 3.46, G);
  for (const s of [-1, 1]) { add(box(0.12, 1.2, 8), teal, s * 4.6, 0.6, 0, G); add(box(0.1, 2.4, 8), cream, s * 4.65, 2.4, 0, G); }
  // wall: corkboard case map + wanted posters + clock
  pplane(1.8, 1.2, tm(boardTex), 0.2, 2.15, 3.48, Math.PI, 0, G); for (let k = 0; k < 3; k++) pplane(0.46, 0.64, tm(wantedTex(k)), -1.6 - k * 0.6 + (k > 1 ? 0 : 0), 2.1 + (k % 2) * 0.1, 3.49, Math.PI, 0, G);
  pplane(0.5, 0.72, tm(paperTex), 1.75, 2.2, 3.49, Math.PI, 0, G);
  const clk = add(cyl(0.3, 0.3, 0.06, 32), M('#2a2a30'), -3.2, 2.8, 3.45, G); clk.rotation.x = Math.PI / 2; pplane(0.5, 0.5, tm(canvasTex(256, 256, (g) => { g.fillStyle = '#fbf8ee'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.fillStyle = '#1a1a20'; g.fillRect(128 + Math.cos(a) * 104 - 4, 128 + Math.sin(a) * 104 - 4, 8, 8); } g.lineWidth = 8; g.strokeStyle = '#1a1a20'; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 50); g.moveTo(128, 128); g.lineTo(180, 140); g.stroke(); }), { transparent: true }), -3.2, 2.8, 3.41, Math.PI, 0, G);
  // big desk (front edge faces -z, camera side)
  add(rbox(2.8, 0.1, 1.2, 0.03), wood, 0, 0.84, 1.0, G); add(box(2.7, 0.76, 0.06), wood, 0, 0.42, 0.42, G); for (const x of [-1.25, 1.25]) add(box(0.3, 0.8, 1.1), wood, x, 0.4, 1.0, G);
  for (let k = 0; k < 6; k++) add(box(0.5, 0.06, 0.04), wood, -0.7 + (k % 3) * 0.7, 0.25 + Math.floor(k / 3) * 0.3, 0.39, G);
  // name plate CHIEF
  const np = add(box(0.6, 0.12, 0.06), M('#3a2a1a'), 0.55, 0.95, 0.55, G); np.rotation.x = -0.4; const npl = pplane(0.5, 0.08, tm(canvasTex(512, 80, (g) => { g.fillStyle = '#e8b848'; g.fillRect(0, 0, 512, 80); ptx(g, 'CHIEF  O\'BRIEN', 256, 42, 44, '#2a1a0a'); }), { metalness: 0.7, roughness: 0.25 }), 0.55, 0.97, 0.515, Math.PI, 0, G); npl.rotation.x = 0.4; npl.rotation.y = Math.PI;
  // in-tray of papers, open newspaper on the desk, coffee mug, phone, typewriter
  add(box(0.42, 0.06, 0.32), M('#c8a060'), -0.85, 0.92, 1.0, G); for (let k = 0; k < 5; k++) add(box(0.38, 0.004, 0.28), M('#f8f4ea'), -0.85, 0.93 + k * 0.008, 1.0, G);
  const np2 = pplane(0.5, 0.66, tm(paperTex), -0.1, 0.9, 1.05, 0, -Math.PI / 2 + 0.0, G); np2.rotation.z = 0.15;
  add(cyl(0.06, 0.055, 0.13, 20), GLOSS('#f4f0e8'), 0.95, 0.96, 0.85, G); add(new THREE.TorusGeometry(0.035, 0.012, 8, 16), GLOSS('#f4f0e8'), 1.02, 0.96, 0.85, G); add(cyl(0.052, 0.052, 0.01, 20), M('#4a2a14', { roughness: 0.1 }), 0.95, 1.02, 0.85, G);
  add(rbox(0.26, 0.08, 0.2, 0.03), GLOSS('#141418'), 0.45, 0.93, 1.25, G); add(rbox(0.3, 0.06, 0.07, 0.03), GLOSS('#141418'), 0.45, 1.0, 1.25, G);
  // filing cabinets + coat rack + plant + ceiling lamp
  for (const x of [3.2, 3.9]) { add(rbox(0.65, 1.4, 0.6, 0.03), GLOSS('#6a7a6a', { metalness: 0.3 }), x, 0.7, 3.1, G); for (let k = 0; k < 3; k++) add(box(0.3, 0.04, 0.03), SILV, x, 0.35 + k * 0.42, 2.79, G); }
  add(cyl(0.03, 0.03, 1.9, 8), wood, -3.6, 0.95, 2.6, G); add(new THREE.SphereGeometry(0.14, 12, 8), M('#22346e'), -3.6, 1.85, 2.5, G);
  add(cyl(0.18, 0.14, 0.32, 16), GLOSS('#c8582a'), 2.4, 0.16, 3.0, G); for (let k = 0; k < 7; k++) { const lf = add(new THREE.SphereGeometry(0.16, 10, 8), M('#3a8a3a'), 2.4 + Math.cos(k) * 0.15, 0.5 + (k % 3) * 0.12, 3.0 + Math.sin(k) * 0.15, G); lf.scale.set(1, 1.6, 0.5); }
  const shd = add(cyl(0.12, 0.45, 0.3, 24, 1, true), GLOSS('#2a7a5a', { side: THREE.DoubleSide }), 0, 3.3, 1.2, G); add(cyl(0.01, 0.01, 0.6, 6), TIRON, 0, 3.75, 1.2, G);
  // window with blinds (left wall)
  pplane(1.6, 1.4, tm(canvasTex(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#8ac8f0'); gr.addColorStop(1, '#dff0ff'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.fillStyle = '#b87a5a'; for (let x = 0; x < 256; x += 60) g.fillRect(x, 150 - (x % 40), 50, 120); g.fillStyle = 'rgba(250,246,236,.9)'; for (let y = 0; y < 256; y += 16) g.fillRect(0, y, 256, 9); }), { emissive: '#ffffff', emissiveIntensity: 0.25 }), -4.58, 2.2, 1.2, Math.PI / 2, 0, G);
  return G; })();
const lampP = lamp(PSX, 3.1, 1.2, '#ffe8b0', 5, 9, 0.6);
const CHAIRP = put('ArmChair_01', PSX - 0.1, 0, 1.75, Math.PI, 1.0, PKG);
const STEAM = []; for (let k = 0; k < 3; k++) { const g = glow(PSX + 0.95, 1.1, 0.85, 0.12, '255,255,255', 0.35); g.userData.zone = 'pkpolice'; STEAM.push(g); }

// ---------------- 4) thief hideout: key wall ----------------
const KWX = PKX + 120; ZONE = 'pkhide';
const KEYWALL = (() => { const G = new THREE.Group(); G.position.set(KWX, 0, 0); PKG.add(G); const wood = pbr('old_planks_02', [3, 2], { color: '#9a6a4a' });
  add(box(10, 0.1, 8), pbr('wood_floor_worn', [5, 4], { color: '#8a5a3a' }), 0, -0.05, 0, G); add(box(10, 4, 0.12), wood, 0, 2, 3.5, G); for (const s of [-1, 1]) add(box(0.12, 4, 8), wood, s * 5, 2, 0, G);
  for (let k = 0; k < 4; k++) add(box(0.2, 0.25, 8), pbr('fine_grained_wood', [3, 1], { color: '#5a3a22' }), -3 + k * 2, 3.6, 0, G); add(box(10, 0.1, 8), pbr('old_planks_02', [3, 2], { color: '#7a5038' }), 0, 3.8, 0, G);
  const board = add(box(4.4, 2.6, 0.05), M('#b8864a'), 0, 2.0, 3.42, G); add(box(4.6, 0.1, 0.1), M('#5a3a22'), 0, 3.35, 3.4, G); add(box(4.6, 0.1, 0.1), M('#5a3a22'), 0, 0.68, 3.4, G);
  pplane(1.1, 0.22, tm(canvasTex(512, 100, (g) => { g.fillStyle = '#2a3a2a'; g.fillRect(0, 0, 512, 100); ptx(g, 'RETURNED', 256, 52, 60, '#f4e8c8'); })), 0, 3.6, 3.38, Math.PI, 0, G);
  // 300 tagged keys (instanced): brass or silver, each with a white address tag
  const n = 300, kg = keyGeo.clone(); kg.rotateZ(-Math.PI / 2); kg.scale(2.6, 2.6, 2.6); const IK = new THREE.InstancedMesh(kg, new THREE.MeshStandardMaterial({ color: '#ffffff', metalness: 1, roughness: 0.22, envMapIntensity: 1.4 }), n);
  const tg = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.06, 0.035), tm(canvasTex(128, 80, (g) => { g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, 128, 80); g.fillStyle = '#c8141e'; g.beginPath(); g.arc(14, 40, 6, 0, 7); g.fill(); g.fillStyle = '#3a3a4a'; for (let l = 0; l < 3; l++) g.fillRect(28, 18 + l * 18, 80 - l * 14, 7); })), n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color(); const r = R(17);
  for (let i = 0; i < n; i++) { const cx_ = i % 20, cy_ = Math.floor(i / 20); const x = -2.0 + cx_ * 0.21 + (cy_ % 2) * 0.05, y = 3.12 - cy_ * 0.165; q.setFromEuler(new THREE.Euler(0, Math.PI, (r() - 0.5) * 0.3)); m4.compose(new THREE.Vector3(x, y, 3.37), q, new THREE.Vector3(1, 1, 1)); IK.setMatrixAt(i, m4); IK.setColorAt(i, col.set(r() < 0.6 ? '#e8b848' : '#d8dce4'));
    q.setFromEuler(new THREE.Euler(0, Math.PI, (r() - 0.5) * 0.4)); m4.compose(new THREE.Vector3(x + 0.035, y - 0.1, 3.38), q, new THREE.Vector3(1, 1, 1)); tg.setMatrixAt(i, m4); }
  IK.position.copy(G.position); tg.position.copy(G.position); IK.castShadow = true; scene.add(IK); scene.add(tg); IK.userData.ndSkip = false; G.userData = { IK, tg };
  // workbench under the window
  add(rbox(2.4, 0.08, 0.9, 0.02), pbr('fine_grained_wood', [2, 1], { color: '#a8704a' }), -2.8, 0.86, 2.6, G); for (const x of [-3.9, -1.7]) add(box(0.1, 0.84, 0.8), M('#5a3a22'), x, 0.42, 2.6, G);
  // potbelly stove
  add(cyl(0.35, 0.3, 0.9, 20), M('#1e1e22', { metalness: 0.6, roughness: 0.4 }), -4.2, 0.45, 1.0, G); add(cyl(0.08, 0.08, 3, 10), M('#1e1e22', { metalness: 0.6, roughness: 0.4 }), -4.2, 2.3, 1.0, G);
  return G; })();
const lampK = lamp(KWX, 3.2, 1.8, '#ffc078', 6, 10, 0.5);

// ---------------- 5) night suburb + clock tower ----------------
const SBX = PKX + 300; ZONE = 'pknight';
const SUBURB = (() => { const G = new THREE.Group(); G.position.set(SBX, 0, 0); PKG.add(G); add(box(260, 0.1, 260), M('#2a3a2e', { roughness: 1 }), 0, -0.05, 0, G);
  const wallC = ['#e8e0d0', '#c8d8e8', '#e8c8c8', '#d8e8d0', '#f0e4c0', '#c8c8e0'], roofC = ['#5a3a4a', '#3a3a5a', '#6a2a2a', '#2a4a5a', '#4a3a3a'];
  const walls = {}, roofs = {}, wins = [], doors = []; const r = R(31);
  for (let i = -9; i <= 9; i++) for (let j = 1; j <= 16; j++) { if (Math.abs(i) < 1) continue; const x = i * 9 + (r() - 0.5) * 2, z = j * 9 + (r() - 0.5) * 2, w = 5 + r() * 2, d = 5 + r() * 2, h = 3 + r() * 2.5, wc = Math.floor(r() * wallC.length), rc = Math.floor(r() * roofC.length);
    (walls[wc] = walls[wc] || []).push(TG_(box(w, h, d), x, h / 2, z)); const rg = new THREE.CylinderGeometry(0.01, w * 0.75, 2.2, 4, 1); rg.rotateY(Math.PI / 4); rg.scale(1, 1, d / w); (roofs[rc] = roofs[rc] || []).push(TG_(rg, x, h + 1.1, z));
    for (let k = 0; k < 3; k++) if (r() < 0.75) wins.push(TG_(new THREE.PlaneGeometry(0.9, 1.1), x - w / 2 + 1 + k * (w - 2) / 2, h * 0.55, z - d / 2 - 0.02, 0, Math.PI)); doors.push(TG_(new THREE.PlaneGeometry(0.9, 1.9), x + 0.3, 0.95, z - d / 2 - 0.02, 0, Math.PI)); }
  for (const k in walls) TWM(walls[k], new THREE.MeshStandardMaterial({ color: wallC[k], roughness: 0.7 }), G);
  for (const k in roofs) TWM(roofs[k], new THREE.MeshStandardMaterial({ color: roofC[k], roughness: 0.6 }), G);
  TWM(wins, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.5, 0.6) }), G, false); TWM(doors, M('#6a3a1e'), G, false);
  // clock tower
  const T = new THREE.Group(); T.position.set(-12, 0, 40); G.add(T); const st = pbr('castle_brick_07', [2, 6], { color: '#9a90a8' }); add(box(5, 26, 5), st, 0, 13, 0, T); add(box(5.6, 0.6, 5.6), M('#7a7088'), 0, 26.3, 0, T); const sp = add(new THREE.ConeGeometry(4.2, 9, 4), M('#3a3a5a'), 0, 31.1, 0, T); sp.rotation.y = Math.PI / 4;
  const face = pplane(3.4, 3.4, new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (g) => { g.fillStyle = '#fff4c8'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 116, 0, 7); g.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.fillStyle = '#3a2a1a'; g.fillRect(128 + Math.cos(a) * 98 - 5, 128 + Math.sin(a) * 98 - 5, 10, 10); } g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 40); g.moveTo(128, 128); g.lineTo(128, 60); g.stroke(); }), transparent: true, color: new THREE.Color(1.6, 1.5, 1.2) }), 0, 21, -2.55, Math.PI, 0, T);
  pplane(3.6, 0.8, tm(canvasTex(512, 120, (g) => { g.fillStyle = '#f4e0b0'; g.fillRect(0, 0, 512, 120); g.strokeStyle = '#6a2a1a'; g.lineWidth = 6; g.strokeRect(6, 6, 500, 108); ptx(g, 'SUNDAY', 256, 62, 80, '#8a1a10', 'Georgia'); }), { emissive: '#ffe0a0', emissiveIntensity: 0.4 }), 0, 18.4, -2.56, Math.PI, 0, T);
  for (const y of [8, 13]) pplane(1, 1.6, new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 1.4, 0.5) }), 0, y, -2.56, Math.PI, 0, T);
  // moon
  const moonM = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.3, 1.9), fog: false })); moonM.position.set(SBX + 40, 70, 220); moonM.userData.ndSkip = true; scene.add(moonM); glow(SBX + 40, 70, 219, 60, '255,250,220', 0.5).userData.zone = 'pknight';
  return G; })();
// hero house front (big, detailed porch) at the street start
const HSX = SBX + 2, HSZ = -6; ZONE = 'pknight';
const HOUSE = (() => { const G = new THREE.Group(); G.position.set(HSX, 0, HSZ); PKG.add(G); const sid = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g) => { g.fillStyle = '#5a78b8'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 21) { g.fillStyle = '#4a68a8'; g.fillRect(0, y, 256, 5); g.fillStyle = '#7a98d0'; g.fillRect(0, y + 5, 256, 2); } }, 4, 3), roughness: 0.6 }); const trim = M('#f8f6f0', { roughness: 0.4 });
  add(box(9, 6.5, 6), sid, 0, 3.25, 3, G); const rf = add(new THREE.CylinderGeometry(0.01, 6.9, 3, 4, 1), M('#3a3a5a'), 0, 8.0, 3, G); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, 0.75);
  add(box(9.2, 0.25, 0.3), trim, 0, 6.5, -0.05, G); add(box(9.4, 0.4, 2.6), trim, 0, 0.2, -1.2, G); add(box(9.4, 0.18, 2.8), trim, 0, 3.15, -1.2, G); for (const x of [-4.3, -1.3, 1.3, 4.3]) add(cyl(0.12, 0.14, 2.8, 14), trim, x, 1.75, -2.35, G);
  for (let k = 0; k < 30; k++) add(box(0.06, 0.6, 0.06), trim, -4.4 + k * 0.3 + (Math.abs(-4.4 + k * 0.3) < 0.9 ? 99 : 0), 0.7, -2.4, G); add(box(9, 0.08, 0.1), trim, 0, 1.0, -2.4, G);
  for (let k = 0; k < 3; k++) add(box(2, 0.18, 0.4), trim, 0, 0.1 - k * 0 + (2 - k) * 0.0, -2.6 - k * 0.4, G).position.y = 0.32 - k * 0.11;
  // windows with warm light + shutters
  for (const [x, y] of [[-2.9, 1.7], [2.9, 1.7], [-2.9, 4.8], [0, 4.8], [2.9, 4.8]]) { add(box(1.4, 1.7, 0.12), trim, x, y, -0.02, G); pplane(1.15, 1.45, new THREE.MeshBasicMaterial({ map: canvasTex(128, 160, (g) => { g.fillStyle = '#ffcf6a'; g.fillRect(0, 0, 128, 160); g.fillStyle = '#e8a040'; g.fillRect(0, 0, 30, 160); g.fillRect(98, 0, 30, 160); g.fillStyle = '#5a3a2a'; g.fillRect(60, 0, 8, 160); g.fillRect(0, 76, 128, 8); }), color: new THREE.Color(1.5, 1.3, 1.0) }), x, y, -0.09, Math.PI, 0, G); for (const s of [-1, 1]) add(box(0.45, 1.7, 0.06), M('#1e2a3a'), x + s * 0.95, y, -0.06, G); }
  // the front door + brass lock
  add(box(1.5, 2.5, 0.1), trim, 0, 1.45, -0.03, G); const door = add(rbox(1.16, 2.2, 0.08, 0.02), GLOSS('#7a3a1a'), 0, 1.32, -0.08, G); for (const [y, h] of [[1.85, 0.7], [0.85, 0.8]]) for (const x of [-0.27, 0.27]) add(rbox(0.38, h, 0.03, 0.01), GLOSS('#6a2e12'), x, y, -0.13, G);
  pplane(0.7, 0.3, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.2, 0.6) }), 0, 2.25, -0.13, Math.PI, 0, G);
  add(rbox(0.09, 0.28, 0.02, 0.01), BRASS, 0.42, 1.15, -0.14, G); const knob = add(new THREE.SphereGeometry(0.045, 16, 12), BRASS, 0.42, 1.08, -0.18, G); add(cyl(0.012, 0.012, 0.01, 10), M('#0a0a0a'), 0.42, 1.22, -0.152, G).rotation.x = Math.PI / 2;
  add(box(1.0, 0.03, 0.6), M('#8a2a2a', { roughness: 0.95 }), 0, 0.42, -0.9, G);
  // porch lamp + mailbox + flower boxes + picket fence
  add(rbox(0.18, 0.3, 0.18, 0.03), GLOSS('#1a1a20'), 0.95, 2.05, -0.2, G); add(rbox(0.3, 0.2, 0.2, 0.04), GLOSS('#2a3a6a'), -0.95, 1.4, -0.15, G);
  for (const x of [-2.9, 2.9]) { add(box(1.4, 0.25, 0.3), M('#5a3a22'), x, 0.75, -0.2, G); for (let k = 0; k < 6; k++) add(new THREE.SphereGeometry(0.1, 8, 6), M(['#e83a5a', '#f4d84a', '#ffffff'][k % 3]), x - 0.55 + k * 0.22, 0.92, -0.25, G); }
  for (let k = 0; k < 40; k++) { const x = -9 + k * 0.45; if (Math.abs(x) < 1.0) continue; add(box(0.12, 0.9, 0.04), trim, x, 0.45, -5.5, G); } add(box(18, 0.08, 0.06), trim, 0, 0.6, -5.5, G);
  add(box(2, 0.05, 5), M('#b8a888'), 0, 0.02, -3.2, G); add(box(30, 0.05, 6), M('#3a6a3a', { roughness: 1 }), 0, 0.01, -3, G); return G; })();
const lampH = lamp(HSX + 0.95, 2.0, HSZ - 0.45, '#ffc070', 4, 7, 0.5);
const KEY2 = mkKey(); // key in the front door lock

// ---------------- 6) kitchen ----------------
const KTX = PKX + 200; ZONE = 'pkkitchen';
const KITCHEN = (() => { const G = new THREE.Group(); G.position.set(KTX, 0, 0); PKG.add(G); const wp = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g) => { g.fillStyle = '#5a5aa8'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#7a7ac8'; for (let y = 0; y < 256; y += 32) for (let x = (y / 32 % 2) * 16; x < 256; x += 32) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } }, 5, 3), roughness: 0.8 });
  add(box(8, 0.1, 7), pbr('wood_floor_worn', [4, 4], { color: '#8a6a9a' }), 0, -0.05, 0, G); add(box(8, 0.1, 7), M('#e8e0f0'), 0, 3.45, 0, G); add(box(8, 3.4, 0.12), wp, 0, 1.7, 3, G); for (const s of [-1, 1]) add(box(0.12, 3.4, 7), wp, s * 4, 1.7, 0, G); add(box(8, 0.9, 0.1), M('#f4f0e8'), 0, 0.45, 2.92, G);
  const cloth = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#f4f0ea' : '#d8243a'; g.fillRect(x * 32, y * 32, 32, 32); } g.fillStyle = 'rgba(216,36,58,.45)'; for (let k = 0; k < 8; k++) { g.fillRect(k * 32, 0, 32, 256); } }, 2, 2), roughness: 0.85 });
  add(box(1.6, 0.04, 1.1), cloth, 0, 0.82, 0.4, G); for (const s of [-1, 1]) { const f = add(box(1.6, 0.35, 0.02), cloth, 0, 0.66, 0.4 + s * 0.56, G); } for (const s of [-1, 1]) add(box(0.02, 0.35, 1.1), cloth, s * 0.81, 0.66, 0.4, G);
  for (const [x, z] of [[-0.7, 0.0], [0.7, 0.0], [-0.7, 0.85], [0.7, 0.85]]) add(box(0.06, 0.8, 0.06), M('#7a4a2a'), x, 0.4, z, G);
  for (const x of [-0.5, 0.5]) { add(box(0.45, 0.05, 0.42), M('#8a5a2a'), x, 0.48, -0.35, G); for (let k = 0; k < 4; k++) add(box(0.04, 0.6, 0.04), M('#8a5a2a'), x - 0.2 + (k % 2) * 0.4, 0.78 - (k < 2 ? 0.3 : 0), -0.55 + 0 * k, G); }
  // dresser with plates + wall clock + window + door open
  add(box(1.6, 2.0, 0.5), M('#3a6a8a'), 2.4, 1.0, 2.7, G); for (let k = 0; k < 4; k++) { const pl = add(cyl(0.16, 0.16, 0.02, 20), GLOSS('#f8f8ff'), 1.9 + k * 0.33, 1.55, 2.48, G); pl.rotation.x = Math.PI / 2 - 0.2; } for (let k = 0; k < 4; k++) add(cyl(0.05, 0.05, 0.1, 12), GLOSS(['#e8b820', '#c8283a', '#2a6ad8', '#4a9a5a'][k]), 1.9 + k * 0.33, 1.07, 2.5, G);
  const ck = add(cyl(0.22, 0.22, 0.05, 24), M('#c8283a'), 0.2, 2.5, 2.92, G); ck.rotation.x = Math.PI / 2; pplane(0.36, 0.36, tm(canvasTex(128, 128, (g) => { g.fillStyle = '#fbf8ee'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#1a1a20'; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 22); g.moveTo(64, 64); g.lineTo(90, 70); g.stroke(); }), { transparent: true }), 0.2, 2.5, 2.89, Math.PI, 0, G);
  pplane(1.2, 1.3, new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (g) => { g.fillStyle = '#1a2058'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#ffffff'; for (let k = 0; k < 20; k++) g.fillRect((k * 37) % 128, (k * 53) % 70, 2, 2); g.fillStyle = '#f4f0e0'; g.fillRect(58, 0, 10, 128); g.fillRect(0, 60, 128, 10); }) }), -1.8, 1.9, 2.93, Math.PI, 0, G);
  add(box(1.0, 2.2, 0.08), M('#5a2a12'), -3.5, 1.1, 1.4, G).rotation.y = 0.9; pplane(0.9, 2.1, new THREE.MeshBasicMaterial({ color: '#141630' }), -3.94, 1.1, 1.0, Math.PI / 2, 0, G);
  return G; })();
const lampKt = lamp(KTX - 0.1, 1.3, 0.2, '#ffb860', 3.5, 6, 0.25); // candle light (from the wife's candle)

// ---------------- presets ----------------
Object.assign(PRESET, {
  pkday: { sky: true, cardTint: '#ffffff', vig: 0.18, hemi: ['#eef4ff', '#8a7a6a', 1.15], key: ['#fff0d8', 2.9], fog: ['#cfe0ff', 0.0], sun: [-0.55, 0.62, 0.55], expo: 1.0, sat: 1.15, env: ENV.snow, bloomK: 0.18, thr: 1.35, zones: ['town'] },
  pkeve: { sky: true, cardTint: '#fff2e6', vig: 0.24, hemi: ['#ffd8c0', '#5a4a6a', 1.0], key: ['#ffb070', 2.6], fog: ['#f8c8a0', 0.0], sun: [-0.75, 0.3, 0.5], expo: 1.0, sat: 1.18, env: ENV.snow, bloomK: 0.28, thr: 1.15, zones: ['town'] },
  pkdesk: { sky: false, cardTint: '#fff6ea', vig: 0.24, hemi: ['#ffe8d0', '#5a3a2a', 1.1], key: ['#ffe0b8', 1.8], fog: ['#3a2a20', 0.0], sun: [0.4, 0.85, -0.5], expo: 1.05, sat: 1.15, env: ENV.snow, bloomK: 0.22, thr: 1.25, zones: ['pkdesk'] },
  pkpolice: { sky: false, cardTint: '#ffffff', vig: 0.2, hemi: ['#f0fff8', '#4a5a50', 1.25], key: ['#fff4e0', 1.6], fog: ['#3a4a48', 0.0], sun: [0.5, 0.85, -0.4], expo: 1.05, sat: 1.12, env: ENV.snow, bloomK: 0.2, thr: 1.3, zones: ['pkpolice'] },
  pkhide: { sky: false, cardTint: '#fff4ea', vig: 0.28, hemi: ['#c8b8e8', '#3a2a2a', 1.0], key: ['#ffd8a8', 1.4], fog: ['#2a2030', 0.0], sun: [0.3, 0.85, -0.5], expo: 1.08, sat: 1.15, env: ENV.snow, bloomK: 0.25, thr: 1.2, zones: ['pkhide'] },
  pknight: { sky: false, rsky: true, cardTint: '#f4f0ff', vig: 0.25, hemi: ['#8a90e8', '#2a2a48', 1.2], key: ['#c8d0ff', 1.7], fog: ['#1a1a30', 0.0], sun: [0.35, 0.8, 0.5], expo: 1.12, sat: 1.15, env: ENV.snow, bloomK: 0.32, thr: 1.1, zones: ['pknight'] },
  pkkitchen: { sky: false, cardTint: '#fff2e6', vig: 0.3, hemi: ['#8a88d8', '#3a2a3a', 1.05], key: ['#ffd0a0', 1.2], fog: ['#1a1a30', 0.0], sun: [0.3, 0.85, -0.5], expo: 1.1, sat: 1.15, env: ENV.snow, bloomK: 0.3, thr: 1.1, zones: ['pkkitchen'] },
});
// ---------------- per-frame update ----------------
const COINS = COINS_D; COINS_OLD.forEach((c) => (c.visible = false));
// white cotton glove (thief's hand) for the steal macro: palm, four curled fingers, thumb, cuff with seam lines
const GLOVE = (() => { const G = new THREE.Group(); PKG.add(G); const cot = new THREE.MeshPhysicalMaterial({ color: '#f6f4ee', roughness: 0.85, sheen: 0.8, sheenColor: new THREE.Color('#ffffff'), envMapIntensity: 0.3 }); const seam = M('#c8c4b8');
  const palm = add(rbox(0.085, 0.095, 0.032, 0.014, 3), cot, 0, 0, 0, G);
  for (let k = 0; k < 4; k++) { const F = new THREE.Group(); F.position.set(-0.03 + k * 0.02, 0.05, 0); G.add(F); const l1 = add(cyl(0.0085, 0.009, 0.04, 10), cot, 0, 0.02, 0, F); const F2 = new THREE.Group(); F2.position.y = 0.04; F2.rotation.x = 0.9; F.add(F2); add(cyl(0.008, 0.0085, 0.032, 10), cot, 0, 0.016, 0, F2); add(new THREE.SphereGeometry(0.008, 10, 8), cot, 0, 0.032, 0, F2); F.rotation.x = 0.5; }
  const Th = new THREE.Group(); Th.position.set(0.042, 0.0, 0.006); Th.rotation.z = -0.9; G.add(Th); add(cyl(0.0095, 0.01, 0.045, 10), cot, 0, 0.022, 0, Th); add(new THREE.SphereGeometry(0.0095, 10, 8), cot, 0, 0.045, 0, Th);
  add(cyl(0.05, 0.046, 0.05, 20), cot, 0, -0.07, 0, G).scale.z = 0.62; for (const y of [-0.055, -0.085]) add(new THREE.TorusGeometry(0.048, 0.0016, 6, 24), seam, 0, y, 0, G).rotation.x = Math.PI / 2;
  for (let k = 0; k < 3; k++) add(box(0.002, 0.05, 0.002), seam, -0.02 + k * 0.02, 0.0, -0.0165, G);
  add(cyl(0.056, 0.05, 0.08, 20), M('#c8a060', { roughness: 0.8 }), 0, -0.13, 0, G).scale.z = 0.66; G.visible = false; return G; })();
const PAPERBIG = pplane(0.5, 0.66, tm(paperTex, { roughness: 0.8, side: THREE.DoubleSide }), 0, -50, 0, 0, 0); PAPERBIG.visible = false;
// sparkle glint used to point at each item in the wallet
const GLINT = (() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (g) => { g.clearRect(0, 0, 256, 256); const gr = g.createRadialGradient(128, 128, 0, 128, 128, 60); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#ffffff'; for (const a of [0, Math.PI / 2]) { g.save(); g.translate(128, 128); g.rotate(a); g.beginPath(); g.moveTo(-124, 0); g.lineTo(0, -8); g.lineTo(124, 0); g.lineTo(0, 8); g.closePath(); g.fill(); g.restore(); } }), transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false }));
  m.userData.ndSkip = true; m.renderOrder = 9; m.visible = false; scene.add(m); return m; })();
const pickUpdate = (S, t) => { const P_ = S.pk || {}; W1.visible = false; SOAP.visible = false; MAILBAG.visible = false; KEY1.visible = KEYC.visible = KEY2.visible = false; [PHOTO, TICKET, IDC, NOTEC, NOTEK].forEach((m) => (m.visible = false)); COINS.forEach((c) => (c.visible = false));
  if (P_.wallet) setWallet(W1, P_.wallet);
  const lay = (m, p, rz = 0, ry = 0) => { if (!p) return; m.visible = true; m.position.set(...p); m.rotation.set(-Math.PI / 2, 0, Math.PI + rz); };
  lay(PHOTO, P_.photo, P_.photoR || 0.1); lay(TICKET, P_.ticket, -0.2); lay(IDC, P_.id, 0.05); lay(NOTEC, P_.note, P_.noteR || -0.08); lay(NOTEK, P_.noteK, 0.1);
  (P_.coins || []).forEach((c, i) => { const m = COINS[i]; if (!m) return; m.visible = true; m.position.set(c[0], c[1] + (m.userData.th || 0) / 2, c[2]); m.rotation.set(c[3] || 0, 0, c[4] || 0); });
  for (const [K, key] of [[KEY1, 'key'], [KEYC, 'keyc'], [KEY2, 'key2']]) { const o = P_[key]; if (!o) continue; K.visible = true; K.position.set(...o.p); K.rotation.set(o.rx ?? -Math.PI / 2, o.ry || 0, o.rz || 0); K.scale.setScalar(o.s || 1); }
  if (P_.soap) { SOAP.visible = true; SOAP.position.set(...P_.soap.p); SOAP.rotation.y = P_.soap.ry || 0; SOAP.userData.imp.visible = !!P_.soap.imp; }
  if (P_.bag) { MAILBAG.visible = true; MAILBAG.position.set(...P_.bag); }
  PAPERBIG.visible = !!P_.paper; if (P_.paper) { PAPERBIG.position.set(...P_.paper.p); PAPERBIG.rotation.set(P_.paper.rx || 0, P_.paper.ry || 0, P_.paper.rz || 0); }
  GLOVE.visible = !!P_.glove; if (P_.glove) { const o = P_.glove; GLOVE.position.set(...o.p); GLOVE.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); GLOVE.scale.setScalar(o.s || 1); }
  GLINT.visible = !!P_.glint; if (P_.glint) { const [x, y, z, s0, k0] = P_.glint; GLINT.position.set(x, y, z); GLINT.quaternion.copy(camera.quaternion); const pulse = Math.sin(Math.min(1, k0 ?? 1) * Math.PI); GLINT.scale.setScalar(s0 * (0.3 + pulse)); GLINT.rotateZ(t * 2); GLINT.material.opacity = pulse; }
  CHALK.visible = P_.chalk !== undefined; if (P_.chalk !== undefined) drawChalk(P_.chalk);
  STEAM.forEach((g, i) => { const k = (t * 0.6 + i / 3) % 1; g.position.set(PSX + 0.95 + Math.sin(t * 3 + i) * 0.03, 1.08 + k * 0.4, 0.85); g.material.opacity = 0.35 * (1 - k); g.scale.setScalar(0.1 + k * 0.15); });
};
