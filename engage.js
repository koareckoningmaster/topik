/* ===== Engagement layer (critic-approved C1–C7, C9) ===== */
(()=>{
const $=id=>document.getElementById(id);
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const A=()=>window.L3API,T=()=>window.TK;
const dstr=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const today=()=>dstr(new Date()),yday=n=>{const d=new Date();d.setDate(d.getDate()-n);return dstr(d)};
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const audioBusy=()=>{const tk=T();if(tk&&tk.au&&!tk.au.paused)return true;return [...document.querySelectorAll('audio')].some(a=>!a.paused)};
const mockRunning=()=>[...document.querySelectorAll('.mbar')].some(m=>!m.closest('[hidden]'));

/* ---------- C3 sound & haptics ---------- */
const soundOn=()=>window.FX?window.FX.level()!=='off':LS.get('topikSound',1)!==0;
const wrapBeep=()=>{const tk=T();if(!tk||tk._wrapped)return;const orig=tk.beep;tk.beep=ok=>{if(!soundOn()||audioBusy()||mockRunning())return;orig(ok)};tk._wrapped=1};
const buzz=()=>{if(navigator.vibrate&&soundOn())try{navigator.vibrate(30)}catch(e){}};

/* ---------- C6 streak + freezes ---------- */
function streakFix(){const st=LS.get('topikStreak',{n:0,last:null,fz:0});st.fz=st.fz||0;
  if(window.CLOUD&&window.CLOUD.hold&&window.CLOUD.hold())return st;/* wait for the first cloud pull before any gap reset / freeze use */
  if(st.last&&st.last!==today()&&st.last!==yday(1)){const cp=LS.get('topikCPday',null);
    if(st.last===yday(2)&&st.fz>0&&cp!==yday(1)){st.fz--;st.last=yday(1);st.usedFz=yday(1)}else{st.n=0}}
  LS.set('topikStreak',st);return st}
function credit(){const M=window.TODAY&&window.TODAY();if(!M||!M.streakCredit)return;const st=streakFix();
  if(st.last!==today()){st.n=st.last===yday(1)?st.n+1:1;st.last=today();if(st.n%7===0&&st.fz<2){st.fz++;st.newFz=1}LS.set('topikStreak',st);
    if(st.newFz){delete st.newFz;LS.set('topikStreak',st);toast(`🧊 You earned a streak freeze! (${st.fz}/2). It covers one missed day.`)}}}

/* ---------- toast ---------- */
function toast(html,ms){const d=document.createElement('div');d.className='etoast';d.innerHTML=html;document.body.appendChild(d);setTimeout(()=>d.classList.add('out'),ms||3800);setTimeout(()=>d.remove(),(ms||3800)+400)}

/* ---------- C2 rare cards ---------- */
const rareGot=()=>LS.get('topikRare',[]);
function rareShow(c,isNew){const ov=document.createElement('div');ov.className='sov';
  ov.innerHTML=`<div class="scard pop rarec"><p class="hk">${isNew?'✨ Rare card!':'📒 My card'}</p><div class="big">${c.ic}</div><h2 class="ht">${esc(c.ko)}</h2><p><b>${esc(c.en)}</b>${c.lit?`<br><span class="mini">literally ${esc(c.lit)}</span>`:''}</p>
  <div class="rex"><p class="ko">${esc(c.ex)}</p><p class="mini">${esc(c.exen)}</p></div>
  <div class="btns" style="justify-content:center"><button type="button" class="mini-a rpl">🔊 Hear it</button></div>
  <button type="button" class="startbtn ok">${isNew?'Keep it 📒':'Close'}</button><p class="mini">It’ll come back in your 📱 Clips so you remember it.</p></div>`;
  document.body.appendChild(ov);ov.querySelector('.ok').onclick=()=>ov.remove();ov.onclick=e=>{if(e.target===ov)ov.remove()};if(isNew&&window.FX)window.FX.sfx('spark');
  ov.querySelector('.rpl').onclick=()=>{A().need('aud_rare.js').then(()=>T().playWait('rare_'+c.id+'_k',false,true).then(()=>T().play('rare_'+c.id+'_x')))}}
window.addEventListener('topik:listened',e=>{if(!window.RARE||mockRunning()||(e.detail&&e.detail.clips))return;if(Math.random()>1/12)return;
  const got=rareGot(),left=window.RARE.filter(c=>!got.includes(c.id));if(!left.length)return;const c=left[Math.floor(Math.random()*left.length)];
  got.push(c.id);LS.set('topikRare',got);setTimeout(()=>{if(!audioBusy())rareShow(c,true);else{const iv=setInterval(()=>{if(!audioBusy()){clearInterval(iv);rareShow(c,true)}},800)}},900)});
function cardsList(){const got=rareGot(),cs=(window.RARE||[]).filter(c=>got.includes(c.id));const ov=document.createElement('div');ov.className='sov';
  ov.innerHTML=`<div class="scard pop" style="text-align:start"><h2 class="ht">📒 My cards</h2><p class="mini">Rare cards drop now and then after listening questions. Tap one to see it again.</p>${cs.length?`<div class="rgridc">${cs.map(c=>`<button type="button" class="rcc" data-id="${c.id}"><span>${c.ic}</span><b>${esc(c.ko)}</b></button>`).join('')}</div>`:'<p>No cards yet. Keep doing listening questions: a surprise card can drop any time.</p>'}<button type="button" class="startbtn ok">Close</button></div>`;
  document.body.appendChild(ov);ov.querySelector('.ok').onclick=()=>ov.remove();ov.querySelectorAll('.rcc').forEach(b=>b.onclick=()=>{ov.remove();rareShow(window.RARE.find(c=>c.id===b.dataset.id),false)})}
window.CARDS=cardsList;

/* ---------- C1 Clips ---------- */
const CLIPCAP=30;
const clipsUsed=()=>{const c=LS.get('topikClips',{d:null,n:0});return c.d===today()?c.n:0};
const clipsAdd=()=>{const n=clipsUsed()+1;LS.set('topikClips',{d:today(),n});return n};
function clipsUnlocked(M){return M.rvDone&&A().logToday('gym')>0&&A().logToday('deep')>0}
function buildDeck(){const api=A(),R=api.reg(),deck=[];
  api.rvDue().slice(0,8).forEach(id=>{if(R[id])deck.push({k:'rev',it:R[id]})});
  api.gsDue().slice(0,5).forEach(k=>deck.push({k:'gs',key:k}));
  const L=api.lisGet(),seen=Object.keys(L).filter(k=>(L[k].r>=1||L[k].pl)&&R[k]&&R[k].lines&&R[k].lines.length>=2&&R[k].lines.length<=4).sort((a,b)=>L[b].t-L[a].t);
  const lis=seen.slice(0,14).map(k=>({k:'lis',it:R[k]}));
  const words=[];seen.slice(0,10).forEach(k=>{const it=R[k],ln=it.lines[Math.floor(Math.random()*it.lines.length)],j=it.lines.indexOf(ln);const ws=(ln[1].match(/[가-힣]{2,}/g)||[]).filter(w=>window.GL&&window.GL[w]);if(ws.length){const w=ws[Math.floor(Math.random()*ws.length)];words.push({k:'word',w,ln:ln[1],en:(window.EN||{})[api.lineName(it.id,j)]||''})}});
  const rare=(window.RARE||[]).filter(c=>rareGot().includes(c.id)).sort(()=>Math.random()-.5).slice(0,4).map(c=>({k:'rare',c}));
  const tk=LS.get('topikMocksTaken',[]).map(String);let plus=[];
  if(tk.includes('3')){const d=api.done(),U=api.U(),nx=U.find(u=>!d.has(u.id)&&window.LADDERS&&window.LADDERS[u.id]);if(nx){const rs=window.LADDERS[nx.id].rungs;rs.forEach((r,i)=>{if(r.lines&&r.lines.length>=2&&r.lines.length<=4&&plus.length<3)plus.push({k:'plus',u:nx,i,r})})}}
  const mix=[];const pools=[lis,words,rare,plus];let g=0;while(pools.some(p=>p.length)&&mix.length<40){const p=pools[g%pools.length];if(p.length)mix.push(p.shift());g++}
  return [...deck,...mix].slice(0,CLIPCAP-clipsUsed())}
function clips(root){const M=window.TODAY();const api=A();
  if(!clipsUnlocked(M)){root.innerHTML=`<main class="wrap"><div class="card"><h2 class="sec">📱 Clips</h2><p>Clips unlock after today’s 🔁 Review and 🎧 Gym (with its 🔍 Deep item). Clips are extra: they never replace those.</p><a class="nextcard" href="#home">← Back to Today</a></div></main>`;return}
  const deck=buildDeck();
  if(!deck.length){root.innerHTML=`<main class="wrap"><div class="card"><h2 class="sec">📱 Clips</h2><p>${clipsUsed()>=CLIPCAP?'✓ Done for today: 30 cards. Back tomorrow!':'Nothing to show yet. Clips use recordings you’ve already understood, so do a few more listening questions first.'}</p><a class="nextcard" href="#home">← Back to Today</a></div></main>`;return}
  root.innerHTML=`<div class="clipsw"><div class="cliphd"><a href="#home" class="mini-a">✕</a><b>📱 Clips</b><span class="ccount">${clipsUsed()}/${CLIPCAP}</span></div><div class="cfeed">${deck.map((c,i)=>`<section class="clip" data-i="${i}"><div class="cin"></div></section>`).join('')}<section class="clip end"><div class="cin"><div class="big">✓</div><h2 class="ht">Done for now!</h2><p>Swipe back up to review, or go back to Today.</p><a class="startbtn" href="#home" style="text-decoration:none">Back to Today</a></div></section></div><p class="swipehint">Swipe up ↑</p></div>`;
  const feed=root.querySelector('.cfeed');const drawn=new Set();
  const draw=i=>{if(drawn.has(i)||!deck[i])return;drawn.add(i);const host=feed.querySelector(`.clip[data-i="${i}"] .cin`);renderClip(host,deck[i],()=>{const n=clipsAdd();root.querySelector('.ccount').textContent=`${n}/${CLIPCAP}`})};
  draw(0);draw(1);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=+e.target.dataset.i;draw(i);draw(i+1);const tk=T();if(tk&&tk.au)tk.au.pause()}}),{root:feed,threshold:.6});
  feed.querySelectorAll('.clip[data-i]').forEach(s=>io.observe(s));
  feed.addEventListener('scroll',()=>{const h=root.querySelector('.swipehint');if(h)h.remove()},{once:true})}
