import asyncio,glob,os,shutil
from playwright.async_api import async_playwright
from motion_common import *
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch()
  ctx=await b.new_context(viewport={"width":1242,"height":1560},record_video_dir="/tmp/rv",record_video_size={"width":1242,"height":1560})
  pg=await ctx.new_page()
  await load(pg,"e")
  await arrange(pg,["1-snow","3-sakura","5b-fireworks","6a-autumn"],560)
  n=await pg.evaluate("document.getAnimations().length")
  st=await pg.evaluate("[...window.seasonMotion.states.values()].map(s=>s.animations.filter(a=>a.playState==='running').length)")
  print("anims",n,st)
  await pg.wait_for_timeout(9000)
  v=pg.video
  await ctx.close(); path=await v.path(); await b.close()
  print(path)
asyncio.run(main())
