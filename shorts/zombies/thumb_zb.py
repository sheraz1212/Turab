from PIL import Image, ImageDraw, ImageFont
F='/tmp/claude-0/-home-user-Turab/9001d7c8-2026-5093-a75f-00778a990f65/scratchpad/brand/LuckiestGuy.ttf'
im=Image.open('th/f5001.jpg').convert('RGB').resize((1080,1920),Image.LANCZOS); d=ImageDraw.Draw(im)
def T(txt,y,size,col):
    f=ImageFont.truetype(F,size); w=d.textlength(txt,font=f); x=(1080-w)/2
    d.text((x+8,y+12),txt,font=f,fill=(0,0,0),stroke_width=22,stroke_fill=(0,0,0)); d.text((x,y),txt,font=f,fill=col,stroke_width=18,stroke_fill=(20,10,16))
T('ONLY 12',120,230,(255,214,40)); T('LEFT...',360,200,(255,255,255))
im.save('out/thumbnail_zombies.jpg',quality=93)
