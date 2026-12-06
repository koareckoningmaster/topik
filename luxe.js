/* ===== Round E / E+ (unanimous): luxury + purpose-driven motion.
   N1 reveal · N2 parallax (+opt-in tilt) · N3 tilt/sheen (mouse) · N4 magnetic · N5 progress line · N6 gleam ×3 · N7 type reveal
   N8 blobs (PC gutters, Learn/Tests) · N9 sliding pills · N10 collapsing header · E1 battery pause · E2 one ambient + idle · E3 real taps
   C1 live waveform · C2 word constellation · C3 subway map · C4 neon score · C5 border trace · C6 memory ring · C7 🌠 a word · C8 train streak
   F1 12-week line · F2 replay map · F3 motion setting ===== */
(()=>{
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const H=document.documentElement,B=()=>document.body,RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const HANGUL=/[가-힣]/,FINE=()=>matchMedia('(hover:hover) and (pointer:fine)').matches;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const route=()=>(location.hash.slice(1)||'home');
const motion=()=>LS.get('topikMotion','full');
const on=()=>!H.classList.contains('fxoff')&&!RM()&&motion()!=='off';
const heavy=()=>on()&&!H.classList.contains('mlow')&&motion()==='full';
const study=()=>B().classList.contains('study');
const toast=m=>window.ENGAGE&&window.ENGAGE.toast(m);

/* ---------- F3 motion setting ---------- */
function applyMotion(){const m=motion();H.classList.toggle('moff',m==='off');if(m==='lite')H.classList.add('mlow');else if(!LS.get('topikMlow',0))H.classList.remove('mlow')}
applyMotion();
function motionPanel(){const host=document.getElementById('fx-set');if(!host||host.querySelector('.motp'))return;
  host.insertAdjacentHTML('beforeend',`<div class="motp"><p><b>✨ Motion</b> <span class="btns" style="display:inline-flex">${['full','lite','off'].map(k=>`<button type="button" data-mo="${k}" aria-pressed="${motion()===k}">${{full:'Full',lite:'Lite',off:'Off'}[k]}</button>`).join('')}</span><br><span class="mini">Lite turns off blur, parallax, glows and tilt. Off turns off all decorative motion (sounds and answer badges stay).</span></p>
   <p><label><input type="checkbox" class="tiltop" ${LS.get('topikTiltOn',0)?'checked':''}> 📱 Tilt the Today skyline with your phone</label></p></div>`);
  host.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>{LS.set('topikMotion',b.dataset.mo);applyMotion();host.querySelectorAll('[data-mo]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  host.querySelector('.tiltop').onchange=async e=>{if(e.target.checked&&window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission){try{const r=await DeviceOrientationEvent.requestPermission();if(r!=='granted'){e.target.checked=false;return}}catch(x){e.target.checked=false;return}}LS.set('topikTiltOn',e.target.checked?1:0);tiltHook()}}

/* ---------- E1 / E2: pause states, idle, one ambient ---------- */
document.addEventListener('visibilitychange',()=>B().classList.toggle('pghid',document.hidden));
document.addEventListener('play',e=>{if(e.target.tagName==='AUDIO')B().classList.add('audplay')},true);
['pause','ended'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.tagName==='AUDIO'&&![...document.querySelectorAll('audio')].some(a=>!a.paused)&&!(window.TK&&window.TK.au&&!window.TK.au.paused))B().classList.remove('audplay')},true));
let idleT=null;const wake=()=>{B().classList.remove('idle');clearTimeout(idleT);idleT=setTimeout(()=>B().classList.add('idle'),60000)};['pointerdown','keydown','scroll','wheel','touchstart'].forEach(ev=>addEventListener(ev,wake,{passive:true,capture:true}));wake();

/* ---------- E3: press on touch only for a real tap ---------- */
let pd=null;document.addEventListener('pointerdown',e=>{pd={x:e.clientX,y:e.clientY,t:Date.now(),el:e.target}},true);
document.addEventListener('pointerup',e=>{if(!pd||e.pointerType==='mouse')return;const real=Math.hypot(e.clientX-pd.x,e.clientY-pd.y)<10&&Date.now()-pd.t<300;if(!real||!on())return;const t=pd.el.closest&&pd.el.closest('button,.startbtn,.nextcard,a.card,.hub,.tk a.tkrow,.clipcard,.wkc,.howrow,.offr');if(t&&!t.disabled){t.classList.add('mtap');setTimeout(()=>t.classList.remove('mtap'),110)}},true);

/* ---------- shared scroll loop (N2, N5, N10, C3 train) ---------- */
let lastY=scrollY,ticking=false,dirAcc=0;
addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;const y=scrollY,dy=y-lastY;lastY=y;
  if(on()&&route()==='home'){const h=document.querySelector('#home .hero');if(h&&heavy())h.style.setProperty('--py',Math.min(y,600))}
  const p=document.querySelector('.sprog');if(p){const max=document.documentElement.scrollHeight-innerHeight;p.style.setProperty('--sp',max>0?Math.min(1,y/max):0);p.classList.toggle('done',max>0&&y/max>.99)}
  if(!study()){dirAcc=(Math.sign(dy)===Math.sign(dirAcc)?dirAcc:0)+dy;if(dirAcc>8&&y>64)B().classList.add('hdr-min');else if(dirAcc<-8)B().classList.remove('hdr-min')}else B().classList.remove('hdr-min');
  trainScroll()})},{passive:true});

