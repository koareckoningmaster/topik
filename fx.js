/* ===== Look & feel layer (round 10, all 4 critics agreed): V1 theme switch, V2 boot, V3 end panel + log off,
   V4 sounds, V5 answer juice, V6 HUD, V8 transitions, V9 focus break, V10 mascot, V11 equalizer, V12 test-day mode.
   Global rules: Korean stays plain · Korean audio comes first · timed work = plain paper · reduced-motion respected ===== */
(()=>{
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const H=document.documentElement,T=()=>window.TK,A=()=>window.L3API;
const day=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hash=()=>decodeURIComponent(location.hash.slice(1))||'home';
const isPaper=()=>/^(mock|l\d-w5|l\d-e5)/.test(hash())||document.body.classList.contains('timing');
const isWriting=()=>/^l\d-(w5|e5)/.test(hash());
const td=()=>LS.get('topikTestDay',0)===1;
const level=()=>td()?'off':LS.get('topikVol',LS.get('topikSound',1)===0?'off':'soft');
const theme=()=>LS.get('topikTheme','neon');
const fxOn=()=>!isPaper()&&!td();
const audioBusy=()=>{const tk=T();if(tk&&tk.au&&!tk.au.paused)return true;return [...document.querySelectorAll('audio')].some(a=>!a.paused)};
const HANGUL=/[가-힣ㄱ-ㆎ]/;

/* ---------- glossary for the new on-screen Korean ---------- */
const GLX={'학습':'study, learning','완료':'done, complete','딩동댕':'ding-dong-dang: the quiz-show sound for a right answer','짝짝짝':'clap clap clap','정답':'the correct answer','좋아요':'good! / I like it','완벽해요':'it’s perfect','아깝다':'so close! (what a pity)','앗':'oops!','도깨비':'dokkaebi: a Korean folk goblin (playful, not scary)','오늘':'today'};
const glx=()=>{window.GL=window.GL||{};for(const k in GLX)if(!window.GL[k])window.GL[k]=GLX[k]};
const FXW=Object.keys(GLX);
const sayW=w=>{const i=FXW.indexOf(w);if(i<0||level()==='off'&&false)return;const a=A();if(!a)return;a.need('aud_fx.js').then(()=>T().play('fxw_'+i))};

/* ---------- mode switch ---------- */
let fontsIn=false;function loadFonts(){if(fontsIn)return;fontsIn=true;['https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&text=%20%21%22%23%24%25%26%27%28%29%2A%2B%2C-./0123456789%3A%3B%3C%3D%3E%3F%40ABCDEFGHIJKLMNOPQRSTUVWXYZ%5B%5C%5D%5E_%60abcdefghijklmnopqrstuvwxyz%7B%7C%7D~%C2%B7%E2%80%BA%E2%80%93%E2%80%94%E2%80%B2%E2%80%A6&display=swap','https://fonts.googleapis.com/css2?family=Do+Hyeon&text=%EA%B0%81%EA%B0%95%EA%B0%9C%EA%B2%A9%EA%B3%B5%EA%B3%BC%EA%B7%B8%EA%B8%80%EA%B8%89%EA%B8%B0%EB%82%B4%EB%85%BC%EB%8A%98%EB%8B%A4%EB%8B%AC%EB%8B%B4%EB%8C%80%EB%93%A3%EB%9E%98%EB%A3%8C%EB%A6%AC%EB%A9%98%EB%AA%85%EB%AA%A9%EB%AC%B8%EB%B0%98%EB%B0%B0%EB%B2%95%EB%B3%B4%EB%B9%88%EC%82%AC%EC%83%81%EC%83%9D%EC%84%9C%EC%84%A4%EC%86%8C%EC%88%9C%EC%8A%B5%EC%8B%9D%EC%8B%A0%EC%8B%AC%EC%93%B0%EC%96%B4%EC%97%B0%EC%97%B4%EC%98%A4%EC%99%84%EC%9A%A9%EC%9A%B0%EC%9D%91%EC%9D%B8%EC%9D%BC%EC%9D%BD%EC%A0%81%EC%A0%84%EC%A0%95%EC%A0%9C%EC%A4%91%EC%B1%84%EC%B9%98%EC%B9%B8%ED%81%90%ED%84%B0%ED%94%84%ED%95%99%ED%99%94%ED%99%A9%ED%9C%98&display=swap'].forEach(h=>{const l=document.createElement('link');l.rel='stylesheet';l.href=h;document.head.appendChild(l)})}
function applyMode(){const paper=isPaper();if(theme()==='neon'&&!paper&&!td())loadFonts();H.classList.toggle('neon',theme()==='neon'&&!paper&&!td());H.classList.toggle('fxoff',paper||td());H.classList.toggle('testday',td());
  document.querySelectorAll('.hero .ht,.pt,.rtxt,.sec,.ht').forEach(e=>e.classList.toggle('hasko',HANGUL.test(e.textContent)))}

/* ---------- V4 sounds (Web Audio, no files) ---------- */
let AC=null;const ac=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
const vol=()=>({off:0,soft:.45,normal:1})[level()]||0;
function tone(f,t0,dur,type,g0,f2){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,c.currentTime+t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,c.currentTime+t0+dur);
  g.gain.setValueAtTime(.0001,c.currentTime+t0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,g0*vol()),c.currentTime+t0+.012);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+t0+dur);o.connect(g).connect(c.destination);o.start(c.currentTime+t0);o.stop(c.currentTime+t0+dur+.05)}