function renderClip(host,c,counted){const api=A();let counted1=false;const cnt=()=>{if(!counted1){counted1=true;counted()}};
  if(c.k==='rev'){host.innerHTML=`<p class="ctag">🔁 Review</p><div class="cbox"></div>`;api.needIt(c.it);api.itemSet(host.querySelector('.cbox'),[c.it],'rev',0,null,()=>cnt());return}
  if(c.k==='gs'){host.innerHTML=`<p class="ctag">🧠 Grammar check-in</p><div class="cbox"></div>`;api.gsCard(host.querySelector('.cbox'),c.key,()=>{cnt();host.querySelector('.cbox').innerHTML='<p class="mini">✓ Swipe up for the next one ↑</p>'});return}
  if(c.k==='word'){host.innerHTML=`<p class="ctag">📖 Word</p><p class="cq">What does <b>${esc(c.w)}</b> mean here?</p><p class="ko cline">${esc(c.ln).replace(esc(c.w),`<mark>${esc(c.w)}</mark>`)}</p><p class="mini">Think of the meaning first, then tap.</p><button type="button" class="pri cr">👀 Show me</button><div class="cans" hidden><p><b>${esc(c.w)}</b> = ${esc(window.GL[c.w])}</p>${c.en?`<p class="mini">🇬🇧 ${esc(c.en)}</p>`:''}<div class="btns"><button type="button" data-g="1">✅ I knew it</button><button type="button" data-g="0">🙈 Not yet</button></div></div>`;
    host.querySelector('.cr').onclick=e=>{e.currentTarget.remove();host.querySelector('.cans').hidden=false};host.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{cnt();host.querySelector('.cans .btns').innerHTML=b.dataset.g==='1'?'<span>✅ Nice. Swipe up ↑</span>':'<span>👍 It’ll come back. Swipe up ↑</span>'});return}
  if(c.k==='rare'){const r=c.c;host.innerHTML=`<p class="ctag">📒 Your card</p><div class="big">${r.ic}</div><h2 class="ht">${esc(r.ko)}</h2><p class="mini">What does it mean? Think first, then tap.</p><button type="button" class="pri cr">👀 Show me</button><div class="cans" hidden><p><b>${esc(r.en)}</b></p><p class="ko">${esc(r.ex)}</p><p class="mini">${esc(r.exen)}</p></div>`;
    host.querySelector('.cr').onclick=e=>{e.currentTarget.remove();host.querySelector('.cans').hidden=false;cnt()};return}
  // listening clip (lis | plus): ears first
  const it=c.k==='lis'?c.it:null,lines=it?it.lines:c.r.lines,names=it?lines.map((l,j)=>api.lineName(it.id,j)):lines.map((l,j)=>`${c.u.id}_L${c.i}_${j}`);
  const enOf=j=>it?(window.EN||{})[names[j]]||'':'';
  host.innerHTML=`<p class="ctag">${c.k==='plus'?'🌱 A little harder':'🎧 Listen'}</p><p class="cq">Ears first: listen twice (or once + 🐢 slow), then tell me how much you got.</p>
   <div class="btns" style="justify-content:center"><button type="button" class="pri big cplay">▶ Play</button><button type="button" class="cslow">🐢 Slow</button></div><p class="mini cpc">Plays: 0</p>
   <div class="crate" hidden><p class="cq">How much did you understand?</p><div class="btns" style="justify-content:center"><button type="button" data-r="0">🙈 a little</button><button type="button" data-r="1">🙂 half</button><button type="button" data-r="2">😀 most</button></div></div>
   <div class="cscr" hidden>${lines.map((l,j)=>`<p class="ko cline"><span class="who">${l[0]}</span> ${esc(l[1])}</p>${enOf(j)?`<p class="enl" role="button" tabindex="0">${esc(enOf(j))}</p>`:''}`).join('')}${!it&&c.r.en?`<p class="enl" role="button" tabindex="0">${esc(c.r.en)}</p>`:''}<p class="mini">Tap a blurred line for English. Swipe up ↑</p></div>`;
  let plays=0,slow=0;const need=it?api.needIt(it):api.need(`aud_${api.lvOf(c.u).key}_${c.u.id}.js`);
  let busy=false;const run=async s=>{if(busy)return;busy=true;host.querySelectorAll('.cplay,.cslow').forEach(b=>b.disabled=true);const tk=T();document.querySelectorAll('audio').forEach(a=>{if(a!==tk.au)a.pause()});await need;for(const n of names){await tk.playWait(n,s?0.7:false,true);await new Promise(r=>setTimeout(r,350))}busy=false;host.querySelectorAll('.cplay,.cslow').forEach(b=>b.disabled=false);if(s)slow++;else plays++;host.querySelector('.cpc').textContent=`Plays: ${plays}${slow?` · slow: ${slow}`:''}`;if(plays>=2||(plays>=1&&slow>=1))host.querySelector('.crate').hidden=false};
  host.querySelector('.cplay').onclick=()=>run(false);host.querySelector('.cslow').onclick=()=>run(true);
  host.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=+b.dataset.r;if(it&&r===0)api.rvMiss(it._k||it.id);host.querySelector('.crate').innerHTML=`<p>${['🙈 OK: it’ll come back in Review.','🙂 Good. Now check the script.','😀 Great!'][r]}</p>`;host.querySelector('.cscr').hidden=false;cnt();window.dispatchEvent(new CustomEvent('topik:listened',{detail:{clips:1}}))})}
