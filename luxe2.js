/* ===== Round G (unanimous; G8 G10 G15 rejected by the critics)
   G1 jack-in · G3 streak sign · G4 checkpoint reveal · G5 station arrival · G6 holo stickers · G7 real-time sky + snow
   G9 view transitions · G11 print layer · G12 haptics · G13 Review deck · G14 elastic Today top   (G2 lives in fx.js) ===== */
(()=>{
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const H=document.documentElement,B=()=>document.body,RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const HANGUL=/[가-힣]/,FINE=()=>matchMedia('(hover:hover) and (pointer:fine)').matches;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const route=()=>(location.hash.slice(1)||'home');
const motion=()=>LS.get('topikMotion','full');
const testDay=()=>LS.get('topikTestDay',0)===1||H.classList.contains('testday');
const on=()=>!H.classList.contains('fxoff')&&!RM()&&motion()!=='off'&&!testDay();
const heavy=()=>on()&&!H.classList.contains('mlow')&&motion()==='full';
const study=()=>B().classList.contains('study');
const audioBusy=()=>{const tk=window.TK;if(tk&&tk.au&&!tk.au.paused)return true;return B().classList.contains('audplay')||[...document.querySelectorAll('audio')].some(a=>!a.paused)};
const paper=()=>/^(mock|l\d-w5|l\d-e5)/.test(route())||B().classList.contains('timing');
const session=()=>{const S=LS.get('topikSession',null);return S&&S.date===today()?S:null};

/* ---------- G7 real-time sky (device clock) + December–February snow ---------- */
const PAL={night:['#120a3a','#2c0f6e','#6a1a8c'],dawn:['#2a1466','#8a2e86','#b8446c'],day:['#16287a','#2a1287','#0b78a8'],dusk:['#2a1287','#8a1f9a','#c8385a']};
const SCHED=[[0,'night'],[5,'night'],[6,'dawn'],[7.5,'dawn'],[9,'day'],[16.5,'day'],[18,'dusk'],[19.5,'dusk'],[21,'night'],[24,'night']];
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
function palNow(h){for(let i=0;i<SCHED.length-1;i++){const [h0,p0]=SCHED[i],[h1,p1]=SCHED[i+1];if(h>=h0&&h<h1){const t=p0===p1?0:(h-h0)/(h1-h0);return PAL[p0].map((c,k)=>mix(c,PAL[p1][k],t))}}return PAL.night}
function sky(){const hero=document.querySelector('#home .hero');if(!hero)return;const ok=on()&&H.classList.contains('neon');
  if(!ok){hero.classList.remove('tsky');hero.querySelectorAll(':scope>.celest,:scope>canvas.snow').forEach(e=>e.remove());return}
  const d=new Date(),h=d.getHours()+d.getMinutes()/60;const p=palNow(h);hero.classList.add('tsky');['--g1','--g2','--g3'].forEach((v,i)=>{hero.style.setProperty(v,p[i]);H.style.setProperty(v,p[i])});
  let c=hero.querySelector(':scope>.celest');if(!c){c=document.createElement('i');c.setAttribute('aria-hidden','true');hero.insertBefore(c,hero.firstChild)}
  const dayT=h>=6&&h<19;const t=dayT?(h-6)/13:((h>=19?h-19:h+5)/11);c.className='celest '+(dayT?'sun':'moon');c.style.setProperty('--cx',(54+t*40).toFixed(1)+'%');c.style.setProperty('--cy',(46-Math.sin(t*Math.PI)*34).toFixed(1)+'%');
  snow(hero)}
let snowOn=false,snowVis=true,sio=null;
function snow(hero){const m=new Date().getMonth();const want=heavy()&&(m===11||m<=1);let cv=hero.querySelector(':scope>canvas.snow');if(!want){cv&&cv.remove();return}
  if(cv){snowKick();return}cv=document.createElement('canvas');cv.className='snow';cv.setAttribute('aria-hidden','true');hero.insertBefore(cv,hero.firstChild);
  const g=cv.getContext('2d');const F=[...Array(36)].map(()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.5,s:.04+Math.random()*.07,w:Math.random()*6.28}));
  sio&&sio.disconnect();sio=new IntersectionObserver(es=>{snowVis=es[0].isIntersecting;snowKick()},{threshold:0});sio.observe(hero);
  let last=0;const paused=()=>!snowVis||document.hidden||study()||route()!=='home'||['insession','audplay','idle','pghid','amb-gleam','onstep'].some(k=>B().classList.contains(k))||!heavy();
  const tick=t=>{if(!cv.isConnected||paused()){snowRun=false;return}requestAnimationFrame(tick);if(t-last<33)return;const dt=Math.min(.1,(t-last)/1000);last=t;
    const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==w*2){cv.width=w*2;cv.height=h*2}g.clearRect(0,0,cv.width,cv.height);g.fillStyle='rgba(255,255,255,.85)';
    F.forEach(f=>{f.y+=f.s*dt*3;f.w+=dt;f.x+=Math.sin(f.w)*.0006;if(f.y>1.02){f.y=-.02;f.x=Math.random()}g.beginPath();g.arc(f.x*cv.width,f.y*cv.height,f.r*2,0,6.283);g.fill()})};
  snowKick=()=>{if(!snowRun&&cv.isConnected&&!paused()){snowRun=true;last=performance.now();requestAnimationFrame(tick)}};snowKick()}