/* ---------- N1 scroll reveal (below the fold only; Korean cards fade only) ---------- */
const seenRv=new WeakSet();let io=null;
function reveal(){if(!on()||study())return;const sec=document.getElementById(route().split('-')[0]);if(!sec||sec.hidden)return;io&&io.disconnect();
  io=new IntersectionObserver(es=>{let i=0;es.forEach(e=>{if(e.isIntersecting){const el=e.target;el.style.setProperty('--rvd',Math.min(4,i++)*60+'ms');el.classList.add('rv-in');setTimeout(()=>{el.classList.remove('rv-pre','rv-up','rv-in');el.style.removeProperty('--rvd')},700);io.unobserve(el)}})},{rootMargin:'0px 0px -8% 0px',threshold:.12});
  sec.querySelectorAll('.hub,.tk,.wkc,.howrow,.offr,.clipcard,main>.card,.rcol>.card').forEach(el=>{if(seenRv.has(el)||el.matches('.hero,.thisweek,.cpk')||el.closest('.thisweek,.hero'))return;seenRv.add(el);if(el.getBoundingClientRect().top<innerHeight)return;el.classList.add('rv-pre');if(!HANGUL.test(el.textContent))el.classList.add('rv-up');io.observe(el)})}

/* ---------- N2 opt-in phone tilt (background layers only) ---------- */
let tiltOn=false;const tv={x:0,y:0,tx:0,ty:0};
function onOri(e){tv.tx=Math.max(-6,Math.min(6,(e.gamma||0)/5));tv.ty=Math.max(-6,Math.min(6,((e.beta||45)-45)/6))}
function tiltHook(){const want=LS.get('topikTiltOn',0)&&route()==='home'&&heavy();if(want&&!tiltOn){addEventListener('deviceorientation',onOri);tiltOn=true;const loop=()=>{if(!tiltOn)return;tv.x+=(tv.tx-tv.x)*.08;tv.y+=(tv.ty-tv.y)*.08;const h=document.querySelector('#home .hero');if(h){h.style.setProperty('--tx',tv.x.toFixed(2));h.style.setProperty('--ty',tv.y.toFixed(2))}requestAnimationFrame(loop)};loop()}
  else if(!want&&tiltOn){removeEventListener('deviceorientation',onOri);tiltOn=false}}

