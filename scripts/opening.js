// Write the autograph once. Scrolling controls the dissolve, never the pen.
window.createOpening = function(point){
  const track=document.querySelector('#top'), hero=track.querySelector('.hero');
  const mark=hero.querySelector('.overture svg'), art=hero.querySelector('.sculpture');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const paths=Array.from(document.querySelectorAll('#signature-traces path'),p=>p.cloneNode());
  mark.replaceChildren(...paths);
  const lengths=paths.map(p=>p.getTotalLength()), total=lengths.reduce((a,b)=>a+b);
  let delay=0;
  if(!reduced.matches) paths.forEach((path,i)=>{
    const duration=(innerWidth<761?1390:2440)*lengths[i]/total;
    path.style.strokeDasharray='1';
    path.animate([{strokeDashoffset:1,opacity:0},{strokeDashoffset:.985,opacity:1,offset:.015},{strokeDashoffset:0,opacity:1}],{
      duration, delay, fill:'both', easing:['ease-in-out','cubic-bezier(.2,.08,.45,1)','ease-out','cubic-bezier(.28,.05,.64,.98)','ease-in-out','ease-out','cubic-bezier(.14,.56,.31,1)'][i]
    });
    delay+=duration+12;
  });
  const started=performance.now();
  let skipped=false,finished=!!location.hash;
  const surface=[],canvas=hero.querySelector('.formation'),ctx=canvas.getContext('2d');
  const source=document.createElement('canvas');
  const brush=source.getContext('2d',{willReadFrequently:true});
  let run=0,last=-1,frame=0,w,h,side,samples=[],wake=()=>{};
  const clamp=x=>Math.min(1,Math.max(0,x));
  function ease(a,b,t){
    const x=clamp((t-a)/(b-a));
    return x*x*(3-2*x);
  }
  // Rasterise only on layout or language changes, never in the scroll loop.
  function sample(){
    if(!run||!hero.clientWidth)return;
    w=hero.clientWidth;h=hero.clientHeight;
    const box=art.getBoundingClientRect();
    side=box.width;
    const dpr=Math.min(devicePixelRatio,1.6);
    canvas.width=w*dpr;canvas.height=h*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    source.width=w;source.height=h;
    const size=Math.min(w*.145,h*.155,210);
    brush.textAlign='center';brush.textBaseline='middle';
    brush.fillStyle='#f9edd9';
    brush.font='500 '+size+'px Lora,Georgia';
    brush.fillText('Yusuf Mete',w/2,h*.47-size*.5,w*.9);
    brush.fillText('Aloğlu',w/2,h*.47+size*.49,w*.91);
    brush.font='500 '+Math.min(26,Math.max(16,w*.018))+'px DMsans,sans-serif';
    brush.fillStyle='#edb682';
    brush.fillText(hero.querySelector('.slogan').textContent,w/2,h*.47+size*1.36,w*.89);
    const pixels=brush.getImageData(0,0,w,h).data;
    let seed=107;
    const rand=()=> (seed=seed*16807%2147483647)/2147483647;
    samples=[];
    const step=Math.max(2,Math.round(size/43));
    for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step){
      if(pixels[(y*w+x)*4+3]<80)continue;
      const angle=rand()*Math.PI*2,r=Math.min(w,h)*(.024+.115*rand());
      samples.push({x,y,u:Math.cos(angle)*r,v:Math.sin(angle)*r,
        delay:rand()*.1+x/w*.05, radius:step*(.38+rand()*.55),index:rand()});
    }
    wake();
  }
  let stamp=0,settle=1;
  const autoplay=!location.hash&&!reduced.matches;
  let bypass=false;
  function update(now=performance.now()){

    frame=0;
    if(!skipped && (scrollY>4 || reduced.matches || finished)){
      skipped=true;
      if(!finished || paths.some(path=>path.getAnimations().some(a=>a.playState==='running')))
        paths.forEach(path=>path.getAnimations().forEach(a=>a.finish()));
      finished=true;
    }
    const intro=finished?1:ease(delay+250,delay+(innerWidth<761?1280:1940),now-started);
    if(intro===1)finished=true;
    const target=run?Math.min(1,.24*intro+.76*scrollY/run):0;
    // The autograph keeps its original clock. Only the title has a longer tail.
    if(scrollY>4||reduced.matches)bypass=true;
    const oldSettle=settle;
    settle=autoplay&&!bypass?ease(delay+(innerWidth<761?910:1360),delay+(innerWidth<761?1520:2410),now-started):1;
    if(!finished||settle<1)frame=requestAnimationFrame(update);
    if(run){
      const exit=ease(0,1,(scrollY-run)/h);
      track.style.setProperty('--exit',exit);
      track.nextElementSibling.style.setProperty('--edge',ease(.94,1,exit));

    }
    const dt=Math.min(50,Math.max(1,now-stamp));
    stamp=now;
    const gap=target-last;
    const t=!finished||last<0||target<.04||Math.abs(gap)<.00035||scrollY>run+24?target:
      target-Math.sign(gap)*Math.min(.085,Math.abs(gap))*Math.exp(-dt/112);
    if(last===t&&settle===oldSettle)return;
    if(t!==target&&!frame)frame=requestAnimationFrame(update);
    wake();
    last=t;
    track.style.setProperty('--day',1-ease(.005,.184,t));
    track.style.setProperty('--light',ease(.52,.79,t));
    track.style.setProperty('--line-ready',t>.82?'1':'0');
    
    track.style.setProperty('--ink-out',ease(0,.24,t));
    track.style.setProperty('--fade',1-ease(.24,.34,t));
    track.style.setProperty('--metal',ease(.475,.725,t));

    document.body.classList.toggle('at-start',!!run && t<.22);
    art.inert=t<.59;

  }
  function measure(){
    if(!hero.clientWidth)return;
    track.classList.toggle('cinematic',!reduced.matches);
    run=reduced.matches?0:track.offsetHeight-hero.offsetHeight*2;
    last=-1;
    sample();update();wake();
  }
  new ResizeObserver(measure).observe(hero);
  new MutationObserver(sample).observe(hero.querySelector('.slogan'),{childList:true});
  document.fonts.ready.then(measure);
  reduced.addEventListener('change',measure);
  window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(update)},{passive:true});
  measure();
  return {surface,connect(fn){wake=fn},length:()=>run,draw(p){
    const t=run?last:1;
    const drift=1-ease(.51,1,t);
    p.ay+=.78-1.85*drift;
    p.ax+=.18*drift-.14*(1-drift);
    p.az+=.12*(1-drift);
    p.distance=14.4+2.1*drift;
    p.light=1-drift;
    p.line={left:(w-side)/2,top:(h-side)/2,side,w,h,phase:(t-.827)/.166};
    if(!run)return {visible:false,idle:true};
    if(t<.75 || !canvas.hidden)ctx.clearRect(0,0,w,h);
    canvas.hidden=t>=.75;
    if(t>.09&&t<.385){
      const size=Math.min(w*.145,h*.155,210);
      const cut=Math.floor(h*.47+size*1.16);
      const name=ease(.098,.226,t)*(.74+.26*settle),tag=ease(.147,.24,t)*(.42+.58*settle);
      ctx.globalAlpha=name*(1-ease(.302,.385,t));
      ctx.drawImage(source,0,0,w,cut,0,34*(1-name),w,cut);
      ctx.globalAlpha=tag*(1-ease(.302,.385,t));
      ctx.drawImage(source,0,cut,w,h-cut,0,cut+10*(1-tag),w,h-cut);
    }
    if(t>.30&&t<.75){
      ctx.globalAlpha=ease(.30,.365,t)*(1-ease(.57,.68,t));
      const {sin,cos}=Math,ca=cos(p.az),sa=sin(p.az),cb=cos(p.ay),sb=sin(p.ay),cc=cos(p.ax),sc=sin(p.ax);
      const focal=side*p.zoom/(2*Math.tan(33*Math.PI/360));
      for(const dot of samples){
        const k=ease(.326+dot.delay*.82,.505+dot.delay*.86,t),burst=4*k*(1-k);
        const [x,y,z]=surface[Math.floor(dot.index*surface.length)]||point(dot.index*6.28,dot.delay*6);
        const u=x*ca-y*sa,v=x*sa+y*ca,d=z*cb-u*sb;
        const f=focal/(p.distance-p.zoom*(d*cc+v*sc));
        const tx=w/2+(u*cb+z*sb)*f,ty=h/2-(v*cc-d*sc)*f;
        const r=dot.radius*(1-.32*k);
        ctx.fillStyle=dot.index<.34?'#ca8044':'#f8e3c5';
        ctx.fillRect(dot.x+(tx-dot.x)*k+dot.u*burst,dot.y+(ty-dot.y)*k+dot.v*burst,r,r);
      }
    }
    ctx.globalAlpha=1;
    return {visible:t>.475,idle:t<.475};
  }};
};