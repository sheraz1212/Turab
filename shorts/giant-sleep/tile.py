import sys,os; from PIL import Image, ImageDraw
fs=[int(x) for x in open('mids.txt').read().split(',')]; idx=[int(i) for i in sys.argv[2:]]; ims=[]
for i in idx:
    p='st1/f%04d.jpg'%fs[i]
    if not os.path.exists(p): continue
    im=Image.open(p).convert('RGB').resize((216,384)); ImageDraw.Draw(im).text((5,5),str(i),fill='yellow'); ims.append(im)
c=min(9,len(ims)); r=(len(ims)+c-1)//c; sh=Image.new('RGB',(c*216,r*384))
for j,im in enumerate(ims): sh.paste(im,((j%c)*216,(j//c)*384))
sh.save(sys.argv[1],quality=85)
