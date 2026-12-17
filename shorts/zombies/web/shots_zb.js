// ZOMBIES — copy of the reference's shots/angles; cut every ~1.2 s on word anchors W(i)
const ZBX = 190000, R0 = ZBX, STX = ZBX + 400, HOX = ZBX + 1000, KIX = ZBX + 1300;
const W = (i) => WTS[Math.min(i, WTS.length - 1)];
const sh = (t0, fn) => shot(t0, (u, D) => fn(u, D, t0 + u));
const A = (who, x, y, z, o, gt, yaw, s = 1) => B3(who, x, y, z, o, gt, { yaw, s });
const HS = 0.86, MS = 0.9;
const sway = (gt, k) => ({ twist: Math.sin(gt * 1.3 + k) * 0.14, headTilt: Math.sin(gt * 0.9 + k * 2) * 14, lean: 0.14 + Math.sin(gt * 0.7 + k) * 0.05 });
const Z = (k, x, y, z, gt, yaw, o = {}) => A('zz' + (1 + (k % 6)), x, y, z, { expr: 'angry', L: 'reach', R: 'reach', ...sway(gt, k), ...o }, gt + k * 0.37, yaw, 1.0 + (k % 3) * 0.04);
const PR = (o) => ({ pitch: Math.PI / 2 - 0.25, nod: -0.9, L: 'up', R: 'up', ...o }); // prone (face down, head toward +z of yaw)
// street crowd: zombies standing still in the road, seeded spread, skipping car spots
const ZST = (() => { const out = []; let k = 0; for (let i = 0; i < 60 && out.length < 26; i++) { const x = -16 + ((i * 7.31) % 1) * 34 + (i % 5) * 0.3, z = -3.6 + ((i * 3.77) % 1) * 7.2; if (Math.abs(x - 4) < 3.2 && z < 0.2) continue; if (Math.abs(x + 6) < 2.6 && z > 0.8) continue; if (Math.abs(x - 15) < 3.0 && z > 1) continue; out.push([x, z, (i * 2.4) % 6.28]); } return out; })();
const crowd = (gt, n = 26, o = {}) => ZST.slice(0, n).map(([x, z, yw], k) => Z(k, STX + x, 0, z, gt, yw, o));

// ===== LINE 1 =====
// "The world ended." hero sprints at camera, zombies right behind him (street)
sh(0.0, (u, D, gt) => { const hx = STX + 12 - u * 5.5; return { preset: 'zbStreet', nofit: true, cam: [hx - 3.0, 1.0, 1.0], look: [hx, 1.05, 0.6], fov: 50, shadowExt: 14,
  actors: [A('leo', hx, 0, 0.6, { expr: 'terror', speed: 7, L: 'out', R: 'out' }, gt, -Math.PI / 2, HS), Z(0, hx + 1.5, 0, -0.5, gt, -Math.PI / 2, { speed: 5, lean: 0.3 }), Z(1, hx + 1.9, 0, 1.6, gt, -Math.PI / 2, { speed: 5, lean: 0.3 }), Z(2, hx + 3.6, 0, 0.3, gt, -Math.PI / 2, { speed: 5 }), Z(4, hx + 4.5, 0, -1.4, gt, -Math.PI / 2, { speed: 5 })] }; });
// "The zombies won." zombie cop, low angle roar
sh(W(3) - 0.05, (u, D, gt) => { const c = [STX - 2, 0, 3.2]; return { preset: 'zbStreet', nofit: true, minD: 0.5, cam: [c[0] + 0.3, 0.55, c[2] + 1.75 - u * 0.25], look: [c[0], 1.6, c[2]], fov: 52,
  actors: [Z(1, c[0], 0, c[2], gt, 0.1, { expr: 'zombieO', L: 'reach', R: 'reach', lean: 0.2 }), Z(3, c[0] - 1.5, 0, c[2] - 2.5, gt, 0.3), Z(5, c[0] + 1.8, 0, c[2] - 3.2, gt, -0.2)] }; });
// "There are twelve of us left," high angle over the roof camp, 12 survivors
sh(W(6) - 0.05, (u, D, gt) => { const C = [R0 + 3, 0, 6.5]; const wh = ['leo', 'zmax', 'zs1', 'zs2', 'zs3', 'zs1', 'zs2', 'zs3', 'zs1', 'zs2', 'zs3', 'zs1'];
  return { preset: 'zbDusk', nofit: true, cam: [C[0] + 2 - u * 1.2, 9.5 - u * 0.8, C[2] + 9], look: [C[0], 0.5, C[2] - 0.5], fov: 48, shadowExt: 18,
    actors: wh.map((w, i) => A(w, C[0] - 2.4 + (i % 4) * 1.6 + (Math.floor(i / 4) % 2) * 0.6, 0, C[2] - 1.4 + Math.floor(i / 4) * 1.3, { expr: i ? 'worried' : 'sad', L: 'down', R: 'down', nod: 0.15 }, gt + i, 0.15 * Math.sin(i), i < 2 ? HS : 0.92 + (i % 3) * 0.05)) }; });
