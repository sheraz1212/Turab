// THE CORRUPTION — shots copied from the reference beat by beat; smooth eased camera moves, no handheld jitter
const QX = 230000, IN = QX + 400;
const W = (i) => WTS[Math.min(i, WTS.length - 1)];
const A = (who, x, y, z, o, gt, yaw, s = 1) => B3(who, QX + x, y, z, o, gt, { yaw, s });
const sh = (t0, fn) => shot(t0, (u, D) => { const S = fn(u, D, t0 + u); S.handheld = 0; return S; });
const ease = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const LQ = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const X = (p) => [QX + p[0], p[1], p[2]];
// eased dolly from c0/l0 to c1/l1 over the shot (positions in town-local x)
const mv = (u, D, c0, c1, l0, l1) => { const k = ease(u / D); return { cam: X(LQ(c0, c1, k)), look: X(LQ(l0, l1, k)) }; };
const lip = (gt) => { const v = LIP[Math.round(gt * 30)]; return v === 2 ? 'O' : v === 1 ? 'o' : undefined; };
const clamp = (v) => Math.max(0, Math.min(1, v));
const cqStairF = (k) => { const a = k * 0.42; return [540 + Math.cos(a) * 1.5, k * 0.24 + 0.04, Math.sin(a) * 1.5, a]; };
const KIDS = ['ckR', 'ckG', 'ckP', 'ckB', 'ckY'];
const BY = (z) => -0.9 + (z + 36) * 0.08; // beach height at z

// ===== L1 "A parasite is corrupting our town." — goo monster mouth behind Leo on the cobbles, dusk
sh(0, (u, D, gt) => ({ preset: 'cqDusk', nofit: true, ...mv(u, D, [0.4, 1.15, 15.2], [0.2, 1.25, 14.2], [0, 1.9, 8], [0, 1.9, 8]), fov: 52, cq: { gst: 0.12, mon: [[0, 2.4, 8.2, 0, 1.25]] },
  actors: [A('cleo', 0, 0, 11.6 + u * 0.5, { expr: 'terror', speed: 6, L: 'up', R: 'up' }, gt, 0, 0.9)] }));
// ===== L2 "It started as a black spot behind our school."
sh(W(6), (u, D, gt) => ({ preset: 'cqDay', nofit: true, ...mv(u, D, [35.4, 0.55, 47.8], [34.6, 0.5, 46.6], [33.5, 0.05, 44.5], [33.5, 0.05, 44.5]), fov: 50, cq: { spot: 0.3 } }));
// "Some kid poked it with a stick." kids ring the spot
sh(W(15), (u, D, gt) => ({ preset: 'cqDay', nofit: true, ...mv(u, D, [36.6, 1.7, 48.6], [35.9, 1.5, 47.8], [33.5, 0.6, 44.6], [33.5, 0.55, 44.6]), fov: 52, cq: { spot: 0.35 },
  actors: [A('ckR', 33.6, 0, 46.0, { expr: 'joy', R: 'reach', L: 'down', lean: 0.35, props: ['stick'] }, gt, Math.PI, 0.82), A('ckG', 32.1, 0, 45.4, { expr: 'shock' }, gt, 2.3, 0.8), A('ckP', 35.0, 0, 45.2, { expr: 'worried', L: 'cheek' }, gt, -2.3, 0.8), A('ckB', 32.9, 0, 43.1, { expr: 'smile' }, gt, 0.3, 0.8), A('ckY', 34.4, 0, 43.0, { expr: 'shock' }, gt, -0.4, 0.8), A('cleo', 32.3, 0, 43.9, { expr: 'worried' }, gt, 1.0, 0.8)] }));
// ===== L3 "By morning, the whole playground was black." kids at the fence, goo playground
sh(W(22), (u, D, gt) => ({ preset: 'cqDay', nofit: true, ...mv(u, D, [33.2, 1.6, 39.0], [33.8, 1.8, 40.2], [34, 0.8, 50], [34, 0.9, 50]), fov: 56, cq: { gplay: 1, spot: 1 },
  actors: ['cleo', 'ckR', 'ckG', 'ckP', 'ckB'].map((w, i) => A(w, 31.8 + i * 1.1, 0, 51.0 + (i % 2) * 0.2, { expr: ['shock', 'terror', 'shock', 'worried', 'terror'][i] }, gt + i, Math.PI, 0.82)) }));
