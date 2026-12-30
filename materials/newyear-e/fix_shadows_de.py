from PIL import Image,ImageDraw
import numpy as np
from scipy import ndimage

D="/workspace/stylish-pv-growth/newyear-pilot-20261230"
slugs=["kimino-mikan-water","fentimans-ginger-beer-275","fever-tree-ginger-beer-200","pom-gyutto-mikan","pokka-chiran-tea"]
sheet=Image.new("RGB",(5*420,760),(238,226,202))

for i,s in enumerate(slugs):
 rgb=np.asarray(Image.open(f"{D}/assets/drinks/{s}.webp").convert("RGB")).astype(float)
 cut=Image.open(f"{D}/assets/cutouts/{s}.webp").convert("RGBA")
 a=np.asarray(cut)[:,:,3].astype(float)/255
 h,w=a.shape
 ys,xs=np.where(a>.5)
 top,bottom=ys.min(),ys.max()
 ph=bottom-top
 yy=np.arange(h)[:,None]
 xx=np.arange(w)[None,:]

 # Retain the original exterior shadow across the full image width.
 # Fade it in gradually near the lower part of the product.
 start=bottom-.20*ph
 end=bottom-.08*ph
 vertical=np.clip((yy-start)/(end-start),0,1)
 vertical=vertical*vertical*(3-2*vertical)

 delta=255-rgb
 # Remove faint compression noise smoothly.
 delta=np.where(delta<3,0,delta)

 # Above the bottom, exclude colored remnants near the cutout edge only
 # where they are not neutral shadows. Keep neutral cast shadows.
 chroma=rgb.max(axis=2)-rgb.min(axis=2)
 neutral=np.clip((65-chroma)/30,0,1)
 below=np.clip((yy-(bottom-.02*ph))/max(1,.03*ph),0,1)
 select=np.maximum(neutral,below)

 weight=vertical*(1-a)*select
 shadow=255-delta*weight[:,:,None]
 sh=Image.fromarray(np.uint8(np.clip(np.round(shadow),0,255)))
 sh.save(f"{D}/assets/cutouts/{s}-shadow.webp",lossless=True)

 bg=np.zeros_like(rgb);bg[:]=[238,226,202]
 comp=Image.fromarray(np.uint8(bg*shadow/255)).convert("RGBA")
 comp.alpha_composite(cut)
 # Crop around the product for inspection.
 box=(max(0,int(xs.min()-.25*w)),max(0,int(top-.05*ph)),min(w,int(xs.max()+.25*w)),min(h,int(bottom+.2*ph)))
 crop=comp.crop(box).convert("RGB")
 crop.thumbnail((410,720))
 sheet.paste(crop,(i*420,20))
 ImageDraw.Draw(sheet).text((i*420+5,3),s,fill="black")
sheet.save("/tmp/shadows-fixed.png")