// "and tonight, the food runs out." last can on the table
sh(W(12) - 0.05, (u, D, gt) => { const c = [R0 + 3, 0, -0.05]; return { preset: 'zbDusk', nofit: true, minD: 0.5, cam: [c[0] + 0.4 - u * 0.2, 1.75, 3.1 - u * 0.25], look: [c[0], 0.95, 0.5], fov: 48, shadowExt: 6,
  actors: [A('leo', c[0], 0, c[2], { expr: 'sad', R: 'reach', props: ['can'] }, gt, 0, HS), A('zmax', c[0] + 1.3, 0, c[2] - 0.6, { expr: 'worried', L: 'hip' }, gt, -0.4, MS)] }; });

// ===== LINE 2 =====
// "Two years ago, I hit my head" fall backwards on the sidewalk (day), white flash
sh(W(18) - 0.1, (u, D, gt) => { const x = STX - 22, k = Math.min(1, Math.max(0, (u - 0.25) / 0.55)); const hit = W(23) + 0.05; return { preset: 'zbStreet', nofit: true, cam: [x + 3.6, 1.2, 6.3], look: [x, 0.55, 6.4], fov: 56,
  flash: gt > hit && gt < hit + 0.14 ? 0.85 : 0, shake: gt > hit && gt < hit + 0.25 ? 0.05 : 0,
  actors: [A('leo', x, 0.02, 7.1, { expr: k < 1 ? 'shock' : 'terror', pitch: -1.45 * k * k, L: 'up', R: 'up' }, gt, 0, HS)] }; });
// "and woke up in an empty hospital." top-down on the bed
sh(W(26) - 0.1, (u, D, gt) => { const b = [HOX - 0.6, 0.62, -0.3]; return { preset: 'zbHosp', nofit: true, minD: 0.5, near: 0.05, cam: [HOX - 0.45, 3.15, -1.25 + u * 0.1], look: [HOX - 0.6, 0.8, -1.35], fov: 50, roll: 4 - u * 2,
  actors: [A('leo', b[0], b[1], b[2], { lie: true, expr: u < 0.5 ? 'calm' : 'worried', blink: u < 0.5 ? 1 : 0, L: 'down', R: 'down' }, gt, 0, HS)] }; });
// "No doctors. No Mom." sits on the bed edge, looks around the empty room
sh(W(32) - 0.1, (u, D, gt) => ({ preset: 'zbHosp', nofit: true, cam: [HOX + 2.0 - u * 0.2, 1.5, 0.2], look: [HOX - 0.3, 1.1, -1.2], fov: 56,
  actors: [A('leo', HOX - 0.2, 0.78, -1.0, { legs: 'sit', expr: 'worried', headTurn: Math.sin(gt * 2.4) * 0.6, L: 'down', R: 'down' }, gt, Math.PI / 2, HS)] }));
// "Just them." a zombie fills the doorway
sh(W(36) - 0.08, (u, D, gt) => ({ preset: 'zbHosp', nofit: true, key: 0.7, expo: 0.92, cam: [HOX - 2.0, 1.15, 0.8 + u * 0.3], look: [HOX - 3.2, 1.55, 3.6], fov: 46,
  actors: [Z(4, HOX - 3.2, 0, 3.55, gt, Math.PI + 0.3, { expr: 'zombieO', speed: 1.2 })] }));

// ===== LINE 3 =====
// "Rule one:" Max lays down the rules at the parapet, ladder in front
sh(W(38) - 0.1, (u, D, gt) => ({ preset: 'zbDusk', nofit: true, cam: [R0 + 5.3 + u * 0.3, 1.35, 23.4], look: [R0 + 5.3, 1.25, 19.8], fov: 50, shadowExt: 8,
  actors: [A('zmax', R0 + 6.1, 0, 19.8, { expr: 'stern', R: 'up', talk: true, L: 'hip' }, gt, -0.5, MS), A('leo', R0 + 4.6, 0, 19.6, { expr: 'worried', L: 'down', R: 'down' }, gt, 0.6, HS)] }));
// "never go out after dark." night street, the horde under a high angle
sh(W(43) - 0.1, (u, D, gt) => ({ preset: 'zbNight', nofit: true, cam: [STX - 18 + u * 0.6, 4.6 - u * 0.4, 5.2], look: [STX - 17, 0.6, -0.5], fov: 52, shadowExt: 16,
  actors: ZST.slice(0, 14).map(([x, z, yw], k) => Z(k, STX - 18 + (x + 16) * 0.35, 0, z * 0.8, gt, yw)) }));
// "Rule two: never make a sound." hero, finger to lips, by the car
sh(W(45) - 0.1, (u, D, gt) => ({ preset: 'zbStreet', nofit: true, minD: 0.5, cam: [STX - 30.6, 1.2, 6.7 - u * 0.3], look: [STX - 31, 1.15, 4.2], fov: 46,
  actors: [A('leo', STX - 31, 0.16, 4.2, { expr: 'stern', mouth: 'flat', R: 'cheek', L: 'down' }, gt, 0.15, HS)] }));
