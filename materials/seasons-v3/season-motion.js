(() => {
 const LOOP=6000;
 if(document.body.dataset.direction!=='e')return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frames=[];
 const states=new Map();

 const svg=body=>'<svg viewBox="0 0 40 40" aria-hidden="true">'+body+'</svg>';
 function burst(color,inner){
  let s='<defs><radialGradient id="g-'+color.slice(1)+'"><stop offset="0" stop-color="'+color+'" stop-opacity=".28"/><stop offset=".65" stop-color="'+color+'" stop-opacity=".10"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs><circle cx="20" cy="20" r="20" fill="url(#g-'+color.slice(1)+')"/>';
  for(let i=0;i<24;i++){
   const a=i/24*Math.PI*2,c=Math.cos(a),n=Math.sin(a);
   const r=i%2?15.5:18.5;
   const p=(rr,dy=0)=>(20+c*rr).toFixed(2)+' '+(20+n*rr+dy).toFixed(2);
   s+='<path d="M'+p(5)+' Q'+p(12,.1)+' '+p(r-1.6,.3)+'" stroke="'+color+'" stroke-width="1.8" stroke-linecap="round" opacity=".22" fill="none"/>';
   s+='<path d="M'+p(7)+' L'+p(r-1.4,.3)+'" stroke="'+color+'" stroke-width=".75" stroke-linecap="round" opacity=".95" fill="none"/>';
   s+='<circle cx="'+(20+c*r).toFixed(2)+'" cy="'+(20+n*r+.4).toFixed(2)+'" r="1.05" fill="'+inner+'"/>';
   if(i%2===0)s+='<circle cx="'+(20+c*10).toFixed(2)+'" cy="'+(20+n*10).toFixed(2)+'" r=".65" fill="'+inner+'"/>';
  }
  s+='<circle cx="20" cy="20" r="1.5" fill="'+inner+'"/>';
  return svg(s);
 }
 const maple=color=>svg('<path d="M20 2l3.5 7 5-2-1.4 7 8-2-3 5.4 5 2.2-9 5.2 1.5 4.4-8-3.3-.5 3.8-1.1 0-.5-3.8-8 3.3 1.5-4.4-9-5.2 5-2.2-3-5.4 8 2-1.4-7 5 2z" fill="'+color+'"/><path d="M20 8v29M20 23l-9-5m9 5 9-5" fill="none" stroke="rgba(75,35,20,.45)" stroke-width="1.2" stroke-linecap="round"/>');
 const leaf=color=>svg('<path d="M20 3C34 10 34 26 20 35 7 26 6 11 20 3Z" fill="'+color+'"/><path d="M20 7v31M20 20l-6-5m6 10 6-6" fill="none" stroke="rgba(240,250,210,.65)" stroke-width="1.2"/>');

 const art={
  snow:svg('<circle cx="20" cy="20" r="12" fill="#fff" stroke="rgba(75,105,135,.65)" stroke-width="2"/>'),
  flake:svg('<g stroke="#fff" stroke-width="3.6" stroke-linecap="round" fill="none"><path d="M20 5v30M7 12.5l26 15M7 27.5l26-15M15 7l5 5 5-5M15 33l5-5 5 5M7 18l6.5-2.5-2-6.5M29 36l-.5-6.5L35 28M7 22l6.5 2.5-2 6.5M28.5 11 29 17.5l6 1"/></g>'),
  softSnow:null,
  plum:svg('<path d="M20 7C31 5 34 17 29 26c-3 6-15 8-19 1C5 19 10 8 20 7Z" fill="#c94368"/><path d="M20 11c-5 5-5 15 0 20" fill="none" stroke="#f2a0ae" stroke-width="2" opacity=".7"/>'),
  plumLight:svg('<path d="M20 7C31 5 34 17 29 26c-3 6-15 8-19 1C5 19 10 8 20 7Z" fill="#e47c91"/>'),
  sakura:svg('<path d="M19 11C14 5 7 9 9 18c1 7 6 13 11 17 5-4 11-10 12-17 2-9-5-13-10-7l-1.5 3Z" fill="#ef9fb5" stroke="#d77f99" stroke-width=".8"/><path d="M20 33c-1-7-1-12 0-17" stroke="#fff0f3" stroke-width="1.6" fill="none"/>'),
  sakuraLight:svg('<path d="M19 11C14 5 7 9 9 18c1 7 6 13 11 17 5-4 11-10 12-17 2-9-5-13-10-7l-1.5 3Z" fill="#f7bfd0" stroke="#ce7d95" stroke-width="1"/>'),
  leaf:leaf('#659f3c'),
  leafLight:leaf('#a8c958'),
  red:maple('#c94c2d'),
  orange:maple('#e58b32'),
  goldLeaf:maple('#d6a33c'),
  star:svg('<path d="M20 2c1.5 11 6.5 16 18 18-11.5 2-16.5 7-18 18-1.5-11-6.5-16-18-18 11.5-2 16.5-7 18-18Z" fill="#fff2bd"/>'),
  dragonfly:svg('<g opacity=".8"><path d="M20 18C9 3 1 9 7 16c4 4 9 5 13 5ZM20 20C7 22 3 29 10 29c5 0 8-4 11-7ZM20 18c11-15 19-9 13-2-4 4-9 5-13 5ZM20 20c13 2 17 9 10 9-5 0-8-4-11-7Z" fill="#fffdf0" stroke="#6c7770" stroke-width=".8"/></g><path d="M20 12v23" stroke="#a9432c" stroke-width="3.3" stroke-linecap="round"/><circle cx="20" cy="11" r="2.6" fill="#8e3926"/>'),
  fwGold:burst('#ffd77e','#fff4ce'),
  fwPink:burst('#ff9eaa','#fff0e8'),
  fwBlue:burst('#b4dfef','#f4fcff')
 };

 const cloud='radial-gradient(ellipse 22% 35% at 32% 60%,rgba(255,255,255,.95),transparent 100%),radial-gradient(ellipse 25% 48% at 52% 43%,rgba(255,255,255,.95),transparent 100%),radial-gradient(ellipse 23% 32% at 72% 61%,rgba(255,255,255,.9),transparent 100%)';
 const glow=(c,a=.8)=>'radial-gradient(ellipse at center,rgba('+c+','+a+') 0%,rgba('+c+','+(a*.45)+') 35%,transparent 70%)';
 const streak=c=>'radial-gradient(ellipse at center,rgba('+c+',.95) 0%,rgba('+c+',.5) 35%,transparent 72%)';

 const F=(v)=>v.toFixed(2);
 function tf(x=0,y=0,rot=0,sx=1,sy=sx){
  return 'translate3d('+F(x)+'cqw,'+F(y)+'cqh,0) rotate('+F(rot)+'deg) scale('+F(sx)+','+F(sy)+')';
 }
 function kf(offset,opacity,x=0,y=0,rot=0,sx=1,sy=sx,easing='linear'){
  return {offset,opacity,transform:tf(x,y,rot,sx,sy),easing};
 }
 function pulse(peak=1,low=0,dx=0,dy=0,from=.65,to=1.1,rot=0){
  return [
   kf(0,low,-dx/2,-dy/2,-rot,from,from,'ease-in-out'),
   kf(.5,peak,dx/2,dy/2,rot,to,to,'ease-in-out'),
   kf(1,low,-dx/2,-dy/2,-rot,from,from)
  ];
 }
 function burstKeys(peak=1){
  return [
   kf(0,0,0,0,0,.08,.08,'cubic-bezier(.12,.75,.3,1)'),
   kf(.018,peak,0,0,0,.22,.22,'cubic-bezier(.12,.75,.3,1)'),
   kf(.10,peak,0,.15,0,.88,.88,'ease-out'),
   kf(.17,peak*.92,0,.5,3,1,1,'ease-in-out'),
   kf(.27,0,0,2.8,5,1.08,1.08),
   kf(1,0,0,0,0,.08,.08)
  ];
 }
 function reflectionKeys(peak,spread=1){
  return [
   kf(0,0,0,0,0,.65,1),
   kf(.025,peak*.7,-.6,0,0,.8,1,'ease-out'),
   kf(.07,peak,.8,0,0,1.05,1),
   kf(.11,peak*.65,-.5,0,0,.9,1),
   kf(.15,peak*.9,1.1,0,0,1.15,1),
   kf(.20,peak*.5,-.3,0,0,.95,1),
   kf(.29,0,.7,.4,0,1.1*spread,1),
   kf(1,0,0,0,0,.65,1)
  ];
 }

 // The whole motion layer remains behind every product and its shadow.
 function particles(add,kinds,n,opt={}){
  // Spread most particles into the visible sides, with a few crossing behind the product.
  const xs=[16,84,26,74,13,87,22,78,32,68,18,82,28,72,42,58,14,86,24,76];
  // Add distant particles first so nearer particles overlap them.
  const depths=Array.from({length:n},(_,i)=>i%5===0?0:(i%5===4?2:1));
  const order=[...Array(n).keys()].sort((i,j)=>depths[i]-depths[j]||i-j);
  for(const i of order){
   const depth=depths[i];
   const base=opt.size;
   const mult=depth===0?2.0:(depth===1?2.35+(i%3)*.15:2.8);
   const size=base*mult;
   const peak=depth===0?.72:(depth===1?.96:.98);
   const blur=depth===0?'.65px':'0px';
   const x=xs[i%xs.length];
   const dir=i%3===0?-1:1;
   const sway=opt.sway||6;
   const spin=(i%2?1:-1)*(opt.spin===undefined?150:opt.spin)*(depth===0 ? .7 : 1);
   const startAngle=(i*71)%180;
   const k=[];
   for(let j=0;j<=12;j++){
    const t=j/12;
    const wave=t*Math.PI*2+i*1.7;
    const initial=i*1.7;
    const dx=Math.max(size*.38-x,Math.min(100-size*.38-x,dir*(opt.drift||5)*.65*(t-.5)+sway*.72*Math.sin(wave)));
    const dy=-10+120*t;
    const angle=startAngle+spin*t+22*Math.sin(wave);
    const flutter=opt.flutter===undefined?1:1-(1-opt.flutter)*(.5-.5*Math.cos(t*Math.PI*4+i));
    const opacity=j===0||j===12?0:peak;
    k.push(kf(t,opacity,dx,dy,angle,flutter,1));
   }
   const duration=(opt.duration||4500)*(depth===0?1.18:depth===2?.85:1)*(1+(i%3-1)*.06);
   // Even vertical staggering keeps the card filled at every moment.
   const side=i%2,rank=Math.floor(i/2),perSide=Math.ceil((n-side)/2);
   const phase=(rank/perSide+side*.5/perSide+.11+(i%3)*.013)%1;
   const kind=depth===0&&opt.far?opt.far:kinds[i%kinds.length];
   add(kind,x,0,size,size,k,phase,{duration:Math.round(duration/10)*10,blur});
  }
 }

 art.gold=svg('<path d="M9 8L29 4 35 19 30 34 12 36 5 21Z" fill="#c9952e" stroke="#9c6b19" stroke-width="1"/><path d="M9 8L29 4 23 20 5 21Z" fill="#f3d47e"/><path d="M23 20L35 19 30 34Z" fill="#e6bb55"/>');
 art.goldLight=svg('<path d="M7 11L26 3 35 15 31 31 15 37 4 25Z" fill="#dfb34f" stroke="#aa7924" stroke-width="1"/><path d="M7 11L26 3 22 21 4 25Z" fill="#fff0b5"/><path d="M22 21L31 31 15 37Z" fill="#c18e2e"/>');
 const flakePath='M20 3v34M5.3 11.5l29.4 17M5.3 28.5l29.4-17M14 5l6 6 6-6M14 35l6-6 6 6M4 17l8-2-3-8M36 23l-8 2 3 8M5 25l7 0-2 8M35 15l-7 0 2-8';
 art.flake=svg('<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+flakePath+'" stroke="rgba(67,105,143,.55)" stroke-width="5.5"/><path d="'+flakePath+'" stroke="#fff" stroke-width="3.2"/><circle cx="20" cy="20" r="3.5" fill="#fff"/></g>');
 art.snow=svg('<circle cx="20" cy="20" r="15" fill="#fff" stroke="rgba(80,115,150,.65)" stroke-width="1.8"/>');
 art.sakura=svg('<path d="M20 10C12 2 4 8 6 20c1 9 8 15 14 18 7-4 14-10 14-19C35 8 27 2 20 10Z" fill="#f4a9bf" stroke="#d47794" stroke-width="1.2"/><path d="M20 35C19 26 19 19 20 13c3 8 5 14 2 21" fill="#fff1f4" opacity=".9"/>');
 art.sakuraLight=svg('<path d="M18 9C10 3 3 12 6 22c2 8 8 13 14 16 8-5 14-12 14-20C34 8 28 3 23 10l-3 4Z" fill="#ffdce5" stroke="#dc91a8" stroke-width="1.4"/><path d="M20 35c0-9-1-14 1-20" fill="none" stroke="#f09bb2" stroke-width="2"/>');
 art.blossom=svg([0,72,144,216,288].map(r=>'<path transform="rotate('+r+' 20 20)" d="M20 20C10 17 10 5 16 3l4 3 4-3c6 2 6 14-4 17Z" fill="#f5b0c3" stroke="#d9849e" stroke-width=".8"/>').join('')+'<circle cx="20" cy="20" r="3.5" fill="#fff0d0"/>');
 art.plumFlower=svg([0,72,144,216,288].map(r=>'<ellipse transform="rotate('+r+' 20 20)" cx="20" cy="11" rx="7.5" ry="9" fill="#d75b7c"/>').join('')+'<circle cx="20" cy="20" r="3.8" fill="#ffe4b5"/>');
 art.seaStar=svg('<path d="M20 1c1.8 12 7 17.2 19 19-12 1.8-17.2 7-19 19-1.8-12-7-17.2-19-19C13 18.2 18.2 13 20 1Z" fill="#fffefa" stroke="rgba(30,116,143,.65)" stroke-width="1.5" stroke-linejoin="round"/>');
 art.star=svg('<circle cx="20" cy="20" r="13" fill="#ffe9a3" opacity=".16"/><circle cx="20" cy="20" r="8" fill="#ffe9a3" opacity=".22"/><path d="M20 1c1.8 12 7 17.2 19 19-12 1.8-17.2 7-19 19-1.8-12-7-17.2-19-19C13 18.2 18.2 13 20 1Z" fill="#fff4c4"/>');
 art.dragonfly=svg('<g fill="#fffef5" stroke="#485b5a" stroke-width="1.2" opacity=".95"><path d="M20 18C8 2 0 8 5 16c3 5 10 6 15 5ZM20 21C6 21 1 29 8 31c5 1 10-4 12-9ZM20 18C32 2 40 8 35 16c-3 5-10 6-15 5ZM20 21c14 0 19 8 12 10-5 1-10-4-12-9Z"/></g><path d="M20 12v24" stroke="#b7472c" stroke-width="3.6" stroke-linecap="round"/><path d="M20 18v17" stroke="#e4a15b" stroke-width=".8"/><circle cx="20" cy="10.5" r="3.4" fill="#863b28"/>');
 art.rays=svg('<g fill="#fff4bd"><path d="M4 0H13L31 40H10Z" opacity=".55"/><path d="M22 0H28L40 27V40H36Z" opacity=".35"/><path d="M0 0H2L3 12 0 15Z" opacity=".3"/></g>');

 function lanternKeys(angle,dir){
  return [
   {offset:0,opacity:1,transform:'translate3d(0cqw,0cqh,0) rotate('+(-angle*dir)+'deg)',easing:'ease-in-out'},
   {offset:.5,opacity:1,transform:'translate3d('+(1.5*dir)+'cqw,.4cqh,0) rotate('+(angle*dir)+'deg)',easing:'ease-in-out'},
   {offset:1,opacity:1,transform:'translate3d(0cqw,0cqh,0) rotate('+(-angle*dir)+'deg)'}
  ];
 }
 function lanternGlow(dir){
  const values=[.12,.95,.48,1,.3,.85,.2,.75,.12];
  return values.map((v,i)=>kf(i/(values.length-1),v,3*dir*Math.sin(i/(values.length-1)*Math.PI)**2,0,0,.72+v*.43,.72+v*.43,'ease-in-out'));
 }
 function crossing(points){
  const last=points.length-1;
  return points.map((p,i)=>kf(i/last,(i===0||i===last)?0:(p[4]??1),p[0],p[1],p[2]??0,p[3]??1,p[3]??1));
 }

 const builds={
 'e'(add){
   add('@'+glow('255,242,190,.98'),20,17,76,76,pulse(.98,.05,0,0,.65,1.25),0,{duration:2400});
   add('@'+glow('255,225,145,.95'),20,17,52,52,pulse(.85,.05,0,0,.7,1.3),.0,{duration:2400});
   particles(add,['gold','goldLight'],14,{size:3.2,sway:6,drift:7,spin:240,flutter:.3,duration:4200});
 },
 '1-snow'(add){
   particles(add,['flake','snow','flake','softSnow'],20,{size:4.4,sway:5,drift:6,spin:120,duration:4200,far:'snow'});
 },
 '2-plum'(add){
   particles(add,['plum','plumLight','plum','plumFlower'],12,{size:5.0,sway:7,drift:7,spin:200,flutter:.4,duration:4300});
 },
 '3-sakura'(add){
   particles(add,['sakura','sakuraLight','sakura','blossom'],16,{size:5.7,sway:8,drift:8,spin:210,flutter:.4,duration:4200});
 },
 '4-green'(add){
   [[12,18,48,42],[87,25,42,46],[16,62,44,32],[84,68,40,34]].forEach(([x,y,w,h],i)=>{
    add('@'+glow('255,250,197,.98'),x,y,w,h,pulse(.9,.05,i%2?-10:10,4,.7,1.25),(i*.29)%1,{duration:2400+i*300});
   });
   particles(add,['leaf','leafLight','leaf'],10,{size:5.6,sway:9,drift:6,spin:220,flutter:.35,duration:4200});
 },
 '5a-summer-vacation'(add){
   const dense='radial-gradient(ellipse 25% 29% at 25% 65%,#fff 0 65%,transparent 100%),radial-gradient(ellipse 29% 43% at 43% 43%,#fff 0 65%,transparent 100%),radial-gradient(ellipse 25% 34% at 65% 49%,#fff 0 63%,transparent 100%),radial-gradient(ellipse 24% 25% at 77% 68%,#fff 0 60%,transparent 100%),radial-gradient(ellipse 43% 23% at 50% 72%,rgba(255,255,255,.98) 0 60%,transparent 100%)';
   [[6,19,42,22],[92,9,42,22],[8,13,38,20]].forEach(([x,y,w,h],i)=>{
    // Each cloud crosses the sky; staggered cycles keep moving clouds in view.
    const k=[];
    for(let j=0;j<=10;j++){
      const t=j/10;
      const o=j===0||j===10?0:(j===1||j===9?.7:.92);
      k.push(kf(t,o,-30+220*t,Math.sin(t*Math.PI*2)*1.2));
    }
    add('movingCloud',-5,y,w,h,k,[.12,.55,.82][i],{duration:i===2?7500:6500});
   });
   add('@'+glow('255,244,211,.95'),15,55,42,22,pulse(.75,.05,12,0,.8,1.2),.25,{duration:2300});
   for(let i=0;i<2;i++){
    const pts=i===0?
      [[-15,5,90],[0,0,95],[12,-5,80],[25,-3,100],[39,3,115],[53,0,85],[68,-6,80],[82,-4,95],[110,4,105]]:
      [[15,5,-90],[0,0,-95],[-12,-5,-80],[-25,-2,-100],[-39,3,-110],[-53,-1,-85],[-68,-6,-80],[-82,-3,-95],[-110,3,-90]];
    const k=crossing(pts.map((p,j)=>[p[0],p[1],p[2],j%2?.92:1,.98])).map((q,j,arr)=>q);
    // The second dragonfly uses a slightly lower path.
    add('dragonfly',i===0?0:100,i===0?28:40,15,15,k,i*.5,{duration:4000});
   }
 },
 '5b-fireworks'(add){
   const fw=[
    {kind:'fwGold',c:'255,211,115',x:20,y:15,s:39},
    {kind:'fwPink',c:'255,145,177',x:80,y:16,s:39},
    {kind:'fwBlue',c:'145,220,255',x:23,y:23,s:35},
    {kind:'fwGold',c:'255,190,115',x:77,y:23,s:36}
   ];
   // One new burst every 1.4 seconds.
   fw.forEach((f,i)=>{
    const phase=(1-i*.25+.055)%1;
    const opt={duration:5600};
    add('@'+glow(f.c,.65),f.x,f.y,f.s*1.35,f.s*1.35,burstKeys(.75),phase,opt);
    add(f.kind,f.x,f.y,f.s,f.s,burstKeys(1),phase,opt);
    add('@'+glow(f.c,.95),f.x,47,39,25,reflectionKeys(.85),phase,opt);
    for(let j=0;j<5;j++){
      const w=[25,17,30,20,14][j]*(1+(i%2)*.08);
      add('@radial-gradient(ellipse at center,rgba('+f.c+',1) 0%,rgba('+f.c+',.85) 35%,transparent 72%)',
        f.x+(j%2?2.5:-2),39+j*4,w,2.5,reflectionKeys(.98),phase,opt);
    }
   });
   [[9,39],[30,43],[10,48],[29,54],[70,39],[92,43],[70,48],[90,54]].forEach(([x,y],i)=>{
    add('@'+streak('170,195,225'),x,y,13,1.6,pulse(.65,.08,i%2?4:-4,.5,.7,1.25),(i*.37)%1,{duration:1800+(i%3)*250});
   });
 },
 '5c-festival'(add){
   const lanterns=[
    [7,'red',14],[22,'white',14.5],[36.5,'red2',13.5],[50,'white',14],
    [64,'red',13.5],[78.5,'white',14.5],[93,'red',14]
   ];
   const placed=lanterns.map(([x,type,w],i)=>{
    const h=w*1.5;
    const cord=1+3.2*Math.sin(Math.PI*x/100);
    return {x,type,w,h,y:cord+h/1.25/2,i};
   });
   const strength='radial-gradient(ellipse at center,rgba(255,190,95,1) 0%,rgba(255,165,75,.72) 30%,rgba(255,145,60,.25) 52%,transparent 70%)';
   placed.forEach(({x,w,y,i})=>{
    add('@'+strength,x,y+2,43,40,lanternGlow(i%2?-1:1),(i*.173)%1,{duration:1400+(i%3)*200,blend:'screen'});
   });
   placed.forEach(({x,type,w,h,y,i})=>{
    const angle=(i%2?-1:1)*(11+i%3*2);
    const keys=[
     kf(0,1,0,0,-angle,1,1,'ease-in-out'),
     kf(.5,1,0,0,angle,1,1,'ease-in-out'),
     kf(1,1,0,0,-angle,1,1)
    ];
    add('#assets/festival-'+(type==='white'?'white':type==='red2'?'red2':'red')+'.webp',
        x,y,w,h,keys,(i*.11)%1,{duration:1800+(i%3)*200,topPivot:true,lantern:true});
   });
   // Warm floating lights along the sides.
   [[9,43],[20,53],[13,66],[27,72],[78,43],[91,51],[82,65],[92,75]].forEach(([x,y],i)=>{
    const keys=[
      kf(0,0,0,4,0,.6),
      kf(.2,.95,2,0,0,1),
      kf(.45,.65,-2,-5,0,.8),
      kf(.7,1,3,-10,0,1.1),
      kf(1,0,0,-16,0,.6)
    ];
    add('@radial-gradient(circle,rgba(255,247,207,1) 0 15%,rgba(255,202,112,.9) 28%,rgba(255,180,80,.25) 45%,transparent 70%)',
       x,y,5.5,5.5,keys,(i*.382)%1,{duration:2800+(i%3)*300});
   });
 },
 '5d-beach'(add){
   const pts=[[5,31],[14,33],[25,31],[8,37],[19,38],[30,36],[4,42],[14,43],[25,42],[68,31],[77,33],[87,31],[96,33],[71,37],[82,38],[94,39],[73,43],[86,42],[96,44]];
   pts.forEach(([x,y],i)=>{
    const s=[10,12,8.5,13][i%4];
    add('seaStar',x,y,s,s,pulse(1,0,i%2?2:-2,0,.25,1.2,20),(i*.382)%1,{duration:1300+(i%4)*180});
   });
   [[10,35],[23,40],[11,45],[75,35],[89,36],[78,41],[91,45],[52,34]].forEach(([x,y],i)=>{
    add('@radial-gradient(ellipse at center,rgba(255,255,255,1) 0 20%,rgba(255,255,248,.9) 38%,transparent 72%)',x,y,22,3.2,pulse(1,.05,i%2?7:-7,.7,.6,1.2),(i*.31+.2)%1,{duration:1700+(i%3)*200});
   });
 },
 '6a-autumn'(add){
   particles(add,['red','orange','goldLeaf','red'],14,{size:6.0,sway:8,drift:7,spin:220,flutter:.4,duration:4300});
 },
 '6b-temple'(add){
   particles(add,['goldLeaf','red','orange'],12,{size:5.9,sway:9,drift:-7,spin:-200,flutter:.4,duration:4600});
 },
 '7-christmas'(add){
   const pts=[[10,16],[23,23],[40,5],[57,12],[73,6],[91,15],[85,29],[95,40],[78,43],[17,40],[87,57],[94,70],[18,58],[43,80],[70,86],[92,87]];
   pts.forEach(([x,y],i)=>{
    const s=[10,8,12,9][i%4];
    add(y>55?'goldStar':'star',x,y,s,s,pulse(1,.08,0,0,.35,1.18,25),(i*.382)%1,{duration:1400+(i%4)*200});
   });
   particles(add,['flake','snow','flake'],12,{size:3.7,sway:5,drift:5,spin:100,duration:4200});
 }
 };
 art.movingCloud=svg('<g fill="#fff" style="filter:blur(1.1px)"><ellipse cx="12" cy="23" rx="7" ry="4.5"/><ellipse cx="20" cy="19" rx="7" ry="7"/><ellipse cx="27" cy="22" rx="7" ry="5"/><ellipse cx="20" cy="24" rx="14" ry="4"/></g>');
 art.goldStar=svg('<path d="M20 1c1.8 12 7 17.2 19 19-12 1.8-17.2 7-19 19-1.8-12-7-17.2-19-19C13 18.2 18.2 13 20 1Z" fill="#e6b844" stroke="#b88728" stroke-width="1"/>');

 function sync(st){
  const run=st.visible&&!document.hidden&&!reduced.matches;
  st.layer.toggleAttribute('data-active',run);
  for(const a of st.animations){
   if(run){if(a.playState!=='running')a.play();}
   else if(a.playState!=='paused')a.pause();
  }
 }
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries){
   const st=states.get(e.target);
   if(st){st.visible=e.isIntersecting;sync(st);}
  }
 },{threshold:0});

 function clear(){
  for(const [frame,st] of states){
   observer.unobserve(frame);
   st.animations.forEach(a=>a.cancel());
   st.layer.remove();
  }
  states.clear();
 }
 function render(){
  frames=[...document.querySelectorAll('.StillLife_plinth__Clj6g')];
  clear();
  for(const frame of frames){
   const season=frame.dataset.motionSeason||document.documentElement.dataset.season||'e';
   if(!season||!builds[season])continue;
   if(reduced.matches&&season!=='5c-festival')continue;
   const host=frame.querySelector('.seasonal');
   if(!host)continue;
   const layer=document.createElement('div');
   layer.className='season-motion';
   layer.dataset.seasonMotion=season;
   layer.setAttribute('aria-hidden','true');
   const st={layer,animations:[],visible:false};
   function add(kind,x,y,w,h,keys,phase=0,opt=false){
    if(!opt||typeof opt!=='object')opt={topPivot:!!opt};
    const duration=opt.duration||LOOP;
    const el=document.createElement('div');
    el.className='sm-item';
    const height=h; // heights are expressed in card-width units
    el.style.left=x+'%';el.style.top=y+'%';
    el.style.width=w+'cqw';el.style.height=height+'cqw';
    el.style.marginLeft=(-w/2)+'cqw';el.style.marginTop=(-height/2)+'cqw';
    if(kind[0]==='@')el.style.background=kind.slice(1);
    else if(kind[0]==='#'){el.style.background='center/100% 100% no-repeat url("'+kind.slice(1)+'")';}
    else if(kind==='softSnow')el.style.background='radial-gradient(circle,rgba(255,255,255,1) 0 30%,rgba(255,255,255,.75) 43%,rgba(100,125,150,.35) 55%,transparent 72%)';
    else el.innerHTML=art[kind];
    if(opt.topPivot)el.style.transformOrigin='50% 0%';
    if(opt.blur&&opt.blur!=='0px')el.style.filter='blur('+opt.blur+')';
    else if(['sakura','sakuraLight','blossom','plum','plumLight','plumFlower','leaf','leafLight','red','orange','goldLeaf','gold','goldLight','dragonfly'].includes(kind))el.style.filter='drop-shadow(0 1px 1px rgba(50,35,20,.18))';
    if(opt.blend)el.style.mixBlendMode=opt.blend;
    layer.appendChild(el);
    if(reduced.matches){
      if(opt.lantern){el.classList.add('sm-static');el.style.opacity='1';}
      else el.remove();
      return;
    }
    const converted=keys.map(k=>{
      if(!k.transform)return k;
      return {...k,transform:k.transform.replace(/translate3d\(([^,]+),([^,]+),0\)/g,(_,x,y)=>{
       const xx=parseFloat(x)/w*100;
       const yy=parseFloat(y)/h*100*(y.includes('cqh')?1.25:1);
       return 'translate3d('+xx.toFixed(2)+'%,'+yy.toFixed(2)+'%,0)';
      })};
     });
     st.animations.push(el.animate(converted,{duration,iterations:Infinity,delay:-phase*duration,fill:'both'}));
   }
   builds[season](add);
   host.insertBefore(layer,host.querySelector('.seasonal-floor'));
   states.set(frame,st);
   const r=frame.getBoundingClientRect();
   st.visible=r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;
   sync(st);
   observer.observe(frame);
  }
 }
 window.seasonMotion={render,states,duration:LOOP};
 document.addEventListener('seasonchange',render);
 reduced.addEventListener('change',render);
 document.addEventListener('visibilitychange',()=>{for(const st of states.values())sync(st);});
 render();
})();