// ===== L4 "Corrupted trees grow teeth."
sh(W(29), (u, D, gt) => ({ preset: 'cqStorm', nofit: true, ...mv(u, D, [-0.6, 0.9, 20.0], [-1.4, 1.2, 18.8], [-3, 3.6, 14], [-3, 3.4, 14]), fov: 56, cq: { gst: 0.12, badt: [[-3, 0, 14, 0.5, 1.15]] } }));
// "Corrupted houses breathe."
sh(W(33), (u, D, gt) => ({ preset: 'cqStorm', nofit: true, ...mv(u, D, [-1.2, 1.6, 12.6], [-2.6, 2.0, 13.6], [-8.6, 3.0, 14.4], [-8.6, 3.0, 14.4]), fov: 56, cq: { gst: 0.14, mon: [[-8.0, 3.0, 14.4, Math.PI / 2, 1.35]] } }));
// ===== L5 "But the worst part?" aerial street to the lighthouse
sh(W(36), (u, D, gt) => ({ preset: 'cqStorm', nofit: true, ...mv(u, D, [0, 9.5, 31], [0, 8.2, 25], [0, 2, -60], [0, 2, -60]), fov: 48, cq: { gst: 0.16, mon: [[-8.0, 3.0, 14.4, Math.PI / 2, 1.35], [8.2, 3.2, -0.8, -Math.PI / 2, 1.3]], badt: [[-3, 0, 14, 0.5, 1.15], [3.2, 0, 21, -0.4, 1.1]] },
  actors: [A('cman', -1.5, 0, 8, { expr: 'cor', goo: 1 }, gt, 0.3), A('cwom', 1.8, 0, 4, { expr: 'cor', goo: 1 }, gt, -0.4), A('cgard', -0.5, 0, 0, { expr: 'cor', goo: 1 }, gt, 0.1)] }));
// "It got people." a man walks right past the goo wall
sh(W(40), (u, D, gt) => ({ preset: 'cqStorm', nofit: true, ...mv(u, D, [-3.5, 1.6, 9.6], [-3.7, 1.6, 9.0], [-5.4, 1.2, 4.6], [-5.3, 1.2, 5.2]), fov: 52, cq: { gwall: 1, gst: 0.1 },
  actors: [A('cman', -5.2, 0, 4.0 + u * 1.5, { expr: 'worried', speed: 2.5, headTurn: -0.5 }, gt, 0)] }));
// "One touch, and your eyes go white." sweeping woman, the goo swallows her
sh(W(43), (u, D, gt) => { const g = clamp((u - 0.15) / (D * 0.75)); return { preset: 'cqStorm', nofit: true, ...mv(u, D, [2.4, 1.45, 3.0], [2.7, 1.5, 2.4], [4.2, 1.0, -0.5], [4.2, 1.1, -0.5]), fov: 52, cq: { gst: 0.1 },
  actors: [A('csweep', 4.2, 0, -0.5, { expr: g > 0.8 ? 'cor' : g > 0 ? 'terror' : 'calm', goo: g, R: g > 0 ? 'up' : [-0.9 + Math.sin(gt * 6) * 0.25, 0.2, -0.6], L: g > 0 ? 'up' : [-0.9 + Math.sin(gt * 6) * 0.25, 0.1, -0.6], props: g > 0 ? [] : ['broom'] }, gt, -0.6)] }; });
// ===== L6 "And they can only say one thing." corrupted people in the goo street, all talking
sh(W(50), (u, D, gt) => ({ preset: 'cqStorm', nofit: true, ...mv(u, D, [0.9, 1.5, 9.2], [0.2, 1.5, 7.6], [0, 1.3, 2], [0, 1.3, 2]), fov: 54, cq: { gst: 0.15 },
  actors: [['cman', -1.4, 3.2], ['cwom', 0.4, 2.4], ['cgard', 1.9, 3.4], ['ckY', -0.4, 4.6], ['ckG', 1.2, 5.0], ['csweep', -2.4, 1.0]].map(([w, x, z], i) => A(w, x, 0, z, { expr: (Math.sin(gt * 9 + i) > 0) ? 'corO' : 'cor', goo: 1, headTilt: Math.sin(gt * 2 + i) * 8 }, gt + i, Math.sin(i) * 0.3, w.startsWith('ck') ? 0.82 : 1)) }));