window.EXTRA=window.EXTRA||{};window.EXTRA.clips={build:clips,rebuild:true};

/* ---------- C7 score meter ---------- */
function scoreData(){const MS=LS.get('topikMS',{}),MK=LS.get('topikMockScore',{});const pts=[];
  const full=(k,lab)=>{if(MS[k]&&MS[k].score!=null)pts.push({v:+MS[k].score,lab})};full('6_0','week-6 paper');full('11_0','week-11 paper');full('12_1','official 96회');
  if(MK.F&&MK.F.total!=null)pts.push({v:+MK.F.total,lab:'full paper'});
  let range=null;const est=(lr,lab)=>({lo:lr+30+10,hi:lr+30+35,lab});
  if(MS['1_0']&&MS['1_0'].score!=null)range=est(+MS['1_0'].score,'starting point (estimate)');
  if(MK['3']&&MK['3'].lr!=null)range=est(+MK['3'].lr,'3급 mock (estimate)');
  const base=MS['1_0']&&MS['1_0'].score!=null?(+MS['1_0'].score+30+22):null;return {last:pts.length?pts[pts.length-1]:null,range,base}}
/* A8: score bar to 150, inside the hero. Only timed papers move it. */
function heroScore(){const {last,range,base}=scoreData();const x=v=>Math.max(0,Math.min(100,v/300*100));
  const ticks=`<span class="tick" style="left:${x(120)}%"><i>3급 120</i></span><span class="tick t4" style="left:${x(150)}%"><i>4급 150</i></span>`;
  if(!last&&!range)return `<a class="hscore empty" href="#home" data-cpjump><span class="hsl">🎯 Your TOPIK score</span><span class="hbar dashed">${ticks}</span><span class="hsn">Your starting point (week 1, day 4) unlocks this ›</span></a>`;
  return `<div class="hscore"><span class="hsl">🎯 Your TOPIK score</span>${last?`<b class="hsv" data-to="${last.v}">${last.v}</b>`:`<b class="hsv">${range.lo}–${range.hi}</b>`}<span class="hbar">${ticks}${range&&!last?`<span class="rng" style="left:${x(range.lo)}%;width:${x(range.hi)-x(range.lo)}%"></span>`:''}${last?`<span class="dot" style="left:${x(last.v)}%"></span>`:''}</span><span class="hsn">${last?`${esc(last.lab)}${base!=null?` · ${last.v-base>=0?'+':''}${last.v-base} since baseline`:''}`:`estimated from your ${esc(range.lab.replace(/ \(estimate\)/,''))}`} · only timed papers count</span></div>`}