/* ---------- N3 tilt + sheen (mouse only, Korean-free cards) ---------- */
let tEl=null,tRect=null;
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!heavy()||study())return;const el=e.target.closest&&e.target.closest('.hub,.wkc,.howrow,.offr,.clipcard,.tk');
  if(el!==tEl){if(tEl){tEl.classList.add('tilt-out');tEl.classList.remove('tilt');const o=tEl;setTimeout(()=>o.classList.remove('tilt-out'),450)}tEl=null}
  if(!el)return;if(el.dataset.tilt==null)el.dataset.tilt=HANGUL.test(el.textContent)?'0':'1';if(el.dataset.tilt==='0')return;
  if(tEl!==el){tEl=el;tRect=el.getBoundingClientRect();if(!el.querySelector(':scope>.shn')){if(getComputedStyle(el).position==='static')el.style.position='relative';el.insertAdjacentHTML('beforeend','<span class="shn" aria-hidden="true"></span>')}}
  const x=(e.clientX-tRect.left)/tRect.width,y=(e.clientY-tRect.top)/tRect.height;el.style.setProperty('--ry',((x-.5)*8).toFixed(2)+'deg');el.style.setProperty('--rx',((.5-y)*8).toFixed(2)+'deg');el.style.setProperty('--mx',(x*100).toFixed(1)+'%');el.style.setProperty('--my',(y*100).toFixed(1)+'%');el.classList.add('tilt')},{passive:true});

/* ---------- N4 magnetic primary buttons (PC) ---------- */
let mg=[];const magSel='#home .hero .startbtn,.spill .nx:not(.fe),.sov .go';
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!on()||!FINE())return;mg=[...document.querySelectorAll(magSel)].filter(b=>b.offsetParent&&!HANGUL.test(b.textContent));
  mg.forEach(b=>{const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,inside=e.clientX>r.left-40&&e.clientX<r.right+40&&e.clientY>r.top-40&&e.clientY<r.bottom+40;b.classList.add('mag');
    if(inside){const dx=Math.max(-6,Math.min(6,(e.clientX-cx)*.25)),dy=Math.max(-6,Math.min(6,(e.clientY-cy)*.25));b.style.translate=`${dx.toFixed(1)}px ${dy.toFixed(1)}px`}else b.style.translate=''})},{passive:true});

/* ---------- N5 scroll progress line (long pages) ---------- */
function progLine(){let p=document.querySelector('.sprog');const r=route();const long=/^(l\d-|b\d-)/.test(r)&&document.documentElement.scrollHeight>innerHeight*2.2&&on();if(!long){p&&p.remove();return}if(!p){p=document.createElement('div');p.className='sprog';p.setAttribute('aria-hidden','true');document.body.appendChild(p)}}

/* ---------- N6 gleam (≤3 sweeps per Today visit) + E2 ambient order ---------- */
function gleam(){const b=document.querySelector('#home .hero:not(.alldone) .startbtn');if(!b||!on()||B().classList.contains('insession'))return;if(b.dataset.gl)return;b.dataset.gl=1;b.classList.add('gleam');B().classList.add('amb-gleam');setTimeout(()=>{B().classList.remove('amb-gleam')},4800)}

/* ---------- N7 type reveal (decorative; title readable from frame 0) ---------- */
function typeReveal(){if(!on()||study())return;const sec=document.getElementById(route().split('-')[0]);if(!sec)return;let budget=40;
  sec.querySelectorAll('h1.pt,.tlh').forEach(el=>{if(el.dataset.split||budget<=0)return;el.dataset.split=1;if(HANGUL.test(el.textContent)){el.classList.add('wfade');return}
    const txt=el.textContent;if(txt.length>40)return;el.setAttribute('aria-label',txt.trim());const nodes=[...el.childNodes];let i=0;nodes.forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}const ws=document.createElement('span');ws.style.whiteSpace='nowrap';ws.setAttribute('aria-hidden','true');[...w].forEach(ch=>{const c=document.createElement('span');c.className='ltr';c.style.setProperty('--i',i++);c.textContent=ch;ws.appendChild(c)});f.appendChild(ws)});n.replaceWith(f)});budget-=i})}