function noise(t0,dur,g0,from,to){const c=ac();if(!c)return;const b=c.createBuffer(1,c.sampleRate*dur,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.Q.value=1.2;
  f.frequency.setValueAtTime(from,c.currentTime+t0);f.frequency.exponentialRampToValueAtTime(to,c.currentTime+t0+dur);g.gain.setValueAtTime(.0001,c.currentTime+t0);g.gain.exponentialRampToValueAtTime(Math.max(.0002,g0*vol()),c.currentTime+t0+dur*.4);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+t0+dur);s.connect(f).connect(g).connect(c.destination);s.start(c.currentTime+t0)}
const SFX={
  tap:()=>tone(880,0,.05,'sine',.06,1320),
  ok:()=>{tone(784,0,.16,'triangle',.16);tone(1175,.09,.3,'triangle',.16);tone(2349,.09,.2,'sine',.03)},
  no:()=>tone(150,0,.18,'sine',.22,90),
  step:()=>noise(0,.28,.12,600,3200),
  clear:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.32,'triangle',.15)),
  spark:()=>[1568,2093,2637,3136].forEach((f,i)=>tone(f,i*.05,.14,'sine',.07)),
  boot:()=>{tone(110,0,.45,'sawtooth',.05,660);tone(880,.32,.25,'sine',.08)},
  off:()=>tone(700,0,.5,'sawtooth',.05,60)};
const sfx=n=>{if(level()==='off'||isPaper()||!SFX[n])return;if(audioBusy())return;try{SFX[n]()}catch(e){}};
/* wait until Korean audio (incl. the auto word-catch line ~0.5 s after an answer) is quiet */
function whenQuiet(fn,max){const t0=Date.now();let quiet=0;const tick=()=>{if(audioBusy()){quiet=0}else quiet+=150;if(quiet>=300){fn();return}if(Date.now()-t0>(max||9000))return;setTimeout(tick,150)};setTimeout(tick,650)}

/* ---------- V5 answer juice ---------- */
let px=innerWidth/2,py=innerHeight/2;
document.addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;lastIn=Date.now();const b=e.target.closest&&e.target.closest('button');if(b)lastBtn={b,t:Date.now()};
  const t=e.target.closest&&e.target.closest('button,.bnav a,.tk a,.hub,.startbtn,.clipcard,.nextcard,a.card,summary');if(t&&!isPlayBtn(t.tagName==='BUTTON'?t:null)&&!t.closest('.opts,[data-o],.mq'))sfx('tap')},true);
const OKW=['딩동댕!','정답!','짝짝짝!','좋아요!','완벽해요!'],NOW=['앗!','아깝다!'];
function juice(ok){if(!fxOn()||hash().startsWith('review'))return;
  const f=document.createElement('div');f.className='fxflash '+(ok?'ok':'no');document.body.appendChild(f);setTimeout(()=>f.remove(),650);
  const W=ok?OKW:NOW,w=W[Math.floor(Math.random()*W.length)];const b=document.createElement('div');b.className='fxbadge '+(ok?'ok':'no');
  b.innerHTML=`<span class="bdg"><svg viewBox="0 0 24 24"><path d="${ok?'M5 12 L10 17 L19 7':'M7 7 L17 17 M17 7 L7 17'}"/></svg></span><span class="bwd">${w}</span>`;document.body.appendChild(b);setTimeout(()=>b.remove(),900);
  if(ok&&!RM()){const r=b.querySelector('.bdg').getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;const C=['#00e1ff','#ffe14d'];for(let i=0;i<10;i++){const p=document.createElement('i');p.className='fxp';const a=Math.random()*6.28,rr=30+Math.random()*40;p.style.cssText=`left:${cx}px;top:${cy}px;background:${C[i%2]};--dx:${Math.cos(a)*rr}px;--dy:${Math.sin(a)*rr}px`;document.body.appendChild(p);setTimeout(()=>p.remove(),600)}}}
