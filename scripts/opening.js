// Write the autograph once. Scrolling controls the dissolve, never the pen.
// Shared by both particle canvases. Keep the backing store bounded on large screens.
const canvasRatio=(w,h)=>Math.min(devicePixelRatio, navigator.deviceMemory<=4?1.5:2.5,
  Math.sqrt((navigator.deviceMemory<=4?2400000:6000000)/(w*h)));
// Measure the browser's actual line baselines and advance widths after font loading.
// These masks only seed the animation. The visible type stays in the DOM.
function sampleLettering(ctx,container,lines){
  const probes=Array.from(lines,line=>{
    const marker=document.createElement('i');
    marker.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline';
    line.append(marker);
    return {line,marker};
  });
  const origin=container.getBoundingClientRect();
  ctx.save();
  ctx.textBaseline='alphabetic';
  ctx.textAlign='left';
  for(const {line,marker} of probes){
    const style=getComputedStyle(line),range=document.createRange();
    range.selectNodeContents(line.firstChild);
    const rect=range.getBoundingClientRect();
    ctx.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
    ctx.letterSpacing=style.letterSpacing==='normal'?'0px':style.letterSpacing;
    const width=ctx.measureText(line.textContent).width;
    if(!width)continue;
    ctx.save();
    ctx.translate(rect.left-origin.left,marker.getBoundingClientRect().top-origin.top);
    ctx.scale(rect.width/width,1);
    ctx.fillText(line.textContent,0,0);
    ctx.restore();
  }
  ctx.restore();
  probes.forEach(({marker})=>marker.remove());
}
window.createOpening = function(point){
  const track=document.querySelector('#top'), hero=track.querySelector('.hero');
  const mark=hero.querySelector('.overture svg'), art=hero.querySelector('.sculpture');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const paths=Array.from(document.querySelectorAll('#signature-traces path'),p=>p.cloneNode());
  mark.replaceChildren(...paths);
  const lengths=paths.map(p=>p.getTotalLength()), total=lengths.reduce((a,b)=>a+b);
  let delay=0;
  if(!reduced.matches) paths.forEach((path,i)=>{
    const duration=(innerWidth<761?1600:2800)*lengths[i]/total;
    path.style.strokeDasharray='1';
    path.animate([{strokeDashoffset:1,opacity:0},{strokeDashoffset:.985,opacity:1,offset:.015},{strokeDashoffset:0,opacity:1}],{
      duration, delay, fill:'both', easing:['ease-in-out','cubic-bezier(.14,.56,.31,1)','cubic-bezier(.28,.05,.64,.98)','ease-out'][i]
    });
    delay+=duration+(i===1?35:12);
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
    const dpr=canvasRatio(w,h);
    canvas.width=w*dpr;canvas.height=h*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    source.width=w;source.height=h;
    sampleLettering(brush,hero,hero.querySelectorAll('#title span,.slogan'));
    const pixels=brush.getImageData(0,0,w,h).data;
    let seed=107;
    const rand=()=> (seed=seed*16807%2147483647)/2147483647;
    samples=[];
    const step=Math.max(2,Math.ceil(Math.min(w,h)/(navigator.deviceMemory<=4?225:320)));
    for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step){
      if(pixels[(y*w+x)*4+3]<80)continue;
      const angle=rand()*Math.PI*2,r=Math.min(w,h)*(.01+.035*rand());
      samples.push({x,y,u:Math.cos(angle)*r,v:Math.sin(angle)*r,
        delay:rand()*.045+x/w*.075, radius:Math.min(1.65,step*(.29+rand()*.19)),index:rand()});
    }
    // The camera faces the -Z side at assembly. Keep neighbouring letters
    // moving to neighbouring regions instead of crossing through the centre.
    samples.sort((a,b)=>a.x-b.x||a.y-b.y);
    source.width=source.height=1;
    wake();
  }
  let lastExit=-1,stamp=0,settle=1;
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
    if(run && (last<1||scrollY<=run+h+10||lastExit!==1)){
      const exit=ease(0,1,(scrollY-run)/h);
      lastExit=exit;
      track.style.setProperty('--exit',exit);
      track.nextElementSibling.style.setProperty('--edge',ease(.94,1,exit));

    }
    const dt=Math.min(50,Math.max(1,now-stamp));
    stamp=now;
    const gap=target-last;
    // A large wheel delta must still travel through every transition phase.
    const t=!finished||last<0||reduced.matches||Math.abs(gap)<.0002?target:
      last+gap*(1-Math.exp(-dt/105));
    if(last===t&&settle===oldSettle)return;
    if(t!==target&&!frame)frame=requestAnimationFrame(update);
    wake();
    last=t;
    track.style.setProperty('--day',1-ease(.005,.184,t));
    track.style.setProperty('--light',ease(.415,.575,t));
    track.style.setProperty('--line-ready',t>.82?'1':'0');
    
    track.style.setProperty('--ink-out',ease(0,.24,t));
    track.style.setProperty('--fade',1-ease(.24,.34,t));
    const dissolve=1-ease(.365,.45,t);
    track.style.setProperty('--name',ease(.098,.226,t)*(.74+.26*settle)*dissolve);
    track.style.setProperty('--tag',ease(.147,.24,t)*(.42+.58*settle)*dissolve);
    track.style.setProperty('--metal',ease(.50,.65,t));

    document.body.classList.toggle('at-start',!!run && t<.22);
    art.inert=t<.68;

  }
  function measure(){
    if(!hero.clientWidth)return;
    cancelAnimationFrame(frame);frame=0;
    track.classList.toggle('cinematic',!reduced.matches);
    run=reduced.matches?0:track.offsetHeight-hero.offsetHeight*2;
    last=-1;
    sample();update();wake();
  }
  if (window.ResizeObserver) new ResizeObserver(measure).observe(hero);
  else window.addEventListener('resize', measure);
  new MutationObserver(sample).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.fonts.ready.then(measure);
  if (reduced.addEventListener) reduced.addEventListener('change', measure);
  else reduced.addListener(measure);
  window.addEventListener('scroll',()=>{if(run&&!frame&&(lastExit!==1||scrollY<=run+h))frame=requestAnimationFrame(update)},{passive:true});
  measure();
  return {surface,connect(fn){surface.sort((a,b)=>b[2]-a[2]);wake=fn},length:()=>run,draw(p){
    const t=run?last:1;
    const drift=1-ease(.46,.90,t);
    p.ay+=.78-1.85*drift;
    p.ax+=.18*drift-.14*(1-drift);
    p.az+=.12*(1-drift);
    p.distance=14.4+2.1*drift;
    p.light=1-drift;
    p.line={left:(w-side)/2,top:(h-side)/2,side,w,h,phase:(t-.827)/.166};
    const particles=run&&t>.365&&t<.67;
    if(!canvas.hidden||particles)ctx.clearRect(0,0,w,h);
    canvas.hidden=!particles;
    if(particles){
      ctx.globalAlpha=0.72*ease(.365,.435,t)*(1-ease(.55,.67,t));
      const {sin,cos}=Math,ca=cos(p.az),sa=sin(p.az),cb=cos(p.ay),sb=sin(p.ay),cc=cos(p.ax),sc=sin(p.ax);
      const focal=side*p.zoom/(2*Math.tan(33*Math.PI/360));
      ctx.beginPath();
      ctx.fillStyle='#ebbf8b';
      const stride=surface.length/samples.length;
      for(let i=0;i<samples.length;i++){
        const dot=samples[i];
        const k=ease(.38+dot.delay*.22,.585+dot.delay*.22,t),burst=4*k*(1-k);
        const [x,y,z]=surface[Math.floor((i+dot.index)*stride)]||point(dot.index*6.28,dot.delay*6);
        const u=x*ca-y*sa,v=x*sa+y*ca,d=z*cb-u*sb;
        const f=focal/(p.distance-p.zoom*(d*cc+v*sc));
        const tx=w/2+(u*cb+z*sb)*f,ty=h/2-(v*cc-d*sc)*f;
        const r=dot.radius*(1-.32*k);
        const px=dot.x+(tx-dot.x)*k+dot.u*burst,py=dot.y+(ty-dot.y)*k+dot.v*burst;
        ctx.moveTo(px+r,py);
        ctx.arc(px,py,r,0,Math.PI*2);
      }
      ctx.fill();
    }
    ctx.globalAlpha=1;
    return {visible:t>.49,idle:t<=.49};
  }};
};