// "The last thing they said. Forever." corrupted gardener on his phone
sh(W(57), (u, D, gt) => ({ preset: 'cqStorm', nofit: true, minD: 0.6, ...mv(u, D, [2.5, 1.65, 7.6], [2.25, 1.62, 7.1], [2, 1.5, 6], [2, 1.5, 6]), fov: 46, cq: { gst: 0.12 },
  actors: [A('cgard', 2, 0, 6, { expr: (Math.sin(gt * 10) > 0) ? 'corO' : 'cor', goo: 1, R: 'cheek', props: ['phone'] }, gt, 0.2)] }));
// ===== L7 "Our mailman bangs on our door every night, smiling." corrupted mailman on our porch
sh(W(63), (u, D, gt) => ({ preset: 'cqNight', nofit: true, ...mv(u, D, [-5.4, 1.7, 3.4], [-5.9, 1.8, 2.6], [-8.6, 1.5, 0.6], [-8.6, 1.5, 0.6]), fov: 50, cq: { gst: 0.1 },
  actors: [A('cmail', -8.4, 0.45, 0.6, { expr: 'cor', goo: 1, ground: 0.45, R: [-2.0 + Math.abs(Math.sin(gt * 8)) * 0.6, 0.15, -0.7], L: 'down' }, gt, -Math.PI / 2)] }));
// MAIL "Nice day, huh?" his grin right at the door
sh(W(72), (u, D, gt) => ({ preset: 'cqNight', nofit: true, minD: 0.6, ...mv(u, D, [-9.25, 1.95, 1.25], [-9.25, 1.92, 1.05], [-8.4, 1.82, 0.6], [-8.4, 1.82, 0.6]), fov: 46,
  actors: [A('cmail', -8.4, 0.45, 0.6, { expr: 'cor', mouth: lip(gt), goo: 1, R: [-2.0 + Math.abs(Math.sin(gt * 8)) * 0.6, 0.15, -0.7] }, gt, -Math.PI / 2)] }));
// ===== L8 "Now everyone's careful." a couple walks and whispers
sh(W(75), (u, D, gt) => ({ preset: 'cqDay', nofit: true, ...mv(u, D, [3.0, 1.6, 7.8], [3.3, 1.6, 7.2], [4.6, 1.3, 2.8], [4.6, 1.3, 3.4]), fov: 50,
  actors: [A('cman', 4.3, 0, 2.2 + u * 1.2, { expr: 'worried', speed: 2, talk: true }, gt, 0), A('cwom', 5.1, 0, 2.0 + u * 1.2, { expr: 'nervous', speed: 2, headTurn: -0.4 }, gt, 0)] }));
// "Mister Gibbs next door only says what he loves." Gibbs in his garden
sh(W(78), (u, D, gt) => ({ preset: 'cqDay', nofit: true, ...mv(u, D, [-4.3, 1.55, 7.2], [-5.0, 1.5, 6.6], [-8.0, 1.25, 5.6], [-8.0, 1.25, 5.6]), fov: 52,
  actors: [A('cgibbs', -8.1, 0, 5.9, { expr: 'smile', L: 'hip' }, gt, Math.PI / 2 - 0.3), A('cleo', -6.0, 0, 4.2, { expr: 'worried' }, gt, -Math.PI / 2 - 0.4, 0.82), A('cmom', -6.4, 0, 3.4, { expr: 'nervous' }, gt, -Math.PI / 2 - 0.3)] }));
// GIBBS "My cat. My mailbox."
sh(W(87), (u, D, gt) => ({ preset: 'cqDay', nofit: true, minD: 0.8, ...mv(u, D, [-5.8, 1.75, 4.4], [-6.2, 1.7, 4.8], [-8.0, 1.45, 5.4], [-8.0, 1.45, 5.4]), fov: 50,
  actors: [A('cgibbs', -8.5, 0, 6.0, { expr: 'joy', mouth: lip(gt), R: 'point' }, gt, Math.PI / 2 + 0.6)] }));
