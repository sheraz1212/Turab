import sys
f = sys.argv[1]
k = open(f).read()
a = "const pickUpdate = (S, t) => {"
assert k.count(a) == 1
glove = r'''// white cotton glove (thief's hand) for the steal macro: palm, four curled fingers, thumb, cuff with seam lines
const GLOVE = (() => { const G = new THREE.Group(); PKG.add(G); const cot = new THREE.MeshPhysicalMaterial({ color: '#f6f4ee', roughness: 0.85, sheen: 0.8, sheenColor: new THREE.Color('#ffffff'), envMapIntensity: 0.3 }); const seam = M('#c8c4b8');
  const palm = add(rbox(0.085, 0.095, 0.032, 0.014, 3), cot, 0, 0, 0, G);
  for (let k = 0; k < 4; k++) { const F = new THREE.Group(); F.position.set(-0.03 + k * 0.02, 0.05, 0); G.add(F); const l1 = add(cyl(0.0085, 0.009, 0.04, 10), cot, 0, 0.02, 0, F); const F2 = new THREE.Group(); F2.position.y = 0.04; F2.rotation.x = 0.9; F.add(F2); add(cyl(0.008, 0.0085, 0.032, 10), cot, 0, 0.016, 0, F2); add(new THREE.SphereGeometry(0.008, 10, 8), cot, 0, 0.032, 0, F2); F.rotation.x = 0.5; }
  const Th = new THREE.Group(); Th.position.set(0.042, 0.0, 0.006); Th.rotation.z = -0.9; G.add(Th); add(cyl(0.0095, 0.01, 0.045, 10), cot, 0, 0.022, 0, Th); add(new THREE.SphereGeometry(0.0095, 10, 8), cot, 0, 0.045, 0, Th);
  add(cyl(0.05, 0.046, 0.05, 20), cot, 0, -0.07, 0, G).scale.z = 0.62; for (const y of [-0.055, -0.085]) add(new THREE.TorusGeometry(0.048, 0.0016, 6, 24), seam, 0, y, 0, G).rotation.x = Math.PI / 2;
  for (let k = 0; k < 3; k++) add(box(0.002, 0.05, 0.002), seam, -0.02 + k * 0.02, 0.0, -0.0165, G);
  add(cyl(0.056, 0.05, 0.08, 20), M('#c8a060', { roughness: 0.8 }), 0, -0.13, 0, G).scale.z = 0.66; G.visible = false; return G; })();
// sparkle glint used to point at each item in the wallet
const GLINT = (() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (g) => { g.clearRect(0, 0, 256, 256); const gr = g.createRadialGradient(128, 128, 0, 128, 128, 60); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#ffffff'; for (const a of [0, Math.PI / 2]) { g.save(); g.translate(128, 128); g.rotate(a); g.beginPath(); g.moveTo(-124, 0); g.lineTo(0, -8); g.lineTo(124, 0); g.lineTo(0, 8); g.closePath(); g.fill(); g.restore(); } }), transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false }));
  m.userData.ndSkip = true; m.renderOrder = 9; m.visible = false; scene.add(m); return m; })();
'''
k = k.replace(a, glove + a)
b = "  if (P_.bag) { MAILBAG.visible = true; MAILBAG.position.set(...P_.bag); }"
assert k.count(b) == 1
k = k.replace(b, b + r'''
  GLOVE.visible = !!P_.glove; if (P_.glove) { const o = P_.glove; GLOVE.position.set(...o.p); GLOVE.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); GLOVE.scale.setScalar(o.s || 1); }
  GLINT.visible = !!P_.glint; if (P_.glint) { const [x, y, z, s0, k0] = P_.glint; GLINT.position.set(x, y, z); GLINT.quaternion.copy(camera.quaternion); const pulse = Math.sin(Math.min(1, k0 ?? 1) * Math.PI); GLINT.scale.setScalar(s0 * (0.3 + pulse)); GLINT.rotateZ(t * 2); GLINT.material.opacity = pulse; }''')
open(f, 'w').write(k)
print('ok')