let snowRun=false,snowKick=()=>{};
['visibilitychange','hashchange','pointerdown','scroll'].forEach(ev=>addEventListener(ev,()=>setTimeout(()=>snowKick(),ev==='hashchange'?500:0),{passive:true}));
new MutationObserver(()=>snowKick()).observe(document.body,{attributes:true,attributeFilter:['class']});
setInterval(()=>{if(route()==='home'&&!document.hidden)sky()},60000);

/* ---------- G1 session start "jack-in" (≤400 ms, any tap skips, never holds input, audio unaffected) ---------- */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.sov .go,#home [data-start-session]');if(!t||!on()||paper())return;if(t.matches('.sov .go')&&!t.closest('.sov').querySelector('.sl'))return;
  if(t.matches('[data-start-session]')&&!session())return;/* first tap opens the plan card; jack-in runs on "Go to step 1" */
  jackIn()},true);
function jackIn(){const S0=session();if(S0&&/^(cp|write)/.test(String(S0.steps[S0.i]||'')))return;const hero=document.querySelector('#home .hero');const o=document.createElement('div');o.className='jackin'+(heavy()&&hero?'':' lite');o.setAttribute('aria-hidden','true');
  if(heavy()&&hero){const sk=hero.querySelector('.sky svg'),rg=hero.querySelector('.hring');
    if(sk){const c=sk.cloneNode(true);c.querySelectorAll('text').forEach(x=>x.remove());c.setAttribute('preserveAspectRatio','xMidYMax slice');const w=document.createElement('div');w.className='jks';
      const lit=[...sk.querySelectorAll('rect.on')];let ox='50%';const vb=(sk.getAttribute('viewBox')||'0 0 94 31').split(/\s+/).map(Number);if(lit.length){const l=lit[Math.floor(lit.length/2)];ox=((+l.getAttribute('x')+(+l.getAttribute('width')||1)/2)/vb[2]*100).toFixed(1)+'%'}w.style.transformOrigin=`${ox} 70%`;w.appendChild(c);o.appendChild(w)}
    o.insertAdjacentHTML('beforeend','<div class="jkt">JACKING IN</div>');
    if(rg){const r=rg.getBoundingClientRect();if(r.width&&r.bottom>0){const svg=rg.querySelector('svg');const c=document.createElement('div');c.className='jkr';c.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;if(svg)c.appendChild(svg.cloneNode(true));o.appendChild(c);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{const hud=document.querySelector('.fxhud');const hr=hud?hud.getBoundingClientRect():{left:innerWidth/2-r.width/4,top:8,width:r.width/2,height:r.height/2};const s=Math.max(.2,Math.min(1,hr.height/r.height));c.style.transform=`translate(${hr.left+hr.width/2-(r.left+r.width/2)}px,${hr.top+hr.height/2-(r.top+r.height/2)}px) scale(${s})`;c.style.opacity='0'}))}}}
  document.body.appendChild(o);const kill=()=>{o.remove();removeEventListener('pointerdown',skip,true)};const skip=()=>kill();addEventListener('pointerdown',skip,true);setTimeout(kill,o.classList.contains('lite')?170:410)}

