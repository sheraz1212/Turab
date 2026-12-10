"""16:9 long-video subtitles: chunks of up to 6 words in the lower third, current word yellow.
Usage: python3 captions_a.py frames frames_cap work/words.json"""
import sys, os, json, glob
from PIL import Image, ImageDraw, ImageFont
src, dst, wj = sys.argv[1:4]; os.makedirs(dst, exist_ok=True)
words = json.load(open(wj)); FPS = 30
font = next(p for p in ("/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf") if os.path.exists(p))
F = ImageFont.truetype(font, 58)
chunks, cur = [], []
for i, w in enumerate(words):
    cur.append(w)
    end = w["w"].rstrip().endswith((".", "?", "!", ",", "…")) or len(cur) >= 6 or i + 1 == len(words) or words[i + 1]["who"] != w["who"] or words[i + 1]["s"] - w["e"] > 0.35
    if end: chunks.append(cur); cur = []
for fp in sorted(glob.glob(os.path.join(src, "f*.jpg"))):
    k = int(os.path.basename(fp)[1:5]); t = k / FPS
    im = Image.open(fp).convert("RGB")
    ch = next((c for c in chunks if c[0]["s"] - 0.05 <= t < c[-1]["e"] + 0.25), None)
    if ch:
        d = ImageDraw.Draw(im); toks = [w["w"].strip() for w in ch]; sp = d.textlength(" ", font=F)
        tw = sum(d.textlength(x, font=F) for x in toks) + sp * (len(toks) - 1); x = (im.width - tw) / 2; y = im.height * 0.83
        for w, s_ in zip(ch, toks):
            on = w["s"] <= t < max(w["e"], w["s"] + 0.12) or (w is ch[-1] and t >= w["e"])
            d.text((x + 3, y + 4), s_, font=F, fill=(0, 0, 0), stroke_width=7, stroke_fill=(0, 0, 0))
            d.text((x, y), s_, font=F, fill=(255, 214, 40) if on else (255, 255, 255), stroke_width=6, stroke_fill=(14, 12, 18))
            x += d.textlength(s_, font=F) + sp
    im.save(os.path.join(dst, os.path.basename(fp)), quality=95)
print("captions ok")
