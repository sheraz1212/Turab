import sys
web = sys.argv[1]
# ---- props in the shot helpers ----
f = web + '/shots_head.js'; s = open(f).read()
a = "  if (pr.kind === 'toycar')"
assert s.count(a) == 1
props = r'''  if (pr.kind === 'placard') { const txt = pr.txt || 'MORE LIGHTS!'; g.save(); g.translate(x, y); g.rotate(pr.rot || -0.08 + Math.sin(t * 6 + (pr.ph || 0)) * 0.08); p.poly([[-3 * u, 0], [3 * u, 0], [3 * u, -70 * u], [-3 * u, -70 * u]], '#a8703a', 1.6 * u);
    p.poly([[-46 * u, -70 * u], [46 * u, -70 * u], [46 * u, -126 * u], [-46 * u, -126 * u]], pr.bg || '#f4e8c8', 2.4 * u); g.textAlign = 'center'; g.textBaseline = 'middle'; const lines = txt.split(' '); g.font = `900 ${lines.length > 1 ? 15 * u : 20 * u}px Arial Black`; g.lineWidth = 3 * u; g.strokeStyle = '#1a1414';
    lines.forEach((l, i) => { const yy = -98 * u + (i - (lines.length - 1) / 2) * 18 * u; g.fillStyle = pr.col || '#d8202a'; g.strokeText(l, 0, yy); g.fillText(l, 0, yy); }); g.restore(); }
  if (pr.kind === 'basket') { p.ell(x, y + 14 * u, 22 * u, 14 * u, '#c8945a', 2 * u); g.save(); g.strokeStyle = '#8a5a2a'; g.lineWidth = 1.4 * u; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x + k * 8 * u, y + 2 * u); g.lineTo(x + k * 8 * u, y + 26 * u); g.stroke(); } g.restore(); p.stroke([[x - 18 * u, y + 6 * u], [x, y - 12 * u], [x + 18 * u, y + 6 * u]], 2.2 * u, '#8a5a2a'); p.ell(x - 8 * u, y + 2 * u, 8 * u, 6 * u, '#e83a3a', 1.2 * u); p.ell(x + 7 * u, y, 6 * u, 9 * u, '#f4d84a', 1.2 * u); p.stroke([[x + 2 * u, y - 4 * u], [x + 12 * u, y - 22 * u]], 3 * u, '#f4e4b8'); }
  if (pr.kind === 'newscam') { g.save(); g.translate(x, y); p.poly([[-40 * u, -16 * u], [30 * u, -16 * u], [30 * u, 16 * u], [-40 * u, 16 * u]], '#2a2a30', 2 * u); p.poly([[30 * u, -12 * u], [58 * u, -18 * u], [58 * u, 18 * u], [30 * u, 12 * u]], '#141418', 2 * u); p.ell(58 * u, 0, 6 * u, 17 * u, '#3a5a8a', 1.6 * u); p.ell(56 * u, -5 * u, 2 * u, 5 * u, '#ffffffaa', 0); p.poly([[-30 * u, -28 * u], [10 * u, -28 * u], [10 * u, -16 * u], [-30 * u, -16 * u]], '#141418', 1.6 * u); p.ell(-30 * u, -2 * u, 4 * u, 4 * u, '#e8202a', 0); g.font = `900 ${7 * u}px Arial`; g.fillStyle = '#ffffff'; g.fillText('NEWS', -26 * u, 8 * u); g.restore(); }
  if (pr.kind === 'mic') { p.stroke([[x, y], [x + 4 * u, y - 26 * u]], 3.4 * u, '#1a1a1e'); p.ell(x + 5 * u, y - 32 * u, 7 * u, 8 * u, '#3a3a42', 1.6 * u); p.poly([[x - 6 * u, y - 18 * u], [x + 12 * u, y - 18 * u], [x + 12 * u, y - 8 * u], [x - 6 * u, y - 8 * u]], '#d8202a', 1.2 * u); }
  if (pr.kind === 'cart') { g.save(); g.translate(x, y); p.poly([[0, 0], [64 * u, -6 * u], [58 * u, 46 * u], [8 * u, 46 * u]], '#c8ccd4cc', 2 * u); g.strokeStyle = '#8a909a'; g.lineWidth = 1.2 * u; for (let k = 1; k < 6; k++) { g.beginPath(); g.moveTo(k * 11 * u, -1 * u); g.lineTo(k * 10 * u + 6 * u, 46 * u); g.stroke(); } p.ell(14 * u, 58 * u, 6 * u, 6 * u, '#1a1a1e', 1.2 * u); p.ell(54 * u, 58 * u, 6 * u, 6 * u, '#1a1a1e', 1.2 * u); p.ell(30 * u, 10 * u, 10 * u, 8 * u, '#e8843a', 1.2 * u); p.ell(44 * u, 8 * u, 7 * u, 9 * u, '#6ad83a', 1.2 * u); g.restore(); }
'''
s = s.replace(a, props + a)
# bike drawn at the feet (absolute card coords: soles at y = 975, centre x = 300)
a2 = "const C = (who, o = {}, props = [], t = 0, seed = 1) => (p) => {"
assert s.count(a2) == 1
s = s.replace(a2, a2 + " if (o.bike) { const g = p.g, rot = (t * 8) % 6.283; g.save(); for (const bx of [170, 430]) { p.ell(bx, 900, 75, 75, null, 7); g.strokeStyle = '#2a2a30'; g.lineWidth = 3; for (let k = 0; k < 8; k++) { const a = rot + k * 0.785; g.beginPath(); g.moveTo(bx, 900); g.lineTo(bx + Math.cos(a) * 70, 900 + Math.sin(a) * 70); g.stroke(); } } p.stroke([[170, 900], [270, 790], [400, 790], [430, 900]], 9, o.bike); p.stroke([[270, 790], [300, 900], [170, 900]], 9, o.bike); p.stroke([[400, 790], [410, 740], [440, 735]], 7, '#2a2a30'); p.ell(300, 900, 14, 14, '#2a2a30', 3); g.restore(); }")
open(f, 'w').write(s)
# ---- cast ----
f = web + '/toon.js'; s = open(f).read()
s += r'''
Object.assign(OUTFITS, {
  ssEng: { tunic: "#22385e", coat: true, scarf: "#e89a2a", glasses: true, hair: "#c8c8cc", skin: "#ffe6d2", pants: "#3a3a44", boot: "#2a1e16", belt: "#22385e" },
  ssLady: { tunic: "#7a3a8a", coat: true, skin: "#ffe6d2", hair: "#e4e4e8", bun: true, dress: "#7a3a8a", pearls: true, glasses: true, boot: "#2a1a1a" },
  ssCouncil: { tunic: "#1e1e26", suit: true, tie: "#c8141e", skin: "#f0c8a0", hair: "#8a8a8a", moustache: "#6a6a6a", pants: "#1e1e26", boot: "#0a0a0e", belt: "#1e1e26", stout: true, fat: 1.2 },
  ssKid: { tunic: "#3aa8e8", skin: "#ffe6d2", freckles: true, hair: "#8a4a1e", pants: "#2a3a6a", boot: "#d8202a", fat: 0.85, legs: 1.35 },
  ssCyc: { tunic: "#f2c41a", hivis: true, skin: "#ffe6d2", rcap: "#2a6ad8", hair: "#e8c060", pants: "#1a1a20", boot: "#1a1a20" },
  ssBiz: { tunic: "#2aa89a", coat: true, skin: "#c8946a", hair: "#141010", bun: true, pants: "#1e2228", boot: "#141414" },
  ssWork: { tunic: "#ff7a1a", hivis: true, skin: "#ffe6d2", cap: "#f4f4f0", stubble: true, pants: "#2a3a5a", boot: "#3a2a1e", belt: "#2a2a30" },
  ssReporter: { tunic: "#e8202a", coat: true, skin: "#ffe6d2", hair: "#2a1a14", pants: "#1a1a24", boot: "#141414" },
  ssCam: { tunic: "#3a3a44", skin: "#e8b48c", cap: "#1a1a20", beard: "#3a2a1e", pants: "#2a2a30", boot: "#141414" },
  ssDrv: { tunic: "#4a5a7a", skin: "#ffe6d2", hair: "#5a3a22", pants: "#2a2a30", boot: "#141414" },
});
'''
open(f, 'w').write(s)
print('ok')
