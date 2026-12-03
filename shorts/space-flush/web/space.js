
// ======================================================================================
// SPACE WORLD (Space Flush short): star dome, Earth, sun, luxury ship VALIANT (exterior SPE),
// bathroom (SPB), mission control (SPM), crew quarters/lounge (SPQ), cockpit (SPC), glitter crystals
// ======================================================================================
const SPB = 16000, SPM = 17000, SPQ = 18000, SPC = 19000, SPE = 20000; ZONE = 'space';
const SPCHR = new THREE.MeshStandardMaterial({ color: '#e4e8f0', metalness: 1, roughness: 0.12, envMapIntensity: 1.5 });
const SPGOLD = new THREE.MeshStandardMaterial({ color: '#f0c050', metalness: 1, roughness: 0.2, envMapIntensity: 1.5 });
const SPDARK = new THREE.MeshStandardMaterial({ color: '#1a1e2a', metalness: 0.5, roughness: 0.35, envMapIntensity: 0.9 });
const SPEM = (c, k = 2.2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
const SPENV = skyEnv('#0a1030', '#4a5a9a', '#0a0c16'), SPENVI = skyEnv('#2a3a6a', '#c8d8ff', '#3a3a4a');
// ---------- star dome (milky way + thousands of stars) ----------
const SPDOME = new THREE.Mesh(new THREE.SphereGeometry(1200, 48, 24), new THREE.MeshBasicMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, map: (() => {
  const Wd = 4096, Hd = 2048, [c, g] = cv(Wd, Hd), r = R(404); g.fillStyle = '#04050c'; g.fillRect(0, 0, Wd, Hd);
  const band = (x) => Hd * 0.5 + Math.sin(x / Wd * Math.PI * 2) * Hd * 0.18;
  for (let i = 0; i < 260; i++) { const x = r() * Wd, y = band(x) + (r() - 0.5) * 380, rr = 60 + r() * 220, gr = g.createRadialGradient(x, y, 0, x, y, rr); const col = ['70,60,140', '40,70,150', '120,70,150', '160,120,170'][i % 4]; gr.addColorStop(0, `rgba(${col},${0.06 + r() * 0.08})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  for (let i = 0; i < 26000; i++) { const x = r() * Wd, inb = r() < 0.55, y = inb ? band(x) + (r() + r() + r() - 1.5) * 260 : r() * Hd; g.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.45})`; g.fillRect(x, y, 1.2, 1.2); }
  for (let i = 0; i < 1800; i++) { const x = r() * Wd, y = r() * Hd, s = 1.5 + r() * 2.2, col = ['255,255,255', '200,220,255', '255,236,200', '220,200,255'][i % 4]; g.fillStyle = `rgba(${col},${0.6 + r() * 0.4})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  for (let i = 0; i < 160; i++) { const x = r() * Wd, y = r() * Hd, rr = 10 + r() * 14, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(220,230,255,.6)'); gr.addColorStop(1, 'rgba(120,140,255,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x - rr * 1.6, y - 0.8, rr * 3.2, 1.6); g.fillRect(x - 0.8, y - rr * 1.6, 1.6, rr * 3.2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })() }));
SPDOME.userData.ndSkip = true; SPDOME.renderOrder = -3; SPDOME.visible = false; scene.add(SPDOME);
// ---------- Earth (painted continents, cloud shell, atmosphere rim) ----------
const SPNOISE = (() => { const r = R(77), N = 256, v = Array.from({ length: N * N }, () => r()); const s = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, a = (i, j) => v[((j & 255) * N + (i & 255))], u = fx * fx * (3 - 2 * fx), w = fy * fy * (3 - 2 * fy); return a(xi, yi) * (1 - u) * (1 - w) + a(xi + 1, yi) * u * (1 - w) + a(xi, yi + 1) * (1 - u) * w + a(xi + 1, yi + 1) * u * w; };
  return (x, y, o = 5) => { let t = 0, a = 0.5, f = 1; for (let k = 0; k < o; k++) { t += s(x * f, y * f) * a; a *= 0.5; f *= 2.03; } return t; }; })();
const SPEARTHT = (() => { const Wd = 1024, Hd = 512, [c, g] = cv(Wd, Hd), img = g.createImageData(Wd, Hd), d = img.data;
  for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) { const lat = Math.abs(y / Hd - 0.5) * 2; const n = SPNOISE(x / 90, y / 90, 6) + SPNOISE(x / 30 + 9, y / 30, 3) * 0.25; const land = n > 0.6; let R0, G0, B0;
    if (lat > 0.86) { R0 = 240; G0 = 246; B0 = 252; } else if (land) { const k = (n - 0.56) * 5, dry = SPNOISE(x / 60 + 40, y / 60, 3); R0 = 40 + dry * 90 + k * 20; G0 = 100 + dry * 20 - k * 10; B0 = 40 + dry * 20; } else { const dp = Math.min(1, (0.6 - n) * 4); R0 = 20 - dp * 12; G0 = 90 - dp * 50; B0 = 190 - dp * 50; }
    const i = (y * Wd + x) * 4; d[i] = R0; d[i + 1] = G0; d[i + 2] = B0; d[i + 3] = 255; }
  g.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
const SPCLOUDT = (() => { const Wd = 1024, Hd = 512, [c, g] = cv(Wd, Hd), img = g.createImageData(Wd, Hd), d = img.data;
  for (let y = 0; y < Hd; y++) for (let x = 0; x < Wd; x++) { const n = SPNOISE(x / 50 + 100, y / 35 + 50, 6); const a = Math.max(0, Math.min(1, (n - 0.5) * 3.2)); const i = (y * Wd + x) * 4; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = a * 235; }
  g.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const SPEARTH = new THREE.Group(); scene.add(SPEARTH);
{ const e = add(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshStandardMaterial({ map: SPEARTHT, roughness: 0.55, metalness: 0, envMapIntensity: 0.3 }), 0, 0, 0, SPEARTH, false); e.receiveShadow = false; e.userData.ndSkip = true;
  const cl = add(new THREE.SphereGeometry(1.012, 96, 64), new THREE.MeshStandardMaterial({ map: SPCLOUDT, transparent: true, depthWrite: false, roughness: 0.9 }), 0, 0, 0, SPEARTH, false); cl.userData.ndSkip = true; cl.receiveShadow = false;
  const at = new THREE.Mesh(new THREE.SphereGeometry(1.06, 64, 48), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide,
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1. - abs(dot(vN, vV)), 2.); gl_FragColor = vec4(vec3(.35,.6,1.)*f*1.6, f); }` })); at.userData.ndSkip = true; SPEARTH.add(at); SPEARTH.userData.cl = cl; }
SPEARTH.visible = false;
const SPSUN = glow(0, -999, 0, 60, '255,250,235', 1); SPSUN.userData.zone = 'fx'; const SPSUN2 = glow(0, -999, 0, 200, '200,220,255', 0.35); SPSUN2.userData.zone = 'fx';
// ---------- billboard sparkle system (crystals / fake stars) ----------
const SPGLITM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; vec4 mv = modelViewMatrix * instanceMatrix * vec4(0.,0.,0.,1.); float s = length(instanceMatrix[0].xyz); mv.xy += position.xy * s; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `uniform float k; varying vec2 vUv; void main(){ vec2 p = vUv*2.-1.; float r = length(p); float core = exp(-r*r*14.); float halo = exp(-r*r*4.)*.45; float sp = (exp(-abs(p.y)*60.) + exp(-abs(p.x)*60.)) * max(0., 1.-r) * .8; float a = (core + halo + sp) * k; gl_FragColor = vec4(vec3(.85,.93,1.)*a*1.8, a); }` });
const SPGLIT = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), SPGLITM, 4000); SPGLIT.userData.ndSkip = true; SPGLIT.frustumCulled = false; SPGLIT.renderOrder = 6; SPGLIT.count = 0; scene.add(SPGLIT);
const SPH = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
// ---------- luxury ship VALIANT (along x, nose at +x) ----------
const SPHULLT = canvasTex(2048, 512, (g) => { const r = R(31); g.fillStyle = '#2a3040'; g.fillRect(0, 0, 2048, 512); for (let y = 0; y < 512; y += 64) for (let x = (y / 64 % 2) * 64; x < 2048; x += 128) { const l = 18 + r() * 6; g.fillStyle = `hsl(224,16%,${l}%)`; g.fillRect(x + 2, y + 2, 124, 60); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x + 2, y + 2, 124, 6); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 2, y + 56, 124, 6); for (const [dx, dy] of [[8, 8], [118, 8], [8, 54], [118, 54]]) { g.fillStyle = '#5a6278'; g.beginPath(); g.arc(x + dx, y + dy, 2.2, 0, 7); g.fill(); } } }, 4, 1);
const SPHULL = new THREE.MeshPhysicalMaterial({ map: SPHULLT, roughness: 0.32, metalness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.15, envMapIntensity: 1.0 });
const SPORANGE = new THREE.MeshPhysicalMaterial({ color: '#ff7a14', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.5 });
const SPFOIL = new THREE.MeshStandardMaterial({ color: '#f2b83a', metalness: 1, roughness: 0.32, envMapIntensity: 1.6, map: canvasTex(512, 512, (g) => { const r = R(8); g.fillStyle = '#c8902a'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,240,180' : '120,70,10'},${0.2 + r() * 0.3})`; g.beginPath(); const x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 4; k++) g.lineTo(x + (r() - 0.5) * 80, y + (r() - 0.5) * 80); g.fill(); } }, 2, 2) });
const SPWINM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.25, 0.7) });
const SPHAZ = canvasTex(256, 256, (g) => { g.fillStyle = '#f2c21a'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#16161c'; for (let k = -8; k < 8; k++) { g.beginPath(); g.moveTo(k * 40, 0); g.lineTo(k * 40 + 20, 0); g.lineTo(k * 40 + 276, 256); g.lineTo(k * 40 + 256, 256); g.fill(); } });
const SHIP = new THREE.Group(); scene.add(SHIP); const SHL = 46, SHR = 3.0; const SPWIN = [];
const SPVENT = new THREE.Vector3(-6.0, 0.4, SHR + 0.25); // vent nozzle exit (ship local)
{ const P = (geo, mat, x, y, z, cast = true) => add(geo, mat, x, y, z, SHIP, cast);
  const hull = P(new THREE.CylinderGeometry(SHR, SHR, SHL, 48, 1, true), SPHULL, 0, 0, 0); hull.rotation.z = Math.PI / 2;
  for (const x of [-SHL / 2 + 2, -10, 2, 14, SHL / 2 - 1]) { const ring = P(new THREE.TorusGeometry(SHR + 0.06, 0.12, 10, 64), SPCHR, x, 0, 0); ring.rotation.y = Math.PI / 2; }
  // orange speed stripe + gold pinstripes along both sides
  for (const s of [-1, 1]) { const st = P(new THREE.CylinderGeometry(SHR + 0.02, SHR + 0.02, SHL - 2, 48, 1, true, s > 0 ? Math.PI * 0.42 : Math.PI * 1.42, 0.16), SPORANGE, 0, 0, 0, false); st.rotation.z = Math.PI / 2;
    for (const o of [-0.035, 0.17]) { const gs = P(new THREE.CylinderGeometry(SHR + 0.03, SHR + 0.03, SHL - 2, 48, 1, true, (s > 0 ? Math.PI * 0.42 : Math.PI * 1.42) + o, 0.02), SPGOLD, 0, 0, 0, false); gs.rotation.z = Math.PI / 2; } }
  // name VALIANT on +z side
  const nm = canvasTex(1024, 160, (g) => { g.clearRect(0, 0, 1024, 160); g.font = 'italic 900 120px Arial Black'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillText('VALIANT', 518, 86); g.fillStyle = '#f4f6fa'; g.fillText('VALIANT', 512, 80); });
  const nmesh = P(new THREE.PlaneGeometry(12, 1.9), new THREE.MeshStandardMaterial({ map: nm, transparent: true, roughness: 0.3, metalness: 0.2 }), 4, 1.85, SHR * 0.83, false); nmesh.rotation.x = -0.6;
  // windows row (+z side) with chrome frames, warm light
  for (let i = 0; i < 14; i++) { const x = -15 + i * 2.2, a = 0.12; const y = Math.sin(a) * SHR, z = Math.cos(a) * SHR; const fr = P(rbox(1.1, 1.5, 0.25, 0.3), SPCHR, x, y, z + 0.02); fr.rotation.x = -a; const gl = P(rbox(0.85, 1.22, 0.1, 0.25), SPWINM, x, y, z + 0.12, false); gl.rotation.x = -a; gl.userData.ndSkip = false; SPWIN.push([x, y, z]); }
  // nose: cockpit canopy (faceted glass) + chrome tip
  const nose = P(new THREE.CylinderGeometry(1.4, SHR, 6, 48, 1, true), SPHULL, SHL / 2 + 3, 0, 0); nose.rotation.z = -Math.PI / 2;
  const can = P(new THREE.CylinderGeometry(1.3, 2.5, 4.2, 8, 1, true), new THREE.MeshPhysicalMaterial({ color: '#9ad8ff', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.35, envMapIntensity: 2, side: THREE.DoubleSide, depthWrite: false }), SHL / 2 + 3.3, 1.4, 0, false); can.rotation.z = -Math.PI / 2 - 0.25; can.scale.set(1, 1, 0.75);
  const tip = P(new THREE.SphereGeometry(1.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), SPCHR, SHL / 2 + 6, 0, 0); tip.rotation.z = -Math.PI / 2;
  // gold foil module + truss + round blue solar wings
  const fm = P(new THREE.CylinderGeometry(SHR * 0.92, SHR * 0.92, 7, 32), SPFOIL, -SHL / 2 - 3.2, 0, 0); fm.rotation.z = Math.PI / 2;
  const solT = canvasTex(512, 512, (g) => { g.fillStyle = '#0a1a5a'; g.beginPath(); g.arc(256, 256, 252, 0, 7); g.fill(); g.strokeStyle = '#c8d0e0'; g.lineWidth = 6; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; g.beginPath(); g.moveTo(256, 256); g.lineTo(256 + Math.cos(a) * 252, 256 + Math.sin(a) * 252); g.stroke(); } for (const rr of [80, 150, 220]) { g.beginPath(); g.arc(256, 256, rr, 0, 7); g.stroke(); } g.lineWidth = 2; g.strokeStyle = '#2a4ab8'; for (let x = 0; x < 512; x += 18) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke(); } g.lineWidth = 10; g.strokeStyle = '#e8ecf4'; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.stroke(); });
  for (const s of [-1, 1]) { const arm = P(box(0.3, 0.3, 9), SPCHR, -SHL / 2 - 3, 0, s * (SHR + 4.5)); for (let k = 0; k < 6; k++) P(box(0.06, 0.5, 0.06), SPGOLD, -SHL / 2 - 3, 0, s * (SHR + 1 + k * 1.4));
    const disc = P(new THREE.CircleGeometry(4.2, 48), new THREE.MeshPhysicalMaterial({ map: solT, roughness: 0.2, metalness: 0.4, clearcoat: 1, envMapIntensity: 1.2, side: THREE.DoubleSide }), -SHL / 2 - 3, 0, s * (SHR + 9.5)); disc.rotation.x = -Math.PI / 2 + 0.5; }
  // engines: chrome bells + blue glow
  const eb = P(new THREE.CylinderGeometry(SHR * 0.9, SHR * 0.7, 3, 32), SPDARK, -SHL / 2 - 8.2, 0, 0); eb.rotation.z = Math.PI / 2;
  for (const [dy, dz] of [[0, 0], [1.2, 1.2], [1.2, -1.2], [-1.2, 1.2], [-1.2, -1.2]]) { const b = P(new THREE.CylinderGeometry(0.55, 0.95, 2.2, 24, 1, true), SPCHR, -SHL / 2 - 10.6, dy, dz); b.rotation.z = Math.PI / 2; b.material = SPCHR; const gw = P(new THREE.CircleGeometry(0.85, 24), SPEM('#7ab8ff', 2.4), -SHL / 2 - 11.6, dy, dz, false); gw.rotation.y = -Math.PI / 2; }
  // antenna dish + small thrusters + handrails
  const ant = P(cyl(0.08, 0.08, 3, 8), SPCHR, 6, SHR + 1.4, -1); const dish = P(new THREE.SphereGeometry(1.4, 32, 12, 0, Math.PI * 2, 0, 0.9), new THREE.MeshStandardMaterial({ color: '#f4f4f8', roughness: 0.3, side: THREE.DoubleSide }), 6, SHR + 3.1, -1); dish.rotation.x = Math.PI;
  for (const x of [-18, 18]) for (const a of [0.6, 2.2, 3.8, 5.4]) { const q = P(box(0.6, 0.6, 0.6), SPDARK, x, Math.sin(a) * (SHR + 0.2), Math.cos(a) * (SHR + 0.2)); const nz = P(new THREE.CylinderGeometry(0.12, 0.22, 0.4, 12), SPCHR, x, Math.sin(a) * (SHR + 0.6), Math.cos(a) * (SHR + 0.6)); nz.rotation.x = Math.PI / 2 - a; }
  for (let i = 0; i < 9; i++) P(box(1.6, 0.08, 0.08), SPGOLD, -12 + i * 3, -0.9, SHR + 0.08, false);
  // the waste VENT (hazard plate + chrome nozzle) under the windows
  const vp = P(rbox(1.3, 1.3, 0.2, 0.08), new THREE.MeshStandardMaterial({ map: SPHAZ, roughness: 0.4 }), SPVENT.x, SPVENT.y, SHR + 0.06); const vi = P(rbox(0.9, 0.9, 0.24, 0.1), new THREE.MeshStandardMaterial({ color: '#8a94a8', metalness: 0.8, roughness: 0.3 }), SPVENT.x, SPVENT.y, SHR + 0.08);
  const vn = P(new THREE.CylinderGeometry(0.13, 0.2, 0.5, 16), SPGOLD, SPVENT.x, SPVENT.y, SHR + 0.4); vn.rotation.x = Math.PI / 2; const vh = P(new THREE.TorusGeometry(0.15, 0.04, 8, 20), SPCHR, SPVENT.x, SPVENT.y, SHR + 0.62); }
SHIP.position.set(SPE, 0, 0);
const SPEXH = [0, 1, 2].map(() => { const g = glow(0, -999, 0, 6, '120,170,255', 0.9); g.userData.zone = 'fx'; return g; });
// window passengers are placed by the shots as cards; helper to get a window's world position
const spWin = (i, ship) => { const [x, y, z] = SPWIN[i]; const s = ship || {}; return [(s.x ?? SPE) + x, (s.y ?? 0) + y - 1.25, (s.z ?? 0) + z - 0.45]; };
// ---------- water blob → ice crystal (macro) ----------
const SPBLOB = add(new THREE.SphereGeometry(0.5, 48, 32), new THREE.MeshPhysicalMaterial({ color: '#bfe6ff', roughness: 0.02, metalness: 0, transparent: true, opacity: 0.55, clearcoat: 1, envMapIntensity: 2.2 }), 0, -999, 0, scene, false); SPBLOB.userData.ndSkip = true;
const SPICE = add(new THREE.IcosahedronGeometry(0.55, 0), new THREE.MeshPhysicalMaterial({ color: '#e8f6ff', roughness: 0.08, metalness: 0.1, flatShading: true, clearcoat: 1, envMapIntensity: 2.6, emissive: '#6a9aff', emissiveIntensity: 0.25 }), 0, -999, 0, scene, false);
const SPFLAKE = (() => { const t = canvasTex(512, 512, (g) => { g.translate(256, 256); g.strokeStyle = '#ffffff'; g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.save(); g.rotate(k * Math.PI / 3); g.lineWidth = 14; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -220); g.stroke(); g.lineWidth = 9; for (const d of [70, 130, 180]) { g.beginPath(); g.moveTo(0, -d); g.lineTo(-40, -d - 40); g.moveTo(0, -d); g.lineTo(40, -d - 40); g.stroke(); } g.restore(); } });
  const m = add(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: new THREE.Color(1.6, 1.8, 2.2) }), 0, -999, 0, scene, false); m.userData.ndSkip = true; return m; })();
