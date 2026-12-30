from PIL import Image, ImageFilter
import numpy as np, os
from rembg import new_session, remove
D="/workspace/stylish-pv-growth/newyear-pilot-20261230"
os.makedirs(D+"/assets/cutouts",exist_ok=True)
slugs=["kimino-mikan-water","cheerio-cocoa-185","fentimans-ginger-beer-275","fever-tree-ginger-beer-200","pom-gyutto-mikan","pokka-chiran-tea"]
s=new_session("u2net")
sheet=Image.new("RGB",(6*320,760),(83,123,145))
for i,slug in enumerate(slugs):
 im=Image.open(f"{D}/assets/drinks/{slug}.webp")
 if slug=="cheerio-cocoa-185":
  cut=im.convert("RGBA")
 else:
  rgb=im.convert("RGB")
  mask=remove(rgb,session=s,only_mask=True).convert("L").resize(rgb.size)
  a=np.asarray(mask).copy()
  a[a<12]=0
  a[a>243]=255
  cut=rgb.convert("RGBA");cut.putalpha(Image.fromarray(a))
  # Preserve the original baked shadow as a separate multiplied layer beneath the product.
  arr=np.asarray(rgb).astype(np.float32)
  ys,xs=np.where(a>128)
  top,bottom=ys.min(),ys.max()
  yy=np.arange(rgb.height)[:,None]
  xx=np.arange(rgb.width)[None,:]
  darkness=(255-arr.min(axis=2))
  shadow=np.full_like(arr,255)
  # Keep shadow only around and below the base.
  h=bottom-top
  zone=(yy>=bottom-h*.08)&(yy<=bottom+h*.18)&(xx>=xs.min()-rgb.width*.08)&(xx<=xs.max()+rgb.width*.08)
  # Suppress negligible compression noise.
  alpha=a.astype(np.float32)/255
  weight=zone.astype(np.float32)*(1-alpha)
  delta=255-arr
  delta[delta<3]=0
  shadow=255-delta*weight[:,:,None]
  sh=Image.fromarray(np.clip(shadow,0,255).astype("uint8"))
  sh.save(f"{D}/assets/cutouts/{slug}-shadow.webp",lossless=True)
 cut.save(f"{D}/assets/cutouts/{slug}.webp",lossless=True)
 bg=Image.new("RGBA",cut.size,(83,123,145,255))
 if slug!="cheerio-cocoa-185":
  b=np.asarray(bg.convert("RGB")).astype(float)
  sharr=np.asarray(sh).astype(float)
  bg=Image.fromarray((b*sharr/255).astype("uint8")).convert("RGBA")
 bg.alpha_composite(cut)
 bg.thumbnail((320,720))
 sheet.paste(bg.convert("RGB"),(i*320,20))
 print(slug,cut.size,flush=True)
sheet.save("/tmp/cutouts-de.png")

# Remove hard boundaries from the extracted baked shadows.
import runpy
if __name__ == "__main__":
 runpy.run_path(D+"/fix_shadows_de.py",run_name="__main__")