/* ---------- N8 blobs (PC gutters, Learn/Tests) ---------- */
function blobs(){B().classList.toggle('blobs',innerWidth>=1024&&['learn','tests'].includes(route())&&heavy())}

/* ---------- N9 sliding pills ---------- */
const pillPrev=new Map();
function pills(){if(!on())return;document.querySelectorAll('.goalseg').forEach(g=>{const act=g.querySelector('button.on,[aria-checked="true"]');if(!act)return;let ind=g.querySelector(':scope>.pill-ind');if(!ind){ind=document.createElement('span');ind.className='pill-ind';g.prepend(ind)}g.classList.add('slid');
    const gr=g.getBoundingClientRect(),r=act.getBoundingClientRect();ind.style.width=r.width+'px';ind.style.height=r.height+'px';ind.style.top=(r.top-gr.top)+'px';ind.style.left='0px';const x=r.left-gr.left;const prev=pillPrev.get('goal');
    if(prev!=null&&prev!==x&&!ind.dataset.x){ind.style.transition='none';ind.style.transform=`translateX(${prev}px)`;void ind.offsetWidth;ind.style.transition=''}ind.style.transform=`translateX(${x}px)`;ind.dataset.x=x;pillPrev.set('goal',x)});
  const nav=document.querySelector('.bnav');if(nav&&H.classList.contains('neon')){const a=nav.querySelector('a.on');if(a){let ind=nav.querySelector('.nav-ind');if(!ind){ind=document.createElement('span');ind.className='nav-ind';nav.appendChild(ind)}nav.classList.add('slid');if(getComputedStyle(nav).position==='static')nav.style.position='relative';const nr=nav.getBoundingClientRect(),r=a.getBoundingClientRect();
    ind.style.transform=innerWidth>=1024?`translateY(${r.top-nr.top+r.height/2-11}px)`:`translateX(${r.left-nr.left+r.width/2-9}px)`}}}

