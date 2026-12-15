---
name: victor-tales-short
description: Make a VICTOR TALES vertical cartoon Short (Ricks Clips / Zack D style) from a reference video, end to end - analysis, original script, voice, luxury 3D world, shot plan, test sheet, render, captions, mix, delivery, title/description/thumbnail. Use for any new "Why/How..." story video request.
---

# VICTOR TALES – how we make a Short (latest workflow, 2026-12-01)

The user (Roman Urdu speaker, short direct replies) runs the YouTube channel **VICTOR TALES**: 55–75 s vertical
curiosity stories ("Why They Put Tires on a Train", "The Driver Who Wiped Chalk Off His Tire"). Each video copies a
**reference video's** structure, angles and look, with **our own script, characters and luxury upgrades**.

## 00. CHANNEL GROWTH RULES (from our own analytics, 2026-12-03) – these come FIRST
Our first 8 Shorts each stalled at 1.3–1.5k views: viewers watched only 35–50% (avg ~26 s of 53–74 s videos) and
11.8k views gave only 9 subscribers. Later uploads got **zero Shorts-feed traffic** (only search/channel pages).
The only one near 50% retention was Chalk + Valve, which had a mystery hook. So for every video from now on:
1. **Length 40–50 s** (never over 55 s). Script **110–130 words** at speed 1.10. Cut setup; every line pushes the story.
2. **Hook in the first 1 second** (both on screen and in the voice): show the strange result or mystery first, explain
   later (e.g. "Five tickets in one week… and never a single chalk mark."). No slow intros, no establishing shots.
3. **New visual every 1–1.5 s** and a pattern break (pop, whip, flash, reveal) every ~5 s so nobody swipes.
4. **Loop ending:** the last line should flow back into the first line/image so the Short replays.
5. **Give a reason to subscribe:** recurring hero/series feel, a closing question, one pinned comment suggestion.
6. **Upload plan for the user:** 1 Short per day, 5–8 PM US Eastern; never dump several at once; never delete or
   re-upload underperformers.
7. Original wording and our own visuals always (copy the reference's structure and camera language, not its words or
   exact images) to avoid "reused content".
Targets: >70% viewed vs swiped, average view duration >80% of length.

## 0. Golden rules (the user enforces these hard)
0. **(2026-12-15, permanent) Characters are FULL 3D bodies (body3d.js Rig3), never flat paper cards. Copy the reference camera angles + camera moves shot by shot. Characters move fast like the reference, never slow. Music changes at every story turn.**
1. **Copy the reference first, then upgrade.** Match it shot by shot: camera angle, how close the characters are,
   brightness, what is in the background, camera speed, expressions, colours, clothes. Then make it *better*.
2. **Never add your own style choices without asking** (no fog/haze, no extra effects, no colour shifts, no random props).
3. **Luxury + detail everywhere:** buildings, trains, cars, shops, rooms, stations, tracks must look premium and
   detailed (chrome, gold trim, glossy paint, real textures). Nothing plain, boxy, "cartoon blocks" or rubbery.
4. **Realistic feel:** realistic sky (fbm sky dome, slightly dim, no cartoon clouds), real PBR textures (grass, brick,
   wood, marble), detailed trees, detailed shop items (bread, cakes, jewellery – never colour rectangles).
5. **Shadows + shine always:** cast shadows; characters get a darker shading side; chrome/steel reflective; glossy
   clearcoat paint; glass with white streaks; mild bloom only.
6. **Story must be clear to viewers:** every narration line is shown as a visible action on screen
   (chalk on the tyre, ticket under the wiper, passengers asleep in their seats...). Crowd scenes: every seat filled,
   every face clear.
7. **Strong hook in the first 2 s** – both visual (e.g. 5 tickets slapping onto a windshield) and in the voice
   (a mystery question: "five tickets in one week... and never a single chalk mark").
8. **Get it right first time (render credits):** render one still per shot, check every still yourself, show the
   user a test sheet, *then* render the full video. When fixing, re-render only the changed frame ranges.
9. Never save files on the user's PC; deliver the MP4 in chat. Videos are never committed to the repo (code, scripts,
   notes, small stills only). Never commit secrets. Work on branch `claude/peaceful-brahmagupta-3lxb4a`.

## 1. Pipeline overview
| Step | What | Tool / file |
|---|---|---|
| 1 | Analyse the reference frame by frame (2 fps contact sheets) | ffmpeg + PIL → `ref_analysis.md` |
| 2 | Write an ORIGINAL script (110–130 words, 40–50 s) | `shorts/<name>/script.txt` |
| 3 | Voiceover | `tools/elevenlabsofficial/cli.py` (voice Mike, speed 1.10) |
| 4 | Word/phrase timings | `timing.py voice.mp3 script.txt --out work/` |
| 5 | Build the 3D world + props + cast | `web/*.js` (three.js) |
| 6 | Shot plan, one shot per phrase (cuts every 1–2 s) | `web/shots_f1.js` |
| 7 | Render one still per shot → contact sheet → self-check → send test | `render.mjs` |
| 8 | Music + SFX + level-locked mix | `audio_*.py` + `mix.py` |
| 9 | Full render (2 parallel jobs, resumable) | `render.mjs` |
| 10 | One-word captions, encode, loudness QA, send | `captions.py` + ffmpeg |
| 11 | Title + description + thumbnail | chat |
| 12 | Commit code + update `CLAUDE.md` changelog | git |