// "They barely see," plaid zombie, eyes close-up
sh(W(51) - 0.1, (u, D, gt) => ({ preset: 'zbStreet', nofit: true, minD: 0.5, cam: [STX - 9.4, 1.72, 4.6 - u * 0.15], look: [STX - 10, 1.68, 3.4], fov: 44,
  actors: [Z(2, STX - 10, 0, 3.4, gt, 0.5, { lean: 0.05 })] }));
// "but they hear everything." the zombies' heads snap toward the sound
sh(W(56) - 0.1, (u, D, gt) => { const k = Math.min(1, u / 0.3); return { preset: 'zbStreet', nofit: true, cam: [STX - 3.2, 1.5, 8.0], look: [STX - 7.5, 1.2, 3.6], fov: 54, shake: u < 0.3 ? 0.02 : 0,
  actors: [0, 1, 2, 3, 4].map((i) => Z(i + 3, STX - 10.5 + i * 1.3, 0, 3.0 + (i % 2) * 1.2, gt, 0.6 - i * 0.1, { headTurn: (1 - k) * 1.2 * (i % 2 ? 1 : -1), expr: 'zombieO' })) }; });

// ===== LINE 4 =====
// "I sleep with a bat in my hand." top-down on the sleeping mat at night
sh(W(58) - 0.1, (u, D, gt) => ({ preset: 'zbNight', nofit: true, minD: 0.5, cam: [R0 - 1.55, 2.6, -5.7 + u * 0.15], look: [R0 - 2.0, 0.1, -6.0], fov: 52, roll: -6,
  actors: [A('leo', R0 - 2.0, 0.08, -5.15, { lie: true, expr: 'calm', blink: 1, R: [-0.6, 0.3, -0.3], props: ['bat'], L: 'down' }, gt, 0.1, HS)] }));
// "Some nights, it's really quiet," wide camp at night, string lights
sh(W(66) - 0.1, (u, D, gt) => ({ preset: 'zbNight', nofit: true, cam: [R0 + 13 - u * 1.2, 3.2, 15 - u * 0.6], look: [R0 - 1, 1.0, -5], fov: 54, shadowExt: 22,
  actors: [A('leo', R0 - 2.0, 0.08, -5.15, { lie: true, blink: 1, expr: 'calm' }, gt, 0.1, HS), A('zs1', R0 + 11, 0.08, -7.2, { lie: true, blink: 1, expr: 'calm' }, gt, -0.3), A('zs2', R0 - 11, 0.08, 8.8, { lie: true, blink: 1, expr: 'calm' }, gt, 1.4), A('zmax', R0 + 12, 0.08, 3.8, { lie: true, blink: 1, expr: 'calm' }, gt, 0.2, MS)] }));
// "and I hear something far away." sits up on the mat, listening
sh(W(72) - 0.1, (u, D, gt) => ({ preset: 'zbNight', nofit: true, minD: 0.5, cam: [R0 - 1.9 + u * 0.15, 0.95, -4.25], look: [R0 - 2.0, 0.85, -6.2], fov: 48,
  actors: [A('leo', R0 - 2.0, 0.12, -6.2, { legs: 'sit', expr: 'worried', headTurn: 0.5 + Math.sin(gt * 1.6) * 0.15, R: [-0.6, 0.3, -0.3], props: ['bat'] }, gt, 0, HS)] }));
// "Beep. Beep." over his shoulder into the dark city
sh(W(77) - 0.15, (u, D, gt) => ({ preset: 'zbNight', nofit: true, cam: [R0 + 0.6, 1.35, -17.6 - u * 0.4], look: [R0 - 2, 5, -70], fov: 50,
  actors: [A('leo', R0 + 0.2, 0, -20.6, { expr: 'worried', R: [-0.6, 0.3, -0.3], props: ['bat'], headTurn: -0.3 }, gt, Math.PI + 0.2, HS)] }));

// ===== LINE 5 =====
// "Max and I went out for food." walking the sidewalk, packs on
sh(W(79) - 0.1, (u, D, gt) => { const x = STX - 36 + u * 1.6; return { preset: 'zbStreet', nofit: true, cam: [x - 3.0, 1.35, 6.2], look: [x + 1, 1.1, 6.6], fov: 50,
  actors: [A('leoP', x, 0.16, 6.2, { speed: 1.6, expr: 'worried' }, gt, Math.PI / 2, HS), A('zmaxP', x + 0.4, 0.16, 7.2, { speed: 1.6, expr: 'stern' }, gt + 0.4, Math.PI / 2, MS)] }; });
