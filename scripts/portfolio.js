const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const projects=[
 {slug:'karga',name:['Karga UAV','Karga İHA'],tone:'#192130',cover:'karga-home',
 url:'https://kargaiha.com',tech:'HTML, CSS, JavaScript',
 role:['Head of Software','Yazılım Başkanı'],
 intro:['A bilingual home for a student UAV team. Visitors can explore the aircraft project, meet the team and book a conversation.','Öğrencilerin oluşturduğu Karga İHA takımı için iki dilli tanıtım sitesi. Ziyaretçiler projeyi inceleyebilir, ekibi tanıyabilir ve görüşme planlayabilir.'],
 scenes:[
 ['karga-home',['Introducing Karga','Karga’yı tanımak'],['I built a Turkish and English introduction so visitors can get to know the students behind the aircraft and find the team brief in one place.','Karga’yı ilk kez duyanların aracı geliştiren öğrencileri tanıyabileceği ve takım dosyasına ulaşabileceği Türkçe ve İngilizce bir giriş hazırladım.']],
 ['karga-work',['Inside the aircraft','İHA’nın arkasındaki ekip'],['I grouped the work by discipline so visitors can see how aircraft design, avionics and autonomous flight software fit together.','İHA tasarımı, aviyonik ve otonom uçuş yazılımının birbirini nasıl tamamladığını göstermek için çalışmaları uzmanlık alanlarına ayırdım.']],
 ['karga-process',['From a sketch to a test','Çizimden denemeye'],['I used the questions the team asks at each stage to tell the story of a prototype, from choosing materials to testing the electronics and software together.','Bir prototipin yolculuğunu takımın her aşamada sorduğu sorularla anlattım. Hangi malzeme uygun? Elektronik ve yazılım birlikte nasıl çalışıyor? Denemeden ne öğrendik?']],
 ['karga-team',['A conversation with Karga','Karga ile görüşme'],['I paired team profiles with appointment booking so visitors can find the people behind each discipline and arrange a conversation without leaving the site.','Ziyaretçilerin kimin hangi alanda çalıştığını öğrenip ekiple doğrudan görüşebilmesi için üye profillerini ve randevu takvimini aynı sayfada bir araya getirdim.']]]},
 {slug:'functional',name:['Functional','Functional'],tone:'#123c33',cover:'functional-catalog',
 url:'https://ymetealoglu.xyz/',tech:'React, TypeScript, Vite, Tauri',
 role:['Web & desktop','Web ve masaüstü'],
 intro:['A bilingual toolkit with 40 on-device tools for images, PDFs, text, code, audio and video. It runs in the browser and as a desktop app for Windows and macOS.','Görsel, PDF, metin, kod, ses ve video için cihazda çalışan 40 araçtan oluşan iki dilli bir uygulama. Tarayıcıda ve Windows ile macOS üzerinde masaüstü uygulaması olarak çalışıyor.'],
 scenes:[
 ['functional-catalog',['One catalogue','Tek katalog'],['I organised 40 tools into categories and added featured tools and favourites for quick access. The interface works across desktop and mobile browsers.','40 aracı kategorilere ayırdım. Öne çıkan araçlar ve favoriler hızlı erişim sağlıyor. Arayüz masaüstü ve mobil tarayıcılara uyum sağlıyor.']],
 ['functional-search',['A keyboard shortcut','Klavye kısayolu'],['Ctrl or Cmd + K opens a searchable palette. Results can be selected with the arrow keys and opened with Enter.','Ctrl veya Cmd + K ile arama paleti açılıyor. Sonuçlar ok tuşlarıyla seçilip Enter ile açılabiliyor.']],
 ['functional-tool',['Files stay on the device','Dosyalar cihazda kalır'],['The image converter accepts multiple files and lets users choose the output format and quality. Processing happens on the device.','Görsel dönüştürücü birden fazla dosya alıyor ve çıktı biçimiyle kaliteyi seçmeye izin veriyor. İşlem cihaz üzerinde gerçekleşiyor.']],
 ['functional-phone',['Tools on a phone','Telefonda araçlar'],['The mobile tool view keeps categories, favourites and recent tools within reach through the bottom navigation.','Mobil araç ekranındaki alt menü kategorilere, favorilere ve son kullanılan araçlara erişim sağlıyor.']]]},
 {slug:'eduvoiy',name:['Eduvoiy','Eduvoiy'],tone:'#dceaff',cover:'eduvoiy-home',
 url:'https://www.eduvoiy.com/',role:['Team project','Ekip projesi'],
 intro:['I worked with a team on Eduvoiy, a site that helps students compare the cost of studying abroad. It brings tuition fees and living costs together so students can see how far their budget might take them.','Eduvoiy’i bir ekiple birlikte geliştirdik. Yurt dışında okumak isteyen öğrenciler, okul ücretlerini ve yaşam giderlerini bir arada görerek bütçelerine uygun seçenekleri karşılaştırabiliyor.'],
 scenes:[
 ['eduvoiy-home',['Where to start','İlk adım'],['Students can search for a university they already have in mind or explore countries by their estimated annual costs.','Öğrenciler akıllarındaki üniversiteyi arayabiliyor veya ülkeleri tahmini yıllık giderlere göre keşfedebiliyor.']],
 ['eduvoiy-budget',['One budget, several destinations','Tek bütçe, farklı ülkeler'],['Moving the budget slider changes which countries fall within reach. The chart shows the range of costs in each country before scholarships.','Öğrenciler yıllık bütçelerini değiştirdikçe karşılayabilecekleri ülkeler de değişiyor. Grafik, her ülke için burslar hesaba katılmadan önceki gider aralığını gösteriyor.']],
 ['eduvoiy-universities',['A university shortlist','Üniversite listesi'],['Each card pairs a campus photo with the location and estimated yearly cost. Students can save universities to revisit as they narrow down their choices.','Her kartta kampüs fotoğrafı, üniversitenin konumu ve tahmini yıllık giderler yer alıyor. Öğrenciler ilgilerini çeken üniversiteleri kaydedip daha sonra tekrar inceleyebiliyor.']]]},
 {slug:'infellas',name:['Infellas','Infellas'],tone:'#1628a4',cover:'infellas-home-en',
 url:'https://infellas.com/',role:['Co-founder','Kurucu ortak'],
 intro:['A friend and I started Infellas for students with an idea and no team yet. They can draft a pitch, find funding opportunities and meet people who want to build with them.','Infellas’ı bir arkadaşımla birlikte kurduk. Bir fikri olan ama henüz ekibi olmayan öğrencilerden yola çıktık. Öğrenciler burada fikirlerini anlatan kısa bir sunum hazırlayabilir, destek programlarını inceleyebilir ve birlikte çalışacakları kişilerle tanışabilir.'],
 scenes:[
 ['infellas-home-en',['What if it works?','Ya olursa?'],['We open with a question that comes up early in any project. From there, students can explore opportunities or introduce their own startup.','Ana sayfayı bir projeye başlarken aklımıza gelen o soruyla açtık. Öğrenciler buradan fırsatları keşfedebilir veya kendi girişimlerini tanıtabilir.']],
 ['infellas-studio-en',['A first pitch in five answers','Beş yanıtla ilk sunum'],['Idea Studio turns five short answers into a pitch as you type. In this example, a student proposes a way to find an open workbench on campus.','Fikir Atölyesi’nde öğrenciler beş soruyu yanıtlarken sunum taslağı da şekilleniyor. Bu örnekte bir öğrenci, kampüs atölyesinde boş çalışma tezgâhı bulmayı kolaylaştıran bir fikir anlatıyor.']],
 ['infellas-opportunities-en',['Finding the right support','Uygun desteği bulmak'],['A team looking for a grant can skip straight to funding, then narrow the list by project stage, city and application deadline.','Hibe arayan bir ekip doğrudan destek programlarına geçip listeyi projenin aşamasına, şehre ve son başvuru tarihine göre daraltabiliyor.']],
 ['infellas-team-en',['Who’s missing from the team?','Ekipte kime ihtiyaç var?'],['Founders can describe the role, the skills they need and how the team works. A student can see whether the team needs a co-founder or a teammate and whether they can join remotely.','Kurucular aradıkları kişiyi, gereken becerileri ve çalışma düzenini tarif edebiliyor. Öğrenciler de ekibin bir kurucu ortak mı yoksa ekip arkadaşı mı aradığını ve uzaktan katılıp katılamayacaklarını görebiliyor.']]]}
];
const main=$('main'), reader=$('#reader'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
let lang='en';
try{if(localStorage.getItem('yma-language-choice')==='tr')lang='tr'}catch{}
const tr=pair=>pair[lang==='tr'?1:0];
function src(file){
 if(/^karga-(home|work|team|mobile|process)$/.test(file)){
  const version=file==='karga-team'?'e7a8992':'785c7bf';
  return 'assets/'+file+'-'+lang+'.webp?v='+version;
 }
 const localized=lang==='tr'&&/^(functional-|portfolio-|eduvoiy-)/.test(file)?'-tr':'';
 return 'assets/'+file+localized+(file.includes('.')?'':'.webp')+(file.startsWith('functional-')?'?v=121':'');
}
const pic=(file,title)=>'<img loading="lazy" src="'+src(file)+'" alt="'+tr(title)+'">';
const art={
 eduvoiy:'<span class="edu-brand"><img src="assets/eduvoiy-logo.webp" alt="">Eduvoiy</span>',
 karga:'<img src="assets/karga-acik.webp" alt="">',
 functional:'<img src="assets/functional.svg?v=121" alt="Functional">',
 infellas:'<img src="assets/infellas-logo.svg" width="124" height="32" alt="">'
};
function cover(p){
 return `<div class="cover ${p.slug}" aria-hidden="true">${art[p.slug]||pic(p.cover,p.name)}</div>`;
}
// Keep the cards bound to ScrollTrigger and preserve keyboard focus across translations.
$('.work-grid').innerHTML=projects.map(p=>`<a href="#works/${p.slug}" style="--tone:${p.tone}">${cover(p)}<h3 data-en="${p.name[0]}" data-tr="${p.name[1]}"></h3></a>`).join('');
function localize(){
 document.documentElement.lang=lang;
 for(const el of all('[data-en]')){
   el.dataset.tr??=el.textContent;
   el.textContent=el.dataset[lang];
 }
 for(const image of all('[data-screen]')){
   if(image instanceof SVGElement)image.setAttribute('href',src(image.dataset.screen));
   else image.src=src(image.dataset.screen);
 }
 all('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.lang===lang));
}
let activeSlug;
// The reader owns its scroll. The document retains the list's geometry even
// when a browser restores its fragment position during a history traversal.
history.scrollRestoration='manual';
function route(translate=false){
 if(location.hash==='#works/fonksiyonel')history.replaceState(history.state,'','#works/functional');
 const hash=location.hash.slice(1),p=projects.find(p=>hash==='works/'+p.slug);
 if(hash&&!p&&!['top','projects','about','method','contact'].includes(hash))history.replaceState(null,'',location.pathname+location.search);
 const returning=!reader.hidden;
 const readerY=reader.scrollTop;
 if(p)activeSlug=p.slug;
 document.body.classList.toggle('reading',!!p);
 main.inert=!!p;reader.hidden=!p;
 document.querySelector('.skip').hidden=!!p;
 document.title='Yusuf Mete Aloğlu — '+(p?tr(p.name):tr(['Portfolio','Portfolyo']));
 if(p){
  const back='<a href="#projects">← '+tr(['Selected Works','Seçili İşler'])+'</a>';
  reader.style.setProperty('--tone',p.tone);
  reader.innerHTML=`${back}<h1>${tr(p.name)}</h1><p>${tr(p.intro)}</p>
  <div>${[tr(p.role),p.tech].filter(Boolean).join(' · ')}</div>
  ${cover(p)}
  ${p.scenes.map(([file,title,copy])=>`<section><a target="_blank" rel="noopener" href="${src(file)}">${pic(file,title)}</a><div><h4>${tr(title)}</h4><p>${tr(copy)}</p></div></section>`).join('')}
  <nav><a target="_blank" rel="noopener" href="${p.url}">${tr(['Visit Website','Siteyi ziyaret et'])} ↗</a>${back}<a href="#contact">${tr(['Get in Touch','İletişim'])}</a></nav>`;
  reader.scrollTop=translate?readerY:0;
  if(!translate)reader.querySelector('a').focus({preventScroll:true});
 }else{

  if(!translate){
   const dest=document.getElementById(hash)||$('#top');
   const entry=history.state;
   const restore=projects.some(item=>item.slug===entry?.listFor)&&Number.isFinite(entry.listY);
   if(restore){
     const card=$('.work-grid .'+entry.listFor).parentElement;
     scrollTo({top:entry.listY,behavior:'instant'});
     const bounds=card.getBoundingClientRect();
     if(bounds.bottom<=0||bounds.top>=innerHeight)card.scrollIntoView({block:'center',behavior:'instant'});
     card.focus({preventScroll:true});
   }else{
     dest.scrollIntoView({behavior:'instant'});
     if(returning||document.activeElement.matches('#menu a,.skip')){
       dest.tabIndex=-1;
       dest.focus({preventScroll:true});
     }
   }
   if(returning)window.dispatchEvent(new Event('scroll'));
  }
 }
 requestAnimationFrame(syncLanguage);
 if(!translate&&!reduced.matches&&p&&!changing){
   reader.querySelectorAll('h1,p:first-of-type').forEach((node,i)=>{
     if(node.parentElement===reader)node.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'none'}],{duration:650,delay:100+i*95,fill:'backwards',easing:'ease-out'});
   });
 }
}
localize();
all('.lang button').forEach(b=>b.onclick=()=>{
 if(lang===b.lang)return;
 const change=()=>{
 lang=b.lang;try{localStorage.setItem('yma-language-choice',lang)}catch{}
 localize();route(true);ScrollTrigger.refresh();prepareClosing();
 };
 if(document.startViewTransition&&!reduced.matches&&!changing)document.startViewTransition(change).ready.catch(error=>{if(error.name!=='AbortError')console.error(error)});
 else change();
});
let changing,revision=0,handledURL=location.href;
function transition(event){
 handledURL=location.href;
 const current=++revision;
 changing?.skipTransition();
 if(!document.startViewTransition||reduced.matches){
   // During traversal Chrome may scroll to the fragment after popstate.
   if(event?.type==='popstate'&&history.state?.listFor){
     requestAnimationFrame(()=>{if(current===revision)route()});
   }else route();
   return;
 }
 const slug=location.hash==='#works/fonksiyonel'?'functional':projects.find(p=>location.hash==='#works/'+p.slug)?.slug;
 const selected=slug||(!reader.hidden&&location.hash!=='#contact'?activeSlug:null);
 // Only the selected cover gets an independent snapshot in either direction.
 function nominate(){
   for(const cover of all('.cover'))cover.style.viewTransitionName='none';
   if(!selected)return;
   const target=$((reader.hidden?'.work-grid':'#reader')+' .cover.'+selected);
   if(!target)return;
   const bounds=target.getBoundingClientRect();
   // Never interpolate from an image thousands of pixels above the viewport.
   if(!reader.hidden&&!slug&&(bounds.bottom<0||bounds.top>innerHeight)){
     document.documentElement.classList.add('offscreen-art');
     return;
   }
   target.style.viewTransitionName='project-art';
 }
 document.documentElement.classList.remove('offscreen-art');
 nominate();
 document.documentElement.classList.toggle('art-transition',!!selected);
 document.documentElement.classList.toggle('art-return',!!selected&&!slug);
 const animation=document.startViewTransition(()=>{if(current!==revision)return;route();nominate()});
 changing=animation;
 // A newer traversal cancels the old snapshot before it becomes ready.
 animation.ready.catch(error=>{if(error.name!=='AbortError')console.error(error)});
 animation.finished.finally(()=>{
   if(changing!==animation)return;
   changing=null;
   document.documentElement.classList.remove('art-transition','art-return','offscreen-art');
   for(const cover of all('.cover'))cover.style.removeProperty('view-transition-name');
 });
}
window.addEventListener('popstate',transition);
window.addEventListener('hashchange',()=>{
 if(handledURL!==location.href)transition();
});
document.addEventListener('visibilitychange',()=>{
 for(const node of all('.brand-band')){
   const box=node.getBoundingClientRect();
   node.classList.toggle('running',!document.hidden&&box.top<innerHeight&&box.bottom>0);
 }
});
function returnToList(){
 if(history.state?.fromList){
   history.back();
 }else{
   // A deep link has no local list entry. Preserve the external referrer.
   history.replaceState(null,'','#projects');
   transition();
 }
}
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.repeat)return;
 if(e.key==='Escape'&&!reader.hidden)returnToList();
 // Some embedded browsers deliver the history shortcut to the document.
 // Only handle our own paired entries and leave text editing untouched.
 if(!e.altKey||e.shiftKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,[contenteditable]'))return;
 if(e.key==='ArrowLeft'&&history.state?.fromList&&!reader.hidden){
   e.preventDefault();history.back();
 }else if(e.key==='ArrowRight'&&history.state?.listFor&&reader.hidden){
   e.preventDefault();history.forward();
 }
});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const section=reader.hidden&&['top','projects','about','method','contact'].includes(a.hash.slice(1));
 if(section){
   e.preventDefault();
   const visit=()=>{
     if(location.hash!==a.hash)history.pushState(null,'',a.hash);
     else if(history.state?.listFor)history.replaceState(null,'',a.hash);
     handledURL=location.href;
     route();
   };
   if(a.classList.contains('skip')||!window.navigateWithCurtain)visit();
   else window.navigateWithCurtain(a.textContent.trim(),visit);
   return;
 }
 e.preventDefault();
 if(!reader.hidden&&a.hash==='#projects')return returnToList();
 if(a.closest('.work-grid')){
   if(location.hash===a.hash)return;
   const slug=a.hash.slice('#works/'.length);
   history.replaceState({listFor:slug,listY:scrollY},'',location.href);
   history.pushState({fromList:true},'',a.hash);
 }else if(location.hash!==a.hash)history.pushState(null,'',a.hash);
 transition();
});
// Keep the two copies in lockstep across language changes.
const echo=$('.bridge h2').cloneNode(true);
echo.setAttribute('aria-hidden','true');
echo.classList.add('echo');
$('.bridge h2').after(echo);