// ======================== BATHROOM (SPB): checker marble, dark panels, LED, porthole, chrome & gold ========================
const SPBATH = new THREE.Group(); scene.add(SPBATH); ZONE = 'spbath';
const SPCHECK = new THREE.MeshPhysicalMaterial({ roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.8, map: canvasTex(512, 512, (g) => { const r = R(4); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const w = (x + y) % 2 === 0; g.fillStyle = w ? '#f4f2ee' : '#14141a'; g.fillRect(x * 128, y * 128, 128, 128); for (let k = 0; k < 6; k++) { g.strokeStyle = w ? 'rgba(150,150,160,.35)' : 'rgba(120,120,140,.35)'; g.lineWidth = 1 + r() * 1.5; g.beginPath(); g.moveTo(x * 128 + r() * 128, y * 128 + r() * 128); g.bezierCurveTo(x * 128 + r() * 128, y * 128 + r() * 128, x * 128 + r() * 128, y * 128 + r() * 128, x * 128 + r() * 128, y * 128 + r() * 128); g.stroke(); } g.strokeStyle = '#888'; g.lineWidth = 1; g.strokeRect(x * 128, y * 128, 128, 128); } }, 3, 3) });
const SPPANT = canvasTex(512, 512, (g) => { g.fillStyle = '#141a2a'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 256) for (let x = 0; x < 512; x += 256) { const gr = g.createLinearGradient(x, y, x, y + 256); gr.addColorStop(0, '#2a3450'); gr.addColorStop(1, '#1a2034'); g.fillStyle = gr; g.beginPath(); g.roundRect(x + 8, y + 8, 240, 240, 18); g.fill(); g.strokeStyle = '#0a0e18'; g.lineWidth = 6; g.stroke(); g.strokeStyle = 'rgba(160,190,255,.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 24, y + 20); g.lineTo(x + 232, y + 20); g.stroke(); for (const [dx, dy] of [[24, 24], [232, 24], [24, 232], [232, 232]]) { g.fillStyle = '#7a86a0'; g.beginPath(); g.arc(x + dx, y + dy, 4, 0, 7); g.fill(); } } });
const SPPANM = (rx, ry) => new THREE.MeshPhysicalMaterial({ map: (() => { const t = SPPANT.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t; })(), roughness: 0.35, metalness: 0.3, clearcoat: 0.6, envMapIntensity: 0.8 });
const SPPORC = new THREE.MeshPhysicalMaterial({ color: '#f8f8fa', roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.9 });
const SPLID = new THREE.Group(); const SPBTN = {}; const SPSWIRL = {};
{ const P = (geo, mat, x, y, z, cast = true) => add(geo, mat, SPB + x, y, z, SPBATH, cast);
  P(box(8, 0.1, 7), SPCHECK, 0, -0.05, 0).receiveShadow = true; P(box(8, 0.1, 7), SPPANM(4, 3.5), 0, 4.0, 0);
  // back wall with round porthole hole (z = -3.2), side walls, door wall
  { const sh = new THREE.Shape(); sh.moveTo(-4, 0); sh.lineTo(4, 0); sh.lineTo(4, 4); sh.lineTo(-4, 4); sh.lineTo(-4, 0); const ho = new THREE.Path(); ho.absarc(1.3, 2.3, 1.05, 0, Math.PI * 2, true); sh.holes.push(ho); const g = new THREE.ShapeGeometry(sh); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2, uv.getY(i) / 2);
    const w = P(g, SPPANM(1, 1), 0, 0, -3.2, false); w.receiveShadow = true; const rim = P(new THREE.TorusGeometry(1.1, 0.14, 16, 64), SPCHR, 1.3, 2.3, -3.15); const rim2 = P(new THREE.TorusGeometry(1.25, 0.05, 8, 64), SPGOLD, 1.3, 2.3, -3.12); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; P(new THREE.SphereGeometry(0.04, 8, 6), SPCHR, 1.3 + Math.cos(a) * 1.25, 2.3 + Math.sin(a) * 1.25, -3.08); }
    const gl = P(new THREE.CircleGeometry(1.05, 48), new THREE.MeshStandardMaterial({ color: '#bfe0ff', transparent: true, opacity: 0.08, roughness: 0, metalness: 0.4, envMapIntensity: 2, depthWrite: false }), 1.3, 2.3, -3.18, false); gl.userData.ndSkip = true; }
  for (const s of [-1, 1]) { const w = P(box(0.2, 4, 7), SPPANM(3.5, 2), s * 4, 2, 0); w.receiveShadow = true; }
  // LED strips (ceiling edges + floor skirting) and gold trim
  for (const z of [-3.05, 3.0]) { P(box(7.8, 0.05, 0.05), SPEM('#5ab8ff', 2.6), 0, 3.9, z, false); P(box(7.8, 0.04, 0.04), SPEM('#5ab8ff', 2.0), 0, 0.1, z, false); P(box(7.8, 0.08, 0.06), SPGOLD, 0, 1.05, z === -3.05 ? -3.12 : 3.0, false); }
  for (const x of [-3.85, 3.85]) P(box(0.05, 0.05, 6.8), SPEM('#5ab8ff', 2.6), x, 3.9, 0, false);
  // toilet (centre-left) : base, bowl lathe, seat ring, hinged lid, tank, straps, chrome vacuum hose to the wall
  const TX0 = -0.8, TZ0 = -2.0;
  P(new THREE.CylinderGeometry(0.28, 0.36, 0.42, 32), SPPORC, TX0, 0.21, TZ0 + 0.15);
  const bowl = P(new THREE.LatheGeometry([[0.05, 0], [0.32, 0.02], [0.42, 0.14], [0.46, 0.3], [0.44, 0.34], [0.36, 0.33], [0.3, 0.2], [0.1, 0.08]].map(([a, b]) => new THREE.Vector2(a, b)), 48), SPPORC, TX0, 0.42, TZ0 + 0.2); bowl.scale.set(1, 1, 1.25);
  const water = P(new THREE.CircleGeometry(0.3, 40), new THREE.MeshPhysicalMaterial({ color: '#7ac8ff', roughness: 0.02, clearcoat: 1, envMapIntensity: 1.4, map: canvasTex(256, 256, (g) => { g.fillStyle = '#5ab0f0'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 6; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(128, 128, 20 + k * 18, k, k + 2.2); g.stroke(); } }) }), TX0, 0.64, TZ0 + 0.2, false); water.rotation.x = -Math.PI / 2; water.scale.set(1, 1.25, 1); SPSWIRL.m = water;
  const seat = P(new THREE.TorusGeometry(0.38, 0.06, 12, 48), SPPORC, TX0, 0.77, TZ0 + 0.2); seat.rotation.x = Math.PI / 2; seat.scale.set(1, 1.25, 1);
  SPLID.position.set(SPB + TX0, 0.8, TZ0 - 0.32); SPBATH.add(SPLID); { const l = add(new THREE.CylinderGeometry(0.44, 0.44, 0.06, 48), SPPORC, 0, 0.0, 0.5, SPLID); l.scale.set(1, 1, 1.22); }
  P(rbox(1.0, 0.75, 0.38, 0.08), SPPORC, TX0, 1.2, TZ0 - 0.55); P(rbox(1.04, 0.08, 0.42, 0.03), SPPORC, TX0, 1.6, TZ0 - 0.55);
  for (const s of [-1, 1]) { const st = P(box(0.08, 0.04, 0.9), new THREE.MeshStandardMaterial({ color: '#1a1a22', roughness: 0.6 }), TX0 + s * 0.48, 0.74, TZ0 + 0.2); }
  const hose = new THREE.CatmullRomCurve3([new THREE.Vector3(TX0 + 0.35, 0.35, TZ0 + 0.1), new THREE.Vector3(TX0 + 0.9, 0.18, TZ0 - 0.3), new THREE.Vector3(TX0 + 1.4, 0.3, TZ0 - 0.9), new THREE.Vector3(TX0 + 1.5, 0.5, -3.15)].map((v) => v.add(new THREE.Vector3(SPB, 0, 0))));
  const hm = add(new THREE.TubeGeometry(hose, 64, 0.09, 12), new THREE.MeshStandardMaterial({ color: '#d8dce4', metalness: 0.9, roughness: 0.25, envMapIntensity: 1.3, map: canvasTex(64, 256, (g) => { g.fillStyle = '#c8ccd4'; g.fillRect(0, 0, 64, 256); g.fillStyle = '#6a7080'; for (let y = 0; y < 256; y += 16) g.fillRect(0, y, 64, 5); }, 1, 8) }), 0, 0, 0, SPBATH); hm.castShadow = true;
  P(rbox(0.6, 0.6, 0.12, 0.05), new THREE.MeshStandardMaterial({ map: SPHAZ }), TX0 + 1.5, 0.5, -3.12);
  const lab = canvasTex(512, 128, (g) => { g.fillStyle = '#f2c21a'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#16161c'; g.lineWidth = 10; g.strokeRect(6, 6, 500, 116); txt(g, 'WASTE VENT', 256, 66, 64, '#16161c'); }); P(new THREE.PlaneGeometry(0.9, 0.22), new THREE.MeshStandardMaterial({ map: lab }), TX0 + 1.5, 0.95, -3.09, false);
  // big chrome FLUSH button panel on the wall right of the toilet
  P(rbox(0.7, 0.9, 0.08, 0.06), SPCHR, TX0 + 1.35, 1.55, -3.08); P(rbox(0.6, 0.8, 0.06, 0.05), new THREE.MeshStandardMaterial({ color: '#10141e', roughness: 0.3 }), TX0 + 1.35, 1.55, -3.04);
  const ring = P(new THREE.TorusGeometry(0.2, 0.03, 10, 40), SPEM('#5ab8ff', 2.4), TX0 + 1.35, 1.62, -3.0, false); const btn = P(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 40), new THREE.MeshStandardMaterial({ color: '#e8202a', metalness: 0.3, roughness: 0.2, emissive: '#600000', emissiveIntensity: 0.6, envMapIntensity: 1.4 }), TX0 + 1.35, 1.62, -2.98); btn.rotation.x = Math.PI / 2; SPBTN.b = btn; SPBTN.ring = ring; SPBTN.z0 = -2.98;
  const fl = canvasTex(256, 64, (g) => { g.fillStyle = '#10141e'; g.fillRect(0, 0, 256, 64); txt(g, 'FLUSH', 128, 34, 40, '#e8f0ff'); }); P(new THREE.PlaneGeometry(0.4, 0.1), new THREE.MeshBasicMaterial({ map: fl }), TX0 + 1.35, 1.3, -3.0, false);
  SPBTN.pos = [SPB + TX0 + 1.35, 1.62, -2.95];
  // vanity: marble top, gold tap, round mirror, towels, plant (right side)
  const marb = new THREE.MeshPhysicalMaterial({ roughness: 0.1, clearcoat: 1, map: canvasTex(512, 256, (g) => { g.fillStyle = '#f4f0ea'; g.fillRect(0, 0, 512, 256); const r = R(9); for (let k = 0; k < 30; k++) { g.strokeStyle = `rgba(160,140,120,${0.2 + r() * 0.3})`; g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo(r() * 512, 0); g.bezierCurveTo(r() * 512, 80, r() * 512, 160, r() * 512, 256); g.stroke(); } }) });
  P(box(2.4, 0.1, 0.8), marb, 2.6, 1.05, -2.75); P(box(2.4, 0.95, 0.7), new THREE.MeshPhysicalMaterial({ color: '#1e2638', roughness: 0.25, clearcoat: 1 }), 2.6, 0.5, -2.8); for (const x of [2.0, 3.2]) P(box(0.3, 0.04, 0.03), SPGOLD, x, 0.7, -2.44);
  const sink = P(new THREE.SphereGeometry(0.3, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), SPPORC, 2.6, 1.2, -2.7); sink.rotation.x = Math.PI; sink.scale.y = 0.5;
  P(cyl(0.03, 0.04, 0.35, 12), SPGOLD, 2.6, 1.3, -3.0); const sp = P(cyl(0.025, 0.025, 0.25, 12), SPGOLD, 2.6, 1.46, -2.9); sp.rotation.x = Math.PI / 2;
  const mir = P(new THREE.CircleGeometry(0.6, 48), new THREE.MeshStandardMaterial({ color: '#a8c0d8', metalness: 1, roughness: 0.05, envMapIntensity: 1.8 }), 2.6, 2.3, -3.08, false); P(new THREE.TorusGeometry(0.62, 0.05, 10, 64), SPGOLD, 2.6, 2.3, -3.06);
  for (let k = 0; k < 3; k++) P(rbox(0.36, 0.2, 0.36, 0.06), new THREE.MeshStandardMaterial({ color: ['#f4f2ec', '#d8e4f4', '#f4f2ec'][k], roughness: 0.9 }), 3.5, 1.2 + k * 0.2, -2.7);
  P(cyl(0.12, 0.09, 0.22, 16), new THREE.MeshPhysicalMaterial({ color: '#f4f4f0', clearcoat: 1, roughness: 0.2 }), 1.7, 1.21, -2.75); for (let k = 0; k < 7; k++) { const lf = P(new THREE.SphereGeometry(0.09, 10, 8), toon('#2a8a3a'), 1.7 + Math.cos(k) * 0.08, 1.4 + (k % 3) * 0.06, -2.75 + Math.sin(k) * 0.08); lf.scale.set(0.6, 1.6, 0.4); lf.rotation.z = Math.cos(k * 2) * 0.6; }
  // door hatch with porthole on the front wall (z = +3.2) and handrails
  P(box(8, 4, 0.2), SPPANM(4, 2), 0, 2, 3.3); P(rbox(1.5, 2.6, 0.12, 0.3), SPCHR, -2.4, 1.35, 3.18); P(rbox(1.3, 2.4, 0.1, 0.28), new THREE.MeshPhysicalMaterial({ color: '#2a5ad8', roughness: 0.25, clearcoat: 1 }), -2.4, 1.35, 3.14);
  const hd = canvasTex(256, 128, (g) => { g.fillStyle = '#1a6a3a'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(6, 6, 244, 116); txt(g, 'HEAD', 128, 66, 66, '#ffffff'); }); P(new THREE.PlaneGeometry(0.6, 0.3), new THREE.MeshStandardMaterial({ map: hd }), -1.3, 2.8, -3.09, false);
  for (const x of [-3.0, 1.4]) { const hr = P(cyl(0.035, 0.035, 0.8, 12), SPCHR, x, 1.5, -3.0); hr.rotation.z = Math.PI / 2; }
  const l1 = new THREE.PointLight('#dfe8ff', 14, 12, 1.3); l1.position.set(SPB, 3.6, 0); scene.add(l1); l1.userData = { zone: 'spbath', I0: 14 }; pLights.push(l1);
  const l2 = new THREE.PointLight('#5ab8ff', 6, 8, 1.4); l2.position.set(SPB, 3.5, -2.6); scene.add(l2); l2.userData = { zone: 'spbath', I0: 6 }; pLights.push(l2); }
