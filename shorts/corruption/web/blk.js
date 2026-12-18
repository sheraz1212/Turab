// ===== BLOCKY CHARACTERS (reference look: rounded block body, square head with painted face) =====
renderer.localClippingEnabled = true;
const BKT = (w, h, fn) => { const [c, g] = cv(w, h); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };
// rounded box that keeps BoxGeometry face groups + UVs (so each face can carry its own texture)
const bkRound = (w, h, d, r) => { const g = new THREE.BoxGeometry(w, h, d, 8, 8, 8); const p = g.attributes.position, n = g.attributes.normal; const hw = [w / 2, h / 2, d / 2];
  const map = (v, hh) => { const rho = Math.min(0.95, r / hh); const k = Math.round((v / hh + 1) * 4); const U = [-1, -1 + 0.08 * rho, -1 + 0.38 * rho, -1 + rho, 0, 1 - rho, 1 - 0.38 * rho, 1 - 0.08 * rho, 1]; return U[Math.max(0, Math.min(8, k))] * hh; };
  for (let i = 0; i < p.count; i++) { const q = [map(p.getX(i), hw[0]), map(p.getY(i), hw[1]), map(p.getZ(i), hw[2])]; const inr = q.map((v, a) => Math.max(-(hw[a] - r), Math.min(hw[a] - r, v))); let o = q.map((v, a) => v - inr[a]); const L = Math.hypot(...o);
    if (L > 1e-6) { o = o.map((v) => v / L); p.setXYZ(i, inr[0] + o[0] * r, inr[1] + o[1] * r, inr[2] + o[2] * r); n.setXYZ(i, ...o); } else p.setXYZ(i, ...q); }
  p.needsUpdate = true; return g; };
