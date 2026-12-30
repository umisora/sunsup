D="/workspace/stylish-pv-growth/season-samples-20261230"
LABELS={
 "e":"正月",
 "1-snow":"雪・冬",
 "2-plum":"梅",
 "3-sakura":"桜",
 "4-green":"新緑",
 "5a-summer-vacation":"夏：夏休み",
 "5b-fireworks":"夏：花火",
 "5c-festival":"夏：夏祭り",
 "5d-beach":"夏：ビーチ",
 "6a-autumn":"秋：紅葉",
 "6b-temple":"秋：お寺",
 "7-christmas":"クリスマス",
}
FONT="/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"

async def load(pg,k="e",extra=""):
 await pg.goto(f"file://{D}/mock.html?direction=e&season={k}&capture=1"+extra,wait_until="load")
 await pg.evaluate("""async()=>{
  await document.fonts.ready;
  await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
 }""")
 await pg.wait_for_timeout(100)

async def arrange(pg,keys,cw):
 await pg.evaluate("""async ({keys,labels,cw})=>{
  const source=document.querySelector('li[data-slug="kimino-mikan-water"] .StillLife_plinth__Clj6g').cloneNode(true);
  source.querySelectorAll('.season-motion').forEach(e=>e.remove());
  const wrap=document.createElement('div');
  wrap.className='record-grid';
  const single=keys.length===1;
  const cols=single?1:(keys.length==4?2:4);
  const gap=single?20:18;
  const style=document.createElement('style');
  style.textContent='html,body{margin:0!important;padding:'+(single?32:18)+'px '+gap+'px!important;background:#fff8ee!important;box-sizing:border-box!important;overflow:hidden!important}'
   +'.record-grid{display:grid;grid-template-columns:repeat('+cols+','+cw+'px);gap:'+(single?0:14)+'px '+gap+'px;justify-content:center;}'
   +'.record-grid figure{margin:0;width:'+cw+'px}'
   +'.record-grid figcaption{font:500 '+(single?18:25)+'px/'+(single?52:48)+'px "Zen Kaku Gothic New","Noto Sans CJK JP",sans-serif;text-align:center;color:#2c281f;white-space:nowrap;}';
  document.head.appendChild(style);
  for(const k of keys){
   const f=source.cloneNode(true);
   if(k!=='e'){
    f.dataset.motionSeason=k;
    f.querySelector('.de-glow').style.display='none';
    f.querySelector('.seasonal-front').style.display='none';
    f.querySelector('.seasonal-bg').style.backgroundImage='url("plates/'+k+(k==='7-christmas'?'.webp':'-photo.webp')+'")';
   }
   const fig=document.createElement('figure');
   fig.appendChild(f);
   const c=document.createElement('figcaption');c.textContent=labels[k];fig.appendChild(c);
   wrap.appendChild(fig);
  }
  [...document.body.children].forEach(e=>{if(e.tagName!=='SCRIPT')e.style.display='none';});
  document.body.appendChild(wrap);
  await Promise.all([...wrap.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));
  await Promise.all([...wrap.querySelectorAll('.seasonal-bg')].map(async e=>{
   const u=getComputedStyle(e).backgroundImage;
   const im=new Image();im.src=u.slice(5,-2).replace(/^"|"$/g,'');await im.decode();
  }));
  await document.fonts.load('500 25px "Zen Kaku Gothic New"',Object.values(labels).join(''));
  await document.fonts.ready;
  window.seasonMotion.render();
  window.scrollTo(0,0);
 }""",{"keys":keys,"labels":LABELS,"cw":cw})
 await pg.wait_for_timeout(100)

async def seek(pg,t):
 await pg.evaluate("""async t=>{
  for(const a of document.getAnimations()){a.pause();a.currentTime=t;}
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 }""",t)