let missSince=false;function fxBeep(ok){const n=LS.get('topikFxN',{d:null,n:0});LS.set('topikFxN',{d:day(),n:(n.d===day()?n.n:0)+1});const F=LS.get('topikFirst',{d:null,n:0});if(ok&&!missSince)LS.set('topikFirst',{d:day(),n:(F.d===day()?F.n:0)+1});missSince=!ok;
  if(isPaper()||td())return;whenQuiet(()=>{sfx(ok?'ok':'no');juice(ok);setTimeout(tryBreak,1200)})}
function hookBeep(){const tk=T();if(!tk||tk._fx)return;tk.beep=fxBeep;tk.shake=()=>{};tk._fx=1;tk._wrapped=1}

/* ---------- minutes heard (A9: a line counts at most 3 plays per day; the playlist's own <audio> counts too) ---------- */
let playT=null,playOK=true;const dkey=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function heardAdd(ms){if(ms<300||ms>900000)return;const H=LS.get('topikHeardD',{}),k=day();H[k]=(H[k]||0)+ms/1000;const keep=Object.keys(H).sort((a,b)=>new Date(b)-new Date(a)).slice(0,14);const o={};keep.forEach(x=>o[x]=H[x]);LS.set('topikHeardD',o)}
function heardDays(n){const H=LS.get('topikHeardD',{});let s=0;for(let i=0;i<n;i++){const d=new Date();d.setDate(d.getDate()-i);s+=H[dkey(d)]||0}return s/60}
window.addEventListener('topik:play',e=>{const n=e.detail;if(!n)return;const C=LS.get('topikPlayCap',{d:null,n:{}});if(C.d!==day()){C.d=day();C.n={}}C.n[n]=(C.n[n]||0)+1;LS.set('topikPlayCap',C);playOK=C.n[n]<=3});
function hookAudio(){const tk=T();if(!tk||!tk.au||tk.au._fx)return;const au=tk.au;au._fx=1;
  au.addEventListener('play',()=>{playT=Date.now();eqStart()});
  const stop=()=>{if(playT){if(playOK)heardAdd(Date.now()-playT);playT=null}eqStop()};au.addEventListener('pause',stop);au.addEventListener('ended',stop)}
const extT=new WeakMap();
document.addEventListener('play',e=>{const a=e.target;const tk=T();if(a&&a.tagName==='AUDIO'&&(!tk||a!==tk.au))extT.set(a,Date.now())},true);
['pause','ended'].forEach(ev=>document.addEventListener(ev,e=>{const a=e.target;const t=extT.get(a);if(t){heardAdd(Date.now()-t);extT.delete(a)}},true));

/* ---------- V11 equalizer + line marker ---------- */
let lastBtn=null,eqBtn=null,eqTimer=null,whoEl=null,whoB=[];
const isPlayBtn=b=>!!b&&(b.matches('[data-a],[data-seq],.cplay,.cslow,[data-play],.lastl')||/[▶🔊🐢]/.test(b.textContent));
function eqStart(){clearTimeout(eqTimer);if(isPaper())return;if(lastBtn&&Date.now()-lastBtn.t<2500&&isPlayBtn(lastBtn.b)&&lastBtn.b.isConnected){if(eqBtn&&eqBtn!==lastBtn.b)eqBtn.classList.remove('eqon');eqBtn=lastBtn.b;eqBtn.classList.add('eqon')}}
function eqStop(){clearTimeout(eqTimer);eqTimer=setTimeout(()=>{const tk=T();if(tk&&tk.au&&!tk.au.paused)return;if(eqBtn)eqBtn.classList.remove('eqon');eqBtn=null;if(whoEl)whoEl.classList.remove('whoon','nowp');whoEl=null;whoB.forEach(b=>b.classList.remove('whoon'));whoB=[]},700)}
window.addEventListener('topik:play',e=>{if(whoEl)whoEl.classList.remove('whoon','nowp');whoEl=null;whoB.forEach(b=>b.classList.remove('whoon'));whoB=[];if(isPaper())return;const n=e.detail;if(!n)return;whoB=[...document.querySelectorAll('[data-seq]')].filter(b=>b.dataset.seq===n&&b.offsetParent);whoB.forEach(b=>b.classList.add('whoon'));
  const btn=[...document.querySelectorAll('[data-a]')].find(b=>b.dataset.a===n&&b.offsetParent);const row=btn&&btn.closest('p,li');if(row&&row.matches('.script .ln')){const d=row.closest('details');if(!d||d.open){row.classList.add('nowp');whoEl=row}}else{const who=row&&row.querySelector('.who');if(who){who.classList.add('whoon');whoEl=who}}});

