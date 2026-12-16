from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
F='/tmp/claude-0/-home-user-Turab/9001d7c8-2026-5093-a75f-00778a990f65/scratchpad/brand/LuckiestGuy.ttf'
W,H=1080,1920
o=Image.new('RGB',(W,H))
a=Image.open('th/f5001.jpg').crop((245,120,775,1790)).resize((540,1920))
b=Image.open('th/f5002.jpg').crop((285,120,815,1790)).resize((540,1920))
o.paste(a,(0,0)); o.paste(b,(540,0))
o=ImageEnhance.Contrast(ImageEnhance.Color(o).enhance(1.15)).enhance(1.06).convert('RGBA')
# glows at fists
g=Image.new('RGBA',(W,H),(0,0,0,0)); gd=ImageDraw.Draw(g)
for (x,y,c) in [(56,650,(255,140,30)),(490,650,(255,140,30)),(600,650,(70,190,255)),(994,650,(70,190,255))]:
    for r,al in [(110,80),(70,140),(40,210)]:
        gd.ellipse((x-r,y-r,x+r,y+r),fill=c+(al,))
g=g.filter(ImageFilter.GaussianBlur(35))
o=Image.alpha_composite(o,g)
# seam glow
s=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(s).rectangle((526,0,554,H),fill=(255,255,255,200)); s=s.filter(ImageFilter.GaussianBlur(10))
o=Image.alpha_composite(o,s); d=ImageDraw.Draw(o); d.rectangle((536,0,544,H),fill='white')
def T(t,cx,cy,size,col,sw=14):
    f=ImageFont.truetype(F,size); w=d.textlength(t,font=f)
    d.text((cx-w/2+8,cy+10),t,font=f,fill='black',stroke_width=sw,stroke_fill='black')
    d.text((cx-w/2,cy),t,font=f,fill=col,stroke_width=sw,stroke_fill='black')
T('FIRE',270,90,165,(255,120,30))
T('WATER',810,100,140,(70,210,255))
T('+',540,880,230,'white',16)
T('= ?',540,1560,250,(255,225,40),18)
o.convert('RGB').save('Water_And_Fire_thumbnail.jpg',quality=94)
o.convert('RGB').resize((540,960)).save('tprev.jpg')
