/* ===== App shell: bottom nav, Learn/Tests hubs, guided session, onboarding, motion ===== */
(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const day=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- section → tab ---------- */
const TABS=[['home','🏠','Today'],['review','🔁','Review'],['gym','🎧','Gym'],['learn','📚','Learn'],['tests','📝','Tests']];
const tabOf=sec=>sec==='home'?'home':sec==='review'?'review':sec==='gym'?'gym':/^(mock|tests)/.test(sec)?'tests':'learn';
const TITLE={home:'Today',review:'Review',gym:'Listening gym',learn:'Learn',tests:'Tests',clips:'Clips',words:'Words first',l3:'3급 units',l4:'4급 units',l5:'5급 units',l6:'6급 units',b1:'Grammar 1–25',b2:'Grammar 26–50',vocab:'Ad words',mock3:'3급 mock',mock4:'4급 mock',mock5:'5급 mock',mock6:'6급 mock',mockF:'Full paper'};
const secOf=h=>{h=h||'home';const all=['home','review','gym','learn','tests','clips','words','mockF','l3','l4','l5','l6','mock3','mock4','mock5','mock6','b1','b2','vocab'];return all.find(s=>h===s||h.startsWith(s+'-'))||'home'};

/* ---------- build chrome ---------- */
const nav=document.createElement('nav');nav.className='bnav';nav.setAttribute('aria-label','Main');
nav.innerHTML=TABS.map(([s,i,l])=>`<a href="#${s}" data-tab="${s}"><span class="bi">${i}</span><span class="bl">${l}</span>${s==='review'?'<span class="badge" hidden></span>':''}</a>`).join('');
document.body.appendChild(nav);
const tb=document.querySelector('.topbar .in');
if(tb){const t=document.createElement('div');t.className='ttl';t.innerHTML=`<button type="button" class="back" aria-label="Back" hidden>‹</button><b class="ttx">Today</b>`;tb.prepend(t);
  const gear=document.createElement('button');gear.type='button';gear.className='gear';gear.setAttribute('aria-label','Settings');gear.textContent='⚙️';tb.querySelector('.tools').appendChild(gear);
  gear.onclick=()=>document.body.classList.toggle('toolsopen');
  t.querySelector('.back').onclick=()=>{if(history.length>1)history.back();else location.hash='#home'}}
const pill=document.createElement('div');pill.className='spill';pill.hidden=true;document.body.appendChild(pill);

/* ---------- Learn & Tests hubs ---------- */
const cnt=k=>{const v=LS.get(k,[]);return Array.isArray(v)?v.length:0};
const unitDone=lv=>{const U=window['L'+lv+'U']||[],d=new Set(LS.get('topikL3',[]));return [U.filter(u=>d.has(u.id)).length,U.length]};
const bar=(a,b)=>`<span class="prow"><span class="pbar"><i style="--w:${b?Math.round(a/b*100):0}%"></i></span><span class="pn">${a}/${b}</span></span>`;
const hubCard=(href,ic,t,sub,prog,tag)=>`<a class="hub" href="${href}"><span class="hi">${ic}</span><span class="hb"><b>${t}</b><span>${sub}</span>${prog||''}</span>${tag?`<span class="htag ${tag==='now'?'now':''}">${tag}</span>`:''}<span class="tkc">›</span></a>`;
function learn(root){const wk=(window.TODAY?window.TODAY().wk:1);
  const [a3,b3]=unitDone(3),[a4,b4]=unitDone(4),[a5,b5]=unitDone(5),[a6,b6]=unitDone(6);
  root.innerHTML=`<main class="wrap hubw"><h1 class="pt">📚 Learn</h1><p class="sub">Everything in the app, in the order you’ll need it. Your daily session picks the next thing for you, so come here only to explore or redo.</p>
  <h3 class="tlh">Grammar stories</h3>
  ${hubCard('#b1','🧩','Grammar 1–25','Linking endings: -다가, -는데, -아서…',bar(cnt('topikG125'),25),wk<=6?'now':'')}
  ${hubCard('#b2','🧩','Grammar 26–50','More endings: -(으)ㄴ 덕분에, -(으)ㄹ 뻔했다, -(으)ㄹ 리가 없다…',bar(cnt('topikG2650'),25))}
  <h3 class="tlh">Question types, level by level</h3>
  ${hubCard('#l3','📗','3급 units','Step 1 · questions 1–20 + writing 51–53',bar(a3,b3),wk<=6?'now':'')}
  ${hubCard('#l4','📘','4급 units','Step 2 · questions 21–31',bar(a4,b4),wk>=7&&wk<=10?'now':'week 7+')}
  ${hubCard('#l5','📕','5급 units','Bonus · questions 31–41',bar(a5,b5),'bonus')}
  ${hubCard('#l6','📓','6급 units','Bonus · 41–50 + essay 54',bar(a6,b6),'bonus')}
  <h3 class="tlh">Words &amp; listening extras</h3>
  ${hubCard('#words-mine','📋','My words','Everything you’ve met, with English and 🔊. Look things up anytime.','')}
  ${hubCard('#vocab','🛍️','Ad words','The 광고 rooms behind 읽기 5–8 (what is this ad for?)','')}
  ${hubCard('#gym-spoken','🗣️','Spoken endings','-잖아요, -거든요, -더라고요…','')}
  ${hubCard('#gym-topics','🎯','Topic packs','5 recordings on one topic','')}
  <h3 class="tlh">Collections</h3>
  <a class="hub" href="#learn" data-cards><span class="hi">📒</span><span class="hb"><b>My cards</b><span>Rare cards you’ve collected: idioms, sayings, headline words, culture</span></span><span class="tkc">›</span></a>
  </main>`;anim(root);const mc=root.querySelector('[data-cards]');if(mc)mc.onclick=e=>{e.preventDefault();window.CARDS&&window.CARDS()}}
function tests(root){const wk=(window.TODAY?window.TODAY().wk:1),tk=LS.get('topikMocksTaken',[]).map(String);
  const m=(k,ic,t,sub,when)=>hubCard('#mock'+k,ic,t,sub,'',tk.includes(String(k))?'✓ taken':when);
  root.innerHTML=`<main class="wrap hubw"><h1 class="pt">📝 Tests</h1><p class="sub">Timed, real-test style. 🎙️ Real-test mode plays the audio by itself, like on test day. Take each one when your plan says: a mock you’ve seen before gives a score that’s too high.</p>
  ${m(3,'🟢','3급 mock','듣기 1–20 · 쓰기 51–53 · 읽기 1–20','week 5')}
  ${m(4,'🔵','4급 mock','듣기 21–30 · 읽기 21–31','week 9')}
  ${m(5,'🟣','5급 mock','Bonus','bonus')}
  ${m(6,'⚫','6급 mock','Bonus · with essay 54','bonus')}
  ${m('F','🏁','Full paper','All of TOPIK II: 듣기 50 · 쓰기 4 · 읽기 50','week 12')}
  <p class="mini">Official past papers (real voices) are on your Today list as 📌 checkpoints.</p></main>`;anim(root)}
window.EXTRA=window.EXTRA||{};window.EXTRA.learn={build:learn,rebuild:true};window.EXTRA.tests={build:tests,rebuild:true};

/* ---------- motion ---------- */
function anim(root){if(RM||!root)return;root.classList.remove('pgin');void root.offsetWidth;root.classList.add('pgin');
  root.querySelectorAll('.tk,.hub,.ucard,.card').forEach((el,k)=>{if(k<14){el.style.setProperty('--d',(k*35)+'ms');el.classList.add('rise')}})}
const confetti=()=>{if(RM)return;const c=document.createElement('div');c.className='confetti';const em=['🎉','✨','⭐','🟡','🔵','🟢','💫'];
  c.innerHTML=Array.from({length:28},(_,i)=>`<i style="left:${Math.random()*100}%;--x:${(Math.random()*2-1)*80}px;--r:${Math.random()*720-360}deg;--t:${900+Math.random()*900}ms;--dl:${Math.random()*250}ms">${em[i%em.length]}</i>`).join('');
  document.body.appendChild(c);setTimeout(()=>c.remove(),2400)};
window.CONFETTI=confetti;

/* ---------- guided session ---------- */
const SK='topikSession';
const getS=()=>{const s=LS.get(SK,null);return s&&s.date===day()?s:null};
const task=id=>{const M=window.TODAY&&window.TODAY();return M&&M.tasks.find(t=>t.id===id)};
function startSession(){const M=window.TODAY();let S=getS();
  if(!S){const steps=M.tasks.filter(t=>!t.done&&!t.hands&&(!t.cp||M.cpToday)).map(t=>t.id);
    S={date:day(),steps,i:0,t0:Date.now(),cpNote:!M.cpToday&&M.cpOpen.length>0};
    if(!S.steps.length){finish();return}LS.set(SK,S);intro(S,M)}else goStep(S)}
function intro(S,M){const ov=document.createElement('div');ov.className='sov';
  ov.innerHTML=`<div class="scard pop"><p class="hk">Today’s session</p><h2 class="ht">${S.steps.length} steps · about ${S.steps.reduce((a,id)=>a+((task(id)||{}).min||0),0)} min</h2>
  <ol class="sl">${S.steps.map(id=>{const t=task(id)||{};return `<li><span>${t.ic||'•'}</span> ${esc(t.t||id)} <small>~${t.min||0}′</small></li>`}).join('')}</ol>
  ${S.cpNote?'<p class="mini">📌 This week’s checkpoint isn’t in today’s session. To do it today instead of the Gym + New unit, tap “📌 Do it today” on its card on Today first.</p>':''}<p class="mini">I’ll take you to each step. When it’s done, the bar at the bottom turns green: tap <b>Next</b>. You can pause any time and come back.</p>
  <button type="button" class="startbtn go">▶ Go to step 1</button><button type="button" class="mini-a cancel">Not now</button></div>`;
  document.body.appendChild(ov);ov.querySelector('.go').onclick=()=>{ov.remove();goStep(S)};ov.querySelector('.cancel').onclick=()=>{ov.remove();LS.set(SK,null);window.dispatchEvent(new HashChangeEvent('hashchange'))}}
function goStep(S){const id=S.steps[S.i];if(id==null){finish();return}const t=task(id);if(!t){S.i++;LS.set(SK,S);goStep(S);return}
  const h=t.href==='#home'?'#home':t.href;if(location.hash!==h)location.hash=h;else window.dispatchEvent(new HashChangeEvent('hashchange'));setTimeout(paintPill,60)}
function next(){const S=getS();if(!S)return;if(window.ENGAGE)window.ENGAGE.buzz();showWhy=false;lastKey='';S.i++;LS.set(SK,S);if(S.i>=S.steps.length)finish();else goStep(S)}
function finish(){const S0=getS();LS.set(SK,null);if(window.ENGAGE){window.ENGAGE.credit();window.ENGAGE.buzz()}const st=LS.get('topikStreak',{n:0,last:null});
  pill.hidden=true;if(window.FX&&window.FX.endPanel&&window.FX.endPanel(S0,st))return;confetti();const ov=document.createElement('div');ov.className='sov';
  ov.innerHTML=`<div class="scard pop"><div class="big">🎉</div><h2 class="ht">Session done!</h2><p>${st.n>1?`🔥 <b>${st.n}-day streak.</b> `:''}Sleeping on it is part of learning.</p><p>One more, hands-free: 🎒 your Replay playlist (~15 min) on your next walk or commute. It doesn’t count toward your streak, so a missed walk never breaks it.</p><button type="button" class="startbtn pl">🎒 Play my playlist</button><button type="button" class="mini-a ok">Back to Today</button></div>`;
  document.body.appendChild(ov);ov.querySelector('.ok').onclick=()=>{ov.remove();location.hash='#home';window.dispatchEvent(new HashChangeEvent('hashchange'))};ov.querySelector('.pl').onclick=()=>{ov.remove();location.hash='#gym-play'}}
window.SESSION={start:startSession,next,finish};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#home [data-start-session]');if(b)startSession()});
let lastDone=null,lastKey='',showWhy=false;
function paintPill(){const S=getS();if(!S){pill.hidden=true;document.body.classList.remove('insession','onstep','hasresume');lastKey='';return}
  const id=S.steps[S.i];const t=task(id);if(!t){pill.hidden=true;return}
  const dn=!!t.done,away=location.hash!==t.href&&t.href!=='#home'&&!(t.id==='gym'&&location.hash.startsWith('#gym')),key=[S.i,dn,away,showWhy,t.sub,location.hash].join('|');
  document.body.classList.add('insession');document.body.classList.toggle('onstep',!away);document.body.classList.toggle('hasresume',away);pill.hidden=false;if(key===lastKey)return;lastKey=key;
  if(dn&&lastDone===false&&!RM){pill.classList.remove('bump');void pill.offsetWidth;pill.classList.add('bump');if(navigator.vibrate&&(!window.FX||window.FX.level()!=='off'))try{navigator.vibrate(30)}catch(e){}}
  lastDone=dn;pill.classList.toggle('ok',dn);pill.classList.toggle('away',away);pill.classList.toggle('two',!away&&showWhy&&!dn);
  const nt=task(S.steps[S.i+1]);const ko=x=>{const m=x&&x.sub&&x.sub.match(/[-(가-힣][^·,|]*[가-힣][^·,|]*/);return m?' · '+esc(m[0].trim().slice(0,16)):''};
  if(away){pill.innerHTML=`<a class="resume" href="${t.href}" aria-label="Resume the session: ${esc(t.t)}">↩ Resume</a>`;return}
  const manual=/^cp/.test(id)||id==='write';pill.classList.toggle('early',!dn&&!manual);
  pill.innerHTML=`<div class="sp1">${dn?'':'<button type="button" class="mini-a skip">Skip</button>'}${!dn&&!manual?'<span class="spsp"></span>':''}<button type="button" class="nx${!dn&&!manual?' fe':''}">${dn?(nt?`Next: ${nt.ic} ${esc(nt.t)}${ko(nt)} ›`:'Finish 🎉'):manual?'I’m done ›':'Finish early'}</button></div>
  ${showWhy&&!dn?`<div class="sp2"><span class="sph">${esc(t.why||'')}</span></div>`:''}`;
  pill.querySelector('.nx').onclick=next;const sk=pill.querySelector('.skip');if(sk)sk.onclick=next}
window.PILLWHY=()=>{showWhy=!showWhy;lastKey='';paintPill()};
setInterval(()=>{if(getS())paintPill()},1500);

/* ---------- onboarding ---------- */
function onboard(force){if(!force&&LS.get('topikOnboard',0))return;const sl=[
  ['👋','Hi! This is your TOPIK coach.','12 weeks. <b>Step 1: 3급</b> (weeks 1–6), then <b>Step 2: 4급</b>. Everything is explained like you’re 5, with pictures, sound and English.'],
  ['▶','Every day: one button.','Open the app and tap <b>▶ Start today’s session</b>. I take you to each step in order: Review → Listening gym → New grammar → New unit → Writing. About an hour. Then 🎒 the hands-free playlist on your walk.'],
  ['👆','Stuck on a word? Tap it.','Tap <b>any Korean word</b> to see what it means. Blurred 🇬🇧 lines are English: tap to peek. 📘 at the top explains test words like 급 and 기출.'],
  ['🔥','Small every day beats big once a week.','Missed questions come back right before you forget them. Keep your streak going: even a short day (Review + Gym) counts.']];
  let k=0;const ov=document.createElement('div');ov.className='sov ob';document.body.appendChild(ov);
  const draw=()=>{const [ic,t,b]=sl[k];ov.innerHTML=`<div class="scard pop" role="dialog" aria-label="Welcome"><div class="big">${ic}</div><h2 class="ht">${t}</h2><p>${b}</p><div class="dots">${sl.map((_,j)=>`<i class="${j===k?'on':''}"></i>`).join('')}</div><button type="button" class="startbtn nx">${k<sl.length-1?'Next ›':'Let’s go!'}</button>${k<sl.length-1?'<button type="button" class="mini-a sk">Skip</button>':''}</div>`;
    ov.querySelector('.nx').onclick=()=>{if(k<sl.length-1){k++;draw()}else{ov.remove();LS.set('topikOnboard',1)}};const s=ov.querySelector('.sk');if(s)s.onclick=()=>{ov.remove();LS.set('topikOnboard',1)}};draw()}
window.ONBOARD=onboard;

/* ---------- route hook ---------- */
function onRoute(){const h=decodeURIComponent(location.hash.slice(1)),sec=secOf(h),tab=tabOf(sec);
  nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.tab===tab));
  const tt=document.querySelector('.ttx');if(tt)tt.textContent=TITLE[sec]||'';const bk=document.querySelector('.topbar .back');if(bk)bk.hidden=['home','review','gym','learn','tests'].includes(sec);
  document.body.classList.remove('toolsopen');
  setTimeout(()=>{const root=$(sec);anim(root);
    const gm=h.match(/^gym-set-(\w+)/);if(gm){const a=root.querySelector('[data-set="'+gm[1]+'"]');if(a)a.click()}
    if(h==='gym-play'){const b=root.querySelector('.plmk');if(b&&!root.querySelector('.plout audio'))b.click()}
    if(h==='gym-play'||h==='gym-spoken'||h==='gym-topics'){const el=h==='gym-play'?$('gym-play'):root.querySelector(h==='gym-spoken'?'[data-sp]':'[data-tp]');if(el)el.closest('section').scrollIntoView({block:'start'})}
    paintPill();badge()},40)}
function badge(){try{const M=window.TODAY();const n=M.rv+M.gs;const b=nav.querySelector('.badge');b.hidden=!n;b.textContent=n>15?'15+':n}catch(e){}}
window.addEventListener('hashchange',onRoute);
document.addEventListener('DOMContentLoaded',()=>{});
setTimeout(()=>{onRoute();onboard()},80);
})();