/* ---------- G3 streak sign (first Today open of a running streak ≥2; once a day; any tap skips) ---------- */
function streakSign(){const hero=document.querySelector('#home .hero');if(!hero||hero.querySelector('.ssign')||!on()||route()!=='home')return;
  if(LS.get('topikSignDay',null)===today())return;const st=LS.get('topikStreak',{});const n=st.n||0;if(n<2||!(st.last===yday()||st.last===today()))return;
  const S=session();if((S&&S.i>0)||audioBusy()||paper()||B().classList.contains('insession'))return;
  LS.set('topikSignDay',today());hero.classList.add('signon');const s=document.createElement('div');s.className='ssign';s.setAttribute('role','status');
  s.innerHTML=`<b aria-label="${n}-day streak">🔥 ${n}-DAY STREAK</b><span class="ko">${n}일 연속 학습!</span>`;hero.appendChild(s);
  const ts=[];const end=()=>{ts.forEach(clearTimeout);s.remove();hero.classList.remove('signon')};s.addEventListener('pointerdown',e=>{e.stopPropagation();end()});
  if(!heavy()){ts.push(setTimeout(end,1800));return}
  ts.push(setTimeout(()=>{s.classList.add('go');const b=s.querySelector('b');const t=fireRect(hero);if(!t||!b){end();return}const a=b.getBoundingClientRect();
    b.style.transform=`translate(${t.left+t.width/2-(a.left+a.width/2)}px,${t.top+t.height/2-(a.top+a.height/2)}px) scale(.25)`;b.style.opacity='0';ts.push(setTimeout(end,420))},1500))}

function fireRect(hero){const hk=hero.querySelector('.hk');if(!hk)return null;const w=document.createTreeWalker(hk,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const i=n.data.indexOf('🔥');if(i>=0){const r=document.createRange();r.setStart(n,i);r.setEnd(n,n.data.length);const b=r.getBoundingClientRect();if(b.width)return b}}const b=hk.getBoundingClientRect();return {left:b.right-40,top:b.top,width:40,height:b.height}}

/* ---------- G4 checkpoint result (on Today, never on paper screens; honest, same-scale only) ---------- */
const SC={'1_0':80,'6_0':300,'11_0':300,'12_1':300},PREV={'11_0':['6_0'],'12_1':['11_0','6_0']};
function cpReveal(){const tw=document.querySelector('#home .thisweek');if(!tw||tw.querySelector('.cprev')||paper())return;const MS=LS.get('topikMS',{});const seen=LS.get('topikCPRev',[]);
  const k=Object.keys(SC).filter(k=>MS[k]&&MS[k].score!=null&&!seen.includes(k)).pop();if(!k)return;LS.set('topikCPRev',[...seen,k]);
  const v=+MS[k].score,max=SC[k],w=k.split('_')[0];const pk=(PREV[k]||[]).find(p=>MS[p]&&MS[p].score!=null);const pv=pk?+MS[pk].score:null;
  const digits=String(Math.max(0,Math.round(v))).split('');
  const odo=`<span class="odo" role="img" aria-label="${v} out of ${max}">${digits.map((d,i)=>`<span class="dc" aria-hidden="true"><span style="--dl:${i*60}ms" data-d="${d}">${[...Array(10)].map((_,j)=>`<i>${j}</i>`).join('')}</span></span>`).join('')}</span>`;
  const x=n=>Math.max(0,Math.min(100,n/300*100));
  const bar=max===300?`<div class="cbar"><span class="tk2" style="left:${x(120)}%"><small>3급 120</small></span><span class="tk2" style="left:${x(150)}%"><small>4급 150</small></span><span class="cdot" data-x="${x(v)}"></span></div><p class="mini">${v>=150?'4급 line (150) reached ✓':`<b>${150-v}</b> points to the 4급 line (150)`}</p>`:'';
  let stamp='',note='';if(k==='1_0'){stamp=`<span class="stamp calm">BASELINE SET</span>`;note=`Your starting point, out of 80. Week 6 is the first full paper.`}
    else if(pv==null)note=`Your first full paper. The next one shows how far you’ve come.`;
    else if(v>pv)stamp=`<span class="stamp slam">+${v-pv} SINCE WEEK ${pk.split('_')[0]}</span>`;
    else note=`${v===pv?'Same as':'Lower than'} week ${pk.split('_')[0]} (${pv}). Papers vary. Keep going. Same paper conditions next time: timed, no help.`;
  const c=document.createElement('section');c.className='cprev'+(heavy()?'':on()?' lite':' still');
  c.innerHTML=`<p class="cpl">CHECKPOINT RESULT · WEEK ${w}</p><div class="crow">${odo}<span class="of">/ ${max}</span>${stamp}</div>${bar}${note?`<p class="mini cnote">${note}</p>`:''}<div class="btns"><button type="button" class="cok">Got it</button></div>`;
  tw.prepend(c);c.querySelector('.cok').onclick=()=>c.remove();
  const go=()=>{c.querySelectorAll('.dc>span').forEach(s=>s.style.setProperty('--d',s.dataset.d));const d=c.querySelector('.cdot');if(d)d.style.left=d.dataset.x+'%'};
  c.addEventListener('pointerdown',()=>{c.classList.add('still');go()},{once:true});
  if(c.classList.contains('still'))go();else requestAnimationFrame(()=>requestAnimationFrame(go))}