// "The street was full of them, standing still."
sh(W(87) - 0.1, (u, D, gt) => ({ preset: 'zbStreet', nofit: true, cam: [STX - 15 + u * 1.2, 3.6 - u * 0.3, 5.6], look: [STX - 1, 0.9, -0.5], fov: 50, shadowExt: 26, actors: crowd(gt, 26) }));
// "We crawled under the cars." low side angle, crawling toward the big SUV
sh(W(94) - 0.1, (u, D, gt) => { const z = 2.2 - u * 0.5; return { preset: 'zbStreet', nofit: true, minD: 0.5, cam: [STX + 6.6, 0.45, 2.0], look: [STX + 4.1, 0.3, 0.2], fov: 50,
  actors: [A('leoP', STX + 4.1, 0.16, z, PR({ expr: 'worried', step: gt * 3 }), gt, Math.PI, HS), A('zmaxP', STX + 2.9, 0.16, z + 0.7, PR({ expr: 'stern' }), gt, Math.PI, MS), Z(0, STX + 7, 0, -4.2, gt, 2.6), Z(3, STX + 1, 0, -4.5, gt, 2.2)] }; });
// "cars." under the car, face-on
const UND = (gt, o = {}) => [A('leoP', STX + 4.15, 0.16, -3.05, PR({ expr: o.he || 'worried', mouth: o.hm }), gt, 0, HS), A('zz1', STX + 4.9, 0.17, -3.15, PR({ expr: o.ze || 'angry', blink: o.zb ?? 1, headTurn: o.zt ?? 1.3, L: 'down', R: 'up' }), gt, 0, 1.0)];
sh(W(98) - 0.15, (u, D, gt) => ({ preset: 'zbStreet', nofit: true, minD: 0.5, key: 1.2, expo: 1.3, cam: [STX + 4.5 - u * 0.1, 0.36, 1.6], look: [STX + 4.4, 0.28, -1.6], fov: 50, actors: UND(gt) }));
// "One turned its head," — the zombie lying right beside him turns
sh(W(99) - 0.08, (u, D, gt) => { const k = Math.min(1, u / 0.7); return { preset: 'zbStreet', nofit: true, minD: 0.5, key: 1.2, expo: 1.3, cam: [STX + 4.55, 0.34, 0.9 - u * 0.15], look: [STX + 4.5, 0.27, -1.6], fov: 48, actors: UND(gt, { zt: 1.3 - k * 1.25, he: 'terror', hm: 'flat' }) }; });
// "right next to my face." two faces side by side
sh(W(103) - 0.08, (u, D, gt) => ({ preset: 'zbStreet', nofit: true, minD: 0.4, key: 1.2, expo: 1.3, cam: [STX + 4.52, 0.33, 0.2 - u * 0.1], look: [STX + 4.52, 0.27, -1.6], fov: 46, actors: UND(gt, { zt: 0.05, he: 'terror', hm: 'flat' }) }));
// "Its eyes opened." extreme close on the zombie
sh(W(108) - 0.08, (u, D, gt) => ({ preset: 'zbStreet', nofit: true, minD: 0.3, key: 1.2, expo: 1.3, cam: [STX + 4.95, 0.33, -0.25 - u * 0.08], look: [STX + 4.9, 0.27, -1.6], fov: 44, shake: u < 0.15 ? 0.01 : 0, actors: UND(gt, { zt: 0.05, zb: u < 0.25 ? 1 : 0, ze: 'insane', he: 'terror', hm: 'flat' }) }));
// "It stared right at me," his terrified face
sh(W(111) - 0.08, (u, D, gt) => ({ preset: 'zbStreet', nofit: true, minD: 0.3, key: 1.2, expo: 1.3, cam: [STX + 4.15, 0.33, -0.3 + u * 0.05], look: [STX + 4.15, 0.27, -1.6], fov: 44, actors: UND(gt, { zt: -0.2, zb: 0, ze: 'insane', he: 'terror', hm: 'flat' }) }));
// "and couldn't see me." Max pulls him out the far side
sh(W(116) - 0.1, (u, D, gt) => { const k = Math.min(1, u / 1.0); return { preset: 'zbStreet', nofit: true, minD: 0.5, cam: [STX + 6.8, 0.9, -6.6], look: [STX + 4.4, 0.35, -4.0], fov: 52,
  actors: [A('leoP', STX + 4.15, 0.16, -3.05 - k * 1.8, PR({ expr: 'worried', mouth: 'flat' }), gt, Math.PI, HS), A('zz1', STX + 4.9, 0.17, -3.15, PR({ expr: 'insane', headTurn: 0.05, L: 'down', R: 'up' }), gt, 0, 1.0), A('zmaxP', STX + 4.0, 0, -5.9, { legs: 'kneel', expr: 'stern', L: 'reach', R: 'reach', lean: 0.3 }, gt, 0, MS)] }; });

