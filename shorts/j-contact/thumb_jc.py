from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
import sys
d=sys.argv[1]; out=sys.argv[2]
bg=Image.open(d+'/th/f0140.jpg').convert('RGB')
bg=ImageEnhance.Brightness(bg).enhance(1.15); bg=ImageEnhance.Color(bg).enhance(1.25); bg=ImageEnhance.Contrast(bg).enhance(1.1)
W,H=bg.size
ph=Image.open(d+'/th/f0080.jpg').crop((70,0,1020,1080))
ph=ph.resize((560,int(560*1080/950)))
# rounded phone with white rim + glow
m=Image.new('L',ph.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,ph.size[0]-1,ph.size[1]-1),48,fill=255)
fr=Image.new('RGBA',(ph.size[0]+40,ph.size[1]+40),(0,0,0,0)); fd=ImageDraw.Draw(fr)
fd.rounded_rectangle((0,0,fr.size[0]-1,fr.size[1]-1),66,fill=(15,15,20,255),outline=(255,255,255,255),width=8)
fr.paste(ph,(20,20),m)
fr=fr.rotate(-7,expand=True,resample=Image.BICUBIC)
glow=Image.new('RGBA',(W,H),(0,0,0,0)); gx,gy=40,H-fr.size[1]-120
ga=fr.split()[3].filter(ImageFilter.GaussianBlur(40))
glow.paste((110,255,160,170),(gx,gy),ga)
c=bg.convert('RGBA'); c=Image.alpha_composite(c,glow); c.alpha_composite(fr,(gx,gy))
dr=ImageDraw.Draw(c)
# red circle around "Asleep" area: approx in phone coords (preview 90..315, 285..320) -> scale
F=d+'/../brand/LuckiestGuy.ttf'
def T(txt,cx,y,size,fill,sw=14):
    f=ImageFont.truetype(F,size); w=dr.textlength(txt,font=f)
    dr.text((cx-w/2+10,y+12),txt,font=f,fill='black',stroke_width=sw,stroke_fill='black')
    dr.text((cx-w/2,y),txt,font=f,fill=fill,stroke_width=sw,stroke_fill='black')
T('2:04 AM...',W/2,70,190,'white')
T("'ASLEEP'?",W/2,280,210,(255,45,45))
c.convert('RGB').save(out,quality=95)