/* ---------- G5 station arrival on the 3급/4급 line ---------- */
addEventListener('topik:udone',e=>{const id=e.detail&&e.detail.id;if(id)LS.set('topikArrive',{id,t:Date.now()})});
function arrival(){const r=route();if(!/^l[34]$/.test(r))return;const A=LS.get('topikArrive',null);const tr=document.querySelector(`#${r} .metro .mtrack`);if(!tr)return;
  let fill=tr.querySelector('.mfill');if(!fill){fill=document.createElement('div');fill.className='mfill';tr.insertBefore(fill,tr.querySelector('.mtrain'))}
  const cur=tr.querySelector('.stn.cur'),pos=el=>el?el.offsetLeft+el.offsetWidth/2:0;const lastDone=[...tr.querySelectorAll('.stn.done')].pop();const end=pos(cur||lastDone);
  const from=A?tr.querySelector(`.stn[href$="-${A.id}"]`):null;
  if(!A||!from||!cur||!on()){fill.style.setProperty('--fw',end+'px');if(A&&from)LS.set('topikArrive',null);return}
  LS.set('topikArrive',null);fill.style.setProperty('--fw',pos(from)+'px');const train=tr.querySelector('.mtrain');
  tr.scrollTo({left:pos(from)-tr.clientWidth/2,behavior:'auto'});
  const run=()=>{if(train){train.style.transition='none';train.style.transform=`translateX(${pos(from)-12}px)`;void train.offsetWidth;train.style.transition='transform .7s cubic-bezier(.45,0,.2,1)';train.style.transform=`translateX(${pos(cur)-12}px)`;train.dataset.to=pos(cur)-12}
    fill.classList.add('grow');fill.style.setProperty('--fw',end+'px');tr.scrollTo({left:pos(cur)-tr.clientWidth/2,behavior:heavy()?'smooth':'auto'});
    setTimeout(()=>{train&&train.classList.add('door');setTimeout(()=>train&&train.classList.remove('door'),300);cur.classList.add('arrive');setTimeout(()=>cur.classList.remove('arrive'),1100)},720)};
  const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();setTimeout(run,120)}},{threshold:.4});io.observe(tr)}

