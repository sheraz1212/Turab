from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
F='/tmp/claude-0/-home-user-Turab/9001d7c8-2026-5093-a75f-00778a990f65/scratchpad/brand/LuckiestGuy.ttf'
W,H=1080,1920
o=Image.new('RGB',(W,H))
# top band: clash

# bottom: fire kid | water kid
fk=Image.open('frames/f0066.jpg'); wk=Image.open('frames/f0090.jpg')
def half(im): c=im.crop((110,420,970,1920)); return c.resize((540,int(1500*540/860)))
a,b=half(fk),half(wk)
y0=H-a.size[1]; o.paste(a,(0,y0)); o.paste(b,(540,y0))
top=Image.open('frames/f0026.jpg').crop((40,820,1040,820+int(1000*y0/1080))).resize((1080,y0))
o.paste(top,(0,0))
o=ImageEnhance.Color(o).enhance(1.15)
d=ImageDraw.Draw(o)
d.rectangle((536,y0,544,H),fill='white')
d.rectangle((0,y0-6,W,y0+2),fill='white')
def T(s,cx,cy,size,col,sw=12):
    f=ImageFont.truetype(F,size); w=d.textlength(s,font=f)
    d.text((cx-w/2,cy),s,font=f,fill=col,stroke_width=sw,stroke_fill='black')
T('FIRE',270,y0+40,150,(255,120,30))
T('WATER',810,y0+40,150,(70,210,255))
# big plus
T('+',540,y0+420,220,'white',14)
T('= ?',540,H-300,230,(255,225,40),16)
o.save('Water_And_Fire_thumbnail.jpg',quality=93)
