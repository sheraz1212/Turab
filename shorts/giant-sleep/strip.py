import os,sys
from PIL import Image, ImageDraw
D=sys.argv[1]; a,b,st=map(int,sys.argv[2:5]); fs=[f for f in range(a,b,st) if os.path.exists(D+'/f%04d.jpg'%f)]
s=Image.new('RGB',(12*160,((len(fs)+11)//12)*285))
for i,f in enumerate(fs):
    im=Image.open(D+'/f%04d.jpg'%f); im.draft('RGB',(405,720)); im=im.resize((160,285)); ImageDraw.Draw(im).text((4,4),str(f),fill='yellow'); s.paste(im,(i%12*160,i//12*285))
s.save('p.jpg',quality=85)
