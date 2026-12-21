'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const langs=['en','ta','si'], l=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const tr=s=>s?.split('|')[l]||s?.split('|')[0]||'';
const paths={
 menu:'M3 8h18M3 16h18',close:'M6 6l12 12M6 18 18 6',plus:'M12 5v14M5 12h14',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20M12 2c5 5 5 15 0 20',
 moon:'M21 13A9 9 0 0 1 11 3 9 9 0 1 0 21 13Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 download:'M12 3v12M7 10l5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',chat:'M21 11.5a9 9 0 0 1-12.7 8.2L3 21l1.3-5A9 9 0 1 1 21 11.5ZM8 11.7h.1m3.9 0h.1m3.9 0h.1',
 down:'m6 9 6 6 6-6',left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',up:'m6 15 6-6 6 6',play:'M6 3l15 9-15 9Z',
 in:'M5 9v11M5 4v.2M10 20V9m0 5a4.5 4.5 0 0 1 9 0v6',mail:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Zm-2 2 10 7L22 6',
 phone:'M5 3h3l2 5-3 2c2 4 4 6 7 7l2-3 5 2v3c0 2-2 3-4 2C10 19 5 14 3 7c-1-2 0-4 2-4Z',
 wa:'M21.5 11.8a9.5 9.5 0 0 1-14 8.4L2.4 22l1.4-5.2A9.6 9.6 0 1 1 21.5 11.8ZM8 7c-3 1 0 8 6 10 2 .5 4-1 3-2.3l-2.4-1.2-1.3 1.2q-2.8-1.1-4-3.9l1.1-1.2L9 7Z',
 github:'M9 22v-3c-4 1-4-2-6-2m12 5v-3.7c0-.9-.3-1.5-1-2 3-.3 6-1.5 6-6 0-1.3-.4-2.6-1.3-3.5.2-1 .4-2-.2-3.6-1.8 0-3.6 1.2-4.1 1.5a14 14 0 0 0-5 0c-1-.7-2.7-1.5-4-1.5-.4 1-.5 2.4-.1 3.6a5 5 0 0 0-1.4 3.5c0 4.5 3.3 5.6 6 6-.7.5-1 1.4-1 2.2',
 fb:'M14 22V13h3l.6-4H14V7q0-2 2-2h2V2h-3q-5 0-5 5v2H7v4h3v9',
 send:'M3 3l19 9-19 9 3-9-3-9ZM6 12h15',award:'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM8 15l-1 7 5-3 5 3-1-7',
 home:'M3 10l9-8 9 8v11h-7v-7h-4v7H3Z',user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-2a8 6 0 0 1 16 0v2',
 code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',faq:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9c0-4 6-4 6-.5 0 3-3 2-3 5M12 17v.1',cube:'M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10'
};
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
document.documentElement.lang=langs[l];
$$('[data-i]').forEach(n=>n.outerHTML=icon(n.dataset.i));
$$('[data-l]').forEach(n=>n.textContent=tr(n.dataset.l));
const lang=$('#language');lang.selectedIndex=l;lang.insertAdjacentHTML('beforebegin','<b>'+['EN','த','සි'][l]+'</b>');
lang.onchange=()=>{const u=new URL(location.href);u.searchParams.set('lang',lang.value);location.href=u.href};
const setTheme=()=>{$('#theme').innerHTML=icon(document.documentElement.dataset.theme==='dark'?'sun':'moon');$('#theme').setAttribute('aria-pressed',document.documentElement.dataset.theme==='dark')};
setTheme();$('#theme').onclick=()=>{const html=document.documentElement;html.dataset.theme=html.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('hm-theme',html.dataset.theme)}catch(e){}setTheme()};
const clock=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Colombo',hour:'numeric',minute:'2-digit',hour12:true});clock();setInterval(clock,15000);
const nav=[
 ['top','Home|முகப்பு|මුල','home','#157cff'],['work','Projects|திட்டங்கள்|ව්‍යාපෘති','grid','#8a56f1'],['services','Services|சேவைகள்|සේවා','code','#11ae8d'],['about','About|என்னைப் பற்றி|මා ගැන','user','#ff892e'],['faq','FAQ|கேள்விகள்|ප්‍රශ්න','faq','#f44d87'],['contact','Contact|தொடர்பு|අමතන්න','chat','#159ed4']];
