import sys
f = sys.argv[1]
s = open(f).read()
a = "    const sk = [[tcx - 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 1.0 * T.a, torsoBot + 0.3 * HH], [tcx - 1.0 * T.a, torsoBot + 0.3 * HH]];"
assert s.count(a) == 1
b = a + r'''
    if (O.trench) { const kn = torsoBot + 1.0 * HH; const tr = [[tcx - 0.95 * T.a, torsoBot - 0.3 * HH], [tcx + 0.95 * T.a, torsoBot - 0.3 * HH], [tcx + 1.3 * T.a, kn], [tcx + 0.4 * T.a, kn + 0.04 * HH], [tcx - 0.4 * T.a, kn + 0.04 * HH], [tcx - 1.3 * T.a, kn]];
      p.gradFill(tr, O.tunic, mul(O.tunic, SH_CLOTH), light); p.poly(tr, null, ow * 0.9);
      p.poly([[tcx + 0.04 * T.a, torsoBot - 0.1 * HH], [tcx + 0.5 * T.a, kn + 0.03 * HH], [tcx + 0.12 * T.a, kn + 0.04 * HH]], mul(O.tunic, [0.7, 0.7, 0.74]), 1.4 * u);
      p.stroke([[tcx + 0.04 * T.a, torsoBot - 0.2 * HH], [tcx + 0.12 * T.a, kn + 0.04 * HH]], 2 * u, '#00000080');
      for (const s2 of [-1, 1]) { p.poly([[tcx + s2 * 0.45 * T.a, torsoBot + 0.12 * HH], [tcx + s2 * 0.95 * T.a, torsoBot + 0.14 * HH], [tcx + s2 * 0.98 * T.a, torsoBot + 0.26 * HH], [tcx + s2 * 0.48 * T.a, torsoBot + 0.24 * HH]], mul(O.tunic, [0.85, 0.85, 0.88]), 1.4 * u); p.dot(tcx + s2 * 0.72 * T.a, torsoBot + 0.2 * HH, 2.4 * u, '#5a3a1a'); }
      for (let k = 0; k < 4; k++) p.stroke([[tcx - (0.6 + k * 0.15) * T.a, torsoBot + 0.35 * HH], [tcx - (0.7 + k * 0.17) * T.a, kn - 0.05 * HH]], 1.2 * u, '#00000030');
      p.band([[tcx - 1.0 * T.a, torsoBot - 0.24 * HH], [tcx + 1.0 * T.a, torsoBot - 0.24 * HH]], mul(O.tunic, [0.75, 0.75, 0.78]), 0.09 * HH, 1.5 * u);
      p.poly(rrect(tcx - 0.16 * T.a, torsoBot - 0.3 * HH, tcx + 0.16 * T.a, torsoBot - 0.18 * HH, 1.5 * u), null, 2 * u); p.stroke([[tcx + 0.2 * T.a, torsoBot - 0.22 * HH], [tcx + 0.4 * T.a, torsoBot - 0.05 * HH]], 4 * u, mul(O.tunic, [0.75, 0.75, 0.78])); }'''
s = s.replace(a, b)
c = "      if (O.coat) { // lapels + double row of brass buttons"
assert s.count(c) == 1
d = r'''      if (O.trench) { for (const s2 of [-1, 1]) { p.poly([[tcx + s2 * 0.12 * T.a, chin + 0.04 * HH], [tcx + s2 * 0.42 * T.a, chin - 0.28 * HH], [tcx + s2 * 0.78 * T.a, chin - 0.12 * HH], [tcx + s2 * 0.62 * T.a, chin + 0.2 * HH]], mul(O.tunic, [0.88, 0.88, 0.9]), 2 * u); p.stroke([[tcx + s2 * 0.3 * T.a, chin - 0.1 * HH], [tcx + s2 * 0.55 * T.a, chin + 0.1 * HH]], 1.2 * u, '#00000040'); } }
'''
s = s.replace(c, d + c)
open(f, 'w').write(s)
print('ok')