const marks=$('.marks');
{
 const copy=marks.cloneNode(true);copy.setAttribute('aria-hidden','true');marks.after(copy);
}
const watch=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('running',e.isIntersecting)));
watch.observe($('.brand-band'));
gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
 document.body.classList.add('motion');
 const transition={trigger:'.brand-band',start:'top 124%',end:'top 56%',scrub:.22};
 gsap.fromTo(['#projects','.brand-band'],{'--wash':0},{'--wash':1,ease:'sine.inOut',scrollTrigger:{...transition}});
 const bridge=gsap.timeline({scrollTrigger:{trigger:'.bridge',start:'top 58%',end:'bottom bottom',scrub:.27}});
 bridge.from('.bridge h2 span:first-child',{y:36,opacity:0,duration:.43},0)
   .from('.bridge h2 span+span',{y:28,opacity:0,duration:.46},.2)
   .fromTo('.bridge .stroke',{'--draw':1},{'--draw':0,duration:1.06,ease:'sine.inOut'},.1)
   .fromTo('.bridge>div',{'--rise':'-30%'},{'--rise':'131%',duration:.9,ease:'sine.inOut'},.54)
   .to('.bridge h2',{scale:1.025,duration:1},.43);
 gsap.from('#work-title',{opacity:.12,y:22,ease:'sine.inOut',scrollTrigger:{trigger:'#projects',start:'top 91%',end:'top 43%',scrub:.2}});
 gsap.from('.bio h2',{opacity:.18,y:28,scrollTrigger:{trigger:'#about',start:'top 88%',end:'top 39%',scrub:.25}});
 gsap.from('.bio p',{opacity:.18,y:16,stagger:.15,scrollTrigger:{trigger:'.bio p',start:'top 100%',end:'top 65%',scrub:.22}});
 gsap.from('.work-grid a',{y:22,opacity:.18,stagger:.1,ease:'sine.inOut',scrollTrigger:{trigger:'.work-grid',start:'top 98%',end:'top 59%',scrub:.2}});
 gsap.fromTo('#projects .stroke',{'--draw':1},{'--draw':0,scrollTrigger:{...transition}});
 gsap.fromTo('.autograph',{'--ink':1},{'--ink':0,ease:'none',scrollTrigger:{trigger:'.type-art',start:'top 90%',end:'center 53%',scrub:.32}});
 gsap.from('.marks',{opacity:0,y:20,scrollTrigger:{...transition}});
 return ()=>document.body.classList.remove('motion');
});
const steps=all('.rail article');
gsap.matchMedia().add('(min-width:761px) and (prefers-reduced-motion:no-preference)',()=>{
 const timeline=gsap.timeline({scrollTrigger:{trigger:'#method',start:'top top',end:'bottom bottom',scrub:.42}});
 // Give Interaction & motion and Web development more scroll time.
 const pace=t=>t+.25*Math.max(0,Math.min(1,t-1))+.25*Math.max(0,Math.min(1,t-2));
 gsap.from('.byline',{opacity:0,y:10,scrollTrigger:{trigger:'#method',start:'top 30%',end:'top top',scrub:.2}});
 timeline.to('.byline',{opacity:0,y:-8,duration:.28},pace(3.69));
 timeline.from('.sequence .stroke',{'--draw':1,duration:4.5,ease:'none'},0);
 steps.forEach((el,i)=>{
  if(i)timeline.from(el,{autoAlpha:0,y:16,duration:.22,ease:'sine.inOut'},pace(i-.085));
  if(i<3)timeline.to(el,{autoAlpha:0,y:-14,duration:.22,ease:'sine.inOut'},pace(i+.68));
 });
 timeline.fromTo('.sequence', {backgroundColor:'#f3e6d1'}, {backgroundColor:'#e3c8a6',duration:1},pace(.3))
 .to('.sequence',{backgroundColor:'#41251b',duration:.26,ease:'sine.inOut'},pace(1.775))
 .set('.sequence',{color:'#f3e6d1'},pace(1.905))
 .to('.sequence',{backgroundColor:'#140e0b',duration:.75},pace(3.25))
 .fromTo('.draft .monitor-art',{scale:1},{scale:1.045,duration:.93,ease:'sine.inOut'},0)
 .from('.frames b',{scaleX:0,duration:1.1},pace(1))
 .from('.tracing svg',{'--pen':1,duration:1.07},pace(1))
 .to('.development>img',{scale:1.04,opacity:.16,duration:.32,ease:'sine.inOut'},pace(2.17))
 .from('.palette',{y:16,scale:.98,opacity:0,duration:.26,ease:'sine.inOut'},pace(2.24))
 .from('.desktop',{x:22,scale:1.11,duration:.64},pace(3))
 .from('.phone',{x:48,y:22,opacity:0,duration:.53},pace(3.13));
});
gsap.matchMedia().add('(max-width:760px) and (prefers-reduced-motion:no-preference)',()=>{
 steps.forEach((el,i)=>gsap.from(el,{opacity:0,y:35,scrollTrigger:{trigger:el,start:'top 99%',end:i===1||i===2?'top 48%':'top 62%',scrub:.3}}));
 gsap.from('.testing .phone',{x:30,opacity:0,scrollTrigger:{trigger:'.testing',start:'top 85%',end:'center 55%',scrub:.25}});
 const mobileDemo=gsap.timeline({scrollTrigger:{trigger:'.development',start:'center 62%',end:'center 30%',scrub:.23}});
 mobileDemo.to('.development>img',{scale:1.035,opacity:.16,duration:.38,ease:'sine.inOut'},0)
   .from('.palette',{y:12,scale:.98,opacity:0,duration:.38,ease:'sine.inOut'},.1);
 // Change text polarity at the contrast crossover, never through the background colour.
 gsap.timeline({scrollTrigger:{trigger:'.testing',start:'top 78%',end:'top 44%',scrub:true},defaults:{ease:'none'}})
   .to('#method',{backgroundColor:'#140e0b',duration:1},0)
   .to('#method',{color:'#000',duration:.53},0)
   .set('#method',{color:'#fff'},.53)
   .to('#method',{color:'#f3e6d1',duration:.47},.53);
});