// "My sandwich."
sh(W(91), (u, D, gt) => ({ preset: 'cqDay', nofit: true, minD: 0.7, ...mv(u, D, [-6.7, 1.75, 6.1], [-6.9, 1.72, 6.0], [-8.3, 1.55, 5.9], [-8.3, 1.55, 5.9]), fov: 48,
  actors: [A('cgibbs', -8.3, 0, 5.9, { expr: 'joy', mouth: lip(gt), R: 'reach', props: ['sandwich'] }, gt, Math.PI / 2)] }));
// ===== L9 "There's one safe place. The lighthouse." beam at night
sh(W(93), (u, D, gt) => ({ preset: 'cqNight', nofit: true, ...mv(u, D, [7, 5.5, -92], [4, 7.5, -108], [0, 16, -150], [0, 17, -150]), fov: 50 }));
// "The parasite can't cross water." goo stops at the waterline
sh(W(99), (u, D, gt) => ({ preset: 'cqNight', nofit: true, ...mv(u, D, [7.5, 0.9, -44.5], [6.6, 0.8, -44.2], [-2, -1.3, -41.2], [-2, -1.3, -41.2]), fov: 54, cq: { gbeach: 1 } }));
// ===== L10 "And every night, a girl on the radio says," Leo at his desk by the window
sh(W(104), (u, D, gt) => ({ preset: 'cqInN', nofit: true, ...mv(u, D, [400.4, 1.7, 1.3], [400.6, 1.65, 0.9], [402.2, 1.1, -2.0], [402.2, 1.1, -2.0]), fov: 52,
  actors: [A('cleo', 402.2, 0, -1.55, { expr: 'calm', R: 'reach' }, gt, Math.PI, 0.85)] }));
// GIRL "The lighthouse is safe. Come." family round the radio
sh(W(113), (u, D, gt) => ({ preset: 'cqInN', nofit: true, ...mv(u, D, [400.8, 1.6, 3.5], [400.7, 1.35, 2.7], [400.6, 0.55, 0.6], [400.6, 0.5, 0.6]), fov: 52,
  actors: [A('cleo', 399.8, 0.09, 1.3, { legs: 'sit', expr: 'smile', L: 'down', R: 'down' }, gt, 2.2, 0.85), A('cmom', 400.0, 0.09, -0.4, { legs: 'sit', expr: 'smile' }, gt, 0.9), A('cdad', 401.6, 0.09, 1.2, { legs: 'sit', expr: 'calm' }, gt, -2.2)] }));
// ===== L11 "Tomorrow was our turn to go." family on the beach looking at the lighthouse, boat ready
sh(W(118), (u, D, gt) => ({ preset: 'cqSunset', nofit: true, ...mv(u, D, [1.6, 0.3, -35.4], [1.0, 0.1, -36.4], [0, 3, -150], [0, 4, -150]), fov: 50, cq: { boats: [[2.7, -1.4, -43.6, 0.3]], beam: 1 },
  actors: [A('cleo', 0.2, BY(-39.6), -39.6, { expr: 'joy', R: 'point' }, gt, Math.PI, 0.85), A('cmom', -0.9, BY(-39.2), -39.2, { expr: 'smile', props: ['suitcase'] }, gt, Math.PI), A('cdad', 1.4, BY(-39.4), -39.4, { expr: 'smile', L: 'hip' }, gt, Math.PI)] }));
// ===== L12 "Then at dinner, the floor went soft."
sh(W(124), (u, D, gt) => ({ preset: 'cqIn', nofit: true, ...mv(u, D, [430, 1.75, 2.6], [430, 1.6, 1.9], [430, 0.9, -0.8], [430, 0.8, -0.8]), fov: 54, cq: { gdin: u > D * 0.45 ? 1 : 0 },
  actors: [A('cdad', 429.4, 0.53, -1.55, { legs: 'sit', expr: u > D * 0.6 ? 'shock' : 'smile', talk: u < D * 0.5 }, gt, 0), A('cmom', 430.6, 0.53, -1.55, { legs: 'sit', expr: u > D * 0.6 ? 'worried' : 'smile' }, gt, 0), A('cleo', 428.35, 0.53, -0.5, { legs: 'sit', expr: u > D * 0.6 ? 'shock' : 'joy' }, gt, Math.PI / 2, 0.85)] }));