// ======================== MISSION CONTROL (SPM): giant wall screen, consoles, carpet logo ========================
ZONE = 'spmc'; const SPMC = new THREE.Group(); scene.add(SPMC);
const SPSCR = cv(1600, 720); const SPSCRT = new THREE.CanvasTexture(SPSCR[0]); SPSCRT.colorSpace = THREE.SRGBColorSpace; SPSCRT.anisotropy = 8;
const SPMAP = (() => { const [c, g] = cv(1600, 720); g.fillStyle = '#0a1a3a'; g.fillRect(0, 0, 1600, 720); g.strokeStyle = 'rgba(90,150,255,.18)'; g.lineWidth = 2; for (let x = 0; x < 1600; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 720); g.stroke(); } for (let y = 0; y < 720; y += 80) { g.beginPath(); g.moveTo(0, y); g.lineTo(1600, y); g.stroke(); }
  const img = g.getImageData(0, 0, 1600, 720), d = img.data; for (let y = 0; y < 720; y += 2) for (let x = 0; x < 1600; x += 2) { const n = SPNOISE(x / 140, y / 140 + 3, 5); if (n > 0.57 && Math.abs(y - 360) < 300) { for (const [ox, oy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const i = ((y + oy) * 1600 + x + ox) * 4; d[i] = 70; d[i + 1] = 150; d[i + 2] = 150; } } } g.putImageData(img, 0, 0); return c; })();