// ===== LINE 6 =====
// "Then Max's bag ripped." behind Max at the grocery door, cans tumble out
const CANS = (t0, gt, x, z) => { const T = gt - t0; if (T < 0) return []; return Array.from({ length: 9 }, (_, i) => { const tt = Math.max(0, T - i * 0.05), vx = Math.sin(i * 2.1) * 0.9, vz = Math.cos(i * 1.7) * 0.6 - 0.4; let y = 1.05 - 4.9 * tt * tt; let bx = 0; if (y < 0.065) { const tb = tt - Math.sqrt(0.98 / 4.9); y = 0.065 + Math.max(0, 1.4 * tb - 4.9 * tb * tb) ; bx = tb; } return [x + vx * tt * 0.8 + (i % 3 - 1) * 0.1, Math.max(0.065, y), z + vz * tt * 0.8 - 0.25, tt * 7 + i, y < 0.1 ? Math.PI / 2 : tt * 5]; }); };
const RIP = W(122) + 0.1;
sh(W(120) - 0.1, (u, D, gt) => ({ preset: 'zbStreet', nofit: true, minD: 0.5, zb: { dc: CANS(RIP, gt, STX + 22, -5.75) }, cam: [STX + 22.3, 0.85, -7.55], look: [STX + 22, 1.15, -5.6], fov: 52,
  actors: [A('zmaxP', STX + 22, 0.16, -5.6, { speed: 1.4, expr: 'shock' }, gt, 0, MS), A('leoP', STX + 21.0, 0.16, -5.2, { speed: 1.4, expr: 'worried' }, gt, 0, HS)] }));
// "The cans hit the floor. Bang." macro on the sidewalk
sh(W(125) - 0.1, (u, D, gt) => ({ preset: 'zbStreet', nofit: true, minD: 0.4, zb: { dc: CANS(RIP, gt, STX + 22, -5.75) }, cam: [STX + 21.2, 0.3, -7.6], look: [STX + 22, 0.1, -5.9], fov: 48, shake: gt > W(129) && gt < W(129) + 0.25 ? 0.04 : 0, flash: gt > W(129) && gt < W(129) + 0.1 ? 0.3 : 0,
  actors: [A('zmaxP', STX + 22, 0.16, -5.45, { expr: 'shock' }, gt, 2.6, MS)] }));
// "And they came." the suit zombie whips around, roaring
sh(W(130) - 0.08, (u, D, gt) => { const k = Math.min(1, u / 0.35); return { preset: 'zbStreet', nofit: true, minD: 0.5, cam: [STX + 18.6, 1.0, 1.9 - u * 0.4], look: [STX + 18.4, 1.55, 0.2], fov: 50,
  actors: [Z(0, STX + 18.4, 0, 0.2, gt, Math.PI * (1 - k) + 0.2 * k, { expr: 'zombieO', speed: 2 }), Z(2, STX + 16.5, 0, -1.8, gt, 0.6, { expr: 'zombieO', speed: 2 }), Z(4, STX + 20.6, 0, -2.4, gt, -0.4, { speed: 2 }), Z(5, STX + 15, 0, -3, gt, 0.6, { speed: 2 })] }; });
// "We ran." both sprint at camera, the horde behind
sh(W(133) - 0.1, (u, D, gt) => { const x = STX + 20 - u * 6; return { preset: 'zbStreet', nofit: true, cam: [x - 3.6, 1.1, -3.4], look: [x, 1.0, -4.6], fov: 52,
  actors: [A('leoP', x, 0.16, -5.0, { speed: 7, expr: 'terror' }, gt, -Math.PI / 2, HS), A('zmaxP', x - 0.3, 0.16, -4.1, { speed: 7, expr: 'terror' }, gt + 0.3, -Math.PI / 2, MS), ...[0, 1, 2, 3, 4, 5].map((i) => Z(i, x + 2.4 + i * 0.9, 0, -5.6 + (i % 3) * 1.3, gt, -Math.PI / 2, { speed: 5, expr: 'zombieO' }))] }; });
// "A hand grabbed my leg." down the ladder: hero climbing, zombie hand on his leg, Max at the top
sh(W(135) - 0.1, (u, D, gt) => ({ preset: 'zbDusk', nofit: true, minD: 0.5, cam: [R0 + 5.4, 0.9, 23.6], look: [R0 + 5.0, -2.6, 22.75], fov: 56,
  actors: [A('leoP', R0 + 5.0, -2.5, 22.78, { expr: 'terror', L: 'up', R: 'up', step: gt * 4 }, gt, Math.PI, HS), Z(1, R0 + 5.0, -4.3, 22.95, gt, Math.PI, { L: 'up', R: 'up', lean: 0, expr: 'zombieO' }), A('zmax', R0 + 5.0, 0.0, 21.5, { legs: 'kneel', expr: 'terror', L: 'reach', R: 'reach', lean: 0.6 }, gt, 0, MS)] }));