// "It grabbed Dad's foot."
sh(W(131), (u, D, gt) => ({ preset: 'cqIn', nofit: true, minD: 0.5, ...mv(u, D, [430.4, 0.75, 0.5], [430.3, 0.65, 0.3], [429.4, 0.3, -1.3], [429.4, 0.3, -1.3]), fov: 54, cq: { gdin: 1 },
  actors: [A('cdad', 429.4, 0.53, -1.55, { legs: 'sit', expr: 'terror', goo: 0.18 + u * 0.1, gooBase: 0 }, gt, 0)] }));
// ===== L13 "In seconds, the black was at his neck."
sh(W(135), (u, D, gt) => ({ preset: 'cqIn', nofit: true, ...mv(u, D, [429.4, 1.5, 2.9], [429.25, 1.48, 2.3], [429, 1.0, 0.1], [429, 1.15, 0.1]), fov: 54, cq: { gdin: 1 },
  actors: [A('cdad', 429.0, 0, 0.1, { expr: 'terror', goo: 0.45 + ease(u / D) * 0.52, L: 'up', R: 'up' }, gt, 0), A('cleo', 430.3, 0, 0.6, { expr: 'terror', L: 'cheek', R: 'cheek' }, gt, -0.8, 0.85)] }));
// "His eyes went white."
sh(W(143), (u, D, gt) => ({ preset: 'cqIn', nofit: true, minD: 0.6, ...mv(u, D, [429.12, 1.85, 0.85], [429.1, 1.83, 0.6], [429, 1.78, -0.6], [429, 1.78, -0.6]), fov: 46, cq: { gdin: 1 },
  actors: [A('cdad', 429.0, 0, -0.6, { expr: u < 0.15 ? 'terror' : 'cor', goo: 1 }, gt, 0)] }));
// ===== L14 "Mom pulled me into the attic."
sh(W(147), (u, D, gt) => ({ preset: 'cqInN', nofit: true, ...mv(u, D, [461.8, 1.5, 2.6], [461.4, 1.45, 2.2], [460, 1.0, 0], [460, 1.0, -0.2]), fov: 54,
  actors: [A('cmom', 459.7 - u * 0.6, 0, 0.4, { expr: 'terror', speed: 5, R: 'reach' }, gt, -Math.PI / 2 + 0.3), A('cleo', 460.6 - u * 0.6, 0, 0.6, { expr: 'terror', speed: 5, L: 'reach' }, gt, -Math.PI / 2 + 0.3, 0.85)] }));
// "Then, right below us, Dad whispered," hiding in the dark
sh(W(153), (u, D, gt) => ({ preset: 'cqInN', nofit: true, ...mv(u, D, [460.1, 1.05, 1.9], [460.05, 0.95, 1.45], [460, 0.75, -0.4], [460, 0.75, -0.4]), fov: 50,
  actors: [A('cmom', 459.65, 0, -0.45, { legs: 'kneel', snap: 1, expr: 'terror', L: 'reach' }, gt, 0.35), A('cleo', 460.35, 0, -0.3, { legs: 'kneel', snap: 1, expr: 'terror', R: 'cheek' }, gt, -0.35, 0.85)] }));
// DAD "Nice night." his white eyes through the gaps in the boards
sh(W(159), (u, D, gt) => ({ preset: 'cqInN', nofit: true, minD: 0.5, ...mv(u, D, [460.22, 1.0, 2.35], [460.21, 0.85, 2.15], [460.2, 0, 1.4], [460.2, 0, 1.4]), fov: 46, actors: [] }));
// ===== L15 "Mom yelled run."
sh(W(161), (u, D, gt) => ({ preset: 'cqInN', nofit: true, ...mv(u, D, [460.9, 1.45, 1.5], [460.7, 1.4, 1.1], [460, 1.1, -0.6], [460, 1.1, -0.6]), fov: 52,
  actors: [A('cmom', 459.7, 0, -0.5, { expr: 'scream', R: 'point', L: 'reach' }, gt, 0.5), A('cleo', 460.4, 0, -0.2, { expr: 'shock' }, gt, -0.6, 0.85)] }));
