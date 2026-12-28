// ===== COULD YOU BECOME A BILLIONAIRE IN 1920: street + grocery, beach + Miami lots, props =====
Object.assign(B3OUT, {
  bnHero: { kind: 'coat', top: '#7a1a26', trim: '#e8c060', shirt: '#f8f4ea', tie: '#1a1a22', pants: '#2a2a34', skin: '#f2c8a8', hair: '#3a2214', hairStyle: 'slick', shoeCol: '#1a0e08' },
  bnHeroR: { kind: 'tails', top: '#141418', shirt: '#ffffff', tie: '#141418', pants: '#141418', skin: '#f2c8a8', hair: '#3a2214', hairStyle: 'slick', shoeCol: '#0a0a0a', hat: 'top', hatCol: '#141418' },
  bnHeroO: { kind: 'tails', top: '#141418', shirt: '#ffffff', tie: '#c8a040', pants: '#141418', skin: '#eec4a4', hair: '#f2f2f4', hairStyle: 'slick', glasses: 1, must: '#f2f2f4', shoeCol: '#0a0a0a' },
  bnLady: { kind: 'gown', top: '#2a6a4a', skirt: '#3a5a4a', trim: '#f4ecd8', skin: '#ffdcc4', hair: '#3a2014', hairStyle: 'bun', lips: 1, blush: 1, shoeCol: '#2a1a10' },
  bnLadyO: { kind: 'gown', top: '#2a6a4a', skirt: '#3a5a4a', trim: '#f4ecd8', skin: '#f6d2bc', hair: '#f4f4f6', hairStyle: 'bun', glasses: 1, pearls: 1, lips: 1, shoeCol: '#2a1a10' },
  bnM1: { kind: 'coat', top: '#3a3a44', trim: '#c8a040', shirt: '#ffffff', tie: '#8a1a1a', pants: '#2a2a32', skin: '#f4d0b0', hair: '#2a1a10', hat: 'top', hatCol: '#1a1a1e', must: '#2a1a10', shoeCol: '#0a0a0a' },
  bnM2: { kind: 'jacket', top: '#6a5a3a', shirt: '#f4ead8', pants: '#3a3028', skin: '#c88a60', hair: '#1a1008', hat: 'flat', hatCol: '#4a3e30', shoeCol: '#2a1a10' },
  bnM3: { kind: 'coat', top: '#24304a', trim: '#d8b060', shirt: '#f8f4ea', tie: '#d8b060', pants: '#24304a', skin: '#5a3a28', hair: '#0a0a0a', hat: 'top', hatCol: '#141418', shoeCol: '#0a0a0a' },
  bnM4: { kind: 'sweater', top: '#8a3a1a', pants: '#3a3a40', skin: '#f2c8a8', hair: '#c86a2a', hairStyle: 'messy', hat: 'flat', hatCol: '#5a4a3a', freckles: 1, shoeCol: '#2a1a10' },
  bnM5: { kind: 'coat', top: '#4a2a3a', trim: '#e8c060', shirt: '#ffffff', tie: '#1a3a7a', pants: '#2a2a32', skin: '#e8b890', hair: '#9a9aa0', hairStyle: 'bald', glasses: 1, must: '#9a9aa0', shoeCol: '#0a0a0a' },
  bnW1: { kind: 'gown', top: '#a81e3a', skirt: '#c8284a', skin: '#ffdcc0', hair: '#1a1008', hairStyle: 'bun', pearls: 1, lips: 1, hat: 'lady', hatCol: '#1a1a2a', shoeCol: '#1a1a1a' },
  bnW2: { kind: 'gown', top: '#2a4a9a', skirt: '#3a5aa8', skin: '#8a5a3a', hair: '#1a1008', hairStyle: 'updo', pearls: 1, lips: 1, shoeCol: '#1a1a1a' },
  bnW3: { kind: 'gown', top: '#e8b040', skirt: '#d89a30', skin: '#f6d8c0', hair: '#e8c060', hairStyle: 'bun', lips: 1, hat: 'lady', hatCol: '#f4f0e8', shoeCol: '#3a2414' },
  bnS1: { kind: 'sweater', top: '#c81e2a', hstripe: '#ffffff', pants: '#c81e2a', skin: '#f2c8a8', hair: '#3a2214', hairStyle: 'messy', shoeCol: '#e8d8b0' },
  bnS2: { kind: 'sweater', top: '#1a3a8a', hstripe: '#ffffff', pants: '#1a3a8a', skin: '#c88a60', hair: '#1a1008', hairStyle: 'slick', shoeCol: '#e8d8b0' },
  bnS3: { kind: 'gown', top: '#1a7a8a', hstripe: '#ffffff', skirt: '#1a7a8a', skin: '#ffdcc0', hair: '#c8602a', hairStyle: 'bun', lips: 1, shoeCol: '#e8d8b0' },
  bnK1: { kind: 'sweater', top: '#f4c21c', hstripe: '#c81e2a', pants: '#2a3a5a', skin: '#ffdcc0', hair: '#f0c040', hairStyle: 'messy', blush: 1, freckles: 1, shoeCol: '#3a2414' },
});
const BNR = (s) => { let x = Math.sin(s * 77.7) * 43758.5; return () => { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }; };
const bnM = (c, r = 0.4, cc = 0.6, o = {}) => wPh({ color: c, roughness: r, clearcoat: cc, ...o });
const bnT = (w, h, fn, rx = 1, ry = 1) => { const t = canvasTex(w, h, fn); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const bnA = (geo, mat, x, y, z, p, cast = true) => wA(geo, mat, x, y, z, p, cast);
const bnTxt = (w, h, bg, fg, lines, font = 'Georgia', border = null) => bnT(w, h, (c, W, H) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); if (border) { c.strokeStyle = border; c.lineWidth = Math.max(6, W / 60); c.strokeRect(c.lineWidth, c.lineWidth, W - 2 * c.lineWidth, H - 2 * c.lineWidth); }
  c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [t, y, sz, col, wt] of lines) { c.fillStyle = col || fg; c.font = `${wt || 900} ${sz}px ${font}`; c.fillText(t, W / 2, y * H); } });