/* ---------- V2 boot ---------- */
const STROKES=['M27 13 L37 15','M17 25 L47 25','M32 31 A9.5 9.5 0 1 0 32.01 31','M64 8 L64 58','M64 32 L77 32','M25 62 L25 86 L80 86'];
function boot(){if(td()||RM()||LS.get('topikBoot',null)===day()||isPaper())return;LS.set('topikBoot',day());
  const o=document.createElement('div');o.className='fxboot';o.setAttribute('aria-hidden','true');
  o.innerHTML=`<svg viewBox="0 0 100 100">${STROKES.map((d,i)=>`<path d="${d}" style="--l:${i===2?62:i===5?82:52};animation-delay:${i*.1}s"/>`).join('')}</svg><span class="bt">TOPIK · 4급</span>`;
  o.style.pointerEvents='none';document.body.appendChild(o);const done=()=>{if(o.isConnected)o.remove();document.removeEventListener('pointerdown',done,true)};document.addEventListener('pointerdown',done,true);setTimeout(done,1000);
  if(level()==='normal'&&!audioBusy())sfx('boot')}

/* ---------- V10 mascot (original folk-style 도깨비: one small horn, a 방망이 club, friendly face) ---------- */
function mascot(st){const eyes=st==='sleep'?'<path d="M20 28 q3 2 6 0 M34 28 q3 2 6 0" stroke="#12131f" stroke-width="2" fill="none" stroke-linecap="round"/>':st==='cheer'?'<path d="M20 29 q3 -4 6 0 M34 29 q3 -4 6 0" stroke="#12131f" stroke-width="2.4" fill="none" stroke-linecap="round"/>':'<circle class="eye" cx="23" cy="28" r="3.2" fill="#12131f"/><circle class="eye" cx="37" cy="28" r="3.2" fill="#12131f"/><circle cx="24" cy="27" r="1" fill="#fff"/><circle cx="38" cy="27" r="1" fill="#fff"/>';
  const club=st==='cheer'?'<g transform="rotate(-35 50 46)">':'<g transform="rotate(10 50 46)">';
  return `<svg viewBox="0 0 62 68" role="img" aria-label="도깨비"><path d="M27 10 L30 1 L33 10 Z" fill="#ffe14d" stroke="#12131f" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="30" cy="31" rx="21" ry="20" fill="#5ad6c8" stroke="#12131f" stroke-width="2.6"/>
  <path d="M14 18 q8 -8 16 -6 q8 -2 16 6" fill="none" stroke="#12131f" stroke-width="2.4" stroke-linecap="round"/>
  ${eyes}<circle cx="17" cy="35" r="3" fill="#ff8fb8" opacity=".7"/><circle cx="43" cy="35" r="3" fill="#ff8fb8" opacity=".7"/>
  <path d="M23 38 q7 ${st==='sleep'?3:6} 14 0" fill="none" stroke="#12131f" stroke-width="2.2" stroke-linecap="round"/><path d="M33 39.5 l1.4 3 l1.4 -3" fill="#fff" stroke="#12131f" stroke-width="1"/>
  <ellipse cx="22" cy="53" rx="5" ry="3" fill="#5ad6c8" stroke="#12131f" stroke-width="2"/><ellipse cx="38" cy="53" rx="5" ry="3" fill="#5ad6c8" stroke="#12131f" stroke-width="2"/>
  ${club}<rect x="47" y="30" width="5" height="20" rx="2.5" fill="#b86b2c" stroke="#12131f" stroke-width="1.8"/><ellipse cx="49.5" cy="29" rx="6" ry="8" fill="#d98a3d" stroke="#12131f" stroke-width="2"/><circle cx="47" cy="27" r="1.2" fill="#12131f"/><circle cx="52" cy="30" r="1.2" fill="#12131f"/><circle cx="49" cy="33" r="1.2" fill="#12131f"/></g>
  ${st==='sleep'?'<text x="46" y="12" font-size="10" font-family="system-ui,sans-serif" fill="#a9b0d4">z</text><text x="52" y="5" font-size="7" font-family="system-ui,sans-serif" fill="#a9b0d4">z</text>':''}</svg>`}

window.FXMASCOT=mascot;
/* ---------- Today additions: mascot, log off, test-day suggestion ---------- */
function paintHome(){const root=document.getElementById('home');if(!root||root.hidden)return;applyMode();const hero=root.querySelector('.hero');if(!hero)return;const M=window.TODAY&&window.TODAY();
  const nd=M?M.tasks.filter(t=>t.done).length:0,all=hero.classList.contains('alldone');
  let m=hero.querySelector('.fxmas');if(!td()){if(!m){m=document.createElement('div');hero.appendChild(m)}const st=all?'sleep':nd>0?'cheer':'ready';m.className='fxmas '+st;m.innerHTML=mascot(st)}else if(m)m.remove();
  if(all&&!hero.querySelector('.fxlogoff')){const b=document.createElement('button');b.type='button';b.className='startbtn fxlogoff';b.innerHTML='🌙 Log off<small>See what’s still open this week</small>';hero.appendChild(b);b.onclick=()=>logOff(M)}
  if(M&&M.wk>=12&&!td()&&!root.querySelector('.fxtd')){const g=document.getElementById('eng-goal');if(g)g.insertAdjacentHTML('beforebegin',`<div class="fxtd"><b>🧪 Week 12: test-day mode?</b><p class="mini">Turns off every effect, sound and the mascot, so practice looks like the real paper.</p><button type="button" class="fxtdon">Turn on test-day mode</button></div>`);const bt=root.querySelector('.fxtdon');if(bt)bt.onclick=()=>{LS.set('topikTestDay',1);applyMode();window.dispatchEvent(new HashChangeEvent('hashchange'))}}}
