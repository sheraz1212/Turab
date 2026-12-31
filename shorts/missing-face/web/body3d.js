// ===== FULL 3D CHARACTERS (volume bodies, not paper cards) =====
// Rig: root -> hips -> legs(knee) / torso -> neck -> head(face texture, ears, hair, hat) / arms(elbow, hand)
const B3OUT = {
  mkid: { kind: 'sweater', top: '#f4c21c', hstripe: '#1a1a1a', pants: '#1c1c24', skin: '#ffdcc0', hair: '#f0c040', hairStyle: 'messy', blush: 1, freckles: 1, shoeCol: '#3a2414' },
  mmilo: { kind: 'jacket', top: '#b81e22', shirt: '#f4e8d0', pants: '#5a3a24', skin: '#ffd8bc', hair: '#3a2214', hairStyle: 'messy', blush: 1, shoeCol: '#2a1a10' },
  mmay: { kind: 'coat', top: '#a81e24', trim: '#f0c040', shirt: '#f4ead8', tie: '#f0c040', pants: '#3a1a14', skin: '#f6d0b0', hair: '#eeeef2', beard: '#f4f4f6', must: '#f4f4f6', cuffs: 4, shoeCol: '#1a1012' },
  mmom: { kind: 'gown', top: '#1e4a3a', skirt: '#2a5a44', trim: '#f0c040', skin: '#ffd8bc', hair: '#c8401e', hairStyle: 'updo', lips: 1, shoeCol: '#1a1012' },
  mdoc: { kind: 'coat', top: '#4a2e1e', trim: '#c8a060', shirt: '#f4f4f0', tie: '#2a1a10', pants: '#2a2228', skin: '#f6d6b8', hair: '#e8e8ec', hairStyle: 'bald', glasses: 1, must: '#e8e8ec', shoeCol: '#1a1012' },
  mfox: { kind: 'jacket', top: '#8a4a2a', shirt: '#f4ead0', pants: '#4a3020', skin: '#ffdcc0', hair: '#d8601e', hairStyle: 'messy', shoeCol: '#2a1a10' },
  mvip: { kind: 'jacket', top: '#2a8a3a', shirt: '#e8f0d0', pants: '#1c2a20', skin: '#f0c8a8', hair: '#1e2a5a', hairStyle: 'messy', shoeCol: '#1a1a1e' },
  mboy: { kind: 'jacket', top: '#22407a', shirt: '#f4ead8', pants: '#3a2a20', skin: '#ffdcc0', hair: '#d8601e', hairStyle: 'messy', freckles: 1, blush: 1, shoeCol: '#2a1a10' },
  mgirl: { kind: 'gown', top: '#b8286a', skirt: '#d8508a', skin: '#ffdcc0', hair: '#6a3a1a', hairStyle: 'bun', blush: 1, shoeCol: '#2a1e16' },
  mman: { kind: 'jacket', top: '#3a5a2a', shirt: '#e8dcc0', pants: '#4a3a2a', skin: '#e8b48e', hair: '#2a1a12', beard: '#2a1a12', shoeCol: '#2a1a10' },
  nben: { kind: 'jacket', top: '#3a8a3a', shirt: '#e8dcc0', pants: '#6a4a2a', skin: '#ffd8bc', hair: '#d8561e', hairStyle: 'messy', freckles: 1, blush: 1, shoeCol: '#3a2414' },
  nbenB: { kind: 'jacket', top: '#3a8a3a', shirt: '#e8dcc0', pants: '#6a4a2a', skin: '#ffd8bc', hair: '#d8561e', hairStyle: 'messy', freckles: 1, shoeCol: '#3a2414', mud: 1 },
  nmad: { kind: 'jacket', top: '#6a4024', shirt: '#c8b890', pants: '#3a2a1e', skin: '#f0c4a0', hair: '#3a2416', hairStyle: 'messy', beard: '#3a2416', shoeCol: '#2a1a10', mud: 1 },
  nkn: { kind: 'armor', top: '#9aa4b0', trim: '#e8b030', pants: '#4a4e58', skin: '#f2c8a4', hair: '#3a2416', hat: 'helm', hatCol: '#a8b0bc', crest: '#c81e1e', shoeCol: '#2a2a30', stubble: 1 },
  nkn2: { kind: 'armor', top: '#9aa4b0', trim: '#e8b030', pants: '#4a4e58', skin: '#d8a47e', hair: '#1a1210', hat: 'helm', hatCol: '#a8b0bc', crest: '#c81e1e', shoeCol: '#2a2a30', must: '#1a1210' },
  nghost: { kind: 'jacket', top: '#8ab0c0', shirt: '#c8e0e8', pants: '#5a7a88', skin: '#b8dce8', hair: '#4a6a78', hairStyle: 'long', shoeCol: '#3a5a68' },
  nghost2: { kind: 'jacket', top: '#7a98a8', shirt: '#c8e0e8', pants: '#4a6a78', skin: '#b0d4e0', hair: '#3a5a68', beard: '#3a5a68', shoeCol: '#3a5a68' },
  cleo: { kind: 'sweater', top: '#f4c21c', hstripe: '#1a1a1a', pants: '#1c2030', skin: '#ffdcc0', hair: '#f0c040', hairStyle: 'messy', blush: 1, freckles: 1, shoeCol: '#f2f2f4' },
  cmom: { kind: 'sweater', top: '#2a58b8', hstripe: '#f4f6fa', pants: '#f2c62a', skin: '#ffd8bc', hair: '#c8501e', hairStyle: 'curly', lips: 1, shoeCol: '#c82a2a', bib: '#f2c62a' },
  cdad: { kind: 'jacket', top: '#f2701e', shirt: '#1e2a5a', pants: '#2a5aa8', skin: '#f0c8a8', hair: '#4a2a14', beard: '#5a3418', hat: 'beanie', hatCol: '#1e2a4a', shoeCol: '#2a6a3a', vest: '#1e2a5a' },
  cmail: { kind: 'jacket', top: '#c8d0de', shirt: '#f4f4f4', pants: '#26305a', skin: '#ffdcc0', hair: '#3a2416', hat: 'capt', hatCol: '#c8202a', shoeCol: '#141416', must: '#3a2416' },
  cgibbs: { kind: 'waiter', top: '#f4f2ec', tie: '#1a1a1a', pants: '#6a4a30', skin: '#f6d6b8', hair: '#e8e8ec', hairStyle: 'bald', must: '#eeeeee', glasses: 1, shoeCol: '#2a1a10' },
  cgirl: { kind: 'sailor', top: '#1e2a5e', collar: '#f4f4f4', pants: '#1e2a5e', skin: '#ffe2cc', hair: '#efe2c4', hairStyle: 'long', lips: 1, blush: 1, shoeCol: '#6a3a1a', phones: 1 },
  ckR: { kind: 'jacket', top: '#c8283a', shirt: '#f4f0e6', pants: '#2a5aa8', skin: '#ffdcc0', hair: '#5a3a1a', hat: 'flat', hatCol: '#c8202a', blush: 1, shoeCol: '#f4f4f4' },
  ckG: { kind: 'sweater', top: '#2a8a3a', hstripe: '#7ad04a', pants: '#d8b880', skin: '#f0c8a8', hair: '#6a3a1a', hairStyle: 'messy', freckles: 1, shoeCol: '#5a3a20' },
  ckP: { kind: 'gown', top: '#e86aa8', skirt: '#f08ac0', skin: '#ffdcc0', hair: '#e8742a', hairStyle: 'bun', blush: 1, shoeCol: '#f4f4f4' },
  ckB: { kind: 'sweater', top: '#2a2a2a', hstripe: '#f4f4f4', pants: '#3a3a44', skin: '#d8a47e', hair: '#1a1210', hairStyle: 'messy', shoeCol: '#c82a2a' },
  ckY: { kind: 'puffer', top: '#f8d030', pants: '#3a5ac8', skin: '#ffdcc0', hair: '#3a2416', hairStyle: 'messy', glasses: 1, shoeCol: '#f4f4f4' },
  cman: { kind: 'jacket', top: '#4a3a2a', shirt: '#f4f4f4', pants: '#6a5a3a', skin: '#ffdcc0', hair: '#3a2416', hairStyle: 'slick', shoeCol: '#1a1a1a', tie: '#1a1a1a' },
  cwom: { kind: 'jacket', top: '#1e2440', shirt: '#f4f4f4', pants: '#c8b890', skin: '#ffd8bc', hair: '#5a3418', hairStyle: 'long', lips: 1, shoeCol: '#2a1a10' },
  csweep: { kind: 'coat', top: '#24242a', trim: '#24242a', shirt: '#d8d0c0', tie: '#24242a', pants: '#a8a078', skin: '#ffdcc0', hair: '#6a3a1e', hairStyle: 'long', lips: 1, shoeCol: '#2a1a10' },
  cgard: { kind: 'sweater', top: '#2a5a3a', pants: '#3a3a34', skin: '#f2d0b0', hair: '#c8c8c8', hat: 'flat', hatCol: '#5a5048', shoeCol: '#2a1a10', must: '#d8d8d8' },
  leo: { kind: 'sweater', top: '#c8262e', hstripe: '#f6f2ea', pants: '#2c3e66', skin: '#ffdcc0', hair: '#6a3a1c', hairStyle: 'messy', blush: 1, freckles: 1, shoeCol: '#f2f2f4' },
  leoP: { kind: 'sweater', top: '#c8262e', hstripe: '#f6f2ea', pants: '#2c3e66', skin: '#ffdcc0', hair: '#6a3a1c', hairStyle: 'messy', blush: 1, freckles: 1, shoeCol: '#f2f2f4', pack: '#2a6a4a' },
  zmax: { kind: 'jacket', top: '#2f6fc0', shirt: '#f4a020', pants: '#5a3a26', skin: '#e8b48e', hair: '#2a1a12', hairStyle: 'messy', shoeCol: '#1a1a1e', vest: '#e86a1a' },
  zmaxP: { kind: 'jacket', top: '#2f6fc0', shirt: '#f4a020', pants: '#5a3a26', skin: '#e8b48e', hair: '#2a1a12', hairStyle: 'messy', shoeCol: '#1a1a1e', vest: '#e86a1a', pack: '#7a5a2a' },
  zmom: { kind: 'sweater', top: '#b81e2a', pants: '#2a2228', skin: '#ffd8bc', hair: '#9a3a1e', hairStyle: 'long', lips: 1, shoeCol: '#1a1012' },
  zs1: { kind: 'jacket', top: '#3e5a3a', shirt: '#d8d0bc', pants: '#3a3430', skin: '#f0c8a8', hair: '#5a3a20', beard: '#5a3a20', shoeCol: '#2a1e16' },
  zs2: { kind: 'puffer', top: '#5a4a8a', pants: '#2a2a34', skin: '#ffdcc0', hair: '#c8a050', hairStyle: 'bun', shoeCol: '#f2f2f4', lips: 1 },
  zs3: { kind: 'jacket', top: '#8a2a2a', shirt: '#f4f4f4', pants: '#2a2a34', skin: '#d8a47e', hair: '#1a1410', hairStyle: 'slick', shoeCol: '#1a1a1e', must: '#1a1410' },
  zz1: { kind: 'coat', top: '#1a1a20', trim: '#1a1a20', shirt: '#e8e4dc', tie: '#b81e22', pants: '#1a1a20', skin: '#8db47a', hair: '#1e2a1c', hairStyle: 'messy', shoeCol: '#141416', torn: 1, zombie: 1 },
  zz2: { kind: 'jacket', top: '#24406e', shirt: '#9ab0d0', pants: '#1e2a44', skin: '#9cc08a', hair: '#2a2016', hairStyle: 'messy', shoeCol: '#141416', torn: 1, zombie: 1, badge: 1 },
  zz3: { kind: 'sweater', top: '#8a3a26', pants: '#3a3a40', skin: '#86ac74', hair: '#3a2a18', hairStyle: 'messy', shoeCol: '#2a1e16', torn: 1, zombie: 1, plaid: '#4a1a12' },
  zz4: { kind: 'sweater', top: '#6a6a70', pants: '#2c3e66', skin: '#a2c48e', hair: '#5a4a2a', hairStyle: 'bald', shoeCol: '#2a2a2a', torn: 1, zombie: 1 },
  zz5: { kind: 'gown', top: '#4a6a3a', skirt: '#3a5a30', skin: '#92b880', hair: '#3a2410', hairStyle: 'long', shoeCol: '#1a1012', torn: 1, zombie: 1 },
  zz6: { kind: 'jacket', top: '#e8e4dc', shirt: '#8ab0c8', pants: '#e8e4dc', skin: '#94ba84', hair: '#c8c0a8', hairStyle: 'messy', shoeCol: '#e8e8e8', torn: 1, zombie: 1 },
  max: { kind: 'pj', top: '#7fb4ec', stripe: '#f4f8ff', pants: '#7fb4ec', skin: '#ffdcc0', hair: '#7a4520', hairStyle: 'messy', freckles: 1, blush: 1, shoe: 'slipper', shoeCol: '#f08ad0' },
  capt: { kind: 'coat', top: '#1c2540', trim: '#d8b040', pants: '#1c2540', skin: '#f4cfb4', hair: '#eeeef2', beard: '#f4f4f6', hat: 'capt', hatCol: '#ffffff', cuffs: 4, shoeCol: '#141416', shirt: '#ffffff', tie: '#141416' },
  offc: { kind: 'coat', top: '#1c2540', trim: '#d8b040', pants: '#1c2540', skin: '#ffd8bc', hair: '#3a2416', must: '#3a2416', hat: 'capt', hatCol: '#1c2540', cuffs: 2, shoeCol: '#141416', shirt: '#ffffff', tie: '#141416' },
  sail: { kind: 'sailor', top: '#f6f6f8', collar: '#22306a', pants: '#f6f6f8', skin: '#ffd6b8', hair: '#5a3a1e', hat: 'dixie', shoeCol: '#141416' },
  sail2: { kind: 'sailor', top: '#f6f6f8', collar: '#22306a', pants: '#f6f6f8', skin: '#e8b48e', hair: '#1e1610', hat: 'dixie', shoeCol: '#141416', must: '#1e1610' },
  look: { kind: 'sweater', top: '#26304a', pants: '#26304a', skin: '#ffd6b8', hair: '#8a5a2a', hat: 'beanie', hatCol: '#26304a', shoeCol: '#141416', stubble: 1 },
  wait: { kind: 'waiter', top: '#fbfbf6', pants: '#16161a', skin: '#ffdcc4', hair: '#1a1410', hairStyle: 'slick', tie: '#141416', shoeCol: '#141416', must: '#1a1410' },
  rich1: { kind: 'tails', top: '#141418', pants: '#141418', skin: '#ffdcc4', hair: '#5a3a20', hat: 'top', hatCol: '#141418', shirt: '#ffffff', tie: '#ffffff', must: '#5a3a20', shoeCol: '#0e0e10' },
  rich2: { kind: 'tails', top: '#2a2030', pants: '#1a1418', skin: '#f6d0b0', hair: '#b8b8c0', hat: 'top', hatCol: '#1a1418', shirt: '#ffffff', tie: '#7a1a2a', beard: '#c8c8d0', shoeCol: '#0e0e10' },
  lady1: { kind: 'gown', top: '#8a1e4a', skirt: '#a8285a', skin: '#ffdcc4', hair: '#3a2010', hairStyle: 'updo', hat: 'lady', hatCol: '#f4e4ec', pearls: 1, lips: 1, shoeCol: '#2a1418' },
  lady2: { kind: 'gown', top: '#1e5a4a', skirt: '#2a7a62', skin: '#f8d4b4', hair: '#c88a3a', hairStyle: 'updo', hat: 'lady', hatCol: '#ffffff', pearls: 1, lips: 1, shoeCol: '#2a1418' },
  lady3: { kind: 'gown', top: '#3a3a8a', skirt: '#4a4ab0', skin: '#e8b890', hair: '#1a1210', hairStyle: 'updo', pearls: 1, lips: 1, shoeCol: '#2a1418' },
  poor1: { kind: 'jacket', top: '#6a4a2e', pants: '#4a4038', skin: '#ffd8b8', hair: '#8a3a1a', hat: 'flat', hatCol: '#5a5048', shirt: '#e8e0cc', shoeCol: '#2a1e16', stubble: 1 },
  poor2: { kind: 'jacket', top: '#3a4a3e', pants: '#3a3430', skin: '#d8a47e', hair: '#1a1410', hat: 'flat', hatCol: '#3a3430', shirt: '#d8d0bc', shoeCol: '#2a1e16', must: '#1a1410' },
  poorw: { kind: 'gown', top: '#7a5a8a', skirt: '#5a4a6a', skin: '#ffdcc0', hair: '#9a5a2a', hairStyle: 'bun', shawl: '#b89a6a', lips: 1, shoeCol: '#2a1e16' },
  kid1: { kind: 'jacket', top: '#3a6ab0', pants: '#2a2a34', skin: '#ffdcc0', hair: '#d8a040', hat: 'flat', hatCol: '#6a5a4a', shirt: '#ffffff', blush: 1, freckles: 1, shoeCol: '#2a1e16' },
  kid2: { kind: 'gown', top: '#e86a8a', skirt: '#f08aa4', skin: '#ffdcc0', hair: '#6a3a1a', hairStyle: 'bun', blush: 1, shoeCol: '#2a1e16' },
  sens: { kind: 'puffer', top: '#3a7ee0', pants: '#f2f2f4', skin: '#ffdcc0', hair: '#3a2416', hairStyle: 'messy', glasses: 1, scarf: '#e0302a', blush: 1, shoeCol: '#f4f4f6' },
  sensm: { kind: 'puffer', top: '#3a7ee0', pants: '#f2f2f4', skin: '#ffdcc0', hair: '#3a2416', hairStyle: 'messy', glasses: 1, scarf: '#e0302a', blush: 1, shoeCol: '#f4f4f6', mud: 1 },
  mom: { kind: 'gown', top: '#22161a', skirt: '#c42a1a', trim: '#ff6a1a', skin: '#ffd8bc', hair: '#d8481a', hairStyle: 'updo', lips: 1, shoeCol: '#1a1012', fireGown: 1 },
  dad: { kind: 'robe', top: '#f4f8fa', trim: '#1ab0c8', pants: '#1a8aa8', skin: '#f4cfb4', hair: '#1e2a40', must: '#1e2a40', shoeCol: '#f4f8fa' },
  fwom: { kind: 'gown', top: '#c8281e', skirt: '#e8501e', skin: '#f2c8a4', hair: '#1a1210', hairStyle: 'updo', lips: 1, shoeCol: '#1a1012', fireGown: 1, trim: '#ffc040' },
  wwom: { kind: 'gown', top: '#f4f8fa', skirt: '#18a8c8', skin: '#ffdcc4', hair: '#c88a3a', hairStyle: 'updo', lips: 1, pearls: 1, shoeCol: '#f2f4f6' },
  fkid: { kind: 'jacket', top: '#d8301e', pants: '#2a1a1a', skin: '#ffd8b8', hair: '#1a1210', shirt: '#ffb040', shoeCol: '#1a1012', blush: 1 },
  fkid2: { kind: 'gown', top: '#e8501e', skirt: '#c8281a', skin: '#e8b48e', hair: '#2a1410', hairStyle: 'bun', blush: 1, shoeCol: '#1a1012' },
  wkid: { kind: 'jacket', top: '#18a8c8', pants: '#f2f4f6', skin: '#ffdcc4', hair: '#c88a3a', shirt: '#ffffff', shoeCol: '#f2f4f6', freckles: 1, blush: 1 },
  wkid2: { kind: 'gown', top: '#f4f8fa', skirt: '#1ab0c8', skin: '#f8d4b4', hair: '#5a3a1e', hairStyle: 'bun', blush: 1, shoeCol: '#f2f4f6' },
  fkidm: { kind: 'jacket', top: '#d8301e', pants: '#2a1a1a', skin: '#ffd8b8', hair: '#1a1210', shirt: '#ffb040', shoeCol: '#1a1012', blush: 1, mud: 1 },
  wkidm: { kind: 'jacket', top: '#18a8c8', pants: '#f2f4f6', skin: '#ffdcc4', hair: '#c88a3a', shirt: '#ffffff', shoeCol: '#f2f4f6', freckles: 1, blush: 1, mud: 1 },
  fsol: { kind: 'armor', top: '#b8201a', trim: '#f0b030', pants: '#3a1412', skin: '#f2c8a4', hair: '#1a1210', hat: 'helm', hatCol: '#c8281e', crest: '#ffb020', shoeCol: '#1a1012', stubble: 1 },
  fsol2: { kind: 'armor', top: '#b8201a', trim: '#f0b030', pants: '#3a1412', skin: '#d8a47e', hair: '#1a1210', hat: 'helm', hatCol: '#c8281e', crest: '#ffb020', shoeCol: '#1a1012', must: '#1a1210' },
  wsol: { kind: 'armor', top: '#f2f6f8', trim: '#18a8c8', pants: '#1a6a88', skin: '#ffdcc4', hair: '#5a3a1e', hat: 'helm', hatCol: '#e8f2f6', crest: '#18b8d8', shoeCol: '#e8f2f6', stubble: 1 },
  wsol2: { kind: 'armor', top: '#f2f6f8', trim: '#18a8c8', pants: '#1a6a88', skin: '#e8b890', hair: '#2a1e14', hat: 'helm', hatCol: '#e8f2f6', crest: '#18b8d8', shoeCol: '#e8f2f6', must: '#2a1e14' },
};
const B3C = (c) => new THREE.Color(c);
const B3SMOOTH = true;
const b3mat = (col, o = {}) => B3SMOOTH ? new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.42, metalness: 0, envMapIntensity: 0.7, clearcoat: 0.35, clearcoatRoughness: 0.25, ...o }) : new THREE.MeshToonMaterial({ color: col, gradientMap: TG, ...o });
const b3tex = (w, h, fn) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); fn(g, w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const b3dk = (c, k) => { const C = B3C(c); C.multiplyScalar(k); return '#' + C.getHexString(); };
// ---------- face painter (equirect canvas 1024x512, face centred at u=0.25) ----------
const B3FACE = {};
const b3face = (O, expr, mouth, blink) => {
  const key = JSON.stringify([O.skin, O.hair, O.beard, O.must, O.freckles, O.blush, O.lips, O.stubble, O.hairStyle, expr, mouth, blink]); if (B3FACE[key]) return B3FACE[key];
  const t = b3tex(1024, 512, (g, W, H) => {
    g.fillStyle = O.skin; g.fillRect(0, 0, W, H);
    if (O.zombie) { const cx = 256, cy = 262, INKC = '#141010';
      g.fillStyle = 'rgba(40,60,30,0.35)'; for (let k = 0; k < 40; k++) { g.beginPath(); g.ellipse((k * 211) % W, (k * 137) % H, 10 + (k % 5) * 6, 6 + (k % 3) * 5, k, 0, 7); g.fill(); }
      for (const s of [-1, 1]) { const x = cx + s * 66, y = cy - 14; g.fillStyle = 'rgba(30,20,30,0.75)'; g.beginPath(); g.ellipse(x, y + 6, 46, 50, 0, 0, 7); g.fill();
        g.fillStyle = '#f4f0d8'; g.strokeStyle = INKC; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, 32 + (s > 0 ? 4 : 0), 34 - (s > 0 ? 6 : 0), 0, 0, 7); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(200,40,40,0.7)'; g.lineWidth = 2; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(x - 30 + k * 4, y + (k % 2 ? 8 : -8)); g.lineTo(x - 14 + k * 3, y + (k % 2 ? 2 : -2)); g.stroke(); }
        g.fillStyle = '#1a0c0c'; g.beginPath(); g.arc(x + s * 3, y + 2, 7, 0, 7); g.fill();
        g.strokeStyle = INKC; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - s * 36, y - 50 + s * 6); g.lineTo(x + s * 34, y - 38); g.stroke(); }
      g.fillStyle = 'rgba(30,40,24,0.6)'; g.beginPath(); g.ellipse(cx, cy + 34, 12, 8, 0, 0, 7); g.fill();
      const my = cy + 104, op = expr === 'zombieO' ? 1 : 0.55; g.fillStyle = '#2a0e10'; g.strokeStyle = INKC; g.lineWidth = 6; g.beginPath(); g.ellipse(cx, my, 74, 34 * op + 10, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = '#efe6c4'; for (const row of [-1, 1]) for (let k = 0; k < 9; k++) { const tx = cx - 64 + k * 16, ty = my + row * (34 * op + 4); g.beginPath(); g.moveTo(tx - 7, ty); g.lineTo(tx + 7, ty); g.lineTo(tx + (k % 2 ? 2 : -2), ty - row * (14 + (k * 7) % 9)); g.closePath(); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 1.5; g.stroke(); }
      g.strokeStyle = '#3a2a22'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + 110, cy - 110); g.lineTo(cx + 150, cy - 20); g.stroke(); for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(cx + 114 + k * 10, cy - 96 + k * 22); g.lineTo(cx + 136 + k * 10, cy - 104 + k * 22); g.stroke(); }
      g.fillStyle = O.hair; g.fillRect(0, 0, W, 60); g.fillRect(512 + 40, 0, 512 - 80, O.hairStyle === 'bald' ? 0 : 300); return; }
    // soft cheek shading
    const cx = 256, cy = 262, INKC = '#1c1418';
    const COR = expr === 'cor' || expr === 'corO'; const E = { cor: [1.15, 1.15, 0], corO: [1.15, 1.15, 0], smile: [1, 1, 0], joy: [1.08, 1.1, 0], laugh: [1, 0.95, 0], shock: [1.2, 1.25, 0], terror: [1.25, 1.3, 1], scream: [1.2, 1.2, 1], stern: [1, 0.85, 0], angry: [1.05, 0.9, 0], sad: [1, 1, 0], calm: [1, 0.95, 0], smug: [1, 0.75, 0], nervous: [1.1, 1.1, 1], insane: [1.35, 1.4, 1], worried: [1.1, 1.1, 0], cry: [1.05, 1.05, 0] }[expr] || [1, 1, 0];
    const ex = 64, erx = 30 * E[0], ery = 40 * E[1];
    for (const s of [-1, 1]) { const x = cx + s * ex, y = cy - 8;
      if (blink) { g.strokeStyle = INKC; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - erx, y); g.quadraticCurveTo(x, y + 14, x + erx, y); g.stroke(); continue; }
      g.fillStyle = '#ffffff'; g.strokeStyle = INKC; g.lineWidth = COR ? 9 : 6; g.beginPath(); g.ellipse(x, y, erx, ery, 0, 0, 7); g.fill(); g.stroke(); if (COR) { g.fillStyle = 'rgba(200,210,235,0.8)'; g.beginPath(); g.ellipse(x - 8, y - 12, 10, 8, 0, 0, 7); g.fill(); continue; }
      const pr = E[2] ? 10 : expr === 'insane' ? 8 : 15, py = y + (expr === 'sad' ? 8 : 4);
      g.fillStyle = '#1a1214'; g.beginPath(); g.arc(x + s * (expr === 'smug' ? 6 : 2), py, pr, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + s * 2 - 5, py - 6, pr * 0.35, 0, 7); g.fill();
      if (expr === 'smug' || expr === 'stern' || expr === 'angry') { g.fillStyle = O.skin; g.beginPath(); g.ellipse(x, y - ery * 0.95, erx * 1.15, ery * (expr === 'smug' ? 0.55 : 0.4), 0, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 6; g.beginPath(); g.moveTo(x - erx, y - ery * (expr === 'smug' ? 0.4 : 0.55)); g.lineTo(x + erx, y - ery * (expr === 'smug' ? 0.4 : 0.55)); g.stroke(); }
      // brows
      const ba = { cry: -0.45, angry: 0.45, stern: 0.3, sad: -0.4, worried: -0.35, terror: -0.3, scream: -0.2, nervous: -0.3, shock: -0.1, insane: -0.15 }[expr] ?? 0, bh = { shock: 30, terror: 26, insane: 34 }[expr] ?? 16;
      g.strokeStyle = O.brow || b3dk(O.hair === '#eeeef2' || O.hair === '#b8b8c0' ? '#c8c8cc' : O.hair, 0.8); g.lineWidth = 11; g.lineCap = 'round'; g.beginPath();
      const by = y - ery - bh; g.moveTo(x - s * 30, by + s * 0 + ba * 22); g.lineTo(x + s * 30, by - ba * 22); g.stroke(); }
    // ears hint, nose
    g.fillStyle = b3dk(O.skin, 0.86); g.beginPath(); g.ellipse(cx, cy + 34, 12, 9, 0, 0, 7); g.fill();
    if (O.blush) { g.fillStyle = 'rgba(255,120,120,0.35)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 92, cy + 46, 26, 14, 0, 0, 7); g.fill(); } }
    if (O.freckles) { g.fillStyle = 'rgba(150,80,40,0.55)'; for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(cx + s * (80 + (k % 3) * 12), cy + 34 + Math.floor(k / 3) * 12 + (k % 2) * 4, 3.4, 0, 7); g.fill(); } }
    if (O.stubble) { g.fillStyle = 'rgba(60,40,30,0.22)'; g.beginPath(); g.ellipse(cx, cy + 112, 120, 56, 0, 0, 7); g.fill(); }
    // mouth
    const my = cy + 92, m = mouth || ({ smile: 'smile', joy: 'grin', laugh: 'grin', shock: 'O', terror: 'scream', scream: 'scream', stern: 'flat', angry: 'frown', sad: 'frown', calm: 'smile', smug: 'smirk', nervous: 'wobble', insane: 'scream', worried: 'wobble', cry: 'wobble', cor: 'grin', corO: 'O' }[expr] || 'smile');
    g.strokeStyle = INKC; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';
    const open = (w, h) => { g.fillStyle = '#5a1a22'; g.beginPath(); g.ellipse(cx, my + h * 0.2, w, h, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(cx - w * 0.7, my + h * 0.2 - h + 4, w * 1.4, Math.min(16, h * 0.35)); g.fillStyle = '#e86a7a'; g.beginPath(); g.ellipse(cx, my + h * 0.2 + h * 0.55, w * 0.55, h * 0.3, 0, 0, 7); g.fill(); };
    if (m === 'smile') { g.beginPath(); g.moveTo(cx - 40, my - 6); g.quadraticCurveTo(cx, my + 26, cx + 40, my - 6); g.stroke(); }
    else if (m === 'grin') { g.fillStyle = '#5a1a22'; g.beginPath(); g.moveTo(cx - 52, my - 10); g.quadraticCurveTo(cx, my + 60, cx + 52, my - 10); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(cx - 40, my - 8, 80, 12); }
    else if (m === 'O' || m === 'O2') open(20, 26); else if (m === 'o') open(14, 14); else if (m === 'scream') open(36, 48);
    else if (m === 'flat' || m === 'dash') { g.beginPath(); g.moveTo(cx - 30, my); g.lineTo(cx + 30, my); g.stroke(); }
    else if (m === 'frown') { g.beginPath(); g.moveTo(cx - 36, my + 12); g.quadraticCurveTo(cx, my - 14, cx + 36, my + 12); g.stroke(); }
    else if (m === 'smirk') { g.beginPath(); g.moveTo(cx - 34, my + 4); g.quadraticCurveTo(cx + 10, my + 10, cx + 38, my - 10); g.stroke(); }
    else if (m === 'wobble') { g.beginPath(); g.moveTo(cx - 36, my); for (let k = 1; k <= 6; k++) g.lineTo(cx - 36 + k * 12, my + (k % 2 ? -7 : 7)); g.stroke(); }
    if (O.lips && (m === 'smile' || m === 'smirk' || m === 'flat' || m === 'dash')) { g.strokeStyle = '#c8283a'; g.lineWidth = 5; g.stroke(); }
    if (O.must) { g.fillStyle = O.must; g.strokeStyle = INKC; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 26, my - 26, 30, 12, s * 0.25, 0, 7); g.fill(); g.stroke(); } }
    if (O.beard) { g.fillStyle = O.beard; g.strokeStyle = INKC; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 118, cy + 20); g.quadraticCurveTo(cx - 110, my + 120, cx, my + 150); g.quadraticCurveTo(cx + 110, my + 120, cx + 118, cy + 20); g.quadraticCurveTo(cx + 80, my + 8, cx + 44, my - 18); g.quadraticCurveTo(cx, my - 34, cx - 44, my - 18); g.quadraticCurveTo(cx - 80, my + 8, cx - 118, cy + 20); g.fill(); g.stroke();
      if (m !== 'flat' && m !== 'dash' && m !== 'smile' && m !== 'smirk') { const h = m === 'scream' ? 34 : m === 'o' ? 12 : 22; g.fillStyle = '#5a1a22'; g.beginPath(); g.ellipse(cx, my + 6, 18 + h * 0.4, h, 0, 0, 7); g.fill(); g.stroke(); } else { g.beginPath(); g.moveTo(cx - 24, my + 4); g.quadraticCurveTo(cx, my + 16, cx + 24, my + 4); g.stroke(); } }
    if (expr === 'cry') { for (const sx of [-1, 1]) { const x = cx + sx * 62, y = cy + 4; const gr = g.createLinearGradient(0, y, 0, y + 150); gr.addColorStop(0, 'rgba(120,200,255,0.95)'); gr.addColorStop(1, 'rgba(120,200,255,0.2)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 9, y); g.quadraticCurveTo(x - 12, y + 80, x - 4 + sx * 6, y + 150); g.lineTo(x + 8 + sx * 6, y + 150); g.quadraticCurveTo(x + 12, y + 80, x + 9, y); g.fill(); g.fillStyle = 'rgba(200,235,255,0.95)'; g.beginPath(); g.ellipse(x + sx * 4, y + 118, 9, 13, 0, 0, 7); g.fill(); } }
    if (O.mud) { g.fillStyle = 'rgba(110,72,40,0.9)'; for (const [x, y, r] of [[cx - 120, cy + 60, 28], [cx + 110, cy - 60, 22], [cx + 40, cy + 150, 30], [cx - 60, cy - 120, 18], [cx + 150, cy + 90, 20]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.75, 0.5, 0, 7); g.fill(); } }
    // hairline at the top of the head (front)
    g.fillStyle = O.hair; g.fillRect(0, 0, W, 70); g.beginPath(); g.moveTo(0, 70);
    for (let x = 0; x <= W; x += 32) g.lineTo(x, (O.hairStyle === 'slick' ? 92 : 98) + ((x / 32) % 2 ? 14 : -6) * (O.hairStyle === 'slick' ? 0.3 : 1)); g.lineTo(W, 0); g.lineTo(0, 0); g.fill();
    // back of head: hair everywhere outside the face half
    g.fillRect(512 + 40, 0, 512 - 80, O.hairStyle === 'bald' ? 0 : 300);
  });
  B3FACE[key] = t; return t;
};
// ---------- clothing textures ----------
const B3TT = {};
const b3torsoTex = (O) => { const key = JSON.stringify(O); if (B3TT[key]) return B3TT[key]; const t = b3tex(512, 256, (g, W, H) => {
  const fx = 256, INKC = '#1c1418'; g.fillStyle = O.top; g.fillRect(0, 0, W, H);
  if (O.kind === 'pj') { g.fillStyle = O.stripe; for (let x = 0; x < W; x += 28) g.fillRect(x, 0, 9, H); g.fillStyle = b3dk(O.top, 0.75); g.fillRect(fx - 3, 0, 6, H); g.fillStyle = '#ffffff'; for (let y = 50; y < 230; y += 44) { g.beginPath(); g.arc(fx + 12, y, 8, 0, 7); g.fill(); g.strokeStyle = INKC; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = b3dk(O.top, 0.85); g.beginPath(); g.moveTo(fx - 70, 0); g.lineTo(fx, 46); g.lineTo(fx + 70, 0); g.fill(); g.fillStyle = O.skin; g.beginPath(); g.moveTo(fx - 34, 0); g.lineTo(fx, 38); g.lineTo(fx + 34, 0); g.fill(); }
  if (O.kind === 'coat' || O.kind === 'tails') { g.fillStyle = O.shirt; g.beginPath(); g.moveTo(fx - 46, 0); g.lineTo(fx, 120); g.lineTo(fx + 46, 0); g.fill(); g.fillStyle = O.tie; if (O.kind === 'tails') { g.beginPath(); g.moveTo(fx - 20, 14); g.lineTo(fx + 20, 30); g.lineTo(fx + 20, 14); g.lineTo(fx - 20, 30); g.fill(); } else g.fillRect(fx - 7, 8, 14, 90);
    g.strokeStyle = b3dk(O.top, 0.6); g.lineWidth = 5; g.beginPath(); g.moveTo(fx - 50, 0); g.lineTo(fx - 4, 130); g.moveTo(fx + 50, 0); g.lineTo(fx + 4, 130); g.stroke();
    if (O.kind === 'coat') { g.fillStyle = O.trim; for (const s of [-1, 1]) for (let y = 120; y < 236; y += 36) { g.beginPath(); g.arc(fx + s * 34, y, 9, 0, 7); g.fill(); g.strokeStyle = '#6a5010'; g.lineWidth = 2; g.stroke(); } g.fillRect(0, 234, W, 6); }
    else { g.fillStyle = '#ffffff'; g.fillRect(fx - 40, 100, 80, 120); g.fillStyle = '#141418'; for (let y = 130; y < 220; y += 30) { g.beginPath(); g.arc(fx, y, 5, 0, 7); g.fill(); } g.fillStyle = '#d8b040'; g.fillRect(fx - 60, 150, 50, 4); } }
  if (O.kind === 'sailor') { g.fillStyle = O.collar; g.fillRect(fx + 70, 0, 372, 70); g.beginPath(); g.moveTo(fx - 80, 0); g.lineTo(fx, 90); g.lineTo(fx + 80, 0); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(fx + 70, 58, 372, 5); g.fillStyle = '#16204a'; g.beginPath(); g.moveTo(fx - 22, 70); g.lineTo(fx + 22, 70); g.lineTo(fx + 8, 140); g.lineTo(fx - 8, 140); g.fill(); g.fillStyle = '#1e1e26'; g.fillRect(0, 238, W, 18); }
  if (O.kind === 'sweater') { g.strokeStyle = b3dk(O.top, 0.7); g.lineWidth = 3; for (let y = 10; y < H; y += 14) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.fillStyle = b3dk(O.top, 0.8); g.fillRect(0, 0, W, 26); }
  if (O.kind === 'waiter') { g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(fx - 40, 0); g.lineTo(fx, 90); g.lineTo(fx + 40, 0); g.fill(); g.fillStyle = O.tie; g.beginPath(); g.moveTo(fx - 22, 10); g.lineTo(fx + 22, 30); g.lineTo(fx + 22, 10); g.lineTo(fx - 22, 30); g.fill(); g.fillStyle = '#d8b040'; for (let y = 110; y < 230; y += 38) { g.beginPath(); g.arc(fx, y, 7, 0, 7); g.fill(); } g.strokeStyle = '#c8c8c0'; g.lineWidth = 3; g.beginPath(); g.moveTo(fx - 44, 0); g.lineTo(fx - 6, 100); g.moveTo(fx + 44, 0); g.lineTo(fx + 6, 100); g.stroke(); }
  if (O.kind === 'jacket') { g.fillStyle = O.shirt; g.beginPath(); g.moveTo(fx - 40, 0); g.lineTo(fx, 80); g.lineTo(fx + 40, 0); g.fill(); g.fillStyle = b3dk(O.top, 0.7); for (let y = 100; y < 230; y += 40) { g.beginPath(); g.arc(fx + 10, y, 6, 0, 7); g.fill(); } g.fillRect(fx + 70, 150, 50, 6); }
  if (O.kind === 'gown') { g.fillStyle = b3dk(O.top, 1.25); g.beginPath(); g.moveTo(fx - 70, 0); g.quadraticCurveTo(fx, 70, fx + 70, 0); g.fill(); g.fillStyle = O.skin; g.beginPath(); g.moveTo(fx - 54, 0); g.quadraticCurveTo(fx, 50, fx + 54, 0); g.fill();
    g.fillStyle = '#f4e8c8'; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(fx - 40 + k * 10, 40 + Math.sin(k / 8 * Math.PI) * 18, 4, 0, 7); g.fill(); } if (O.shawl) { g.fillStyle = O.shawl; g.fillRect(fx + 60, 0, 392, 120); g.beginPath(); g.moveTo(fx - 120, 0); g.lineTo(fx - 50, 130); g.lineTo(fx - 70, 0); g.fill(); g.beginPath(); g.moveTo(fx + 120, 0); g.lineTo(fx + 50, 130); g.lineTo(fx + 70, 0); g.fill(); }
    g.fillStyle = b3dk(O.top, 0.7); g.fillRect(0, 226, W, 14); }
  if (O.kind === 'puffer') { g.strokeStyle = b3dk(O.top, 0.7); g.lineWidth = 5; for (let y = 30; y < H; y += 42) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.fillStyle = 'rgba(255,255,255,0.18)'; for (let y = 6; y < H; y += 42) g.fillRect(0, y, W, 10); g.fillStyle = '#d8dce4'; g.fillRect(fx - 4, 0, 8, H); }
  if (O.kind === 'robe') { g.fillStyle = O.trim; g.beginPath(); g.moveTo(fx - 70, 0); g.lineTo(fx + 10, 200); g.lineTo(fx + 30, 200); g.lineTo(fx - 40, 0); g.fill(); g.fillRect(0, 150, W, 16); g.fillStyle = b3dk(O.trim, 0.7); for (let x = 0; x < W; x += 40) { g.beginPath(); g.arc(x, 158, 5, 0, 7); g.fill(); } g.strokeStyle = O.trim; g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(fx + 300, 70 + k * 12, 24 - k * 6, Math.PI, 0); g.stroke(); } }
  if (O.kind === 'armor') { g.fillStyle = b3dk(O.top, 0.8); g.fillRect(0, 150, W, 106); g.fillStyle = O.trim; g.fillRect(0, 146, W, 10); g.fillRect(0, 0, W, 14); for (let x = 20; x < W; x += 48) { g.beginPath(); g.arc(x, 200, 5, 0, 7); g.fill(); } g.beginPath(); g.arc(fx, 80, 34, 0, 7); g.fill(); g.fillStyle = O.top; g.beginPath(); g.arc(fx, 80, 22, 0, 7); g.fill(); }
  if (O.fireGown) { g.fillStyle = O.trim; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(fx - 120 + k * 48, H); g.quadraticCurveTo(fx - 110 + k * 48, H - 70, fx - 96 + k * 48, H - 110); g.quadraticCurveTo(fx - 90 + k * 48, H - 60, fx - 76 + k * 48, H); g.fill(); } }
  if (O.mud) { const r = (k) => (Math.sin(k * 91.3) * 43758.5) % 1; g.fillStyle = 'rgba(110,72,40,0.92)'; for (let k = 0; k < 26; k++) { const x = Math.abs(r(k)) * W, y = Math.abs(r(k + 50)) * H, rr = 10 + Math.abs(r(k + 9)) * 34; g.beginPath(); g.ellipse(x, y, rr, rr * 0.7, k, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + rr * 0.6, y + rr * 0.9, rr * 0.25, rr * 0.5, 0, 0, 7); g.fill(); } }
  if (O.hstripe) { g.fillStyle = O.hstripe; for (let y = 18; y < H; y += 44) g.fillRect(0, y, W, 20); g.fillStyle = b3dk(O.top, 0.8); g.fillRect(0, 0, W, 14); }
  if (O.plaid) { g.fillStyle = O.plaid; g.globalAlpha = 0.5; for (let x = 0; x < W; x += 40) g.fillRect(x, 0, 12, H); for (let y = 0; y < H; y += 40) g.fillRect(0, y, W, 12); g.globalAlpha = 1; }
  if (O.vest) { g.fillStyle = O.vest; g.fillRect(fx - 110, 120, 220, 18); g.fillRect(fx - 110, 170, 220, 18); g.fillStyle = '#f4f4f4'; g.fillRect(fx - 110, 140, 220, 8); }
  if (O.badge) { g.fillStyle = '#d8b040'; g.beginPath(); g.moveTo(fx - 70, 80); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, r = k % 2 ? 9 : 20; g.lineTo(fx - 70 + Math.sin(a) * r, 92 - Math.cos(a) * r); } g.fill(); }
  if (O.torn) { const r = (k) => Math.abs((Math.sin(k * 77.7) * 43758.5) % 1); for (let k = 0; k < 9; k++) { const x = r(k) * W, y = 40 + r(k + 20) * (H - 60), w = 18 + r(k + 40) * 30; g.fillStyle = b3dk(O.skin, 0.9); g.beginPath(); g.moveTo(x - w, y); for (let j = 0; j < 8; j++) g.lineTo(x - w + j * w / 3.5, y + (j % 2 ? 1 : -1) * (6 + r(k + j) * 12)); g.lineTo(x + w, y + 18); g.lineTo(x - w * 0.5, y + 22); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = 'rgba(60,50,30,0.35)'; for (let k = 0; k < 14; k++) { g.beginPath(); g.ellipse(r(k + 3) * W, r(k + 9) * H, 14 + r(k) * 20, 8 + r(k + 1) * 10, k, 0, 7); g.fill(); } g.fillStyle = b3dk(O.top, 0.6); for (let x = 0; x < W; x += 22) { g.beginPath(); g.moveTo(x, H); g.lineTo(x + 11, H - 14 - r(x) * 16); g.lineTo(x + 22, H); g.fill(); } }
  // seams / shading lines at the sides
  g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, 0, 40, H); g.fillRect(W - 40, 0, 40, H);
}); B3TT[key] = t; return t; };
const b3limbTex = (col, stripe, cuff, mud, hs, torn, skin) => { const key = col + stripe + cuff + mud + hs + torn; if (B3TT[key]) return B3TT[key]; const t = b3tex(128, 128, (g, W, H) => { g.fillStyle = col; g.fillRect(0, 0, W, H); if (stripe) { g.fillStyle = stripe; for (let x = 0; x < W; x += 16) g.fillRect(x, 0, 5, H); } if (cuff) { g.fillStyle = cuff; for (let k = 0; k < 3; k++) g.fillRect(0, 6 + k * 8, W, 4); } if (mud) { g.fillStyle = 'rgba(110,72,40,0.92)'; for (let k = 0; k < 7; k++) { g.beginPath(); g.ellipse((k * 37) % W, (k * 53) % H, 14, 10, k, 0, 7); g.fill(); } } if (hs) { g.fillStyle = hs; for (let y = 4; y < H; y += 22) g.fillRect(0, y, W, 10); } if (torn) { g.fillStyle = skin; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse((k * 47) % W, 20 + (k * 29) % 90, 16, 9, k, 0, 7); g.fill(); } g.fillStyle = 'rgba(60,50,30,0.4)'; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse((k * 61) % W, (k * 43) % H, 12, 7, k, 0, 7); g.fill(); } } }); B3TT[key] = t; return t; };
// ---------- geometry helpers ----------
const b3cap = (r, len, sx = 1, sz = 1) => { const g = new THREE.CapsuleGeometry(r, len, 6, 16); g.translate(0, -len / 2, 0); g.scale(sx, 1, sz); return g; };
const b3m = (geo, mat, parent, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
const B3HR = 0.25, B3LEG = 0.74, B3TOR = 0.54;
class Rig3 {
  constructor(who) { const O = B3OUT[who]; this.O = O; const root = this.root = new THREE.Group(); scene.add(root);
    const skirt = O.kind === 'gown', legT = skirt ? null : b3limbTex(O.pants, O.kind === 'pj' ? O.stripe : null, null, O.mud, null, O.torn, O.skin), legM = skirt ? b3mat(O.skirt) : b3mat('#ffffff', { map: legT });
    const sleeveM = b3mat('#ffffff', { map: b3limbTex(O.kind === 'gown' ? O.top : O.top, O.kind === 'pj' ? O.stripe : null, O.cuffs || O.kind === 'robe' || O.kind === 'armor' ? O.trim : null, O.mud, O.hstripe, O.torn, O.skin) }), skinM = b3mat(O.skin), skinM0 = skinM, shoeM = b3mat(O.shoeCol || '#1a1a1e', O.shoe === 'slipper' ? {} : {});
    this.hips = new THREE.Group(); this.hips.position.y = B3LEG; root.add(this.hips);
    this.legs = [-1, 1].map((s) => { const hip = new THREE.Group(); hip.position.set(s * 0.1, -0.02, 0); this.hips.add(hip); b3m(b3cap(0.085, 0.3), legM, hip); const knee = new THREE.Group(); knee.position.y = -0.36; hip.add(knee); b3m(b3cap(0.08, 0.28), legM, knee);
      const foot = new THREE.Group(); foot.position.y = -0.36; knee.add(foot); if (O.shoe === 'slipper') { const sl = b3m(new THREE.SphereGeometry(0.1, 16, 10), shoeM, foot, 0, 0.0, 0.05); sl.scale.set(1.05, 0.62, 1.55); for (let k = 0; k < 6; k++) { const f = b3m(new THREE.SphereGeometry(0.035, 6, 4), b3mat('#ffb0e6'), foot, (k % 3 - 1) * 0.06, 0.05, 0.02 + Math.floor(k / 3) * 0.08); f.userData.ndSkip = true; } }
        else { const sh = b3m(new THREE.SphereGeometry(0.09, 14, 8), shoeM, foot, 0, -0.01, 0.05); sh.scale.set(1.0, 0.6, 1.6); } return { hip, knee }; });
    if (skirt) { const pts = [[0.0, 0.06], [0.2, 0.1], [0.3, 0.45], [0.36, 0.82], [0.38, 0.88], [0.0, 0.88]].map(([r, y]) => new THREE.Vector2(r, B3LEG + 0.06 - y)); pts.reverse(); const sk = b3m(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(Math.max(0.001, p.x), p.y - B3LEG)), 28), b3mat(O.skirt), this.hips); sk.scale.z = 0.85; this.skirt = sk;
      const hem = b3m(new THREE.TorusGeometry(0.37, 0.025, 6, 28), b3mat(b3dk(O.skirt, 0.7)), this.hips, 0, -0.8, 0); hem.rotation.x = Math.PI / 2; hem.scale.y = 0.85; }
    // torso
    const prof = [[0.001, 0], [0.17, 0], [0.19, 0.05], [0.185, 0.18], [0.215, 0.36], [0.22, 0.44], [0.18, 0.52], [0.08, 0.56], [0.001, 0.57]].map(([r, y]) => new THREE.Vector2(r, y));
    this.torso = new THREE.Group(); this.hips.add(this.torso); const tg = new THREE.LatheGeometry(prof, 32, -Math.PI, Math.PI * 2); const tm = b3m(tg, b3mat('#ffffff', { map: b3torsoTex(O) }), this.torso); tm.scale.z = 0.74;
    if (O.kind === 'tails') { const tl = b3m(new THREE.BoxGeometry(0.3, 0.42, 0.04), b3mat(O.top), this.torso, 0, -0.18, -0.15); tl.rotation.x = 0.15; }
    if (O.kind === 'coat' || O.kind === 'sailor' || O.kind === 'waiter' || O.kind === 'jacket') { const belt = b3m(new THREE.TorusGeometry(0.188, 0.018, 6, 28), b3mat(b3dk(O.top, 0.6)), this.torso, 0, 0.04, 0); belt.rotation.x = Math.PI / 2; belt.scale.y = 0.74; }
    if (O.long) { const Ln = O.long, n = 48, m = 14, ps = [], ix = [], uv = []; for (let j = 0; j <= m; j++) for (let k = 0; k <= n; k++) { const v = j / m, a = 0.1 + (k / n) * (Math.PI * 2 - 0.2), rr = 0.185 + 0.13 * Math.pow(v, 0.8) * Ln / 0.6 + 0.014 * v * Math.sin(a * 9); ps.push(Math.sin(a) * rr, 0.07 - v * Ln, Math.cos(a) * rr * 0.86); uv.push(k / n, v); if (j < m && k < n) { const q = j * (n + 1) + k; ix.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(ps, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); b3m(g, b3mat(O.top, { side: THREE.DoubleSide, roughness: O.wet ? 0.18 : 0.5, clearcoat: O.wet ? 1 : 0.3 }), this.torso); const bt = b3mat(O.btn || '#c8a040', { metalness: 0.6, roughness: 0.25 }); for (let k = 0; k < 3; k++) for (const q of [-0.055, 0.055]) b3m(new THREE.SphereGeometry(0.016, 14, 10), bt, this.torso, q, 0.12 + k * 0.12, 0.147 + k * 0.006).scale.z = 0.5; if (O.collar3) { for (const q of [-1, 1]) { const c = b3m(new THREE.SphereGeometry(0.12, 24, 14), b3mat(O.top, { roughness: 0.4 }), this.torso, q * 0.09, 0.545, 0.02); c.scale.set(0.95, 0.75, 1.05); c.rotation.z = q * 0.5; } } }
    if (O.kind === 'puffer') tm.scale.set(1.08, 1, 0.84);
    if (O.kind === 'robe') { const pts = [[0.2, 0.0], [0.26, 0.3], [0.3, 0.6]].map(([r, y]) => new THREE.Vector2(r, -y)); const rb = b3m(new THREE.LatheGeometry(pts, 24, 0, Math.PI * 2), b3mat(O.top, { side: THREE.DoubleSide }), this.torso, 0, 0.02, 0); rb.scale.z = 0.8; const rh = b3m(new THREE.TorusGeometry(0.3, 0.02, 6, 24), b3mat(O.trim), this.torso, 0, -0.58, 0); rh.rotation.x = Math.PI / 2; rh.scale.y = 0.8; }
    if (O.kind === 'armor') { for (const s of [-1, 1]) { const pa = b3m(new THREE.SphereGeometry(0.12, 14, 8, 0, Math.PI * 2, 0, 1.3), b3mat(O.trim), this.torso, s * 0.24, 0.5, 0); pa.scale.set(1, 0.6, 1); } const sk = b3m(new THREE.CylinderGeometry(0.2, 0.26, 0.22, 20, 1, true), b3mat(O.top, { side: THREE.DoubleSide }), this.torso, 0, -0.05, 0); sk.scale.z = 0.8; }
    if (O.pack) { const pk = b3m(new THREE.BoxGeometry(0.34, 0.4, 0.16), b3mat(O.pack), this.torso, 0, 0.28, -0.2); const fl = b3m(new THREE.BoxGeometry(0.3, 0.14, 0.05), b3mat(b3dk(O.pack, 0.75)), this.torso, 0, 0.36, -0.3); for (const s of [-1, 1]) { const st = b3m(new THREE.BoxGeometry(0.04, 0.5, 0.04), b3mat('#1a1a1e'), this.torso, s * 0.13, 0.3, 0.12); st.rotation.x = 0.05; } }
    if (O.scarf) { const sc = b3m(new THREE.TorusGeometry(0.1, 0.05, 8, 20), b3mat(O.scarf), this.torso, 0, 0.55, 0.0); sc.rotation.x = Math.PI / 2; sc.scale.set(1.15, 1, 1); const tl = b3m(new THREE.BoxGeometry(0.09, 0.26, 0.04), b3mat(O.scarf), this.torso, 0.08, 0.42, 0.15); tl.rotation.z = 0.15; }
    if (O.pearls) { const pe = b3m(new THREE.TorusGeometry(0.1, 0.014, 6, 20, Math.PI), b3mat('#fff8ec'), this.torso, 0, 0.52, 0.09); pe.rotation.set(-1.2, 0, Math.PI); }
    // neck + head
    this.neck = new THREE.Group(); this.neck.position.y = B3TOR; this.torso.add(this.neck); b3m(new THREE.CylinderGeometry(0.06, 0.07, 0.08, 12), skinM, this.neck, 0, 0.03, 0);
    this.head = new THREE.Group(); this.head.position.y = 0.06 + B3HR * 0.98; this.neck.add(this.head); this.headSet = new Set();
    this.faceM = b3mat('#ffffff'); const hg = new THREE.SphereGeometry(B3HR, 40, 28); const hm = b3m(hg, this.faceM, this.head); hm.scale.set(1, 1.06, 0.96);
    for (const s of [-1, 1]) { const e = b3m(new THREE.SphereGeometry(0.055, 12, 8), skinM, this.head, s * B3HR * 0.98, -0.01, -0.01); e.scale.set(0.5, 1, 0.8); }
    // hair volume
    const hairM = b3mat(O.hair); if (O.hairStyle !== 'bald') { const hc = b3m(new THREE.SphereGeometry(B3HR * 1.05, 32, 16, 0, Math.PI * 2, 0, O.hat ? 1.05 : 1.28), hairM, this.head, 0, 0.005, -0.01); hc.scale.set(1, 1.08, 0.97); hc.rotation.x = -0.38;
      if (O.hairStyle === 'messy' && !(O.hat === 'brim')) for (let k = 0; k < 7; k++) { const sp = b3m(new THREE.SphereGeometry(0.075, 18, 12).scale(0.9, 1.35, 0.9), hairM, this.head, Math.sin(k * 0.9) * 0.14, 0.24 + Math.cos(k * 1.7) * 0.02, -0.04 + Math.cos(k * 0.9) * 0.12); sp.rotation.set(-0.6 + Math.cos(k) * 0.4, k, Math.sin(k * 0.9) * 0.6); }
      if (O.hairStyle === 'swoop') { const M2 = b3mat(b3dk(O.hair, 0.86)); if (!O.hat) for (let k = 0; k < 11; k++) { const a = -1.15 + k * 0.21; const sp = b3m(new THREE.SphereGeometry(0.075, 24, 14).scale(0.8, 0.62, 1.55), k % 3 === 1 ? M2 : hairM, this.head, Math.sin(a) * 0.19, 0.215 - Math.abs(a + 0.15) * 0.05, 0.03 + Math.cos(a) * 0.13); sp.rotation.set(0.25, a + 0.55, -0.35 - a * 0.25); }
        for (let k = 0; k < 9; k++) { const a = 1.7 + k * 0.36; const sp = b3m(new THREE.SphereGeometry(0.08, 20, 12).scale(1, 1.35, 0.7), k % 2 ? hairM : M2, this.head, Math.sin(a) * 0.2, 0.03 - (k % 2) * 0.04, Math.cos(a) * 0.19 - 0.02); sp.rotation.y = a; } }
      if (O.hairStyle === 'curly') { let q = 11; const rr = () => { q = (q * 9301 + 49297) % 233280; return q / 233280; }; const M2 = b3mat(b3dk(O.hair, 0.82)); for (let k = 0; k < 150; k++) { const a = rr() * Math.PI * 2, y = 0.2 - rr() * 0.62; if (Math.cos(a) > 0.05 && y > -0.5) continue; const rad = 0.23 + rr() * 0.05 + Math.max(0, -y) * 0.22; b3m(new THREE.SphereGeometry(0.05 + rr() * 0.035, 10, 8), rr() < 0.35 ? M2 : hairM, this.head, Math.sin(a) * rad, y, Math.cos(a) * rad - 0.04); } for (let k = 0; k < 24; k++) { const a = (k / 24 - 0.5) * 2.6; b3m(new THREE.SphereGeometry(0.06, 10, 8), k % 3 ? hairM : M2, this.head, Math.sin(a) * 0.2, 0.22 + Math.cos(k * 2.1) * 0.025, Math.cos(a) * 0.16); } }
      if (O.hairStyle === 'updo' || O.hairStyle === 'bun') b3m(new THREE.SphereGeometry(0.11, 16, 10), hairM, this.head, 0, 0.2, -0.14);
      if (O.hairStyle === 'long') { const lh = b3m(b3cap(0.2, 0.3, 1.25, 0.6), hairM, this.head, 0, 0.05, -0.1); lh.rotation.x = 0.08; for (const s of [-1, 1]) { const sd = b3m(b3cap(0.07, 0.26, 1, 1), hairM, this.head, s * 0.2, 0.02, 0.0); sd.rotation.z = s * 0.08; } } }
    if (O.beard) { const bd = b3m(new THREE.SphereGeometry(0.17, 18, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), b3mat(O.beard), this.head, 0, -0.06, 0.08); bd.scale.set(1.05, 1.0, 0.8); }
    if (O.glasses) { const gm = b3mat('#1a1a20'); for (const s of [-1, 1]) { const r = b3m(new THREE.TorusGeometry(0.058, 0.011, 6, 20), gm, this.head, s * 0.068, 0.02, B3HR * 0.93); r.userData.ndSkip = false; const ln = b3m(new THREE.CircleGeometry(0.056, 20), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.12 }), this.head, s * 0.068, 0.02, B3HR * 0.935); ln.userData.ndSkip = true; } b3m(new THREE.BoxGeometry(0.03, 0.012, 0.012), gm, this.head, 0, 0.03, B3HR * 0.95); for (const s of [-1, 1]) { const a = b3m(new THREE.BoxGeometry(0.012, 0.012, 0.2), gm, this.head, s * 0.125, 0.02, 0.13); a.rotation.y = s * 0.12; } }
    if (O.phones) { const pm = b3mat('#c8a050', { metalness: 0.6, roughness: 0.3 }); const band = b3m(new THREE.TorusGeometry(0.27, 0.022, 8, 28, Math.PI), pm, this.head, 0, 0.03, -0.02); for (const s of [-1, 1]) { const c = b3m(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 20), pm, this.head, s * 0.27, 0.0, -0.02); c.rotation.z = Math.PI / 2; const pd = b3m(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 20), b3mat('#2a2a2a'), this.head, s * 0.3, 0.0, -0.02); pd.rotation.z = Math.PI / 2; } }
    if (O.bib) { const bb = b3m(new THREE.BoxGeometry(0.26, 0.24, 0.05), b3mat(O.bib), this.torso, 0, 0.22, 0.135); for (const s of [-1, 1]) { const st = b3m(new THREE.BoxGeometry(0.045, 0.3, 0.03), b3mat(O.bib), this.torso, s * 0.1, 0.4, 0.13); st.rotation.x = -0.15; } const ov = b3m(new THREE.CylinderGeometry(0.2, 0.19, 0.16, 28), b3mat(O.bib), this.torso, 0, 0.06, 0); ov.scale.z = 0.78; }
    if (O.bow) { const bm = b3mat(O.bow, { roughness: 0.35 }); for (const q of [-1, 1]) { const c = b3m(new THREE.SphereGeometry(0.075, 24, 16), bm, this.head, 0.13 + q * 0.075, 0.275, 0.05); c.scale.set(1.1, 0.75, 0.5); c.rotation.z = q * 0.35 - 0.3; } b3m(new THREE.SphereGeometry(0.036, 18, 12), bm, this.head, 0.13, 0.28, 0.07); }
    // hats
    const hatM = b3mat(O.hatCol || '#222'); const H = this.head;
    if (O.hat === 'capt') { b3m(new THREE.CylinderGeometry(0.29, 0.25, 0.1, 28), hatM, H, 0, 0.24, -0.01).scale.z = 0.95; b3m(new THREE.CylinderGeometry(0.255, 0.255, 0.06, 28), b3mat('#141418'), H, 0, 0.17, 0); const v = b3m(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 20, 1, false, -Math.PI / 2, Math.PI), b3mat('#0e0e10'), H, 0, 0.15, 0.13); v.rotation.x = 0.25; b3m(new THREE.SphereGeometry(0.035, 10, 6), b3mat('#e8c050'), H, 0, 0.2, 0.25).scale.set(1.3, 1, 0.4); }
    if (O.hat === 'brim') { const bp = [[0.001, 0.0], [0.3, -0.012], [0.415, 0.014], [0.425, 0.026], [0.41, 0.03], [0.3, 0.012], [0.235, 0.012], [0.225, 0.13], [0.2, 0.2], [0.14, 0.225], [0.05, 0.195], [0.001, 0.19]].map(([a, b]) => new THREE.Vector2(a, b)); const hh = b3m(new THREE.LatheGeometry(bp, 56), b3mat(O.hatCol, { side: THREE.DoubleSide, roughness: 0.55 }), H, 0, 0.165, -0.02); hh.rotation.x = -0.05; const bd = b3m(new THREE.CylinderGeometry(0.234, 0.238, 0.05, 48, 1, true), b3mat(O.hatBand || '#7a2a22'), H, 0, 0.205, -0.02); bd.rotation.x = -0.05; }
    if (O.hat === 'dixie') { b3m(new THREE.CylinderGeometry(0.2, 0.24, 0.12, 24), hatM, H, 0, 0.25, -0.02); const br = b3m(new THREE.TorusGeometry(0.22, 0.035, 8, 24), hatM, H, 0, 0.2, -0.02); br.rotation.x = Math.PI / 2; }
    if (O.hat === 'beanie') { b3m(new THREE.SphereGeometry(B3HR * 1.07, 28, 12, 0, Math.PI * 2, 0, 1.2), hatM, H, 0, 0.01, -0.01).rotation.x = -0.3; const rb = b3m(new THREE.TorusGeometry(0.235, 0.035, 8, 28), b3mat(b3dk(O.hatCol, 0.8)), H, 0, 0.09, -0.05); rb.rotation.x = Math.PI / 2 - 0.3; }
    if (O.hat === 'top') { b3m(new THREE.CylinderGeometry(0.17, 0.17, 0.32, 24), hatM, H, 0, 0.36, -0.02); b3m(new THREE.CylinderGeometry(0.29, 0.29, 0.02, 24), hatM, H, 0, 0.2, -0.02); b3m(new THREE.CylinderGeometry(0.172, 0.172, 0.05, 24), b3mat('#4a1a22'), H, 0, 0.24, -0.02); }
    if (O.hat === 'flat') { const c = b3m(new THREE.SphereGeometry(0.27, 24, 10, 0, Math.PI * 2, 0, 1.1), hatM, H, 0, 0.04, -0.02); c.scale.set(1.05, 0.75, 1.05); c.rotation.x = -0.2; const v = b3m(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 16, 1, false, -Math.PI / 2, Math.PI), hatM, H, 0, 0.17, 0.14); v.rotation.x = 0.3; }
    if (O.hat === 'helm') { const hm2 = b3m(new THREE.SphereGeometry(B3HR * 1.1, 28, 14, 0, Math.PI * 2, 0, 1.45), hatM, H, 0, 0.0, -0.01); hm2.scale.set(1, 1.05, 1); const rim = b3m(new THREE.TorusGeometry(B3HR * 1.08, 0.02, 6, 28), b3mat(O.crest), H, 0, 0.03, -0.01); rim.rotation.x = Math.PI / 2; const cr = b3m(new THREE.BoxGeometry(0.04, 0.12, 0.42), b3mat(O.crest), H, 0, 0.3, -0.04); cr.rotation.x = 0.1; for (const s of [-1, 1]) b3m(new THREE.BoxGeometry(0.03, 0.16, 0.1), hatM, H, s * B3HR * 1.06, -0.06, 0.03); }
    if (O.hat === 'lady') { const br = b3m(new THREE.CylinderGeometry(0.42, 0.42, 0.02, 32), hatM, H, 0, 0.21, -0.03); br.rotation.x = -0.15; b3m(new THREE.CylinderGeometry(0.2, 0.22, 0.12, 24), hatM, H, 0, 0.28, -0.04); for (let k = 0; k < 3; k++) b3m(new THREE.SphereGeometry(0.06, 10, 6), b3mat(['#e8486a', '#f4c040', '#a86ad8'][k]), H, -0.12 + k * 0.1, 0.28, 0.12); const fe = b3m(new THREE.ConeGeometry(0.04, 0.32, 6), b3mat('#ffffff'), H, 0.14, 0.4, -0.1); fe.rotation.z = -0.6; }
    this.head.traverse((m) => { if (m.isMesh) this.headSet.add(m); });
    // arms
    this.arms = [-1, 1].map((s) => { const sh = new THREE.Group(); sh.position.set(s * 0.245, 0.47, 0); this.torso.add(sh); b3m(new THREE.SphereGeometry(0.075, 24, 16), sleeveM, sh); b3m(b3cap(0.068, 0.22), sleeveM, sh); const el = new THREE.Group(); el.position.y = -0.27; sh.add(el); b3m(b3cap(0.062, 0.2), sleeveM, el);
      const hand = new THREE.Group(); hand.position.y = -0.27; el.add(hand); const GV = O.glove && O.glove[s < 0 ? 0 : 1], skinM = GV ? b3mat(GV, { roughness: 0.7 }) : skinM0; if (GV) { const cu = b3m(new THREE.CylinderGeometry(0.072, 0.066, 0.075, 24), skinM, hand, 0, 0.07, 0); for (const q of [0.05, 0.09]) { const tr = b3m(new THREE.TorusGeometry(0.071, 0.012, 10, 28), skinM, hand, 0, q, 0); tr.rotation.x = Math.PI / 2; } } b3m(new THREE.SphereGeometry(0.062, 24, 16), skinM, hand).scale.set(0.8, 1.05, 1); const th = b3m(new THREE.SphereGeometry(0.028, 14, 10), skinM, hand, -s * 0.05, 0.02, 0.04); th.scale.set(1, 1.6, 1); for (let q = 0; q < 4; q++) { const fg = b3m(b3cap(0.0185, 0.045), skinM, hand, 0, -0.038 + Math.abs(q - 1.5) * 0.004, 0.036 - q * 0.024); fg.rotation.set(0, 0, s * 0.12); } return { sh, el, hand, s }; });
    this.props = {};
    // black goo shell (clipped by a world-height plane) + lumps + puddle
    this.clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), -999); this.gooM = bkGooMat(this.clip); this.goo = [];
    const body = []; this.hips.traverse((m) => { if (m.isMesh && !this.headSet.has(m)) body.push(m); });
    for (const m of body) { const g = new THREE.Mesh(m.geometry, this.gooM); g.scale.setScalar(1.09); g.castShadow = true; m.add(g); g.visible = false; this.goo.push(g); }
    const LP = [[this.torso, -0.14, 0.12, 0.12, 0.11], [this.torso, 0.15, 0.3, 0.1, 0.1], [this.torso, 0.02, 0.44, 0.11, 0.09], [this.torso, -0.08, 0.36, -0.12, 0.1], [this.torso, 0.16, 0.05, -0.08, 0.1], [this.torso, 0, 0.55, 0.02, 0.11], [this.legs[0].hip, 0, -0.18, 0.06, 0.1], [this.legs[1].hip, 0, -0.25, 0.05, 0.09], [this.legs[0].knee, 0, -0.2, 0.05, 0.09], [this.legs[1].knee, 0.02, -0.12, -0.04, 0.09], [this.arms[0].sh, 0, -0.15, 0.04, 0.08], [this.arms[1].el, 0, -0.1, 0.03, 0.08]];
    for (const [par, x, y, z, r] of LP) { const m = new THREE.Mesh(new THREE.SphereGeometry(r * 0.95, 18, 12), this.gooM); m.position.set(x, y, z); m.scale.set(1.3, 0.9, 0.85); m.castShadow = true; par.add(m); m.visible = false; this.goo.push(m); }
    this.puddle = new THREE.Mesh(new THREE.CircleGeometry(0.5, 40), bkGooMat(null)); this.puddle.rotation.x = -Math.PI / 2; this.puddle.receiveShadow = true; scene.add(this.puddle); this.puddle.visible = false;
    { const p = this.puddle.geometry.attributes.position; for (let i = 1; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)); const k = 1 + 0.25 * Math.sin(a * 5) + 0.15 * Math.sin(a * 9 + 1); p.setXY(i, p.getX(i) * k, p.getY(i) * k); } } }
  prop(key, on, hand = 1) { const name = key.replace(/2$/, ''); if (!this.props[key]) { const g = new THREE.Group(); const h = this.arms[hand === 1 ? 0 : 1].hand; h.add(g); if (['stick', 'broom', 'sandwich', 'mic', 'oar', 'suitcase', 'phone', 'ball'].includes(name)) { const gg = new THREE.Group(); gg.scale.setScalar(0.85); g.add(gg); bkProp(name, gg); }
      if (name === 'ticket') { const tt = b3tex(256, 128, (c, W, H) => { c.fillStyle = '#f4ead0'; c.fillRect(0, 0, W, H); c.strokeStyle = '#8a6a3a'; c.lineWidth = 6; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = '#2a1a10'; c.font = '900 30px Georgia'; c.textAlign = 'center'; c.fillText('R.M.S. TITANIC', 128, 48); c.font = '700 22px Georgia'; c.fillText('APRIL 14, 1912', 128, 80); c.fillStyle = '#a8201a'; c.font = '900 20px Georgia'; c.fillText('FIRST CLASS', 128, 108); });
        const m = b3m(new THREE.PlaneGeometry(0.26, 0.13), new THREE.MeshBasicMaterial({ map: tt, side: THREE.DoubleSide }), g, 0, 0.05, 0.09); m.userData.ndSkip = false; }
      if (name === 'tray') { b3m(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 24), b3mat('#d8dce4'), g, 0.0, 0.06, 0.1); for (let k = 0; k < 3; k++) b3m(new THREE.CylinderGeometry(0.035, 0.025, 0.14, 10), b3mat(['#f4f8ff','#e8c060','#c82a3a'][k]), g, -0.1 + k * 0.1, 0.14, 0.1 + (k % 2) * 0.05); }
      if (name === 'flame' || name === 'orb' || name === 'mud') { const col = name === 'flame' ? '255,150,40' : name === 'orb' ? '80,200,255' : '0,0,0';
        if (name === 'mud') { const mb = b3m(new THREE.SphereGeometry(0.09, 12, 8), b3mat('#6e4828'), g, 0, 0.02, 0.1); mb.scale.set(1.3, 0.7, 1.1); }
        else { const c = b3m(name === 'flame' ? new THREE.ConeGeometry(0.07, 0.24, 12) : new THREE.SphereGeometry(0.09, 16, 10), new THREE.MeshBasicMaterial({ color: name === 'flame' ? new THREE.Color(3, 1.4, 0.3) : new THREE.Color(0.5, 1.6, 2.4), transparent: true, opacity: 0.95 }), g, 0, -0.02, 0.12); c.rotation.x = Math.PI; c.castShadow = false; c.userData.ndSkip = true;
          const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: glowTex(col), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); gl.position.set(0, -0.04, 0.14); gl.userData.ndSkip = true; gl.userData.bb = 1; g.add(gl); } }
      if (name === 'bat') { const bt = b3m(new THREE.CylinderGeometry(0.045, 0.018, 0.82, 14), new THREE.MeshStandardMaterial({ color: '#b8763a', roughness: 0.45 }), g, 0, -0.02, 0.06); bt.rotation.x = Math.PI / 2; bt.position.z = 0.42; b3m(new THREE.CylinderGeometry(0.026, 0.026, 0.12, 10), b3mat('#1a1a1e'), g, 0, -0.02, 0.06).rotation.x = Math.PI / 2; }
      if (name === 'can') { const cn = b3m(new THREE.CylinderGeometry(0.055, 0.055, 0.13, 20), new THREE.MeshStandardMaterial({ map: ZBCANT, roughness: 0.35, metalness: 0.3 }), g, 0, -0.03, 0.08); }
      if (name === 'photo') { const ph = b3m(new THREE.PlaneGeometry(0.2, 0.25), new THREE.MeshBasicMaterial({ map: ZBPHOTO, side: THREE.DoubleSide }), g, 0, 0.06, 0.1); ph.userData.ndSkip = false; }
      if (name === 'binoc') { for (const s of [-1, 1]) b3m(new THREE.CylinderGeometry(0.035, 0.04, 0.14, 12), b3mat('#141418'), g, s * 0.05, 0.02, 0.06).rotation.x = Math.PI / 2; }
      this.props[key] = g; } this.props[key].visible = on; }
  pose(o, t) { const O = this.O, R = this.root; const sp = o.speed || 0, ph = o.step ?? t * (sp > 4 ? 2.6 : 1.8);
    const run = sp > 0, sw = Math.sin(ph * Math.PI * 2), sw2 = Math.sin(ph * Math.PI * 4), A = Math.min(1, sp / 6);
    this.hips.position.y = B3LEG + (run ? Math.abs(Math.cos(ph * Math.PI * 2)) * 0.06 * A - 0.03 * A : 0) + (o.bob ?? Math.sin(t * 2.2) * 0.006);
    this.torso.rotation.set((o.lean || 0) + (run ? 0.25 * A : 0), (run ? sw * 0.18 * A : 0) + (o.twist || 0), o.tilt || 0);
    this.head.rotation.set(o.nod || (run ? -0.15 * A : 0), o.headTurn || 0, (o.headTilt || 0) * Math.PI / 180);
    // legs
    this.legs.forEach(({ hip, knee }, i) => { const s = i ? 1 : -1, ws = run ? Math.sin(ph * Math.PI * 2 + (i ? Math.PI : 0)) : 0;
      let hx = -ws * (0.5 + 0.5 * A), kx = run ? Math.max(0, Math.sin(ph * Math.PI * 2 + (i ? Math.PI : 0) + 1.3)) * (0.6 + 1.1 * A) : 0;
      if (o.legs === 'sit') { hx = -1.45; kx = 1.45; } if (o.legs === 'long') { hx = -1.5 + i * 0.05; kx = 0.06; } if (o.legs === 'tuck') { hx = -1.0; kx = 1.8; } if (o.legs === 'kneel') { hx = i ? -1.5 : 0.1; kx = i ? 1.5 : 1.55; }
      if (o.legs === 'wide') { hip.rotation.z = s * 0.18; } else hip.rotation.z = s * 0.03;
      hip.rotation.x = hx; knee.rotation.x = kx; });
    if (this.skirt) this.skirt.visible = true;
    // arms
    const P = { down: [0.05, 0.1, -0.15], up: [0, 2.75, -0.25], point: [-1.5, 0.12, 0], wave: [0, 2.4, -0.9 + Math.sin(t * 9) * 0.5], fist: [-2.2, 0.35, -1.3], reach: [-1.25, 0.2, -0.2], wheel: [-1.05, 0.28, -0.9], hip: [0.15, 0.55, -1.9], belly: [-0.4, 0.25, -1.7], head: [-2.55, 0.7, -1.95], cheek: [-1.2, 0.4, -2.4], shrug: [0, 0.6, -1.5], tray: [-0.3, 0.3, -1.6], binoc: [-1.2, 0.45, -2.2], out: [0, 1.25, -0.1], ticket: [-1.1, -0.3, -1.1], grab: [-1.6, 0.0, -0.3], bed: [0, 0.2, 0], flail: [-1.2 + Math.sin(t * 11) * 0.7, 2.0 + Math.sin(t * 7) * 0.5, -0.6] };
    this.arms.forEach((a, i) => { let p = o[i ? 'L' : 'R'] || 'down'; let v;
      if (run && (p === 'down' || p === 'run')) { const k = Math.sin(ph * Math.PI * 2 + (i ? 0 : Math.PI)); v = [k * (0.55 + 0.3 * A), 0.12, -1.25]; }
      else if (o.talk && p === 'down' && i === 0) v = [-0.6 + Math.sin(t * 6) * 0.25, 0.25, -1.2 + Math.sin(t * 5) * 0.3];
      else v = Array.isArray(p) ? p : (P[p] || P.down);
      a.sh.rotation.set(v[0], 0, a.s * v[1]); a.el.rotation.set(v[2], 0, 0); });
    for (const k in this.props) this.props[k].visible = false; (o.props || []).forEach((n) => this.prop(n, true, n === 'tray' || n.endsWith('2') ? -1 : 1));
    const al = (o.props || []).filter((n) => n === 'tray' || n === 'ticket'); if (al.length) { this.root.updateMatrixWorld(true); const rq = this.root.getWorldQuaternion(new THREE.Quaternion());
      for (const n of al) { const g = this.props[n]; const hq = g.parent.getWorldQuaternion(new THREE.Quaternion()); g.quaternion.copy(hq.invert().multiply(rq)); if (n === 'ticket') g.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(o.tkPitch ?? -0.3, 0, 0))); g.scale.setScalar(n === 'ticket' ? (o.tkS || 1.6) : 1); } }
  }
}
const RIGS = {}; let RIGU = {};
const rigFor = (who) => { RIGU[who] = (RIGU[who] || 0) + 1; const L = RIGS[who] || (RIGS[who] = []); while (L.length < RIGU[who]) L.push(new Rig3(who)); return L[RIGU[who] - 1]; };
const rigsBegin = () => { RIGU = {}; for (const k in RIGS) RIGS[k].forEach((r) => { r.root.visible = false; r.puddle.visible = false; }); };
const B3BOX = new THREE.Box3();
const rigPlace = (a) => { const b = a.b3, r = rigFor(b.who), o = b.o || {}; r.root.visible = true; const s = a.s || 1; r.root.scale.setScalar(s);
  r.root.position.set(a.x, a.y, a.z); const yaw = a.yaw ?? (Math.atan2(camera.position.x - a.x, camera.position.z - a.z) + (o.turn || 0) * Math.PI / 180); r.root.rotation.set(o.lie ? -Math.PI / 2 : (o.pitch || 0), yaw, o.roll || 0, 'YXZ');
  if (o.lie) r.root.position.y += 0.18 * s; if (o.legs === 'sit' || o.legs === 'long') r.root.position.y -= (B3LEG - 0.09) * s;
  const expr = o.expr || 'smile'; r.faceM.map = b3face(r.O, expr, o.mouth, (expr === 'cor' || expr === 'corO') ? 0 : o.blink); r.faceM.needsUpdate = true; r.pose(o, b.t || 0);
  const gl = o.goo || 0; r.goo.forEach((m) => (m.visible = gl > 0)); r.clip.constant = gl <= 0 ? -999 : gl >= 1 ? (a.y || 0) + 1.6 * s : (o.gooBase ?? a.y ?? 0) + gl * 1.45 * s;
  if (o.lie || o.pitch || o.roll || o.snap) { r.root.updateMatrixWorld(true); B3BOX.makeEmpty(); r.root.traverse((m) => { if (m.isMesh && m.visible && m.material !== r.gooM) B3BOX.expandByObject(m); }); r.root.position.y += (o.ground ?? (a.y || 0)) - B3BOX.min.y + 0.004; }
  if (o.collar && !r.collar) { r.collar = nkCollar(0.105); r.neck.add(r.collar); r.collar.position.y = 0.035; } if (r.collar) r.collar.visible = !!o.collar;
  if (o.chest && !r.chest) { r.chest = nkChest(0.62); r.torso.add(r.chest); r.chest.position.set(0, 0.12, 0.27); } if (r.chest) { r.chest.visible = !!o.chest; r.chest.userData.lid.rotation.x = o.chest === 2 ? -1.9 : 0; }
  r.puddle.visible = gl > 0 && !o.noPuddle; if (r.puddle.visible) { r.puddle.position.set(a.x, (o.ground ?? (a.y || 0)) + 0.012, a.z); r.puddle.scale.setScalar(Math.min(1, gl * 3) * (o.puddle || 1) * s); }
  wmRig(r, o, a, s, b.t || 0);
  for (const k in r.props) if (r.props[k].visible) r.props[k].children.forEach((c) => { if (c.userData.bb) { c.parent.updateMatrixWorld(true); const pq = c.parent.getWorldQuaternion(new THREE.Quaternion()); c.quaternion.copy(pq.invert().multiply(camera.quaternion)); c.scale.setScalar(1 + 0.15 * Math.sin((b.t || 0) * 23 + k.length)); } }); };
