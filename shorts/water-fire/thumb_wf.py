from PIL import Image,ImageDraw,ImageFont
import numpy as np
F='/tmp/claude-0/-home-user-Turab/9001d7c8-2026-5093-a75f-00778a990f65/scratchpad/brand/LuckiestGuy.ttf'
W,H=1080,1920
a=Image.open('th/f5001.jpg').crop((270,0,810,1920)); b=Image.open('th/f5002.jpg').crop((270,0,810,1920))
def sky(im,top,bot,ymax):
    x=np.asarray(im).astype(np.float32); r,g,bb=x[...,0],x[...,1],x[...,2]
    mx=x.max(-1); mn=x.min(-1)
    m=((mn>185)&(mx-mn<40)).astype(np.float32); m[ymax:]=0
    yy=np.linspace(0,1,x.shape[0])[:,None,None]
    grad=np.array(top)[None,None]*(1-yy)+np.array(bot)[None,None]*yy
    x=x*(1-m[...,None])+grad*m[...,None]
    return Image.fromarray(x.clip(0,255).astype(np.uint8))
a=sky(a,(200,30,10),(255,150,40),660)
b=sky(b,(20,110,220),(120,210,255),190)
o=Image.new('RGB',(W,H)); o.paste(a,(0,0)); o.paste(b,(540,0))
d=ImageDraw.Draw(o); d.rectangle((537,0,543,H),fill='white')
def T(t,cx,cy,size,col,sw=14):
    f=ImageFont.truetype(F,size); w=d.textlength(t,font=f)
    d.text((cx-w/2+8,cy+10),t,font=f,fill='black',stroke_width=sw,stroke_fill='black')
    d.text((cx-w/2,cy),t,font=f,fill=col,stroke_width=sw,stroke_fill='black')
T('FIRE',290,470,170,(255,200,40))
T('WATER',790,480,140,(255,255,255))
T('= ?',540,1570,250,(255,225,40),18)
o.save('Water_And_Fire_thumbnail.jpg',quality=95); o.resize((540,960)).save('tprev.jpg')