// Sample the lit leather and the actual line boxes once per layout.
const end=$('.finale'),screenCanvas=$('.finale canvas'),ctx=screenCanvas.getContext('2d');
const buffer=document.createElement('canvas'),ink=buffer.getContext('2d',{willReadFrequently:true});
const hat=new Image(),still=document.createElement('canvas'),shot=still.getContext('2d');
const closingGrip=window.hatGesture(screenCanvas,()=>progress>.065&&progress<.47&&!main.inert,()=>paint(progress));
function poseAt(t,factor=0,box){
 shot.clearRect(0,0,still.width,still.height);
 if(window.renderFarewell)window.renderFarewell(shot,t,closingGrip.angle.x*factor,closingGrip.angle.y*factor,box);
 else {shot.drawImage(hat,0,0,still.width,still.height);window.traceFallback?.(box)}
}
let nearFooter=false,layoutDirty=true;
let dots=[],w,h,size,left,topY,progress=0;
function layout(){
 if(!nearFooter||!hat.naturalWidth||!end.clientWidth||reduced.matches)return;
 layoutDirty=false;
 w=end.clientWidth;h=end.clientHeight;
 const dpr=canvasRatio(w,h);
 screenCanvas.width=w*dpr;screenCanvas.height=h*dpr;
 ctx.setTransform(dpr,0,0,dpr,0,0);
 buffer.width=w;buffer.height=h;
 size=Math.min(w*.98,h*1.06);left=(w-size)/2;topY=(h-size)/2-size*.045;
 still.width=still.height=Math.min(1600,Math.ceil(size*dpr));
 poseAt(1);
 ink.drawImage(still,left,topY,size,size);
 let seed=137;
 const jitter=()=>((seed=seed*16807%2147483647)/2147483647-.5)*.86;
 function sample(step){
  const rgba=ink.getImageData(0,0,w,h).data,points=[];
  for(let x=0;x<w;x+=step)for(let y=0;y<h;y+=step){
   const px=x+jitter()*step,py=y+jitter()*step;
   if(px<0||py<0||px>=w||py>=h)continue;
   const n=(Math.floor(px)+Math.floor(py)*w)*4;
   if(rgba[n+3]>90)points.push([px,py,rgba[n]]);
  }
  return points;
 }
 const surface=sample(Math.max(2,Math.ceil(size/270)));
 if(!surface.length)return;
 ink.clearRect(0,0,w,h);
 sampleLettering(ink,end,all('.outro span'));
 const letters=sample(Math.max(2,Math.ceil(w/520)));
 buffer.width=buffer.height=1;
 if(!letters.length)return;
 // Pair nearby horizontal ranks while covering the whole silhouette, even on narrow screens.
 const count=Math.max(letters.length,Math.min(surface.length,navigator.deviceMemory<=4?4000:8500));
 dots=Array.from({length:count},(_,i)=>{
  const [x,y]=letters[Math.floor(i*letters.length/count)];
  const [a,b,r]=surface[Math.floor(i*surface.length/count)];
  return {x,y,a,b,delay:.09*(a-left)/size+.018*(1+Math.sin(i*7)),arc:(b/h-.5)*size*.14,r:Math.min(1.45,size/610)*(.63+Math.min(1,r/150)*.54)};
 });
 paint(progress);
}
function ease(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function paint(t){
 progress=t;
 const light=ease((t-.54)/.265);
 end.style.setProperty('--dawn',light);
 end.style.setProperty('--ink-visible',t>.03&&t<.34?1:0);
 end.style.setProperty('--word',ease((t-.86)/.07));
 if((t>.85)!==hadContactText){hadContactText=t>.85;requestAnimationFrame(syncLanguage)}
 const movable=!!window.renderFarewell&&t>.065&&t<.47;
 end.classList.toggle('movable',movable);
 if(!movable)closingGrip.release();
 if(!nearFooter||!dots.length)return;
 ctx.clearRect(0,0,w,h);
 if(t>0&&t<.665){
  const turn=ease((t-.04)/.46);
  const scale=.82+.18*turn;
  const box={left:left+size*(1-scale)/2,top:topY+size*(1-scale)/2,side:size*scale,w,h,phase:(t-.03)/.182};
  if(t<=.5||wasTurning)poseAt(turn,1-ease((t-.39)/.11),box);
  wasTurning=t<.5;
  ctx.globalAlpha=ease(t/.18)*(1-ease((t-.505)/.16));
  ctx.drawImage(still,box.left,box.top,box.side,box.side);
 }
 if(t>.5&&t<.93){
  ctx.globalAlpha=0.65*ease((t-.5)/.105)*(1-ease((t-.86)/.07));
  const shade=ease((t-.59)/.14);
  ctx.fillStyle='rgb('+[212-173*shade,146-125*shade,87-72*shade].join(',')+')';
  ctx.beginPath();
  for(const d of dots){
   const f=ease((t-.565-d.delay)/.17),curve=f*(1-f)*4;
   const x=d.a+(d.x-d.a)*f-curve*d.arc*.58,y=d.b+(d.y-d.b)*f+curve*d.arc;
   const r=Math.max(.62,d.r)*(1-.2*f);
   ctx.moveTo(x+r,y);
   ctx.arc(x,y,r,0,Math.PI*2);
  }
  ctx.fill();
 }
}
let wasTurning=false,hadContactText=false;
gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
 const playhead={t:0};
 gsap.to(playhead,{t:1,ease:'none',onUpdate:()=>paint(playhead.t),scrollTrigger:{trigger:'footer',start:'top 32%',end:'bottom bottom',scrub:.16}});
 paint(0);
 return ()=>{paint(1);ctx.clearRect(0,0,w,h)};
});
// Rebuild the closing samples only near the footer, including after a language change.
function prepareClosing(){
 layoutDirty=true;
 if(!nearFooter||reduced.matches)return;
 if(!hat.src)hat.src='assets/hat.webp';
 else layout();
}
hat.onload=prepareClosing;
reduced.addEventListener('change',()=>requestAnimationFrame(prepareClosing));
new IntersectionObserver(([e])=>{
 nearFooter=e.isIntersecting;
 if(!nearFooter||reduced.matches)return;
 if(layoutDirty)prepareClosing();
 else paint(progress);
},{rootMargin:'700px'}).observe($('footer'));
new ResizeObserver(prepareClosing).observe(end);
document.fonts.ready.then(prepareClosing);
window.addEventListener('pageshow',()=>ScrollTrigger.refresh());
window.addEventListener('hatready',()=>{
 if(hat.naturalWidth)prepareClosing();
});
route();