window.HEROSCORE=heroScore;

/* ---------- C4 skyline, A10: windows = listening (1 per 10 min heard this week), building outlines = units, checkpoints, mocks, essays ---------- */
function skyline(){const d=A().done().size,MS=Object.keys(LS.get('topikMS',{})).length,mk=LS.get('topikMocksTaken',[]).length,es=LS.get('topikEssayN',0);const lit=d+MS+mk+es;
  const heard=window.FX&&window.FX.heardWeek?window.FX.heardWeek():0,wl=Math.min(21,Math.floor(heard/10));
  const B=[[4,7],[9,10],[15,6],[20,12],[26,8],[31,14],[37,9],[42,11],[48,7],[53,13],[59,8],[64,10],[70,6],[75,12],[81,9],[86,7]];
  const W=[];B.forEach(([x,h],bi)=>{for(let r=0;r<Math.floor(h/2.5);r++)for(let c=0;c<2;c++)W.push({x:x+0.8+c*1.6,y:30-h+1.5+r*2.5})});
  const order=W.map((_,i)=>i).sort((a,b)=>((a*37)%W.length)-((b*37)%W.length));const on=new Set(order.slice(0,wl));
  const bs=B.map(([x,h],bi)=>`<rect x="${x}" y="${30-h}" width="4.2" height="${h}" class="bd ${bi<lit?'lit':''}"/>`).join('')+W.map((w,i)=>`<rect x="${w.x}" y="${w.y}" width="1" height="1.2" class="${on.has(i)?'on':''}"/>`).join('');
  const cap=heard<10?'💡 10 minutes of listening lights your first window':`👂 ${Math.round(heard)} / 210 min heard this week`;
  return `<svg viewBox="0 0 94 31" preserveAspectRatio="xMidYMax slice"><g>${bs}</g><rect x="88" y="10" width="1.2" height="20" class="bd"/><circle cx="88.6" cy="9" r="1.8" class="bd ${heard>=210?'on':''}"/><text x="88.6" y="5.5" class="sg">서울</text></svg><span class="skyt">${cap}</span>`}