function openList(M){if(!M)return[];const o=M.allTasks.filter(t=>!t.done&&!t.hands&&!M.tasks.some(x=>x.id===t.id&&x.done)).map(t=>t.t);if(M.essayDue&&!o.some(x=>/Writing/.test(x)))o.push('this week’s essay (53/54)');return [...new Set(o)]}
function logOff(M){if(audioBusy()){window.ENGAGE&&window.ENGAGE.toast('🎒 Your playlist is playing. Log off when it’s done.');return}
  const open=openList(M);const o=document.createElement('div');o.className='fxcrt';o.innerHTML=`<div class="scr"></div><div class="msg"><div class="big">🌙</div><h2 class="ht" style="color:#fff">Logged off</h2>${open.length?`<p>Still open this week: <b>${open.map(esc).join(', ')}</b></p>`:'<p>Nothing left open this week. 🎉</p>'}<p class="mini">Sleep helps it stick. Tomorrow starts with 🔁 Review.</p><p class="mini">Tap anywhere to come back.</p></div>`;
  if(RM()||td())o.querySelector('.scr').remove();document.body.appendChild(o);sfx('off');o.onclick=()=>o.remove()}

/* ---------- G2 lights on in Seoul: one window per minute heard today (playlist included), cap 30 ---------- */
const ESW=(()=>{const W=[];const B=[[2,18],[16,26],[30,14],[44,30],[58,20],[72,24],[86,16]];B.forEach(([x,h],bi)=>{for(let r=0;r<3;r++)for(let c=0;c<2;c++){if(W.length>=36)return;const y=40-h+4+r*6;if(y>36)continue;W.push({x:x+2+c*5,y,k:(bi*7+r*3+c*5)%36})}});return {B,W:W.slice(0,30).sort((a,b)=>a.k-b.k)}})();
function endSky(heard){const n=Math.min(30,heard||0);return `<div class="endsky" aria-label="${heard} minutes heard today"><svg viewBox="0 0 100 40" preserveAspectRatio="xMidYMax meet">${ESW.B.map(([x,h])=>`<rect class="eb" x="${x}" y="${40-h}" width="12" height="${h}"/>`).join('')}${ESW.W.map((w,i)=>`<rect class="ew" data-i="${i}" x="${w.x}" y="${w.y}" width="3" height="3"/>`).join('')}</svg>${n?'':'<p class="mini">🎒 Your Replay playlist lights these windows too: 1 window per minute you hear.</p>'}</div>`}
function endLights(ov,heard){const n=Math.min(30,heard||0),ws=[...ov.querySelectorAll('.endsky .ew')],eng=ov.querySelector('.eng'),ko=ov.querySelector('.ttl2');const H0=document.documentElement;
  const full=!RM()&&!H0.classList.contains('moff')&&!H0.classList.contains('mlow')&&!H0.classList.contains('fxoff');const ts=[];
  const done=()=>{ts.forEach(clearTimeout);ws.slice(0,n).forEach(w=>w.classList.add('on'));ko&&ko.classList.add('kin')};
  if(!full){ko&&ko.classList.add('kin','kq');done();return done}
  ko&&ko.classList.add('kwait');eng&&eng.classList.add('tube');
  ws.slice(0,n).forEach((w,i)=>ts.push(setTimeout(()=>w.classList.add('on'),220+i*40)));ts.push(setTimeout(()=>ko&&ko.classList.add('kin'),Math.min(1400,320+n*40)));return done}