const calendar=$('#booking'),waiting=$('.waiting'),retry=$('.retry');
waiting.hidden=false;
retry.hidden=true;
function loadCalendar(){
 const embed=document.createElement('script');
 embed.src='https://app.cal.com/embed/embed.js';
 window.Cal=function(){window.Cal.q.push(arguments)};
 Object.assign(window.Cal,{q:[],ns:{},loaded:true});
 Cal('init',{origin:'https://cal.com'});
 Cal('inline',{elementOrSelector:'#booking',calLink:'yusuf-mete-aloglu-wzncqm/30-dakika',
  config:{'ui.color-scheme':'light',theme:'light',layout:'month_view'}});
 Cal('ui',{colorScheme:'light',theme:'light',layout:'month_view',hideEventTypeDetails:false});
 function fallback(){
   waiting.hidden=false;
   waiting.dataset.en='The calendar could not load here.';
   waiting.dataset.tr='Takvim burada yüklenemedi.';
   waiting.textContent=waiting.dataset[lang];
   calendar.classList.add('failed');
   retry.hidden=false;
 }
 const timeout=setTimeout(fallback,11500);
 // The embed confirms readiness separately from loading its frame.
 Cal('on',{action:'linkReady',callback:ready});
 function ready(){
   clearTimeout(timeout);
   waiting.hidden=true;
   retry.hidden=true;
   calendar.classList.remove('failed');
 }
 const observer=new MutationObserver(()=>{
  const frame=calendar.querySelector('iframe');
  if(!frame)return;
  observer.disconnect();
  frame.title='Cal.com';
  frame.addEventListener('error',fallback);
 });
 observer.observe(calendar,{childList:true,subtree:true});
 embed.onerror=()=>{clearTimeout(timeout);fallback()};
 document.head.append(embed);
}
new IntersectionObserver(([entry],observer)=>{
 if(entry.isIntersecting){observer.disconnect();loadCalendar()}
},{rootMargin:'900px'}).observe(calendar);