// "I kicked free," side view, the zombie drops away
sh(W(140) - 0.1, (u, D, gt) => ({ preset: 'zbDusk', nofit: true, cam: [R0 + 8.0, -2.4, 24.2], look: [R0 + 5.0, -2.8, 22.8], fov: 54, shake: u < 0.2 ? 0.03 : 0,
  actors: [A('leoP', R0 + 5.0, -2.4 + u * 0.8, 22.78, { expr: 'angry', L: 'up', R: 'up', step: gt * 4 }, gt, Math.PI, HS), Z(1, R0 + 5.0, -4.4 - u * u * 6, 23.1 + u * 0.6, gt, Math.PI, { pitch: -u * 1.2, L: 'up', R: 'up', expr: 'zombieO' })] }));
// "and my head hit the concrete." rolls onto the roof — white flash, then black
sh(W(143) - 0.1, (u, D, gt) => { const bl = Math.min(1, Math.max(0, (gt - W(148) - 0.25) / 0.35)); return { preset: 'zbDusk', nofit: true, minD: 0.5, cam: [R0 + 4.55, 2.5 - u * 0.4, 19.75], look: [R0 + 4.4, 0, 19.7], fov: 52, roll: 20 + u * 25,
  flash: gt > W(146) && gt < W(146) + 0.15 ? 0.9 : 0, expo: 1.05 * (1 - bl),
  actors: [A('leoP', R0 + 4.4, 0.02, 19.0, { lie: true, expr: gt > W(146) ? 'calm' : 'terror', blink: gt > W(146) ? 1 : 0 }, gt, Math.PI, HS)] }; });

// ===== LINE 7 =====
// "Then, beep." the heart monitor
sh(W(149) - 0.05, (u, D, gt) => ({ preset: 'zbHosp', nofit: true, minD: 0.3, cam: [HOX - 1.6 - u * 0.1, 1.5, -1.75], look: [HOX - 1.9, 1.58, -2.55], fov: 44, flash: u < 0.2 ? 0.6 * (1 - u / 0.2) : 0, actors: [] }));
// "White walls." eyes open in the bed
sh(W(151) - 0.08, (u, D, gt) => ({ preset: 'zbHosp', nofit: true, minD: 0.5, cam: [HOX - 0.5, 2.3, 0.55], look: [HOX - 0.6, 0.9, -1.7], fov: 50,
  actors: [A('leo', HOX - 0.6, 0.62, -0.3, { lie: true, expr: 'worried', blink: u < 0.25 ? 1 : 0 }, gt, 0, HS)] }));
// "Flowers." the vase on the side table
sh(W(153) - 0.08, (u, D, gt) => { const a = 0.6 + u * 0.4; return { preset: 'zbHosp', nofit: true, minD: 0.3, cam: [HOX - 1.8 + Math.sin(a) * 1.25, 1.35, -0.3 + Math.cos(a) * 1.25], look: [HOX - 1.8, 1.0, -0.3], fov: 46, actors: [] }; });
// "And next to my bed, crying, was Mom."
sh(W(154) - 0.08, (u, D, gt) => ({ preset: 'zbHosp', nofit: true, minD: 0.5, cam: [HOX - 1.0, 1.45, -0.3 + u * 0.15], look: [HOX + 0.25, 1.5, -1.5], fov: 50,
  actors: [A('zmom', HOX + 0.35, 0, -1.5, { expr: 'cry', L: 'belly', R: 'cheek' }, gt, -Math.PI / 2 + 0.3), A('leo', HOX - 0.6, 0.62, -0.3, { lie: true, expr: 'worried' }, gt, 0, HS)] }));

// ===== LINE 8 =====
// "Mom made pancakes." pancakes big in front, Mom behind smiling
sh(W(162) - 0.1, (u, D, gt) => ({ preset: 'zbHome', nofit: true, minD: 0.5, cam: [KIX + 0.15 - u * 0.1, 1.12, 1.35], look: [KIX, 1.1, -0.3], fov: 48,
  actors: [A('zmom', KIX, 0, -0.75, { expr: 'joy', L: 'out', R: 'wave', talk: true }, gt, 0)] }));
// "Real, hot pancakes." hero eating at the table, happy
sh(W(165) - 0.1, (u, D, gt) => ({ preset: 'zbHome', nofit: true, minD: 0.5, cam: [KIX + 0.25, 1.15, -0.75 + u * 0.1], look: [KIX, 1.05, 0.9], fov: 48,
  actors: [A('leo', KIX, 0.48, 1.25, { legs: 'sit', expr: 'joy', L: [-1.1, 0.2, -0.3], R: [-1.1, -0.2, 0.3], nod: 0.15 * Math.sin(gt * 6) }, gt, Math.PI, HS)] }));
// "Sometimes, far away, I heard Max's voice." on the couch, he turns his head
sh(W(168) - 0.1, (u, D, gt) => ({ preset: 'zbHome', nofit: true, minD: 0.5, cam: [KIX - 2.0 - u * 0.2, 1.05, 1.5], look: [KIX - 2.6, 0.95, 3.2], fov: 50,
  actors: [A('leo', KIX - 2.6, 0.64, 3.25, { legs: 'sit', expr: 'worried', headTurn: Math.min(0.7, u * 0.5) }, gt, Math.PI, HS)] }));
