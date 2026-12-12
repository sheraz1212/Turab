// ===== 5 THINGS I WISH I KNEW: mansion hall (reuses MHL lobby) + police strobes + Harold portrait, Bali beach (VB), props =====
const VB = 116000;
const VRN = (s) => NRN(s * 11 + 5);
const vPut = (G, o) => { G.visible = !!o; if (!o) return; G.position.set(o.x, o.y || 0, o.z); G.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); G.scale.setScalar(o.s || 1); };
const vPaper = (w, h, tex) => { const G = new THREE.Group(); scene.add(G); G.visible = false; add(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }), 0, 0, 0.0015, G, false); add(box(w + 0.004, h + 0.004, 0.002), new THREE.MeshStandardMaterial({ color: '#e8e4da' }), 0, 0, 0, G); return G; };

// ---------- mansion hall extras (inside the MHL lobby): police strobes through the doors, Harold's portrait over the stairs ----------
ZONE = 'mhotel';
{ const X = MHL; const P = new THREE.Group(); scene.add(P);
  const PR = new THREE.PointLight('#ff1a1a', 0, 22, 1.2), PB = new THREE.PointLight('#1a4aff', 0, 22, 1.2); PR.position.set(X - 3, 2.5, 7); PB.position.set(X + 3, 2.5, 7); P.add(PR); P.add(PB); PR.userData = { zone: 'mhotel', I0: 0 }; PB.userData = { zone: 'mhotel', I0: 0 }; pLights.push(PR, PB);
  const port = canvasTex(400, 520, (g, W, H) => { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#2a3a2a'); bg.addColorStop(1, '#0e140e'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = '#141420'; g.beginPath(); g.moveTo(70, H); g.quadraticCurveTo(200, 250, 330, H); g.fill(); g.fillStyle = '#f6f6f6'; g.beginPath(); g.moveTo(170, 330); g.lineTo(200, 420); g.lineTo(230, 330); g.fill(); g.fillStyle = '#c8a040'; g.fillRect(193, 340, 14, 70);
    g.fillStyle = '#f2d0b4'; g.strokeStyle = '#1a1010'; g.lineWidth = 5; g.beginPath(); g.ellipse(200, 210, 95, 105, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e8e8ec'; g.beginPath(); g.ellipse(200, 130, 92, 40, 0, Math.PI, 0); g.fill();
    faceOn(g, 200, 215, 70, { skin: '#f2d0b4' }); g.fillStyle = '#eeeeee'; g.beginPath(); g.ellipse(170, 262, 34, 12, 0.2, 0, 7); g.ellipse(230, 262, 34, 12, -0.2, 0, 7); g.fill(); });
  add(new THREE.PlaneGeometry(1.6, 2.08), new THREE.MeshStandardMaterial({ map: port, roughness: 0.5 }), X, 5.0, -7.92, P, false);
  add(box(1.85, 2.33, 0.1), new THREE.MeshPhysicalMaterial({ color: '#d8a845', metalness: 1, roughness: 0.25, clearcoat: 0.6 }), X, 5.0, -7.98, P);
  scene.updateMatrixWorld(true); const vp = new THREE.Vector3(); const hide = []; scene.traverse((o) => { if (!o.isMesh || o.parent === P) return; o.getWorldPosition(vp); if (Math.abs(vp.x - X) < 1.6 && vp.z > 0.8 && vp.z < 4.2 && vp.y > -0.02 && vp.y < 1.3) { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); const sc = o.getWorldScale(new THREE.Vector3()); if (o.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) < 1.5) hide.push(o); }  }); hide.forEach((o) => { o.visible = false; });
  scene.userData.VH = { PR, PB }; }

