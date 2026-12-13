(() => {
    'use strict';
    const root=document.getElementById('arun-response-education');if(!root)return;
    const $=s=>root.querySelector(s),svg=$('.ap-scene'),buttons=[...root.querySelectorAll('[data-stage]')],drugButtons=[...root.querySelectorAll('[data-drug]')];
    const stages=[
      {area:'Hormonal background',label:'Ongoing support',title:'Hormones set the background.',copy:'GnRH signals the pituitary to release LH and FSH. LH stimulates Leydig cells to make testosterone. FSH acts on Sertoli cells to support sperm production.',note:'Testosterone supports desire and tissue function. Sperm production takes weeks; this is not an instant arousal pathway.',players:'GnRH · LH · FSH · Testosterone',a11y:'GnRH signals the pituitary. LH acts on Leydig cells to produce testosterone; FSH acts on Sertoli cells to support sperm production.'},
      {area:'Brain and nerve pathways',label:'Stimulation',title:'The nervous system integrates the signals.',copy:'Thoughts, sights and touch can activate brain and spinal pathways. Dopamine often facilitates sexual response. Serotonin modulates it and commonly restrains ejaculation, with effects that depend on the receptor.',note:'Desire, erection and ejaculation are connected processes, but they are not the same event.',players:'Dopamine · Serotonin · Autonomic nerves',a11y:'Sensory and mental inputs reach brain and spinal pathways, with dopamine and serotonin modulating the response.'},
      {area:'Inside cavernosal smooth muscle',label:'The molecular signal',title:'A nerve signal becomes a chemical signal.',copy:'Cavernous nerves and the vessel lining release nitric oxide, NO. It activates soluble guanylyl cyclase, which converts GTP to cGMP. cGMP activates protein kinase G, reducing intracellular calcium and relaxing smooth muscle.',note:'NO, cGMP and PKG are linked steps, not interchangeable names for the same substance.',players:'NO · sGC · GTP · cGMP · PKG · Ca²⁺',a11y:'Nitric oxide activates soluble guanylyl cyclase. GTP is converted to cGMP, activating PKG and reducing intracellular calcium, so smooth muscle relaxes.'},
      {area:'Erectile tissue, enlarged cross-section',label:'Erection',title:'More blood enters. Less blood leaves.',copy:'Relaxation widens penile arteries and opens the spaces in the corpora cavernosa. These spaces fill with blood. Expansion against the tunica albuginea compresses draining veins and helps retain blood.',note:'Erection is principally a blood-flow event. It does not mean that semen has already moved into the urethra.',players:'Arterial inflow · Sinusoids · Venous compression',a11y:'Blood enters expanding cavernous spaces. Expansion compresses draining veins against the tunica and reduces venous outflow.'},
      {area:'The enzyme that breaks down cGMP',label:'PDE5 control',title:'PDE5 continuously clears the signal.',copy:'PDE5 hydrolyses cGMP into GMP. Sildenafil or tadalafil inhibits PDE5, slowing this breakdown and supporting the erectile response to stimulation.',note:'They do not create sexual desire or automatically cause ejaculation. This shows the mechanism, not a treatment or dosing recommendation.',players:'PDE5 · cGMP · Sildenafil or tadalafil',a11y:'PDE5 converts cGMP to GMP. Selecting sildenafil or tadalafil shows inhibition of PDE5 and reduced cGMP breakdown.'},
      {area:'Seminal tract, simplified internal view',label:'Ejaculation: emission',title:'Semen is assembled in the urethra.',copy:'Predominantly sympathetic activity moves sperm along the vas deferens and adds secretions from the seminal vesicles and prostate. Semen enters the posterior urethra as the bladder neck closes.',note:'Emission is the internal transport phase. It is different from the outward expulsion of semen.',players:'Sympathetic nerves · Vas deferens · Accessory glands',a11y:'Sperm travels along the vas deferens and mixes with gland secretions in the posterior urethra. The bladder neck closes.'},
      {area:'Pelvic muscles and brain perception',label:'Ejaculation: expulsion',title:'A coordinated reflex moves semen out.',copy:'Pudendal motor pathways coordinate rhythmic contractions, especially of the bulbospongiosus muscle. These contractions propel semen along the urethra. Orgasm is the associated brain experience.',note:'Orgasm and ejaculation usually coincide, but either can occur without the other. Erection is not a prerequisite for ejaculation.',players:'Spinal coordination · Pudendal nerve · Pelvic muscles',a11y:'Rhythmic pelvic muscle contractions propel semen through the urethra. Orgasm is a separate brain process that often occurs at the same time.'},
      {area:'Return toward the resting state',label:'Recovery',title:'The erectile signal falls away.',copy:'As stimulation fades, NO signalling decreases. PDE5 continues to remove cGMP and sympathetic tone favours smooth-muscle contraction. Arterial inflow falls and venous drainage increases.',note:'A refractory period often follows orgasm. Its duration varies; the animation is not a countdown or a performance target.',players:'Less NO · cGMP breakdown · Sympathetic tone',a11y:'Reduced nitric oxide signalling and cGMP, together with sympathetic contraction, reduce inflow and restore venous drainage.'}
    ];
    const C={ink:'var(--ap-ink)',muted:'var(--ap-muted)',bg:'var(--ap-bg)',soft:'var(--ap-soft)',line:'var(--ap-line)',orange:'var(--ap-orange)',blue:'var(--ap-blue)',blood:'var(--ap-blood)',green:'var(--ap-green)',rose:'var(--ap-rose)',lo:'var(--ap-light-orange)',lb:'var(--ap-light-blue)',lr:'var(--ap-light-blood)',lg:'var(--ap-light-green)',lp:'var(--ap-light-rose)'};
    const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const num=n=>Math.round(n*100)/100;
    const tx=(x,y,s,size=13,col=C.ink,anchor='middle',weight=400)=>`<text x="${num(x)}" y="${num(y)}" text-anchor="${anchor}" fill="${col}" font-size="${size}" font-weight="${weight}">${esc(s)}</text>`;
    const lines=(x,y,a,size=13,col=C.ink,anchor='middle')=>a.map((s,i)=>tx(x,y+i*(size+6),s,size,col,anchor)).join('');
    const circle=(x,y,r,fill,stroke='none',sw=1,opacity=1)=>`<circle cx="${num(x)}" cy="${num(y)}" r="${num(Math.max(r,.1))}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"/>`;
    const ellipse=(x,y,rx,ry,fill,stroke='none',sw=1)=>`<ellipse cx="${num(x)}" cy="${num(y)}" rx="${num(rx)}" ry="${num(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
    const path=(d,stroke=C.line,sw=2,fill='none',opacity=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
    function poly(points,stroke=C.line,width=2){return path(points.map((p,i)=>(i?'L':'M')+num(p[0])+' '+num(p[1])).join(' '),stroke,width);}
    function pointOn(points,t){const lens=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));let d=lens.reduce((a,b)=>a+b,0)*t;for(let i=0;i<lens.length;i++){if(d<=lens[i]||i===lens.length-1){let q=d/(lens[i]||1);return [points[i][0]+(points[i+1][0]-points[i][0])*q,points[i][1]+(points[i+1][1]-points[i][1])*q];}d-=lens[i];}return points[0];}
    function flow(points,t,col=C.orange,count=4,speed=.18,width=2){let s=poly(points,C.line,width);const a=points[points.length-2],b=points[points.length-1],ang=Math.atan2(b[1]-a[1],b[0]-a[0]);s+=poly([[b[0]-7*Math.cos(ang-.45),b[1]-7*Math.sin(ang-.45)],b,[b[0]-7*Math.cos(ang+.45),b[1]-7*Math.sin(ang+.45)]],col,1.8);for(let i=0;i<count;i++){const p=pointOn(points,((t*speed+i/count)%1+1)%1);s+=circle(p[0],p[1],3.4,col);}return s;}
    function cell(x,y,r,label,col=C.orange,bg=C.lo){return circle(x,y,r,bg,col,1.4)+circle(x-r*.26,y-r*.12,r*.23,C.bg,col,1)+tx(x,y+r+20,label,13);}
    function brain(x,y,scale=1,col=C.ink){return `<g transform="translate(${num(x)} ${num(y)}) scale(${scale})">`+path('M0 38 C-27 43 -57 22 -53 1 C-70 -19 -53 -45 -32 -44 C-26 -64 -2 -68 12 -54 C31 -67 54 -52 56 -34 C80 -28 84 -1 68 10 C76 34 49 50 26 43 L22 62 L10 62 L6 42 C4 42 2 41 0 38Z',col,1.7,C.bg)+path('M12 -54 C-2 -35 16 -25 5 -5 C-4 10 12 22 6 42 M-32 -44 C-34 -23 -11 -30 -15 -11 M-53 1 C-31 -5 -40 22 -19 22 M56 -34 C40 -32 56 -13 34 -11 M68 10 C46 1 55 29 31 25',C.line,1.4)+circle(9,25,5,C.orange)+`</g>`;}
    function tube(x,y,width,height,fill=C.lb){return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${height/2}" fill="${fill}" stroke="${C.line}" stroke-width="1.3"/>`;}
    function hormoneScene(w,h,t){const narrow=w<500,cx=w/2;let s='';
      if(narrow){
        s+=brain(cx-8,69,.55)+tx(cx,129,'Hypothalamus',14)+flow([[cx,143],[cx,178]],t)+tx(cx+26,164,'GnRH',12,C.orange,'start');
        s+=ellipse(cx,198,39,20,C.lo,C.orange,1.4)+tx(cx,203,'Pituitary',13);
        const lx=w*.25,rx=w*.75;
        s+=flow([[cx-20,218],[lx,250],[lx,291]],t,C.orange)+flow([[cx+20,218],[rx,250],[rx,291]],t,C.blue);
        s+=tx(lx-12,266,'LH',13,C.orange)+tx(rx+12,266,'FSH',13,C.blue);
        s+=cell(lx,322,27,'Leydig cell')+cell(rx,322,27,'Sertoli cell',C.blue,C.lb);
        s+=flow([[lx,371],[lx,414]],t,C.orange)+flow([[rx,371],[rx,414]],t,C.blue);
        s+=lines(lx,439,['Testosterone','Desire & tissue','support'],12)+lines(rx,439,['Sperm production','FSH + testicular','testosterone'],12);
        s+=tx(cx,h-20,'Ongoing regulation, not a rapid sexual sequence',11,C.muted);
      }else{
        const a=w*.19,b=w*.47,c=w*.78;
        s+=brain(a-5,132,.8)+tx(a,214,'Hypothalamus',14)+ellipse(b,145,43,28,C.lo,C.orange,1.4)+tx(b,150,'Pituitary',14);
        s+=flow([[a+67,143],[b-52,143]],t)+tx((a+b)/2,123,'GnRH',13,C.orange);
        s+=flow([[b+42,133],[c-66,84],[c-38,84]],t,C.orange)+flow([[b+42,160],[c-66,230],[c-38,230]],t,C.blue);
        s+=tx(c-93,83,'LH',13,C.orange)+tx(c-94,239,'FSH',13,C.blue);
        s+=cell(c,84,30,'Leydig cell')+cell(c,230,30,'Sertoli cell',C.blue,C.lb);
        s+=tx(c,148,'Testosterone',14,C.orange)+tx(c,294,'Sperm production',14,C.blue);
        s+=lines(b,343,['Testosterone supports desire and tissue function.','FSH and testicular testosterone support spermatogenesis.'],13,C.muted);
        s+=poly([[c+34,83],[w-15,83],[w-15,30],[a,30],[a,57]],C.line,1.1)+tx(w*.52,23,'Hormonal feedback',12,C.muted);
      }return s;}
    function stimulationScene(w,h,t){const narrow=w<500,cx=w/2;let s='';
      if(narrow){
        s+=lines(cx,29,['Thoughts · sights · touch'],13,C.muted)+flow([[cx,44],[cx,77]],t,C.orange);
        s+=brain(cx-8,127,.75)+tx(cx,196,'Brain integrates arousal',14);
        s+=tx(w*.25,238,'Dopamine',13,C.orange)+tx(w*.75,238,'Serotonin',13,C.rose);
        s+=lines(w*.25,258,['Often facilitates','sexual response'],11,C.muted)+lines(w*.75,258,['Modulates response','Receptor-dependent'],11,C.muted);
        s+=flow([[cx,288],[cx,327],[cx,367]],t,C.blue,5,.23,3);
        for(let i=0;i<4;i++)s+=tube(cx-16,306+i*15,32,10,C.bg);
        s+=tx(cx,397,'Spinal and cavernous pathways',13)+flow([[cx,410],[cx,448]],t,C.orange);
        s+=ellipse(cx,477,62,22,C.lb,C.blue,1.3)+tx(cx,482,'Erectile tissue',13);
      }else{
        const bx=w*.26,nx=w*.68;
        s+=tx(bx,34,'Sensory & mental inputs',13,C.muted)+flow([[bx,48],[bx,82]],t);
        s+=brain(bx-7,145,1.0)+tx(bx,239,'Brain',14);
        s+=flow([[bx+72,170],[nx-38,170],[nx,219]],t,C.blue,5,.21,2.5);
        for(let i=0;i<5;i++)s+=tube(nx-22,105+i*24,44,15,C.bg);
        s+=tx(nx,89,'Spinal pathways',13)+flow([[nx,235],[nx,283]],t,C.orange,3,.22);
        s+=ellipse(nx,316,74,30,C.lb,C.blue,1.4)+tx(nx,321,'Erectile tissue',14);
        s+=tx(bx,302,'Dopamine',14,C.orange)+tx(bx,325,'Often facilitates sexual response',12,C.muted);
        s+=tx(bx,357,'Serotonin',14,C.rose)+tx(bx,380,'Modulates response; receptor-dependent',12,C.muted);
      }return s;}
    function signalScene(w,h,t){const narrow=w<500;let s='';
      if(narrow){const cx=w/2;
        s+=tx(cx,28,'Cavernous nerves + endothelium',13)+flow([[cx,42],[cx,78]],t,C.orange);
        s+=circle(cx-11,99,17,C.lo,C.orange)+circle(cx+13,99,14,C.lb,C.blue)+tx(cx-11,104,'N',13)+tx(cx+13,104,'O',13)+tx(cx,141,'Nitric oxide',13);
        s+=flow([[cx,153],[cx,191]],t,C.orange)+ellipse(cx,222,54,26,C.lb,C.blue,1.4)+tx(cx,227,'sGC enzyme',14);
        s+=tx(w*.22,273,'GTP',13,C.muted)+flow([[w*.33,268],[w*.62,268]],t,C.orange)+tx(w*.77,273,'cGMP',14,C.orange);
        s+=flow([[cx,290],[cx,331]],t,C.orange)+circle(cx,358,24,C.lp,C.rose,1.3)+tx(cx,363,'PKG',13);
        s+=flow([[cx,389],[cx,422]],t,C.rose)+tx(cx,446,'Intracellular Ca²⁺ decreases',13);
        s+=tube(30,469,w-60,28,C.lg)+tx(cx,488,'Smooth muscle relaxes',13,C.green);
      }else{const a=w*.14,b=w*.43,c=w*.76;
        s+=lines(a,40,['Nerves +','endothelium'],13,C.muted)+circle(a-10,110,21,C.lo,C.orange)+circle(a+16,110,17,C.lb,C.blue)+tx(a-10,115,'N',14)+tx(a+16,115,'O',14)+tx(a,160,'Nitric oxide',14);
        s+=flow([[a+40,110],[b-62,110]],t,C.orange)+tx((a+b)/2,87,'activates',12,C.muted);
        s+=ellipse(b,110,55,35,C.lb,C.blue,1.5)+tx(b,115,'sGC',16)+tx(b,162,'Soluble guanylyl cyclase',12,C.muted);
        s+=flow([[b+61,110],[c-36,110]],t,C.orange)+tx((b+c)/2,88,'GTP → cGMP',13);
        s+=circle(c,110,31,C.lo,C.orange,1.4)+tx(c,115,'cGMP',14);
        s+=flow([[c,150],[c,230]],t,C.orange)+circle(c,264,31,C.lp,C.rose,1.4)+tx(c,269,'PKG',14);
        s+=flow([[c-38,264],[b+56,264]],t,C.rose)+tx(b,296,'Less intracellular Ca²⁺',13);
        s+=flow([[b-80,264],[a+42,264]],t,C.green)+ellipse(a,264,42,15,C.lg,C.green,1.3)+lines(a,310,['Smooth muscle','relaxes'],13,C.green);
        s+=tx(w/2,383,'cGMP is a messenger. PKG is a protein kinase.',12,C.muted);
      }return s;}
    function tissueScene(w,h,t,recovery=false){
 const g=recovery?1-Math.min(t/12,1):Math.min(t/12,1),cx=w/2,cy=h*.49,r=Math.min(w*.173,71)*(0.70+.30*g),dx=Math.min(w*.205,85);
 let s='<defs><radialGradient id="tissueGlow"><stop stop-color="#fff0ec"/><stop offset="1" stop-color="#e6a5a6"/></radialGradient></defs>';
 s+=tx(cx,25,recovery?'Less blood enters':'Blood enters through arteries',14,C.blood);
 s+=ellipse(cx,cy,dx*2.18,dx*1.57,'#fff5ed','#b9958e',2);
 for(const dir of [-1,1]){
 const x=cx+dir*dx;
 s+=circle(x,cy,r,'url(#tissueGlow)','#aa4758',2);
 for(let k=0;k<8;k++){const a=k*Math.PI/4;s+=circle(x+r*.66*Math.cos(a),cy+r*.66*Math.sin(a),r*(.11+g*.118),'#bc4157','#fff',1,.55+g*.38)}
 s+=circle(x,cy,r*(.16+.17*g),'#b52f48');
 s+=flow([[x,49],[x,cy-r],[x,cy]],t,C.blood,2+Math.round(g*5),.06+.2*g,2+g*4);
 s+=flow([[x,cy+r],[x,cy+dx*1.75],[cx+dir*dx*.4,h-68]],t,C.blue,1+Math.round((1-g)*4),.05+.15*(1-g),5-3*g);
 }
 s+=tx(cx,h-44,recovery?'More blood drains through veins':'Less blood leaves through veins',14,C.blue);
 s+=tx(cx,h-17,recovery?'Tissue softens':'Erectile tissue expands',14,C.ink);
 return s;
}
function pdeScene(w,h,t,drug){const narrow=w<500,cx=w/2,cy=narrow?240:191;const inhibited=drug!=='none',col=inhibited?C.orange:C.blue;let s='';
      s+=tx(cx,35,inhibited?(drug==='sildenafil'?'Sildenafil':'Tadalafil')+' inhibits PDE5':'PDE5 breaks down cGMP',16);
      s+=tx(cx,60,narrow?(inhibited?'cGMP breakdown slows':'cGMP is hydrolysed to GMP'):(inhibited?'Breakdown is slowed; the existing signal persists':'cGMP is hydrolysed to GMP'),12,C.muted);
      s+=path(`M${cx-51} ${cy-43} C${cx-78} ${cy-12} ${cx-66} ${cy+45} ${cx-25} ${cy+52} C${cx+5} ${cy+75} ${cx+63} ${cy+43} ${cx+58} ${cy+11} L${cx+20} ${cy+10} L${cx+20} ${cy-15} L${cx+57} ${cy-15} C${cx+63} ${cy-49} ${cx+12} ${cy-63} ${cx-9} ${cy-49} Z`,col,1.7,C.bg);
      s+=tx(cx-17,cy+7,'PDE5',15);
      const left=narrow?32:70,right=w-left;
      if(narrow){
        s+=circle(cx,117,20,C.lo,C.orange,1.3)+tx(cx,122,'cGMP',12)+flow([[cx,145],[cx,cy-62]],t,C.orange,3,.23);
        if(inhibited){s+=tube(cx+12,cy-17,48,28,C.lo)+tx(cx+36,cy+2,'block',11,C.orange)+flow([[cx-76,cy+20],[left,cy+20],[left,388],[cx-25,388]],t,C.orange,4,.16)+circle(cx,388,22,C.lo,C.orange,1.3)+tx(cx,393,'cGMP',12)+tx(cx,438,'More cGMP remains available',13,C.orange);}
        else{s+=flow([[cx,cy+62],[cx,360]],t,C.blue,3,.18)+circle(cx,388,22,C.lb,C.blue,1.3)+tx(cx,393,'GMP',13)+tx(cx,438,'The relaxation signal is reduced',13,C.muted);}
        s+=lines(cx,480,['Sexual stimulation is still required.','No dose or time-to-effect is depicted.'],11,C.muted);
      }else{
        s+=circle(left+23,cy,26,C.lo,C.orange,1.3)+tx(left+23,cy+5,'cGMP',13)+flow([[left+57,cy],[cx-77,cy]],t,C.orange,4,.22);
        if(inhibited){s+=tube(cx+15,cy-17,54,28,C.lo)+tx(cx+42,cy+2,'block',11,C.orange)+flow([[cx+45,cy-22],[cx+91,cy-70],[right-50,cy-70]],t,C.orange,4,.13)+circle(right-20,cy-70,26,C.lo,C.orange,1.3)+tx(right-20,cy-65,'cGMP',13)+lines(right-20,cy+5,['Signal','retained'],12,C.orange);}
        else{s+=flow([[cx+75,cy],[right-51,cy]],t,C.blue,4,.18)+circle(right-20,cy,26,C.lb,C.blue,1.3)+tx(right-20,cy+5,'GMP',14);}
        s+=tx(cx,316,inhibited?'Less cGMP breakdown supports smooth-muscle relaxation.':'cGMP removal happens during the response, not just afterward.',13,C.muted);
        s+=tx(cx,354,'Stimulation is still needed to activate NO signalling.',13);
        s+=tx(cx,382,'Mechanism comparison only. No dose or time-to-effect is depicted.',11,C.muted);
      }return s;}
    function tractScene(w,h,t,expulsion=false){const narrow=w<500,cx=narrow?w*.55:w*.49,cy=narrow?142:104;let s='';
      s+=ellipse(cx,cy,45,36,C.lb,C.blue,1.4)+tx(cx,cy+5,'Bladder',13);
      s+=path(`M${cx} ${cy+36} V${cy+85}`,C.blue,5);
      s+=poly([[cx-13,cy+45],[cx+13,cy+45]],C.orange,4);
      const py=cy+115,vy=py-38,lx=narrow?34:cx-128,rx=narrow?w-29:cx+128;
      s+=ellipse(cx,py,37,26,C.lo,C.orange,1.4)+tx(cx,py+5,'Prostate',12);
      s+=ellipse(lx+12,vy,16,25,C.lp,C.rose,1.3)+ellipse(rx-12,vy,16,25,C.lp,C.rose,1.3);
      s+=flow([[lx+27,vy],[cx-25,py-10]],t,C.rose,3,.18)+flow([[rx-27,vy],[cx+25,py-10]],t,C.rose,3,.18);
      const start=[lx,py+105],vas=[start,[lx-14,py+66],[lx-14,cy-29],[cx-58,cy-29],[cx-45,vy],[cx-20,py]];
      s+=ellipse(start[0],start[1],17,23,C.bg,C.line,1.3)+flow(vas,t,C.orange,expulsion?2:5,.11,2.3);
      const uy=py+139,channel=[[cx,py+30],[cx,uy-28],[cx+31,uy-3],[cx+59,uy-3]];
      s+=poly(channel,C.lb,14)+poly(channel,C.blue,1.4);
      if(expulsion){s+=flow(channel,t,C.orange,5,.35,2);for(let i=0;i<3;i++){const pulse=.5+.5*Math.sin(t*5-i*.6);s+=ellipse(cx,py+49+i*21,23-pulse*6,7,C.bg,C.orange,1.5+pulse*2);}}
      else{for(let i=0;i<6;i++)s+=circle(cx+Math.sin(i*2)*7,py+23+(i%3)*9,2.4,C.orange);}
      if(narrow){
        s+=tx(w/2,24,expulsion?'Rhythmic muscle contractions':'Internal transport and mixing',14);
        s+=tx(cx,78,'Bladder neck closes',12,C.orange)+poly([[cx,83],[cx+59,83],[cx+59,cy+45],[cx+18,cy+45]],C.line,1);
        s+=tx(w/2,cy+72,'Seminal vesicles',12,C.rose);
        s+=lines(12,py+146,['Sperm','from epididymis'],11.5,C.muted,'start');
        s+=tx(cx+42,uy+28,'Urethra',12,C.blue);
        s+=lines(w/2,h-68,expulsion?['Pudendal motor signals coordinate expulsion.','Orgasm is a separate brain experience.']:['Sperm + gland secretions form semen.','Semen enters the posterior urethra.'],11.5,C.muted);
      }else{
        s+=tx(cx,36,'Bladder neck closes',12,C.orange)+poly([[cx+9,40],[cx+63,40],[cx+63,cy+45],[cx+18,cy+45]],C.line,1);
        s+=tx(lx+4,vy-39,'Seminal vesicles',12,C.rose)+tx(lx-37,cy-47,'Vas deferens',12,C.muted);
        s+=lines(lx,py+144,['Sperm from','epididymis'],12,C.muted);
        s+=tx(cx+105,py+53,'Posterior urethra',12,C.blue)+poly([[cx+35,py+46],[cx+55,py+46]],C.line,1);
        s+=tx(cx+86,uy+26,expulsion?'Semen moves out':'Urethral channel',12,C.orange);
        if(expulsion){s+=brain(w-88,101,.55,C.ink)+tx(w-81,162,'Orgasm',14)+tx(w-81,182,'Brain experience',11,C.muted);s+=lines(w-86,270,['Pudendal nerve','Pelvic muscle','contractions'],12,C.muted);}
        s+=tx(w/2,403,expulsion?'Expulsion and orgasm often coincide, but can occur separately.':'Emission is driven predominantly by sympathetic pathways.',12,C.muted);
      }return s;}
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');let stage=0,elapsed=0,paused=media.matches,ended=false,raf=0,last=0,lastDraw=0,visible=true,width=660,drug='none',manualDrug=false;
    function sceneMarkup(w,idx,t,chosen='none'){const h=w<500?552:426;let art='';switch(idx){case 0:art=hormoneScene(w,h,t);break;case 1:art=stimulationScene(w,h,t);break;case 2:art=signalScene(w,h,t);break;case 3:art=tissueScene(w,h,t);break;case 4:art=pdeScene(w,h,t,chosen);break;case 5:art=tractScene(w,h,t);break;case 6:art=tractScene(w,h,t,true);break;case 7:art=tissueScene(w,h,t,true);break;}return {h,art};}
    const cues=[["The brain sends a message.","The pituitary releases hormones.","These signals support the testes."],["A thought or touch can start arousal.","Nerves carry the signal.","The signal reaches erectile tissue."],["Nerves release nitric oxide.","A messenger called cGMP increases.","Smooth muscle relaxes so blood can enter."],["Follow the red dots entering the tissue.","The two chambers fill and expand.","Less blood leaves, helping maintain firmness."],["PDE5 breaks down the relaxing signal.","Compare the signal with PDE5 blocked.","These medicines still need sexual stimulation."],["Sperm move through the ducts.","Glands add fluid to form semen.","Semen collects in the urethra."],["Pelvic muscles contract in pulses.","The pulses push semen out.","Orgasm and ejaculation can occur separately."],["The relaxing signal fades.","Less blood enters and more drains away.","The tissue returns toward its resting size."]];
  const watch=root.querySelector('.watch-guide');
  let lastCue='';
  function cue(index,time){
    if(!watch)return;
    const part=Math.min(2,Math.floor(time/6)),key=index+'-'+part;
    if(key===lastCue)return;
    lastCue=key;watch.hidden=false;
    const tab=root.querySelector('[data-stage="'+index+'"],[data-chapter="'+index+'"]');
    if(tab && part===0){const row=tab.parentElement;if(row.scrollWidth>row.clientWidth)row.scrollLeft+=tab.getBoundingClientRect().left-row.getBoundingClientRect().left-10;}
    watch.querySelector('p').textContent=cues[index][part];
    watch.querySelector('strong').textContent='Watch • '+(part+1)+' / 3';
    watch.querySelectorAll('i').forEach((bar,j)=>bar.classList.toggle('filled',j<=part));
  }
  if(watch)watch.querySelector('button').addEventListener('click',()=>{paused=false;selectStage(stage);run();});
  function draw(){cue(stage,elapsed/1000);const out=sceneMarkup(width,stage,elapsed/1000,drug);svg.setAttribute('viewBox',`0 0 ${width} ${out.h}`);svg.innerHTML=out.art;$('.ap-progress-fill').style.width=((stage+Math.min(elapsed/18000,1))/8*100)+'%';}
    function syncDrug(){drugButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.drug===drug)));}
    function controls(){ $('.ap-play').textContent=ended?'Replay animation':paused?'Play animation':'Pause animation';$('.ap-play').setAttribute('aria-pressed',String(!paused&&!ended));$('.ap-prev').disabled=stage===0;$('.ap-next').disabled=stage===7; }
    function selectStage(next){stage=next;elapsed=0;ended=false;manualDrug=false;drug='none';syncDrug();const s=stages[stage];$('.ap-scene-area').textContent=s.area;$('.ap-stage-label').textContent=s.label;$('.ap-heading').textContent=s.title;$('.ap-copy').textContent=s.copy;$('.ap-takeaway').textContent=s.note;$('.ap-players').textContent=s.players;svg.setAttribute('aria-label',s.a11y);buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.stage)===stage)));$('.ap-drug').hidden=stage!==4;$('.ap-position').textContent=`Chapter ${stage+1} of 8 · Illustrative timing`;controls();draw();}
    function tick(now){raf=0;if(paused||!visible||document.hidden){last=0;return;}const dt=last?Math.min(now-last,80):0;last=now;elapsed+=dt;if(stage===4&&!manualDrug){const next=elapsed<6000?'none':elapsed<12000?'sildenafil':'tadalafil';if(next!==drug){drug=next;syncDrug();}}if(elapsed>=18000){if(stage<7)selectStage(stage+1);else{elapsed=18000;ended=true;paused=true;controls();draw();return;}}if(now-lastDraw>=33){draw();lastDraw=now;}raf=requestAnimationFrame(tick);}
    function run(){if(!paused&&!visible)return;if(!paused&&!document.hidden&&!raf){last=0;raf=requestAnimationFrame(tick);}}
    function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    buttons.forEach(b=>b.addEventListener('click',()=>{selectStage(Number(b.dataset.stage));run();}));
    drugButtons.forEach(b=>b.addEventListener('click',()=>{manualDrug=true;drug=b.dataset.drug;syncDrug();draw();}));
    $('.ap-play').addEventListener('click',()=>{if(ended){selectStage(0);paused=false;}else paused=!paused;controls();if(paused)stop();else run();});
    $('.ap-prev').addEventListener('click',()=>{if(stage>0)selectStage(stage-1);run();});$('.ap-next').addEventListener('click',()=>{if(stage<7)selectStage(stage+1);run();});
    new ResizeObserver(()=>{width=Math.max(260,Math.round(svg.getBoundingClientRect().width));draw();}).observe(svg.parentElement);
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)run();else stop();},{threshold:0}).observe(root);
    media.addEventListener('change',e=>{paused=e.matches;controls();if(paused)stop();else run();});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else run();});
    width=Math.max(260,Math.round(svg.getBoundingClientRect().width)||660);selectStage(0);run();
  })();