// "We jumped onto the roof." running along the ridge of our house
sh(W(164), (u, D, gt) => { const j = Math.max(0, Math.sin(Math.min(1, u / 0.6) * Math.PI)) * 0.5; return { preset: 'cqViolet', nofit: true, ...mv(u, D, [-6.0, 8.6, 3.2], [-6.6, 8.9, 2.4], [-11.0, 8.6, -0.8], [-11.6, 8.7, -0.8]), fov: 52, cq: { gst: 0.25 },
  actors: [A('cmom', -10.6 - u * 1.6, 8.2 + j, -0.8, { expr: 'terror', speed: 5 }, gt, -Math.PI / 2), A('cleo', -9.9 - u * 1.6, 8.2 + j * 0.8, -0.8, { expr: 'terror', speed: 5 }, gt, -Math.PI / 2, 0.85)] }; });
// "The street below was black, and breathing."
sh(W(169), (u, D, gt) => ({ preset: 'cqViolet', nofit: true, ...mv(u, D, [-9, 9.5, -0.4], [-8.2, 9.2, 0.8], [0, 0, 9], [0, 0, 10]), fov: 52, cq: { gst: 0.35 },
  actors: [A('cman', 0.5, 0, 6, { expr: 'cor', goo: 1 }, gt, -1.2), A('cwom', -1.8, 0, 10, { expr: 'cor', goo: 1 }, gt, -1.4), A('cmail', 1.5, 0, 14, { expr: 'cor', goo: 1 }, gt, -1.6)] }));
// ===== L16 "At the beach, it grabbed Mom." Leo in the boat, corrupted Dad grabs Mom
sh(W(176), (u, D, gt) => ({ preset: 'cqViolet', nofit: true, ...mv(u, D, [6.0, 0.1, -42.0], [5.5, 0.0, -42.4], [2.6, -0.5, -41.8], [2.6, -0.5, -41.8]), fov: 52, cq: { gbeach: 1, boats: [[2.6, -1.4, -44.2, 0]] },
  actors: [A('cleo', 2.6, -1.4 + 0.42, -44.6, { legs: 'sit', expr: 'terror', L: 'reach', R: 'reach' }, gt, 0, 0.85), A('cmom', 2.6, BY(-41.9), -41.9, { expr: 'shock', goo: 0.15 + u * 0.2, ground: BY(-41.9) }, gt, Math.PI), A('cdad', 2.7, BY(-41.0), -41.0, { expr: 'cor', goo: 1, L: 'reach', R: 'reach', ground: BY(-41.0) }, gt, Math.PI)] }));
// "She didn't scream. She just said,"
sh(W(182), (u, D, gt) => ({ preset: 'cqViolet', nofit: true, minD: 0.8, ...mv(u, D, [2.8, 0.35, -43.6], [2.75, 0.3, -43.3], [2.6, 0.0, -41.9], [2.6, 0.0, -41.9]), fov: 48, cq: { gbeach: 1 },
  actors: [A('cmom', 2.6, BY(-41.9), -41.9, { expr: 'sad', goo: 0.45 + ease(u / D) * 0.45, ground: BY(-41.9) }, gt, Math.PI), A('cdad', 2.75, BY(-41.0), -41.0, { expr: 'cor', goo: 1, L: 'reach', R: 'reach', ground: BY(-41.0) }, gt, Math.PI)] }));
// MOM "I love you."
sh(W(188), (u, D, gt) => ({ preset: 'cqViolet', nofit: true, minD: 0.55, ...mv(u, D, [2.64, 0.22, -43.05], [2.63, 0.2, -42.9], [2.6, 0.15, -41.9], [2.6, 0.15, -41.9]), fov: 44, cq: { gbeach: 1 },
  actors: [A('cmom', 2.6, BY(-41.9), -41.9, { expr: 'smile', mouth: lip(gt), goo: 0.92, ground: BY(-41.9) }, gt, Math.PI)] }));