/* ---------- C1 live waveform inside the Play button (side tap only; never the playlist) ---------- */
let wv=null;
function waveHook(){const tk=window.TK;if(!tk||!tk.au||tk.au._wv)return;const au=tk.au;au._wv=1;
  au.addEventListener('play',()=>{if(!heavy()||H.classList.contains('fxoff')||!au.captureStream)return;setTimeout(()=>{const btn=document.querySelector('button.eqon');if(!btn)return;try{
    if(!wv){const AC=window.AudioContext||window.webkitAudioContext;const ctx=new AC();wv={ctx,an:ctx.createAnalyser(),src:null};wv.an.fftSize=256}
    if(wv.ctx.state==='suspended'){wv.ctx.resume().catch(()=>{})}
    if(!wv.src){const st=au.captureStream();if(!st.getAudioTracks().length)return;wv.src=wv.ctx.createMediaStreamSource(st);wv.src.connect(wv.an)}
    let cv=btn.querySelector('canvas.wave');if(!cv){cv=document.createElement('canvas');cv.className='wave';cv.setAttribute('aria-hidden','true');btn.appendChild(cv)}btn.classList.add('wvon');
    const g=cv.getContext('2d'),buf=new Uint8Array(wv.an.fftSize);const draw=()=>{if(au.paused||!btn.isConnected){btn.classList.remove('wvon');return}const w=cv.width=cv.clientWidth*2,h=cv.height=cv.clientHeight*2;wv.an.getByteTimeDomainData(buf);g.clearRect(0,0,w,h);g.lineWidth=3;g.strokeStyle=getComputedStyle(btn).color;g.globalAlpha=.55;g.beginPath();for(let i=0;i<buf.length;i++){const x=i/(buf.length-1)*w,y=h/2+(buf[i]-128)/128*h*.42;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();requestAnimationFrame(draw)};draw()}catch(e){}},60)})}

/* ---------- C2 word constellation ---------- */
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967295};
function stars(){const hero=document.querySelector('#home .hero');if(!hero||hero.querySelector('.cstars'))return;const M=LS.get('topikMet',{}),Q=LS.get('topikWQ',{});const ws=Object.keys(M).filter(l=>M[l].src!=='stem');
  const seen=new Set(LS.get('topikStarsSeen',[]));const svg=['<svg class="cstars" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">'];
  ws.slice(0,400).forEach(l=>{const x=4+hash(l)*92,y=3+hash(l+'y')*28,strong=(Q[l]&&Q[l].b>=3);const nw=!seen.has(l)&&M[l].d!==today();svg.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${strong?.55:.32}" class="${strong?'st':''} ${nw?'nw':''}"/>`)});svg.push('</svg>');
  hero.insertAdjacentHTML('afterbegin',svg.join(''));LS.set('topikStarsSeen',ws.filter(l=>M[l].d!==today()));
  if(ws.length){const strong=ws.filter(l=>Q[l]&&Q[l].b>=3).length;const b=document.createElement('button');b.type='button';b.className='skychip';b.innerHTML=`🌌 ${ws.length} word${ws.length>1?'s':''} <small>${strong} strong</small>`;const tw=document.querySelector('#home .thisweek');(tw||hero).appendChild(b);b.onclick=e=>{e.stopPropagation();wordsSheet(ws,strong)}}}
function wordsSheet(ws,strong){const M=LS.get('topikMet',{});const ov=document.createElement('div');ov.className='sov';
  ov.innerHTML=`<div class="scard" style="text-align:start;max-height:80vh;overflow:auto"><h2 class="ht">🌌 Your words</h2><p class="mini">${ws.length} met · ${strong} strong. Tap a word to hear it.</p><div class="wsg">${ws.slice().reverse().map(l=>{const m=M[l];return `<button type="button" class="wsc" data-l="${esc(l)}"><b>${esc(l)}</b>${m.s&&m.s!==l?` <small>→ ${esc(m.s)}</small>`:''}<span>${esc(m.m||'')}</span>${m.ex?`<em>${esc(m.ex)}</em>`:''}</button>`}).join('')}</div><button type="button" class="startbtn ok">Close</button></div>`;
  document.body.appendChild(ov);ov.querySelector('.ok').onclick=()=>ov.remove();ov.onclick=e=>{if(e.target===ov)ov.remove()};ov.querySelectorAll('.wsc').forEach(b=>b.onclick=()=>window.RAMP&&window.RAMP.sayWord(b.dataset.l))}

/* ---------- C7 🌠 a word (5 a day, ears first, distinct dictionary forms) ---------- */
function shooter(){const tw=document.querySelector('#home .thisweek');if(!tw||tw.querySelector('.shoot'))return;const M=LS.get('topikMet',{});const pool=Object.keys(M).filter(l=>M[l].src!=='stem');if(!pool.length)return;
  const P=LS.get('topikPull',{d:null,n:[]});const used=P.d===today()?P.n:[];const left=5-used.length;
  tw.insertAdjacentHTML('beforeend',`<button type="button" class="shoot"${left<=0?' disabled':''}>🌠 A word <small>${left>0?`${left} left today`:'back tomorrow'}</small></button>`);
  tw.querySelector('.shoot').onclick=()=>{const P2=LS.get('topikPull',{d:null,n:[]});const u=P2.d===today()?P2.n:[];const cand=pool.filter(l=>!u.includes(l));if(!cand.length||u.length>=5)return;const l=cand[Math.floor(Math.random()*cand.length)];u.push(l);LS.set('topikPull',{d:today(),n:u});const m=M[l];
    const ov=document.createElement('div');ov.className='sov';ov.innerHTML=`<div class="scard wf"><p class="wfh">🌠 A word for you · ears first</p><div class="btns" style="justify-content:center"><button type="button" class="pri wsay">🔊 Hear it again</button></div><p class="mini">What does it mean? Think, then reveal.</p><button type="button" class="wrev">👀 Reveal</button><div class="wans" hidden><p class="wl" style="font-size:30px;font-weight:700">${esc(l)}</p>${m.s&&m.s!==l?`<p class="mini">→ ${esc(m.s)} (how you met it)</p>`:''}<p class="wm">${esc(m.m||'')}</p>${m.ex?`<p class="ko wex">${esc(m.ex)}</p>${m.exen?`<p class="mini">${esc(m.exen)}</p>`:''}`:''}</div><button type="button" class="startbtn ok">Done</button></div>`;
    document.body.appendChild(ov);const say=()=>window.RAMP&&window.RAMP.sayWord(l);say();ov.querySelector('.wsay').onclick=say;ov.querySelector('.wrev').onclick=e=>{e.currentTarget.remove();ov.querySelector('.wans').hidden=false};ov.querySelector('.ok').onclick=()=>{ov.remove();const s=tw.querySelector('.shoot');s&&s.remove();shooter()}}}

/* ---------- C3 subway map on the 3급 / 4급 unit lists ---------- */
function subway(){const r=route();if(!/^l[34]$/.test(r))return;const sec=document.getElementById(r);const m=sec&&sec.querySelector('main');if(!m||m.querySelector('.metro'))return;const lv=r[1];const U=(lv==='3'?window.L3U:window.L4U)||[];if(!U.length||!window.L3API)return;
  const d=window.L3API.done(),M=window.TODAY&&window.TODAY(),cur=M&&M.nxt?M.nxt.id:null;
  const st=U.map(u=>`<a class="stn ${d.has(u.id)?'done':''} ${u.id===cur?'cur':''}" href="#l${lv}-${u.id}"><i></i><span>${esc(u.q)}</span></a>`).join('');
  m.insertAdjacentHTML('afterbegin',`<section class="card metro"><h3 class="tlh">${lv}급 line</h3><div class="mtrack"><div class="mline"></div><div class="mtrain" aria-hidden="true">🚃</div>${st}${lv==='3'?'<a class="stn xfer" href="#l4"><i></i><span>⇄ 4급 line</span></a>':''}</div></section>`);
  const tr=m.querySelector('.mtrack'),c=tr.querySelector('.stn.cur');if(c)setTimeout(()=>tr.scrollTo({left:c.offsetLeft-tr.clientWidth/2,behavior:'auto'}),60);
  const train=tr.querySelector('.mtrain');train.style.transform='translateX(0px)';train.dataset.to=c?c.offsetLeft+c.offsetWidth/2-12:0;
  const io2=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){train.style.transition=on()?'transform 1.4s cubic-bezier(.4,0,.2,1)':'none';train.style.transform=`translateX(${train.dataset.to}px)`;io2.disconnect()}})},{threshold:.4});io2.observe(tr)}