const BNM = {
  gold: bnM('#f2c040', 0.16, 1, { metalness: 1, envMapIntensity: 1.6 }), brass: bnM('#d8a840', 0.22, 1, { metalness: 0.95, envMapIntensity: 1.4 }), wood: bnM('#7a4a24', 0.45, 0.6), woodD: bnM('#4a2a14', 0.4, 0.7), woodL: bnM('#b8865a', 0.45, 0.5),
  green: bnM('#1e4a34', 0.35, 0.8), cream: bnM('#f4ecd8', 0.5, 0.3), white: bnM('#f8f6f0', 0.35, 0.6), black: bnM('#141418', 0.3, 0.8), red: bnM('#b81e2a', 0.3, 0.9), iron: bnM('#2a2a30', 0.35, 0.5, { metalness: 0.7 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#dff0ff', roughness: 0.03, transparent: true, opacity: 0.22, clearcoat: 1, depthWrite: false }), marble: pbr('marble_01', [2, 2], { color: '#ffffff', roughness: 0.25 }),
  sand: new THREE.MeshStandardMaterial({ color: '#f0dcae', roughness: 0.95 }), paper: new THREE.MeshStandardMaterial({ color: '#f6f0e0', roughness: 0.8, side: THREE.DoubleSide }), stone: pbr('white_sandstone_bricks', [3, 2], { color: '#f6efe2' }),
  brick: pbr('red_brick_03', [3, 2], { color: '#e8c8b8' }), cobble: pbr('cobblestone_floor_04', [24, 8], { color: '#d8d0c4' }), floor: pbr('wood_floor_worn', [4, 3]),
};
// sand texture with ripples
const BNSANDT = bnT(1024, 1024, (c, W, H) => { c.fillStyle = '#efdcab'; c.fillRect(0, 0, W, H); const r = BNR(3); for (let k = 0; k < 26000; k++) { const v = r(); c.fillStyle = v < 0.5 ? `rgba(160,120,70,${0.08 + r() * 0.12})` : `rgba(255,250,230,${0.1 + r() * 0.2})`; c.fillRect(r() * W, r() * H, 2, 2); }
  c.strokeStyle = 'rgba(190,150,90,0.18)'; c.lineWidth = 3; for (let y = 0; y < H; y += 26) { c.beginPath(); for (let x = 0; x <= W; x += 16) c.lineTo(x, y + Math.sin(x * 0.02 + y) * 6); c.stroke(); } }, 14, 14);
BNM.sand = new THREE.MeshStandardMaterial({ map: BNSANDT, bumpMap: BNSANDT, bumpScale: 1.5, roughness: 0.9 });
// ---------- hand props ----------
const BNPOPC = ['#ff3a5a', '#ff9a1a', '#7a3aff', '#2ad06a', '#ffd21a'];
const bnPop = (col) => { const g = new THREE.Group(); bnA(rbox(0.09, 0.16, 0.035, 0.015), bnM(col, 0.15, 1, { emissive: col, emissiveIntensity: 0.12 }), 0, 0.08, 0, g); bnA(box(0.02, 0.1, 0.006), BNM.woodL, 0, -0.04, 0, g); return g; };
const BNBOOKT = bnT(256, 340, (c, W, H) => { c.fillStyle = '#f2ead6'; c.fillRect(0, 0, W, H); c.fillStyle = '#b81e2a'; c.fillRect(0, 0, W, 78); c.fillStyle = '#fff6e0'; c.font = '900 34px Georgia'; c.textAlign = 'center'; c.fillText('CROSS', W / 2, 34); c.fillText('WORDS', W / 2, 68);
  const s = 24, x0 = 32, y0 = 104; for (let i = 0; i < 8; i++) for (let j = 0; j < 9; j++) { c.fillStyle = (i * 7 + j * 3) % 5 === 0 ? '#141418' : '#ffffff'; c.fillRect(x0 + i * s, y0 + j * s, s, s); c.strokeStyle = '#141418'; c.lineWidth = 2; c.strokeRect(x0 + i * s, y0 + j * s, s, s); } });
const BNBOOKM = [new THREE.MeshStandardMaterial({ color: '#f4ecd8' }), new THREE.MeshStandardMaterial({ color: '#f4ecd8' }), new THREE.MeshStandardMaterial({ color: '#f4ecd8' }), new THREE.MeshStandardMaterial({ color: '#f4ecd8' }), new THREE.MeshStandardMaterial({ map: BNBOOKT, roughness: 0.5 }), new THREE.MeshStandardMaterial({ color: '#b81e2a' })];
const bnBook = () => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.29, 0.04), BNBOOKM); m.castShadow = true; return m; };
const BNNEWST = bnT(512, 640, (c, W, H) => { c.fillStyle = '#efe8d4'; c.fillRect(0, 0, W, H); c.fillStyle = '#141418'; c.textAlign = 'center'; c.font = '900 56px Georgia'; c.fillText('THE DAILY NEWS', W / 2, 70); c.fillRect(20, 88, W - 40, 5); c.font = '700 30px Georgia'; c.fillText('MONDAY, JUNE 7, 1920', W / 2, 128); c.fillRect(20, 146, W - 40, 3);
  c.font = '900 150px Georgia'; c.fillText('1920', W / 2, 300); const r = BNR(9); c.fillStyle = 'rgba(20,20,24,0.55)'; for (let y = 350; y < H - 20; y += 16) for (let x = 24; x < W - 24; x += 0) { const L = 30 + r() * 120; c.fillRect(x, y, Math.min(L, W - 24 - x), 7); x += L + 10; } });
const BNCERTT = bnT(512, 360, (c, W, H) => { c.fillStyle = '#f4ecd0'; c.fillRect(0, 0, W, H); c.strokeStyle = '#2a6a4a'; c.lineWidth = 14; c.strokeRect(12, 12, W - 24, H - 24); c.strokeStyle = '#c8a040'; c.lineWidth = 4; c.strokeRect(32, 32, W - 64, H - 64);
  c.fillStyle = '#2a4a3a'; c.textAlign = 'center'; c.font = '900 40px Georgia'; c.fillText('STOCK CERTIFICATE', W / 2, 96); c.font = '700 26px Georgia'; c.fillText('ONE THOUSAND SHARES', W / 2, 150); c.fillStyle = '#c8a040'; c.beginPath(); c.arc(W / 2, 240, 52, 0, 7); c.fill(); c.fillStyle = '#8a5a10'; c.font = '900 40px Georgia'; c.fillText('$', W / 2, 254); });
const bnPaper = (map, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.7, side: THREE.DoubleSide })); m.castShadow = true; return m; };
const BNBILLT = bnT(256, 110, (c, W, H) => { c.fillStyle = '#cfe0c0'; c.fillRect(0, 0, W, H); c.strokeStyle = '#2a5a3a'; c.lineWidth = 6; c.strokeRect(5, 5, W - 10, H - 10); c.fillStyle = '#2a5a3a'; c.font = '900 50px Georgia'; c.textAlign = 'center'; c.fillText('1', 34, 72); c.fillText('1', W - 34, 72); c.beginPath(); c.ellipse(W / 2, H / 2, 34, 40, 0, 0, 7); c.fill(); c.fillStyle = '#cfe0c0'; c.font = '700 16px Georgia'; c.fillText('ONE', W / 2, 62); });
{ const P0 = Rig3.prototype.prop; Rig3.prototype.prop = function (key, on, hand = 1) { const name = key.replace(/2$/, '');
  if (['pop', 'pops', 'book', 'news', 'cert', 'bills', 'coin', 'champ', 'pen', 'jar'].includes(name) && !this.props[key]) { const g = new THREE.Group(); this.arms[hand === 1 ? 0 : 1].hand.add(g);
    if (name === 'pop') { const p = bnPop(BNPOPC[0]); p.position.set(0, 0.02, 0.06); g.add(p); }
    if (name === 'pops') for (let k = 0; k < 4; k++) { const p = bnPop(BNPOPC[k]); p.position.set((k - 1.5) * 0.08, 0.04, 0.06); p.rotation.z = (k - 1.5) * 0.25; g.add(p); }
    if (name === 'book') { const b = bnBook(); b.position.set(0, -0.02, 0.1); b.rotation.set(-0.3, 0, 0); g.add(b); }
    if (name === 'news') { const p = bnPaper(BNNEWST, 0.42, 0.52); p.position.set(0, -0.12, 0.14); p.rotation.set(Math.PI, 0, 0); g.add(p); }
    if (name === 'cert') { for (let k = 0; k < 3; k++) { const p = bnPaper(BNCERTT, 0.34, 0.24); p.position.set(k * 0.02, -0.04 - k * 0.012, 0.1 + k * 0.004); p.rotation.z = (k - 1) * 0.12; g.add(p); } }
    if (name === 'bills') { for (let k = 0; k < 2; k++) { const p = bnPaper(BNBILLT, 0.22, 0.095); p.position.set(k * 0.03, -0.03 - k * 0.02, 0.09 + k * 0.004); p.rotation.z = 0.3 - k * 0.4; g.add(p); } }
    if (name === 'coin') { const c = bnA(cyl(0.035, 0.035, 0.006, 20), BNM.gold, 0, -0.02, 0.08, g); c.rotation.x = Math.PI / 2; }
    if (name === 'champ') { bnA(cyl(0.004, 0.004, 0.12, 6), BNM.glass, 0, 0.02, 0.06, g); bnA(cyl(0.035, 0.03, 0.006, 14), BNM.glass, 0, -0.04, 0.06, g); bnA(cyl(0.035, 0.012, 0.11, 14, 1, true), BNM.glass, 0, 0.13, 0.06, g); bnA(cyl(0.03, 0.012, 0.07, 14), bnM('#f8d870', 0.1, 1, { emissive: '#c89a20', emissiveIntensity: 0.3 }), 0, 0.12, 0.06, g); }
    if (name === 'pen') { bnA(cyl(0.008, 0.006, 0.15, 8), BNM.black, 0, -0.02, 0.06, g).rotation.x = 1.2; }
    if (name === 'jar') { bnA(cyl(0.11, 0.11, 0.24, 18), BNM.glass, 0, -0.05, 0.1, g); bnA(cyl(0.1, 0.1, 0.12, 18), bnM('#ff7a1a', 0.1, 1, { transparent: true, opacity: 0.85 }), 0, -0.1, 0.1, g); bnA(cyl(0.115, 0.115, 0.03, 18), BNM.brass, 0, 0.08, 0.1, g); }
    this.props[key] = g; }
  return P0.call(this, key, on, hand); }; }
