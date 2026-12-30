(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const button = document.querySelector('.sculpture');
  const canvas = button.querySelector('canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  let scroll = 0;
  let pointerX = 0,
    pointerY = 0,
    rx = 0,
    ry = 0,
    displayScroll = 0;
  let paused = reduced.matches,
    visible = false,
    last = 0,
    frame = 0,
    render;
  // Both views track user rotation relative to their current camera pose.
  window.hatGesture=function(node,enabled,redraw){
    const angle={x:0,y:0};
    let pointer,frame,last,goalX=0,goalY=0;
    function smooth(now){
      const dt=Math.min(48,now-last);
      last=now;
      const gain=1-Math.exp(-dt/(pointer?54:190));
      angle.x+=(goalX-angle.x)*gain;
      angle.y+=(goalY-angle.y)*gain;
      const settled=Math.abs(angle.x-goalX)+Math.abs(angle.y-goalY)<.001;
      if(settled){angle.x=goalX;angle.y=goalY}
      frame=settled?0:requestAnimationFrame(smooth);
      if(enabled())redraw();
    }
    function wake(){
      if(frame)return;
      last=performance.now();frame=requestAnimationFrame(smooth);
    }
    node.onpointerdown=e=>{
      if(!enabled()||e.button!==0||!e.isPrimary)return;
      pointer={id:e.pointerId,x:e.clientX,y:e.clientY,unit:5/Math.min(node.clientWidth,node.clientHeight)};
      goalX=angle.x;goalY=angle.y;
      node.classList.add('turning');
      node.setPointerCapture(e.pointerId);
    };
    node.onpointermove=e=>{
      if(pointer?.id!==e.pointerId)return;
      goalX=Math.max(-1.15,Math.min(1.15,goalX+(e.clientY-pointer.y)*pointer.unit));
      goalY+=(e.clientX-pointer.x)*pointer.unit;
      pointer.x=e.clientX;pointer.y=e.clientY;wake();
    };
    function release(){
      if(!pointer)return;
      const id=pointer.id;pointer=null;
      if(node.hasPointerCapture(id))node.releasePointerCapture(id);
      node.classList.remove('turning');
      angle.y=Math.atan2(Math.sin(angle.y),Math.cos(angle.y));
      goalX=goalY=0;wake();
    }
    node.onlostpointercapture=node.onpointercancel=node.onpointerup=release;
    window.addEventListener('blur',release);
    return {angle,release};
  };
  const grip=window.hatGesture(button,()=>visible&&!button.inert&&!!window.renderFarewell,request);
  const sequence = window.createOpening?.(point);
  function point(a,u=1) {
    const s=Math.sin(a), c=Math.cos(a);
    return [s*(1.53+2.02*u-.34*u**4*s*s),
      -.65+.11*u+u**3*(.78*s**4-.39*c**5)+.05*u*Math.sin(3*a),c*(1.79+1.95*u)];
  }
  function pose(){
    return {zoom:1.03, ax:grip.angle.x+.32+rx*.26+.05+displayScroll*.16,
      ay:grip.angle.y-.52+ry*.54+displayScroll*.63,
      az:-.14-displayScroll*.18};
  }
  const strokes=[document.querySelector('.hero .brim-line path'),document.querySelector('.finale .brim-line path')];
  // The same cubic flourish travels left to right in both scenes.
  function trace(box,incoming,project){
    if(!box)return;
    const path=strokes[Number(incoming)],{phase,w,h,side,left,top}=box;
    if(phase<=0||phase>=1.55){path.style.opacity=0;return}
    const [u,v]=project(incoming?-1:1);
    const edge=left+u*side,baseline=top+v*side;
    const start=incoming?-24:edge-3,span=incoming?edge+27:w+24-start;
    // With little space beside the rim, turn the flourish up into the sky.
    const lift=Math.max(0,Math.min(1,(105-span)/73));
    const bend=Math.min(62,span*.32+lift*35,h*.09);
    const at=(x,y)=>[(start+span*x).toFixed(1),(baseline+bend*y-lift*63*(incoming?1-x:x)).toFixed(1)].join(' ');
    path.setAttribute('d','M'+at(0,0)+' C'+at(.19,.42)+' '+at(.72,-1.13)+' '+at(.48,-.66)+' S'+at(.39,.57)+' '+at(.64,.23)+' Q'+at(.86,-.08)+' '+at(1,0));
    const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
    const draw=ease(phase),erase=ease((phase-1)/.55);
    path.style.strokeDasharray=(draw-erase)+' 2';
    path.style.strokeDashoffset=-erase;
    path.style.opacity=Math.min(1,phase*12,Math.max(0,span/25));
  }
  function hat(T,gl){
    const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
    const scene=new T.Scene(), group=new T.Group(), camera=new T.PerspectiveCamera(33,1,.1,60);
    scene.add(group,new T.HemisphereLight(0xffeddb,0x91482b,1.1));
    function lamp(color,power,x,y,z){
      const light=new T.DirectionalLight(color,power);
      light.position.set(x,y,z); scene.add(light);return light;
    }
    const key=lamp(0xfff2e2,3.15,-4,6,4);
    const rim=lamp(0xffae5c,4.55,3,2,-4);
    lamp(0xffedd5,1.35,-3,-1,-4);

    // Poly Haven Brown Leather, CC0. Keep grain scale consistent around the brim.
    const loader=new T.TextureLoader();
    function hideMap(channel,repeat){
      const tex=loader.load('./assets/leather-'+channel+'.jpg',request);
      tex.wrapS=tex.wrapT=T.RepeatWrapping;
      tex.repeat.set(repeat,1);
      tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
      return tex;
    }
    const hide={
      map:hideMap('Diffuse',4),normalMap:hideMap('nor_gl',4),
      roughnessMap:hideMap('Rough',4),normalScale:new T.Vector2(.54,.54),
      roughness:1,side:T.DoubleSide
    };
    hide.map.colorSpace=T.SRGBColorSpace;
    const leather=new T.MeshStandardMaterial({...hide,vertexColors:true,color:0xcdb8a5});
    const band=new T.MeshStandardMaterial({...hide,color:0xc79868,roughness:.97});
    const brass=new T.MeshStandardMaterial({color:0xbf8e55,metalness:.58,roughness:.38});
    const thread=new T.MeshBasicMaterial({color:0x98704b});
    function mesh(g,m){
      const obj=new T.Mesh(g,m);group.add(obj);return obj;
    }
    function surface(fn,rows,mat,shade){
      const xyz=[],uv=[],colors=[],faces=[];
      const N=160;
      for(let j=0;j<=rows;j++)for(let i=0;i<=N;i++){
        const u=j/rows,a=i*TAU/N,k=j*(N+1)+i;
        const pos=fn(a,u);
        xyz.push(...pos);
        if(mat===leather && i%2===0 && j%2===0) sequence?.surface.push(pos);
        if(fn===capSurface){
          // Project across the top rather than pinching the grain into a pole.
          uv.push(.5+pos[0]/10,.5+pos[2]/2.5);
        }else uv.push(i/N,u);
        const light=shade(a,u);
        colors.push(light,light,light);
        if(i<N&&j<rows)faces.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1);
      }
      const g=new T.BufferGeometry();
      for(const [key,arr,n] of [['position',xyz,3],['uv',uv,2],['color',colors,3]])g.setAttribute(key,new T.Float32BufferAttribute(arr,n));
      g.setIndex(faces);g.computeVertexNormals(); mesh(g,mat);
    }
    // Crown: a rolled shoulder around a recessed cattleman's crease.
    function crown(a,u){
      const s=Math.sin(a),c=Math.cos(a),t=Math.min(1,u/.72);
      const cap=Math.max(0,(u-.72)/.28),q=cap*Math.PI/2;
      const pinch=.22*Math.exp(-((c-.68)**2)/.035)*t*t;
      const roll=.014*Math.sin(5*a+2*t)+.012*Math.sin(11*a+3*t)+.008*Math.sin(17*a-t);
      const radius=(1-.16*t-pinch+roll*t+.025*Math.sin(23*t+3*a)*Math.exp(-((t-.26)**2)*35))*Math.cos(q);
      const x=1.53*s*radius,z=1.79*c*radius;
      const dip=.49*Math.exp(-x*x*3.3)*Math.sin(q)**1.6;
      return [x,-.69+2.03*t+.29*Math.sin(q)-dip-.13*t*z+.042*Math.sin(3*a+.4)*t*Math.cos(q)+.05*t*s*s*Math.cos(q)**2,z];
    }
    const strap=(a,u)=>{const [x,y,z]=crown(a,.024+.125*u);return [x*1.025,y,z*1.025]};
    surface(point,56,leather,(a,u)=>.19+.77*(1-Math.exp(-u*5))+.43*u**19-.25*Math.exp(-((u-.25)**2)*5)*Math.max(0,Math.sin(a)));
    const crownShade=(a,u)=>.22+.72*Math.sqrt(u)-.26*Math.exp(-((u-.149)**2)*850)+.05*Math.sin(7*a+u)*(1-u)+.32*Math.exp(-((u-.78)**2)*150)-.38*Math.max(0,(u-.87)/.13);
    function capSurface(a,u){return crown(a,.72+.28*u)}
    surface((a,u)=>crown(a,.72*u),72,leather,(a,u)=>crownShade(a,.72*u));
    surface(capSurface,36,leather,(a,u)=>crownShade(a,.72+.28*u));
    surface(strap,16,band,()=>1);
    function trim(fn,r,material){
      const path=new T.CatmullRomCurve3(Array.from({length:128},(_,i)=>new T.Vector3(...fn(i*TAU/128))),true);
      mesh(new T.TubeGeometry(path,240,r,8,true),material);
    }
    trim(a=>point(a,1),.036,band);
    for(const u of [0,1])trim(a=>strap(a,u),.019,band);
    const stitches=[];
    for(const fn of [a=>{const p=point(a,.954);p[1]+=.014;return p},...[.13,.87].map(u=>a=>{const [x,y,z]=strap(a,u);return [x*1.006,y,z*1.006]})]){
      for(let i=0;i<152;i++)stitches.push(...fn(i*TAU/152),...fn((i+.59)*TAU/152));
    }
    const seam=new T.BufferGeometry();seam.setAttribute('position',new T.Float32BufferAttribute(stitches,3));
    group.add(new T.LineSegments(seam,new T.LineBasicMaterial({color:thread.color})));
    const stud=new T.SphereGeometry(.052,16,10);
    for(let i=0;i<20;i++){
      const a=i*TAU/20, pin=mesh(stud,brass);
      pin.position.set(...strap(a,.5));
      if(i%5===2){
        pin.scale.setScalar(1.7);
        const ring=mesh(new T.TorusGeometry(.135,.022,8,32),brass);
        ring.position.copy(pin.position).multiplyScalar(1.015);ring.rotation.y=a;
      }
    }
    // Average nearby rim vertices so the anchor glides as the hat rotates.
    const rimPoints=Array.from({length:80},(_,i)=>new T.Vector3(...point(i*TAU/80)));
    const projected=new T.Vector3();
    function anchor(direction){
      let x=0,y=0,total=0;
      for(const vertex of rimPoints){
        projected.copy(vertex).applyMatrix4(group.matrixWorld).project(camera);
        const weight=Math.exp(75*(direction*projected.x-1));
        x+=projected.x*weight;y+=projected.y*weight;total+=weight;
      }
      return [.5+.5*x/total,.5-.5*y/total];
    }
    return p=>{
      const sun=p.light??1;
      key.position.set(-5+4.1*sun+ry,6-rx,4);
      key.intensity=1.16+1.64*sun;
      rim.position.set(5-3.6*sun-ry,2.5+rx,-4);
      rim.intensity=3.94-1.36*sun+.36*ry;
      // Render at the enlarged display size, including paused close-ups.
      const level=Math.ceil((p.screenScale||1)*2)/2;
      const side=Math.min(navigator.deviceMemory<=4?960:1600,Math.ceil(displaySize*level*Math.min(2,Math.max(devicePixelRatio,1.55))));
      if(side && canvas.width!==side) renderer.setSize(side,side,false);
      renderer.setViewport(0,0,canvas.width,canvas.height);
      camera.position.z=p.distance||14.3;
      camera.zoom=p.lens||1;camera.updateProjectionMatrix();
      group.rotation.set(p.ax,p.ay,p.az);group.scale.setScalar(p.zoom);
      renderer.render(scene,camera);
      trace(p.line,!!p.closing,anchor);
    };
  }
  function flatHat(p){
    trace(p.line,false,()=>[.94,.54]);
  }
  function request() {
    if (!paused && !frame && visible && render && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function tick(stamp) {
    frame = 0;
    if (!visible || document.hidden || document.querySelector("main[inert]")) return;
    const dt = Math.min(0.05, (stamp - last) / 1000);
    last = stamp;
    if (!paused) {
      rx += (pointerY - rx) * (1 - Math.exp(-dt * 6));
      ry += (pointerX - ry) * (1 - Math.exp(-dt * 6));
      displayScroll += (scroll - displayScroll) * (1 - Math.exp(-dt * 8));
    }
    const p = pose();
    const shot = sequence?.draw(p,dt,paused);
    if ((!shot || shot.visible) && scroll < .88) {
      p.distance-=displayScroll*2.4;
      render(p);
    }
    const moving=Math.abs(pointerX-ry)+Math.abs(pointerY-rx)+Math.abs(scroll-displayScroll)>.001;
    if (!paused && moving && !shot?.idle && scroll<.88) request();
  }
  const onMotionPreferenceChange = ()=>{
    paused=reduced.matches;
    if(paused)grip.release();
    else if(!render)setup();
    else onScroll();
  };
  if (reduced.addEventListener) reduced.addEventListener('change', onMotionPreferenceChange);
  else reduced.addListener(onMotionPreferenceChange);
  button.addEventListener('pointermove',event=>{
    if(paused||!window.renderFarewell||event.pointerType!=='mouse'||event.buttons)return;
    if(!displaySize)return;
    pointerX=2*(event.clientX-innerWidth/2)/displaySize;
    pointerY=2*(event.clientY-innerHeight/2)/displaySize;request();
  });
  button.onpointerleave = () => {pointerX=pointerY=0;request()};
  const onScroll = () => {
    if(!visible)return;
    const runway = sequence?.length() || 0;
    scroll = Math.min(1, Math.max(0, (scrollY - runway) / innerHeight));
    if(scroll>.05||button.inert)grip.release();
    request();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  document.addEventListener('visibilitychange', request);
  document.addEventListener('close',request,true);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if(visible)onScroll();else grip.release();
  }).observe(button);
  let displaySize=0;
  function resize() {
    displaySize=button.clientWidth;
    const size = Math.min(
      innerWidth < 801 ? 840 : 1350,
      Math.round(displaySize * Math.min(devicePixelRatio, 1.8)),
    );
    if (size && canvas.width !== size) {
      canvas.width = canvas.height = size;
      request();
    }
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(button);
  else window.addEventListener('resize', resize);
  let started=false;
  async function setup() {
    if(started)return;
    started=true;
    resize();
    const T = location.protocol === 'file:' ? null : await import('../vendor/three.min.js').catch(() => null);
    let draw3D;
    try {
      const gl = T && canvas.getContext('webgl2', { alpha: true, antialias: true });
      if(gl)draw3D=hat(T,gl);
    } catch(error) {
      console.warn('Using the static hat because WebGL could not start.',error);
    }
    function farewell(target,t,x=0,y=0,box){
      draw3D({closing:true,line:box,ax:.46-.28*t+x,ay:-1.32+1.36*t+y,az:-.23+.23*t,zoom:.84+.25*t,distance:15.6-1.45*t,light:t});
      target.drawImage(canvas,0,0,target.canvas.width,target.canvas.height);
    }
    function useRenderer(available){
      render=available?draw3D:flatHat;
      window.renderFarewell=available?farewell:null;
      document.documentElement.classList.toggle('static-hat',!available);
      if(!available)grip.release();
      window.dispatchEvent(new Event('hatready'));
      request();
    }
    window.traceFallback=box=>trace(box,true,()=>[.045,.58]);
    if(draw3D){
      canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();useRenderer(false)});
      canvas.addEventListener('webglcontextrestored',()=>useRenderer(true));
    }
    sequence?.connect(request);
    useRenderer(!!draw3D);
  }
  if(!paused)setup();
})();