// Keep both directions of travel and pointer input on one continuous track.
const band=$('.brand-band'),belt=$('.brand-run');
let cycle=0,offset=0,held=null,scrollPart=0;
let velocity=0,coastFrame=0,previousTime=0;
function stopCoast(){
 cancelAnimationFrame(coastFrame);
 coastFrame=velocity=0;
}
function coast(now){
 if(document.hidden||reduced.matches||!band.classList.contains('running'))return stopCoast();
 const dt=Math.max(0,Math.min(50,now-previousTime)),decay=Math.exp(-dt/315);
 previousTime=now;
 offset+=velocity*315*(1-decay);
 velocity*=decay;
 placeLogos();
 if(Math.abs(velocity)>.012)coastFrame=requestAnimationFrame(coast);
 else stopCoast();
}
document.addEventListener('visibilitychange',stopCoast);
function placeLogos(){
 if(!cycle)return;
 const x=((offset+scrollPart)%cycle+cycle)%cycle;
 belt.style.translate=-x+'px 0';
}
new ResizeObserver(()=>{
 const width=marks.getBoundingClientRect().width;
 if(!width)return;
 if(cycle){offset*=width/cycle;scrollPart*=width/cycle}
 cycle=width;
 placeLogos();
}).observe(marks);
gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
 ScrollTrigger.create({trigger:band,start:'top bottom',end:'bottom top',onUpdate:self=>{
   scrollPart=self.progress*cycle*.69;
   placeLogos();
 }});
});
band.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 stopCoast();
 held={id:e.pointerId,x:e.clientX,time:e.timeStamp};
 band.setPointerCapture(e.pointerId);
 band.classList.add('turning');
};
band.onpointermove=e=>{
 if(e.pointerId!==held?.id)return;
 const dx=held.x-e.clientX,dt=Math.max(1,e.timeStamp-held.time);
 velocity+=(Math.max(-2.6,Math.min(2.6,dx/dt))-velocity)*(1-Math.exp(-dt/34));
 offset+=dx;
 held.x=e.clientX;held.time=e.timeStamp;
 placeLogos();
};
band.onpointerup=band.onpointercancel=band.onlostpointercapture=e=>{
 if(e.pointerId!==held?.id)return;
 velocity*=Math.exp(-Math.max(0,e.timeStamp-held.time)/65);
 held=null;band.classList.remove('turning');
 if(e.type==='pointerup'&&!reduced.matches&&Math.abs(velocity)>.012){
  previousTime=performance.now();
  coastFrame=requestAnimationFrame(coast);
 }else stopCoast();
};
band.ondragstart=()=>false;