// ---------- BALI BEACH (VB): sand, turquoise sea with foam, palms, villa, lounge chairs, umbrella ----------
ZONE = 'vbeach';
{ const P = new THREE.Group(); scene.add(P); const X = VB;
  const sand = canvasTex(512, 512, (g, W, H) => { g.fillStyle = '#f2dcb0'; g.fillRect(0, 0, W, H); const r = VRN(3); for (let i = 0; i < 9000; i++) { const c = 200 + r() * 50 | 0; g.fillStyle = `rgba(${c},${c - 30},${c - 80},.35)`; g.fillRect(r() * W, r() * H, 2, 2); } }, 10, 10);
  add(new THREE.PlaneGeometry(60, 40), new THREE.MeshStandardMaterial({ map: sand, roughness: 0.95 }), X, 0, 0, P, false).rotation.x = -Math.PI / 2;
  const sea = canvasTex(512, 512, (g, W, H) => { const gr = g.createLinearGradient(0, H, 0, 0); gr.addColorStop(0, '#5ae0d8'); gr.addColorStop(0.25, '#1ab0c8'); gr.addColorStop(1, '#0a5a9a'); g.fillStyle = gr; g.fillRect(0, 0, W, H); const r = VRN(9); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 3, x + 22, y); g.stroke(); } });
  const SEA = add(new THREE.PlaneGeometry(200, 120), new THREE.MeshPhysicalMaterial({ map: sea, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.9 }), X, 0.03, -68, P, false); SEA.rotation.x = -Math.PI / 2;
  const FOAM = add(new THREE.PlaneGeometry(200, 1.2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85 }), X, 0.04, -8.3, P, false); FOAM.rotation.x = -Math.PI / 2;
  add(new THREE.PlaneGeometry(200, 3), new THREE.MeshStandardMaterial({ color: '#d8b888', roughness: 0.4, transparent: true, opacity: 0.8 }), X, 0.02, -7, P, false).rotation.x = -Math.PI / 2;
  // palms: curved segmented trunks + fronds
  const TRK = new THREE.MeshStandardMaterial({ map: pbr('eucalyptus_bark', [1, 4]).map, color: '#a8865a', roughness: 0.9 }), FR = new THREE.MeshStandardMaterial({ color: '#3a9a3a', roughness: 0.6, side: THREE.DoubleSide });
  const palm = (px, pz, h, lean, ry) => { const G = new THREE.Group(); G.position.set(px, 0, pz); G.rotation.y = ry; P.add(G); let x = 0, y = 0; for (let k = 0; k < 10; k++) { const s = add(cyl(0.16 - k * 0.006, 0.18 - k * 0.006, h / 10 + 0.02, 10), TRK, x, y + h / 20, 0, G); s.rotation.z = -lean * k / 10; x += Math.sin(lean * k / 10) * h / 10; y += Math.cos(lean * k / 10) * h / 10; }
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, L = 2.6; const shp = new THREE.Shape(); shp.moveTo(0, 0); shp.quadraticCurveTo(L * 0.5, 0.35, L, 0); shp.quadraticCurveTo(L * 0.5, -0.35, 0, 0); const f = add(new THREE.ShapeGeometry(shp, 8), FR, x, y, 0, G); f.rotation.set(0, -a, -0.45); }
    add(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshStandardMaterial({ color: '#5a3a18' }), x, y - 0.2, 0, G); };
  for (const [px, pz, h, l, ry] of [[-5, -3, 7, 0.45, 0.3], [6.5, -4, 8, 0.4, 2.8], [-9, 2, 6.5, 0.3, -0.4], [10, 1, 7, 0.35, 3.4], [-2.5, -6, 9, 0.5, 1.1]]) palm(X + px, pz, h, l, ry);
  // thatched villa on stilts
  { const G = new THREE.Group(); G.position.set(X + 8, 0, 6); P.add(G); const WD = mahog([2, 2], '#8a5a34'); add(box(6, 0.2, 5), WD, 0, 1.0, 0, G); for (const [a, b] of [[-2.8, -2.3], [2.8, -2.3], [-2.8, 2.3], [2.8, 2.3]]) add(cyl(0.12, 0.12, 1.0, 8), WD, a, 0.5, b, G); add(box(5.6, 2.4, 4.6), new THREE.MeshStandardMaterial({ color: '#f4ead8', roughness: 0.8 }), 0, 2.3, 0, G);
    const th = new THREE.ConeGeometry(4.6, 2.6, 4); th.rotateY(Math.PI / 4); add(th, new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#b8945a'; g.fillRect(0, 0, W, H); g.strokeStyle = '#7a5a2a'; g.lineWidth = 2; for (let x = 0; x < W; x += 5) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 3, H); g.stroke(); } }), roughness: 1 }), 0, 4.8, 0, G); }
  // lounge chairs + striped umbrella + side table with a cocktail
  const LNG = (lx, lz, ry) => { const G = new THREE.Group(); G.position.set(lx, 0, lz); G.rotation.y = ry; P.add(G); const W2 = new THREE.MeshPhysicalMaterial({ color: '#f4f4f0', clearcoat: 0.6, roughness: 0.4 }); add(rbox(0.7, 0.08, 1.4, 0.03), W2, 0, 0.35, 0.1, G); const b = add(rbox(0.7, 0.08, 0.8, 0.03), W2, 0, 0.62, -0.75, G); b.rotation.x = 0.9; add(rbox(0.62, 0.06, 1.3, 0.03), new THREE.MeshStandardMaterial({ color: '#1a8ab8', roughness: 0.8 }), 0, 0.41, 0.1, G); for (const [a, c] of [[-0.3, 0.7], [0.3, 0.7], [-0.3, -0.5], [0.3, -0.5]]) add(cyl(0.025, 0.025, 0.35, 6), W2, a, 0.17, c, G); };
  LNG(X - 0.6, 0.4, 0.15); LNG(X + 1.0, 0.5, -0.1);
  { const G = new THREE.Group(); G.position.set(X + 0.2, 0, -0.4); P.add(G); add(cyl(0.03, 0.03, 2.4, 8), new THREE.MeshStandardMaterial({ color: '#f4f4f4' }), 0, 1.2, 0, G); const um = canvasTex(256, 64, (g, W, H) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#e8304a'; g.fillRect(i * 32, 0, 32, H); } }); add(new THREE.ConeGeometry(1.5, 0.55, 16, 1, true), new THREE.MeshStandardMaterial({ map: um, side: THREE.DoubleSide, roughness: 0.8 }), 0, 2.45, 0, G); }
  { add(cyl(0.25, 0.25, 0.04, 18), new THREE.MeshPhysicalMaterial({ color: '#f4f4f0', clearcoat: 1 }), X + 0.2, 0.5, 0.6, P); add(cyl(0.03, 0.03, 0.5, 6), new THREE.MeshStandardMaterial({ color: '#f4f4f0' }), X + 0.2, 0.25, 0.6, P);
    add(cyl(0.04, 0.03, 0.12, 12), new THREE.MeshPhysicalMaterial({ color: '#ff8a3a', transmission: 0.3, roughness: 0.1, clearcoat: 1 }), X + 0.15, 0.58, 0.6, P); add(new THREE.SphereGeometry(0.025, 8, 6), new THREE.MeshStandardMaterial({ color: '#e81a3a' }), X + 0.17, 0.65, 0.6, P); }
  // yacht on the horizon
  { const G = new THREE.Group(); G.position.set(X - 12, 0.2, -40); P.add(G); add(box(7, 1.2, 2), new THREE.MeshPhysicalMaterial({ color: '#ffffff', clearcoat: 1 }), 0, 0.6, 0, G); add(box(4, 1, 1.6), new THREE.MeshPhysicalMaterial({ color: '#f4f4f4', clearcoat: 1 }), -0.5, 1.6, 0, G); add(box(3.8, 0.3, 1.62), new THREE.MeshStandardMaterial({ color: '#1a2a3a' }), -0.5, 1.7, 0, G); }
  scene.userData.VB = { SEA, FOAM }; }

// ---------- props ----------
const VPRENT = canvasTex(620, 820, (g, W, H) => { g.fillStyle = '#f6f2e6'; g.fillRect(0, 0, W, H); txt(g, 'PRENUPTIAL AGREEMENT', W / 2, 70, 40, '#141414', 'Georgia'); txt(g, 'Harold Cole  &  Vanessa', W / 2, 120, 26, '#3a3a3a', 'Georgia');
  g.fillStyle = 'rgba(0,0,0,.16)'; for (let i = 0; i < 6; i++) g.fillRect(50, 170 + i * 24, W - 100 - (i % 3) * 50, 7);
  g.fillStyle = 'rgba(255,220,0,.5)'; g.fillRect(40, 340, W - 80, 240); g.textAlign = 'left'; g.font = '700 30px Georgia'; g.fillStyle = '#141414'; g.fillText('§7  DEATH OF HUSBAND', 55, 382); g.font = '25px Georgia'; ['If the husband dies within', 'FIVE (5) YEARS of marriage,', 'the wife shall receive:'].forEach((l, i) => g.fillText(l, 55, 424 + i * 34)); g.font = '900 54px Georgia'; g.fillStyle = '#b0101a'; g.fillText('$0', 55, 560);
  g.strokeStyle = '#d8141e'; g.lineWidth = 6; g.beginPath(); g.ellipse(95, 542, 70, 38, 0, 0, 7); g.stroke();
  g.fillStyle = 'rgba(0,0,0,.16)'; for (let i = 0; i < 3; i++) g.fillRect(50, 615 + i * 24, W - 140, 7); g.strokeStyle = '#141414'; g.lineWidth = 2; g.beginPath(); g.moveTo(60, 760); g.lineTo(280, 760); g.moveTo(340, 760); g.lineTo(560, 760); g.stroke();
  g.font = 'italic 40px Brush Script MT, cursive'; g.fillStyle = '#1a2a6a'; g.fillText('H. Cole', 80, 750); g.font = '18px Georgia'; g.fillStyle = '#555'; g.fillText('Husband', 60, 785); g.fillText('Wife', 340, 785); });
const VPREN = vPaper(0.3, 0.4, VPRENT);
const VPRENW = (() => { const t = canvasTex(620, 820, (g, W, H) => { g.drawImage(VPRENT.image, 0, 0); g.font = 'italic 40px Brush Script MT, cursive'; g.fillStyle = '#8a0a3a'; g.fillText('Vanessa', 360, 750); }); return t; })();
// pill bottle: label 'HEART' or 'VITAMIN C'
const VPILLT = ['HEART', 'VIT'].map((m) => canvasTex(400, 200, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = m === 'HEART' ? '#c8141e' : '#f0a020'; g.fillRect(0, 0, W, 54); txt(g, m === 'HEART' ? 'Rx  HEART' : 'VITAMIN C', W / 2, 30, 34, '#ffffff', 'Arial Black');
  txt(g, m === 'HEART' ? 'Take 2 daily' : 'Chewable · 500 mg', W / 2, 100, 28, '#222', 'Arial'); txt(g, m === 'HEART' ? 'H. COLE' : 'Orange flavor', W / 2, 150, 26, '#555', 'Arial'); }));
const VPILL = (() => { const G = new THREE.Group(); scene.add(G); G.visible = false; add(cyl(0.05, 0.05, 0.12, 24), new THREE.MeshPhysicalMaterial({ color: '#e8801a', transmission: 0.2, roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.85 }), 0, 0.06, 0, G); add(cyl(0.053, 0.053, 0.035, 24), new THREE.MeshPhysicalMaterial({ color: '#ffffff', clearcoat: 0.8 }), 0, 0.137, 0, G);
  const L = add(new THREE.CylinderGeometry(0.0505, 0.0505, 0.07, 24, 1, true, -1.2, 2.4), new THREE.MeshStandardMaterial({ map: VPILLT[0], roughness: 0.6 }), 0, 0.06, 0, G, false); G.userData.L = L;
  for (let k = 0; k < 7; k++) { const r = VRN(k + 40); const p = add(new THREE.CapsuleGeometry(0.008, 0.016, 4, 8), new THREE.MeshPhysicalMaterial({ color: k % 2 ? '#ffffff' : '#f0c040', clearcoat: 1 }), 0.09 + r() * 0.12, 0.009, -0.05 + r() * 0.12, G); p.rotation.set(Math.PI / 2, 0, r() * 3); } return G; })();
// security monitors: 4 feeds, CAM 4 KITCHEN shows her swapping the pills
const VMONT = canvasTex(1024, 640, (g, W, H) => { g.fillStyle = '#0a0c10'; g.fillRect(0, 0, W, H); const feeds = [['CAM 1 · HALL', '#1a2a24'], ['CAM 2 · GARDEN', '#1a2a1a'], ['CAM 3 · STUDY', '#2a1e14'], ['CAM 4 · KITCHEN', '#22262c']];
  feeds.forEach(([n, c], i) => { const x = 16 + (i % 2) * 504, y = 16 + (i >> 1) * 312, w = 488, h = 296; g.fillStyle = c; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(255,255,255,.05)'; for (let k = 0; k < h; k += 4) g.fillRect(x, y + k, w, 1);
    if (i === 3) { g.fillStyle = '#3a3e46'; g.fillRect(x, y + 190, w, 106); g.fillStyle = '#c8a040'; g.beginPath(); g.ellipse(x + 230, y + 90, 34, 40, 0, 0, 7); g.fill(); g.fillStyle = '#e8d8c8'; g.beginPath(); g.ellipse(x + 230, y + 96, 24, 28, 0, 0, 7); g.fill(); g.fillStyle = '#a8102e'; g.beginPath(); g.moveTo(x + 190, y + 300); g.quadraticCurveTo(x + 230, y + 120, x + 270, y + 300); g.fill();
      g.fillStyle = '#e8801a'; g.fillRect(x + 290, y + 160, 22, 32); g.fillStyle = '#3a6a2a'; g.fillRect(x + 160, y + 165, 20, 28); g.strokeStyle = '#ff2a2a'; g.lineWidth = 5; g.strokeRect(x + 140, y + 60, 190, 150); }
    g.font = '700 24px monospace'; g.fillStyle = '#e8e8e8'; g.textAlign = 'left'; g.fillText(n, x + 12, y + 30); g.fillStyle = '#ff2a2a'; g.beginPath(); g.arc(x + w - 70, y + 22, 9, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.fillText('REC', x + w - 56, y + 30); g.fillText('02:14:07', x + 12, y + h - 14); }); });
const VMON = (() => { const G = new THREE.Group(); scene.add(G); G.visible = false; add(rbox(1.66, 1.06, 0.08, 0.02), new THREE.MeshStandardMaterial({ color: '#141418', metalness: 0.4, roughness: 0.4 }), 0, 0, -0.045, G); add(new THREE.PlaneGeometry(1.6, 1.0), new THREE.MeshBasicMaterial({ map: VMONT, color: '#d8d8d8', toneMapped: false }), 0, 0, 0.001, G, false); return G; })();
// wall security camera with blinking red LED
const VCAM = (() => { const G = new THREE.Group(); scene.add(G); G.visible = false; const W2 = new THREE.MeshPhysicalMaterial({ color: '#f4f4f4', clearcoat: 1, roughness: 0.3 }); add(box(0.06, 0.12, 0.06), W2, 0, 0.0, 0, G); const b = add(rbox(0.12, 0.1, 0.26, 0.03), W2, 0, -0.06, 0.12, G); b.rotation.x = 0.35;
  add(cyl(0.035, 0.035, 0.02, 16), new THREE.MeshPhysicalMaterial({ color: '#0a0a10', clearcoat: 1 }), 0, -0.1, 0.25, G).rotation.x = Math.PI / 2 + 0.35; const led = add(new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff1a1a', toneMapped: false }), 0.04, -0.03, 0.22, G); G.userData.led = led; return G; })();
// fraud documents: three papers, all in her name
const VDOC = ['CAYMAN HOLDINGS LLC|Owner:', 'LOAN  $12,000,000|Borrower:', 'SHELL CORP. 44|Director:'].map((s, i) => { const [h, l] = s.split('|'); return vPaper(0.24, 0.32, canvasTex(480, 640, (g, W, H) => { g.fillStyle = '#f6f4ee'; g.fillRect(0, 0, W, H); g.fillStyle = '#0a2a4a'; g.fillRect(0, 0, W, 70); txt(g, h, W / 2, 38, 30, '#e8c060', 'Georgia'); g.fillStyle = 'rgba(0,0,0,.15)'; for (let k = 0; k < 8; k++) g.fillRect(40, 110 + k * 26, W - 80 - (k % 3) * 40, 8);
  g.fillStyle = 'rgba(255,220,0,.55)'; g.fillRect(30, 350, W - 60, 120); g.textAlign = 'left'; g.font = '28px Georgia'; g.fillStyle = '#444'; g.fillText(l, 45, 390); g.font = '900 40px Georgia'; g.fillStyle = '#b0101a'; g.fillText('VANESSA COLE', 45, 445); g.fillStyle = '#c81420'; g.save(); g.translate(W / 2, 560); g.rotate(-0.15); g.strokeStyle = '#c81420'; g.lineWidth = 5; g.strokeRect(-130, -36, 260, 64); g.font = '900 38px Arial Black'; g.textAlign = 'center'; g.fillText('OVERDUE', 0, 10); g.restore(); })); });
// TV news in the hall
const VTVT = canvasTex(800, 450, (g, W, H) => { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#5ac8f0'); bg.addColorStop(0.6, '#a8e8f8'); bg.addColorStop(0.6, '#1ab0c8'); bg.addColorStop(1, '#f2dcb0'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = '#c81420'; g.fillRect(0, H - 110, 150, 40); txt(g, '● LIVE', 75, H - 88, 26, '#fff', 'Arial Black'); g.fillStyle = 'rgba(10,20,50,.92)'; g.fillRect(0, H - 70, W, 70); txt(g, 'MILLIONAIRE SPOTTED IN BALI', W / 2, H - 34, 34, '#ffffff', 'Arial Black'); });
const VTV = (() => { const G = new THREE.Group(); scene.add(G); G.visible = false; add(rbox(1.7, 1.0, 0.06, 0.02), new THREE.MeshStandardMaterial({ color: '#0a0a0c', metalness: 0.5, roughness: 0.3 }), 0, 0, -0.035, G); add(new THREE.PlaneGeometry(1.6, 0.9), new THREE.MeshBasicMaterial({ map: VTVT, color: '#e0e0e0', toneMapped: false }), 0, 0, 0.001, G, false); return G; })();

// real 3D chrome handcuffs: two ratchet cuffs (double strand + single toothed arm), lock boxes with keyholes, swivel + 3-link chain
const VCUFF = (() => { const G = new THREE.Group(); scene.add(G); G.visible = false;
  const CH = new THREE.MeshPhysicalMaterial({ color: '#eef1f6', metalness: 0.55, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.3, emissive: '#3a3e46', emissiveIntensity: 0.35 }), DK = new THREE.MeshStandardMaterial({ color: '#2a2c30', metalness: 0.8, roughness: 0.35 });
  for (const sx of [-1, 1]) { const C = new THREE.Group(); C.position.set(sx * 0.075, 0, 0); C.rotation.z = sx * 0.18; G.add(C);
    for (const dz of [-0.006, 0.006]) add(new THREE.TorusGeometry(0.045, 0.0045, 10, 40, Math.PI * 1.25), CH, 0, 0, dz, C).rotation.z = Math.PI * (sx > 0 ? 0.62 : 0.13);
    const arm = add(new THREE.TorusGeometry(0.045, 0.006, 10, 40, Math.PI * 0.9), CH, 0, 0, 0, C); arm.rotation.z = Math.PI * (sx > 0 ? -0.28 : 1.38);
    for (let k = 0; k < 9; k++) { const a = Math.PI * (sx > 0 ? -0.28 : 1.38) + k * 0.1; add(box(0.004, 0.006, 0.006), CH, Math.cos(a) * 0.051, Math.sin(a) * 0.051, 0, C).rotation.z = a; }
    const bx = add(rbox(0.034, 0.03, 0.022, 0.004), CH, -sx * 0.052, 0.0, 0, C); add(new THREE.CircleGeometry(0.0045, 12), DK, -sx * 0.052, 0.003, 0.0115, C, false); add(box(0.002, 0.006, 0.001), DK, -sx * 0.052, -0.003, 0.0118, C, false);
    add(cyl(0.006, 0.006, 0.012, 12), CH, -sx * 0.065, 0, 0, C).rotation.z = Math.PI / 2; }
  for (let k = -1; k <= 1; k++) { const l = add(new THREE.TorusGeometry(0.008, 0.0025, 8, 18), CH, k * 0.011, 0, 0, G); l.scale.set(1.35, 1, 1); if (k === 0) l.rotation.x = Math.PI / 2; }
  return G; })();
Object.assign(PRESET, {
  vhall: { ...PRESET.mhotel, hemi: ['#c8c0e0', '#2a2030', 0.95], key: ['#b8c0ff', 1.1], expo: 1.08, sat: 1.18, bloomK: 0.4, thr: 1.0, vig: 0.3 },
  vbeach: { sky: true, cardTint: '#fffaf0', vig: 0.16, hemi: ['#bfe8ff', '#e8c890', 1.2], key: ['#fff4dc', 2.6], fog: ['#000', 0], sun: [0.4, 0.9, 0.7], expo: 1.02, sat: 1.22, env: MENV.lobby, bloomK: 0.3, thr: 1.15, zones: ['vbeach', 'fx'] },
});
// S.vprenup {.., signed}; S.vpill {.., vit}; S.vmon; S.vcam; S.vdocs [..]; S.vtv; S.vpolice
const vhUpdate = (S, t) => {
  vPut(VPREN, S.vprenup); if (S.vprenup) VPREN.children[0].material.map = S.vprenup.signed ? VPRENW : VPRENT;
  vPut(VPILL, S.vpill); if (S.vpill) VPILL.userData.L.material.map = VPILLT[S.vpill.vit ? 1 : 0];
  vPut(VMON, S.vmon); vPut(VCAM, S.vcam); if (S.vcam) VCAM.userData.led.visible = Math.floor(t * 2) % 2 === 0; VDOC.forEach((G, i) => vPut(G, (S.vdocs || [])[i])); vPut(VTV, S.vtv); vPut(VCUFF, S.vcuffs);
  const H = scene.userData.VH; if (H) { const ph = Math.floor(t * 6) % 2; H.PR.userData.I0 = S.vpolice ? (ph ? 30 : 3) : 0; H.PB.userData.I0 = S.vpolice ? (ph ? 3 : 30) : 0; }
  const B = scene.userData.VB; if (B) { B.FOAM.position.z = -8.3 + Math.sin(t * 0.8) * 0.35; }
};
