import sys
web = sys.argv[1]
f = web + '/toon.js'; s = open(f).read()
if 'fFarmer' not in s:
    s += r'''
Object.assign(OUTFITS, {
  fFarmer: { tunic: "#c8282a", pattern: "check", pcol: "#5a0a0a66", pcol2: "#2a0a0a", overalls: "#2a4a8a", skin: "#ffe6d2", hair: "#6a3a1e", bun: true, pants: "#2a4a8a", boot: "#4a2a1a", belt: "#2a4a8a" },
  fSheriff: { tunic: "#c8a060", coat: true, cowboy: "#8a5a2a", cowband: "#3a2414", star: true, skin: "#ffe6d2", moustache: "#3a2a1e", belt: "#5a3a1a", pants: "#6a5a3a", boot: "#3a2414" },
  fCop: { tunic: "#1a1e2a", vest: "#141418", peakcap: "#141418", capband: "#141418", skin: "#ffe6d2", moustache: "#3a2a1e", belt: "#0a0a0e", pants: "#1a1e2a", boot: "#0a0a0e" },
  fCop2: { tunic: "#1a1e2a", hivis: true, peakcap: "#141418", capband: "#141418", skin: "#ffe6d2", hair: "#3a2a1e", belt: "#0a0a0e", pants: "#1a1e2a", boot: "#0a0a0e" },
  fAgent: { tunic: "#1a1a22", vest: "#26282e", rcap: "#141418", skin: "#ffe6d2", stubble: true, belt: "#0a0a0e", pants: "#1a1a22", boot: "#0a0a0e" },
  fSon: { tunic: "#9a9aa8", skin: "#ffe6d2", freckles: true, hair: "#c8502a", pants: "#3a4a6a", boot: "#d8d8d8" },
  fMan: { tunic: "#4a5a2a", coat: true, cap: "#c8282a", beard: "#5a3a24", skin: "#ffe6d2", pants: "#3a3a44", boot: "#2a1e16" },
  fWoman: { tunic: "#1e8a8a", coat: true, hair: "#e8c060", bun: true, skin: "#ffe6d2", pants: "#2a2a34", boot: "#2a1e16" },
  fJudge: { tunic: "#141418", coat: true, hair: "#d8d8d8", glasses: true, skin: "#ffe6d2", pants: "#141418", boot: "#0a0a0e" },
  fLawyer: { tunic: "#1e1e26", suit: true, tie: "#2a4ab8", hair: "#141010", skin: "#ffe6d2", pants: "#1e1e26", boot: "#0a0a0e", belt: "#1e1e26" },
});
'''
open(f, 'w').write(s)
f = web + '/shots_head.js'; s = open(f).read()
a = "  if (pr.kind === 'toycar')"
assert s.count(a) == 1
if "kind === 'bowl'" not in s:
    s = s.replace(a, r'''  if (pr.kind === 'bowl') { p.ell(x, y + 4 * u, 20 * u, 7 * u, '#f4f0e6', 1.6 * u); p.poly([[x - 20 * u, y + 4 * u], [x + 20 * u, y + 4 * u], [x + 14 * u, y + 18 * u], [x - 14 * u, y + 18 * u]], '#d8282a', 2 * u); for (let k = 0; k < 6; k++) p.ell(x - 12 * u + k * 5 * u, y + 3 * u, 3 * u, 2 * u, '#e8b04a', 0); p.stroke([[x + 6 * u, y], [x + 22 * u, y - 16 * u]], 2.4 * u, '#c8ccd4'); }
  if (pr.kind === 'shovel') { const L = pr.len || 150; g.save(); g.translate(x, y); g.rotate(pr.rot || 0.4); p.stroke([[0, -20 * u], [0, L * u]], 4 * u, '#b8864a'); p.stroke([[-8 * u, -22 * u], [8 * u, -22 * u]], 4 * u, '#2a2a30'); p.poly([[-14 * u, L * u], [14 * u, L * u], [12 * u, (L + 30) * u], [0, (L + 40) * u], [-12 * u, (L + 30) * u]], '#3a8a4a', 2 * u); g.restore(); }
  if (pr.kind === 'notebook') { p.poly([[x - 20 * u, y - 26 * u], [x + 20 * u, y - 26 * u], [x + 20 * u, y + 20 * u], [x - 20 * u, y + 20 * u]], '#f8f4e8', 2 * u); g.save(); g.strokeStyle = '#2a2a34'; g.lineWidth = 1.6 * u; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(x - 14 * u, y - 18 * u + k * 8 * u); g.lineTo(x - 14 * u + 6 * u, y - 18 * u + k * 8 * u - 3 * u); g.moveTo(x - 6 * u, y - 18 * u + k * 8 * u); g.lineTo(x - 6 * u + 3 * u, y - 18 * u + k * 8 * u - 4 * u); g.stroke(); } g.restore(); p.poly([[x - 22 * u, y - 28 * u], [x - 18 * u, y - 28 * u], [x - 18 * u, y + 22 * u], [x - 22 * u, y + 22 * u]], '#c8282a', 1.2 * u); }
  if (pr.kind === 'mapsheet') { g.save(); g.translate(x, y); g.rotate(pr.rot || -0.1); p.poly([[-26 * u, -20 * u], [26 * u, -20 * u], [26 * u, 20 * u], [-26 * u, 20 * u]], '#f2e6a8', 2 * u); g.fillStyle = '#7ab84a'; g.fillRect(-20 * u, -14 * u, 18 * u, 12 * u); g.fillRect(4 * u, 2 * u, 16 * u, 12 * u); g.fillStyle = '#e8282a'; g.beginPath(); g.arc(-2 * u, -2 * u, 4 * u, 0, 7); g.fill(); g.restore(); }
  if (pr.kind === 'cheque') { g.save(); g.translate(x, y); g.rotate(pr.rot || -0.05); p.poly([[-34 * u, -12 * u], [34 * u, -12 * u], [34 * u, 12 * u], [-34 * u, 12 * u]], '#e8f4e0', 2 * u); g.font = `900 ${7 * u}px Arial`; g.fillStyle = '#2a4a2a'; g.fillText('PAY TO THE ORDER OF', -30 * u, -3 * u); g.fillStyle = '#2a6a2a'; g.font = `900 ${9 * u}px Arial`; g.fillText('$$$$', 6 * u, 8 * u); g.restore(); }
  if (pr.kind === 'bag') { p.ell(x, y + 14 * u, 16 * u, 18 * u, '#18181e', 2 * u); p.stroke([[x - 4 * u, y - 2 * u], [x + 4 * u, y - 6 * u]], 2 * u, '#18181e'); g.save(); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.ellipse(x - 6 * u, y + 8 * u, 4 * u, 8 * u, 0.3, 0, 7); g.fill(); g.restore(); }
  if (pr.kind === 'flashlight') { p.poly([[x - 4 * u, y - 4 * u], [x + 26 * u, y - 6 * u], [x + 26 * u, y + 6 * u], [x - 4 * u, y + 4 * u]], '#2a2a30', 1.6 * u); p.ell(x + 27 * u, y, 3 * u, 7 * u, '#fff8d0', 1.2 * u); }
''' + a)
open(f, 'w').write(s)
print('ok')
