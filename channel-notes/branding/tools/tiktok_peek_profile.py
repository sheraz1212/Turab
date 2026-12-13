import sys, math, numpy as np
from PIL import Image, ImageFilter, ImageDraw
S=1080
logo=Image.open('/home/user/Turab/channel-notes/branding/profile_victor_tales.png').convert('RGBA').resize((S,S),Image.LANCZOS)
L=np.asarray(logo).astype(float)/255; r,g,b,a=L[...,0],L[...,1],L[...,2],L[...,3]
mx=np.maximum(np.maximum(r,g),b); mn=np.minimum(np.minimum(r,g),b); sat=(mx-mn)/(mx+1e-6)
bgpix=(b>r)&(b>g)&(sat>0.3)&(mx>0.22)
vm=((~bgpix)&(a>0.5)).astype(np.uint8)*255
from scipy import ndimage
lab,n=ndimage.label(vm>0); sizes=ndimage.sum(vm>0,lab,range(1,n+1)); big=np.argmax(sizes)+1
vm=ndimage.binary_fill_holes(lab==big).astype(np.uint8)*255
V=Image.fromarray(vm).filter(ImageFilter.GaussianBlur(1))
vl=logo.copy(); vl.putalpha(V); vl=vl.crop(V.getbbox())
# background: purple sunburst + sparkles + gold rim
bg=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(bg); c=S/2
d.ellipse((0,0,S-1,S-1),fill=(62,26,150,255))
for k in range(28):
  a0=k*2*math.pi/28; a1=a0+math.pi/28
  d.polygon([(c,c),(c+900*math.cos(a0),c+900*math.sin(a0)),(c+900*math.cos(a1),c+900*math.sin(a1))],fill=(84,42,182,255))
yy,xx=np.mgrid[0:S,0:S]; rr=np.hypot(xx-c,yy-c)/c
arr=np.asarray(bg).astype(float); sh=np.clip(1.15-0.55*rr,0.45,1.15); arr[...,:3]*=sh[...,None]; arr[...,3]=np.where(rr<=1,255,0)
bg=Image.fromarray(np.clip(arr,0,255).astype(np.uint8),'RGBA'); d=ImageDraw.Draw(bg)
rng=np.random.default_rng(3)
for i in range(22):
  x,y=rng.uniform(90,S-90,2); s=rng.uniform(5,15)
  if math.hypot(x-c,y-c)>c-90: continue
  d.polygon([(x,y-s*2),(x+s*0.45,y-s*0.45),(x+s*2,y),(x+s*0.45,y+s*0.45),(x,y+s*2),(x-s*0.45,y+s*0.45),(x-s*2,y),(x-s*0.45,y-s*0.45)],fill=(255,226,140,235))
for w,col in ((34,(150,98,20,255)),(26,(232,184,72,255)),(12,(255,236,160,255))):
  d.ellipse((w/2-17+17,w/2-17+17,S-1-(w/2-17+17),S-1-(w/2-17+17)),outline=col,width=int(w))
# V placement
vs=float(sys.argv[1]); vw=int(vl.size[0]*vs); vh=int(vl.size[1]*vs); vl=vl.resize((vw,vh),Image.LANCZOS)
vx=int(c-vw/2)-10; vy=int(sys.argv[2])
# character
fr,cx0,cy0,sc,tilt=sys.argv[3],int(sys.argv[4]),int(sys.argv[5]),float(sys.argv[6]),float(sys.argv[7])
ca=np.asarray(Image.open(fr).convert('RGB')).astype(float); gr=ca[...,1]-np.maximum(ca[...,0],ca[...,2])
al=np.clip(1-(gr-30)/60,0,1); ca[...,1]=np.minimum(ca[...,1],np.maximum(ca[...,0],ca[...,2])+10)
ch=Image.fromarray(np.dstack([ca,al*255]).astype(np.uint8),'RGBA'); ch=ch.crop(ch.getbbox())
ch=ch.resize((int(ch.size[0]*sc),int(ch.size[1]*sc)),Image.LANCZOS).rotate(tilt,expand=True,resample=Image.BICUBIC)
lay=Image.new('RGBA',(S,S),(0,0,0,0)); lay.paste(ch,(cx0,cy0),ch)
# hide character below the V top edge (body behind V)
Vfull=Image.new('L',(S,S),0); Vfull.paste(vl.split()[3],(vx,vy))
vf=np.asarray(Vfull)>128; top=np.full(S,S); 
for x in range(S):
  ys=np.nonzero(vf[:,x])[0]
  if len(ys): top[x]=ys[0]
xs=np.nonzero(top<S)[0]; 
for x in range(S):
  if top[x]>=S: top[x]=top[xs.max()] if x>xs.max() else (top[xs.min()] if x<xs.min() else top[x])
cut=int(sys.argv[8]); la=np.asarray(lay).copy()
for x in range(S):
  la[min(S,top[x]+cut):,x,3]=0 if top[x]<S else la[min(S,top[x]+cut):,x,3]
lay=Image.fromarray(la,'RGBA')
out=bg.copy(); out.alpha_composite(lay); 
vlay=Image.new('RGBA',(S,S),(0,0,0,0)); vlay.paste(vl,(vx,vy),vl); out.alpha_composite(vlay)
# hands gripping the V top edge
d=ImageDraw.Draw(out)
for hx in map(int,sys.argv[9].split(',')):
  hy=top[hx]+4; R=22
  d.ellipse((hx-R-5,hy-R-5,hx+R+5,hy+R+5),fill=(250,246,236,255)); d.ellipse((hx-R,hy-R,hx+R,hy+R),fill=(22,20,26,255))
  d.ellipse((hx-R*0.5,hy-R*0.65,hx-R*0.05,hy-R*0.25),fill=(90,90,104,255))
m=Image.new('L',(S,S),0); ImageDraw.Draw(m).ellipse((0,0,S-1,S-1),fill=255); out.putalpha(m)
out.save(sys.argv[10])