window.CKLOT = 'NEW YORK STOCK EXCHANGE';
// ---------- sets ----------
const BNR_ = wmSet('R', 4200), BNE = wmSet('E', 4400); const BNS = {};
// lit window texture for street buildings
// === R: 1920s street corner (grocery + bank + newsstand), grocery interior behind its front (z < 0) ===
{ const g = BNR_; const Z = 'wmR';
  const st = bnA(new THREE.PlaneGeometry(120, 30), BNM.cobble, 0, 0, 9, g, false); st.rotation.x = -Math.PI / 2; st.receiveShadow = true;
  const sw = pbr('floor_tiles_06', [40, 2], { color: '#efe6da' }); const swk = bnA(box(120, 0.16, 4.5), sw, 0, 0.08, 1.9, g); swk.receiveShadow = true; bnA(box(120, 0.18, 0.2), BNM.white, 0, 0.09, 4.15, g);
  const sw2 = bnA(box(120, 0.16, 4), sw, 0, 0.08, 17, g); sw2.receiveShadow = true;
  // tram rails
  for (const z of [8.3, 9.7]) bnA(box(120, 0.04, 0.08), BNM.iron, 0, 0.02, z, g);
  // --- grocery facade (front plane z = 0, x -5..5)
  const F = new THREE.Group(); g.add(F); BNS.front = F;
  bnA(box(3.2, 7.5, 0.4), BNM.brick, -6.6, 3.75, -0.2, F); bnA(box(3.2, 7.5, 0.4), BNM.brick, 6.6, 3.75, -0.2, F); bnA(box(16.4, 3.4, 0.4), BNM.brick, 0, 5.8, -0.2, F); bnA(box(10, 0.5, 0.4), BNM.green, 0, 0.25, -0.2, F);
  bnA(box(16.6, 0.4, 0.6), BNM.white, 0, 7.6, -0.1, F); bnA(box(16.8, 0.2, 0.7), BNM.green, 0, 7.85, -0.1, F);
  // sign board
  const sgT = bnTxt(1024, 180, '#1e4a34', '#f2c040', [['HOLLIS GROCERY', 0.55, 110, '#f6d060']], 'Georgia', '#f2c040'); bnA(new THREE.PlaneGeometry(9.6, 1.65), new THREE.MeshPhysicalMaterial({ map: sgT, roughness: 0.3, clearcoat: 1 }), 0, 4.95, 0.03, F, false);
  // big window (left) + door (right) with frames; glass panes
  for (const [x, w] of [[-2.1, 5.6]]) { bnA(new THREE.PlaneGeometry(w, 3.2), BNM.glass, x, 2.1, 0.0, F, false).userData.ndSkip = true; bnA(box(w + 0.2, 0.15, 0.25), BNM.green, x, 3.75, 0, F); bnA(box(w + 0.2, 0.15, 0.35), BNM.green, x, 0.5, 0.05, F); for (const s of [-1, 0, 1]) bnA(box(0.1, 3.2, 0.2), BNM.green, x + s * w / 2, 2.1, 0, F);
    const gl = bnT(512, 128, (c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = '#f2c040'; c.font = 'italic 900 64px Georgia'; c.textAlign = 'center'; c.fillText('Fresh Daily', W / 2, 80); }); bnA(new THREE.PlaneGeometry(3.4, 0.85), new THREE.MeshBasicMaterial({ map: gl, transparent: true }), x, 3.1, 0.02, F, false); }
  bnA(box(0.12, 3.3, 0.25), BNM.green, 1.5, 1.95, 0, F); bnA(box(0.12, 3.3, 0.25), BNM.green, 3.3, 1.95, 0, F); bnA(box(1.9, 0.15, 0.25), BNM.green, 2.4, 3.65, 0, F);
  const door = new THREE.Group(); door.position.set(1.56, 0.3, 0); F.add(door); BNS.door = door; bnA(box(1.7, 3.2, 0.08), BNM.green, 0.85, 1.6, 0, door); bnA(new THREE.PlaneGeometry(1.2, 1.6), BNM.glass, 0.85, 2.15, 0.05, door, false).userData.ndSkip = true; bnA(new THREE.SphereGeometry(0.06, 10, 8), BNM.brass, 1.5, 1.5, 0.08, door);
  bnA(box(1.9, 0.08, 0.4), BNM.marble, 2.4, 0.2, 0.3, F);
  // striped awning
  const awT = bnT(512, 128, (c, W, H) => { for (let x = 0; x < W; x += 64) { c.fillStyle = (x / 64) % 2 ? '#f4f2ea' : '#2a7a4a'; c.fillRect(x, 0, 64, H); } c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(0, H - 14, W, 14); }, 2, 1);
  const aw = bnA(box(9.8, 0.06, 2.2), new THREE.MeshStandardMaterial({ map: awT, roughness: 0.7 }), 0, 4.0, 1.05, F); aw.rotation.x = -0.32; for (let k = 0; k < 20; k++) { const v = bnA(new THREE.CircleGeometry(0.25, 12, 0, Math.PI), new THREE.MeshStandardMaterial({ map: awT, side: THREE.DoubleSide }), -4.65 + k * 0.49, 3.64, 2.07, F, false); v.rotation.z = Math.PI; }
  // fruit crates outside
  for (let k = 0; k < 4; k++) { const C = new THREE.Group(); C.position.set(-4.3 + k * 1.15, 0.16, 0.9); F.add(C); bnA(box(1.0, 0.45, 0.7), BNM.woodL, 0, 0.35, 0, C); C.rotation.x = -0.2; const col = ['#d82a1a', '#f4a01a', '#e8d020', '#5aa02a'][k]; for (let i = 0; i < 12; i++) bnA(new THREE.SphereGeometry(0.1, 10, 8), bnM(col, 0.3, 0.9), -0.38 + (i % 6) * 0.15, 0.62, -0.15 + Math.floor(i / 6) * 0.3, C); }
  // --- interior (x -5..5, z -8..0)
  const I = new THREE.Group(); g.add(I); BNS.inside = I;
  const fl = bnA(new THREE.PlaneGeometry(10, 8), pbr('floor_tiles_06', [5, 4], { color: '#f2ece0' }), 0, 0.17, -4, I, false); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  const wp = bnT(256, 256, (c, W, H) => { c.fillStyle = '#e8dcb8'; c.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 32) { c.fillStyle = 'rgba(120,160,110,0.28)'; c.fillRect(x, 0, 12, H); } }, 4, 2); const wm = new THREE.MeshStandardMaterial({ map: wp, roughness: 0.8 });
  bnA(box(10.4, 4.6, 0.2), wm, 0, 2.3, -8.1, I); for (const s of [-1, 1]) bnA(box(0.2, 4.6, 8.2), wm, s * 5.1, 2.3, -4, I); bnA(box(10.4, 0.2, 8.4), BNM.cream, 0, 4.6, -4, I);
  for (const s of [-1, 1]) bnA(box(0.12, 1.1, 8), BNM.woodD, s * 4.98, 0.72, -4, I); bnA(box(10, 1.1, 0.12), BNM.woodD, 0, 0.72, -7.98, I);
  // tall shelves on back + left wall with instanced goods
  const goods = []; const shelfAt = (x0, z0, ry, w) => { const P = new THREE.Group(); P.position.set(x0, 0.17, z0); P.rotation.y = ry; I.add(P); bnA(box(w, 3.7, 0.08), BNM.wood, 0, 1.85, -0.26, P); for (const s of [-1, 1]) bnA(box(0.08, 3.7, 0.55), BNM.wood, s * w / 2, 1.85, 0, P); for (let k = 0; k < 6; k++) bnA(box(w, 0.06, 0.55), BNM.woodL, 0, 0.45 + k * 0.6, 0.05, P); bnA(box(w + 0.2, 0.2, 0.6), BNM.woodD, 0, 3.8, 0, P);
    for (let k = 0; k < 6; k++) for (let i = 0; i < Math.floor(w / 0.2); i++) goods.push([P, -w / 2 + 0.14 + i * 0.2, 0.48 + k * 0.6, 0.02, (k * 7 + i) % 5, k]); return P; };
  shelfAt(-1.2, -7.6, 0, 7.2); shelfAt(-4.6, -4.3, Math.PI / 2, 6);
  { const cols = ['#c81e2a', '#2a6ab0', '#e8b020', '#2a8a4a', '#f4f0e6']; const labT = cols.map((c0) => bnT(64, 64, (c, W, H) => { c.fillStyle = c0; c.fillRect(0, 0, W, H); c.fillStyle = '#ffffff'; c.fillRect(0, 22, W, 20); c.fillStyle = '#141418'; c.fillRect(8, 28, W - 16, 4); }));
    const geos = [new THREE.CylinderGeometry(0.07, 0.07, 0.22, 14), new THREE.BoxGeometry(0.15, 0.3, 0.12), new THREE.CylinderGeometry(0.075, 0.075, 0.26, 14), new THREE.BoxGeometry(0.16, 0.22, 0.1)];
    const groups = {}; const tmp = new THREE.Object3D(); goods.forEach((d) => { const [P, x, y, z, ci, k] = d; const gi = (ci + k) % 4; const key = gi + '_' + ci + '_' + (P === goods[0][0] ? 0 : 1); (groups[key] = groups[key] || []).push(d); });
    for (const key in groups) { const [gi, ci] = key.split('_').map(Number); const L = groups[key]; const m = new THREE.InstancedMesh(geos[gi], new THREE.MeshPhysicalMaterial({ map: labT[ci], roughness: 0.3, clearcoat: 0.8, metalness: gi === 0 || gi === 2 ? 0.3 : 0 }), L.length); m.castShadow = true; m.userData.ndSkip = true; m.frustumCulled = false;
      L.forEach(([P, x, y, z], i) => { P.updateMatrixWorld(true); tmp.position.set(x, y + (gi === 1 ? 0.15 : 0.12), z); tmp.rotation.set(0, (i % 3) * 0.3, 0); tmp.updateMatrix(); m.setMatrixAt(i, tmp.matrix); }); I.add(m); m.position.copy(L[0][0].position); m.rotation.copy(L[0][0].rotation); } }
  // counter with marble top, brass register, scale, candy jars, cat bed
  const C = new THREE.Group(); C.position.set(1.4, 0.17, -4.6); I.add(C); BNS.counter = C; bnA(rbox(4.2, 1.05, 1.0, 0.04), BNM.woodD, 0, 0.52, 0, C); for (let k = -3; k <= 3; k++) bnA(box(0.5, 0.7, 0.02), BNM.wood, k * 0.58, 0.52, 0.51, C); bnA(box(4.4, 0.08, 1.15), BNM.marble, 0, 1.09, 0, C);
  { const R = new THREE.Group(); R.position.set(-1.5, 1.13, -0.05); C.add(R); BNS.reg = R; bnA(rbox(0.75, 0.42, 0.55, 0.04), BNM.brass, 0, 0.21, 0, R); bnA(rbox(0.6, 0.3, 0.06, 0.02), BNM.brass, 0, 0.58, -0.12, R); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) bnA(cyl(0.025, 0.025, 0.04, 10), BNM.white, -0.22 + i * 0.15, 0.36 + j * 0.0, 0.12 + j * 0.08, R).rotation.x = 1.0;
    BNS.regC = document.createElement('canvas'); BNS.regC.width = 256; BNS.regC.height = 96; BNS.regT = new THREE.CanvasTexture(BNS.regC); BNS.regT.colorSpace = THREE.SRGBColorSpace; bnA(new THREE.PlaneGeometry(0.5, 0.19), new THREE.MeshBasicMaterial({ map: BNS.regT }), 0, 0.58, -0.085, R, false);
    BNS.regSet = (s) => { const c = BNS.regC.getContext('2d'); c.fillStyle = '#f8f2dc'; c.fillRect(0, 0, 256, 96); c.strokeStyle = '#8a6a20'; c.lineWidth = 6; c.strokeRect(3, 3, 250, 90); c.fillStyle = '#141418'; c.font = '900 64px Georgia'; c.textAlign = 'center'; c.fillText(s, 128, 72); BNS.regT.needsUpdate = true; }; BNS.regSet('$2.35');
    const dr = bnA(box(0.66, 0.1, 0.5), BNM.brass, 0, 0.05, 0.05, R); BNS.drawer = dr; }
  { const S2 = new THREE.Group(); S2.position.set(1.85, 1.13, -0.3); C.add(S2); bnA(cyl(0.05, 0.12, 0.35, 12), BNM.brass, 0, 0.17, 0, S2); bnA(cyl(0.3, 0.26, 0.05, 20), BNM.brass, 0, 0.37, 0, S2); bnA(cyl(0.16, 0.16, 0.05, 20), BNM.white, 0, 0.42, 0.18, S2).rotation.x = 1.2; }
  for (let k = 0; k < 4; k++) { const x = 0.9 + k * 0.25; bnA(cyl(0.12, 0.12, 0.3, 16), BNM.glass, x, 1.28, 0.3, C, false).userData.ndSkip = true; bnA(cyl(0.11, 0.11, 0.18, 16), bnM(['#ff4a6a', '#ffd21a', '#4ac8ff', '#ff8a1a'][k], 0.2, 1), x, 1.22, 0.3, C); bnA(new THREE.SphereGeometry(0.06, 10, 8), BNM.brass, x, 1.46, 0.3, C); }
  // papers on the counter (slide toward the hero at the end)
  { const P = new THREE.Group(); C.add(P); BNS.pile = P; for (let k = 0; k < 6; k++) { const p = bnPaper(k % 2 ? BNCERTT : BNCERTT, 0.6, 0.42); p.rotation.set(-Math.PI / 2, 0, (k - 3) * 0.07); p.position.set((k % 3 - 1) * 0.04, k * 0.012, 0); P.add(p); } P.visible = false; }
  { const P = new THREE.Group(); C.add(P); BNS.iou = P; const t = bnTxt(256, 192, '#fff8e0', '#141418', [['I.O.U.', 0.3, 56, '#b81e2a'], ['35¢', 0.7, 80]], 'Georgia'); const p = bnPaper(t, 0.32, 0.24); p.rotation.set(-Math.PI / 2, 0, 0.2); p.position.set(0, 0.005, 0); P.add(p); P.position.set(-0.4, 1.13, 0.2); P.visible = false; }
  { const c = bnA(cyl(0.04, 0.04, 0.008, 22), BNM.gold, 0, 1.135, 0.25, C); BNS.coin = c; c.visible = false; }
  // sacks, barrel, apples, broom, hanging lamps, clock
  for (let k = 0; k < 3; k++) { const s = bnA(new THREE.SphereGeometry(0.4, 14, 10), new THREE.MeshStandardMaterial({ color: '#d8c8a0', roughness: 0.95 }), 3.6 + (k % 2) * 0.5, 0.5, -1.4 - k * 0.8, I); s.scale.set(0.9, 1.25, 0.8); }
  { bnA(cyl(0.45, 0.4, 0.9, 18), BNM.wood, -3.7, 0.62, -1.4, I); for (let i = 0; i < 16; i++) bnA(new THREE.SphereGeometry(0.09, 10, 8), bnM('#d02a1a', 0.3, 1), -3.7 + Math.cos(i * 2.4) * 0.28 * Math.sqrt(i / 16), 1.1, -1.4 + Math.sin(i * 2.4) * 0.28 * Math.sqrt(i / 16), I); }
  for (const x of [-2.5, 1.5]) { bnA(cyl(0.008, 0.008, 0.8, 4), BNM.black, x, 4.2, -4.2, I); bnA(new THREE.SphereGeometry(0.28, 16, 8, 0, 6.3, 0, 1.4), BNM.green, x, 3.75, -4.2, I); bnA(new THREE.SphereGeometry(0.1, 10, 8), bnM('#fff4d0', 0.1, 0, { emissive: '#ffe0a0', emissiveIntensity: 2 }), x, 3.6, -4.2, I); cqLamp(x, 3.4, -4.2, '#ffe2b0', 4, 9, Z, I); }
  { const K = new THREE.Group(); K.position.set(3.6, 3.2, -7.95); I.add(K); bnA(cyl(0.42, 0.42, 0.08, 32), BNM.woodD, 0, 0, 0.04, K).rotation.x = Math.PI / 2; const dT = bnT(256, 256, (c, W, H) => { c.fillStyle = '#f8f2e0'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.fillStyle = '#141418'; c.font = '700 30px Georgia'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let h = 1; h <= 12; h++) { const a = h / 12 * Math.PI * 2; c.fillText(h, 128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96); } });
    bnA(new THREE.CircleGeometry(0.36, 32), new THREE.MeshStandardMaterial({ map: dT }), 0, 0, 0.09, K, false); BNS.hh = bnA(box(0.03, 0.2, 0.01), BNM.black, 0, 0.08, 0.1, K); BNS.hm = bnA(box(0.02, 0.3, 0.01), BNM.black, 0, 0.13, 0.11, K); BNS.hh.geometry.translate(0, 0, 0); }
  // window light from outside
  cqLamp(-2, 2.6, -1.0, '#fff4e0', 5, 10, Z, I);
  // --- bank next door (x 9..21), facade at z 0
  { const B = new THREE.Group(); B.position.set(15, 0, 0); g.add(B); bnA(box(12, 9, 0.6), BNM.stone, 0, 4.5, -0.4, B); bnA(box(12.6, 1.0, 1.6), BNM.white, 0, 9.3, 0.2, B); const pd = new THREE.Shape(); pd.moveTo(-6.3, 0); pd.lineTo(6.3, 0); pd.lineTo(0, 1.8); pd.lineTo(-6.3, 0); bnA(new THREE.ExtrudeGeometry(pd, { depth: 1.4, bevelEnabled: false }), BNM.white, 0, 9.8, -0.4, B);
    for (let k = 0; k < 6; k++) { bnA(cyl(0.38, 0.42, 7.4, 20), BNM.white, -5 + k * 2, 4.7, 0.9, B); bnA(box(0.9, 0.3, 0.9), BNM.white, -5 + k * 2, 8.55, 0.9, B); bnA(box(0.9, 0.3, 0.9), BNM.white, -5 + k * 2, 0.95, 0.9, B); }
    for (let k = 0; k < 4; k++) bnA(box(12 - k * 0.6, 0.25, 1.0 - k * 0.0), BNM.white, 0, 0.12 + k * 0.25, 2.2 - k * 0.3, B);
    const bt = bnTxt(1024, 160, '#f6efe2', '#141418', [['FIRST NATIONAL BANK', 0.55, 96, '#3a2a14']]); bnA(new THREE.PlaneGeometry(11, 1.0), new THREE.MeshStandardMaterial({ map: bt }), 0, 9.3, 1.01, B, false);
    bnA(box(3, 4.4, 0.3), BNM.woodD, 0, 3.2, -0.05, B); bnA(box(3.4, 0.2, 0.5), BNM.gold, 0, 5.5, 0.0, B); for (const s of [-1, 1]) bnA(new THREE.SphereGeometry(0.08, 10, 8), BNM.gold, s * 0.3, 3.0, 0.14, B);
    const cs = bnTxt(512, 256, '#b81e2a', '#ffffff', [['CLOSED', 0.55, 150]], 'Georgia', '#ffffff'); BNS.closed = bnA(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ map: cs }), 0, 3.4, 0.14, B, false); BNS.closed.rotation.z = 0.06;
    for (const x of [-4.4, 4.4]) { bnA(new THREE.PlaneGeometry(1.4, 2.4), new THREE.MeshStandardMaterial({ color: '#2a3a5a', roughness: 0.1, metalness: 0.4 }), x, 4.2, -0.08, B, false); bnA(box(1.6, 0.15, 0.3), BNM.white, x, 2.9, 0, B); } }
  // --- newsstand on the other side of the grocery (x -12)
  { const N = new THREE.Group(); N.position.set(-12, 0.16, 2.2); g.add(N); BNS.stand = N; bnA(box(3.2, 1.0, 1.3), BNM.green, 0, 0.5, 0, N); bnA(box(3.4, 0.08, 1.5), BNM.woodL, 0, 1.04, 0, N); for (const x of [-1.55, 1.55]) bnA(cyl(0.06, 0.06, 2.6, 8), BNM.green, x, 1.3, -0.55, N);
    const st2 = bnTxt(512, 128, '#1e4a34', '#f2c040', [['NEWS & BOOKS', 0.55, 70]], 'Georgia', '#f2c040'); bnA(new THREE.PlaneGeometry(3.2, 0.8), new THREE.MeshStandardMaterial({ map: st2 }), 0, 2.85, -0.5, N, false); bnA(box(3.6, 0.1, 1.8), new THREE.MeshStandardMaterial({ map: awT }), 0, 2.45, -0.1, N).rotation.x = -0.15;
    BNS.books = []; for (let s = 0; s < 4; s++) for (let k = 0; k < 7; k++) { const b = bnBook(); b.rotation.set(-Math.PI / 2, 0, (k % 3 - 1) * 0.05); b.position.set(-1.2 + s * 0.8, 1.1 + k * 0.042, (s % 2) * 0.1); N.add(b); BNS.books.push(b); }
    const pos = bnTxt(512, 700, '#f4ecd0', '#141418', [['NEW!', 0.1, 70, '#b81e2a'], ['CROSSWORD', 0.25, 64], ['PUZZLE', 0.36, 64], ['BOOK', 0.47, 64], ['25¢', 0.82, 150, '#b81e2a']], 'Georgia', '#b81e2a'); bnA(new THREE.PlaneGeometry(1.0, 1.4), new THREE.MeshStandardMaterial({ map: pos }), 0, 1.75, -0.58, N, false); }
  // --- buildings along the street (both sides) + lamps
  const ringB = (cx, cz, ry, list) => { const P = new THREE.Group(); P.position.set(cx, 0, cz); P.rotation.y = ry; g.add(P); let x = -list.reduce((a, b) => a + b[0] + 0.3, 0) / 2; for (const [w, fl2, i] of list) { gfLux(P, x + w / 2, 0, w, fl2, i, 0); x += w + 0.3; } };
  ringB(-30, -1.5, 0, [[9, 3, 1], [10, 4, 3], [9, 3, 0]]); ringB(36, -1.5, 0, [[10, 4, 2], [9, 3, 5], [10, 4, 1]]); ringB(0, 21.5, Math.PI, [[10, 3, 4], [9, 4, 0], [12, 4, 2], [10, 3, 5], [9, 4, 3], [10, 3, 1]]);
  for (const x of [-16, -6.8, 7.2, 22, 30]) gfLamp(g, x, 3.8); for (const x of [-20, -8, 4, 16, 28]) gfLamp(g, x, 15.4);
  // bench on the sidewalk (seat 0.62)
  { const B = new THREE.Group(); B.position.set(5.4, 0.16, 1.2); g.add(B); for (let k = 0; k < 4; k++) bnA(box(1.9, 0.05, 0.12), BNM.woodL, 0, 0.44, -0.2 + k * 0.14, B); for (let k = 0; k < 3; k++) bnA(box(1.9, 0.1, 0.04), BNM.woodL, 0, 0.62 + k * 0.16, -0.32, B).rotation.x = -0.12;
    for (const x of [-0.85, 0.85]) { bnA(box(0.07, 0.44, 0.5), BNM.iron, x, 0.22, 0, B); bnA(box(0.07, 0.6, 0.06), BNM.iron, x, 0.75, -0.32, B); } }
}
// === E: beach (x -40..20) + Miami land lots (x 30..60) ===
{ const g = BNE; const Z = 'wmE';
  const sd = bnA(new THREE.PlaneGeometry(200, 60), BNM.sand, 0, 0, -10, g, false); sd.rotation.x = -Math.PI / 2; sd.receiveShadow = true;
  const sea = bnA(new THREE.PlaneGeometry(400, 260), GFWATH, 0, -0.15, 150, g, false); sea.rotation.x = -Math.PI / 2;
  const wet = bnA(new THREE.PlaneGeometry(200, 3), new THREE.MeshStandardMaterial({ color: '#c8b080', roughness: 0.3, transparent: true, opacity: 0.7 }), 0, 0.01, 19.2, g, false); wet.rotation.x = -Math.PI / 2;
  const foam = bnT(512, 64, (c, W, H) => { c.clearRect(0, 0, W, H); for (let x = 0; x < W; x += 3) { const h = 20 + Math.sin(x * 0.05) * 10 + Math.sin(x * 0.17) * 6; c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(x, 0, 3, h); } }, 8, 1); BNS.foam = foam;
  const fm = bnA(new THREE.PlaneGeometry(200, 1.4), new THREE.MeshBasicMaterial({ map: foam, transparent: true, depthWrite: false }), 0, 0.03, 20.4, g, false); fm.rotation.x = -Math.PI / 2; fm.userData.ndSkip = true;
  // boardwalk at the back
  const bw = bnA(box(200, 0.5, 6), pbr('weathered_brown_planks', [60, 2], { color: '#d8b080' }), 0, 0.6, -14, g); bw.receiveShadow = true; for (let x = -98; x <= 98; x += 3) { bnA(cyl(0.08, 0.08, 1.1, 8), BNM.white, x, 1.4, -11.1, g); } bnA(box(200, 0.1, 0.12), BNM.white, 0, 1.95, -11.1, g);
  // beach huts (striped) behind the boardwalk
  for (let k = 0; k < 16; k++) { const H2 = new THREE.Group(); H2.position.set(-60 + k * 5.5, 0.85, -19); g.add(H2); const col = ['#c81e2a', '#2a6ab0', '#2a9a6a', '#e8a020'][k % 4]; const sT = bnT(128, 128, (c, W, H) => { for (let x = 0; x < W; x += 32) { c.fillStyle = (x / 32) % 2 ? '#f6f2ea' : col; c.fillRect(x, 0, 32, H); } });
    bnA(box(3.4, 3.0, 3), new THREE.MeshStandardMaterial({ map: sT, roughness: 0.6 }), 0, 1.5, 0, H2); const rf = new THREE.ConeGeometry(2.6, 1.4, 4); rf.rotateY(Math.PI / 4); bnA(rf, bnM(col, 0.4, 0.8), 0, 3.7, 0, H2); bnA(box(1.1, 2.0, 0.05), bnM('#f6f2ea', 0.4, 0.5), 0, 1.0, 1.52, H2); }
  // grand hotel behind
  { const P = new THREE.Group(); P.position.set(-15, 0.85, -30); g.add(P); let x = -24; for (const [w, f, i, d] of [[10, 5, 1, 0], [12, 6, 3, 1], [10, 5, 0, 0], [9, 4, 5, 0]]) { gfLux(P, x + w / 2, 0, w, f, i, d); x += w + 0.4; } }
  { const P = new THREE.Group(); P.position.set(45, 0.85, -30); g.add(P); let x = -22; for (const [w, f, i, d] of [[11, 6, 2, 1], [10, 5, 4, 0], [12, 7, 1, 0], [9, 5, 3, 0]]) { gfLux(P, x + w / 2, 0, w, f, i, d); x += w + 0.4; } }
  // umbrellas + towels + palms
  const umb = (x, z, col) => { const U = new THREE.Group(); U.position.set(x, 0, z); g.add(U); bnA(cyl(0.04, 0.04, 2.4, 8), BNM.white, 0, 1.2, 0, U); const uT = bnT(256, 64, (c, W, H) => { for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? '#f6f2ea' : col; c.fillRect(k * 32, 0, 32, H); } }); const cn = bnA(new THREE.ConeGeometry(1.5, 0.6, 16, 1, true), new THREE.MeshStandardMaterial({ map: uT, side: THREE.DoubleSide, roughness: 0.6 }), 0, 2.45, 0, U); cn.rotation.z = 0.1;
    const tw = bnA(new THREE.PlaneGeometry(0.9, 1.8), new THREE.MeshStandardMaterial({ map: uT, roughness: 0.9 }), 0.9, 0.02, 0.6, U, false); tw.rotation.x = -Math.PI / 2; tw.rotation.z = 0.4; };
  const r = BNR(5); for (let k = 0; k < 18; k++) umb(-45 + k * 4.2 + r() * 1.5, -2 + r() * 12, ['#c81e2a', '#2a6ab0', '#e8a020', '#2a9a6a'][k % 4]);
  for (const [x, z] of [[-30, -10], [-18, -9.5], [-6, -10], [8, -9.8], [24, -9.5], [32, -4], [40, -6], [50, -3], [58, -7], [64, -2], [36, 6], [62, 8]]) gfPalm(g, x, z, 6 + r() * 2.5, 0.12 + r() * 0.15, r() * 6);
  // ice pop cart (x 0, z 2)
  { const K = new THREE.Group(); K.position.set(0, 0, 2); g.add(K); BNS.cart = K; bnA(rbox(2.0, 1.0, 1.0, 0.06), BNM.white, 0, 0.95, 0, K); bnA(box(2.05, 0.12, 1.05), BNM.red, 0, 1.48, 0, K); bnA(box(2.05, 0.12, 1.05), BNM.red, 0, 0.48, 0, K);
    for (const s of [-1, 1]) { const w = bnA(new THREE.TorusGeometry(0.4, 0.06, 10, 24), BNM.black, s * 0.75, 0.42, 0.56, K); for (let k = 0; k < 8; k++) { const sp = bnA(box(0.02, 0.78, 0.02), BNM.iron, s * 0.75, 0.42, 0.56, K); sp.rotation.z = k * Math.PI / 8; } bnA(cyl(0.06, 0.06, 0.06, 10), BNM.gold, s * 0.75, 0.42, 0.58, K).rotation.x = Math.PI / 2; }
    const lab = bnTxt(512, 160, '#ffffff', '#c81e2a', [['ICE POPS', 0.4, 76], ['5¢', 0.82, 54, '#2a6ab0']], 'Georgia', '#c81e2a'); bnA(new THREE.PlaneGeometry(1.7, 0.55), new THREE.MeshStandardMaterial({ map: lab }), 0, 0.98, 0.51, K, false);
    for (const x of [-0.9, 0.9]) bnA(cyl(0.03, 0.03, 1.6, 8), BNM.white, x, 2.3, 0, K); const uT = bnT(256, 64, (c, W, H) => { for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? '#f6f2ea' : '#c81e2a'; c.fillRect(k * 32, 0, 32, H); } }); bnA(new THREE.ConeGeometry(1.6, 0.6, 16, 1, true), new THREE.MeshStandardMaterial({ map: uT, side: THREE.DoubleSide }), 0, 3.3, 0, K);
    for (let i = 0; i < 10; i++) { const p = bnPop(BNPOPC[i % 5]); p.position.set(-0.8 + (i % 5) * 0.4, 1.56, -0.2 + Math.floor(i / 5) * 0.3); p.rotation.x = -0.5; K.add(p); }
    const jar = new THREE.Group(); jar.position.set(0.75, 1.56, 0.3); K.add(jar); bnA(cyl(0.16, 0.16, 0.36, 18), BNM.glass, 0, 0.18, 0, jar, false).userData.ndSkip = true; BNS.cash = bnA(cyl(0.15, 0.15, 0.3, 18), BNM.gold, 0, 0.0, 0, jar); BNS.cash.geometry.translate(0, 0.15, 0); }
  // overflowing coin pile next to the cart (summer total)
  { const P = new THREE.Group(); P.position.set(1.4, 0, 3.2); g.add(P); BNS.coins = P; const cg = new THREE.CylinderGeometry(0.06, 0.06, 0.012, 16); const list = []; const rr = BNR(12); for (let k = 0; k < 420; k++) { const a = rr() * 6.28, d = Math.sqrt(rr()) * 0.9; const h = (1 - d / 0.9) * 0.5; list.push([Math.cos(a) * d, rr() * h + 0.01, Math.sin(a) * d]); }
    const m = new THREE.InstancedMesh(cg, BNM.gold, list.length); const tmp = new THREE.Object3D(); list.forEach((p, i) => { tmp.position.set(...p); tmp.rotation.set(rr() * 1.2, rr() * 3, rr() * 1.2); tmp.updateMatrix(); m.setMatrixAt(i, tmp.matrix); }); m.castShadow = true; m.userData.ndSkip = true; m.frustumCulled = false; P.add(m); }
  // Miami lots (x 38..54, z -2..10): stakes + rope grid, sign, land office tent
  { const L = new THREE.Group(); L.position.set(44, 0, 4); g.add(L); BNS.lots = L; const rope = bnM('#f4f0e0', 0.8, 0); for (let i = 0; i <= 4; i++) for (let j = 0; j <= 3; j++) { bnA(box(0.08, 0.7, 0.08), BNM.woodL, -8 + i * 4, 0.35, -4 + j * 3.4, L); bnA(box(0.12, 0.12, 0.12), BNM.red, -8 + i * 4, 0.72, -4 + j * 3.4, L); }
    for (let i = 0; i <= 4; i++) bnA(box(0.02, 0.02, 10.2), rope, -8 + i * 4, 0.6, 1.1, L); for (let j = 0; j <= 3; j++) bnA(box(16, 0.02, 0.02), rope, 0, 0.6, -4 + j * 3.4, L);
    // sign on the hero's lot (front middle)
    const S = new THREE.Group(); S.position.set(-2, 0, 5.4); L.add(S); BNS.lotSign = S; for (const x of [-0.8, 0.8]) bnA(box(0.1, 2.2, 0.1), BNM.woodL, x, 1.1, 0, S);
    BNS.lotT = [bnTxt(512, 300, '#ffffff', '#141418', [['LOT FOR SALE', 0.25, 62, '#2a6ab0'], ['$1,000', 0.65, 130, '#141418']], 'Georgia', '#2a6ab0'), bnTxt(512, 300, '#ffffff', '#141418', [['SOLD!', 0.25, 70, '#b81e2a'], ['$2,000', 0.65, 130, '#2a8a3a']], 'Georgia', '#b81e2a')];
    BNS.lotM = new THREE.MeshStandardMaterial({ map: BNS.lotT[0], roughness: 0.5 }); bnA(new THREE.PlaneGeometry(2.0, 1.17), BNS.lotM, 0, 1.75, 0.06, S, false); bnA(box(2.1, 1.27, 0.06), BNM.woodL, 0, 1.75, 0, S);
    // land office tent
    const T = new THREE.Group(); T.position.set(10.5, 0, 2.5); L.add(T); const tT = bnT(256, 128, (c, W, H) => { for (let x = 0; x < W; x += 32) { c.fillStyle = (x / 32) % 2 ? '#f6f2ea' : '#e8a020'; c.fillRect(x, 0, 32, H); } });
    bnA(new THREE.ConeGeometry(3.2, 1.6, 4, 1, true), new THREE.MeshStandardMaterial({ map: tT, side: THREE.DoubleSide }), 0, 3.6, 0, T).rotation.y = Math.PI / 4; for (const [x, z] of [[-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]]) bnA(cyl(0.06, 0.06, 2.8, 8), BNM.white, x, 1.4, z, T);
    bnA(rbox(2.4, 0.9, 1.0, 0.04), BNM.woodD, 0, 0.45, 0.6, T); const ms = bnTxt(512, 128, '#f6f2ea', '#141418', [['MIAMI LAND CO.', 0.55, 62, '#c8601e']], 'Georgia', '#c8601e'); bnA(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshStandardMaterial({ map: ms }), 0, 2.9, 2.23, T, false); BNS.tent = T;
    // calendar board
    const K2 = new THREE.Group(); K2.position.set(1.6, 0, 6.0); L.add(K2); BNS.cal = K2; bnA(box(0.08, 1.6, 0.08), BNM.woodL, 0, 0.8, 0, K2); BNS.calC = document.createElement('canvas'); BNS.calC.width = 256; BNS.calC.height = 256; BNS.calT = new THREE.CanvasTexture(BNS.calC); BNS.calT.colorSpace = THREE.SRGBColorSpace;
    bnA(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshStandardMaterial({ map: BNS.calT }), 0, 2.0, 0.05, K2, false); bnA(box(1.08, 1.08, 0.05), BNM.red, 0, 2.0, 0.0, K2);
    BNS.calSet = (d) => { const c = BNS.calC.getContext('2d'); c.fillStyle = '#ffffff'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#b81e2a'; c.fillRect(0, 0, 256, 64); c.fillStyle = '#ffffff'; c.font = '900 40px Georgia'; c.textAlign = 'center'; c.fillText('DAY', 128, 46); c.fillStyle = '#141418'; c.font = '900 150px Georgia'; c.fillText(String(d), 128, 210); BNS.calT.needsUpdate = true; }; BNS.calSet(1); }
  cqLamp(0, 6, 6, '#fff4e0', 3, 20, Z, g);
}
// ---------- ticker tape / confetti + fireworks (fx) ----------
const BNTAPE = (() => { const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.12, 0.3), new THREE.MeshStandardMaterial({ color: '#f6f0e0', side: THREE.DoubleSide, roughness: 0.8 }), 500); m.userData.ndSkip = true; m.frustumCulled = false; m.castShadow = false; scene.add(m); m.visible = false; return m; })();
const BNFW = (() => { const n = 900; const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), n); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); m.userData.ndSkip = true; m.frustumCulled = false; scene.add(m); m.visible = false; return m; })();
// ---------- presets ----------
const BNE_ = { day: skyEnv('#5a9ae0', '#fff0d8', '#8a7a60'), in: skyEnv('#6a4a2a', '#f4dcb0', '#3a2a18') };
Object.assign(PRESET, {
  bnR: wmP({ expo: 0.95, sat: 1.2, wink: 0.5, bloomK: 0.06, hemi: ['#d8ecff', '#7a6a5a', 1.2], key: ['#fff0d8', 2.6], sun: [0.45, 0.85, 0.7], env: BNE_.day, wmsky: 'day', zones: ['wm', 'wmR', 'fx'] }),
  bnI: wmP({ expo: 1.0, sat: 1.15, wink: 0.45, bloomK: 0.08, thr: 1.3, hemi: ['#fff0dc', '#6a4a30', 1.2], key: ['#fff4e0', 1.6], sun: [-0.3, 0.8, 0.9], env: BNE_.in, wmsky: 'day', zones: ['wm', 'wmR', 'fx'] }),
  bnE: wmP({ expo: 0.95, sat: 1.22, wink: 0.45, bloomK: 0.06, hemi: ['#d8ecff', '#c8a878', 1.25], key: ['#fff2dc', 2.7], sun: [0.35, 0.85, 0.8], env: BNE_.day, wmsky: 'day', zones: ['wm', 'wmE', 'fx'] }),
});
// ---------- per-frame ----------
const bnUpdate = (S, t) => { const O = S.bn || {};
  if (BNS.regSet && O.reg && O.reg !== BNS._reg) { BNS.regSet(O.reg); BNS._reg = O.reg; }
  BNS.drawer.position.z = 0.05 + (O.drawer || 0) * 0.35; BNS.iou.visible = !!O.iou; BNS.coin.visible = !!O.coin;
  BNS.pile.visible = O.pile !== undefined; if (O.pile !== undefined) BNS.pile.position.set(-0.2, 1.13, -0.3 + O.pile * 0.65);
  BNS.door.rotation.y = -(O.door || 0) * 1.4; BNS.closed.visible = !!O.closed;
  if (BNS.hh) { const hr = O.clock ?? 9.5; BNS.hh.rotation.z = -hr / 12 * Math.PI * 2; BNS.hm.rotation.z = -(hr % 1) * Math.PI * 2; }
  BNS.lotM.map = BNS.lotT[O.lot ? 1 : 0]; if ((O.day || 1) !== BNS._day) { BNS.calSet(O.day || 1); BNS._day = O.day || 1; }
  BNS.cash.scale.y = 0.05 + (O.cash || 0) * 0.95; BNS.coins.visible = !!O.coins; if (O.coins) BNS.coins.scale.set(1, Math.max(0.05, O.coins), 1);
  if (BNS.foam) BNS.foam.offset.x = Math.sin(t * 0.8) * 0.02;
  // ticker tape: S.bn.tape = [cx, cy, cz, amount] world (relative to camera works too)
  const tp = O.tape; BNTAPE.visible = !!tp; if (tp) { const tmp = new THREE.Object3D(); const n = Math.floor(500 * (tp[3] ?? 1)); BNTAPE.count = n; for (let i = 0; i < n; i++) { const a = Math.sin(i * 12.9898) * 43758.5, b = Math.sin(i * 78.233) * 12345.6, c = Math.sin(i * 39.425) * 9876.5; const fx = a - Math.floor(a), fz = b - Math.floor(b), fy = c - Math.floor(c);
      const y = tp[1] + 6 - ((fy * 8 + t * (0.8 + fx * 0.6)) % 8); tmp.position.set(tp[0] + (fx - 0.5) * 16 + Math.sin(t * 2 + i) * 0.3, y, tp[2] + (fz - 0.5) * 14); tmp.rotation.set(t * (1 + fx * 3) + i, t * 2 + i * 0.3, fz * 3); tmp.updateMatrix(); BNTAPE.setMatrixAt(i, tmp.matrix); } BNTAPE.instanceMatrix.needsUpdate = true; }
  // fireworks: S.bn.fw = [cx, cy, cz, r] world
  const fw = O.fw; BNFW.visible = !!fw; if (fw) { const tmp = new THREE.Object3D(), col = new THREE.Color(); const cols = ['#ff4a6a', '#ffd21a', '#4ac8ff', '#7aff6a', '#ff8a1a', '#d87aff']; let i = 0; const P = 1.8;
    for (let b = 0; b < 10; b++) { const ph = (t + b * P / 10 * 3.3) % P, k = ph / P; const seed = Math.floor((t + b * P / 10 * 3.3) / P) * 31 + b * 7; const rr = BNR(seed); const cx = fw[0] + (rr() - 0.5) * fw[3] * 2, cy = fw[1] + rr() * fw[3] * 0.6, cz = fw[2] + (rr() - 0.5) * fw[3] * 0.6; col.set(cols[Math.floor(rr() * 6)]); const R = fw[3] * 0.35 * Math.pow(k, 0.45);
      for (let j = 0; j < 90 && i < 900; j++, i++) { const u = (j * 0.618) % 1, v = j / 90; const th = u * 6.283, phi = Math.acos(1 - 2 * v); tmp.position.set(cx + Math.sin(phi) * Math.cos(th) * R, cy + Math.cos(phi) * R - k * k * 2.5, cz + Math.sin(phi) * Math.sin(th) * R); tmp.scale.setScalar(Math.max(0.01, (1 - k) * 1.6) * fw[3] / 20); tmp.updateMatrix(); BNFW.setMatrixAt(i, tmp.matrix); BNFW.setColorAt(i, col.clone().multiplyScalar(1.6 * (1 - k * 0.6))); } }
    BNFW.count = i; BNFW.instanceMatrix.needsUpdate = true; BNFW.instanceColor.needsUpdate = true; }
};
const bnPost = (S, t) => {};