// "Mom said that was normal." Mom's hand on his shoulder
sh(W(175) - 0.1, (u, D, gt) => ({ preset: 'zbHome', nofit: true, cam: [KIX + 0.6, 1.35, 3.6 - u * 0.2], look: [KIX + 0.6, 1.3, 1.5], fov: 50,
  actors: [A('zmom', KIX + 1.1, 0, 1.6, { expr: 'smile', L: [-1.5, 0.6, -0.4], talk: true }, gt, -Math.PI / 2 + 0.3), A('leo', KIX + 0.2, 0, 1.6, { expr: 'calm' }, gt, Math.PI / 2 - 0.3, HS)] }));

// ===== LINE 9 =====
const PARTY = (gt) => [A('zmom', R0 + 1.4, 0, -2.9, { expr: 'joy', L: 'wave', R: 'out' }, gt, -0.6), A('zmax', R0 - 1.6, 0, -1.2, { expr: 'joy', L: 'wave' }, gt, 0.7, MS), A('zs1', R0 + 2.4, 0, -0.2, { expr: 'joy', R: 'wave' }, gt + 1, -0.9), A('zs2', R0 - 2.6, 0, -3.6, { expr: 'joy', L: 'up' }, gt + 2, 0.5), A('zs3', R0 + 3.2, 0, -4.4, { expr: 'joy', R: 'up' }, gt + 3, -0.6)];
// "On my birthday," wide party on the roof, giant cake
sh(W(180) - 0.1, (u, D, gt) => ({ preset: 'zbParty', zb: { party: 1 }, nofit: true, cam: [R0 - 4.2 + u * 0.8, 3.6 - u * 0.4, 3.2], look: [R0, 1.0, -2.2], fov: 50, shadowExt: 12,
  actors: [A('leo', R0, 0.3, -3.3, { expr: 'joy', L: 'up', R: 'up' }, gt, 0, HS), ...PARTY(gt)] }));
// "I blew out the candles,"
sh(W(184) - 0.1, (u, D, gt) => ({ preset: 'zbParty', zb: { party: 1, blown: gt > W(187) }, nofit: true, minD: 0.5, cam: [R0 + 0.35, 2.15, -0.1 - u * 0.1], look: [R0, 1.8, -2.8], fov: 48,
  actors: [A('leo', R0, 0.62, -3.25, { expr: 'joy', mouth: gt < W(187) ? 'o' : 'grin', lean: 0.15 }, gt, 0, HS), A('zmom', R0 + 1.4, 0, -2.9, { expr: 'joy', L: 'wave' }, gt, -0.6)] }));
// "and the sky cracked open," look up: a crack tears the blue sky
sh(W(188) - 0.05, (u, D, gt) => ({ preset: 'zbParty', zb: { party: 1, blown: 1, crack: Math.min(0.5, u * 0.4), crackUp: 0 }, nofit: true, cam: [R0, 1.6, 3], look: [R0 - 8, 30, -40], fov: 56, shake: 0.02, actors: [] }));
// "like paper." the sky tears wide, smoke and fire, buildings burning
sh(W(193) - 0.05, (u, D, gt) => ({ preset: 'zbCrack', zb: { party: 1, blown: 1, crack: 0.55 + u * 0.4, crackUp: 120 }, nofit: true, cam: [R0 + 3, 2.0, 8], look: [R0 - 6, 14, -60], fov: 58, shake: 0.03, shadowExt: 20,
  actors: [A('leo', R0, 0.3, -3.3, { expr: 'terror', L: 'out', R: 'out' }, gt, 0.2, HS)] }));
// "Mom looked at me with tears in her eyes."
sh(W(195) - 0.1, (u, D, gt) => ({ preset: 'zbCrack', zb: { party: 1, blown: 1, crack: 1, crackUp: 120 }, nofit: true, minD: 0.5, cam: [R0 + 0.6, 1.6, -1.3 - u * 0.1], look: [R0 + 1.4, 1.6, -2.9], fov: 46,
  actors: [A('zmom', R0 + 1.4, 0, -2.9, { expr: 'cry' }, gt, -0.45)] }));
// "Then her face cracked too."
sh(W(204) - 0.08, (u, D, gt) => { const k = Math.min(1, u / 0.6); return { preset: 'zbCrack', zb: { party: 1, blown: 1, crack: 1, crackUp: 120, fcrack: { p: [R0 + 1.3, 1.72, -2.68], s: 0.42, k } }, nofit: true, minD: 0.4, cam: [R0 + 0.95, 1.7, -1.8], look: [R0 + 1.4, 1.68, -2.9], fov: 44, shake: 0.015,
  actors: [A('zmom', R0 + 1.4, 0, -2.9, { expr: 'cry' }, gt, -0.45)] }; });