function trainScroll(){}

/* ---------- C4 neon score tube (flicker on when a new score arrives) ---------- */
function neonScore(){const hs=document.querySelector('#home .thisweek .hscore');if(!hs)return;hs.classList.add('neontube');const v=(hs.querySelector('.hsv')||{}).textContent||'';const last=LS.get('topikScoreShown','');if(v&&v!==last&&on()){hs.classList.add('flick');setTimeout(()=>hs.classList.remove('flick'),900)}LS.set('topikScoreShown',v)}

/* ---------- C6 memory ring in word check-ins ---------- */
function rings(){document.querySelectorAll('.wck').forEach(c=>{if(c.querySelector('.mring'))return;const b=c.querySelector('.wsay');const l=(c.querySelector('.wl')||{}).textContent;if(!b)return;const Q=LS.get('topikWQ',{});const word=l||c.dataset.l;const q=word&&Q[word]||{b:0};const segs=[0,1,2,3,4].map(i=>{const a0=i*72-90+3,a1=a0+66;const p=(a)=>[50+44*Math.cos(a*Math.PI/180),50+44*Math.sin(a*Math.PI/180)];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A44 44 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" class="${i<q.b?'on':''}"/>`}).join('');
  b.insertAdjacentHTML('afterend',`<div class="mring" aria-label="Memory stage ${q.b} of 5" title="Spaced stage: 1 · 3 · 7 · 14 · 30 days"><svg viewBox="0 0 100 100">${segs}</svg><small>${['tomorrow','3 days','7 days','14 days','30 days'][Math.min(4,q.b)]}</small></div>`)})}
document.addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('.wck [data-kn="1"]');if(!k||!on())return;const r=k.closest('.wck').querySelector('.mring path:not(.on)');if(r)r.classList.add('on','sweep')},true);