/* ---------- G6 holo stickers ---------- */
function stickers(){document.querySelectorAll('.sticker .stk-badge:not(.holo)').forEach(b=>{if(!on())return;if(HANGUL.test(b.textContent))return;b.classList.add('holo');const t=b.parentElement.querySelector('.stk-t');if(t)t.classList.add('kstrip');
  if(FINE()&&heavy()){b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--hx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');b.style.setProperty('--hy',((e.clientY-r.top)/r.height*100).toFixed(1)+'%');b.classList.add('hov')});b.addEventListener('pointerleave',()=>b.classList.remove('hov'))}
  else if(heavy()){b.classList.add('sweep');setTimeout(()=>b.classList.remove('sweep'),1500)}})}

/* ---------- G9 view transitions between tabs (non-study, audio idle; falls back to M3) ---------- */
const TABS=['home','review','gym','learn','tests'];
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.bnav a[data-tab]');if(!a||!document.startViewTransition||!heavy()||e.metaKey||e.ctrlKey)return;
  const to=a.dataset.tab,fr=route().split('-')[0];if(to===route()||!TABS.includes(fr)||!['home','learn','tests'].includes(to)||!['home','learn','tests'].includes(fr)||route().includes('-')||study()||audioBusy()||B().classList.contains('insession'))return;
  e.preventDefault();H.dataset.vd=TABS.indexOf(to)<TABS.indexOf(fr)?'b':'f';H.classList.add('vtgo');
  let vt;try{vt=document.startViewTransition(()=>new Promise(res=>{let done=false;const fin=()=>{if(done)return;done=true;setTimeout(res,70)};addEventListener('hashchange',fin,{once:true});setTimeout(fin,180);location.hash='#'+to}))}catch(x){H.classList.remove('vtgo');location.hash='#'+to;return}
  const clear=()=>H.classList.remove('vtgo');vt.finished.then(clear,clear);const skip=()=>{try{vt.skipTransition()}catch(x){}};addEventListener('pointerdown',skip,{once:true,capture:true});setTimeout(()=>removeEventListener('pointerdown',skip,true),600)},true);

/* ---------- G11 print layer: CMY misregistration on press (chrome only; never answers, never ▶ Play, never Hangul) ---------- */
const PLAY='[data-a],[data-seq],.cplay,.cslow,[data-play],.lastl,.wsay,.eqon';
document.addEventListener('pointerdown',e=>{if(!heavy())return;const t=e.target.closest&&e.target.closest('.bnav a .bi,#home .hero .startbtn,.spill button,.sov .startbtn');if(!t)return;
  if(t.closest('.iset,.opts,.game,.wck,.gsbox,.wf,[data-o]')||t.matches(PLAY)||/[🔊🐢]/.test(t.textContent)||HANGUL.test(t.textContent))return;
  t.classList.add('cmy');setTimeout(()=>t.classList.remove('cmy'),120)},true);

/* ---------- G12 haptics (Android vibrate; iOS 18+ switch tick for correct / step / clear). Follows Sounds; never during Korean audio ---------- */
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const PAT={tap:8,ok:[12,40,18],no:8,step:[15,50,15],clear:[20,60,20,60,45]};
let iosSw=null;
function hap(k){if(!on()||paper()||audioBusy())return;if(window.FX&&window.FX.level&&window.FX.level()==='off')return;if(LS.get('topikSound',1)===0)return;if(k==='tap'&&!heavy())return;
  if(navigator.vibrate){try{navigator.vibrate(PAT[k])}catch(e){}return}
  if(IOS&&['ok','step','clear'].includes(k)){try{if(!iosSw){iosSw=document.createElement('label');iosSw.setAttribute('aria-hidden','true');iosSw.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';iosSw.innerHTML='<input type="checkbox" switch tabindex="-1">';document.body.appendChild(iosSw)}iosSw.click()}catch(e){}}}
function hookHaptics(){const tk=window.TK;if(tk&&tk.beep&&!tk._hap){const o=tk.beep;tk.beep=ok=>{hap(ok?'ok':'no');return o(ok)};tk._hap=1}
  const E=window.ENGAGE;if(E&&E.buzz&&!E._hap){E.buzz=()=>hap('step');E._hap=1}}
document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||study())return;const t=e.target.closest&&e.target.closest('.bnav a,#home .hero .startbtn,.hub,.tk a.tkrow');if(t&&!t.closest('.iset,.opts,.game'))hap('tap')},true);

/* ---------- G13 Review as a deck ---------- */
function deck(){if(route()!=='review')return;const g=document.querySelector('#review .game');if(!g)return;const card=g.closest('.card')||g.parentElement;const cnt=g.querySelector('.cnt');
  if(!on()||!cnt){card.classList.remove('deckc');return}card.classList.add('deckc');let dl=card.querySelector(':scope>.dleft');if(!dl){dl=document.createElement('span');dl.className='dleft';dl.setAttribute('aria-hidden','true');card.appendChild(dl)}
  const m=(cnt.textContent||'').match(/(\d+)\s*\/\s*(\d+)/);dl.textContent=m?`${+m[2]-+m[1]+1} LEFT`:'';}
let deckN=null;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#review .deckc [data-nx]');if(!b)return;const cnt=b.closest('.game').querySelector('.cnt');deckN=cnt?cnt.textContent:null},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#review .deckc [data-nx]');if(!b||deckN==null)return;const g=b.closest('.game');const cnt=g&&g.querySelector('.cnt');const moved=cnt&&cnt.textContent!==deckN&&g.isConnected;deckN=null;if(!moved||!on())return;
  const set=g.querySelector('.iset');const card=g.closest('.deckc');if(!set||!card)return;set.classList.remove('dfin','dfin2');void set.offsetWidth;
  if(!heavy()){set.classList.add('dfin2');setTimeout(()=>set.classList.remove('dfin2'),200);deck();return}
  const r=card.getBoundingClientRect();const top=Math.max(0,r.top),bot=Math.min(innerHeight,r.bottom);if(bot-top>40){const gh=document.createElement('div');gh.className='dghost';gh.setAttribute('aria-hidden','true');gh.style.cssText=`left:${r.left}px;top:${top}px;width:${r.width}px;height:${bot-top}px`;document.body.appendChild(gh);setTimeout(()=>gh.remove(),260)}
  set.classList.add('dfin');setTimeout(()=>set.classList.remove('dfin'),240);deck()});

