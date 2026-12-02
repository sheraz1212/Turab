#!/usr/bin/env bash
# assemble main.js + shots.js for the farm short; $1 = shot file (default fd_final.js)
set -e
S=/home/user/Turab/shorts
cd "$(dirname "$0")/web"
SH=${1:-fd_final.js}
cat $S/tire-train/web/head.js $S/fuel-baffles/web/world_part.js $S/f1-rosberg/web/f1_world.js $S/no-starter/web/f1_sets.js $S/chalk-valve/web/town.js $S/tire-train/web/rail.js city.js farm.js upgrade.js tail.js > main.js
python3 - <<'EOF'
s = open('main.js').read()
a = "const dofU = { mb: { value: new THREE.Vector2() },"
assert s.count(a) == 1
s = s.replace(a, "const dofU = { shp: { value: 0 }, mb: { value: new THREE.Vector2() },")
a = "uniform float focus, cinf, haze, time;"
assert s.count(a) == 1
s = s.replace(a, "uniform float focus, cinf, haze, time, shp;")
a = "return clamp(c + (c - n * .25) * .8, 0., 1.);"
assert s.count(a) == 1
s = s.replace(a, "return clamp(c + (c - n * .25) * shp, 0., 1.);")
open('main.js', 'w').write(s)
EOF
cat shots_head.js $SH $S/f1-rosberg/web/shots_tail.js > shots.js
echo built