// ===== L17 "I rowed until my arms gave out." rowing to the lighthouse; Mom and Dad still on the shore
sh(W(191), (u, D, gt) => { const bz = -60 - u * 1.6; return { preset: 'cqViolet', nofit: true, ...mv(u, D, [3.2, 0.7, bz + 3.6], [2.8, 0.6, bz + 3.0], [0, -0.2, bz - 0.5], [0, -0.2, bz - 0.5]), fov: 54, cq: { boats: [[0, -1.4, bz, 0, 1]] },
  actors: [A('cleo', 0, -1.4 + 0.42, bz - 0.1, { legs: 'sit', expr: 'cry', R: [-1.1 + Math.sin(gt * 5) * 0.5, 0.35, -0.6], L: [-1.1 + Math.sin(gt * 5) * 0.5, 0.35, -0.6] }, gt, 0, 0.85)] }; });
// "Then I climbed onto the rock." sunset, the lighthouse above him
sh(W(198), (u, D, gt) => ({ preset: 'cqSunset', nofit: true, ...mv(u, D, [3.6, 4.2, -132.5], [3.0, 4.8, -133.6], [0, 6.5, -146], [0, 7.5, -146]), fov: 52, cq: { boats: [[1.2, -1.4, -135.5, 0.4]] },
  actors: [A('cleo', 0.2, 2.6 + ease(u / D) * 0.6, -140.6 - u * 0.4, { expr: 'joy', speed: 3, lean: 0.25 }, gt, Math.PI, 0.85)] }));
// ===== L18 "I ran up the stairs, laughing."
sh(W(204), (u, D, gt) => { const k = 8 + u * 7, [x, y, z, a] = cqStairF(k); const ca = a + 1.0; return { preset: 'cqIn', nofit: true, minD: 1.0, cam: [QX + 540 + Math.cos(ca) * 2.3, y + 1.0, Math.sin(ca) * 2.3], look: [QX + x, y + 0.9, z], fov: 58,
  actors: [A('cleo', x, y, z, { expr: 'laugh', speed: 5 }, gt, -a, 0.85)] }; });
// "The girl was there." from behind: headphones, radio desk, sunset sea
sh(W(210), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, ...mv(u, D, [500.7, 31.65, 0.9], [500.45, 31.55, 0.3], [500, 31.3, -2.3], [500, 31.3, -2.3]), fov: 52,
  actors: [A('cgirl', 500, 30, -1.75, { expr: 'smile', L: 'reach', R: 'reach' }, gt, Math.PI)] }));
// GIRL "The lighthouse is safe."
sh(W(214), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, minD: 0.9, ...mv(u, D, [501.5, 31.5, -1.3], [501.3, 31.48, -1.5], [500, 31.4, -2.2], [500, 31.4, -2.2]), fov: 48,
  actors: [A('cgirl', 500, 30, -1.75, { expr: 'smile', mouth: lip(gt), L: 'reach', R: 'reach' }, gt, Math.PI)] }));
// "Please come." Leo smiles, safe at last
sh(W(218), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, minD: 0.9, ...mv(u, D, [500.2, 31.45, 0.7], [500.15, 31.45, 0.95], [500, 31.35, 2.2], [500, 31.35, 2.2]), fov: 48,
  actors: [A('cleo', 500, 30, 2.2, { expr: 'joy' }, gt, Math.PI, 0.85)] }));
// ===== L19 "Then she turned around."
sh(W(220), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, ...mv(u, D, [500.25, 31.5, 0.4], [500.2, 31.48, 0.0], [500, 31.38, -1.75], [500, 31.42, -1.75]), fov: 48,
  actors: [A('cgirl', 500, 30, -1.75, { expr: 'calm', blink: 1 }, gt, Math.PI - ease(u / (D * 0.8)) * Math.PI)] }));
// "Her eyes were white."
sh(W(224), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, minD: 0.6, ...mv(u, D, [500.06, 31.5, -0.95], [500.05, 31.47, -1.08], [500, 31.43, -1.75], [500, 31.43, -1.75]), fov: 44,
  actors: [A('cgirl', 500, 30, -1.75, { expr: 'cor' }, gt, 0)] }));