const BKM = (o) => new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0, ...o });
const qDk2 = (c, k) => { const C = new THREE.Color(c); C.multiplyScalar(k); return '#' + C.getHexString(); };
// ---------- outfit painters ----------
const bkStripes = (a, b, n, vert = false) => (g, W, H) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; if (vert) g.fillRect(i * W / n, 0, W / n + 1, H); else g.fillRect(0, i * H / n, W, H / n + 1); } };
const bkFlat = (c) => (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
const bkFold = (g, W, H, k = 0.12) => { const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, `rgba(0,0,0,${k})`); gr.addColorStop(0.15, 'rgba(0,0,0,0)'); gr.addColorStop(0.85, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${k})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); };
// OUTFIT: shirt (pattern fn), front (detail fn drawn on top for the front), pants colour, shoe colour, skin, hair, extras
const BKCAST = {
  leo: { skin: '#f6e2b8', shirt: bkStripes('#141414', '#f4c21c', 9), pants: '#1a1a1e', shoe: '#111', hair: 'blond', face: 'kid' },
  mom: { skin: '#f6e2b8', shirt: bkStripes('#f4f6fa', '#2a58b8', 11), pants: '#f2c62a', shoe: '#c82a2a', hair: 'curly', face: 'woman',
    front: (g, W, H) => { g.fillStyle = '#f2c62a'; g.fillRect(W * 0.14, H * 0.42, W * 0.72, H * 0.58); g.fillStyle = '#e0b01e'; g.fillRect(W * 0.12, 0, W * 0.1, H * 0.45); g.fillRect(W * 0.78, 0, W * 0.1, H * 0.45); g.fillStyle = '#c8902a'; for (const x of [0.17, 0.83]) { g.beginPath(); g.arc(W * x, H * 0.44, 7, 0, 7); g.fill(); }
      g.fillStyle = '#e0b01e'; g.fillRect(W * 0.34, H * 0.58, W * 0.32, H * 0.24); g.fillStyle = '#d8283a'; g.beginPath(); const hx = W * 0.5, hy = H * 0.68; g.moveTo(hx, hy + 12); g.bezierCurveTo(hx - 18, hy, hx - 10, hy - 12, hx, hy - 4); g.bezierCurveTo(hx + 10, hy - 12, hx + 18, hy, hx, hy + 12); g.fill(); },
    back: (g, W, H) => { g.fillStyle = '#e0b01e'; g.fillRect(0, H * 0.5, W, H * 0.5); } },
  dad: { skin: '#e8c49a', shirt: (g, W, H) => { g.fillStyle = '#f2701e'; g.fillRect(0, 0, W, H); g.fillStyle = '#1e2a5a'; g.fillRect(0, 0, W, H * 0.2); g.fillStyle = '#e8e4d8'; g.fillRect(0, H * 0.55, W, H * 0.07); g.fillStyle = '#1e2a5a'; g.fillRect(0, H * 0.88, W, H * 0.12); bkFold(g, W, H, 0.18); },
    front: (g, W, H) => { g.fillStyle = '#1e2a5a'; g.fillRect(W * 0.47, 0, W * 0.06, H); g.fillStyle = '#c8c8c8'; g.fillRect(W * 0.49, H * 0.2, W * 0.02, H * 0.7); g.fillStyle = '#d85a10'; g.fillRect(W * 0.12, H * 0.66, W * 0.26, H * 0.16); g.fillRect(W * 0.62, H * 0.66, W * 0.26, H * 0.16); }, pants: '#2a5aa8', shoe: '#2a7a3a', hair: 'beanie', beard: '#5a3418', face: 'man' },
  mail: { skin: '#f6e2b8', shirt: bkFlat('#d8dce6'), front: (g, W, H) => { g.strokeStyle = '#6a4424'; g.lineWidth = 22; g.beginPath(); g.moveTo(W * 0.1, 0); g.lineTo(W * 0.9, H); g.stroke(); g.fillStyle = '#c82a2a'; g.fillRect(W * 0.62, H * 0.18, 40, 26); g.fillStyle = '#fff'; g.fillRect(W * 0.64, H * 0.2, 32, 18); for (let i = 0; i < 5; i++) { g.fillStyle = '#9aa0ae'; g.fillRect(W * 0.49, H * (0.12 + i * 0.16), 8, 8); } }, pants: '#26305a', shoe: '#111', hair: 'mailcap', face: 'man' },
  gibbs: { skin: '#f2dcc0', shirt: bkFlat('#f4f2ec'), front: (g, W, H) => { g.fillStyle = '#1a1a1a'; g.fillRect(W * 0.2, 0, W * 0.09, H); g.fillRect(W * 0.71, 0, W * 0.09, H); g.beginPath(); g.moveTo(W * 0.5, H * 0.1); g.lineTo(W * 0.36, H * 0.02); g.lineTo(W * 0.36, H * 0.18); g.closePath(); g.moveTo(W * 0.5, H * 0.1); g.lineTo(W * 0.64, H * 0.02); g.lineTo(W * 0.64, H * 0.18); g.closePath(); g.fill(); g.strokeStyle = '#c8c4b8'; g.lineWidth = 2; g.beginPath(); g.moveTo(W * 0.5, H * 0.15); g.lineTo(W * 0.5, H); g.stroke(); },
    back: (g, W, H) => { g.fillStyle = '#1a1a1a'; g.beginPath(); g.moveTo(W * 0.2, 0); g.lineTo(W * 0.5, H * 0.45); g.lineTo(W * 0.8, 0); g.lineTo(W * 0.7, 0); g.lineTo(W * 0.5, H * 0.32); g.lineTo(W * 0.3, 0); g.fill(); g.fillRect(W * 0.46, H * 0.4, W * 0.08, H * 0.6); }, pants: '#6a4a30', shoe: '#2a1a10', hair: 'bald', face: 'old' },
  girl: { skin: '#f8ead6', shirt: bkFlat('#1e2a5e'), front: (g, W, H) => { g.fillStyle = '#f4f4f4'; g.beginPath(); g.moveTo(0, 0); g.lineTo(W * 0.5, H * 0.38); g.lineTo(W, 0); g.lineTo(W * 0.86, 0); g.lineTo(W * 0.5, H * 0.26); g.lineTo(W * 0.14, 0); g.fill(); g.fillStyle = '#c8283a'; g.beginPath(); g.moveTo(W * 0.5, H * 0.36); g.lineTo(W * 0.4, H * 0.5); g.lineTo(W * 0.6, H * 0.5); g.fill(); g.strokeStyle = '#f4f4f4'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, H * 0.9); g.lineTo(W, H * 0.9); g.stroke(); },
    back: (g, W, H) => { g.fillStyle = '#f4f4f4'; g.fillRect(0, 0, W, H * 0.34); g.fillStyle = '#1e2a5e'; g.fillRect(W * 0.08, H * 0.04, W * 0.84, H * 0.24); g.fillStyle = '#f4f4f4'; g.fillRect(W * 0.12, H * 0.08, W * 0.76, H * 0.03); }, pants: '#1e2a5e', shoe: '#8a4a20', sock: '#f4f4f4', hair: 'longblond', face: 'woman', phones: true },
  kidR: { skin: '#f6e2b8', shirt: bkFlat('#c8283a'), arm: bkFlat('#f4f0e6'), front: (g, W, H) => { g.fillStyle = '#f4f0e6'; g.font = '900 110px Arial'; g.textAlign = 'center'; g.fillText('A', W * 0.3, H * 0.62); g.fillStyle = '#1e2a5e'; g.fillRect(W * 0.47, 0, W * 0.06, H); bkFold(g, W, H); }, pants: '#2a5aa8', shoe: '#f4f4f4', hair: 'redcap', face: 'kid' },
  kidG: { skin: '#f6e2b8', shirt: bkStripes('#2a8a3a', '#7ad04a', 8, true), pants: '#d8b880', shoe: '#5a3a20', hair: 'brown', face: 'kid' },
  kidP: { skin: '#f6e2b8', shirt: bkFlat('#e86aa8'), front: (g, W, H) => { g.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(W * (0.15 + (i % 3) * 0.35), H * (0.2 + Math.floor(i / 3) * 0.3), 12, 0, 7); g.fill(); } }, pants: '#e86aa8', shoe: '#f4f4f4', hair: 'orange', face: 'woman' },
  kidB: { skin: '#e8c49a', shirt: bkStripes('#2a2a2a', '#f4f4f4', 10), pants: '#3a3a44', shoe: '#c82a2a', hair: 'black', face: 'kid' },
  man1: { skin: '#f6e2b8', shirt: bkFlat('#4a3a2a'), front: (g, W, H) => { g.fillStyle = '#f4f4f4'; g.beginPath(); g.moveTo(W * 0.36, 0); g.lineTo(W * 0.5, H * 0.4); g.lineTo(W * 0.64, 0); g.fill(); g.fillStyle = '#1a1a1a'; g.fillRect(W * 0.47, H * 0.05, W * 0.06, H * 0.45); bkFold(g, W, H, 0.2); }, pants: '#6a5a3a', shoe: '#1a1a1a', hair: 'brown', face: 'man' },
  wom1: { skin: '#f6e2b8', shirt: bkFlat('#1e2440'), front: (g, W, H) => { g.fillStyle = '#f4f4f4'; g.beginPath(); g.moveTo(W * 0.38, 0); g.lineTo(W * 0.5, H * 0.3); g.lineTo(W * 0.62, 0); g.fill(); g.fillStyle = '#d8c8a0'; g.fillRect(W * 0.44, H * 0.2, 6, 6); }, pants: '#c8b890', shoe: '#2a1a10', hair: 'bob', face: 'woman' },
  sweep: { skin: '#f6e2b8', shirt: bkFlat('#202020'), pants: '#a8a078', shoe: '#2a1a10', hair: 'longbrown', face: 'woman' },
  garden: { skin: '#f2dcc0', shirt: bkStripes('#2a5a3a', '#3a7a4a', 14), pants: '#3a3a34', shoe: '#2a1a10', hair: 'potplant', face: 'old' },
};
// ---------- faces ----------
const BKFACE = {};
const bkFace = (kind, expr, mouth = 0, blink = 0, beard, skin = '#f6e2b8') => { const key = kind + expr + mouth + blink + (beard || '') + skin; if (BKFACE[key]) return BKFACE[key];
  const t = BKT(512, 512, (g, W0, H0) => { g.scale(2, 2); const W = 256, H = 256; g.fillStyle = skin; g.fillRect(0, 0, W, H); const ink = '#141414'; const cor = expr.startsWith('cor');
    if (beard) { g.fillStyle = beard; g.beginPath(); g.moveTo(0, 120); g.quadraticCurveTo(128, 150, 256, 120); g.lineTo(256, 256); g.lineTo(0, 256); g.fill(); g.fillStyle = beard; g.fillRect(70, 150, 116, 20); }
    const EY = 108, EX = 52; g.lineCap = 'round';
    const eye = (x, wide = 1) => { if (cor) { g.fillStyle = '#fff'; g.strokeStyle = ink; g.lineWidth = 7; g.beginPath(); g.ellipse(x, EY, 26, 30, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e8e8f0'; g.beginPath(); g.ellipse(x - 6, EY - 8, 8, 6, 0, 0, 7); g.fill(); return; }
      if (blink || expr === 'laugh' || expr === 'happy') { g.strokeStyle = ink; g.lineWidth = 8; g.beginPath(); g.arc(x, EY + 6, 14, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); return; }
      if (expr === 'scared' || expr === 'shock') { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, EY, 19, 24, 0, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = 4; g.stroke(); g.fillStyle = ink; g.beginPath(); g.ellipse(x, EY + 2, 8, 10, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 3, EY - 3, 3, 0, 7); g.fill(); return; }
      g.fillStyle = ink; g.beginPath(); g.ellipse(x, EY, 11 * wide, 17 * wide, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x - 3, EY - 7, 4, 5, 0, 0, 7); g.fill(); };
    eye(128 - EX); eye(128 + EX);
    // brows
    g.strokeStyle = kind === 'old' ? '#e8e8e8' : ink; g.lineWidth = kind === 'old' ? 10 : 6; const br = (x, s) => { g.beginPath(); if (expr === 'angry') { g.moveTo(x - 20 * s, EY - 40); g.lineTo(x + 18 * s, EY - 28); } else if (['sad', 'cry', 'scared', 'worried'].includes(expr)) { g.moveTo(x - 20 * s, EY - 28); g.lineTo(x + 16 * s, EY - 42); } else if (expr === 'shock') { g.moveTo(x - 18, EY - 46); g.quadraticCurveTo(x, EY - 56, x + 18, EY - 46); } else { g.moveTo(x - 16, EY - 36); g.quadraticCurveTo(x, EY - 42, x + 16, EY - 36); } g.stroke(); };
    if (!cor && (kind === 'man' || kind === 'old' || ['angry', 'sad', 'cry', 'scared', 'worried', 'shock'].includes(expr))) { br(128 - EX, 1); br(128 + EX, -1); }
    if (kind === 'woman' && !cor && !blink) { g.strokeStyle = ink; g.lineWidth = 4; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const x = 128 + s * EX + s * (8 + k * 7); g.beginPath(); g.moveTo(x, EY - 16 + k * 2); g.lineTo(x + s * 8, EY - 24 + k * 2); g.stroke(); } }
    if (!cor && (expr === 'smile' || expr === 'happy' || expr === 'laugh')) { g.fillStyle = 'rgba(255,120,130,0.35)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(128 + s * 78, 150, 18, 10, 0, 0, 7); g.fill(); } }
    if (kind === 'old') { g.fillStyle = '#eeeeee'; g.beginPath(); g.ellipse(100, 160, 30, 12, -0.2, 0, 7); g.ellipse(156, 160, 30, 12, 0.2, 0, 7); g.fill(); }
    // mouth
    const MY = 172; g.strokeStyle = ink; g.fillStyle = ink; g.lineWidth = 7;
    const open = mouth > 0 || ['shock', 'scared', 'laugh', 'yell', 'corO', 'cry'].includes(expr);
    if (cor) { if (expr === 'corO' || mouth) { g.beginPath(); g.ellipse(128, MY, 24, 18 + mouth * 8, 0, 0, 7); g.fill(); } else { g.beginPath(); g.moveTo(70, MY - 14); g.quadraticCurveTo(128, MY + 40, 186, MY - 14); g.quadraticCurveTo(128, MY + 14, 70, MY - 14); g.fill(); } }
    else if (open) { const sad = expr === 'cry' || expr === 'scared'; g.beginPath(); if (expr === 'laugh' || (mouth && expr === 'smile') || expr === 'happy') { g.moveTo(88, MY - 10); g.quadraticCurveTo(128, MY + 46, 168, MY - 10); g.closePath(); } else g.ellipse(128, MY + 4, sad ? 22 : 18, sad ? 16 + mouth * 6 : 22 + mouth * 6, 0, 0, 7); g.fill(); g.fillStyle = '#c84a5a'; g.beginPath(); g.ellipse(128, MY + 16, 12, 6, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; if (expr === 'laugh') g.fillRect(96, MY - 8, 64, 9); }
    else if (expr === 'sad' || expr === 'angry' || expr === 'worried') { g.beginPath(); g.moveTo(100, MY + 10); g.quadraticCurveTo(128, MY - 10, 156, MY + 10); g.stroke(); }
    else { g.beginPath(); g.moveTo(94, MY - 8); g.quadraticCurveTo(128, MY + 22, 162, MY - 8); g.stroke(); }
    if (expr === 'cry') { g.fillStyle = 'rgba(120,190,255,0.9)'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(128 + s * EX, EY + 22); g.quadraticCurveTo(128 + s * (EX + 12), EY + 70, 128 + s * EX, EY + 100); g.quadraticCurveTo(128 + s * (EX - 12), EY + 70, 128 + s * EX, EY + 22); g.fill(); } }
  }); BKFACE[key] = t; return t; };
// ---------- goo material (shared normal map; each rig gets its own clipped copy) ----------
const BKGOON = (() => { const [c, g] = cv(512, 512); const im = g.createImageData(512, 512); const hgt = (x, y) => Math.sin(x * 0.045 + Math.sin(y * 0.03) * 2.2) * 0.6 + Math.sin(y * 0.06 + Math.sin(x * 0.05) * 1.7) * 0.5 + Math.sin((x + y) * 0.11) * 0.25;
  for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const dx = hgt(x + 1, y) - hgt(x - 1, y), dy = hgt(x, y + 1) - hgt(x, y - 1); const n = [-dx * 2.2, -dy * 2.2, 1]; const l = Math.hypot(...n); const i = (y * 512 + x) * 4; im.data[i] = (n[0] / l * 0.5 + 0.5) * 255; im.data[i + 1] = (n[1] / l * 0.5 + 0.5) * 255; im.data[i + 2] = (n[2] / l * 0.5 + 0.5) * 255; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const bkGooMat = (clip) => new THREE.MeshPhysicalMaterial({ color: '#000000', roughness: 0.22, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.05, normalMap: BKGOON, normalScale: new THREE.Vector2(1.6, 1.6), envMapIntensity: 0.32, clippingPlanes: clip ? [clip] : null, sheen: 0.45, sheenRoughness: 0.4, sheenColor: new THREE.Color('#5a3ab8'), specularColor: new THREE.Color('#b8a8ff') });
// ---------- rig ----------
const BKLEG = 0.62, BKTOR = 0.62;
class BkRig {
  constructor(who) { const O = BKCAST[who] || BKCAST.leo; this.O = O; this.who = who; const R = this.root = new THREE.Group(); scene.add(R); this.parts = [];
    const skin = BKM({ color: O.skin, roughness: 0.5 });
    const shirtT = BKT(256, 256, (g, W, H) => { O.shirt(g, W, H); }), frontT = BKT(256, 256, (g, W, H) => { O.shirt(g, W, H); bkFold(g, W, H); if (O.front) O.front(g, W, H); }), backT = BKT(256, 256, (g, W, H) => { O.shirt(g, W, H); bkFold(g, W, H); if (O.back) O.back(g, W, H); });
    const armT = BKT(128, 256, (g, W, H) => { (O.arm || O.shirt)(g, W, H); g.fillStyle = O.skin; g.fillRect(0, H * 0.8, W, H * 0.2); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, H * 0.78, W, H * 0.025); });
    const legT = BKT(128, 256, (g, W, H) => { g.fillStyle = O.pants; g.fillRect(0, 0, W, H); bkFold(g, W, H, 0.1); if (O.sock) { g.fillStyle = O.sock; g.fillRect(0, H * 0.62, W, H * 0.24); } g.fillStyle = O.shoe; g.fillRect(0, H * 0.86, W, H * 0.14); g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(0, H * 0.86, W, 4); });
    const M = (map) => BKM({ map, roughness: 0.52 }); const sm = M(shirtT), fm = M(frontT), bm = M(backT), am = M(armT), lm = M(legT), pm = BKM({ color: O.pants, roughness: 0.55 }), shoeM = BKM({ color: O.shoe, roughness: 0.4 }), handM = skin;
    this.clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), -99); this.gooM = bkGooMat(this.clip);
    const part = (geo, mats, parent, x, y, z, gooK = 1.07) => { const m = new THREE.Mesh(geo, mats); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); this.parts.push(m);
      const gm = new THREE.Mesh(geo, this.gooM); gm.scale.setScalar(gooK); m.add(gm); gm.castShadow = true; gm.visible = false; m.userData.goo = gm; return m; };
    // hips + legs
    this.hips = new THREE.Group(); this.hips.position.y = BKLEG; R.add(this.hips);
    this.legs = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.155, 0, 0); this.hips.add(g); part(bkRound(0.3, BKLEG, 0.3, 0.05), [lm, lm, pm, shoeM, lm, lm], g, 0, -BKLEG / 2, 0); return g; });
    // torso
    this.torso = new THREE.Group(); this.hips.add(this.torso);
    part(bkRound(0.62, BKTOR, 0.31, 0.06), [sm, sm, sm, pm, fm, bm], this.torso, 0, BKTOR / 2, 0, 1.06);
    // arms (pivot at shoulder)
    this.arms = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.465, BKTOR - 0.1, 0); this.torso.add(g); part(bkRound(0.3, BKTOR, 0.3, 0.05), [am, am, sm, handM, am, am], g, 0, -BKTOR / 2 + 0.1, 0); const hand = new THREE.Group(); hand.position.set(0, -BKTOR + 0.14, 0.02); g.add(hand); return { g, hand, s }; });
    // head
    this.head = new THREE.Group(); this.head.position.y = BKTOR; this.torso.add(this.head);
    const sideT = O.beard ? BKT(128, 128, (g, W, H) => { g.fillStyle = O.skin; g.fillRect(0, 0, W, H); g.fillStyle = O.beard; g.fillRect(0, H * 0.48, W, H * 0.52); }) : null;
    const sideM = sideT ? BKM({ map: sideT }) : skin;
    this.faceDecal = new THREE.MeshStandardMaterial({ roughness: 0.5 });
    const hg = bkRound(0.44, 0.42, 0.42, 0.12); const hm = part(hg, [sideM, sideM, skin, skin, this.faceDecal, sideM], this.head, 0, 0.23, 0, 1.0); hm.userData.goo.visible = false; hm.userData.noGoo = true;
    bkHair(O.hair, this.head, O);
    if (O.phones) { const pm2 = BKM({ color: '#c8a050', metalness: 0.7, roughness: 0.3 }); const band = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.025, 8, 24, Math.PI), pm2); band.position.set(0, 0.25, 0); this.head.add(band); for (const s of [-1, 1]) { const cup = new THREE.Mesh(cyl(0.09, 0.09, 0.07, 20), pm2); cup.rotation.z = Math.PI / 2; cup.position.set(s * 0.26, 0.23, 0); this.head.add(cup); const pad = new THREE.Mesh(cyl(0.075, 0.075, 0.03, 20), BKM({ color: '#2a2a2a' })); pad.rotation.z = Math.PI / 2; pad.position.set(s * 0.3, 0.23, 0); this.head.add(pad); } }
    // goo puddle + lumps
    this.puddle = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40), bkGooMat(null)); this.puddle.rotation.x = -Math.PI / 2; this.puddle.position.y = 0.012; R.add(this.puddle); this.puddle.receiveShadow = true;
    { const p = this.puddle.geometry.attributes.position; for (let i = 1; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)); const k = 1 + 0.25 * Math.sin(a * 5) + 0.15 * Math.sin(a * 9 + 1); p.setXY(i, p.getX(i) * k, p.getY(i) * k); } }
    this.lumps = []; const LP = [[this.legs[0], -0.05, -0.5, 0.12, 0.13], [this.legs[1], 0.05, -0.42, 0.1, 0.12], [this.legs[0], 0, -0.2, -0.1, 0.11], [this.legs[1], 0.04, -0.25, 0.14, 0.1], [this.torso, -0.22, 0.12, 0.14, 0.13], [this.torso, 0.2, 0.3, 0.12, 0.12], [this.torso, 0.05, 0.45, 0.13, 0.11], [this.torso, -0.1, 0.5, -0.12, 0.12], [this.torso, 0.24, 0.05, -0.1, 0.12], [this.arms[0].g, 0, -0.3, 0.1, 0.1], [this.arms[1].g, 0, -0.2, 0.1, 0.1], [this.arms[1].g, 0.06, -0.42, -0.06, 0.09], [this.torso, 0, 0.58, 0.05, 0.16]];
    for (const [par, x, y, z, r] of LP) { const m = new THREE.Mesh(new THREE.SphereGeometry(r * 1.5, 20, 14), this.gooM); m.position.set(x, y, z); m.scale.set(1.3, 1.0, 0.9); m.castShadow = true; par.add(m); this.lumps.push(m); }
    this.props = {}; }
  prop(name, hand) { const key = name + hand; if (!this.props[key]) { const g = new THREE.Group(); this.arms[hand].hand.add(g); bkProp(name, g); this.props[key] = g; } this.props[key].visible = true; }
  pose(o, t) { const sp = o.speed || 0, ph = o.step ?? t * (sp > 4 ? 2.4 : 1.6), run = sp > 0, A = Math.min(1, sp / 6);
    this.hips.position.y = BKLEG + (run ? Math.abs(Math.cos(ph * Math.PI * 2)) * 0.05 * A : 0) + (o.bob ?? Math.sin(t * 2.2) * 0.004);
    this.hips.rotation.set(0, 0, 0); this.torso.rotation.set((o.lean || 0) + (run ? 0.12 * A : 0), o.twist || 0, o.tilt || 0);
    this.head.rotation.set(o.nod || 0, o.headTurn || 0, (o.headTilt || 0) * Math.PI / 180);
    this.legs.forEach((g, i) => { let x = run ? Math.sin(ph * Math.PI * 2 + (i ? Math.PI : 0)) * (0.5 + 0.5 * A) : 0; if (o.legs === 'sit') x = -Math.PI / 2; if (o.legs === 'step') x = i ? -0.35 : 0.3; g.rotation.set(x, 0, o.legs === 'wide' ? (i ? 0.12 : -0.12) : 0); });
    const P = { down: [0, 0.03], up: [Math.PI * 0.98, 0.12], out: [0.2, 1.2], fwd: [-Math.PI / 2, 0.05], reach: [-1.35, 0.25], point: [-Math.PI / 2, 0.0], wave: [Math.PI * 0.9, 0.4 + Math.sin(t * 10) * 0.25], hold: [-1.0, -0.28], hip: [0.25, 0.5], cover: [-2.6, -0.45], grab: [-1.5, -0.15], sweep: [-0.75 + Math.sin(t * 6) * 0.25, -0.25], row: [-1.1 + Math.sin(t * 5) * 0.55, -0.22], mic: [-1.3, -0.3], shrug: [0.4, 0.6], back: [0.6, 0.1], flail: [-1.4 + Math.sin(t * 12) * 1.1, 0.5 + Math.sin(t * 9) * 0.3], bang: [-1.9 + Math.abs(Math.sin(t * 8)) * 0.7, -0.1] };
    this.arms.forEach((a, i) => { const p = o[i ? 'L' : 'R'] || 'down'; let v;
      if (run && p === 'down') { const k = Math.sin(ph * Math.PI * 2 + (i ? 0 : Math.PI)); v = [k * (0.5 + 0.4 * A), 0.06]; }
      else if (o.talk && p === 'down' && i === 0) v = [-0.5 + Math.sin(t * 6) * 0.25, 0.1];
      else v = Array.isArray(p) ? p : (P[p] || P.down);
      a.g.rotation.set(v[0], 0, a.s * v[1]); });
    for (const k in this.props) this.props[k].visible = false; (o.props || []).forEach((n) => this.prop(n.replace(/2$/, ''), n.endsWith('2') ? 1 : 0));
    // goo: level 0..1 (0 none, 1 = up to the neck)
    const gl = o.goo || 0; const on = gl > 0; this.puddle.visible = on && !o.noPuddle; this.puddle.scale.setScalar(Math.min(1, gl * 3) * (o.puddle || 1));
    for (const m of this.parts) if (!m.userData.noGoo) m.userData.goo.visible = on; this.lumps.forEach((m) => (m.visible = on));
  }
}
// ---------- hair / hats ----------
const bkHair = (kind, H, O) => { const add2 = (geo, col, x, y, z, sx = 1, sy = 1, sz = 1, rough = 0.6) => { const m = new THREE.Mesh(geo, col.isMaterial ? col : BKM({ color: col, roughness: rough })); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; H.add(m); return m; };
  const sph = (r) => new THREE.SphereGeometry(r, 18, 14);
  if (kind === 'blond') { const M = BKM({ color: '#f2c43a', roughness: 0.45 }); add2(bkRound(0.48, 0.14, 0.46, 0.06), M, 0, 0.46, -0.01); add2(bkRound(0.48, 0.3, 0.12, 0.05), M, 0, 0.34, -0.18);
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const c = add2(new THREE.ConeGeometry(0.07, 0.2, 8), M, Math.cos(a) * 0.15, 0.54, Math.sin(a) * 0.14); c.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7); }
    for (let i = 0; i < 5; i++) { const c = add2(new THREE.ConeGeometry(0.06, 0.16, 8), M, -0.16 + i * 0.08, 0.42, 0.21); c.rotation.set(Math.PI - 0.5, 0, (i - 2) * 0.25); }
    for (const s of [-1, 1]) add2(bkRound(0.06, 0.22, 0.3, 0.03), M, s * 0.235, 0.36, -0.04); }
  if (kind === 'curly' || kind === 'orange') { const col = kind === 'curly' ? '#c8501e' : '#e8742a'; const M = BKM({ color: col, roughness: 0.5 }); const r0 = kind === 'curly' ? 1 : 0.7; let s = 7;
    const rr = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const M2 = BKM({ color: qDk2(col, 0.8), roughness: 0.5 }); for (let i = 0; i < (kind === 'curly' ? 190 : 90); i++) { const a = rr() * Math.PI * 2, y = 0.56 - rr() * (kind === 'curly' ? 0.86 : 0.5); if (Math.cos(a) > 0.35 && y < 0.43) continue;
      const rad = (y > 0.45 ? 0.2 : 0.25) + rr() * 0.05 + (y < 0.25 ? (0.25 - y) * 0.35 * r0 : 0); add2(sph(0.055 + rr() * 0.035), rr() < 0.3 ? M2 : M, Math.sin(a) * rad * 1.05, y, Math.cos(a) * rad - 0.03); }
    for (let i = 0; i < 9; i++) add2(sph(0.06), M, -0.2 + i * 0.05, 0.46 + (i % 2) * 0.03, 0.18); }
  if (kind === 'beanie') { const M = BKM({ color: '#1e2a4a', roughness: 0.85 }); add2(new THREE.SphereGeometry(0.27, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), M, 0, 0.4, -0.01, 1, 0.9, 1); add2(cyl(0.272, 0.272, 0.12, 24), BKM({ color: '#24305a', roughness: 0.9 }), 0, 0.42, -0.01); }
  if (kind === 'mailcap') { const M = BKM({ color: '#c8202a', roughness: 0.5 }); add2(cyl(0.25, 0.26, 0.16, 24), M, 0, 0.5, 0); add2(cyl(0.255, 0.255, 0.05, 24), BKM({ color: '#1a1a1a' }), 0, 0.44, 0); const v = add2(cyl(0.2, 0.2, 0.025, 20, 1, false, -Math.PI / 2, Math.PI), BKM({ color: '#1a1a1a', roughness: 0.3 }), 0, 0.43, 0.12); v.scale.set(1, 1, 0.7);
    const bt = BKT(128, 64, (g) => { g.fillStyle = '#f4f4f4'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#c8202a'; g.beginPath(); g.moveTo(14, 14); g.lineTo(64, 40); g.lineTo(114, 14); g.lineTo(114, 52); g.lineTo(14, 52); g.closePath(); g.fill(); }); const b = add2(new THREE.PlaneGeometry(0.14, 0.07), BKM({ map: bt }), 0, 0.5, 0.257); }
  if (kind === 'redcap') { const M = BKM({ color: '#c8202a', roughness: 0.5 }); add2(new THREE.SphereGeometry(0.26, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M, 0, 0.42, 0); const v = add2(cyl(0.2, 0.2, 0.02, 20, 1, false, -Math.PI / 2, Math.PI), M, 0, 0.43, 0.16); v.scale.set(1, 1, 0.8); add2(sph(0.03), BKM({ color: '#fff' }), 0, 0.68, 0); }
  if (kind === 'brown' || kind === 'black' || kind === 'bob' || kind === 'longbrown') { const col = kind === 'black' ? '#1a1a1e' : kind === 'bob' ? '#3a2416' : '#5a3a22'; const M = BKM({ color: col, roughness: 0.55 }); add2(bkRound(0.47, 0.13, 0.46, 0.06), M, 0, 0.47, -0.01); add2(bkRound(0.47, kind === 'bob' ? 0.4 : 0.28, 0.12, 0.05), M, 0, kind === 'bob' ? 0.3 : 0.36, -0.18); for (const s of [-1, 1]) add2(bkRound(0.05, kind === 'bob' ? 0.36 : 0.18, 0.36, 0.02), M, s * 0.235, kind === 'bob' ? 0.32 : 0.4, -0.02); add2(bkRound(0.44, 0.08, 0.06, 0.03), M, 0.03, 0.42, 0.2);
    if (kind === 'longbrown') { add2(bkRound(0.5, 0.75, 0.1, 0.05), M, 0, 0.1, -0.22); for (const s of [-1, 1]) add2(bkRound(0.07, 0.6, 0.2, 0.03), M, s * 0.25, 0.12, 0.05); } }
  if (kind === 'longblond') { const M = BKM({ color: '#efe2c4', roughness: 0.4 }); add2(bkRound(0.48, 0.14, 0.47, 0.06), M, 0, 0.46, -0.01); add2(bkRound(0.52, 0.9, 0.12, 0.05), M, 0, 0.02, -0.21); for (const s of [-1, 1]) add2(bkRound(0.07, 0.7, 0.24, 0.03), M, s * 0.25, 0.1, 0.02); add2(bkRound(0.44, 0.1, 0.06, 0.03), M, 0, 0.41, 0.2); }
  if (kind === 'bald') { const M = BKM({ color: '#e8e8e8', roughness: 0.8 }); for (const s of [-1, 1]) add2(bkRound(0.05, 0.14, 0.3, 0.02), M, s * 0.235, 0.3, -0.04); add2(bkRound(0.46, 0.12, 0.06, 0.03), M, 0, 0.3, -0.2); }
  if (kind === 'potplant') { const pot = add2(cyl(0.16, 0.12, 0.16, 18), BKM({ color: '#b8622a' }), 0, 0.52, 0); add2(sph(0.17), BKM({ color: '#3a8a3a' }), 0, 0.66, 0, 1, 0.7, 1); }
};
// ---------- hand props ----------
const bkProp = (n, g) => { const A2 = (geo, col, x, y, z) => { const m = new THREE.Mesh(geo, col.isMaterial ? col : BKM({ color: col })); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
  if (n === 'stick') { const s = A2(cyl(0.02, 0.015, 1.0, 8), '#7a5030', 0, -0.05, 0.4); s.rotation.x = Math.PI / 2 + 0.25; }
  if (n === 'broom') { A2(cyl(0.025, 0.025, 1.3, 8), '#c89a3a', 0, -0.05, 0); const b = A2(bkRound(0.3, 0.2, 0.08, 0.03), '#d84a2a', 0, -0.72, 0); }
  if (n === 'sandwich') { A2(bkRound(0.22, 0.05, 0.16, 0.02), '#e8c890', 0, -0.04, 0.12); A2(bkRound(0.24, 0.025, 0.17, 0.01), '#5aa83a', 0, 0.0, 0.12); A2(bkRound(0.22, 0.03, 0.16, 0.01), '#d8504a', 0, 0.025, 0.12); A2(bkRound(0.22, 0.05, 0.16, 0.02), '#e8c890', 0, 0.065, 0.12); }
  if (n === 'phone') { A2(bkRound(0.09, 0.17, 0.02, 0.01), '#d83a4a', 0, 0.02, 0.1); }
  if (n === 'suitcase') { A2(bkRound(0.42, 0.32, 0.14, 0.04), '#c8282a', 0, -0.2, 0.05); A2(box(0.12, 0.03, 0.03), '#1a1a1a', 0, -0.02, 0.05); }
  if (n === 'oar') { const o = A2(cyl(0.025, 0.025, 1.5, 8), '#c89a5a', 0, 0, 0.1); o.rotation.z = Math.PI / 2; A2(bkRound(0.3, 0.04, 0.14, 0.02), '#c89a5a', 0.85, 0, 0.1); }
  if (n === 'mic') { A2(cyl(0.02, 0.02, 0.18, 10), '#c8c8cc', 0, 0, 0.1).rotation.x = Math.PI / 2; A2(new THREE.SphereGeometry(0.05, 14, 10), BKM({ color: '#e8e8ec', metalness: 0.8, roughness: 0.25 }), 0, 0, 0.2); }
  if (n === 'ball') { A2(new THREE.SphereGeometry(0.16, 20, 14), BKM({ color: '#e82a2a', roughness: 0.3 }), 0, -0.05, 0.12); }
};
const BKRIGS = {}; let BKU = {};
const bkFor = (who) => { BKU[who] = (BKU[who] || 0) + 1; const L = BKRIGS[who] || (BKRIGS[who] = []); while (L.length < BKU[who]) L.push(new BkRig(who)); return L[BKU[who] - 1]; };
const bkBegin = () => { BKU = {}; for (const k in BKRIGS) BKRIGS[k].forEach((r) => (r.root.visible = false)); };
const BKBOX = new THREE.Box3();
const bkPlace = (a) => { const b = a.bk, r = bkFor(b.who), o = b.o || {}, t = b.t || 0; r.root.visible = true; const s = a.s || 1; r.root.scale.setScalar(s);
  r.root.position.set(a.x, a.y || 0, a.z); const yaw = a.yaw ?? Math.atan2(camera.position.x - a.x, camera.position.z - a.z);
  r.root.rotation.set(o.lie ? -Math.PI / 2 : (o.pitch || 0), yaw, o.roll || 0, 'YXZ');
  const expr = o.expr || 'smile'; const blink = o.blink ?? ((t * 0.6 + a.x * 0.13) % 3 < 0.07 ? 1 : 0); const mouth = o.mouth ?? (o.talk ? (Math.sin(t * 17) > 0 ? 1 : 0) : 0);
  r.faceDecal.map = bkFace(r.O.face, expr, mouth, expr.startsWith('cor') ? 0 : blink, r.O.beard, r.O.skin); r.faceDecal.needsUpdate = true;
  r.pose(o, t);
  // goo clip level in world y: fraction of body height (neck at ~1.24*s)
  const gl = o.goo || 0; r.clip.constant = gl > 0 ? (a.y || 0) + (gl >= 1 ? 9 : gl * 1.26 * s) : -999; if (gl >= 1) r.clip.constant = 1e4;
  // keep every pose ON the ground: lying / pitched / sitting-on-floor bodies are lifted so the lowest point touches a.y (or o.ground)
  if (o.lie || o.pitch || o.roll || o.snap) { r.root.updateMatrixWorld(true); BKBOX.makeEmpty(); for (const m of r.parts) if (m.visible) BKBOX.expandByObject(m); const gy = o.ground ?? (a.y || 0); r.root.position.y += gy - BKBOX.min.y + 0.005; }
  r.puddle.position.y = (o.lie || o.pitch) ? 0.3 : 0.012; };
const KB = (who, x, y, z, o, t, yaw, s = 1) => ({ bk: { who, o, t }, x, y, z, yaw, s });