$('#wide').innerHTML='<b class="slider blue"></b>'+nav.slice(0,5).map(([id,label])=>`<a href="#${id}">${tr(label)}</a>`).join('');
$('#mobile').innerHTML=nav.map(([id,label,ic,col])=>`<a href="#${id}"><b style="--tile:${col}">${icon(ic)}</b>${tr(label)}</a>`).join('');
const menu=$('#menu');$('#openmenu').onclick=()=>{menu.showModal();$('#openmenu').setAttribute('aria-expanded','true')};menu.onclose=()=>$('#openmenu').setAttribute('aria-expanded','false');$('#mobile').onclick=e=>{if(e.target.closest('a'))menu.close()};
const links=$$('#wide a'),slider=$('.slider');let current=-1,queued=false;
function update(force=false){
 queued=false;depth();let next=0;nav.forEach(([id],i)=>{if(i&&$('#'+id).getBoundingClientRect().top<innerHeight*.34)next=i});
 if(current!==next||force){current=next;links.forEach((n,i)=>{if(next===i)n.setAttribute('aria-current','location');else n.removeAttribute('aria-current')});
 const target=links[next];slider.hidden=!target;if(target){slider.style.width=target.offsetWidth+'px';slider.style.transform='translateX('+target.offsetLeft+'px)'}}
 $('#bar').classList.toggle('dim',scrollY>50);$('#progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(()=>update())}},{passive:true});
addEventListener('resize',()=>{update(true);if(!$('#openmenu').offsetWidth&&menu.open)menu.close()});
document.fonts.ready.then(()=>update(true));
const tech=[
 ['Android','<path fill="#39bc74" d="M2 23a14 14 0 0 1 28 0z"/><path d="m6 5 5 8M26 5l-5 8" stroke="#39bc74" stroke-width="2" stroke-linecap="round"/><g fill="white"><circle cx="10" cy="18" r="1.45"/><circle cx="22" cy="18" r="1.45"/></g>'],
 ['Firebase','<path fill="#ffae06" d="m4 25 5-24 7 13 4-6 8 17-12 6Z"/><path fill="#ff6709" d="m4 25 10-21 3 6Z"/><path fill="#ffce32" d="m4 25 20-20 4 20-12 6Z"/>'],
 ['Python','<path fill="#3075aa" d="M8 10V5q0-4 8-4t8 4v6q0 4-4 4h-9q-5 0-5 6v2q-5 0-5-7t5-7h10V8H8"/><path fill="#ffcb35" transform="rotate(180 16 16)" d="M8 10V5q0-4 8-4t8 4v6q0 4-4 4h-9q-5 0-5 6v2q-5 0-5-7t5-7h10V8H8"/><g fill="white"><circle cx="12" cy="5" r="1.5"/><circle cx="20" cy="27" r="1.5"/></g>'],
 ['Arduino','<g stroke="#009ca2" fill="none" stroke-width="3"><path d="M16 16C5-4-6 23 8 23 16 23 17 9 24 9 35 9 30 33 16 16Z"/><path stroke-width="1.7" d="M5 16h6m10 0h6m-3-3v6"/></g>'],
 ['GitHub','<circle cx="16" cy="16" r="15" fill="#17223c"/><path fill="#fff" d="M6 14q0-3 2-5l.2-4 5 2h6l5-2v5c5 6-1 12-6 12l1 8h-6v-8q-7-1-7-8"/>'],
 ['Cloudflare','<path fill="#f6821f" d="M2 23a5 5 0 0 1 4-7 9 9 0 0 1 18-2l-4 9Z"/><path fill="#ffad37" d="m21 23 4-9q6 1 6 9Z"/><path stroke="#fff" d="M5 20h23"/>'],
 ['Supabase','<path d="M17 1 3 19h13v12l14-19H17Z" fill="#29ca91"/>'],
 ['ESP32','<path fill="#ef3c32" d="M4 3c15 0 25 10 25 25h-5C24 16 16 8 4 8Zm0 8c10 0 17 7 17 17h-5c0-7-5-12-12-12Z"/><circle fill="#ef3c32" cx="8" cy="24" r="5"/>']];
const stack=tech.map(([name,path])=>`<span><svg aria-hidden="true" viewBox="0 0 32 32">${path}</svg>${name}</span>`).join('');
$('#ticker').innerHTML=`<div class="techs">${stack}</div><div class="techs" aria-hidden="true">${stack}</div>`;
// Keep native scrolling for touch, assistive input and independent scroll areas.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const root=document.documentElement,hero=$('.hero'),world=$('.world');
const motionStyle=document.createElement('style');
motionStyle.textContent=`
@media (prefers-reduced-motion:no-preference){
 .projects .card{animation:none}
 .hero:before{translate:0 var(--sky-offset,0px)}
 .world .tracks{translate:0 var(--orbit-offset,0px)}
 .float.f1,.float.f4{translate:0 var(--front-offset,0px)}
 .float.f2,.float.f3{translate:0 var(--back-offset,0px)}
 #menu[open]{animation:pop .32s cubic-bezier(.2,1.28,.38,1)}
 #menu[open] #mobile a{animation:up .48s var(--ease) var(--menu-delay) backwards}
 .burst{margin:0;border:0;padding:0;width:0;height:0;inset:auto;overflow:visible;background:transparent}
 .burst::backdrop{background:transparent;pointer-events:none}
 .burst i{background:#087aff;box-shadow:0 0 1px 1px #ffffff50;width:2.5px;height:11px;top:-5.5px;left:-1.25px;animation:shoot .52s cubic-bezier(.18,.67,.25,1) both}
 .burst i:nth-child(even){--reach:-31px;background:#379cff}
 .burst i:nth-child(odd){--reach:-39px}
}
@keyframes shoot{
 0%{transform:translateY(-3px) scaleY(.32);opacity:.95}
 40%{transform:translateY(-21px) scaleY(1);opacity:1}
 100%{transform:translateY(var(--reach)) scaleY(.08);opacity:0}
}`;
document.head.append(motionStyle);
let frame=0,glide=null;
const limit=y=>Math.max(0,Math.min(y,root.scrollHeight-innerHeight));
function stopGlide(){
 if(frame)cancelAnimationFrame(frame);
 frame=0;glide=null;
}
function moveFrame(now){
 const g=glide;
 if(!g||reduced.matches||document.hidden||Math.abs(scrollY-g.lastY)>2)return stopGlide();
 const elapsed=Math.max(0,now-g.start);
 if(g.duration){
  const t=Math.min(1,elapsed/g.duration);
  g.y=g.from+(g.to-g.from)*(1-(1-t)**4);
 }else{
  const dt=Math.max(1,Math.min(64,now-g.time));
  g.y+=(g.to-g.y)*(1-Math.exp(-dt/105));
 }
 g.time=now;
 const done=Math.abs(g.to-g.y)<.45;
 scrollTo({top:done?g.to:g.y,behavior:'instant'});
 g.lastY=scrollY;
 if(done)return stopGlide();
 frame=requestAnimationFrame(moveFrame);
}
function glideTo(top,duration=0){
 const to=limit(top),from=scrollY;
 if(glide&&!duration&&!glide.duration){glide.to=to;return}
 stopGlide();
 if(Math.abs(to-from)<.45)return;
 const now=performance.now();
 glide={from,to,duration,y:from,lastY:from,start:now,time:now-8};
 frame=requestAnimationFrame(moveFrame);
}
function goToSection(el){
 if(reduced.matches)return el.scrollIntoView();
 const pad=parseFloat(getComputedStyle(root).scrollPaddingTop)||0;
 const y=el===document.body?0:scrollY+el.getBoundingClientRect().top-pad-(parseFloat(getComputedStyle(el).scrollMarginTop)||0);
 glideTo(y,Math.min(1250,480+Math.sqrt(Math.abs(y-scrollY))*10));
}
for(const type of ['pointerdown','touchstart','keydown','popstate','hashchange','pagehide','blur']){
 window.addEventListener(type,stopGlide,{passive:true,capture:true});
}
window.addEventListener('wheel',e=>{
 if(reduced.matches||e.defaultPrevented||!e.cancelable||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||
    Math.abs(e.deltaX)>=Math.abs(e.deltaY)||e.target.closest('dialog,#chat,textarea,select,input,video,[contenteditable]')||$('dialog[open]'))return stopGlide();
 const dy=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1);
 // Leave the trackpad's own low-speed momentum intact.
 if(Math.abs(dy)<36&&(!glide||glide.duration))return stopGlide();
 const base=glide&&!glide.duration?glide.to:scrollY;
 const target=limit(base+dy);
 if(!glide&&target===base)return;
 e.preventDefault();
 glideTo(target);
},{passive:false});
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(!link||!e.detail||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||reduced.matches)return;
 const el=document.getElementById(link.hash.slice(1));
 if(!el||!(el.matches('section')||el===document.body))return;
 e.preventDefault();
 if(location.hash!==link.hash)history.pushState(null,'',link.hash);
 goToSection(el);
});
let lastDepth=-1;
function depth(){
 const y=reduced.matches?0:Math.max(0,Math.min(scrollY,hero.offsetHeight));
 if(lastDepth===y)return;
 lastDepth=y;
 for(const [key,rate] of [['sky',.17],['orbit',.09],['front',-.085],['back',.06]]){
  hero.style.setProperty('--'+key+'-offset',(y*rate).toFixed(1)+'px');
 }
}
hero.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduced.matches)return;
 world.style.setProperty('--x',(e.clientX/innerWidth-.5)*19+'px');
 world.style.setProperty('--y',(e.clientY/innerHeight-.5)*14+'px');
});
hero.addEventListener('pointerleave',()=>{
 world.style.removeProperty('--x');world.style.removeProperty('--y');
});
// Elements remain readable if animation APIs are unavailable.
const reveals=new IntersectionObserver(entries=>{
 const groups=new Map();
 for(const {target:el,isIntersecting,boundingClientRect:r} of entries){
  if(!isIntersecting||!el.isConnected)continue;
  reveals.unobserve(el);
  if(reduced.matches||!el.animate||r.bottom<0||el.matches(':focus-within'))continue;
  const group=el.parentElement;
  const index=groups.get(group)||0;
  groups.set(group,index+1);
  const card=el.matches('.card,.service,.profile');
  el.animate([{opacity:0,translate:card?'0 32px':'0 22px',scale:card?'.975':'1'},{opacity:1,translate:'0 0',scale:'1'}],
   {duration:card?880:750,delay:Math.min(index,3)*78,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
 }
},{rootMargin:'0px 0px -18px 0px'});
$$('#mobile a').forEach((el,i)=>el.style.setProperty('--menu-delay',(45+32*i)+'ms'));
reduced.addEventListener('change',()=>{
 stopGlide();depth();
 if(reduced.matches){
  $$('.burst').forEach(el=>el.remove());
  $$('.reveal,.card,#cred>*').forEach(el=>el.getAnimations().forEach(a=>a.cancel()));
 }
});
function clickFeedback(e){
 if(!e.detail||reduced.matches||e.target.closest('input,textarea,video,select,canvas,[contenteditable]'))return;
 const button=e.target.closest('.btn,.round,.soft,.linkbtn,.filters button,.seg button,.social a,#wide a,#mobile a,.float,.pixel');
 if(button?.animate&&button.isConnected){
  button.animate([{scale:'.955'},{scale:'1.035',offset:.46},{scale:1}],{duration:340,easing:'cubic-bezier(.22,.8,.36,1)'});
 }
 const burst=document.createElement('div');
 burst.className='burst';
 burst.setAttribute('aria-hidden','true');
 burst.style.left=e.clientX+'px';burst.style.top=e.clientY+'px';
 for(let i=0;i<12;i++){
  const ray=document.createElement('i');
  ray.style.setProperty('--r',(i*30)+'deg');burst.append(ray);
 }
 // Paint above the dialog that this click just opened, in viewport coordinates.
 if(burst.showPopover){
  burst.popover='manual';document.body.append(burst);burst.showPopover();
 }else ($('dialog[open]')||document.body).append(burst);
 setTimeout(()=>burst.remove(),560);
}
const origin='https://hamoodh.online/work/';
const release='https://github.com/iamhamoodh-ctrl/iamhamoodh-ctrl.github.io/releases/download/nextup-v3.2.0-beta.1/NextUp-3.2';
const projects=[
 {id:'fuelpass',name:'FuelPass',type:'apps',platform:'Android · 1.0',tag:'An offline QR wallet for fuel stops.|எரிபொருள் QR குறியீடுகளுக்கான செயலி.|ඉන්ධන QR කේත සඳහා යෙදුමක්.',desc:'I built FuelPass to find the right fuel QR at the pump. Pick a vehicle by photo or plate, show its saved code offline and track refills in litres and rupees.|எரிபொருள் நிலையத்தில் சரியான QR குறியீட்டை உடனே எடுக்க FuelPass உருவாக்கினேன். படம் அல்லது எண் மூலம் வாகனத்தைத் தேர்ந்தெடுத்து இணையம் இல்லாமலும் குறியீட்டைக் காட்டலாம். எரிபொருள் அளவையும் செலவையும் பதிவு செய்யலாம்.|පිරවුම්හලේදී නිවැරදි QR කේතය ඉක්මනින් සොයාගන්න මම FuelPass හැදුවා. රූපයෙන් හෝ අංකයෙන් වාහනය තෝරා අන්තර්ජාලය නැතිවත් සුරැකි කේතය පෙන්වන්න. ලීටර් ගණන සහ වැය කළ මුදල සටහන් කරන්න.',note:'Android 8.0+ · 169 KB · Independent QR wallet|Android 8.0+ · 169 KB · தனிப்பட்ட QR செயலி|Android 8.0+ · 169 KB · ස්වාධීන QR යෙදුම'},
 {id:'nextup',name:'NextUp',type:'apps',platform:'Android & Windows · 3.2 beta',tag:'Focus timers, study insights and screen time in one app.|படிப்பு நேரமும் திரை நேரமும் ஒரே செயலியில்.|පාඩම් හා තිර කාලය එකම තැනක.',desc:copy[6],note:copy[7]},
 {id:'scanmed',name:'ScanMed',type:'apps ai',platform:'Android · 3.0.1',tag:'A medicine label reader with source links in three languages.|மூன்று மொழிகளில் மருந்து விவரங்களை அறிய.|භාෂා තුනකින් ඖෂධ ලේබල් කියවන්න.',desc:copy[17],note:copy[31]},
 {id:'calendar',anchor:'mabrook-calendar',name:tr(copy[1]),type:'design',platform:'Mabrook Centre · A3',tag:'One sliding marker highlights the day’s prayer times.|தொழுகை நேரங்களுக்கான நகரும் பட்டை.|දවසේ සලාත් වේලාවන් සඳහා සලකුණක්.',desc:copy[2]},
 {id:'ceypass',name:'CeyPass',type:'apps',platform:'Android · 1.1',tag:'Class and exam QR codes, ready at the door.|வகுப்பு மற்றும் தேர்வு QR குறியீடுகள்.|පන්ති සහ විභාග QR කේත.',desc:copy[5]},
 {id:'mabrook',name:'Mabrook',type:'web',platform:tr(copy[11]).replace('　/　',' · '),tag:'A storefront and stock dashboard for our local shop.|எங்கள் கடைக்கான இணையத்தளம்.|අපේ වෙළඳසැල සඳහා වෙබ් අඩවියක්.',desc:copy[12]},
 ...['padikkalam','gasguard','focus','rysera','dock'].map((id,i)=>{
 const n=i===4?5:i;
 return {id,anchor:'p'+n,model:n,type:['web','hardware','hardware','ai','hardware'][i],platform:['Web & mobile','ESP32-C3 · IoT','Electronics · CAD','Kaggle · 2026','3D design · Huawei Y9'][i],name:entries[n]?.[0]||'Smart display dock',desc:(entries[n]?.[1]||'I designed a compact enclosure that turns a Huawei Y9 into a desktop display with room for a speaker and charging cable.')+'|'+translations[n],
 tag:['A shared study space for Sri Lankan A/L students.|உயர்தர மாணவர்களுக்கான கல்வித் தளம்.|උසස් පෙළ සිසුන්ට අධ්‍යයන වේදිකාවක්.','An LPG leak detector that sends an SMS alert.|கேஸ் கசிவை SMS மூலம் அறிவிக்கும் கருவி.|ගෑස් කාන්දුවක් ගැන SMS මගින් දැනුම් දෙන උපකරණයක්.','A physical exam timer with a dial and an LED ring.|தேர்வுக்கான நேரக் கருவி.|විභාග කාලය ගණනය කරන උපකරණයක්.','Combining four models to improve one prediction.|நான்கு கணிப்பு மாதிரிகள்.|අනාවැකි සඳහා මාදිලි හතරක්.','A second life for a Huawei Y9 as a desk display.|மேசைத் திரையாக மாறும் Huawei Y9.|Huawei Y9 දුරකථනයට නව භාවිතයක්.'][i]}
 })];
const find=id=>projects.find(p=>p.id===id||p.anchor===id);
const types={all:'All|அனைத்தும்|සියල්ල',apps:'Apps|செயலிகள்|යෙදුම්',web:'Web|இணையம்|වෙබ්',hardware:'Electronics|மின்னணு|ඉලෙක්ට්‍රොනික',ai:'AI',design:'Design|வடிவமைப்பு|නිර්මාණ'};
const film=tr('Watch film|காணொளி|වීඩියෝව'),learn=tr('Details|விவரங்கள்|විස්තර'),download=tr('Download APK|APK பதிவிறக்கம்|APK බාගන්න'),shut=tr('Close|மூடு|වසන්න');
const btnClose=`<button class="round close" aria-label="${shut}">${icon('close')}</button>`;
function poster(p){
 const pair={nextup:['desktop','timer'],scanmed:['scanmed','detail']}[p.id];
 const img=pair?`<span class="mock ${p.id}">${pair.map(x=>`<img src="media/${x}.webp" alt="" loading="lazy">`).join('')}</span>`:p.id==='mabrook'?'<img class="storeart" src="media/mabrook.webp" alt="Mabrook" loading="lazy">':`<img src="${origin}${p.id}.webp" alt="${p.name}" loading="lazy">`;
 return `<button class="poster" data-play="${p.id}" aria-label="${film} · ${p.name}">${img}${p.model!=null?'<span class="badge">'+tr('Concept render|மாதிரிப் படம்|සංකල්ප රූපය')+'</span>':''}<span class="play">${icon('play')}</span></button>`;
}
let filter='all',expanded=false;
$('#filters').innerHTML=Object.keys(types).map(id=>`<button data-filter="${id}">${tr(types[id])}</button>`).join('');
const more=$('#more');
function showProjects(){
 const list=projects.filter(p=>filter==='all'||p.type.split(' ').includes(filter));
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
 $$('#recent .card').forEach(el=>reveals.unobserve(el));
 $('#recent').innerHTML=list.slice(0,expanded?list.length:6).map((p,i)=>`<article id="${p.anchor||p.id}" class="card" style="--lag:${i%3*70}ms">
 ${poster(p)}<div class="cardbody"><small>${p.platform}</small><h3><button data-details="${p.id}">${p.name}</button></h3><p>${tr(p.tag)}</p><div class="cardlinks"><button class="soft" data-details="${p.id}">${learn}</button>
 ${p.id==='fuelpass'?`<a class="linkbtn" href="${origin}FuelPass-1.0.apk" download>${icon('download')} ${download}</a>`:p.id==='nextup'?`<button class="linkbtn" data-details="nextup">${icon('download')} ${tr('Downloads|பதிவிறக்கங்கள்|බාගැනීම්')}</button>`:p.id==='calendar'?`<button class="linkbtn" data-marker>${tr(copy[3])}</button>`:`<button class="linkbtn" data-play="${p.id}">${icon('play')} ${film}</button>`}</div></div></article>`).join('');
 $$('#recent .card').forEach(el=>reveals.observe(el));
 more.hidden=list.length<=6;
 more.innerHTML=expanded?tr('Show fewer|சுருக்குக|අඩුවෙන් පෙන්වන්න')+icon('up'):tr('View all projects|அனைத்து திட்டங்கள்|සියලු ව්‍යාපෘති')+' ('+list.length+')'+icon('down')
}
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;filter=b.dataset.filter;expanded=false;showProjects()};
more.onclick=()=>{expanded=!expanded;showProjects();goToSection(expanded?$('#recent article:nth-child(7)'):$('#work'))};
showProjects();
const detail=$('#detail'),viewer=$('#viewer');
function openDetail(p){
 let extra='',links='';
 const act=(url,label)=>`<a class="btn blue" href="${url}" download>${icon('download')}${label}</a>`;
 if(p.id==='fuelpass')links=act(origin+'FuelPass-1.0.apk',download);
 if(p.id==='nextup'){
  links=act(release+'.apk','Android 8+ · APK')+act(release+'-Windows-x64.zip','Windows x64 · ZIP');
  extra=`<details><summary>${tr(copy[8])}</summary><p>${tr(copy[9])}</p></details>`
 }
 if(p.id==='scanmed')extra=`<p>${tr(copy[18])}</p><details><summary>${tr(copy[27])}</summary>${[28,29,30].map(i=>'<p>'+tr(copy[i])+'</p>').join('')}</details>`;
 if(p.id==='padikkalam')links='<a href="https://padikkalam.lk/" class="btn blue">Padikkalam.lk</a>';
 if(p.id==='calendar')links=`<button class="btn blue" data-marker>${tr(copy[3])}</button>`;
 if(tours[p.id])links+=`<button class="btn glass" data-tour="${p.id}">${icon('grid')}${tr(copy[{nextup:10,scanmed:19,mabrook:13}[p.id]]).replace(' ↗','')}</button>`;
 if(p.model!=null)links+=`<button class="btn glass" data-model="${p.id}">${icon('cube')}${tr('3D view|3D காட்சி|3D දසුන')}</button>`;
 detail.innerHTML=`<div class="row"><div><div class="kicker">${p.platform}</div><h2 id="dtitle">${p.name}</h2></div>${btnClose}</div>${poster(p)}
 <p>${tr(p.desc)}</p>${p.note?'<p class="note">'+tr(p.note)+'</p>':''}${extra}<div class="actions">${links}<button class="btn glass" data-play="${p.id}">${icon('play')}${film}</button></div>`;
 if(!detail.open)detail.showModal();detail.scrollTop=0
}
let dispose, step=null;
function view(title,body){
 if(dispose){dispose();dispose=null}
 viewer.innerHTML=`<div class="row"><strong>${title}</strong>${btnClose}</div>${body}`;
 if(!viewer.open)viewer.showModal();viewer.scrollTop=0
}
viewer.onclose=()=>{if(dispose)dispose();dispose=null;step=null;viewer.replaceChildren()};
viewer.onkeydown=e=>{if(step&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}};
function watch(p){
 const portrait=p.id==='calendar'&&matchMedia('(orientation:portrait)').matches;
 const videoURL=p.id==='scanmed'?'media/scanmed.mp4':origin+p.id+(portrait?'-portrait':'')+'.mp4';
 const cues=p.id==='scanmed'?`<div class="viewcontrols">${[8,12,20,24].map((time,i)=>`<button data-cue="${time}">${tr(['Scan|ஸ்கேன்|ස්කෑන්','Details|விவரம்|විස්තර','Q&A|கேள்வி|ප්‍රශ්න','Sources|ஆதாரங்கள்|මූලාශ්‍ර'][i])}</button>`).join('')}</div>`:'';
 view(p.name+' · '+film,`<video controls playsinline preload="auto" src="${videoURL}"></video>${cues}<p hidden></p>`);
 const video=$('#viewer video');video.onerror=()=>{if(!video.isConnected)return;const msg=$('#viewer p');msg.hidden=false;msg.innerHTML=`<a href="${videoURL}">${tr('Open video directly|காணொளியைத் திற|වීඩියෝව විවෘත කරන්න')}</a>`};video.play().catch(()=>{});
 $$('.viewcontrols button').forEach(b=>b.onclick=()=>{video.currentTime=Number(b.dataset.cue);video.play().catch(()=>{})});
 dispose=()=>{video.onerror=null;video.pause();video.removeAttribute('src');video.load()}
}
tours.scanmed=['scanmed','detail','answer','evidence','tamil','sinhala'].map((key,i)=>[key,['Home|முகப்பு|මුල','Medicine details|மருந்து விவரங்கள்|ඖෂධ විස්තර','Q&A|கேள்வி|ප්‍රශ්න','Sources|ஆதாரங்கள்|මූලාශ්‍ර','தமிழ்','සිංහල'][i],copy[[22,18,24,26,17,17][i]]]);
const counter=(i,len)=>(i+1)+' / '+len;
function tour(id,at=0){
 const list=tours[id];
 view(find(id).name,`<img id="viewimg" alt=""><div class="decknav"><button class="round" id="back" aria-label="Previous">${icon('left')}</button><span id="count"></span><button class="round" id="forward" aria-label="Next">${icon('right')}</button></div><p id="caption" aria-live="polite"></p>`);
 step=dir=>{at=(at+dir+list.length)%list.length;const [img,name,caption]=list[at];$('#viewimg').src='media/'+img+'.webp';$('#viewimg').alt=tr(name);$('#count').textContent=counter(at,list.length);$('#caption').innerHTML=`<strong>${tr(name)}</strong><br>${tr(caption)}`;if(motion)$('#viewimg').animate([{opacity:.45,transform:'scale(.965)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})};
 $('#back').onclick=()=>step(-1);$('#forward').onclick=()=>step(1);step(0)
}
function swipe(el,move){
 let startX,startY,prevent=false;
 el.addEventListener('pointerdown',e=>{startX=e.clientX;startY=e.clientY;prevent=false});
 el.addEventListener('pointercancel',()=>startX=null);
 el.addEventListener('pointerup',e=>{if(startX===null)return;const dx=e.clientX-startX;if(Math.abs(dx)>37&&Math.abs(dx)>Math.abs(e.clientY-startY)*1.3){prevent=true;move(dx<0?1:-1)}startX=null});
 el.addEventListener('click',e=>{if(prevent&&e.detail){e.stopPropagation();prevent=false}},true)
}
swipe(viewer,dir=>step?.(dir));$('#markerTitle').textContent=tr(copy[14]);$('#markerHelp').textContent=tr(copy[15]);initMarker();
document.addEventListener('click',e=>{
 const dialog=e.target.closest('dialog');
 if(e.target.closest('.close'))dialog?.close();
 if(dialog&&e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dialog.close()}
 const target=e.target.closest('button');if(!target)return;
 const d=target.dataset;
 if(d.details)openDetail(find(d.details));
 if(d.play)watch(find(d.play));
 if(d.tour)tour(d.tour);
 if(d.marker!=null)$('#markerDemo').showModal();
 if(d.model){const p=find(d.model);view(p.name,`<canvas width="930" height="600" tabindex="0" aria-label="Interactive 3D illustration"></canvas><p>${tr('Drag to rotate or use the left and right keys.|இழுத்துச் சுழற்றவும்.|ඇද කරකවන්න.')}</p>`);const canvas=$('#viewer canvas');dispose=drawModel(canvas,p.model);canvas.focus()}
});
const deck=$('#deck');let app='nextup',cursor=0;
const appScreens={nextup:[0,1,3,4,5,6],scanmed:[0,1,2,3,4,5]};
function display(dir=0,reset=false){
 const seq=appScreens[app];cursor=(cursor+dir+seq.length)%seq.length;
 if(reset)deck.innerHTML=seq.map((num,i)=>`<button aria-label="${tr(tours[app][num][1])}" data-n="${i}"><img loading="lazy" draggable="false" alt="" src="media/${tours[app][num][0]}.webp"></button>`).join('');
 [...deck.children].forEach((n,i)=>{const pos=(i-cursor+9)%6-3;n.style.setProperty('--pos',pos);n.style.setProperty('--a',Math.abs(pos));n.toggleAttribute('data-far',Math.abs(pos)>2);n.tabIndex=pos===0?0:-1});
 $('#decklabel').textContent=tr(tours[app][seq[cursor]][1])
}
$('#apps').onclick=e=>{const b=e.target.closest('button');if(!b)return;app=b.dataset.app;cursor=0;$$('#apps button').forEach(t=>t.setAttribute('aria-pressed',b===t));display(0,true)};
deck.onclick=e=>{const b=e.target.closest('button');if(b)tour(app,appScreens[app][+b.dataset.n])};
deck.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();display(e.key==='ArrowLeft'?-1:1);deck.children[cursor].focus({preventScroll:true})}};
$('#prev').onclick=()=>display(-1);$('#next').onclick=()=>display(1);swipe(deck,display);display(0,true);
const title=tr('Student Developer & Electronics Enthusiast|மாணவர், மென்பொருள் உருவாக்குநர் மற்றும் மின்னணு ஆர்வலர்|ශිෂ්‍ය මෘදුකාංග සංවර්ධක සහ ඉලෙක්ට්‍රොනික තාක්ෂණ ලෝලී');
const start=tr('Start a project|திட்டத்தைத் தொடங்கலாம்|ව්‍යාපෘතියක් අරඹමු');
$('#offer').innerHTML=services.map(([name,desc,tools],i)=>`<article class="service reveal"><div class="obj ${['code','chip','bolt','layers'][i]}"></div><div><h3>${tr(name)}</h3><p>${tr(desc)}</p><details><summary>${tr('Tools I use|நான் பயன்படுத்தும் கருவிகள்|මා භාවිත කරන මෙවලම්')}</summary>${tools}</details><a class="linkbtn" data-pick="${i}" href="#contact">${start}</a></div></article>`).join('');
$$('[data-pick]').forEach(a=>a.onclick=()=>{if(!$('#idea').value.trim()||services.some(s=>$('#idea').value===tr(s[0])+' — '))$('#idea').value=tr(services[a.dataset.pick][0])+' — '});
$('#brief').onsubmit=e=>{e.preventDefault();location.href='mailto:iamhamoodh@gmail.com?subject='+encodeURIComponent('Project inquiry from '+$('#client').value.trim())+'&body='+encodeURIComponent($('#idea').value.trim()+'\n\n'+$('#client').value.trim())};
journey[0]=[title,'I’m a student from Ethungahakotuwa, Sri Lanka. I build apps and websites, and I love working with electronics. My dream is to study at the Faculty of Engineering, University of Moratuwa.|நான் இலங்கையின் எதுங்கஹகொட்டுவையைச் சேர்ந்த மாணவன். செயலிகள், இணையத்தளங்கள் உருவாக்குவதிலும் மின்னணுவியலிலும் ஆர்வம் உண்டு. மொரட்டுவைப் பல்கலைக்கழகத்தின் பொறியியல் பீடத்தில் படிப்பது என் கனவு.|මම එතුන්ගහකොටුවේ ශිෂ්‍යයෙක්. මම යෙදුම් සහ වෙබ් අඩවි නිර්මාණය කරන අතර ඉලෙක්ට්‍රොනික විද්‍යාවට කැමතියි. මොරටුව විශ්වවිද්‍යාලයේ ඉංජිනේරු පීඨයේ ඉගෙනීම මගේ සිහිනයයි.'];
journey[1]=['LPG leak detector · 2023|எரிவாயு கசிவு கண்டறியும் கருவி · 2023|ගෑස් කාන්දු අනාවරකය · 2023','I built a detector that sends an SMS to a phone when it senses an LPG leak. It earned second place at the 2023 Zonal New Invention & Exhibition.|எரிவாயு கசிந்தால் கைப்பேசிக்கு குறுஞ்செய்தி அனுப்பும் கருவியை உருவாக்கினேன். 2023 வலயப் புத்தாக்கக் கண்காட்சியில் இரண்டாம் இடம் பெற்றேன்.|LPG කාන්දුවක් හඳුනාගත් විට දුරකථනයට SMS එකක් එවන උපකරණයක් මම හැදුවා. 2023 කලාපීය නව නිපැයුම් ප්‍රදර්ශනයේදී දෙවන ස්ථානය ලැබුණා.'];
journey[2]=['Physical science & school media|பௌதிக விஞ்ஞானமும் ஊடகப் பணியும்|භෞතීය විද්‍යාව සහ පාසල් මාධ්‍ය','I studied at Al-Ilmiya MV, Welpothuwewa, and Ethungahakotuwa Muslim Central College. At EMCC I studied Combined Mathematics, Physics and Chemistry and joined the Media Unit.|அல் இல்மியா மகா வித்தியாலயத்திலும் எதுங்கஹகொட்டுவ முஸ்லிம் மத்திய கல்லூரியிலும் கல்வி கற்றேன். EMCC இல் இணைந்த கணிதம், பௌதிகவியல், இரசாயனவியல் ஆகியவற்றைக் கற்றதுடன் ஊடகப் பிரிவிலும் இணைந்தேன்.|මම Welpothuwewa Al-Ilmiya MV සහ Ethungahakotuwa Muslim Central College හි ඉගෙන ගත්තා. EMCC හි සංයුක්ත ගණිතය, භෞතික විද්‍යාව සහ රසායන විද්‍යාව හදාරමින් මාධ්‍ය ඒකකයට සම්බන්ධ වුණා.'];
journey.splice(3,0,['EMCC website · Team lead|EMCC இணையத்தளம் · குழுத் தலைவர்|EMCC වෙබ් අඩවිය · කණ්ඩායම් නායක','I led the team that built the website for Ethungahakotuwa Muslim Central College. The site is now offline.|எதுங்கஹகொட்டுவ முஸ்லிம் மத்திய கல்லூரியின் இணையத்தளத்தை உருவாக்கிய குழுவை நான் வழிநடத்தினேன். தற்போது அது பயன்பாட்டில் இல்லை.|Ethungahakotuwa Muslim Central College වෙබ් අඩවිය නිර්මාණය කළ කණ්ඩායමට මම නායකත්වය දුන්නා. එය දැන් ක්‍රියාත්මක නැහැ.']);
$('#timeline').innerHTML=journey.map(([name,desc])=>`<article class="reveal"><h3>${tr(name)}</h3><p>${tr(desc)}</p></article>`).join('');
$('#cred').innerHTML=`<div>${icon('award')}<span>Web Application Development<small>Webcomms Global & LK Domain Registry</small></span></div><div>${icon('award')}<span>AI Training & Workshops<small>Rysera STEM</small></span></div><a href="https://edu.google.accredible.com/db751f60-31e6-48f0-8be5-ebff12ef5643#acc.SNVmTF4i">${icon('award')}<span>Google<small>${tr('View credential on Accredible|சான்றிதழைப் பாருங்கள்|සහතිකය බලන්න')}</small></span></a>`;
$('.social').insertAdjacentHTML('beforeend',`<a href="https://www.facebook.com/hamoodh.mohideen" aria-label="Facebook">${icon('fb')}</a>`);
const questions=[
 ['What kinds of projects do you take on?|எவ்வகைத் திட்டங்களைச் செய்கிறீர்கள்?|ඔබ භාරගන්නා ව්‍යාපෘති මොනවාද?', 'I work on Android apps, business websites, sensor prototypes, Python automation and digital design. A rough idea is enough to start a conversation.|Android செயலிகள், வணிக இணையத்தளங்கள், உணரிக் கருவிகள், Python தன்னியக்கம் மற்றும் வடிவமைப்புகள் செய்கிறேன்.|Android යෙදුම්, ව්‍යාපාරික වෙබ් අඩවි, සංවේදක ආකෘති, Python වැඩසටහන් සහ ඩිජිටල් නිර්මාණ කරනවා.'],
 ['Can I try your apps?|செயலிகளை முயற்சிக்கலாமா?|යෙදුම් අත්හදා බලන්න පුළුවන්ද?', 'Open FuelPass for the Android download or NextUp for the Android and Windows beta. The other projects have short films or interactive previews.|FuelPass இல் Android பதிவிறக்கமும் NextUp இல் Android மற்றும் Windows பீட்டா பதிப்புகளும் உள்ளன. மற்ற திட்டங்களுக்குக் காணொளிகள் உள்ளன.|FuelPass සඳහා Android සහ NextUp සඳහා Android හා Windows බීටා ලබාගන්න පුළුවන්. අනෙක් ව්‍යාපෘතිවල වීඩියෝ බලන්න පුළුවන්.'],
 ['Which languages do you speak?|எந்த மொழிகளில் பேசுவீர்கள்?|ඔබ කතා කරන භාෂා මොනවාද?', 'I speak Tamil, English and Sinhala. You can use any of the three when you contact me.|தமிழ், ஆங்கிலம், சிங்களம் ஆகிய மூன்று மொழிகளிலும் பேசலாம்.|දෙමළ, ඉංග්‍රීසි සහ සිංහල භාෂා තුනෙන්ම මාව අමතන්න පුළුවන්.'],
 ['How do I get a quote?|விலை மதிப்பீடு பெறுவது எப்படி?|මිල ගණන් ලබා ගන්නේ කොහොමද?', 'Send a short description of what you need, who will use it and any deadline or budget you have in mind. I’ll use that to estimate the work.|தேவை, யார் பயன்படுத்துவார்கள், காலக்கெடு மற்றும் செலவுத்திட்டத்தைப் பகிருங்கள். திட்டத்திற்கு ஏற்ப மதிப்பீடு தருகிறேன்.|අවශ්‍ය දේ, භාවිත කරන්නන්, කාලසීමාව හා අයවැය දන්වන්න. ඒ අනුව මිල තක්සේරු කරනවා.']
];
$('#answers').innerHTML=questions.map(([q,a],i)=>`<div class="box reveal"><button aria-expanded="${i===0}" aria-controls="ans${i}">${tr(q)}<span class="plus">${icon('plus')}</span></button><div class="answer" aria-hidden="${i!==0}" id="ans${i}"><div><p>${tr(a)}</p></div></div></div>`).join('');
$$('.box button').forEach(b=>b.onclick=()=>{const expand=b.getAttribute('aria-expanded')!=='true';$$('.box button').forEach(t=>{t.setAttribute('aria-expanded',t===b&&expand);t.nextElementSibling.setAttribute('aria-hidden',!(t===b&&expand))})});
const chat=$('#chat'),ask=$('#ask input'),historyLog=$('#history'),pixel=$('.pixel');
function toggleChat(v){chat.hidden=!v;pixel.setAttribute('aria-expanded',v);(v?ask:pixel).focus({preventScroll:true})}
pixel.onclick=()=>toggleChat(true);$('#chat .round').onclick=()=>toggleChat(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!chat.hidden&&!$('dialog[open]'))toggleChat(false)});
ask.placeholder=tr('Ask about Hamoodh…|கேள்வியை எழுதுங்கள்…|ප්‍රශ්නයක් අසන්න…');
$('#notice').textContent=tr('Cloudflare AI may process your question and up to 3 previous questions. Avoid private details. AI can make mistakes.|உங்கள் கேள்வியையும் முந்தைய 3 கேள்விகள் வரையிலும் Cloudflare AI செயலாக்கும். தனிப்பட்ட தகவல்களைப் பகிர வேண்டாம். பதில்களில் தவறுகள் இருக்கலாம்.|Cloudflare AI ඔබේ ප්‍රශ්නය සහ පෙර ප්‍රශ්න 3ක් දක්වා සකසයි. පෞද්ගලික තොරතුරු එවන්න එපා. පිළිතුරු වැරදි විය හැක.');
function say(text,mine=false,id,label){
 const p=document.createElement('p');p.textContent=text;if(mine)p.className='mine';
 if(id){const a=document.createElement('a');a.href='#'+id;a.textContent=label;a.onclick=e=>{toggleChat(false);if(find(id)){e.preventDefault();openDetail(find(id))}};p.append(a)}
 historyLog.append(p);historyLog.scrollTop=historyLog.scrollHeight;return p
}
const greeting=tr("Hi! I’m Pixel. Ask me about Hamoodh’s projects, background or how to work with him.|வணக்கம்! நான் Pixel. ஹமூத்தின் திட்டங்கள், அனுபவம் அல்லது சேவைகளைப் பற்றிக் கேளுங்கள்.|ආයුබෝවන්! මම Pixel. හමූද්ගේ ව්‍යාපෘති, පසුබිම හෝ සේවා ගැන අහන්න.");
say(greeting);
const recent=tr('Latest projects|சமீபத்திய திட்டங்கள்|මෑත ව්‍යාපෘති'),about=tr('About Hamoodh|ஹமூத் பற்றி|හමූද් ගැන'),quote=tr('Get a quote|விலை மதிப்பீடு|මිල ගණන්');
function localAnswer(q){
 const contact=[tr(questions[3][1]),false,'contact',start];
 if(q===quote||/quote|budget|price|how much|cost|hire|contact|email|phone number|தொடர்பு|මිල/i.test(q))return contact;
 if(/award|detector|invent|lpg|2023/i.test(q))return [tr(journey[1][1]),false,'about',about];
 if(/school website|school site|emcc website|team lead/i.test(q))return [tr(journey[3][1]),false,'about',about];
 if(q===about||/who is|moratuwa|dream|goal in life|about hamoodh/i.test(q))return [tr(journey[0][1]),false,'about',about];
 if(q===recent||/latest|recent|newest|show projects/i.test(q))return [projects.slice(0,6).map(p=>p.name).join(' · '),false,'work',recent];
 const p=projects.find(x=>q.toLowerCase().replace(/[^a-z]/g,'').includes(x.id));
 if(p&&q.length<58&&!/compare|versus|how to|why|difference|which/i.test(q))return [tr(p.desc),false,p.id,p.name];
 if(/^(hi|hello|hey)[. !]*$/i.test(q))return [greeting];
}
const memory=[];
async function askPixel(q){
 q=q.trim();if(!q||ask.disabled)return;say(q,true);ask.value='';
 const known=localAnswer(q);if(known){say(...known);return}
 const busy=say(tr('Thinking…|யோசிக்கிறேன்…|සිතමින්…'));$$('#ask button,#ask input,#prompts button').forEach(b=>b.disabled=true);
 const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),14500);
 try{
  const r=await fetch('https://pixel-portfolio-ai.iamhamoodh.workers.dev/chat',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({questions:[...memory,q],lang:langs[l]}),signal:stop.signal});
  if(!r.ok)throw Error();const data=await r.json();if(typeof data.answer!=='string'||!data.answer.trim())throw Error();busy.remove();say(data.answer.trim().replace(/\*\*/g,''));
  memory.push(q);if(memory.length>3)memory.shift()
 }catch{busy.remove();say(tr('I can’t reach the AI right now. Try a project name or contact Hamoodh directly.|இப்போது AI கிடைக்கவில்லை. திட்டத்தின் பெயரைக் கேளுங்கள் அல்லது ஹமூத்திடம் நேரடியாகப் பேசுங்கள்.|දැනට AI වෙත සම්බන්ධ විය නොහැක. ව්‍යාපෘතියක නම අසන්න හෝ හමූද් අමතන්න.'),false,'contact',start)}
 finally{clearTimeout(timer);$$('#ask button,#ask input,#prompts button').forEach(b=>b.disabled=false)}
}
for(const q of [recent,about,quote]){const b=document.createElement('button');b.textContent=q;b.onclick=()=>askPixel(q);$('#prompts').append(b)}
$('#ask').onsubmit=e=>{e.preventDefault();askPixel(ask.value)};
function route(){
 let id=location.hash.slice(1);id=({mizan:'nextup',skills:'services',p4:'scanmed',projects:'work'})[id]||id;
 const p=find(id);if(p){if(!document.getElementById(p.anchor||p.id)){expanded=true;filter='all';showProjects()}document.getElementById(p.anchor||p.id).scrollIntoView({block:'center'});openDetail(p)}
 else if(id&&id!==location.hash.slice(1))document.getElementById(id)?.scrollIntoView();
}
addEventListener('hashchange',route);if(location.hash)route();
$$('.reveal,#cred>*').forEach(el=>reveals.observe(el));
document.addEventListener('click',clickFeedback);
update(true);