const spScreen = (mode, t) => { const g = SPSCR[1]; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(SPMAP, 0, 0); g.fillStyle = 'rgba(4,8,20,.25)'; g.fillRect(0, 0, 1600, 720);
  if (mode === 'map' || mode === 'off') { g.lineWidth = 6; g.strokeStyle = '#ffe04a'; g.beginPath(); for (let x = 0; x <= 1600; x += 8) { const y = 360 + Math.sin(x / 1600 * Math.PI * 4 + 0.6) * 220; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); const sx = (t * 40) % 1600 + 300, sy = 360 + Math.sin(sx / 1600 * Math.PI * 4 + 0.6) * 220; g.fillStyle = '#fff'; g.beginPath(); g.arc(sx, sy, 14, 0, 7); g.fill(); g.strokeStyle = '#ffe04a'; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, 26 + (t * 30) % 20, 0, 7); g.stroke(); }
  if (mode === 'off') { g.fillStyle = 'rgba(120,0,0,.55)'; g.fillRect(0, 0, 1600, 720); g.setLineDash([24, 18]); g.lineWidth = 8; g.strokeStyle = '#ffffff'; g.beginPath(); g.moveTo(200, 520); g.lineTo(1400, 300); g.stroke(); g.setLineDash([]); g.strokeStyle = '#ff3a2a'; g.lineWidth = 10; g.beginPath(); g.moveTo(200, 520); g.quadraticCurveTo(800, 470, 1400, 640); g.stroke(); txt(g, 'PLANNED', 1300, 270, 34, '#ffffff', 'Arial'); txt(g, 'ACTUAL', 1300, 690, 34, '#ff8a7a', 'Arial'); }
  if (mode === 'go' || mode === 'count') { g.fillStyle = 'rgba(0,10,20,.7)'; g.fillRect(0, 0, 1600, 720); txt(g, 'FLUSH WINDOW', 800, 110, 60, '#9ad0ff', 'Arial'); const n = 3 - Math.floor(t * 2.2); const s = mode === 'count' && n > 0 ? String(n) : 'GO'; g.lineWidth = 18; g.strokeStyle = s === 'GO' ? '#3ae07a' : '#ffd21a'; g.beginPath(); g.arc(800, 400, 200, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (s === 'GO' ? 1 : (t * 2.2) % 1)); g.stroke(); txt(g, s, 800, 410, s === 'GO' ? 210 : 260, s === 'GO' ? '#3ae07a' : '#ffd21a'); }
  if (mode === 'no' || mode === 'off') { const blink = Math.floor(t * 4) % 2 === 0; g.fillStyle = mode === 'no' ? (blink ? '#d8141e' : '#a80a12') : '#d8141e'; g.beginPath(); g.roundRect(mode === 'no' ? 180 : 260, mode === 'no' ? 190 : 50, mode === 'no' ? 1240 : 1080, mode === 'no' ? 340 : 170, 30); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.stroke(); g.textBaseline = 'middle';
    if (mode === 'no') { txt(g, 'NO FLUSHING', 800, 300, 150, '#ffffff'); txt(g, 'TONIGHT', 800, 440, 120, '#ffe0e0'); } else txt(g, 'OFF COURSE', 800, 140, 120, '#ffffff'); }
  g.fillStyle = 'rgba(255,255,255,.04)'; for (let y = 0; y < 720; y += 6) g.fillRect(0, y, 1600, 2); SPSCRT.needsUpdate = true; };
