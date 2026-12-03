/* AIHSH patient education. Schematics illustrate mechanisms, not patient measurements. */
const FertilityGuide = (() => {
  'use strict';
  const chapters = [
    {id:'overview', label:'The sperm journey', title:'Production, transport, then measurement.', kicker:'Start with the basics', text:'Sperm develop in the testes, mature in the epididymis and pass through the vas deferens. Gland secretions contribute most of the semen volume.', takeaway:'A semen report measures several different properties. Its appearance or volume cannot tell you the sperm count.', metric:'Count · Movement · Shape · Vitality'},
    {id:'obstructive', label:'Obstructive azoospermia', title:'Sperm are made, but the route is blocked.', kicker:'Azoospermia · transport problem', text:'Obstructive azoospermia can result from a blockage or an absent duct. Sperm production may be preserved, while no sperm reach the ejaculate.', takeaway:'Semen can still be ejaculated. No sperm in semen does not mean no semen, and it does not identify the cause by itself.', metric:'OA · Transport is interrupted'},
    {id:'nonobstructive', label:'Non-obstructive azoospermia', title:'The problem is sperm production.', kicker:'Azoospermia · testicular production', text:'In non-obstructive azoospermia, production is severely impaired. Some testes retain small areas of sperm production. Hormonal, genetic and clinical findings guide assessment.', takeaway:'The tissue patterns below cannot be diagnosed from a semen report alone. A separate diagnostic biopsy is not routinely needed.', metric:'NOA · Production may be patchy'},
    {id:'hormonal', label:'Hormonal causes', title:'The testis may not receive enough stimulation.', kicker:'Azoospermia · hormonal mechanism', text:'In hypogonadotropic hypogonadism, inadequate hypothalamic or pituitary signalling reduces testicular stimulation. This is a non-obstructive mechanism, distinct from a blocked duct.', takeaway:'External testosterone or anabolic steroids can suppress sperm production. Testosterone treatment is not a fertility booster.', metric:'GnRH · FSH · LH · Intratesticular testosterone'},
    {id:'oligo', label:'Oligozoospermia', title:'Fewer sperm in the sample.', kicker:'Count / concentration', text:'Oligozoospermia, often called oligospermia, describes a reduced sperm concentration. Concentration is sperm per millilitre; total sperm number also depends on semen volume.', takeaway:'Low count is different from zero count. The cause and the whole fertility picture matter.', metric:'Fewer sperm · Not necessarily poor movement or shape'},
    {id:'astheno', label:'Asthenozoospermia', title:'Fewer sperm move forward effectively.', kicker:'Motility', text:'Progressive sperm move forward. Non-progressive sperm move without useful forward travel; immotile sperm do not move. Asthenozoospermia describes reduced motility.', takeaway:'An immotile sperm may still be alive. Movement and vitality need different assessments.', metric:'Progressive · Non-progressive · Immotile'},
    {id:'terato', label:'Teratozoospermia', title:'A smaller proportion meet strict shape criteria.', kicker:'Morphology', text:'Teratozoospermia describes a low proportion of sperm with normal forms under strict laboratory criteria. Differences may involve the head, midpiece or tail.', takeaway:'Morphology alone does not establish infertility or predict a baby’s appearance. These enlarged shapes are illustrative.', metric:'Head · Midpiece · Tail'},
    {id:'oat', label:'Combined OAT', title:'Count, movement and shape can overlap.', kicker:'Oligo-astheno-teratozoospermia', text:'OAT is the combination of reduced count, reduced motility and a low proportion of normal forms. These findings can coexist in the same sample.', takeaway:'It is a description of the sample, not a single disease. Assessment looks for the underlying cause.', metric:'Low count + Reduced motility + Altered morphology'},
    {id:'crypto', label:'Cryptozoospermia', title:'Rare sperm become visible after a closer search.', kicker:'Very small numbers', text:'Cryptozoospermia means no sperm are seen in the initial preparation, but rare sperm are detected after centrifugation and careful examination of the pellet.', takeaway:'Azoospermia means no sperm are found even after the appropriate concentrated-pellet examination. Confirmation matters.', metric:'Initial examination · Concentrated pellet'},
    {id:'necro', label:'Necrozoospermia', title:'Vitality asks whether sperm are alive.', kicker:'Vitality', text:'Necrozoospermia describes reduced sperm vitality. A validated vitality test helps distinguish live, immotile sperm from dead sperm.', takeaway:'Stillness alone cannot prove that a sperm is dead. The coloured test below is schematic.', metric:'Motility ≠ Vitality'}
  ];
  const patterns = {
    reduced:{label:'Reduced production',title:'Hypospermatogenesis',text:'All developmental stages may be present, but fewer sperm are produced.'},
    arrested:{label:'Maturation arrest',title:'Maturation arrest',text:'Germ cells are present, but their development stops before mature sperm form.'},
    sertoli:{label:'Sertoli-cell-only pattern',title:'Sertoli-cell-only pattern',text:'Supporting Sertoli cells are seen without germ cells in the sampled tubules. Other areas may differ.'}
  };
  const C={navy:'#173850',teal:'#147c82',orange:'#bc510f',ink:'#263e50',muted:'#516b7d',line:'#c4d5df',pale:'#f0f6f8',white:'#ffffff',purple:'#775495'};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const n=v=>Number(v.toFixed(2));
  const rect=(x,y,w,h,r=14,fill=C.pale,stroke='none')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const line=(x1,y1,x2,y2,color=C.line,width=2,dash='')=>`<path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}" fill="none" stroke="${color}" stroke-width="${width}" ${dash?'stroke-dasharray="'+dash+'"':''} stroke-linecap="round"/>`;
  const txt=(x,y,s,size=15,color=C.ink,anchor='middle',weight=500)=>`<text x="${n(x)}" y="${n(y)}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;
  const circle=(x,y,r,fill,stroke='none',width=1)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  function caption(w,y,s){
    const limit=Math.floor((w-26)/7.2),words=s.split(' '),lines=[''];
    words.forEach(word=>{const i=lines.length-1;if((lines[i]+' '+word).trim().length>limit&&lines[i])lines.push(word);else lines[i]+=(lines[i]?' ':'')+word;});
    return lines.map((part,i)=>txt(w/2,y-(lines.length-1-i)*18,part,14,C.muted)).join('');
  }
  function sperm(x,y,t,angle=0,scale=1,color=C.teal,shape='normal',still=false) {
    const wave=still?0:Math.sin(t*7+x*.07)*5;
    const tail=shape==='tail'?`M-4 0 C-14 -16 -23 15 -16 6 C-12 -6 -30 -8 -31 3`:`M-4 0 Q-13 ${n(wave)} -21 ${n(-wave*.7)} T-38 ${n(wave*.8)}`;
    const head=shape==='head'?`<path d="M6 -6L11 0L5 7L-3 3L-3 -3Z" fill="${color}"/>`:`<ellipse cx="3" cy="0" rx="7" ry="4.5" fill="${color}"/>`;
    return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(angle)}) scale(${n(scale)})"><path d="${tail}" stroke="${color}" stroke-width="1.8" fill="none" stroke-linecap="round"/>${head}${shape==='midpiece'?line(-5,-4,-10,4,color,4):line(-4,0,-10,0,color,3)}</g>`;
  }
  function field(x,y,w,h,count,t,mode='progressive',id='field') {
    let s=`<defs><clipPath id="${id}">${rect(x,y,w,h,12)}</clipPath></defs>${rect(x,y,w,h,12,'#ffffff',C.line)}<g clip-path="url(#${id})">`;
    for(let i=0;i<count;i++){
      const rand=seed=>{const value=Math.sin(seed)*43758.5453;return value-Math.floor(value);};
      const row=rand(i*78.233+5.7),col=rand(i*12.9898+19.3);
      let xx=x+18+col*(w-35),yy=y+20+row*(h-40),a=0,still=false,shape='normal',color=C.teal;
      if(mode==='progressive'||mode==='sparse') {xx=x-30+((col*(w+70)+t*(20+i%4*4))%(w+70));yy+=Math.sin(t*1.5+i)*3;}
      if(mode==='mixed'||mode==='oat') {
        if(i%5===0){xx=x-30+((col*(w+70)+t*23)%(w+70));color=C.teal;}
        else if(i%3===0){still=true;color=C.muted;}
        else{xx+=Math.sin(t*1.3+i)*8;yy+=Math.cos(t*1.3+i)*6;a=(t*65+i*60)%360;color=C.orange;}
      }
      if(mode==='oat')shape=['head','tail','normal','midpiece'][i%4];
      if(mode==='vitality'){still=true;color=i%3===0?C.teal:C.purple;}
      s+=sperm(xx,yy,t+i,a,.72,color,shape,still);
    }
    return s+'</g>';
  }
  function pairLayout(w){return w<540?{a:{x:16,y:56,w:w-32,h:170},b:{x:16,y:282,w:w-32,h:170},h:502}:{a:{x:18,y:66,w:w/2-30,h:222},b:{x:w/2+12,y:66,w:w/2-30,h:222},h:358};}
  function comparison(w,t,kind) {
    const {a,b,h}=pairLayout(w);
    let left='Illustrative comparison',right='',s='';
    if(kind==='oligo') {
      right='Reduced concentration';
      s=field(a.x,a.y,a.w,a.h,26,t,'progressive','compare-a')+field(b.x,b.y,b.w,b.h,6,t,'sparse','compare-b');
    } else if(kind==='astheno') {
      left='Forward movement';right='Reduced motility';
      s=field(a.x,a.y,a.w,a.h,18,t,'progressive','compare-a')+field(b.x,b.y,b.w,b.h,18,t,'mixed','compare-b');
    } else if(kind==='oat') {
      left='Illustrative comparison';right='Combined changes';
      s=field(a.x,a.y,a.w,a.h,24,t,'progressive','compare-a')+field(b.x,b.y,b.w,b.h,7,t,'oat','compare-b');
    } else if(kind==='crypto') {
      left='Initial preparation';right='Concentrated pellet';
      s=field(a.x,a.y,a.w,a.h,0,t,'sparse','compare-a')+field(b.x,b.y,b.w,b.h,1,t*.3,'sparse','compare-b');
      s+=txt(a.x+a.w/2,a.y+a.h/2,'None seen initially',14,C.muted);
    } else {
      left='Immotile sperm';right='Vitality assessment';
      s=field(a.x,a.y,a.w,a.h,14,0,'mixed','compare-a')+field(b.x,b.y,b.w,b.h,14,t,'vitality','compare-b');
      s+=txt(b.x+b.w/2,b.y+b.h+24,'Teal: live · Purple: dead',14,C.muted);
    }
    s+=txt(a.x+a.w/2,a.y-17,left,16,C.navy,'middle',650)+txt(b.x+b.w/2,b.y-17,right,16,C.navy,'middle',650);
    if(kind!=='necro')s+=caption(w,h-14,'Same illustrated field size · no measured values');
    return {s,h};
  }
  function journey(w,t,blocked=false) {
    const mobile=w<540,h=mobile?490:360;
    let s='';
    const points=mobile?[[w/2,92],[w/2,235],[w/2,383]]:[[w*.16,174],[w*.5,174],[w*.84,174]];
    const [a,b,c]=points;
    for(let i=0;i<2;i++){
      const p=points[i],q=points[i+1];s+=line(p[0],p[1],q[0],q[1],C.line,18)+line(p[0],p[1],q[0],q[1],'#e5f0f2',12);
      for(let j=0;j<4;j++){
        const f=((t*.17+j*.24)%1);if(blocked&&i===1&&f>.43)continue;
        s+=sperm(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,t+j,mobile?90:0,.55);
      }
    }
    s+=circle(a[0],a[1],43,'#fff',C.teal,2);
    for(let j=0;j<4;j++)s+=sperm(a[0]-12+(j%2)*24,a[1]-14+Math.floor(j/2)*25,t+j,-20+j*30,.48);
    s+=circle(b[0],b[1],35,'#fff',C.line,2);
    s+=`<path d="M${b[0]-20} ${b[1]-15}q40 -20 35 8t-35 10q-5 20 33 15" fill="none" stroke="${C.teal}" stroke-width="4"/>`;
    s+=circle(c[0],c[1],43,'#fff',C.line,2);
    if(!blocked)for(let j=0;j<3;j++)s+=sperm(c[0]+4,c[1]-18+j*18,t+j,0,.5);
    else s+=txt(c[0],c[1]+5,'0 seen',15,C.navy);
    if(blocked){
      const x=(b[0]+c[0])/2,y=(b[1]+c[1])/2;
      s+=circle(x,y,17,'#fff',C.orange,3)+line(x-8,y-8,x+8,y+8,C.orange,3)+line(x-8,y+8,x+8,y-8,C.orange,3);
      s+=txt(mobile?x-30:x,mobile?y+5:y-28,'Blocked',14,C.orange,mobile?'end':'middle',650);
    }
    if(mobile){
      s+=txt(a[0],a[1]-58,'Testis: sperm production',16,C.navy,'middle',650);
      s+=txt(b[0],b[1]-49,'Epididymis / duct',16,C.navy,'middle',650);
      s+=txt(c[0],c[1]+68,blocked?'No sperm in ejaculate':'Sperm enter the semen',16,C.navy,'middle',650);
    }else{
      s+=txt(a[0],95,'Testis',17,C.navy,'middle',650)+txt(a[0],248,'Production',14,C.muted);
      s+=txt(b[0],95,'Epididymis / duct',17,C.navy,'middle',650)+txt(b[0],248,'Maturation & transport',14,C.muted);
      s+=txt(c[0],95,'Ejaculate',17,C.navy,'middle',650)+txt(c[0],248,blocked?'No sperm seen':'Sperm + gland fluid',14,C.muted);
    }
    return {s:s+caption(w,h-10,'Simplified pathway · not anatomical scale'),h};
  }
  function tissue(w,t,pattern) {
    const cx=w/2,cy=180,r=Math.min(w*.30,113),p=patterns[pattern]||patterns.reduced;
    let s=txt(cx,35,'Inside a seminiferous tubule',17,C.navy,'middle',650);
    s+=circle(cx,cy,r+10,'#eff5f7',C.line,2)+circle(cx,cy,r,'#fff',C.teal,2)+circle(cx,cy,r*.43,'#e9f4f3');
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,x=cx+Math.cos(a)*r*.77,y=cy+Math.sin(a)*r*.77;
      s+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="10" ry="20" transform="rotate(${n(i*30+90)} ${n(x)} ${n(y)})" fill="#c3dfe0"/>`;
      if(pattern!=='sertoli'){
        s+=circle(cx+Math.cos(a)*r*.68,cy+Math.sin(a)*r*.68,5,C.orange);
        if(i%2===0)s+=circle(cx+Math.cos(a)*r*.51,cy+Math.sin(a)*r*.51,4,C.navy);
      }
    }
    if(pattern==='reduced'){
      s+=sperm(cx+10,cy-10,t,-20,.8)+sperm(cx+5,cy+17,t+2,35,.65);
    }else if(pattern==='arrested')s+=txt(cx,cy+5,'Stops early',14,C.orange);
    else s+=txt(cx,cy+5,'No germ cells',13,C.muted);
    s+=txt(cx,331,p.title,17,C.navy,'middle',650);
    s+=txt(cx,357,'Pale teal: supporting Sertoli cells',14,C.muted);
    s+=txt(cx,379,'Orange / navy: germ cells',14,C.muted);
    s+=caption(w,426,'A tissue pattern, not a semen-test diagnosis');
    return {s,h:445};
  }
  function hormonal(w,t) {
    const mobile=w<540,h=mobile?470:366,boxw=mobile?w-56:Math.min(175,w*.27);
    const pts=mobile?[[w/2,62],[w/2,208],[w/2,358]]:[[w*.17,153],[w*.5,153],[w*.83,153]];
    let s='';
    for(let i=0;i<2;i++){
      const a=pts[i],b=pts[i+1];s+=line(a[0],a[1],b[0],b[1],C.line,2,'5 8');
      const f=(t*.13+i*.4)%1;s+=circle(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,5,C.orange);
    }
    pts.forEach((p,i)=>{
      s+=rect(p[0]-boxw/2,p[1]-35,boxw,70,12,'#fff',C.line);
      s+=txt(p[0],p[1]-2,['Hypothalamus','Pituitary','Testis'][i],16,C.navy,'middle',650);
      s+=txt(p[0],p[1]+22,['GnRH signal','FSH + LH','Sperm production'][i],14,C.muted);
    });
    if(mobile)s+=txt(w/2,135,'Inadequate signalling',14,C.orange)+txt(w/2,283,'Reduced stimulation',14,C.orange);
    else s+=txt(w/2,63,'When hormonal drive is insufficient',17,C.navy,'middle',650)+txt(w/2,246,'Reduced stimulation can impair production.',16,C.muted);
    s+=caption(w,h-15,'This is a production mechanism, not a blockage.');
    return {s,h};
  }
  function morphology(w,t) {
    const mobile=w<540,h=mobile?440:350;
    const names=['Typical form','Head difference','Midpiece difference','Tail difference'];
    const shapes=['normal','head','midpiece','tail'];
    let s='';
    for(let i=0;i<4;i++){
      const cols=2,xx=(i%cols+.5)*w/2,yy=(Math.floor(i/cols)+.5)*(h-50)/2+15;
      s+=rect(xx-w/4+10,yy-58,w/2-20,118,12,'#fff',C.line);
      s+=sperm(xx+20,yy-13,t+i,0,1.55,i===0?C.teal:C.orange,shapes[i]);
      const label=names[i].split(' ');s+=txt(xx,yy+26,label[0],14,C.navy,'middle',650)+txt(xx,yy+45,label.slice(1).join(' '),14,C.navy);
    }
    s+=caption(w,h-10,'Enlarged examples · not their proportions in semen');
    return {s,h};
  }
  function renderScene(stage,t,width,pattern='reduced') {
    const w=Math.max(280,Math.min(1000,Math.round(width))),id=chapters[stage].id;
    let d;
    if(id==='overview'||id==='obstructive')d=journey(w,t,id==='obstructive');
    else if(id==='nonobstructive')d=tissue(w,t,pattern);
    else if(id==='hormonal')d=hormonal(w,t);
    else if(id==='terato')d=morphology(w,t);
    else d=comparison(w,t,id);
    return `<svg viewBox="0 0 ${w} ${d.h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="font-family:inherit;display:block;width:100%;height:auto">${d.s}</svg>`;
  }
  const duration=14;
  function advance(state,dt){
    if(!state.playing)return {...state};
    let next={...state,time:state.time+Math.max(0,Math.min(dt,.15))};
    if(next.time>=duration){
      if(next.stage<chapters.length-1){next.stage++;next.time=0;}
      else {next.time=duration;next.playing=false;next.ended=true;}
    }
    return next;
  }
  return {chapters,patterns,renderScene,advance,duration};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=FertilityGuide;
if(typeof document!=='undefined')(() => {
  'use strict';
  const root=document.querySelector('#fertility-guide'); if(!root)return;
  const $=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let state={stage:0,time:0,playing:!motion.matches,ended:false},pattern='reduced',visible=true,last=0,drawn=-1,width=600;
  const stageButtons=all('[data-chapter]'),patternButtons=all('[data-pattern]'),scene=$('.fg-scene');
  function draw(){scene.innerHTML=FertilityGuide.renderScene(state.stage,state.time,width,pattern);$('.fg-progress-fill').style.width=(state.time/FertilityGuide.duration*100)+'%';}
  function update(){
    const c=FertilityGuide.chapters[state.stage];
    $('.fg-kicker').textContent=c.kicker;$('.fg-heading').textContent=c.title;$('.fg-copy').textContent=c.text;$('.fg-takeaway').textContent=c.takeaway;$('.fg-metric').textContent=c.metric;
    $('.fg-position').textContent=`Chapter ${state.stage+1} of ${FertilityGuide.chapters.length}`;
    $('.fg-play').textContent=state.ended?'Replay guide':state.playing?'Pause animation':'Play animation';
    $('.fg-prev').disabled=state.stage===0;$('.fg-next').disabled=state.stage===FertilityGuide.chapters.length-1;
    $('.fg-patterns').hidden=state.stage!==2;
    $('.fg-pattern-copy').textContent=FertilityGuide.patterns[pattern].text;
    $('.fg-scene-description').textContent=c.title+' '+c.text;
    stageButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state.stage)));
    patternButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pattern===pattern)));
    draw();
  }
  function select(index){state={...state,stage:index,time:0,ended:false};last=0;update();}
  stageButtons.forEach(b=>b.addEventListener('click',()=>select(Number(b.dataset.chapter))));
  patternButtons.forEach(b=>b.addEventListener('click',()=>{pattern=b.dataset.pattern;state.time=0;update();}));
  $('.fg-prev').addEventListener('click',()=>{if(state.stage>0)select(state.stage-1);});
  $('.fg-next').addEventListener('click',()=>{if(state.stage<FertilityGuide.chapters.length-1)select(state.stage+1);});
  $('.fg-play').addEventListener('click',()=>{
    if(state.ended)state={stage:0,time:0,playing:true,ended:false};else state.playing=!state.playing;
    last=0;update();
  });
  function resize(){width=Math.max(280,scene.getBoundingClientRect().width);draw();}
  if('ResizeObserver'in window)new ResizeObserver(resize).observe(scene);else window.addEventListener('resize',resize);
  if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;last=0;},{threshold:0.05}).observe(root);
  document.addEventListener('visibilitychange',()=>{last=0;});
  function reduced(){if(motion.matches){state.playing=false;last=0;update();}}
  if(motion.addEventListener)motion.addEventListener('change',reduced);else if(motion.addListener)motion.addListener(reduced);
  function tick(now){
    const dt=last?(now-last)/1000:0;last=now;
    if(state.playing&&visible&&!document.hidden){
      const previous=state.stage,wasPlaying=state.playing;state=FertilityGuide.advance(state,dt);
      if(previous!==state.stage||wasPlaying!==state.playing)update();
      else if(now-drawn>33){draw();drawn=now;}
    }
    window.requestAnimationFrame(tick);
  }
  root.classList.add('fg-ready');resize();update();window.requestAnimationFrame(tick);
})();