## 2. Reference analysis (do this properly – the user checks)
```bash
ffmpeg -v error -i ref.mp4 -vf "fps=2,scale=180:320" r%03d.jpg   # then tile 40 per sheet with time labels
```
Write `ref_analysis.md`: overall look/colour/time of day, every character (clothes, hair, props, expressions per beat),
camera list per time range (angle, distance, movement), and the beat list. Keep it in `shorts/<name>/`.

## 3. Script formula (third person, original words)
Strange-action hook → "You see," (the problem) → everyone mocks → the wrong side wins first → the hero's idea pays off
(nature/time/an accident turns it) → big payoff → the real mechanism explained in the last 10–15 s.
**110–130 words → 40–50 s at speed 1.10** (old 190–220-word scripts were too long). Make the hook a mystery the viewer must stay to solve. Check facts.

## 4. Voice
```bash
. ~/.config/elevenlabsofficial/env      # key lives only here (chmod 600), never in the repo or logs
python3 tools/elevenlabsofficial/cli.py tts --voice 'EL:vDchjyOZZytffNeZXfZK' --engine el --speed 1.10 \
  --file shorts/<name>/script.txt --async --yes --out <scratch>/voice.mp3
python3 timing.py voice.mp3 script.txt --out work/    # prints phrase start/end times; plan shots on these
```
Voice = "Mike – Natural and Engaging Podcast Host". The cloud environment **Turab** must allow
elevenlabsofficial.com and the R2 audio host.

## 5. The engine (three.js in headless Chromium, no GPU)
Copy the latest project folder (e.g. `shorts/tire-train/web/` or the scratch copy) and add a new world file.
`main.js` = concatenation, in order:
```bash
cat head.js world_part.js f1_world.js f1_sets.js town.js rail.js <new>.js tail_part.js > main.js
( cat shots_head.js shots_f1.js; echo 'export const TOTAL = Math.ceil(<sec> * FPS);'; echo 'const THUMB = {};'; cat shots_tail.js ) > shots.js
```
- `head.js`: renderer, post (bloom, ink outlines, grade), helpers `add, box, cyl, rbox, glow, pbr(name, repeat, opts)`,
  `toonM`, Poly Haven models (`put`). Add new texture names to `PBRN`, models to `NAMES`.
- World files place each set far apart on x (circuit 4000, sets 5000–8800, town 10000, rail 12000–14000) and expose an
  `xxxUpdate(S, t)` called from `tail_part.js`. Every new world adds its presets to `PRESET` (sky, hemi, key, sun,
  expo, sat, bloomK, thr, zones). Keep `fog density 0`.
- Reusable assets: `paintCar(color)` clearcoat paint, `F1CHR` chrome, `GILT` gold, `TIRON` iron, `forest(n, placeFn,
  seed, parent)` realistic trees, `REALSKY` dome via preset `sky:true`, `canvasTex(w,h,fn,rx,ry)` painted textures,
  `txt(g, s, x, y, size, col, font)`.
- Before adding a file, check for **name clashes** (`const X` already defined) – they break the whole page.
- Run `node --check` on a copy named `.mjs` to find syntax errors fast.

### Characters (2D bean-head cards in the 3D world)
`toon.js` `OUTFITS` (tunic, coat, suit, vest, tie, race overall, hivis, peakcap+capband, cap, bowler, hair, pomp, bun,
moustache, stubble, glasses, goldTooth...). Faces in `FACE` (smug, wink, laugh, mock, mockWink, mockSquint, joy, rage,
scream, terror, shock, pained, sad, nervous, calm, snore, stern...). In shots:
`J(who, x, y, z, { expr, L, R, talk, step, stride, headTilt, tilt, tears, blush, sweat, shades }, props, t, { crop, s, y, rot, face, headOnly })`
- Arms: named poses (`hip, up, point, thumb, belly, cheek, temple, fist, wave...`), `{a,e}` angles or IK `{to:[px,py]}`.
- Walking: `step: t*3, stride: 10`. Talking: `talk: true`. Laughing at someone: `mock*` faces + `L:'belly', R:'point'` + tilt.
- `crop:true` stops auto-framing for that actor; `headOnly: 560` shows head+chest (drivers in cab windows).
- Seated in a vehicle/room: lower `y` and `s ≈ 0.7`, seat backs low so faces show. Fill seats with a `crowd()` helper.
- Hand props are drawn in `shots_head.js` `prop()` (coffee, note, rag, tix, pump, letter, bread, baby, pillow, chalkpole...).