/* ---------- C8 train streak along the session bar ---------- */
let lastSeg=-1;function streak(){const hud=document.querySelector('.fxhud');if(!hud)return;const segs=[...hud.querySelectorAll('.seg')];const i=segs.findIndex(s=>s.classList.contains('cur'));if(i<0){lastSeg=i;return}if(lastSeg>=0&&i>lastSeg&&on()){const a=segs[lastSeg].getBoundingClientRect(),b=segs[i].getBoundingClientRect();const s=document.createElement('i');s.className='hstreak';s.style.cssText=`left:${a.left}px;top:${a.top-2}px;width:${a.width}px;--dx:${b.left-a.left}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),340)}lastSeg=i}

/* ---------- F1 the 12-week line ---------- */
function weekLine(){const tw=document.querySelector('#home .thisweek');if(!tw||tw.querySelector('.wline')||H.classList.contains('testday'))return;const M=window.TODAY&&window.TODAY();if(!M)return;const MS=LS.get('topikMS',{}),goal=localStorage.getItem('topikGoal');const td=M.td?new Date(M.td+'T12:00'):null;
  const lab=td?td.toLocaleDateString(undefined,{month:'short',day:'numeric'}):'test day';const st=[];
  for(let w=1;w<=12;w++){const key=w===12?'12_1':w+'_0';const done=MS[key]&&(MS[key].score!=null||MS[key].done);const past=w<M.wk;st.push(`<button type="button" class="ws ${w===M.wk?'cur':''} ${done?'done':past?'miss':''} ${w===6?'junc':''}" data-w="${w}" title="Week ${w}"><i></i><small>${w}</small></button>`)}
  const lastTr=LS.get('topikTrainWk',null);
  tw.insertAdjacentHTML('beforeend',`<div class="wline" aria-label="Your 12-week plan"><div class="wtrack">${st.join('')}<button type="button" class="ws term" data-gl="시험장"><i></i><small>시험장 · ${esc(lab)}</small></button></div>${M.wk>=6?`<p class="mini wbr">Week 6 split: <b class="${goal==='3'?'lit':''}">3급 branch</b> · <b class="${goal!=='3'?'lit':''}">4급 branch</b></p>`:''}<span class="wtrain" aria-hidden="true">🚃</span></div>`);
  const tr=tw.querySelector('.wline'),cur=tr.querySelector('.ws.cur'),train=tr.querySelector('.wtrain');const place=b=>b?b.offsetLeft+b.offsetWidth/2-9:0;
  const from=lastTr!=null&&lastTr!==M.wk?place(tr.querySelector(`.ws[data-w="${lastTr}"]`)):place(cur);train.style.transform=`translateX(${from}px)`;if(lastTr!==M.wk&&on()){requestAnimationFrame(()=>{train.style.transition='transform 1.2s cubic-bezier(.4,0,.2,1)';train.style.transform=`translateX(${place(cur)}px)`})}else train.style.transform=`translateX(${place(cur)}px)`;LS.set('topikTrainWk',M.wk);
  tr.querySelectorAll('.ws[data-w]').forEach(b=>b.onclick=()=>{const w=+b.dataset.w;if(w===M.wk){const c=document.querySelector('#home .tk.cpk');if(c){c.scrollIntoView({block:'center',behavior:on()?'smooth':'auto'});return}}const key=w===12?'12_1':w+'_0';const v=MS[key];toast(v&&v.score!=null?`Week ${w}: score ${v.score}`:v&&v.done?`Week ${w}: done ✓`:w<M.wk?`Week ${w}: no score saved`:`Week ${w}: its checkpoint shows on Today that week`)});
  tr.querySelector('.term').onclick=()=>{toast('<b>시험장</b> = test site, exam hall · 시험 (test) + 장 (place)');window.RAMP&&window.RAMP.sayWord('시험장')}}

/* ---------- F2 replay map ---------- */
const plays={};window.addEventListener('topik:play',e=>{const n=e.detail;if(n)plays[n]=(plays[n]||0)+1});
function replayMap(box,it,d){if(!it||!it.lines||it.lines.length<2||box.querySelector('.rmap'))return;const L3=window.L3API;const counts=it.lines.map((l,k)=>plays[`${it.id}_${k}`]||0);const mx=Math.max(...counts),mn=Math.min(...counts);
  const hard=mx>mn?counts.indexOf(mx):-1;
  const strip=`<div class="rmap card"><p class="mini">🔁 Your replays, line by line (tap to hear):</p><div class="rbar">${counts.map((c,k)=>`<button type="button" class="rseg ${k===hard?'hard':''}" data-seq="${it.id}_${k}" style="--h:${mx?Math.max(.15,c/mx):.15}" aria-label="Line ${k+1}: ${c} plays"><span>${k+1}</span></button>`).join('')}</div>${hard>=0?`<button type="button" class="pri rhard">🔍 Hardest line: make this your Deep item (line ${hard+1})</button>`:''}</div>`;
  d.insertAdjacentHTML('afterend',strip);const hb=box.querySelector('.rhard');if(hb)hb.onclick=()=>{it._hard=hard;const dp=box.querySelector('details.deep');if(dp){dp.open=true;const old=dp.querySelector('details.dict');if(old&&L3&&L3.dictBox){old.outerHTML=L3.dictBox(box,it);try{L3.dictWire(box,it)}catch(e){}}dp.scrollIntoView({block:'start',behavior:on()?'smooth':'auto'})}
    box.querySelectorAll('.script .ln').forEach((el,k)=>el.classList.toggle('hardln',k===hard))}}

/* ---------- wiring ---------- */
window.LUXE={replayMap};
const run=()=>{waveHook();motionPanel();progLine();blobs();pills();rings();streak();tiltHook();
  if(route()==='home'){stars();shooter();weekLine();neonScore();gleam()}subway();reveal();typeReveal()};
addEventListener('hashchange',()=>{lastSeg=-1;setTimeout(run,460)});
new MutationObserver(()=>{clearTimeout(window.__lx);window.__lx=setTimeout(run,140)}).observe(document.body,{childList:true,subtree:true});
addEventListener('resize',()=>{clearTimeout(window.__lr);window.__lr=setTimeout(()=>{blobs();pills()},150)});
setTimeout(run,700);
/* D2 re-check during the first Today scroll */
(()=>{let done=false;addEventListener('scroll',()=>{if(done||route()!=='home'||LS.get('topikMlow',0))return;done=true;let n=0,bad=0,last=performance.now();const tick=t=>{const dt=t-last;last=t;if(n>3&&dt>40)bad++;n++;if(n<60)requestAnimationFrame(tick);else if(bad>12){H.classList.add('mlow');LS.set('topikMlow',1)}};requestAnimationFrame(tick)},{passive:true})})();
})();