/* ---------- C9 if-then + reminder ---------- */
function icsFile(time){const [h,m]=(time||'19:00').split(':');const d=new Date();d.setDate(d.getDate()+1);d.setHours(+h,+m,0,0);const p=n=>String(n).padStart(2,'0');const dt=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
  const plan=LS.get('topikIfThen','');const txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//TOPIK app//EN','BEGIN:VEVENT','UID:topik-daily-'+Date.now()+'@app','DTSTAMP:'+dt,'DTSTART:'+dt,'DURATION:PT1H','RRULE:FREQ=DAILY','SUMMARY:🇰🇷 Korean: tap ▶ Start today’s session','DESCRIPTION:'+(plan?('When I '+plan+', I tap ▶ Start.'):'Your daily TOPIK session.'),'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Korean time!','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'}));a.download='korean-daily-reminder.ics';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500)}

/* ---------- C5 install + move progress ---------- */
function exportCode(){const o={};Object.keys(localStorage).filter(k=>k.startsWith('topik')).forEach(k=>o[k]=localStorage.getItem(k));return btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
function importCode(code){try{const o=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(typeof o!=='object')throw 0;Object.keys(localStorage).filter(k=>k.startsWith('topik')).forEach(k=>localStorage.removeItem(k));for(const k in o)if(k.startsWith('topik'))localStorage.setItem(k,o[k]);try{localStorage.setItem('tpbsync.reid','1');localStorage.setItem('topikLogX','{}')}catch(e){}return true}catch(e){return false}}
try{if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}

/* ---------- Today additions ---------- */
function paintToday(){paintToday0();if(window.UI)window.UI.today()}
function paintToday0(){const root=$('home');if(!root||root.hidden)return;const M=window.TODAY();if(!M)return;wrapBeep();credit();
  const st=streakFix();const hk=root.querySelector('.hero .hk');if(hk&&!hk.dataset.eng){hk.dataset.eng=1;if(/🔥 \d+-day streak/.test(hk.innerHTML))hk.innerHTML=hk.innerHTML.replace(/🔥 \d+-day streak/,`🔥 ${st.n}-day streak`);else if(st.n>1)hk.insertAdjacentHTML('beforeend',` · 🔥 ${st.n}-day streak`);if(st.fz)hk.insertAdjacentHTML('beforeend',` <span title="Streak freezes: each covers one missed day">· 🧊×${st.fz}</span>`)}
  const sky=$('hero-sky');if(sky)sky.innerHTML=skyline();{const hero=root.querySelector('.hero');if(hero&&!hero.querySelector('.hscore')){const anchor=hero.querySelector('.startbtn,.hs2');(anchor||sky).insertAdjacentHTML(anchor?'afterend':'beforebegin',heroScore())}const hj=root.querySelector('[data-cpjump]');if(hj)hj.onclick=e=>{e.preventDefault();const c=root.querySelector('.tk.cpk');c&&c.scrollIntoView({block:'center',behavior:'smooth'})}}
  const plan=LS.get('topikIfThen','');const hi=$('hero-if');if(hi&&plan){hi.hidden=false;hi.textContent=`📍 When I ${plan}, I tap ▶ Start.`}
  const g=$('eng-goal');if(g){const md=M.mode;g.innerHTML=`<div class="goalseg" role="radiogroup" aria-label="Today’s goal">${[['short','🌱','Short','~30′'],['normal','🔥','Normal','~65′'],['intense','🚀','Intense','~90′']].map(([k,i,l,t])=>`<button type="button" role="radio" aria-checked="${md===k}" class="${md===k?'on':''}" data-mode="${k}" ${k==='short'&&!M.shortOK?'disabled':''}><span>${i}</span><b>${l}</b><small>${t}</small></button>`).join('')}</div>
    <p class="mini goaln">${md==='short'?`🌱 Short day: Review + Gym + Deep item${M.essayDue?' (+ this week’s essay if it’s late)':''}. It still counts for your streak. ${2-M.shortUsed-(1)} more short day${2-M.shortUsed-1===1?'':'s'} left this week.`:md==='intense'?'🚀 Intense: Normal + bonus listening, then 📱 Clips. No extra new units.':M.shortOK?'Busy day? Pick 🌱 Short: it still keeps your streak.':(M.cpToday?'🌱 Short isn’t available on a checkpoint day.':'You’ve used both short days this week: Normal today.')}</p>`;
    g.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{const k=b.dataset.mode;LS.set('topikGoalMode',{mode:k});if(k==='short'){const SD=LS.get('topikShortDays',[]),wk=Math.floor(M.day/7);if(!SD.some(x=>x.d===today())){SD.push({d:today(),w:wk});LS.set('topikShortDays',SD)}}else{LS.set('topikShortDays',LS.get('topikShortDays',[]).filter(x=>x.d!==today()))}window.dispatchEvent(new HashChangeEvent('hashchange'))})}
  const af=$('eng-after');if(af){const AQ=x=>af.querySelector(x)||document.querySelector('#fxsheet '+x);const un=clipsUnlocked(M),used=clipsUsed();const wasOpen=!!af.querySelector('.habits[open]');
    af.innerHTML=`<a class="clipcard ${un?'':'locked'}" href="${un?'#clips':'#home'}" ${un?'':'aria-disabled="true"'}><span class="cci">📱</span><span class="ccb"><b>Clips</b><span>${un?(used>=CLIPCAP?'✓ Done for today':`Swipe through ${CLIPCAP-used} quick cards: listening, words, review`):(()=>{const k=(M.rvDone?1:0)+(A().logToday('gym')>0&&A().logToday('deep')>0?1:0);return `Unlocks after Review + Gym (with its Deep item).<span class="ulk"><i style="width:${k*50}%"></i></span><small>${k} of 2 unlocked</small>`})()}</span></span><span class="tkc">${un?'›':(window.ICON?window.ICON('lock'):'🔒')}</span></a>
    <details class="card fold habits" ${wasOpen?'open':''}><summary><b>📲 App &amp; habits</b> <span class="mini">plan · reminder · sound · install</span></summary>
     <p><b>📍 My plan</b><br><span class="mini">Pick a moment you already have every day.</span></p><p>When I <input class="ifin" value="${esc(plan)}" placeholder="sit down on the subway after work" style="width:100%;font-size:16px">, I’ll tap ▶ Start.</p><button type="button" class="ifsave">Save my plan</button>
     <p><b>📅 Daily reminder</b><br><span class="mini">Adds a repeating event to your phone’s calendar. No account needed.</span></p><input type="time" class="ictime" value="19:00"> <button type="button" class="icsbtn">📅 Add a daily reminder</button>
     <div id="fx-set"></div>
     <p><b>📲 Put it on your home screen</b><br><span class="mini">iPhone: open this page in Safari → Share → “Add to Home Screen”. Android: Chrome ⋮ → “Install app” / “Add to Home screen”. Your progress lives in the browser, so after installing, move it with this code:</span></p>
     <div class="btns"><button type="button" class="expb">📤 Copy my progress code</button><button type="button" class="impb">📥 Load a progress code</button></div><textarea class="impt" rows="3" hidden placeholder="Paste the code here" style="width:100%"></textarea><button type="button" class="impgo" hidden>Load it (replaces progress on this device)</button>
     <p class="mini">If the 🎒 playlist stops when your screen locks, use “⬇ Download (.mp3)” on the playlist and play the file instead.</p></details>`;
    if(!un)af.querySelector('.clipcard').onclick=e=>{e.preventDefault();toast('🔒 Clips unlock after today’s Review + Gym (with the Deep item).')};
    AQ('.ifsave').onclick=()=>{LS.set('topikIfThen',AQ('.ifin').value.trim());toast('📍 Saved. It shows under the Start button.');paintToday()};
    AQ('.icsbtn').onclick=()=>icsFile(AQ('.ictime').value);
    if(window.FX)window.FX.paint(af,M);
    AQ('.expb').onclick=async e=>{const c=exportCode();try{await navigator.clipboard.writeText(c);toast('📤 Copied! Paste it into the installed app.')}catch(x){const t=AQ('.impt');t.hidden=false;t.value=c;t.select();toast('Select all and copy the code shown.')}};
    AQ('.impb').onclick=()=>{AQ('.impt').hidden=false;AQ('.impgo').hidden=false};
    AQ('.impgo').onclick=()=>{const ok=importCode(AQ('.impt').value);if(ok){toast('📥 Progress loaded!');setTimeout(()=>location.reload(),800)}else toast('That code didn’t work. Copy it again.')}}}
window.ENGAGE={credit,buzz,toast,paintToday,streakFix};
window.addEventListener('hashchange',()=>setTimeout(()=>{if(!T()||!T().load)return;wrapBeep();const h=location.hash.slice(1);document.body.classList.toggle('clipson',h==='clips');if(!h||h==='home')paintToday();credit()},70));
const boot=()=>{if(!T()||!window.TODAY||!T().load){setTimeout(boot,100);return}wrapBeep();paintToday();document.body.classList.toggle('clipson',location.hash==='#clips');const tk=T();if(tk&&tk.au){tk.au.addEventListener('play',()=>document.body.classList.add('audplay'));['pause','ended'].forEach(ev=>tk.au.addEventListener(ev,()=>document.body.classList.remove('audplay')))}};setTimeout(boot,200);
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.clip .enl');if(t)t.classList.toggle('show')});
})();