/* ---------- V3 end panel ---------- */
function countUp(el,to,suf){if(RM()){el.textContent=to+(suf||'');return}const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/700);el.textContent=Math.round(to*k)+(suf||'');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function endPanel(S0,st){if(td()||isPaper()||document.querySelector('#fxsheet.open'))return false;glx();
  const mins=S0&&S0.t0?Math.max(1,Math.round((Date.now()-S0.t0)/60000)):null;const n=LS.get('topikFxN',{d:null,n:0}),items=n.d===day()?n.n:0;
  const L=A()?A().lisGet():{},t0=new Date();t0.setHours(0,0,0,0);const tl=Object.values(L).filter(x=>x.t>=t0.getTime()&&x.r!=null);const pct=tl.length?Math.round(tl.filter(x=>x.r===2).length/tl.length*100):null;
  const heard=Math.round(heardDays(1));const pl=(n,a,b)=>n===1?a:b;
  const F=LS.get('topikFirst',{d:null,n:0}),first=F.d===day()?F.n:0;const stk=(()=>{const L=window.logAll?window.logAll():LS.get('topikLog',{}),d=new Date(),k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();return (L[k]||{}).g||0})();
  const stats=[[first,'','first-try right'],[stk,'',pl(stk,'new sticker','new stickers')],[mins,'',pl(mins,'minute','minutes')],[heard,'','min heard'],[st.n,'',pl(st.n,'day streak 🔥','day streak 🔥')]].filter(x=>x[0]!=null&&x[0]>0).slice(0,4);
  const ov=document.createElement('div');ov.className='sov fxend';
  ov.innerHTML=`<div class="scard pop"><div class="inkb"></div><div class="fxmas cheer">${mascot('cheer')}</div><p class="ttl2" title="Tap a word for its meaning"><span data-w="오늘" title="Tap for its meaning">오늘</span> <span data-w="학습" title="Tap for its meaning">학습</span> <span data-w="완료" title="Tap for its meaning">완료</span>!</p><p class="eng">SESSION CLEAR</p>${endSky(heard)}<p class="mini">Tap a word for its meaning.</p>
   <div class="stats">${stats.map((s,i)=>`<div><b data-to="${s[0]}" data-suf="${s[1]}">0${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>${(()=>{const st2=LS.get('topikStreak',{});return st2.last===day()?'':'<p class="mini stk"><a href="#gym">🔥 Your streak counts once Review + one Gym set are done today.</a></p>'})()}
   <p class="mini">One more, hands-free: 🎒 your Replay playlist (~15 min) on your next walk or commute. It doesn’t count toward your streak.</p>
   <button type="button" class="startbtn pl">🎒 Play my playlist</button><button type="button" class="mini-a ok">Back to Today</button></div>`;
  document.body.appendChild(ov);ov.querySelectorAll('[data-to]').forEach(b=>countUp(b,+b.dataset.to,b.dataset.suf));
  const G2=endLights(ov,heard);
  let skipped=false;ov.querySelector('.scard').addEventListener('pointerdown',()=>{if(skipped)return;skipped=true;ov.querySelectorAll('[data-to]').forEach(b=>b.textContent=b.dataset.to+b.dataset.suf);G2()},true);
  ov.querySelectorAll('[data-w]').forEach(s=>s.onclick=()=>{const w=s.dataset.w;window.ENGAGE&&window.ENGAGE.toast(`<b>${w}</b> = ${esc((window.GL||{})[w]||GLX[w])}`);sayW(w)});
  ov.querySelector('.ok').onclick=()=>{ov.remove();location.hash='#home';window.dispatchEvent(new HashChangeEvent('hashchange'))};ov.querySelector('.pl').onclick=()=>{ov.remove();location.hash='#gym-play'};
  whenQuiet(()=>sfx('clear'),3000);return true}

/* ---------- V6 HUD ---------- */
let hud=null,hudKey='';
function hudTick(){const S=LS.get('topikSession',null);const show=S&&S.steps&&S.steps.length&&S.date===day()&&!/^mock/.test(hash())&&document.body.classList.contains('onstep')&&!document.body.classList.contains('timing');
  if(!show){if(hud){hud.remove();hud=null;hudKey='';document.body.classList.remove('hudon')}return}
  if(!hud){hud=document.createElement('div');hud.className='fxhud';hud.setAttribute('role','progressbar');document.body.appendChild(hud);document.body.classList.add('hudon')}
  const M=window.TODAY&&window.TODAY();const nm=id=>{const t=M&&M.allTasks.find(x=>x.id===id);return t?t.ic+' '+t.t:''};const wr=isWriting();
  const key=S.i+'|'+S.steps.length+'|'+wr+'|'+(M&&M.allTasks.filter(t=>t.done).length);if(key!==hudKey){hudKey=key;hud.setAttribute('aria-label',`Step ${Math.min(S.i+1,S.steps.length)} of ${S.steps.length}`);
    const sp=id=>id==='write'?'✍️':/^cp/.test(id)?'📌':'';hud.innerHTML=`<div class="segs">${S.steps.map((id,k)=>`<span class="seg ${k<S.i?'done':k===S.i?'cur':''} ${sp(id)?'sp':''}" title="${esc(nm(id))}"><i></i>${sp(id)?`<b>${sp(id)}</b>`:''}</span>`).join('')}</div><button type="button" class="snm" title="Why this step?">${esc(nm(S.steps[S.i]))}</button>${wr?'':'<svg viewBox="0 0 30 30"><circle class="rg" cx="15" cy="15" r="12"/><circle class="rf" cx="15" cy="15" r="12" stroke-dasharray="75.4" stroke-dashoffset="75.4"/></svg><span class="tm"></span>'}<button type="button" class="hmore" aria-label="More: test words and settings">⋯</button>`;hud.querySelector('.snm').onclick=()=>window.PILLWHY&&window.PILLWHY();hud.querySelector('.hmore').onclick=()=>window.SHEET&&window.SHEET.open()}
  if(!wr&&S.t0){const m=(Date.now()-S.t0)/60000,goal=(M&&M.desk)||65;const rf=hud.querySelector('.rf'),tm=hud.querySelector('.tm');if(rf)rf.setAttribute('stroke-dashoffset',(75.4*(1-Math.min(1,m/goal))).toFixed(1));if(tm)tm.textContent=Math.floor(m)+'′'}}

/* ---------- V9 focus break ---------- */
let lastIn=Date.now();document.addEventListener('keydown',()=>lastIn=Date.now(),true);
const act=()=>{const a=LS.get('topikFxAct',{d:null,s:0,last:0});return a.d===day()?a:{d:day(),s:0,last:0}};
setInterval(()=>{if(document.hidden||Date.now()-lastIn>60000||isPaper())return;const a=act();a.s+=5;LS.set('topikFxAct',a)},5000);
function tryBreak(){const a=act();if(a.s-a.last<1500||isPaper()||audioBusy()||document.querySelector('.sov,.fxcrt'))return;a.last=a.s;LS.set('topikFxAct',a);showBreak()}
function showBreak(){const ov=document.createElement('div');ov.className='sov fxbrk';let left=120,iv=null;
  ov.innerHTML=`<div class="scard pop"><p class="hk">⏸ Focus break</p><h2 class="ht">25 minutes of focus. Nice!</h2><p>Stand up, stretch, and look at something far away to rest your eyes.</p><p class="big2">2:00</p><div class="btns" style="justify-content:center"><button type="button" class="pri back">I’m back →</button><button type="button" class="mini-a skip">Skip the break</button></div></div>`;
  document.body.appendChild(ov);const big=ov.querySelector('.big2');iv=setInterval(()=>{left--;big.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(left<=0){clearInterval(iv);word()}},1000);
  const close=()=>{clearInterval(iv);ov.remove()};ov.querySelector('.skip').onclick=close;ov.querySelector('.back').onclick=()=>{clearInterval(iv);word()};
  const word=()=>{const R=window.RARE||[];if(!R.length){close();return}const got=LS.get('topikRare',[]);const pool=R.filter(c=>got.includes(c.id));const c=(pool.length?pool:R)[Math.floor(Math.random()*(pool.length?pool:R).length)];
    ov.querySelector('.scard').innerHTML=`<p class="hk">🗣️ One to say out loud</p><div class="big">${c.ic}</div><h2 class="ht">${esc(c.ko)}</h2><p><b>${esc(c.en)}</b></p><p class="mini">Listen first, then copy the voice out loud.</p><div class="btns" style="justify-content:center"><button type="button" class="again">🔊 Hear it again</button><button type="button" class="pri dn">✓ Done</button></div>`;
    const hear=()=>A().need('aud_rare.js').then(()=>T().play('rare_'+c.id+'_k'));hear();ov.querySelector('.again').onclick=hear;ov.querySelector('.dn').onclick=close}}

/* ---------- fast start: ▶ Start → Go plays the first recording (2 taps to Korean audio) ---------- */
const SIL='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAACAAAAlgAY2NjY2NjY2NjY2Njenp6enp6enp6enp6kJCQkJCQkJCQkJCQkKampqampqampqampr29vb29vb29vb29vb3T09PT09PT09PT09Pp6enp6enp6enp6enp////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQC1AAAAAAAAAJYSfNfLwAAAAAAAAAAAAAAAAD/8yDEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV//MixCcAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVX/8yDETwAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MgxHYAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zIMSdAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8yLExAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zIMTYAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8yDE2AAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';let autoT=0;
document.addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('.sov .go')))return;autoT=Date.now();try{const au=T().au;if(au.paused){au.src=SIL;au.play().catch(()=>{})}}catch(x){}
  const t0=Date.now();const poll=()=>{if(Date.now()-t0>5000||!autoT||isPaper())return;const b=[...document.querySelectorAll('main button[data-seq]')].find(x=>x.offsetParent&&!x.disabled&&/Play/.test(x.textContent));if(b&&!audioBusy()){autoT=0;b.click()}else setTimeout(poll,250)};setTimeout(poll,500)},true);

/* ---------- V8 transitions ---------- */
let lastSec=hash().split('-')[0];
function wipe(){const sec=hash().split('-')[0];if(sec===lastSec)return;lastSec=sec;if(!fxOn()||RM()||audioBusy())return;const w=document.createElement('div');w.className='fxwipe';document.body.appendChild(w);setTimeout(()=>w.remove(),200);setTimeout(stagger,30)}
function stagger(){const sec=document.querySelector('body>div:not([hidden]) main, body>div:not([hidden])>.wrap');if(!sec)return;[...sec.children].slice(0,8).forEach((c,i)=>{c.style.setProperty('--fi',i);c.classList.remove('fxin');void c.offsetWidth;c.classList.add('fxin');setTimeout(()=>c.classList.remove('fxin'),400+i*40)})}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.bnav a');if(a&&!RM()&&fxOn()){a.classList.remove('bounce');void a.offsetWidth;a.classList.add('bounce');setTimeout(()=>a.classList.remove('bounce'),400)}});

/* ---------- settings (inside 📲 App & habits) ---------- */
function paint(af){const host=af&&af.querySelector('#fx-set');if(!host)return;const lv=LS.get('topikVol',null)||level();
  host.innerHTML=`<div class="fxset"><p><b>🎨 Look</b> <span class="btns" style="display:inline-flex"><button type="button" data-th="neon" aria-pressed="${theme()==='neon'}">🌃 Neon</button><button type="button" data-th="classic" aria-pressed="${theme()==='classic'}">📖 Classic</button></span></p>
   <p><b>🔊 Sounds</b> <select class="fxvol"><option value="off">Off</option><option value="soft">Soft</option><option value="normal">Normal</option></select><br><span class="mini">Never plays over Korean audio or during mocks. Vibration follows this too.</span></p>
   <p><b>📤 Export met words</b> <button type="button" class="fxexp">Download CSV for Anki</button><br><span class="mini">Words taught in “Words first” since your last export: Korean, dictionary form, meaning, sentence, English, date.</span></p>
   <p><b>🧪 Test-day mode</b> <button type="button" class="fxtdt">${td()?'On: tap to turn off':'Off: tap to turn on'}</button><br><span class="mini">Turns off every effect, sound and the mascot: everything looks like the real paper. Made for week 12.</span></p></div>`;
  host.querySelector('.fxvol').value=td()?'off':lv;host.querySelector('.fxvol').onchange=e=>{LS.set('topikVol',e.target.value);sfx('ok')};
  host.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{LS.set('topikTheme',b.dataset.th);applyMode();host.querySelectorAll('[data-th]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  {const xb=host.querySelector('.fxexp');if(xb)xb.onclick=()=>{const n=window.RAMP?window.RAMP.exportCSV():0;window.ENGAGE&&window.ENGAGE.toast(n?`📤 ${n} word${n>1?'s':''} exported.`:'Nothing new since your last export.')}}
  host.querySelector('.fxtdt').onclick=e=>{LS.set('topikTestDay',td()?0:1);applyMode();e.currentTarget.textContent=td()?'On: tap to turn off':'Off: tap to turn on';paintHome()}}

/* ---------- wiring ---------- */
function reveal(a,b){if(!a)return;const bar=document.querySelector('.spill:not([hidden])'),nav=document.querySelector('.bnav');let limit=innerHeight;if(bar)limit=Math.min(limit,bar.getBoundingClientRect().top);else if(nav&&getComputedStyle(nav).display!=='none')limit=Math.min(limit,nav.getBoundingClientRect().top);
  const r1=a.getBoundingClientRect(),r2=(b&&!b.hidden?b:a).getBoundingClientRect(),bottom=Math.max(r1.bottom,r2.bottom)+16,topMin=60;if(bottom<=limit)return;const dy=Math.min(bottom-limit,r1.top-topMin);if(dy>0)scrollBy({top:dy,behavior:RM()?'auto':'smooth'})}
window.FX={level,sfx,endPanel,paint,applyMode,juice,tryBreak,reveal,heardWeek:()=>heardDays(7),heardToday:()=>heardDays(1)};
const init=()=>{glx();hookBeep();hookAudio();applyMode();paintHome();hudTick()};
window.addEventListener('hashchange',()=>{applyMode();wipe();setTimeout(()=>{init();tryBreak()},140)});
setInterval(hudTick,1000);
const wrapE=()=>{const E=window.ENGAGE;if(E&&!E._fx){const b=E.buzz;E.buzz=()=>{if(level()!=='off')b();sfx('step')};E._fx=1}};
setTimeout(()=>{wrapE();init()},260);
boot();applyMode();
})();