// ===== LINE 10-12 =====
// "I woke up on the cold roof." top-down, night
sh(W(209) - 0.1, (u, D, gt) => ({ preset: 'zbNight', nofit: true, minD: 0.5, cam: [R0 + 6.2, 2.4 - u * 0.2, 12.4], look: [R0 + 6, 0, 12.1], fov: 52, roll: -10,
  actors: [A('leo', R0 + 6, 0.02, 12.9, { lie: true, expr: 'shock', blink: u < 0.3 ? 1 : 0 }, gt, 0, HS)] }));
// "Max was shaking me."
sh(W(216) - 0.1, (u, D, gt) => ({ preset: 'zbNight', nofit: true, cam: [R0 + 5.0, 1.6, 14.6], look: [R0 + 6.3, 0.4, 12.4], fov: 52,
  actors: [A('leo', R0 + 6, 0.02, 12.9, { lie: true, expr: 'shock' }, gt, 0, HS), A('zmax', R0 + 6.75, 0, 12.0, { legs: 'kneel', expr: 'worried', L: 'reach', R: 'reach', lean: 0.45 + Math.sin(gt * 18) * 0.08, twist: Math.sin(gt * 18) * 0.08 }, gt, -1.6, MS)] }));
// ME: "How long was I out?"
sh(W(220) - 0.1, (u, D, gt) => ({ preset: 'zbNight', nofit: true, minD: 0.5, cam: [R0 + 5.2, 1.1, 14.0], look: [R0 + 6.2, 0.8, 12.4], fov: 50,
  actors: [A('leo', R0 + 6, 0.08, 12.6, { legs: 'sit', expr: 'worried', talk: true, L: 'head' }, gt, 0.9, HS), A('zmax', R0 + 6.75, 0, 12.0, { legs: 'kneel', expr: 'worried', L: 'reach' }, gt, -1.3, MS)] }));
// MAX: "Two minutes."
sh(W(225) - 0.1, (u, D, gt) => ({ preset: 'zbNight', nofit: true, minD: 0.5, cam: [R0 + 5.4, 1.0, 12.9], look: [R0 + 6.75, 0.95, 12.0], fov: 46,
  actors: [A('zmax', R0 + 6.75, 0, 12.0, { legs: 'kneel', expr: 'stern', talk: true }, gt, -1.3, MS)] }));

// ===== LINE 13 =====
// "Mom was right." the horde groaning below, high crane
sh(W(227) - 0.1, (u, D, gt) => ({ preset: 'zbNight', nofit: true, cam: [STX - 6, 6.5 - u * 0.6, 7.5], look: [STX + 1, 0.5, -0.5], fov: 52, shadowExt: 24, actors: crowd(gt, 26, { L: 'up', R: 'up', expr: 'zombieO' }) }));
// "Zombies aren't real." zombie cop close
sh(W(230) - 0.05, (u, D, gt) => ({ preset: 'zbNight', nofit: true, minD: 0.5, cam: [STX - 1.7, 1.25, 4.6 - u * 0.2], look: [STX - 2, 1.6, 3.2], fov: 48, actors: [Z(1, STX - 2, 0, 3.2, gt, 0.2, { expr: 'zombieO', L: 'up', R: 'up' })] }));
// "I never woke up." top-down in the hospital bed, eyes closed (match cut)
sh(W(233) - 0.1, (u, D, gt) => ({ preset: 'zbHosp', nofit: true, minD: 0.5, cam: [HOX - 0.45, 3.15, -1.25], look: [HOX - 0.6, 0.8, -1.35], fov: 50, roll: -10 + u * 3,
  actors: [A('leo', HOX - 0.6, 0.62, -0.3, { lie: true, expr: 'calm', blink: 1 }, gt, 0, HS)] }));
// "I'm still lying in a hospital bed somewhere," monitor beeping beside him
sh(W(237) - 0.1, (u, D, gt) => ({ preset: 'zbHosp', nofit: true, cam: [HOX + 0.4, 1.7 + u * 0.15, 0.9], look: [HOX - 1.1, 1.0, -1.9], fov: 52,
  actors: [A('leo', HOX - 0.6, 0.62, -0.3, { lie: true, expr: 'calm', blink: 1 }, gt, 0, HS)] }));
// "and Mom is still waiting for me to wake up." slow pull-out, Mom crying in the chair
sh(W(245) - 0.1, (u, D, gt) => ({ preset: 'zbHosp', nofit: true, cam: [HOX - 2.4 - u * 0.25, 2.0 + u * 0.12, 2.6 + u * 0.25], look: [HOX + 0.3, 0.9, -0.8], fov: 54,
  actors: [A('leo', HOX - 0.6, 0.62, -0.3, { lie: true, expr: 'calm', blink: 1 }, gt, 0, HS), A('zmom', HOX + 1.6, 0.5, 0.9, { legs: 'sit', expr: 'cry', L: 'belly', R: 'belly', nod: 0.2 }, gt, -2.4)] }));