spScreen('map', 0);
{ const P = (geo, mat, x, y, z, cast = true) => add(geo, mat, SPM + x, y, z, SPMC, cast);
  const carpet = new THREE.MeshStandardMaterial({ roughness: 0.95, map: canvasTex(1024, 1024, (g) => { const r = R(5); g.fillStyle = '#1a2a6a'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,30'},.06)`; g.fillRect(r() * 1024, r() * 1024, 2, 2); } g.strokeStyle = '#e8b83a'; g.lineWidth = 16; g.beginPath(); g.arc(512, 512, 300, 0, 7); g.stroke(); g.lineWidth = 6; g.beginPath(); g.arc(512, 512, 330, 0, 7); g.stroke(); g.fillStyle = '#e8b83a'; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 90 : 220; g.lineTo(512 + Math.cos(a) * rr, 512 + Math.sin(a) * rr); } g.fill(); }) });
  P(box(18, 0.1, 14), carpet, 0, -0.05, 2).receiveShadow = true;
  P(box(18, 9, 0.4), SPPANM(8, 4), 0, 4.5, -5.2); P(box(18, 0.3, 14), SPPANM(8, 6), 0, 7.5, 2);
  for (const s of [-1, 1]) P(box(0.3, 8, 14), SPPANM(6, 4), s * 9, 4, 2);
  // big main screen with chrome frame + gold trim, clock strip above, side screens
  P(rbox(11.6, 5.6, 0.3, 0.1), SPCHR, 0, 4.4, -4.95); const scr = P(new THREE.PlaneGeometry(11.2, 5.04), new THREE.MeshBasicMaterial({ map: SPSCRT, color: new THREE.Color(1.15, 1.15, 1.15) }), 0, 4.4, -4.78, false); scr.userData.ndSkip = false;
  P(box(11.8, 0.08, 0.1), SPGOLD, 0, 7.25, -4.85);
  const clk = canvasTex(1024, 64, (g) => { g.fillStyle = '#04060c'; g.fillRect(0, 0, 1024, 64); g.font = '900 40px Courier New'; g.fillStyle = '#ffb02a'; g.textBaseline = 'middle'; g.fillText('MET 03:14:22:07   GMT 21:04:39   LOS 00:12:48   ORB 117', 20, 34); }); P(new THREE.PlaneGeometry(11.2, 0.6), new THREE.MeshBasicMaterial({ map: clk, color: new THREE.Color(1.4, 1.4, 1.4) }), 0, 7.0, -4.78, false);
  const gtex = (k) => canvasTex(512, 384, (g) => { const r = R(20 + k); g.fillStyle = '#06101e'; g.fillRect(0, 0, 512, 384); g.strokeStyle = 'rgba(90,150,255,.25)'; for (let x = 0; x < 512; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 384); g.stroke(); } g.lineWidth = 4; for (const col of ['#3ae07a', '#ffd21a', '#5ab8ff']) { g.strokeStyle = col; g.beginPath(); for (let x = 0; x <= 512; x += 16) { const y = 192 + Math.sin(x / 40 + r() * 6) * 60 + (r() - 0.5) * 30; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.font = '900 26px Courier New'; g.fillStyle = '#9ad0ff'; g.fillText(['TRAJ', 'O2 / CO2', 'THRUST', 'COMM', 'GUIDO', 'FIDO'][k % 6], 16, 34); });
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { P(rbox(3.0, 2.2, 0.2, 0.08), SPCHR, s * 7.4, 3.0 + k * 2.6, -4.95); P(new THREE.PlaneGeometry(2.8, 2.0), new THREE.MeshBasicMaterial({ map: gtex(k * 2 + (s > 0 ? 1 : 0)), color: new THREE.Color(1.2, 1.2, 1.2) }), s * 7.4, 3.0 + k * 2.6, -4.82, false); }
  // ceiling light strips + wall LED + gold wall band
  for (let k = 0; k < 5; k++) P(box(16, 0.06, 0.25), SPEM('#cfe0ff', 2.2), 0, 7.32, -3 + k * 2.6, false); P(box(18, 0.06, 0.06), SPEM('#5ab8ff', 2.4), 0, 1.4, -4.98, false); P(box(18, 0.1, 0.08), SPGOLD, 0, 1.2, -4.98, false);
  // consoles: two rows of luxury desks (wood top, gold edge, dark body) with monitors + keyboards + buttons
  const wood = pbr('fine_grained_wood', [3, 1], { color: '#7a4a2a', roughness: 0.4 }); const body = new THREE.MeshPhysicalMaterial({ color: '#202634', roughness: 0.3, clearcoat: 0.8, envMapIntensity: 0.7 });
  const mons = [0, 1, 2, 3, 4, 5].map((k) => new THREE.MeshBasicMaterial({ map: gtex(k), color: new THREE.Color(1.1, 1.1, 1.1) }));
  for (const [z, n] of [[-1.6, 4], [1.6, 5]]) for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 2.3, y0 = z > 0 ? 0.25 : 0; if (z > 0 && i === 0) continue;
    P(box(2.2, 0.95, 0.9), body, x, 0.48 + y0, z); P(box(2.26, 0.08, 1.0), wood, x, 0.98 + y0, z + 0.05); P(box(2.26, 0.03, 0.04), SPGOLD, x, 0.98 + y0, z + 0.55);
    if (z < 0) for (const dx of [-0.55, 0.55]) { const m = P(new THREE.PlaneGeometry(0.8, 0.36), mons[(i * 2 + (dx > 0 ? 1 : 0)) % 6], x + dx, 1.08, z + 0.12, false); m.rotation.x = -0.9; m.userData.ndSkip = false; }
    if (z > 0) for (const dx of [-0.55, 0.55]) { P(rbox(0.9, 0.62, 0.08, 0.03), SPDARK, x + dx, 1.42 + y0, z - 0.28); const m = P(new THREE.PlaneGeometry(0.82, 0.54), mons[(i * 2 + (dx > 0 ? 1 : 0) + (z > 0 ? 3 : 0)) % 6], x + dx, 1.42 + y0, z - 0.235, false); m.userData.ndSkip = false; P(box(0.06, 0.3, 0.06), SPCHR, x + dx, 1.08 + y0, z - 0.3); }
    P(box(0.9, 0.03, 0.28), SPDARK, x, 1.03 + y0, z + 0.2); for (let k = 0; k < 6; k++) P(cyl(0.035, 0.035, 0.03, 10), SPEM(['#ff3a2a', '#3ae07a', '#ffd21a'][k % 3], 2.2), x + 0.6 + (k % 3) * 0.12, 1.04 + y0, z + 0.1 + Math.floor(k / 3) * 0.12, false); }
  P(box(18, 0.25, 4), new THREE.MeshStandardMaterial({ color: '#141c3a', roughness: 0.8 }), 0, 0.12, 3.6);
  for (let k = 0; k < 6; k++) { const l = new THREE.PointLight('#cfe0ff', 10, 14, 1.3); l.position.set(SPM - 7 + k * 2.8, 6.8, 0.5); scene.add(l); l.userData = { zone: 'spmc', I0: 10 }; pLights.push(l); }
  const ls = new THREE.PointLight('#5a9aff', 12, 12, 1.3); ls.position.set(SPM, 4.4, -3.2); scene.add(ls); ls.userData = { zone: 'spmc', I0: 12 }; pLights.push(ls); SPMC.userData.ls = ls; }
// ======================== CREW QUARTERS / LOUNGE (SPQ): curved module, sleeping pods, relay screen, windows ========================
ZONE = 'spq'; const SPQS = new THREE.Group(); scene.add(SPQS);
const SPBAGS = [];
{ const P = (geo, mat, x, y, z, cast = true) => add(geo, mat, SPQ + x, y, z, SPQS, cast);
  const tube = P(new THREE.CylinderGeometry(3.2, 3.2, 20, 40, 1, true), new THREE.MeshPhysicalMaterial({ map: (() => { const t = SPPANT.clone(); t.repeat.set(10, 8); t.needsUpdate = true; return t; })(), roughness: 0.35, metalness: 0.3, clearcoat: 0.5, side: THREE.BackSide, envMapIntensity: 0.7 }), 0, 2.4, 0); tube.rotation.z = Math.PI / 2; tube.receiveShadow = true;
  P(box(20, 0.1, 3.4), new THREE.MeshPhysicalMaterial({ color: '#2a2e3a', roughness: 0.3, metalness: 0.4, clearcoat: 0.6, map: canvasTex(256, 256, (g) => { g.fillStyle = '#2a2e3a'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#3a404e'; for (let y = 0; y < 256; y += 16) for (let x = (y / 16 % 2) * 8; x < 256; x += 16) g.fillRect(x, y, 6, 6); }, 20, 3) }), 0, -0.05, 0).receiveShadow = true;
  P(new THREE.CircleGeometry(3.2, 40), SPPANM(2, 2), -10, 2.4, 0, false).rotation.y = Math.PI / 2;
  // gold handrails + blue LED along the module
  for (const s of [-1, 1]) { const h = P(cyl(0.04, 0.04, 19, 10), SPGOLD, 0, 4.1, s * 1.7); h.rotation.z = Math.PI / 2; const led = P(box(19, 0.04, 0.04), SPEM('#5ab8ff', 2.2), 0, 0.3, s * 1.55, false); }
  // sleeping pods on the -z wall: niche frame + coloured bag (crew sleep inside, cards placed by shots)
  const bagC = ['#c8141e', '#6a2ab8', '#2a6ad8', '#1e8a5a', '#f2c21a'];
  for (let i = 0; i < 5; i++) { const x = -7 + i * 3.2; P(rbox(1.7, 3.0, 0.3, 0.2), SPCHR, x, 2.1, -2.45); P(rbox(1.5, 2.8, 0.2, 0.18), new THREE.MeshStandardMaterial({ color: '#141a2a', roughness: 0.6 }), x, 2.1, -2.38);
    const bag = P(rbox(1.15, 2.1, 0.55, 0.26), new THREE.MeshPhysicalMaterial({ color: bagC[i], roughness: 0.55, sheen: 1, sheenColor: new THREE.Color('#ffffff'), clearcoat: 0.3 }), x, 1.75, -2.1); SPBAGS.push([SPQ + x, -2.1]);
    for (let k = 0; k < 4; k++) P(box(1.17, 0.03, 0.57), new THREE.MeshStandardMaterial({ color: '#1a1a22', roughness: 0.7 }), x, 1.05 + k * 0.45, -2.1);
    P(box(0.06, 1.6, 0.06), SPGOLD, x, 1.75, -1.8); const lmp = P(new THREE.SphereGeometry(0.08, 12, 8), SPEM('#ffd8a0', 2.4), x + 0.6, 3.4, -2.2, false); }
  // relay screen on +z wall (shows the Mission Control feed) + windows with stars
  P(rbox(3.6, 2.2, 0.15, 0.08), SPCHR, 1.5, 2.8, 2.55); const rs = P(new THREE.PlaneGeometry(3.4, 1.53), new THREE.MeshBasicMaterial({ map: SPSCRT, color: new THREE.Color(1.15, 1.15, 1.15) }), 1.5, 2.8, 2.46, false); rs.rotation.y = Math.PI;
  for (const x of [-6, -3, 5, 8]) { const w = P(new THREE.TorusGeometry(0.42, 0.08, 10, 32), SPCHR, x, 2.8, 2.6); const gl = P(new THREE.CircleGeometry(0.4, 32), new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (g) => { const r = R(x + 50); g.fillStyle = '#04060e'; g.fillRect(0, 0, 128, 128); for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.6})`; g.fillRect(r() * 128, r() * 128, 1.5, 1.5); } }) }), x, 2.8, 2.62, false); gl.rotation.y = Math.PI; }
  // back door glowing at the far end (+x): the bathroom hatch with HEAD sign
  P(rbox(1.6, 2.6, 0.2, 0.3), SPCHR, 9.85, 1.5, 0).rotation.y = -Math.PI / 2; const dr = P(rbox(1.4, 2.4, 0.1, 0.28), new THREE.MeshPhysicalMaterial({ color: '#2a5ad8', roughness: 0.25, clearcoat: 1 }), 9.8, 1.5, 0); dr.rotation.y = -Math.PI / 2;
  const hd = canvasTex(256, 128, (g) => { g.fillStyle = '#1a6a3a'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(6, 6, 244, 116); txt(g, 'HEAD', 128, 66, 66, '#ffffff'); }); const hs = P(new THREE.PlaneGeometry(0.7, 0.35), new THREE.MeshBasicMaterial({ map: hd }), 9.7, 3.1, 0, false); hs.rotation.y = -Math.PI / 2;
  for (let k = 0; k < 4; k++) { const l = new THREE.PointLight(k === 3 ? '#9ad0ff' : '#8aa0ff', 7, 9, 1.3); l.position.set(SPQ - 7 + k * 5, 4.4, 0); scene.add(l); l.userData = { zone: 'spq', I0: 7 }; pLights.push(l); } }
// ======================== COCKPIT (SPC): faceted glass canopy, leather seats, panels, comm radio ========================
ZONE = 'spc'; const SPCK = new THREE.Group(); scene.add(SPCK); const SPRADIO = cv(512, 160); const SPRADT = new THREE.CanvasTexture(SPRADIO[0]); SPRADT.colorSpace = THREE.SRGBColorSpace; const SPRLED = [];
{ const P = (geo, mat, x, y, z, cast = true) => add(geo, mat, SPC + x, y, z, SPCK, cast);
  const glassM = new THREE.MeshPhysicalMaterial({ color: '#bfe4ff', roughness: 0.03, metalness: 0.1, transparent: true, opacity: 0.12, envMapIntensity: 2.2, side: THREE.DoubleSide, depthWrite: false });
  const frameM = new THREE.MeshPhysicalMaterial({ color: '#3a4256', metalness: 0.7, roughness: 0.25, clearcoat: 0.8, envMapIntensity: 1.1 });
  // canopy: octagonal tube along +x with glass panes and chrome ribs
  const can = P(new THREE.CylinderGeometry(3.0, 3.0, 6, 8, 1, true), glassM, 3, 2.2, 0, false); can.rotation.z = Math.PI / 2; can.userData.ndSkip = true;
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + Math.PI / 8; const rb = P(box(6, 0.12, 0.12), frameM, 3, 2.2 + Math.sin(a) * 2.78, Math.cos(a) * 2.78); }
  for (const x of [0.2, 3, 5.9]) { const ring = P(new THREE.TorusGeometry(2.85, 0.1, 8, 8), frameM, x, 2.2, 0); ring.rotation.y = Math.PI / 2; ring.rotation.z = Math.PI / 8; }
  P(box(6.2, 0.12, 4.4), new THREE.MeshPhysicalMaterial({ color: '#1e2230', roughness: 0.3, metalness: 0.4, clearcoat: 0.6 }), 3, 0.0, 0).receiveShadow = true;
  P(box(0.3, 4.6, 5.6), frameM, -0.1, 2.2, 0);
  // dashboard with screens + buttons + chrome rails
  const dash = P(rbox(1.2, 1.0, 4.0, 0.12), new THREE.MeshPhysicalMaterial({ color: '#202634', roughness: 0.25, clearcoat: 1 }), 5.2, 0.9, 0);
  for (let k = 0; k < 4; k++) { P(rbox(0.06, 0.5, 0.7, 0.03), SPDARK, 4.62, 1.25, -1.35 + k * 0.9); const m = P(new THREE.PlaneGeometry(0.62, 0.42), new THREE.MeshBasicMaterial({ map: canvasTex(256, 192, (g) => { const r = R(60 + k); g.fillStyle = '#04101e'; g.fillRect(0, 0, 256, 192); g.strokeStyle = ['#3ae07a', '#5ab8ff', '#ffd21a', '#ff7a14'][k]; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= 256; x += 8) { const y = 96 + Math.sin(x / 20 + k) * 40 + (r() - 0.5) * 20; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.beginPath(); g.arc(128, 96, 60, 0, 7); g.stroke(); }), color: new THREE.Color(1.2, 1.2, 1.2) }), 4.58, 1.25, -1.35 + k * 0.9, false); m.rotation.y = -Math.PI / 2; }
  for (let k = 0; k < 14; k++) P(cyl(0.04, 0.04, 0.04, 10), SPEM(['#ff3a2a', '#3ae07a', '#ffd21a', '#5ab8ff'][k % 4], 2.2), 4.7, 1.42, -1.6 + k * 0.24, false);
  // two leather seats with orange/gold stripes (reference) and headrests
  const leather = new THREE.MeshPhysicalMaterial({ color: '#1a1c24', roughness: 0.45, sheen: 0.6, clearcoat: 0.4 });
  for (const z of [-1.0, 1.0]) { P(rbox(0.9, 0.25, 0.9, 0.1), leather, 2.6, 0.55, z); const bk = P(rbox(0.25, 1.4, 0.9, 0.1), leather, 2.1, 1.25, z); P(rbox(0.22, 0.4, 0.6, 0.1), leather, 2.08, 2.15, z); for (const dz of [-0.2, 0.2]) P(box(0.27, 1.3, 0.08), SPORANGE, 2.12, 1.25, z + dz); P(box(0.27, 0.05, 0.92), SPGOLD, 2.12, 1.95, z); P(cyl(0.08, 0.1, 0.45, 12), SPCHR, 2.6, 0.22, z); }
  // comm radio unit (macro shots): dark box, amber display, knobs, LEDs
  P(rbox(0.5, 0.55, 1.3, 0.05), new THREE.MeshPhysicalMaterial({ color: '#16181e', roughness: 0.3, clearcoat: 1 }), 4.5, 0.65, 1.55); const rd = P(new THREE.PlaneGeometry(0.8, 0.25), new THREE.MeshBasicMaterial({ map: SPRADT, color: new THREE.Color(1.3, 1.3, 1.3) }), 4.24, 0.75, 1.55, false); rd.rotation.y = -Math.PI / 2;
  for (const dz of [-0.4, 0.4]) { const kn = P(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 24), SPCHR, 4.22, 0.5, 1.55 + dz); kn.rotation.z = Math.PI / 2; }
  for (let k = 0; k < 4; k++) { const l = P(new THREE.SphereGeometry(0.035, 10, 8), SPEM('#ff2a1a', 2.6), 4.24, 0.9, 1.25 + k * 0.2, false); SPRLED.push(l); }
  const lab = canvasTex(256, 64, (g) => { g.fillStyle = '#16181e'; g.fillRect(0, 0, 256, 64); txt(g, 'COMM 1', 128, 34, 34, '#c8ccd4', 'Arial'); }); P(new THREE.PlaneGeometry(0.4, 0.1), new THREE.MeshBasicMaterial({ map: lab }), 4.24, 0.42, 1.55, false).rotation.y = -Math.PI / 2;
  const l = new THREE.PointLight('#9ab8ff', 8, 8, 1.3); l.position.set(SPC + 2.5, 3.6, 0); scene.add(l); l.userData = { zone: 'spc', I0: 8 }; pLights.push(l);
  const l2 = new THREE.PointLight('#ffb070', 3, 4, 1.5); l2.position.set(SPC + 4.4, 1.4, 0); scene.add(l2); l2.userData = { zone: 'spc', I0: 3 }; pLights.push(l2); }
const spRadio = (t, on) => { const g = SPRADIO[1]; g.fillStyle = '#100800'; g.fillRect(0, 0, 512, 160); g.font = '900 96px Courier New'; g.textBaseline = 'middle'; g.fillStyle = on ? (Math.floor(t * 12) % 3 ? '#ffb02a' : '#ff6a1a') : '#6a4a10'; g.fillText('121.50', 60, 84); if (on) for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(255,180,60,${Math.random() * 0.4})`; g.fillRect(Math.random() * 512, Math.random() * 160, 20, 2); } SPRADT.needsUpdate = true; };
spRadio(0, false);
Object.assign(PRESET, {
  space: { sky: false, spdome: true, cardTint: '#ffffff', vig: 0.2, hemi: ['#8a9ad8', '#1a1a2a', 0.55], key: ['#fff8ec', 3.6], fog: ['#000', 0.0], sun: [0.6, 0.45, 0.65], expo: 1.08, sat: 1.15, env: SPENV, bloomK: 0.4, thr: 1.15, zones: ['space', 'fx'] },
  spbath: { sky: false, spdome: true, cardTint: '#ffffff', vig: 0.2, hemi: ['#dfe8ff', '#3a3a4a', 1.2], key: ['#ffffff', 1.4], fog: ['#000', 0.0], sun: [0.3, 0.9, 0.4], expo: 1.05, sat: 1.15, env: SPENVI, bloomK: 0.35, thr: 1.15, zones: ['spbath'] },
  spmc: { sky: false, cardTint: '#ffffff', vig: 0.25, hemi: ['#b8c8ff', '#2a2a48', 1.15], key: ['#dfe8ff', 1.2], fog: ['#000', 0.0], sun: [0.2, 0.9, 0.5], expo: 1.05, sat: 1.15, env: SPENVI, bloomK: 0.35, thr: 1.15, zones: ['spmc'] },
  spq: { sky: false, cardTint: '#f4f6ff', vig: 0.25, hemi: ['#8a9ae8', '#2a2a48', 1.15], key: ['#c8d0ff', 0.9], fog: ['#000', 0.0], sun: [0.2, 0.9, 0.4], expo: 1.08, sat: 1.15, env: SPENVI, bloomK: 0.35, thr: 1.15, zones: ['spq'] },
  spc: { sky: false, spdome: true, cardTint: '#ffffff', vig: 0.22, hemi: ['#9aaae8', '#2a2a40', 1.1], key: ['#fff4e4', 2.2], fog: ['#000', 0.0], sun: [0.6, 0.6, 0.5], expo: 1.08, sat: 1.15, env: SPENV, bloomK: 0.4, thr: 1.12, zones: ['spc', 'fx'] },
});
const SPALARM = new THREE.PointLight('#ff2a1a', 0, 9, 1.3); SPALARM.position.set(SPB + 1, 3.4, -1); scene.add(SPALARM);
const spPost = (S, t) => { const L = PRESET[S.preset || 'snow']; SPDOME.visible = !!L.spdome; if (L.spdome) SPDOME.position.copy(camera.position);
  SPSUN.position.y = SPSUN2.position.y = -999; if (L.spdome && S.sunOn !== false) { const d = new THREE.Vector3(...(S.sunDir || L.sun)).normalize(); const p = camera.position.clone().addScaledVector(d, 1000); SPSUN.position.copy(p); SPSUN2.position.copy(p); SPSUN.scale.setScalar(S.sunS || 70); SPSUN2.scale.setScalar((S.sunS || 70) * 3.2); }
  if (S.blob && (S.blob.k ?? 0) >= 0.5 && !S.blob.burst) { const [x, y, z] = S.blob.p; SPFLAKE.position.set(x, y, z); SPFLAKE.quaternion.copy(camera.quaternion); SPFLAKE.translateZ(0.62 * (S.blob.s || 1)); } };
const spUpdate = (S, t) => { const L = PRESET[S.preset || 'snow']; SPALARM.intensity = S.alarm ? 30 * (0.5 + 0.5 * Math.sin(t * 18)) : 0;
  // earth + sun
  SPEARTH.visible = !!S.earth; if (S.earth) { const [x, y, z, r] = S.earth; SPEARTH.position.set(x, y, z); SPEARTH.scale.setScalar(r); SPEARTH.rotation.y = 0.4 + t * 0.01; SPEARTH.userData.cl.rotation.y = t * 0.004; }
  // ship
  const sh = S.ship; SHIP.visible = !!sh; SPEXH.forEach((g) => (g.position.y = -999));
  if (sh) { SHIP.position.set(sh.x ?? SPE, sh.y ?? 0, sh.z ?? 0); SHIP.rotation.set(sh.rx || 0, sh.ry || 0, sh.rz || 0); SHIP.updateMatrixWorld(true); if (sh.burn) for (let k = 0; k < 3; k++) { const p = new THREE.Vector3(-SHL / 2 - 12 - k * 2.5, 0, 0).applyMatrix4(SHIP.matrixWorld); SPEXH[k].position.copy(p); SPEXH[k].scale.setScalar((7 - k * 1.6) * sh.burn); } }
  // mission control screen + radio
  if (S.mc) spScreen(S.mc, S.mcT ?? t); spRadio(t, !!S.radio); SPRLED.forEach((l, i) => (l.visible = !S.radio || Math.floor(t * 6 + i) % 2 === 0));
  // flush button press + bowl swirl + lid
  { const pr = S.press || 0; SPBTN.b.position.z = SPBTN.z0 - 0.05 * pr; SPBTN.b.material.emissiveIntensity = 0.6 + pr * 2.4; SPBTN.ring.material.color.setRGB(0.35 * (2.4 + pr * 3), 0.72 * (2.4 - pr), 1.0 * (2.4 - pr)); SPSWIRL.m.rotation.z = (S.swirl || 0) * 9; SPLID.rotation.x = -(S.lid ?? 1.75); }
  // water blob / ice / flake
  SPBLOB.position.y = SPICE.position.y = SPFLAKE.position.y = -999; if (S.blob) { const b = S.blob, [x, y, z] = b.p; if ((b.k ?? 0) < 0.5) { SPBLOB.position.set(x, y, z); SPBLOB.scale.set(1 + 0.08 * Math.sin(t * 9), 1 - 0.06 * Math.sin(t * 9), 1 + 0.05 * Math.cos(t * 7)); SPBLOB.scale.multiplyScalar(b.s || 1); SPBLOB.material.color.set((b.k ?? 0) > 0.2 ? '#e8f4ff' : '#bfe6ff'); }
    else if (!b.burst) { SPICE.position.set(x, y, z); SPICE.scale.setScalar((b.s || 1) * (0.9 + 0.2 * Math.min(1, (b.k - 0.5) * 4))); SPICE.rotation.set(t * 0.8, t * 1.1, 0); SPFLAKE.position.set(x, y, z); SPFLAKE.quaternion.copy(camera.quaternion); SPFLAKE.scale.setScalar((b.s || 1) * 0.9); SPFLAKE.translateZ(0.62 * (b.s || 1)); } }
  // glitter (fake stars) + jets
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(); let n = 0;
  for (const G of S.glit || []) { const N = G.n || 1500, [cx, cy, cz] = G.c, rr = G.r || 20; for (let i = 0; i < N && n < 4000; i++) { const a = SPH(i, 1) * Math.PI * 2, b = Math.acos(SPH(i, 2) * 2 - 1), d = Math.cbrt(SPH(i, 3)) * rr, dr = (G.drift || 0) * t; v.set(cx + Math.sin(b) * Math.cos(a) * d * (G.sx || 1) + dr * (SPH(i, 4) - 0.5), cy + Math.cos(b) * d * (G.sy || 0.6), cz + Math.sin(b) * Math.sin(a) * d * (G.sz || 1));
      if (G.skip && v.distanceTo(new THREE.Vector3(...G.skip[0])) < G.skip[1]) continue; const tw = 0.55 + 0.45 * Math.sin(t * (3 + SPH(i, 5) * 5) + i); const s = (G.s || 0.35) * (0.4 + SPH(i, 6) * 1.2) * tw * (G.k ?? 1); m4.compose(v, q, sc.set(s, s, s)); SPGLIT.setMatrixAt(n++, m4); } }
  for (const J of S.jets || []) { const N = J.n || 400, [px, py, pz] = J.p, [dx, dy, dz] = J.d, age = J.t; for (let i = 0; i < N && n < 4000; i++) { const born = SPH(i, 7) * (J.dur || 1.2); if (born > age) continue; const life = age - born, sp = (J.v || 6) * (0.6 + SPH(i, 8) * 0.8), spr = (J.spread || 0.25) * life * sp;
      v.set(px + dx * sp * life + (SPH(i, 9) - 0.5) * spr, py + dy * sp * life + (SPH(i, 10) - 0.5) * spr, pz + dz * sp * life + (SPH(i, 11) - 0.5) * spr); const s = (J.s || 0.18) * (0.5 + SPH(i, 12)) * (0.7 + 0.3 * Math.sin(t * 9 + i)); m4.compose(v, q, sc.set(s, s, s)); SPGLIT.setMatrixAt(n++, m4); } }
  SPGLIT.count = n; SPGLIT.instanceMatrix.needsUpdate = true; SPGLITM.uniforms.k.value = S.glitK ?? 1; };
ZONE = 'fx';