// "Behind her, my whole class." the lamp room is full of white eyes
const CLASS = (() => { const o = []; let k = 0; for (const [x, z] of [[-2.4, -2.9], [-1.7, -3.4], [1.7, -3.4], [2.4, -2.9], [-3.0, -2.0], [3.0, -2.0], [-2.3, -1.2], [2.3, -1.2], [-3.3, -0.6], [3.3, -0.6], [-1.4, -0.4], [1.4, -0.4], [-2.6, 0.2], [2.6, 0.2]]) o.push([KIDS[k++ % 5], 500 + x, z]); return o; })();
sh(W(228), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, ...mv(u, D, [500.2, 31.95, 2.7], [500.2, 31.75, 2.1], [500, 31.1, -1.6], [500, 31.1, -1.6]), fov: 58,
  actors: [A('cgirl', 500, 30, -1.75, { expr: 'cor' }, gt, 0), ...CLASS.map(([w, x, z], i) => A(w, x, 30, z, { expr: Math.sin(gt * 8 + i) > 0.3 ? 'corO' : 'cor', goo: 1, headTilt: Math.sin(gt * 2 + i) * 10 }, gt + i, Math.atan2(500.2 - x, 2.4 - z), 0.82))] }));
// ===== L20 "The black was already at my knee."
sh(W(233), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, ...mv(u, D, [500.6, 31.1, 0.75], [500.55, 31.05, 0.85], [500, 30.75, 2.2], [500, 30.75, 2.2]), fov: 60,
  actors: [A('cleo', 500, 30, 2.2, { expr: 'terror', goo: 0.3, nod: 0.35 }, gt, Math.PI, 0.85), A('ckR', 498.9, 30, 1.2, { expr: 'cor', goo: 1 }, gt, 0.8, 0.82), A('ckP', 501.2, 30, 1.3, { expr: 'cor', goo: 1 }, gt, -0.8, 0.82)] }));
// "Whatever I said next, I'd say forever."
sh(W(240), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, minD: 0.7, ...mv(u, D, [500.15, 31.42, 1.35], [500.12, 31.42, 1.5], [500, 31.38, 2.2], [500, 31.38, 2.2]), fov: 46,
  actors: [A('cleo', 500, 30, 2.2, { expr: 'cry', goo: 0.42 }, gt, Math.PI, 0.85)] }));
// ===== L21 "So I grabbed the microphone."
sh(W(247), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, ...mv(u, D, [501.9, 31.6, -0.4], [501.6, 31.5, -0.7], [500.6, 31.1, -2.3], [500.6, 31.15, -2.3]), fov: 52,
  actors: [A('cleo', 500.9, 30, -1.35, { expr: 'angry', goo: 0.55, R: 'reach', props: u > D * 0.5 ? ['mic'] : [] }, gt, Math.PI + 0.35, 0.85), A('cgirl', 499.2, 30, -1.6, { expr: 'cor' }, gt, 0.6)] }));
// ME "Stay away from the lighthouse!"
sh(W(252), (u, D, gt) => ({ preset: 'cqLampR', nofit: true, minD: 0.7, ...mv(u, D, [500.15, 31.5, -0.2], [500.12, 31.45, -0.45], [500, 31.38, -1.4], [500, 31.38, -1.4]), fov: 46,
  actors: [A('cleo', 500, 30, -1.4, { expr: 'scream', mouth: lip(gt) || 'scream', goo: 0.7, R: [-1.7, 0.35, -1.5], props: ['mic'] }, gt, 0, 0.85)] }));
// final: kids in a boat hear the radio... and turn back
sh(64.95, (u, D, gt) => ({ preset: 'cqDay', nofit: true, ...mv(u, D, [3.2, 0.6, -58.6], [2.8, 0.5, -59.0], [0, -0.6, -62.6], [0, -0.6, -62.6]), fov: 52, cq: { boats: [[0, -1.4, -62.6, 0]], radio: [0, -0.98, -61.4, Math.PI, 0.7] },
  actors: [A('ckR', -0.25, -0.98, -63.2, { legs: 'sit', expr: 'shock' }, gt, 0, 0.8), A('ckP', 0.25, -0.98, -62.6, { legs: 'sit', expr: 'terror' }, gt, 0, 0.8)] }));