### Pop text / HUD
`popA(text, t, up, colours)` 3D gold pop text (keep `up` ≈ 0.3 so it stays on screen), `hud(fn, up, s)` screen cards
(counters, boards, notebook pages, calendars), `bub()` speech bubbles, `zzz()`, `check(true,t,up)`.

## 6. Visual style checklist (house style)
- Day: warm sun, long soft shadows, realistic dimmed sky. Night: deep navy sky with stars + warm lamp/window light,
  bright enough to read every face.
- Luxury vehicles: chrome grille/bumpers, gold pin-stripes, crests, curtains in windows, detailed wheels (whitewall +
  chrome hubcap + valve; rubber tyre with tread + wooden ring + red hub; polished spoked steel), shadow under the car.
- Luxury sets: ornate brick + limestone facades with cornices, pediments, balconies, gold-lettered signs, striped awnings,
  detailed shop windows, iron lamps, benches, hydrants, marble floors, canopy lamps, posters in gold frames, palms,
  business-class interiors (leather wing chairs, table lamps, brass racks, carpet runner, wood panels, curtains).
- Tracks/roads in detail: concrete sleepers + clips + profiled rails + ballast shoulders; asphalt with normal map,
  kerbs, lines, parking bays.
- Characters close (faces often a third of the frame), POV/macro shots, camera always moving, new angle every 1–2 s,
  no blur, no fog.

## 7. Shot plan rules
- One `shot(t0, (t, d) => ({ preset, cam, look, fov, actors, ... }))` per phrase from `timing.py`; split long phrases.
- Use `push(t, d, a, b)` for slow camera moves, `mb:[x,y]` motion blur for fast moves, `shake`, `flash`.
- Every line = an action you can see. Put the actor right next to the prop they touch.
- Check the narrow 9:16 frame: nothing important cut, nobody hidden behind props/lamp posts, wheels/props fully in frame.

## 8. Test sheet (mandatory before the full render)
```bash
# mids = middle frame of every shot
node render.mjs st1 <comma-separated frames> 1 0.8
# tile 8–9 per row with index labels, inspect EVERY still, fix, re-render only changed stills, then send the sheet
```

## 9. Audio
- `audio_<short>.py`: synthesised music bed (120 bpm minor drive; calm sections for quiet beats) + SFX placed at shot
  times (whooshes on cuts, engines, screeches, crowd, pops, dings, clicks, snores...).
- `python3 mix.py voice.mp3 music.wav sfx.wav --out mix_raw.wav` → music exactly −6 dB vs voice, SFX ≤ −6 dB.

## 10. Full render + finish
```bash
mkdir -p frames
(RESUME=1 node render.mjs frames 0-<half> > rA.log 2>&1 &) ; (RESUME=1 node render.mjs frames <half+1>-<last> > rB.log 2>&1 &)
# keep the session alive with ~9-minute blocking waits; if the worker restarts: delete corrupt/0-byte frames, re-run RESUME=1
python3 captions.py frames frames_cap work/words.json        # one-word captions at ~70% height
ffmpeg -framerate 30 -i frames_cap/f%04d.jpg -i mix_raw.wav -vf "eq=saturation=1.12:contrast=1.06,unsharp=5:5:0.5" \
  -af "apad,loudnorm=I=-14:TP=-1.5:LRA=11" -shortest -c:v libx264 -crf 21 -pix_fmt yuv420p -c:a aac -b:a 192k \
  -movflags +faststart out/<Name>.mp4
# QA: frame count complete, no 0-byte frames, loudness ≈ −14/−15 LUFS, contact sheet of the final, then send in chat
```
Speeds (4 CPUs, 1080x1920): ~3–5 s/frame per job; crowd-filled interiors ~4x slower.

## 11. Delivery text
- **Title:** prefer "Why ..." / "How ..." forms (user likes these), short, curiosity, 1–2 emojis.
- **Description:** 4 short paragraphs (setup → mockery → twist → mechanism), a question CTA, hashtags ending with
  `#shorts ... #victortales`.
- **Thumbnail:** render a still from the engine (hero + key prop + emotion, no text unless asked) or give a ChatGPT
  image prompt describing our style.

## 12. After every video
Copy changed code to `shorts/<name>/` (web/*.js, audio script, script.txt, ref_analysis.md, test_sheet.jpg), add a dated
line to `CLAUDE.md` → Changelog with what was built and any new user rules, commit and push to the working branch.

## 13. Known gotchas
- Duplicate `const` names across world files → blank render. Missing `}` after a replace → "Unexpected end of input".
- A Python `str.replace` with a missing target silently does nothing: always `assert s.count(a) == 1`.
- Mirrored geometry (rotateY(π)) flips x – hole/window positions must be negated.
- Sky domes that follow the camera must be positioned after the camera is set (tail), not before.
- Big glow sprites look like white blobs; keep headlight/lamp glows small (≈1–1.3).
- HUD/fx cards anchor at their bottom edge.
- Lamp posts/trees in front of the hero area block shots – remove the one in the way.