$('.work-grid').addEventListener('pointerover',e=>{
 const tile=e.target.closest('.work-grid a');
 if(!tile||e.pointerType!=='mouse'||reduced.matches||tile.contains(e.relatedTarget))return;
 const cover=tile.querySelector('.cover'),rect=tile.getBoundingClientRect();
 let tiltFrame=0;
 tile.onpointermove=event=>{
   if(tiltFrame)return;
   tiltFrame=requestAnimationFrame(()=>{
     tiltFrame=0;
     const x=(event.clientX-rect.left)/rect.width-.5;
     const y=(event.clientY-rect.top)/rect.height-.5;
     cover.style.setProperty('--tiltX',-y*3+'deg');
     cover.style.setProperty('--tiltY',x*4+'deg');
     cover.style.setProperty('--glint',50+x*100+'% '+(50+y*100)+'%');
     cover.style.setProperty('--drift',x*13+'px '+y*11+'px');
   });
 };
 tile.onpointerleave=()=>{
   cancelAnimationFrame(tiltFrame);
   for(const key of ['--tiltX','--tiltY','--glint','--drift'])cover.style.removeProperty(key);
   tile.onpointermove=null;
 };
});

// Publish a stable state only after a section has settled in view.
const switcher=$('.lang');
const zones=['#top','#projects','.brand-band','.bridge','#about','#method','footer','.schedule','.testing'].map($);
let zoneOffsets;
function measureZones(){
 zoneOffsets=zones.map(el=>el.getBoundingClientRect().top+scrollY);
 scheduleLanguage();
}
const sectionObserver=new ResizeObserver(measureZones);
for(const el of zones)sectionObserver.observe(el);
ScrollTrigger.addEventListener('refresh',measureZones);
let langFrame,hideTimer;
measureZones();
function syncLanguage(){
 langFrame=0;
 const h=innerHeight,detail=!reader.hidden,position=scrollY;
 const [top,work,logos,quote,bio,method,closing,schedule,testing]=zoneOffsets.map(y=>(y-position)/h);
 const heroText=top>-.38&&!document.body.classList.contains('at-start');
 const worksText=work<.54&&logos>1.06;
 const editorial=quote<.38&&closing>.38;
 const contactText=(reduced.matches||progress>.85)&&schedule>0&&closing<1;
 const show=detail||heroText||worksText||editorial||contactText;
 const lightMethod=innerWidth<=760||reduced.matches?testing>.65:method>-2.2;
 const light=!detail&&(contactText||(worksText&&work<.08)||(editorial&&bio<1.18&&lightMethod));
 switcher.classList.toggle('on-paper',light);
 switcher.classList.toggle('opening-position',!detail&&heroText);
 if(show){
   clearTimeout(hideTimer);hideTimer=null;
   switcher.classList.add('shown');
 }else if(!hideTimer&&switcher.classList.contains('shown')){
   hideTimer=setTimeout(()=>{switcher.classList.remove('shown');hideTimer=null},155);
 }
}
function scheduleLanguage(){
 if(!langFrame)langFrame=requestAnimationFrame(syncLanguage);
}
window.addEventListener('scroll',scheduleLanguage,{passive:true});
window.addEventListener('resize',measureZones);
new MutationObserver(scheduleLanguage).observe(document.body,{attributes:true,attributeFilter:['class']});
syncLanguage();