/* ---------- G14 elastic Today top (PC wheel + Android pull; never iOS) ---------- */
const ANDROID=/Android/i.test(navigator.userAgent);
let pull=0,pullT=null,ty0=null;
function pullSet(d){const hero=document.querySelector('#home .hero');if(!hero)return;pull=d;const st=1+.06*(1-1/(1+d/120));hero.classList.remove('spring');hero.style.setProperty('--st',st.toFixed(4));
  let p=hero.querySelector(':scope>.mpeek');if(d>40){if(!p){p=document.createElement('div');p.className='mpeek';p.setAttribute('role','status');hero.appendChild(p);const M=window.TODAY&&window.TODAY();const h=new Date().getHours();const left=M?M.tasks.filter(t=>!t.done&&!t.hands).length:0;
    p.textContent=`${h<5?'Up late?':h<12?'Good morning.':h<18?'Good afternoon.':'Good evening.'} ${left?`${left} step${left>1?'s':''} left today.`:'All done today. 🌙'}`}requestAnimationFrame(()=>p.classList.add('on'))}}
function release(){const hero=document.querySelector('#home .hero');if(!hero)return;pull=0;hero.classList.add('spring');hero.style.setProperty('--st','1');const p=hero.querySelector(':scope>.mpeek');if(p){setTimeout(()=>{p.classList.remove('on');setTimeout(()=>p.remove(),220)},900)}}
const elasticOK=()=>heavy()&&!IOS&&route()==='home'&&!study()&&(FINE()||ANDROID);
function elasticFlag(){H.classList.toggle('elastic',ANDROID&&!IOS&&route()==='home'&&heavy())}
addEventListener('wheel',e=>{if(!elasticOK()||scrollY>0||e.deltaY>=0){if(pull&&e.deltaY>0)release();return}pullSet(Math.min(400,pull-e.deltaY*.6));clearTimeout(pullT);pullT=setTimeout(release,160)},{passive:true});
addEventListener('touchstart',e=>{ty0=(elasticOK()&&ANDROID&&scrollY<=0)?e.touches[0].clientY:null},{passive:true});
addEventListener('touchmove',e=>{if(ty0==null)return;const d=e.touches[0].clientY-ty0;if(d>0&&scrollY<=0)pullSet(Math.min(400,d));else if(pull)release()},{passive:true});
addEventListener('touchend',()=>{if(ty0!=null&&pull)release();ty0=null},{passive:true});

/* ---------- wiring ---------- */
const run=()=>{hookHaptics();stickers();deck();elasticFlag();arrival();
  if(route()==='home'){sky();cpReveal();setTimeout(streakSign,900)}};
addEventListener('hashchange',()=>setTimeout(run,480));
new MutationObserver(()=>{clearTimeout(window.__lg);window.__lg=setTimeout(()=>{hookHaptics();stickers();deck();if(route()==='home'){sky();cpReveal()}},160)}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&route()==='home')sky()});
setTimeout(run,800);
/* G2 haptic when the end panel appears */
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.classList.contains('fxend')){hap('clear');return}}).observe(document.body,{childList:true});
})();
