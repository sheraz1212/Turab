const txt = (g, s, x, y, size, col, font = 'Arial Black', align = 'center') => { g.font = `900 ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); };

// ===================== CHALK + VALVE (71.2 s) =====================
const TX0 = 10000, HX = TX0 - 20.4, OFFX = TX0 - 22.4, HOLE = { x: TX0 - 20.4, y: 10.1 }, GARX = TX0 + 34.4, SGX = TX0 - 17.0;
const sed = (name, x, o = {}) => ({ name, x, z: 3.4, ...o });
const ROW = (o = {}, g = {}) => [sed('hero', HX, o), sed('green', HX - 6.6, g), sed('cream', HX + 6.6), sed('wine', HX - 13.2), sed('black', HX + 13.2), sed('silver', HX + 3, { z: -3.4, ry: Math.PI })];
const MAN = (x, z, o, t, extra = {}) => J('commuter', x, extra.y ?? 0.18, z, o, extra.props || [], t, extra);
const WRD = (x, z, o, t, extra = {}) => J('warden', x, extra.y ?? 0.18, z, o, extra.props || [], t, extra);
const COW = (o, t) => J('cowork', HOLE.x, 0, 11.1, { glasses: true, ...o }, [{ kind: 'coffee', hand: 1 }], t, { y: HOLE.y - 2.25, crop: true, s: 1.15 });
const RW = HX - 1.55, FW = HX + 1.62, WZ = 4.26; // hero rear / front wheel x, outer wheel face z
// --- HUDs ---
const notePage = (prog, hi, t, up = 0.0, s = 0.5) => hud((p) => { const g = p.g, k = eo(t * 5); g.save(); g.translate(300, 960); g.scale(k, k); g.rotate(-0.03); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(-250, -900, 510, 900); g.fillStyle = '#fbf8ee'; g.fillRect(-260, -910, 510, 900);
  g.fillStyle = '#8a8e98'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(-230 + i * 35, -910, 9, 0, 7); g.fill(); } g.strokeStyle = '#b8c8e0'; g.lineWidth = 2; for (let y = -820; y < -20; y += 36) { g.beginPath(); g.moveTo(-250, y); g.lineTo(240, y); g.stroke(); } g.strokeStyle = '#e88a9a'; g.beginPath(); g.moveTo(-190, -900); g.lineTo(-190, -10); g.stroke();
  g.font = '900 54px Courier New'; g.textAlign = 'center'; g.fillStyle = '#1a1a20'; g.fillText('VCT 108', 0, -840); g.lineWidth = 3; g.beginPath(); g.moveTo(-120, -825); g.lineTo(120, -825); g.stroke();
  const clockAt = (cx, cy, a, lab, glowOn) => { if (glowOn) { g.fillStyle = 'rgba(255,170,60,.35)'; g.beginPath(); g.arc(cx, cy, 86, 0, 7); g.fill(); } g.strokeStyle = glowOn ? '#e8761a' : '#1a1a20'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, 70, 0, 7); g.stroke(); for (let q = 0; q < 12; q++) { const b = q / 12 * Math.PI * 2; g.fillStyle = g.strokeStyle; g.fillRect(cx + Math.cos(b) * 60 - 2, cy + Math.sin(b) * 60 - 2, 4, 4); } g.lineWidth = 7; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * 52, cy - Math.cos(a) * 52); g.stroke(); g.font = 'bold 26px Arial'; g.fillText(lab, cx, cy + 104); };
  clockAt(-90, -680, 0.7, 'FRONT', hi === 1 || hi === 3); clockAt(130, -680, 2.4, 'BACK', hi === 2 || hi === 3);
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI']; g.textAlign = 'left'; g.font = 'bold 30px Courier New'; for (let d = 0; d < 5; d++) { const y = -500 + d * 98; if (prog <= d) break; if (hi === 4) { g.fillStyle = 'rgba(255,170,60,.45)'; g.fillRect(-250, y - 30, 490, 90); } g.fillStyle = '#1a1a20'; g.fillText(days[d], -230, y); for (let r = 0; r < 2; r++) { g.fillStyle = '#2a3ab8'; g.fillText(['10:00', '12:00'][r] + '   2   7', -110, y + r * 36); } } g.restore(); }, up, s);
const fridayCard = (t) => hud((p) => { const g = p.g, k = eo(t * 4); g.save(); g.translate(300, 880); g.scale(k, k); g.fillStyle = '#2a2a30'; g.fillRect(-230, -400, 460, 40); for (let i = 0; i < 6; i++) { g.fillStyle = '#c8ccd4'; g.beginPath(); g.arc(-180 + i * 72, -380, 12, 0, 7); g.fill(); } g.fillStyle = '#fbfaf4'; g.fillRect(-230, -360, 460, 400); g.fillStyle = '#c8141e'; g.fillRect(-230, -360, 460, 110); txt(g, 'NOVEMBER', 0, -300, 44, '#ffffff'); txt(g, 'FRIDAY', 0, -150, 92, '#1a1a20'); txt(g, '17', 0, -20, 120, '#c8141e'); g.restore(); }, -0.2, 0.42);
const clockRing = (t, up = 0.05) => hud((p) => { const g = p.g; g.save(); g.translate(300, 760); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 8; g.beginPath(); g.arc(0, -180, 250, 0, 7); g.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; g.lineWidth = k % 3 ? 6 : 12; g.beginPath(); g.moveTo(Math.cos(a) * 230, -180 + Math.sin(a) * 230); g.lineTo(Math.cos(a) * 270, -180 + Math.sin(a) * 270); g.stroke(); } g.restore(); }, up, 0.34);
const chk = (t, up = 0.1) => check(true, t, up);
// ======== HOOK "This man got five parking tickets in one week..." — tickets slap onto the windshield one by one
shot(0.0, (t, d) => { const n = Math.min(5, 1 + Math.floor(t / 0.36)), ph = (t % 0.36); return { preset: 'town', sedans: ROW({ tickets: n }), cam: push(t, d, [HX + 2.6, 2.2, 3.1], [HX + 2.0, 1.85, 3.1]), look: [HX + 1.0, 1.15, 3.1], fov: 48, minD: 0.3, shake: ph < 0.08 ? 0.05 : 0, flash: ph < 0.05 ? 0.25 : 0, actors: [popA(String(n), ph, 0.3, RED)] }; });
// "and there was never a single chalk mark on his car." — orbit macro of a spotless tyre, valve glints
shot(2.4, (t, d) => { const a = -0.5 + t * 0.25; return { preset: 'town', sedans: ROW({ chalk: 0, glow: 2 }), cam: [RW + Math.sin(a) * 1.5, 0.5, WZ + Math.cos(a) * 1.5], look: [RW, 0.42, WZ - 0.1], fov: 48, minD: 0.3, actors: [popA('NO CHALK?', t - 0.3, 0.3, ['#fff6a0', '#ffd21a', '#e88a00'])] }; });
// ======== "Every two hours," — wall clock, hands sweep 12 → 2
shot(4.9, (t, d) => ({ preset: 'town', clock: 12 + Math.min(2, t * 2.2), cam: push(t, d, [OFFX - 4.6, 9.55, 7.6], [OFFX - 4.6, 9.55, 7.9]), look: [OFFX - 4.6, 9.5, 10], fov: 42, actors: [] }));
// "he sprinted out of his office," — out of the OFFICES door, running to the car
shot(6.2, (t, d) => ({ preset: 'town', sedans: ROW({ chalk: 1 }), cam: push(t, d, [HX + 3.2, 1.7, 3.2], [HX + 2.8, 1.7, 3.6]), look: [HX + 0.2, 1.5, 8], fov: 54, actors: [MAN(HX + 0.2 - t * 0.4, 9.4 - t * 2.4, { expr: 'nervous', sweat: 2, L: 'up', R: { a: 70, e: 60 }, step: t * 6, stride: 18 }, t)] }));
// "just to rub the chalk off his tire." — low close side: crouched, rag on the tyre, chalk fades
shot(7.7, (t, d) => ({ preset: 'town', sedans: ROW({ chalk: Math.max(0, 1 - t / 1.2) }), cam: push(t, d, [RW + 0.9, 0.85, 7.6], [RW + 0.8, 0.8, 7.2]), look: [RW - 0.4, 0.6, 4.4], fov: 46, minD: 0.4, actors: [MAN(RW - 0.85, 4.85, { expr: t < 0.6 ? 'stern' : t < 1.2 ? 'nervous' : 'smug', sweat: t > 0.5 && t < 1.2 ? 1 : 0, L: 'hip', R: { to: [180 + Math.sin(t * 16) * 30, 700] } }, t, { y: -0.65, crop: true, props: [{ kind: 'rag', hand: 1 }] })] }));
// ======== "Downtown, you could only park for two hours." — push into the 2 HOUR sign
shot(9.7, (t, d) => ({ preset: 'town', sedans: ROW(), cam: push(t, d, [SGX - 0.2, 2.6, 1.6], [SGX - 0.05, 2.85, 4.7]), look: [SGX, 2.85, 5.75], fov: 50, minD: 0.3, actors: [] }));
// ======== "So the parking warden marked every tire with chalk." — she walks the row, pole touches the green car's tyre
shot(12.1, (t, d) => { const wx = HX - 6.6 - 1.55 + 0.9 - Math.max(0, 0.9 - t) * 2; return { preset: 'town', sedans: ROW({}, { chalk: t > 1.2 ? 1 : 0 }), cam: push(t, d, [wx + 3.8, 1.6, 9.2], [wx + 3.2, 1.6, 8.8]), look: [wx - 0.6, 1.0, 5.0], fov: 52, actors: [WRD(wx, 5.9, { expr: 'stern', L: 'hip', R: t > 0.9 ? { to: [120, 560] } : 'hang', step: t < 0.9 ? t * 3 : 0, stride: t < 0.9 ? 10 : 0 }, t, { props: [{ kind: 'chalkpole', hand: 1 }] })] }; });
shot(14.0, (t, d) => ({ preset: 'town', sedans: ROW({}, { chalk: Math.min(1, t * 2) }), cam: push(t, d, [HX - 6.6 - 1.55 + 0.9, 0.55, 5.3], [HX - 6.6 - 1.55 + 0.8, 0.52, 5.1]), look: [HX - 6.6 - 1.55, 0.6, 4.2], fov: 46, minD: 0.3, actors: [popA('CHALK', t - 0.4, 0.3)] }));
// ======== "Still chalked when she came back?" — clock jumps two hours
shot(15.0, (t, d) => ({ preset: 'town', clock: 10 + Math.min(2, t * 2.2), cam: push(t, d, [OFFX - 4.6, 9.55, 7.4], [OFFX - 4.6, 9.55, 7.8]), look: [OFFX - 4.6, 9.5, 10], fov: 44, actors: [popA('+2 HOURS', t - 0.3, -0.65, RED)] }));
// ======== "Ticket." — ticket slapped under the green car's wiper
shot(16.4, (t, d) => ({ preset: 'town', sedans: ROW({}, { chalk: 1, tickets: t > 0.4 ? 1 : 0 }), cam: push(t, d, [HX - 6.6 + 2.0, 2.4, 5.6], [HX - 6.6 + 1.8, 2.2, 5.3]), look: [HX - 6.6 + 1.0, 1.15, 3.2], fov: 50, actors: [WRD(HX - 6.6 + 1.0, 5.2, { expr: 'smug', L: 'hip', R: { a: 120, e: 40 } }, t, { crop: true }), ...(t > 0.4 ? [popA('TICKET!', t - 0.4, -0.65, RED)] : [])] }));
// ======== "But not him." — low angle: he struts out, smug, rag in hand
shot(17.5, (t, d) => ({ preset: 'town', sedans: ROW({ chalk: 1 }), cam: push(t, d, [HX - 1.2, 0.9, 6.4], [HX - 1.0, 0.9, 6.7]), look: [HX + 0.2, 1.9, 9.0], fov: 54, actors: [MAN(HX + 0.2, 8.6 - t * 0.6, { expr: 'smug', L: 'hip', R: { a: 60, e: 70 }, step: t * 3, stride: 10 }, t, { props: [{ kind: 'rag', hand: 1 }] })] }));
// ======== "One quick wipe," — macro: rag sweeps, chalk vanishes
shot(18.5, (t, d) => ({ preset: 'town', sedans: ROW({ chalk: Math.max(0, 1 - t / 0.5) }), cam: [RW + 0.5, 0.7, 6.4], look: [RW - 0.3, 0.55, 4.3], fov: 46, minD: 0.3, actors: [MAN(RW - 0.8, 4.85, { expr: 'smug', L: 'hip', R: { to: [200 + Math.sin(t * 20) * 50, 640] } }, t, { y: -0.75, crop: true, props: [{ kind: 'rag', hand: 1 }] })] }));
// "and his car looked like it just arrived." — wide, spotless car, sparkle
shot(19.5, (t, d) => ({ preset: 'town', sedans: ROW({ chalk: 0, glow: 2 }), cam: push(t, d, [HX + 5.5, 1.8, -1.4], [HX + 4.8, 1.7, -1.0]), look: [HX - 0.5, 0.9, 3.4], fov: 52, actors: [popA('CLEAN', t - 0.4, -0.5, GRN)] }));
// "Free parking, all day." — back into the office, wink + thumbs
shot(21.5, (t, d) => ({ preset: 'town', sedans: ROW(), cam: push(t, d, [HX - 0.6, 1.75, 6.5], [HX - 0.6, 1.72, 6.9]), look: [HX - 0.5, 1.65, 10], fov: 46, actors: [MAN(HX - 0.4, 8.6, { expr: 'wink', L: 'hip', R: 'thumb' }, t), popA('FREE PARKING', t - 0.3, 0.28, GRN)] }));
// ======== "His coworker watched from the window upstairs." — crane up to the window
shot(23.3, (t, d) => ({ preset: 'town', sedans: ROW(), cam: push(t, d, [HOLE.x + 0.3, 2.0, 4.0], [HOLE.x + 0.1, 9.4, 6.6]), look: [HOLE.x, 4.0 + ez(t / d) * 5.7, 10.6], fov: 52, actors: [COW({ expr: 'squint', L: 'hang', R: { a: 70, e: 80 } }, t)] }));
shot(24.6, (t, d) => ({ preset: 'town', sedans: ROW({ chalk: Math.max(0, 1 - t / 0.8) }), cam: [HOLE.x + 0.2, 9.6, 10.2], look: [RW + 0.3, 0.4, 4.6], fov: 40, actors: [MAN(RW - 0.85, 4.85, { expr: 'stern', L: 'hip', R: { to: [180 + Math.sin(t * 16) * 30, 700] } }, t, { y: -0.65, crop: true, props: [{ kind: 'rag', hand: 1 }] })] }));
// ======== "Isn't that a lot of running?" — coworker close behind the sill, talking
shot(25.9, (t, d) => ({ preset: 'town', cam: push(t, d, [HOLE.x, 9.6, 8.6], [HOLE.x, 9.6, 8.9]), look: [HOLE.x, 9.55, 11], fov: 44, actors: [COW({ expr: 'squint', talk: true, L: 'hang', R: { a: 70, e: 80 } }, t), bub('SO MUCH RUNNING?', t - 0.1, HOLE.x - 0.4, 11.3, 11.0, 0.55)] }));
// ======== "He just winked." — street, looking up, taps his nose and winks
shot(27.4, (t, d) => ({ preset: 'town', sedans: ROW(), cam: push(t, d, [HX + 0.1, 1.35, 6.9], [HX + 0.1, 1.35, 7.1]), look: [HX - 0.1, 2.0, 9.2], fov: 46, actors: [MAN(HX - 0.1, 8.6, { expr: 'wink', L: 'hip', R: 'cheek', headTilt: -6 }, t)] }));
// ======== "Then one morning, the warden stopped using chalk." — long lens down the sidewalk, no pole
shot(28.7, (t, d) => ({ preset: 'town', sedans: ROW(), cam: [HX + 16, 1.7, 7.2], look: [HX, 1.2, 6.0], fov: 30, actors: [WRD(HX + 6 - t * 1.6, 6.6, { expr: 'calm', L: 'hip', R: 'hang', step: t * 3, stride: 10 }, t, { props: [{ kind: 'note', hand: 1 }] })] }));
// "She just crouched by his wheel..." — crouched beside the front wheel, looking at the rim
shot(31.3, (t, d) => ({ preset: 'town', sedans: ROW({ glow: 0 }), cam: push(t, d, [FW + 0.3, 0.95, 7.6], [FW + 0.2, 0.9, 7.2]), look: [FW + 0.6, 0.6, 4.4], fov: 48, minD: 0.4, actors: [WRD(FW + 1.0, 4.85, { expr: 'squint', L: { to: [130, 600] }, R: 'hip' }, t, { y: -0.7, crop: true, props: [{ kind: 'note', hand: 1 }] })] }));
// "and wrote something in a little notebook." — top-down macro, she sketches a clock face
shot(33.0, (t, d) => ({ preset: 'town', sedans: ROW(), cam: [FW + 0.9, 3.0, 5.2], look: [FW + 0.9, 0.2, 5.0], fov: 46, actors: [notePage(Math.min(2, t), 1, 1, -0.55, 0.52)] }));
// ======== "He didn't care. No chalk, no ticket." — he checks the windshield, laughs; warden walks off
shot(35.0, (t, d) => ({ preset: 'town', sedans: ROW(), cam: push(t, d, [HX + 2.0, 1.75, 9.4], [HX + 1.8, 1.75, 9.0]), look: [HX + 0.4, 1.4, 4.0], fov: 52, actors: [MAN(HX + 0.4, 5.6, { expr: t < 1 ? 'smile' : 'laugh', L: 'hip', R: 'thumb' }, t, { y: 0.0 }), ...(t > 0.9 ? [chk(t - 0.9, 0.3)] : [])] }));
// ======== "He even polished his hubcaps." — crouched, polishing, hubcap sparkles
shot(37.6, (t, d) => ({ preset: 'town', sedans: ROW({ glow: 0 }), cam: push(t, d, [FW + 0.3, 0.8, 7.4], [FW + 0.25, 0.78, 7.0]), look: [FW + 0.55, 0.55, 4.4], fov: 46, minD: 0.4, actors: [MAN(FW + 1.0, 4.85, { expr: 'joy', L: 'hip', R: { to: [170 + Math.sin(t * 14) * 40, 680] } }, t, { y: -0.7, crop: true, props: [{ kind: 'rag', hand: 1 }] }), popA('SHINE', t - 0.5, -0.6)] }));
// ======== "Then came Friday." — golden hour, FRIDAY calendar
shot(39.5, (t, d) => ({ preset: 'towngold', sedans: ROW(), cam: push(t, d, [HX - 4, 2.4, -2], [HX - 3.4, 2.4, -1.6]), look: [HX, 1.6, 4], fov: 52, actors: [fridayCard(t)] }));
// "Five tickets under his wiper." — she tucks the fifth ticket in, over the windshield
shot(40.7, (t, d) => ({ preset: 'towngold', sedans: ROW({ tickets: t > 0.6 ? 5 : 4 }), cam: push(t, d, [HX + 3.2, 2.0, 7.6], [HX + 3.0, 1.9, 7.2]), look: [HX + 1.0, 1.3, 3.6], fov: 50, actors: [WRD(HX + 1.2, 5.3, { expr: 'smug', L: 'hip', R: { a: 125, e: 40 } }, t, { crop: true })] }));
// "One for every day." — macro on the fan of tickets MON-FRI
shot(42.4, (t, d) => ({ preset: 'towngold', sedans: ROW({ tickets: 5 }), cam: push(t, d, [HX + 2.2, 1.85, 3.1], [HX + 2.0, 1.75, 3.1]), look: [HX + 1.0, 1.15, 3.1], fov: 44, minD: 0.3, actors: [] }));
// ======== office door: he comes out, frozen
shot(43.5, (t, d) => ({ preset: 'towngold', sedans: ROW({ tickets: 5 }), cam: push(t, d, [HX + 0.1, 1.75, 6.4], [HX + 0.1, 1.75, 6.8]), look: [HX + 0.1, 1.65, 10], fov: 46, actors: [MAN(HX + 0.1, 9.0, { expr: 'shock', L: 'cheek', R: 'cheek' }, t)] }));
// "There's no chalk on it!" he shouted. — rage, tickets in hand, warden calm
shot(44.1, (t, d) => ({ preset: 'towngold', sedans: ROW({ tickets: 0 }), cam: push(t, d, [HX - 0.2, 1.75, 9.8], [HX - 0.2, 1.75, 9.4]), look: [HX - 0.2, 1.5, 5.0], fov: 52, actors: [MAN(HX - 1.0, 6.2, { expr: 'rage', flush: true, L: 'fist', R: { a: 110, e: 40 }, talk: true }, t, { props: [{ kind: 'tix', hand: 1 }] }), WRD(HX + 0.6, 6.4, { expr: 'calm', L: 'hip', R: 'hang' }, t, { props: [{ kind: 'note', hand: 1 }] })] }));
// "I know," she said, — warden close, sly smile
shot(46.3, (t, d) => ({ preset: 'towngold', cam: push(t, d, [HX + 0.6, 1.8, 9.2], [HX + 0.6, 1.78, 8.9]), look: [HX + 0.6, 1.7, 6.4], fov: 46, actors: [WRD(HX + 0.6, 6.4, { expr: 'smug', L: 'hip', R: { a: 70, e: 60 } }, t, { props: [{ kind: 'note', hand: 1 }] })] }));
// "and turned her notebook around." — two-shot, notebook held up toward him
shot(47.7, (t, d) => ({ preset: 'towngold', sedans: ROW(), cam: push(t, d, [HX - 1.6, 1.75, 9.6], [HX - 1.4, 1.75, 9.2]), look: [HX + 0.2, 1.5, 5.4], fov: 52, actors: [MAN(HX - 1.0, 6.2, { expr: 'shock', L: 'hang', R: { a: 80, e: 40 } }, t, { props: [{ kind: 'tix', hand: 1 }] }), WRD(HX + 0.7, 6.4, { expr: 'smug', L: 'hip', R: { a: 120, e: 10 } }, t, { props: [{ kind: 'note', hand: 1 }] })] }));
// ======== "Every page was full of tiny clock faces." — notebook page fills the screen, rows reveal
shot(49.3, (t, d) => ({ preset: 'towngold', cam: [HX, 3.0, 5.0], look: [HX, 0.2, 5.1], fov: 46, actors: [notePage(Math.min(5, 1 + t * 2.5), 4, 1, -0.55, 0.52)] }));
// "One for each wheel." — front and back clocks glow in turn
shot(51.6, (t, d) => ({ preset: 'towngold', cam: [HX, 3.0, 5.0], look: [HX, 0.2, 5.1], fov: 46, actors: [notePage(5, t < 0.4 ? 1 : t < 0.8 ? 2 : 3, 1, -0.55, 0.52)] }));
// ======== "You see, every tire has a little air valve on the rim." — wheel macro, valve glows
shot(52.9, (t, d) => ({ preset: 'town', sedans: ROW({ glow: 0 }), cam: push(t, d, [FW + 0.1, 0.5, 6.0], [FW + 0.05, 0.45, 5.7]), look: [FW, 0.42, 4.3], fov: 44, minD: 0.3, actors: [popA('AIR VALVE', t - 0.8, 0.3)] }));
// "When the car sits still, that valve sits still, like the hand of a stopped clock." — clock ring around the wheel
shot(56.0, (t, d) => ({ preset: 'town', sedans: ROW({ glow: 0 }), cam: push(t, d, [FW, 0.42, 6.0], [FW, 0.42, 5.85]), look: [FW, 0.4, 4.3], fov: 46, minD: 0.3, actors: [...(t > 1.4 ? [clockRing(t - 1.4, 0.06)] : []), popA('STOPPED', t - 2.2, 0.3, RED)] }));
// ======== "Drive away, and it spins to a brand new spot." — side low, the green car pulls out, its valves whirl
shot(60.4, (t, d) => { const x = HX - 6.6 + t * t * 2.2; return { preset: 'town', sedans: [sed('hero', HX), sed('green', x, { spin: t * t * 6, glow: 2 }), sed('wine', HX - 13.2)], cam: push(t, d, [HX - 4.6, 0.7, 8.8], [HX - 3.6, 0.7, 8.6]), look: [x - 1, 0.6, 3.4], fov: 50, actors: [] }; });
// ======== "So she just wrote down where the valve was pointing." — notebook held right next to the wheel
shot(63.0, (t, d) => ({ preset: 'town', sedans: ROW({ glow: 0 }), cam: push(t, d, [FW + 0.3, 0.85, 7.4], [FW + 0.25, 0.82, 7.0]), look: [FW + 0.55, 0.55, 4.4], fov: 46, minD: 0.4, actors: [WRD(FW + 1.0, 4.85, { expr: 'smug', L: 'hip', R: { a: 70, e: 70 } }, t, { y: -0.7, crop: true, props: [{ kind: 'note', hand: 1 }] })] }));
// "If it never moved, neither did the car." — same spot: tick
shot(65.3, (t, d) => ({ preset: 'town', sedans: ROW({ glow: 0 }), cam: [FW, 0.42, 5.85], look: [FW, 0.4, 4.3], fov: 46, minD: 0.3, actors: [clockRing(1, 0.06), ...(t > 0.6 ? [popA('SAME SPOT', t - 0.6, 0.3, GRN)] : [])] }));
// ======== "He spent all week wiping off chalk..." — on the curb, defeated, tickets in hand
shot(67.6, (t, d) => ({ preset: 'towngold', sedans: ROW(), cam: push(t, d, [HX - 2.6, 0.9, 7.6], [HX - 2.5, 0.9, 7.2]), look: [HX - 1.6, 0.8, 4.8], fov: 48, actors: [MAN(HX - 1.6, 5.6, { expr: 'sad', L: 'hang', R: { a: 40, e: 60 } }, t, { y: -0.35, crop: true, props: [{ kind: 'tix', hand: 1 }] })] }));
// "and his own wheel told on him." — coworker laughs upstairs, then the valve glows one last time
shot(69.4, (t, d) => ({ preset: 'towngold', sedans: ROW({ glow: 2 }), cam: push(t, d, [HOLE.x, 9.6, 8.6], [HOLE.x, 9.6, 8.9]), look: [HOLE.x, 9.55, 11], fov: 44, actors: [COW({ expr: 'laugh', tears: true, L: 'belly', R: { a: 70, e: 80 } }, t)] }));
