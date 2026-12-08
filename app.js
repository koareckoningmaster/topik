(()=>{
'use strict';
const $=id=>document.getElementById(id);
const shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ================= audio ================= */
const au=new Audio();let plStop=null;
const setStop=f=>{plStop=f};
const play=(name,slow,keep)=>{try{window.dispatchEvent(new CustomEvent('topik:play',{detail:name}))}catch(e){}if(!keep&&plStop)plStop();au.pause();au.src=(window.AUD&&window.AUD[name])||('a/'+name+'.mp3');au.playbackRate=typeof slow==='number'?slow:slow?0.7:1;au.preservesPitch=true;return au.play().catch(()=>{})};
const playWait=(name,slow,keep)=>new Promise(res=>{let d=false,t=null;const fin=()=>{if(!d){d=true;clearTimeout(t);res()}};
  const arm=()=>{clearTimeout(t);const dur=isFinite(au.duration)&&au.duration>0?au.duration:30;t=setTimeout(fin,dur/(au.playbackRate||1)*1000+1500)};
  au.onloadedmetadata=arm;au.onended=fin;au.onerror=fin;t=setTimeout(fin,90000);play(name,slow,keep);if(au.readyState>=1)arm()});
const auBtns=n=>`<span class="au"><button type="button" data-a="${n}">🔊 Listen</button><button type="button" data-a="${n}" data-slow="1">🐢 Slow</button></span>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.closest('[data-noa]'))play(b.dataset.a,!!b.dataset.slow);const en=e.target.closest('.en');if(en&&document.body.classList.contains('hideEN'))en.style.filter='none'});
$('enbtn').addEventListener('click',()=>{const h=document.body.classList.toggle('hideEN');$('enbtn').textContent=h?'Show English':'Hide English';document.querySelectorAll('.en').forEach(x=>x.style.filter='')});
try{if(localStorage.getItem('topikNoGloss')==='1'){document.body.classList.add('noGloss');$('glbtn').textContent='Show word meanings'}}catch(e){}
$('glbtn').addEventListener('click',()=>{const h=document.body.classList.toggle('noGloss');$('glbtn').textContent=h?'Show word meanings':'Hide word meanings';try{localStorage.setItem('topikNoGloss',h?'1':'0')}catch(e){}});
$('twbtn').addEventListener('click',()=>window.TWOPEN&&window.TWOPEN());

/* ================= storage ================= */
const load=k=>{try{return new Set(JSON.parse(localStorage.getItem(k)||'[]'))}catch(e){return new Set()}};
const store=(k,s)=>{try{localStorage.setItem(k,JSON.stringify([...s]))}catch(e){}};

/* ================= fx ================= */
let AC=null;
const beep=ok=>(window.TK&&window.TK.beep!==beep)?window.TK.beep(ok):beep0(ok);const beep0=ok=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;(ok?[523,659,784]:[220,180]).forEach((f,n)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ok?'triangle':'sawtooth';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+n*.09);g.gain.exponentialRampToValueAtTime(ok?.18:.08,t+n*.09+.02);g.gain.exponentialRampToValueAtTime(.0001,t+n*.09+.18);o.connect(g).connect(AC.destination);o.start(t+n*.09);o.stop(t+n*.09+.2)})}catch(e){}};
const burst=(el,sym)=>{const r=el.getBoundingClientRect();const box=document.createElement('div');box.className='conf';document.body.appendChild(box);
  const cx=r.left+r.width/2,cy=r.top+Math.min(r.height/2,240);
  for(let n=0;n<16;n++){const s=document.createElement('span');s.textContent=['🎉','⭐','✨',sym||'🌟'][n%4];s.style.left=cx+'px';s.style.top=cy+'px';box.appendChild(s);
    const a=Math.random()*Math.PI*2,d=80+Math.random()*120;s.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(1.3)`,opacity:0}],{duration:900+Math.random()*400,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'})}
  setTimeout(()=>box.remove(),1500)};
const shake=el=>el&&el.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(-4px)'},{transform:'translateX(0)'}],{duration:350});

/* ================= stage engine ================= */
const RO=new ResizeObserver(es=>es.forEach(en=>{const H=en.target.clientHeight;en.target.querySelectorAll('.act').forEach(a=>a.querySelector('.em').style.fontSize=(a._st.size*H*0.24)+'px')}));
function Stage(box,sc){
  this.box=box;this.sc=sc;this.A={};this.token=0;
  this.reset=()=>{this.token++;box.innerHTML='';box.className='sbox '+(sc.bg||'');
    for(const [id,a] of Object.entries(sc.a)){const el=document.createElement('div');el.className='act';
      el.innerHTML='<span class="bub"></span><span class="mv"><span class="em"></span></span>';
      el._st={e:a[0],x:a[1],y:a[2],size:a[3],hid:!!a[4],flip:!!a[5],z:1};box.appendChild(el);this.A[id]=el;this.draw(el,true)}
    RO.observe(box)};
  this.draw=(el,inst)=>{const s=el._st;if(inst)el.style.setProperty('--d','0s');el.style.left=s.x+'%';el.style.top=s.y+'%';el.style.opacity=s.hid?0:1;
    const em=el.querySelector('.em');em.textContent=s.e;em.style.fontSize=(s.size*(box.clientHeight||240)*0.24)+'px';em.style.transform=`scale(${s.z}) scaleX(${s.flip?-1:1})`};
  const anim=(el,kf,ms)=>el.querySelector('.mv').animate(kf,{duration:ms,easing:'ease-out'});
  this.run=async(str,tok)=>{
    for(const raw of (str||'').split(';')){const p=raw.trim().split(' ');if(!p[0])continue;if(tok!==this.token)return;
      const c=p[0],el=this.A[p[1]];
      if(c==='w'){await wait(+p[1]);continue}
      if(c==='bg'){box.className='sbox '+(p[1]==='day'?'':p[1]);continue}
      if(!el)continue;const s=el._st;
      if(c==='m'){el.style.setProperty('--d',(p[4]||1000)+'ms');s.x=+p[2];s.y=+p[3];this.draw(el)}
      else if(c==='f'){s.flip=!s.flip;this.draw(el)}
      else if(c==='s'){s.hid=false;this.draw(el);anim(el,[{transform:'scale(.2)'},{transform:'scale(1.2)'},{transform:'scale(1)'}],450)}
      else if(c==='h'){s.hid=true;this.draw(el)}
      else if(c==='e'){s.e=p[2];this.draw(el);anim(el,[{transform:'scale(.5)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],400)}
      else if(c==='b'){el.querySelector('.bub').textContent=p.slice(2).join(' ')}
      else if(c==='k'){anim(el,[{transform:'translateX(0)'},{transform:'translateX(-9px) rotate(-6deg)'},{transform:'translateX(9px) rotate(6deg)'},{transform:'translateX(-5px)'},{transform:'translateX(0)'}],550)}
      else if(c==='j'){anim(el,[{transform:'translateY(0)'},{transform:'translateY(-28%)'},{transform:'translateY(0)'},{transform:'translateY(-8%)'},{transform:'translateY(0)'}],650)}
      else if(c==='z'){s.z=+p[2];this.draw(el)}
    }};
  this.reset();
}
let curStage=null;
const claimStage=s=>{if(curStage&&curStage!==s)curStage.token++;curStage=s};

/* ================= games (shared) ================= */
const fb=(box,html,ok)=>{const f=box.querySelector('.fb');f.innerHTML=html;f.className='fb '+(ok?'good':'bad');if(!ok&&html){beep(false);shake(f)}};
const GAMES={
timing(g,box,win){
  box.innerHTML=`<p class="goal">${g.goal}</p><div class="arena"></div><div class="btns gbt"></div><div class="fb"></div>`;
  const ar=box.querySelector('.arena'),bt=box.querySelector('.gbt');let timers=[];const clear=()=>{timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]};box._stop=clear;
  const ok=()=>{clear();fb(box,'✅ '+g.ok,true);win()};
  const retry=msg=>{fb(box,msg+' <button type="button" class="retry">↺ Try again</button>',false);box.querySelector('.retry').onclick=()=>GAMES.timing(g,box,win)};
  if(g.m==='mid'){
    ar.innerHTML=`<div class="trk"><span class="hm">🏠</span><span class="shop" hidden>🏪</span><span class="wk">🚶</span></div>`;
    bt.innerHTML=`<button class="pri" type="button" data-s>▶ Start walking</button><button type="button" data-b disabled>${g.btn}</button>`;
    const wk=ar.querySelector('.wk');let x=4,state='idle';const draw=()=>wk.style.left=x+'%';draw();
    bt.querySelector('[data-s]').onclick=()=>{clear();x=4;state='walk';wk.textContent='🚶';draw();ar.querySelector('.shop').hidden=true;bt.querySelector('[data-b]').disabled=false;fb(box,'',true);
      timers.push(setInterval(()=>{x+=1.1;draw();if(x>=86){state='home';clear();fb(box,'🏠 '+g.late,false)}},50))};
    bt.querySelector('[data-b]').onclick=()=>{if(state==='walk'){clear();state='done';const sh=ar.querySelector('.shop');sh.hidden=false;sh.style.left=(x+7)+'%';wk.textContent='😋';ok()}else if(state==='home')fb(box,g.late,false)};
  }
  if(g.m==='after'){
    ar.innerHTML=`<div class="trk"><span class="wk" style="left:22%">🧑‍💼💻</span><span class="hm" style="left:84%">👫🍻</span></div>`;ar.insertAdjacentHTML('afterend',`<div class="pbar"><i></i><span>0%</span></div>`);
    bt.innerHTML=`<button class="pri" type="button" data-w>${g.work}</button><button type="button" data-b>${g.btn}</button>`;
    let p=0;const bar=box.querySelector('.pbar i'),lab=box.querySelector('.pbar span');
    bt.querySelector('[data-w]').onclick=()=>{if(p<100){p+=20;bar.style.width=p+'%';lab.textContent=p+'%'+(p===100?' ✅':'')}};
    bt.querySelector('[data-b]').onclick=()=>{if(p<100)fb(box,'⛔ '+g.early+` (${p}%)`,false);else{bar.style.background='var(--ok)';const w=ar.querySelector('.wk');w.style.transition='left 1s';w.textContent='🧑‍💼';w.style.left='70%';ok()}};
  }
  if(g.m==='instant'){
    ar.innerHTML=`<div class="trk big"><span class="wk" style="left:50%">🧍</span></div>`;ar.insertAdjacentHTML('afterend','<div class="pbar thin"><i></i></div>');
    bt.innerHTML=`<button class="pri" type="button" data-a2>${g.a}</button><button type="button" data-b hidden>${g.btn}</button>`;
    const wk=ar.querySelector('.wk'),bar=box.querySelector('.pbar i'),bb=bt.querySelector('[data-b]');let live=false;
    bt.querySelector('[data-a2]').onclick=()=>{clear();wk.textContent='🛌';fb(box,'',true);bb.hidden=false;live=true;bar.style.transition='none';bar.style.width='100%';void bar.offsetWidth;bar.style.transition='width 1s linear';bar.style.width='0%';
      timers.push(setTimeout(()=>{if(live){live=false;bb.hidden=true;wk.textContent='🧍';fb(box,'🐌 '+g.late,false)}},1000))};
    bb.onclick=()=>{if(live){live=false;bb.hidden=true;wk.textContent='😴💤';bar.style.width=bar.getBoundingClientRect().width+'px';ok()}};
  }
  if(g.m==='together'){
    ar.innerHTML=`<div class="trk"><span class="hm">🏁</span><span class="wk" style="transform:translate(-50%,-50%) scaleX(-1)">🚗</span><span class="nt" hidden>🎵</span></div>`;
    bt.innerHTML=`<button type="button" class="tg" data-t="0" aria-pressed="false">${g.a}</button><button type="button" class="tg" data-t="1" aria-pressed="false">${g.b}</button>`;
    const wk=ar.querySelector('.wk'),nt=ar.querySelector('.nt');let x=4,on=[0,0],run=false;const draw=()=>{wk.style.left=x+'%';nt.style.left=x+'%'};draw();
    bt.querySelectorAll('.tg').forEach(b=>b.onclick=()=>{const k=+b.dataset.t;on[k]=1-on[k];b.setAttribute('aria-pressed',!!on[k]);nt.hidden=!on[0];
      if(!run&&x<86){run=true;timers.push(setInterval(()=>{if(on[0]&&on[1]){x+=1.4;draw();fb(box,'🎵🚗 Both at once… keep going!',true);if(x>=86){run=false;ok()}}else if(on[0]||on[1])fb(box,'☝️ '+g.one,false)},80))}});
  }
  if(g.m==='freeze'){
    ar.innerHTML=`<div class="trk big"><span class="wk" style="left:35%">🧍</span><span class="its">${g.items.map(e=>`<b>${e}</b>`).join('')}</span><span class="hm">🛏️</span></div>`;
    bt.innerHTML=`<button class="pri" type="button" data-s>▶ Start undressing</button><button type="button" data-b disabled>${g.btn}</button>`;
    const its=[...ar.querySelectorAll('.its b')];let state='idle';
    bt.querySelector('[data-s]').onclick=()=>{clear();its.forEach(b=>b.style.opacity=1);ar.querySelector('.wk').textContent='🧍';state='go';fb(box,'',true);bt.querySelector('[data-b]').disabled=false;
      its.forEach((b,n)=>timers.push(setTimeout(()=>{b.style.opacity=.12;if(n===its.length-1)state='off'},1300*(n+1))))};
    bt.querySelector('[data-b]').onclick=()=>{if(state==='go'){clear();state='done';ar.querySelector('.wk').textContent='😴';ok()}else if(state==='off')fb(box,'👕 '+g.late,false)};
  }
  if(g.m==='prep'){
    ar.innerHTML=`<div class="trk"><span class="wk" style="left:22%">🧑</span><span class="thing" style="left:50%;opacity:.2">${g.thing}</span><span class="hm">📅</span><span class="day">오늘 today</span></div>`;
    bt.innerHTML=`<button class="pri" type="button" data-w>${g.a}</button><button type="button" data-b>${g.btn}</button>`;
    let n=0;const th=ar.querySelector('.thing');
    bt.querySelector('[data-w]').onclick=()=>{if(n>=g.taps)return;n++;th.style.opacity=.2+.8*n/g.taps;th.animate([{transform:'translate(-50%,-50%) scale(1.3)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:250});
      if(n>=g.taps){th.textContent=g.thing+'✅';fb(box,'✅ Ready! Now jump ahead.',true)}};
    bt.querySelector('[data-b]').onclick=()=>{ar.querySelector('.day').textContent='내일 → SO busy!';ar.querySelector('.wk').textContent='😵';bt.querySelectorAll('button').forEach(b=>b.disabled=true);
      if(n>=g.taps){ar.querySelector('.wk').textContent='😌';ok()}else retry('😵 '+g.fail)};
  }
  if(g.m==='almost'){
    ar.innerHTML=`<div class="tbl"></div><span class="cup">☕</span>`;
    bt.innerHTML=`<button class="pri" type="button" data-s>▶ Start</button><button type="button" data-b disabled>${g.btn}</button>`;
    const cup=ar.querySelector('.cup');let x=6,v=.3,state='idle';const draw=()=>cup.style.left=x+'%';draw();
    bt.querySelector('[data-s]').onclick=()=>{clear();x=6;v=.3;state='slide';cup.textContent='☕';cup.style.top='';draw();fb(box,'',true);bt.querySelector('[data-b]').disabled=false;
      timers.push(setInterval(()=>{v+=.035;x+=v;draw();if(x>=88){clear();state='fell';cup.animate([{top:'38%'},{top:'82%'}],{duration:350,fill:'forwards'});setTimeout(()=>{cup.textContent='💥'},330);bt.querySelector('[data-b]').disabled=true;fb(box,g.late,false)}},50))};
    bt.querySelector('[data-b]').onclick=()=>{if(state!=='slide')return;
      if(x<62){fb(box,'🤔 Too early! It wasn’t even close to the edge yet. 뻔했다 = it ALMOST happened. Wait till it’s really close!',false);return}
      clear();state='done';cup.textContent='☕🖐️';ok()};
  }
},
sort(g,box,win){
  let n=0,score=0;const items=shuf(g.items);
  box.innerHTML=`<p class="goal">${g.goal}</p>${g.tower?`<div class="tower"><div class="blk base">${g.tower}</div></div>`:''}<p class="cnt"></p><div class="itm"></div><div class="btns bins">${g.bins.map((b,k)=>`<button type="button" class="bin" data-k="${k}">${b}</button>`).join('')}</div><div class="fb"></div><div class="btns"><button class="pri" type="button" data-nx hidden>Next item →</button></div>`;
  const show=()=>{const it=items[n];box.querySelector('.cnt').textContent=`Item ${n+1} / ${items.length} · ✅ ${score}`;box.querySelector('.itm').innerHTML=`<div class="ko">${it[0]}</div>${it[1]?`<div class="m">${it[1]}</div>`:''}`;box.querySelector('.itm').animate([{transform:'scale(.8)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:250});
    box.querySelectorAll('.bin').forEach(b=>b.disabled=false);box.querySelector('[data-nx]').hidden=true;fb(box,'',true)};
  box.querySelectorAll('.bin').forEach(b=>b.onclick=()=>{const it=items[n],okk=+b.dataset.k===it[2];if(okk){score++;beep(true)}
    box.querySelectorAll('.bin').forEach(x=>x.disabled=true);fb(box,(okk?'✅ ':'❌ ')+(it[0].includes('<b>')?it[0]+'<br>':'')+it[3],okk);
    if(okk&&g.tower&&it[2]===0)box.querySelector('.tower').insertAdjacentHTML('afterbegin',`<div class="blk">${it[0]}</div>`);
    const nx=box.querySelector('[data-nx]');nx.hidden=false;nx.textContent=n+1<items.length?'Next item →':'See result →'});
  box.querySelector('[data-nx]').onclick=()=>{n++;if(n<items.length)return show();
    const pass=score>=items.length-1;box.querySelector('.cnt').textContent=`Done · ✅ ${score} / ${items.length}`;box.querySelector('.itm').innerHTML=`<div class="ko">${pass?'🎉':'😅'} ${score} / ${items.length}</div>`;box.querySelectorAll('.bin').forEach(x=>x.disabled=true);box.querySelector('[data-nx]').hidden=true;
    if(pass){fb(box,'✅ You can tell them apart!',true);win()}else{fb(box,`Need ${items.length-1}+ to pass. <button type="button" class="retry">↺ Try again</button>`,false);box.querySelector('.retry').onclick=()=>GAMES.sort(g,box,win)}};
  show();
},
rounds(g,box,win){
  let r=0;box.innerHTML=`<p class="goal">${g.goal}</p><p class="cnt"></p><div class="scene"></div><p class="q"></p><div class="opts"></div><div class="fb"></div><div class="btns"><button class="pri" type="button" data-nx hidden>Next →</button></div>`;
  const sc=box.querySelector('.scene'),op=box.querySelector('.opts');let tm=null;box._stop=()=>clearTimeout(tm);
  const show=()=>{const R=g.rounds[r];box.querySelector('.cnt').textContent=`Round ${r+1} / ${g.rounds.length}`;box.querySelector('[data-nx]').hidden=true;fb(box,'',true);
    const ask=()=>{sc.innerHTML=`<span>${R.sc}</span>`;sc.animate([{transform:'scale(.6)'},{transform:'scale(1)'}],{duration:300});box.querySelector('.q').innerHTML=R.q;
      op.innerHTML=R.o.map((o,k)=>`<button type="button" data-k="${k}">${o[0]}</button>`).join('');
      op.querySelectorAll('button').forEach(b=>b.onclick=()=>{const o=R.o[+b.dataset.k];if(o[1]){b.classList.add('right');op.querySelectorAll('button').forEach(x=>x.disabled=true);beep(true);fb(box,`✅ ${o[2]}<div class="say">${R.say}</div>`,true);const nx=box.querySelector('[data-nx]');nx.hidden=false;nx.textContent=r+1<g.rounds.length?'Next round →':'Finish →'}else{b.classList.add('wrong');fb(box,'❌ '+o[2],false)}})};
    if(R.flash){op.innerHTML='';box.querySelector('.q').textContent=R.fl;sc.innerHTML=`<span class="photo">${R.flash}</span>`;tm=setTimeout(ask,1900)}else ask()};
  box.querySelector('[data-nx]').onclick=()=>{r++;if(r<g.rounds.length)show();else{sc.innerHTML='<span>🏆</span>';box.querySelector('.q').textContent='All rounds cleared!';op.innerHTML='';box.querySelector('[data-nx]').hidden=true;
    fb(box,'✅ '+g.rounds.map(R=>R.say).join('<br>'),true);win()}};
  show();
},
match(g,box,win){
  const L2=shuf(g.pairs.map((p,n)=>n)),R2=shuf(g.pairs.map((p,n)=>n));let sel=null,got=0;
  box.innerHTML=`<p class="goal">${g.goal}</p><div class="mt"><div class="col">${L2.map(n=>`<button type="button" data-l="${n}">${g.pairs[n][0]}</button>`).join('')}</div><div class="col">${R2.map(n=>`<button type="button" data-r="${n}">${g.pairs[n][1]}</button>`).join('')}</div></div><div class="fb"></div><div class="made"></div>`;
  box.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(b.disabled)return;box.querySelectorAll('[data-l]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=b;if(g.say)play(g.say(+b.dataset.l))});
  box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(!sel){fb(box,'Tap a box on the left first 👈',false);return}
    if(sel.dataset.l===b.dataset.r){[sel,b].forEach(x=>{x.disabled=true;x.classList.remove('sel');x.classList.add('right')});beep(true);got++;box.querySelector('.made').insertAdjacentHTML('beforeend',`<p class="say">✅ ${g.pairs[+b.dataset.r][2]}</p>`);fb(box,'',true);sel=null;
      if(got===g.pairs.length){fb(box,'✅ All matched!',true);win()}}
    else{shake(b);shake(sel);fb(box,'❌ Those don’t go together. Try another!',false)}});
},
keep(g,box,win){
  box.innerHTML=`<p class="goal">${g.goal}</p><div class="arena rain"><span class="lifter">🏋️</span></div><div class="pbar"><i style="width:100%"></i><span>💪 energy</span></div><p class="cnt"></p><div class="btns"><button type="button" data-s>▶ Start</button><button class="pri big" type="button" data-t disabled>${g.btn}</button></div><div class="fb"></div>`;
  let e=100,t0=0,iv=null,sp=null,papers=0;const bar=box.querySelector('.pbar i'),ar=box.querySelector('.arena'),cnt=box.querySelector('.cnt'),tb=box.querySelector('[data-t]');
  const stop=()=>{clearInterval(iv);clearInterval(sp)};box._stop=stop;
  box.querySelector('[data-s]').onclick=()=>{stop();e=100;papers=0;t0=Date.now();tb.disabled=false;fb(box,'',true);ar.querySelectorAll('.drop').forEach(x=>x.remove());
    sp=setInterval(()=>{papers++;const d=document.createElement('span');d.className='drop';d.textContent='📄';d.style.left=(10+Math.random()*80)+'%';ar.appendChild(d);d.animate([{top:'-15%'},{top:'90%'}],{duration:900,fill:'forwards'});setTimeout(()=>d.remove(),1000)},380);
    iv=setInterval(()=>{e-=1.6;bar.style.width=Math.max(0,e)+'%';const s=(Date.now()-t0)/1000;cnt.textContent=`⏱ ${Math.min(8,s).toFixed(1)} / 8s · 📄 x${papers} — 아무리 바빠도…`;
      if(e<=0){stop();tb.disabled=true;fb(box,'😵 '+g.fail,false)}else if(s>=8){stop();tb.disabled=true;fb(box,'✅ '+g.ok,true);win()}},50)};
  tb.onclick=()=>{e=Math.min(100,e+25);box.querySelector('.lifter').animate([{transform:'translateY(0)'},{transform:'translateY(-14px)'},{transform:'translateY(0)'}],{duration:200})};
},
pump(g,box,win){
  let n=0;
  if(g.seq){
    box.innerHTML=`<p class="goal">${g.goal}</p><div class="arena pumpa seqa"><span class="disp"></span></div><p class="say pumps">…</p><div class="btns"><button class="pri big" type="button" data-p>${g.btn}</button></div><div class="fb"></div>`;
    const d=box.querySelector('.disp'),say=box.querySelector('.pumps');d.textContent=g.seq[0];d.style.opacity=.45;d.style.fontSize=(g.sizes?g.sizes[0]:41)+'px';
    box.querySelector('[data-p]').onclick=()=>{if(n>=g.seq.length)return;n++;d.style.opacity=1;d.textContent=g.seq[n-1];d.style.fontSize=(g.sizes?g.sizes[n-1]:36+n*5)+'px';say.textContent=g.lines[n-1];
      d.animate([{transform:'scale(.7)'},{transform:'scale(1.1)'},{transform:'scale(1)'}],{duration:300});
      if(n===g.seq.length){fb(box,'✅ '+g.ok,true);win()}};
    return;
  }
  box.innerHTML=`<p class="goal">${g.goal}</p><div class="arena pumpa"><span class="clock">⏳</span><span class="regs"></span></div><p class="say pumps">시간이 지날수록…</p><div class="btns"><button class="pri big" type="button" data-p>${g.btn}</button></div><div class="fb"></div>`;
  const regs=box.querySelector('.regs'),say=box.querySelector('.pumps');
  box.querySelector('[data-p]').onclick=()=>{if(n>=8)return;n++;box.querySelector('.clock').animate([{transform:'rotate(0)'},{transform:'rotate(180deg)'}],{duration:300});
    regs.innerHTML=Array.from({length:n},(x,k)=>`<span style="font-size:${18+k*5}px">${k===7?g.big:g.e}</span>`).join('');say.style.fontSize=(18+n*1.6)+'px';say.textContent='시간이 지날수록… 후회가 '+'더 '.repeat(n)+'많아져요';
    if(n===8){fb(box,'✅ '+g.ok,true);win()}};
},
spin(g,box,win){
  let spins=0,busy=false;box.innerHTML=`<p class="goal">${g.goal}</p><div class="wheel"><span class="w1">🎲</span><span class="arrow">→</span><span class="w2">?</span></div><div class="btns"><button class="pri big" type="button" data-sp>🎲 SPIN</button></div><div class="fb"></div><div class="qq"></div>`;
  const w1=box.querySelector('.w1'),w2=box.querySelector('.w2');
  box.querySelector('[data-sp]').onclick=async()=>{if(busy)return;busy=true;w2.textContent='?';for(let k=0;k<14;k++){w1.textContent=g.items[Math.floor(Math.random()*g.items.length)];await wait(60+k*8)}
    w2.textContent=g.res;w2.animate([{transform:'scale(.3)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:450});beep(true);spins++;busy=false;
    fb(box,`${w1.textContent}? Doesn’t matter → <b>${g.res}</b> (spin ${spins}/3)`,true);
    if(spins===3){const q=box.querySelector('.qq');q.innerHTML=`<p class="q">Quick: did the answer EVER change?</p><div class="opts"><button type="button" data-y="0">Yes, it changed</button><button type="button" data-y="1">No, always the same</button></div>`;
      q.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{if(b.dataset.y==='1'){b.classList.add('right');fb(box,'✅ '+g.ok,true);win()}else{b.classList.add('wrong');fb(box,`❌ Look again! It was ALWAYS ${g.res}. That’s the whole point.`,false)}})}};
},
reveal(g,box,win){
  let opened=0;box.innerHTML=`<p class="goal">${g.goal}</p><div class="doors">${g.items.map((it,k)=>`<button type="button" class="door" data-k="${k}"><span class="f">${it[0]}<small>tap to open</small></span></button>`).join('')}</div><div class="fb"></div>`;
  box.querySelectorAll('.door').forEach(b=>b.onclick=()=>{if(b.classList.contains('open'))return;const it=g.items[+b.dataset.k];b.classList.add('open');opened++;beep(true);
    const parts=it[2].split(' ');b.innerHTML=`<span class="r">${parts[0]}</span><span class="say">${it[1]} ${parts.slice(1).join(' ')}</span><small>${it[3]}</small>`;b.animate([{transform:'rotateY(90deg)'},{transform:'rotateY(0)'}],{duration:400});
    if(opened===g.items.length){fb(box,g.done||'✅ Every time: I did it → (으)니까 → I FOUND something. That’s the discovery 니까! 😮',true);win()}});
}};

/* ================= grammar book ================= */
const STEPS=['👀 Watch','🪜 Ladder','🎮 Play','🤔 Spot it','🧩 Build','👂 Catch','🏅 Sticker'];
function makeBook(cfg){
  const {key,G,S,GM,L,Q,ap,n0,root}=cfg;const B={key};const STG={};
  let done=load(cfg.store);const J=G.map(()=>({step:0,d:[0,0,0,0,0,0,0]}));
  /* Round H: remember which grammar you've watched (H4 drill gate) and which scenes (H5 first-meeting English) */
  const GWK='topikGW_'+cfg.key,GWSK='topikGWS_'+cfg.key;let gw=load(GWK),gws=load(GWSK);J.forEach((j,i)=>{if(gw.has(i)||done.has(i))j.d[0]=1});
  const id=i=>`${key}-${i+n0}`;const card=i=>$(id(i));
  root.innerHTML=`<header class="wrap">
    <h1>${cfg.title}</h1><p class="sub">${cfg.sub}</p>
    <div class="how"><p><b>Each journey:</b> 👀 Watch the story act out word by word → 🪜 Climb the ladder (tiny sentence → test sentence) → 🎮 Play its game → 🤔 Spot which sentence matches → 🧩 Build the sentence → 👂 Catch it by ear in a new sentence → 🏅 Sticker.</p>
    <p>Do one journey at a time. After every 5 stickers, do the <a href="#${key}-drill">drill</a> and <a href="#${key}-listen">listening game</a> at the bottom (they mix grammar points, which helps you tell them apart). The <a href="#${key}-quiz">quiz</a> is for when all 25 are done. Every sticker comes back in 🔁 Review as a 🧠 Grammar check-in.</p></div>
    <div class="bar"><div class="meter" aria-label="Stickers"><i></i></div><span class="cnt">0 / 25</span></div><div class="shelf" aria-label="Sticker shelf"></div></header>
    <nav class="jump" aria-label="Jump to card"><div class="row"></div></nav>
    <main class="wrap"><div class="cards"></div>
    <section id="${key}-drill"><h2 class="sec">Final review 1: watch → name it</h2><p class="sub">A scene plays with no words. Say the grammar <b>out loud</b>, then flip. “Again” puts the card back a few spots, so it comes back until you know it.</p><div class="stage dstage"></div></section>
    <section id="${key}-listen"><h2 class="sec">Final review 2: listening</h2><p class="sub">25 new sentences, shuffled. Listen with no reading. Which grammar did you hear? 🐢 = slow.</p><div class="stage lstage"></div>
      <div class="pl"><p style="margin:0 0 6px"><b>Play all: the book’s example sentences in a row.</b> Repeat each one out loud right after you hear it.</p>
      <label><input type="checkbox" class="pl2" checked> Say each twice</label><label><input type="checkbox" class="plslow"> Slow</label>
      <div class="btns"><button class="pri plgo" type="button">▶ Play all</button><button class="plstop" type="button">■ Stop</button></div><div class="plnow lsent" aria-live="polite"></div></div></section>
    <section id="${key}-quiz"><h2 class="sec">Final review 3: TOPIK-style quiz</h2><p class="sub">Choose what fits in ( ). After you answer, you’ll hear the whole sentence. Options shuffle each time.</p><div class="qs"></div><div class="score">Score: 0 / 0 answered</div></section></main>`;
  const q=s=>root.querySelector(s);
  const tilesHTML=(i,k,sc)=>sc.t.map((t,j)=>`<button type="button" class="tile${t[3]?' glue':''}" data-tile="${i}_${k}_${j}"><span class="p" aria-hidden="true">${t[1]}</span><span class="k">${t[0]}</span><span class="m">${t[2]}</span></button>`).join('');
  const paint=()=>{G.forEach((c,i)=>{const on=done.has(i);card(i).classList.toggle('done',on);q(`[data-j="${i}"]`).classList.toggle('done',on)});
    q('.cnt').textContent=done.size+' / 25 stickers';q('.meter i').style.width=(done.size/25*100)+'%';
    q('.shelf').innerHTML=G.map((c,i)=>`<a href="#${id(i)}" class="${done.has(i)?'got':''}" title="${c.g}">${done.has(i)?S[i].sym:i+n0}</a>`).join('')};
  const markDone=(i,s,celebrate)=>{const first=!J[i].d[s];J[i].d[s]=1;if(s===0&&!gw.has(i)){gw.add(i);store(GWK,gw)}try{window.dispatchEvent(new CustomEvent('topik:gstep',{detail:{key:cfg.key,i,s}}))}catch(e){}if(celebrate&&first){beep(true);burst(card(i).querySelector('.jbody'),S[i].sym)}navPaint(i)};
  const navPaint=i=>{const j=J[i],c=card(i);c.querySelectorAll('.path button').forEach((b,n)=>{b.classList.toggle('cur',n===j.step);b.classList.toggle('ok',!!j.d[n])});
    const nx=c.querySelector('[data-nav=next]'),pv=c.querySelector('[data-nav=prev]');pv.hidden=j.step===0;
    if(j.step===6)nx.hidden=true;else{nx.hidden=false;nx.textContent=j.d[j.step]?'Next →':'Skip →';nx.classList.toggle('pri',!!j.d[j.step])}};
  async function watch(i,k,mode){
    const k2=i+'_'+k,stg=STG[k2],sc=S[i].sc[k];claimStage(stg);stg.reset();const tok=stg.token;
    const tiles=card(i).querySelectorAll(`[data-tile^="${k2}_"]`);tiles.forEach(t=>t.classList.remove('on'));
    if(mode==='full'){play(ap+'e'+i+'_'+sc.ex);for(let j=0;j<sc.t.length;j++){if(tok!==stg.token)return;tiles.forEach((t,n)=>t.classList.toggle('on',n===j));await Promise.all([stg.run(sc.st[j],tok),wait(650)])}}
    else{for(let j=0;j<sc.t.length;j++){if(tok!==stg.token)return;tiles.forEach((t,n)=>t.classList.toggle('on',n===j));await Promise.all([playWait(ap+'c'+k2+'_'+j),stg.run(sc.st[j],tok)]);await wait(350)}}
    if(tok===stg.token){tiles.forEach(t=>t.classList.remove('on'));if(J[i].step===0)markDone(i,0,false);
      /* H5: first watch of this scene → its whole-sentence English opens, static, below the Korean */
      if(!gws.has(k2)){gws.add(k2);store(GWSK,gws);const ms=card(i).querySelectorAll('details.mean');if(ms[k])ms[k].open=true}}
  }
  function renderStep(i){
    const c=G[i],s=S[i],st=J[i].step,body=card(i).querySelector('.jbody');
    const g0=body.querySelector('.game');if(g0&&g0._stop)g0._stop();if(curStage)curStage.token++;
    if(st===0){
      body.innerHTML=`<details class="todo"${J[i].d[0]?'':' open'}><summary>📋 What to do here</summary><ol><li>Tap ▶ Watch word by word. Each picture lights up as you hear its word.</li><li>Say the sentence out loud.</li><li>Read “The story”, then the 🧠 hook.</li><li>Tap Next →.</li></ol></details>`+s.sc.map((sc,k)=>`${sc.lab?`<p class="lab">${sc.lab}</p>`:''}<div class="sbox" data-stage="${i}_${k}"></div>
        <div class="ctl"><button class="pri" type="button" data-watch="${k}">▶ Watch word by word</button><button type="button" data-full="${k}">▶▶ Normal speed</button></div>
        <div class="tiles">${tilesHTML(i,k,sc)}</div>
        <details class="mean"><summary>What does the whole sentence mean?</summary><p style="font-size:18px;margin:4px 0">${c.ex[sc.ex][0].replace(/^[①②]\s*/,'')}</p><div class="en" style="filter:none">${sc.en}</div></details>`).join('')+
        `<h3>The story</h3><div class="story">${s.story}</div><div class="hook">🧠 <b>Memory hook:</b> ${s.hook}</div>`;
      body.querySelectorAll('[data-stage]').forEach(b=>{const k=+b.dataset.stage.split('_')[1];STG[i+'_'+k]=new Stage(b,s.sc[k])});
    }else if(st===1){const GL=(window.GLAD||{})[key];const rungs=GL&&GL[i];
      if(!rungs||!window.LADDER_STEP){body.innerHTML='<p>Ladder coming soon.</p>';markDone(i,1,false)}
      else{const go=()=>{window.LADDER_STEP(body,{title:'Start with a plain sentence. Each step adds ONE new piece, up to a real test question.',rungs,hook:s.hook},{id:key+'g'+i},()=>markDone(i,1,true));body.insertAdjacentHTML('afterbegin','<details class="todo" open><summary>📋 What to do here</summary><ol><li>Tap ▶ Listen and read along.</li><li>Say it out loud.</li><li>Tap 🇬🇧 to check the meaning, read ✨ New here (the <mark>yellow</mark> part is new).</li><li>Answer the ❓ and go to the next step.</li></ol></details>')};
        const src='aud_gl_'+key+'.js';if(window.__glLoaded&&window.__glLoaded[src])go();else{window.__glLoaded=window.__glLoaded||{};const sc=document.createElement('script');sc.src=src;sc.onload=sc.onerror=()=>{window.__glLoaded[src]=1;go()};document.body.appendChild(sc)}}
    }else if(st===2){body.innerHTML='<div class="game"></div>';GAMES[GM[i].k](GM[i],body.querySelector('.game'),()=>markDone(i,2,true))}
    else if(st===3){body.innerHTML=`<p class="chq">Which sentence matches the story you watched?</p><div class="opts">${shuf(s.ch.o.map((o,n)=>n)).map(n=>`<button type="button" data-o="${n}">${s.ch.o[n][0]}</button>`).join('')}</div><div class="why" aria-live="polite"></div>`}
    else if(st===4){const t=s.sc[0].t;body._next=0;
      body.innerHTML=`<p class="chq">Put the word tiles in order to rebuild the sentence. Start with the first word!</p><div class="ans tiles" aria-live="polite"></div><div class="pool tiles">${shuf(t.map((x,n)=>n)).map(n=>`<button type="button" class="tile${t[n][3]?' glue':''}" data-bt="${n}"><span class="p">${t[n][1]}</span><span class="k">${t[n][0]}</span><span class="m">${t[n][2]}</span></button>`).join('')}</div><div class="why"></div>`}
    else if(st===5){const n=L.findIndex(x=>x[2]===i),x=L[n];body._n=n;
      body.innerHTML=`<p class="chq">A NEW sentence. Listen (don’t read!) and catch the grammar.</p><div class="btns" style="justify-content:center"><button class="pri big" type="button" data-a="${ap}l${n}">🔊 Play</button><button class="big" type="button" data-a="${ap}l${n}" data-slow="1">🐢 Slow</button></div>
        <div class="opts" style="margin-top:12px">${shuf([i,...x[3]]).map(o=>`<button type="button" data-c="${o}">${G[o].g}</button>`).join('')}</div><div class="why"></div>`;play(ap+'l'+n)}
    else{const miss=[1,2,3,4,5].filter(n=>!J[i].d[n]);
      if(!done.has(i)&&miss.length){body.innerHTML=`<div class="hook">🏅 <b>Almost!</b> Finish these first, then come back for the sticker:</div><div class="btns">${miss.map(n=>`<button type="button" data-go="${n}">${STEPS[n]}</button>`).join('')}</div>`;return}
      if(!done.has(i)){done.add(i);store(cfg.store,done);paint();window.dayLog&&window.dayLog('g');window.GSRS&&window.GSRS.add(key,i);try{window.dispatchEvent(new CustomEvent('topik:gdone',{detail:{key,i,name:G[i].g}}))}catch(e){}}
      body.innerHTML=`<div class="sticker"><div class="stk-badge">${s.sym}</div><p class="stk-t">Sticker earned: <b>${c.g}</b></p></div>
        <div class="hook">🗣️ <b>Before you look:</b> say out loud (1) what <b>${c.g}</b> means in kid words, and (2) one sentence with it. Then tap to check.</div>
        <details class="test"><summary>👀 Check me</summary><div class="hook">🧠 <b>Remember:</b> ${s.hook}</div><p class="eli5" style="margin-top:8px">${s.eli5}</p>
        <div class="box rule"><strong>How to glue it on</strong>${c.rule}</div><div class="box trap"><strong>TOPIK trap</strong>${c.trap}</div></details>
        <div class="btns"><button type="button" data-again>↺ Play this journey again</button>${i<G.length-1?`<a class="nextcard" href="#${id(i+1)}">Next card: ${G[i+1].g} →</a>`:`<a class="nextcard" href="#${key}-drill">On to the drill →</a>`}</div>`;
      beep(true);burst(body,s.sym)}
  }
  q('.cards').innerHTML=G.map((c,i)=>`<article class="card" id="${id(i)}" data-i="${i}">
    <div class="top"><span class="num">${i+n0}</span><span class="sym" aria-hidden="true">${S[i].sym}</span><h2 class="g">${c.g}</h2><span class="tag">${c.tag}</span></div>
    <p class="eli5"><small>Like you’re 5</small>${S[i].eli5}</p>
    <div class="path" style="grid-template-columns:repeat(7,minmax(0,1fr))">${STEPS.map((t,n)=>`<button type="button" data-go="${n}"><span>${t.split(' ')[0]}</span><small>${t.split(' ').slice(1).join(' ')}</small></button>`).join('')}</div>
    <div class="jbody"></div><div class="jnav"><button type="button" data-nav="prev">← Back</button><button type="button" data-nav="next">Skip →</button></div></article>`).join('');
  q('.jump .row').innerHTML=G.map((c,i)=>`<a href="#${id(i)}" data-j="${i}" title="${c.g}">${i+n0}</a>`).join('')+`<a href="#${key}-drill" class="big">Drill</a><a href="#${key}-listen" class="big">Listen</a><a href="#${key}-quiz" class="big">Quiz</a>`;
  G.forEach((c,i)=>{renderStep(i);navPaint(i)});paint();
  q('.cards').addEventListener('click',e=>{
    const t=e.target,cEl=t.closest('.card');if(!cEl)return;const i=+cEl.dataset.i;let b;
    const go=s=>{J[i].step=s;renderStep(i);navPaint(i)};
    if(b=t.closest('[data-nav]')){const s=J[i].step;go(b.dataset.nav==='next'?Math.min(6,s+1):Math.max(0,s-1));cEl.scrollIntoView({block:'start'});return}
    if(b=t.closest('[data-go]')){go(+b.dataset.go);return}
    if(t.closest('[data-again]')){J[i]={step:0,d:[0,0,0,0,0,0,0]};go(0);return}
    if(b=t.closest('[data-watch]')){watch(i,+b.dataset.watch,'slow');return}
    if(b=t.closest('[data-full]')){watch(i,+b.dataset.full,'full');return}
    if(b=t.closest('[data-tile]')){play(ap+'c'+b.dataset.tile);b.classList.add('on');setTimeout(()=>b.classList.remove('on'),700);return}
    if(b=t.closest('[data-o]')){const o=S[i].ch.o[+b.dataset.o],why=cEl.querySelector('.why');b.classList.add(o[1]?'right':'wrong');
      why.innerHTML=(o[1]?'✅ ':'❌ ')+o[2]+(o[1]?'':' <b>Try another one.</b>');if(o[1])markDone(i,3,true);else{beep(false);shake(why)}return}
    if(b=t.closest('[data-bt]')){const body=cEl.querySelector('.jbody'),n=+b.dataset.bt,tt=S[i].sc[0].t;
      if(n===body._next){play(ap+'c'+i+'_0_'+n);body.querySelector('.ans').appendChild(b);b.disabled=true;body._next++;
        if(body._next===tt.length){const sc=S[i].sc[0];body.querySelector('.why').innerHTML=`✅ Perfect! <span class="say">${G[i].ex[sc.ex][0].replace(/^[①②]\s*/,'')}</span><br><span class="en" style="filter:none">${sc.en}</span>`;setTimeout(()=>play(ap+'e'+i+'_'+sc.ex),700);markDone(i,4,true)}}
      else{beep(false);shake(b);body.querySelector('.why').textContent='Not that one yet. Which word comes next?'}return}
    if(b=t.closest('[data-c]')){const body=cEl.querySelector('.jbody'),x=L[body._n],okk=+b.dataset.c===i;b.classList.add(okk?'right':'wrong');
      body.querySelector('.why').innerHTML=okk?`✅ You heard it! <div class="say">${x[0]}</div><div class="en" style="filter:none">${x[1]}</div>`:'❌ Not that one. Press 🐢 Slow and listen for the grammar again.';
      if(okk){markDone(i,5,true);window.GSRS&&window.GSRS.add(key,i)}else{beep(false);window.GSRS&&window.GSRS.miss(key,i)}return}
  });
  /* drill */
  /* H4: the drill only uses grammar you've watched, and needs at least 2 to compare */
  const elig=()=>G.map((c,i)=>i).filter(i=>gw.has(i)||done.has(i));
  let deck=shuf(elig()),dShown=false,dKnown=0,dStage=null;
  const dPlay=async()=>{if(!dStage)return;claimStage(dStage);dStage.reset();const tok=dStage.token;await wait(300);for(const s of dStage.sc.st){if(tok!==dStage.token)return;await Promise.all([dStage.run(s,tok),wait(700)])}};
  const dRender=()=>{const st=q('.dstage');
    if(elig().length<2){st.innerHTML=`<div class="dans"><p style="font-size:18px;font-weight:700">🔒 Learn it first</p><p>This drill mixes the grammar you’ve already met. Watch at least 2 grammar journeys (▶ Watch word by word), then come back.</p><p class="mini">Ready now: ${elig().length} of ${G.length}</p></div>`;dStage=null;return}
    if(dKnown===0&&!dShown&&deck.length<elig().length)deck=shuf(elig());
    if(!deck.length){st.innerHTML=`<div class="dans"><div class="g">다 했어요! 🎉</div><p>All ${elig().length} remembered. Do it once more later, then again tomorrow morning.</p><button class="pri big" type="button" data-dre>↺ Shuffle and restart</button></div>`;dStage=null;return}
    const i=deck[0],s=S[i],sc=s.sc[0];
    st.innerHTML=`<p class="stat">Cards left: ${deck.length} · Known: ${dKnown}</p><div class="sbox dbox"></div><div class="btns" style="justify-content:center"><button type="button" data-dagain>▶ Watch again</button></div>
      ${dShown?`<div class="dans"><div class="sym">${s.sym}</div><div class="g">${G[i].g}</div><p style="font-size:18px;font-weight:700">${s.eli5}</p><div class="tiles" style="justify-content:center">${tilesHTML(i,0,sc)}</div>${auBtns(ap+'e'+i+'_'+sc.ex)}
      <div class="btns" style="justify-content:center"><button class="pri big" type="button" data-dok>✓ Knew it</button><button class="big" type="button" data-dno>↺ Again</button></div></div>`
      :`<p style="text-align:center;font-weight:700;margin:12px 0 0">Which grammar is this story?</p><div class="btns" style="justify-content:center"><button class="pri big" type="button" data-dflip>Say it out loud, then flip</button></div>`}`;
    dStage=new Stage(st.querySelector('.dbox'),sc);dPlay()};
  q('.dstage').addEventListener('click',e=>{const t=e.target,tl=t.closest('[data-tile]');
    if(tl){play(ap+'c'+tl.dataset.tile);return}
    if(t.closest('[data-dagain]'))dPlay();
    if(t.closest('[data-dflip]')){dShown=true;dRender();play(ap+'e'+deck[0]+'_'+S[deck[0]].sc[0].ex)}
    if(t.closest('[data-dok]')){deck.shift();dKnown++;dShown=false;dRender()}
    if(t.closest('[data-dno]')){const x=deck.shift();deck.splice(Math.min(3,deck.length),0,x);dShown=false;dRender()}
    if(t.closest('[data-dre]')){deck=shuf(elig());dKnown=0;dShown=false;dRender()}});
  /* listening game */
  let lOrder=shuf(L.map((x,i)=>i)),lPos=0,lRight=0,lDone=false,lOpts=[];
  const lRender=()=>{const st=q('.lstage');
    if(lPos>=L.length){st.innerHTML=`<div class="dans"><div class="g">${lRight} / ${L.length}</div><p>${lRight>=L.length-3?'Your ears are ready! 👂✨':'Go again. The second round is always easier.'}</p><button class="pri big" type="button" data-lre>↺ Play again (new order)</button></div>`;return}
    const li=lOrder[lPos],x=L[li];
    if(!lDone){const others=G.map((c,i)=>i).filter(i=>i!==x[2]&&!x[3].includes(i));lOpts=shuf([x[2],...x[3],shuf(others)[0]])}
    st.innerHTML=`<p class="stat">Sentence ${lPos+1} / ${L.length} · Score ${lRight}</p>
      <div class="btns" style="justify-content:center"><button class="pri big" type="button" data-a="${ap}l${li}">🔊 Play</button><button class="big" type="button" data-a="${ap}l${li}" data-slow="1">🐢 Slow</button></div>
      <p style="text-align:center;font-weight:700;margin:14px 0 8px">Which grammar did you hear?</p>
      <div class="opts">${lOpts.map(o=>`<button type="button" data-lo="${o}" class="${lDone?(o===x[2]?'right':(o===lDone.pick?'wrong':'')):''}">${G[o].g}</button>`).join('')}</div>
      ${lDone?`<p class="lsent">${x[0]}</p><div class="en">${x[1]}</div><div class="why">${lDone.pick===x[2]?'Yes! 🎉':'It was '+G[x[2]].g+'. Listen again with 🐢.'} Card #${x[2]+n0}: ${S[x[2]].eli5}</div><div class="btns"><button class="pri big" type="button" data-lnext>Next →</button></div>`:''}`};
  q('.lstage').addEventListener('click',e=>{const t=e.target,b=t.closest('[data-lo]');
    if(b&&!lDone){const pick=+b.dataset.lo;lDone={pick};if(pick===L[lOrder[lPos]][2])lRight++;lRender();return}
    if(t.closest('[data-lnext]')){lPos++;lDone=false;lRender();if(lPos<L.length)play(ap+'l'+lOrder[lPos]);return}
    if(t.closest('[data-lre]')){lOrder=shuf(L.map((x,i)=>i));lPos=0;lRight=0;lDone=false;lRender()}});
  /* play all */
  const PL=[];G.forEach((c,i)=>c.ex.forEach((e,k)=>PL.push([i,k])));let plOn=false;
  const stopMine=()=>{plOn=false;au.onended=null;q('.plnow').innerHTML=''};
  q('.plgo').addEventListener('click',async()=>{if(plStop)plStop();plOn=true;plStop=stopMine;const two=q('.pl2').checked,slow=q('.plslow').checked;
    for(const [i,k] of PL){for(let r=0;r<(two?2:1);r++){if(!plOn)return;
      q('.plnow').innerHTML=`<span class="num">${i+n0}. ${G[i].g}</span><br>${G[i].ex[k][0]}<div class="en">${G[i].ex[k][1]}</div>`;
      await playWait(ap+'e'+i+'_'+k,slow,true);if(!plOn)return;await wait(1800)}}
    if(plOn){q('.plnow').textContent='Finished! 🎉';plOn=false}});
  q('.plstop').addEventListener('click',()=>{au.pause();if(plStop)plStop()});
  /* quiz */
  let right=0,answered=0;
  q('.qs').innerHTML=Q.map((x,i)=>`<div class="qz" data-ans="${x[1][0]}" data-i="${i}"><p class="ko"><span class="num">${i+1}.</span> ${x[0].replace('( )','( <b>&nbsp;?&nbsp;</b> )')}</p><div class="opts">${shuf(x[1]).map(o=>`<button type="button">${o}</button>`).join('')}</div><div class="why" hidden>${x[2]}</div></div>`).join('');
  q('.qs').addEventListener('click',e=>{const b=e.target.closest('.opts button');if(!b)return;const box=b.closest('.qz');if(box.dataset.done)return;box.dataset.done=1;
    const okk=b.textContent===box.dataset.ans;answered++;if(okk)right++;else beep(false);
    box.querySelectorAll('.opts button').forEach(x=>{if(x.textContent===box.dataset.ans)x.classList.add('right')});if(!okk)b.classList.add('wrong');
    const i=+box.dataset.i;box.querySelector('.ko').innerHTML=`<span class="num">${i+1}.</span> `+Q[i][0].replace('( )',`<b>${Q[i][1][0]}</b>`);
    const w=box.querySelector('.why');w.hidden=false;const qe=window.A2&&window.A2.KEN&&window.A2.KEN[Q[i][0]];w.innerHTML=(okk?'✅ ':'❌ ')+w.textContent+(qe?`<br><span class="mini">🇬🇧 ${qe}</span>`:'')+'<br>'+auBtns(ap+'q'+i);play(ap+'q'+i);
    q('.score').textContent=`Score: ${right} / ${answered} answered`+(answered===Q.length?(right>=Q.length-3?' · ready! 🎉':' · review the red ones, then reload to retry'):'')});
  dRender();lRender();
  return B;
}

/* ================= vocab rooms ================= */
const VSTEPS=['👀 Meet','🪜 Ladder','🕵️ Ads','🔗 Match','👂 Ear','🏅 Sticker'];
function makeVocab(root){
  const VR=window.VR,ALL=VR.flatMap(r=>r.p);const KW=[];
  VR.forEach(r=>r.p.forEach(p=>p.k.forEach(k=>{if(!KW.includes(k[0]))KW.push(k[0])})));
  const kwa=w=>'vk'+KW.indexOf(w);
  let done=load('topikVocab');const J=VR.map(()=>({step:0,d:[0,0,0,0,0,0]}));
  const id=r=>`vocab-${VR[r].id}`;const card=r=>$(id(r));
  const markAd=p=>{let s=p.ad[0];const seen=new Set();p.k.forEach(([w])=>{for(const cut of [1,2,0]){const stem=cut?w.slice(0,-cut):w;if(stem.length<2||seen.has(stem))continue;if(s.includes(stem)){s=s.split(stem).join(`<mark>${stem}</mark>`);seen.add(stem);break}}});return s};
  root.innerHTML=`<header class="wrap"><h1>광고 단어: 50 product ads</h1>
    <p class="sub">TOPIK II 읽기 5번 · 제품 광고 Ranking 50, pages 26–28. Head words (the products) + 광고 핵심어 (clue words).</p>
    <div class="how"><p><b>Like you’re 5:</b> a TOPIK ad is a guessing game 🕵️. It NEVER says what it’s selling. It only drops clues: “soft bubbles… your skin gets smooth…” → 비누! Learn the clues for each product and you can solve every 읽기 5번.</p>
    <p><b>Each room:</b> 👀 Meet the products (tap to hear) → 🕵️ Solve real-style ads → 🔗 Match clue to product → 👂 Hear it, find it → 🏅 Sticker. Then the <a href="#vocab-speed">speed round</a> at the bottom mixes all 50.</p>
    <p class="mini">Example from the book (60회 읽기 5번): <b>몸에 좋은 영양소가 가득~ 매일 아침 신선함을 마셔요.</b> → clues 몸에 좋다, 영양소, 마시다 → ③ 우유 🥛</p></div>
    <div class="bar"><div class="meter" aria-label="Room stickers"><i></i></div><span class="cnt"></span></div><div class="shelf rooms"></div></header>
    <nav class="jump" aria-label="Jump to room"><div class="row">${VR.map((r,i)=>`<a href="#${id(i)}" data-j="${i}">${r.e} ${r.ko}</a>`).join('')}<a href="#vocab-speed" class="big">Speed round</a></div></nav>
    <main class="wrap"><div class="cards"></div>
    <section id="vocab-speed"><h2 class="sec">Final review: TOPIK 읽기 5 speed round</h2><p class="sub">15 random ads from all 50 products. Read (or listen), then pick what it’s selling. This is exactly the exam question type.</p><div class="stage sstage"></div>
      <div class="pl"><p style="margin:0 0 6px"><b>Play all 50:</b> each product word, then its clue words. Repeat out loud.</p>
      <div class="btns"><button class="pri vplgo" type="button">▶ Play all words</button><button class="vplstop" type="button">■ Stop</button></div><div class="vplnow lsent" aria-live="polite"></div></div></section></main>`;
  const q=s=>root.querySelector(s);
  const paint=()=>{VR.forEach((r,i)=>{card(i).classList.toggle('done',done.has(i));q(`[data-j="${i}"]`).classList.toggle('done',done.has(i))});
    q('.cnt').textContent=done.size+' / '+VR.length+' rooms';q('.meter i').style.width=(done.size/VR.length*100)+'%';
    q('.shelf').innerHTML=VR.map((r,i)=>`<a href="#${id(i)}" class="${done.has(i)?'got':''}" title="${r.name}">${done.has(i)?r.e:'?'}</a>`).join('')};
  const navPaint=i=>{const j=J[i],c=card(i);c.querySelectorAll('.path button').forEach((b,n)=>{b.classList.toggle('cur',n===j.step);b.classList.toggle('ok',!!j.d[n])});
    const nx=c.querySelector('[data-nav=next]'),pv=c.querySelector('[data-nav=prev]');pv.hidden=j.step===0;
    if(j.step===5)nx.hidden=true;else{nx.hidden=false;nx.textContent=j.d[j.step]?'Next →':'Skip →';nx.classList.toggle('pri',!!j.d[j.step])}};
  const markDone=(i,s,cel)=>{const first=!J[i].d[s];J[i].d[s]=1;if(cel&&first){beep(true);burst(card(i).querySelector('.jbody'),VR[i].e)}navPaint(i)};
  const pcard=p=>`<div class="pcard"><button type="button" class="pw" data-a="vh${p.n}"><span class="pe">${p.e}</span><span class="pk">${p.w}</span><span class="pen">${p.en}</span><span class="pn">#${p.n} 🔊</span></button>
    <div class="tiles clues">${p.k.map((k,j)=>`<button type="button" class="tile${j===p.sig?' glue':''}" data-a="${kwa(k[0])}"><span class="p">${k[1]}</span><span class="k">${k[0]}</span><span class="m">${k[2]}</span></button>`).join('')}</div>
    <div class="adbox"><span class="adlab">📢 광고</span><p class="adko">${markAd(p)}</p>${auBtns('va'+p.n)}<div class="en">${p.ad[1]}</div></div></div>`;
  // quiz-of-items helper: items=[{prompt html, audio, answer idx, opts:[{html, ok}]}]
  const qset=(box,title,items,pass,win,big)=>{let n=0,score=0,first=true;
    box.innerHTML=`<p class="goal">${title}</p><p class="cnt"></p><div class="itm"></div><div class="opts ${big?'pics':''}"></div><div class="fb"></div><div class="btns"><button class="pri" type="button" data-nx hidden>Next →</button></div>`;
    const show=()=>{const it=items[n];first=true;box.querySelector('.cnt').textContent=`${n+1} / ${items.length} · ✅ ${score}`;box.querySelector('.itm').innerHTML=it.prompt;
      box.querySelector('.opts').innerHTML=it.opts.map((o,k)=>`<button type="button" data-k="${k}">${o.html}</button>`).join('');box.querySelector('[data-nx]').hidden=true;fb(box,'',true);if(it.audio)play(it.audio);
      box.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const o=it.opts[+b.dataset.k];if(o.ok){b.classList.add('right');if(first)score++;beep(true);box.querySelectorAll('.opts button').forEach(x=>x.disabled=true);fb(box,'✅ '+(it.yes||''),true);if(it.after)play(it.after);const nx=box.querySelector('[data-nx]');nx.hidden=false;nx.textContent=n+1<items.length?'Next →':'See result →'}else{first=false;b.classList.add('wrong');fb(box,'❌ '+(it.no||'Try again!'),false)}})};
    box.querySelector('[data-nx]').onclick=()=>{n++;if(n<items.length)return show();const ok=score>=pass;box.querySelector('.itm').innerHTML=`<div class="ko">${ok?'🎉':'😅'} ${score} / ${items.length}</div>`;box.querySelector('.opts').innerHTML='';box.querySelector('[data-nx]').hidden=true;box.querySelector('.cnt').textContent='Done';
      if(ok){fb(box,'✅ Solved!',true);if(win)win()}else{fb(box,`Need ${pass}+ on the first try. <button type="button" class="retry">↺ Try again</button>`,false);box.querySelector('.retry').onclick=()=>qset(box,title,shuf(items),pass,win,big)}};
    show()};
  const optsFor=(p,pool,k)=>shuf([p,...shuf(pool.filter(x=>x!==p)).slice(0,k-1)]);
  function renderStep(i){
    const R=VR[i],st=J[i].step,body=card(i).querySelector('.jbody');
    if(st===0){body.innerHTML=`<p class="chq">Tap each product to hear its name, and tap each clue to hear it. The yellow clue is the strongest one 🔑.</p><div class="twins">👯 <b>Don’t mix up:</b> ${R.twins}</div><div class="pgrid">${R.p.map(pcard).join('')}</div>`;markDone(i,0,false)}
    else if(st===1){const L=(window.VLAD||[])[i];if(!L||!window.LADDER_STEP){body.innerHTML='<p>Ladder coming soon.</p>';markDone(i,1,false)}
      else{const go=()=>{window.LADDER_STEP(body,{title:'One word → its clue → real ads → a test question.',rungs:L.rungs,hook:L.hook},{id:L.id},()=>markDone(i,1,true));body.insertAdjacentHTML('afterbegin','<details class="todo" open><summary>📋 What to do here</summary><ol><li>Tap ▶ Listen and read along.</li><li>Say it out loud.</li><li>Tap 🇬🇧 to check the meaning.</li><li>Answer the ❓ and go to the next step.</li></ol></details>')};
        const src='aud_gl_vocab.js';if(window.__glLoaded&&window.__glLoaded[src])go();else{window.__glLoaded=window.__glLoaded||{};const sc=document.createElement('script');sc.src=src;sc.onload=sc.onerror=()=>{window.__glLoaded[src]=1;go()};document.body.appendChild(sc)}}}
    else if(st===2){body.innerHTML='<div class="game"></div>';const pool=R.p.length>=4?R.p:R.p.concat(shuf(ALL.filter(x=>!R.p.includes(x))).slice(0,4-R.p.length));
      qset(body.querySelector('.game'),'🕵️ Read the ad (it plays out loud too). What is it selling? Tap the product.',shuf(R.p).map(p=>({prompt:`<div class="adko big">${markAd(p).replace(/<\/?mark>/g,'')}</div><div class="btns" style="justify-content:center">${auBtns('va'+p.n)}</div>`,audio:'va'+p.n,
        opts:optsFor(p,pool,4).map(o=>({html:`${o.e} ${o.w}`,ok:o===p})),yes:`${p.w} (${p.en})! The clues: ${p.k.map(k=>k[0]).join(', ')}`,no:`Look for the clue 🔑 <b>${p.k[p.sig][0]}</b>.`,after:'vh'+p.n})),R.p.length-1,()=>markDone(i,2,true))}
    else if(st===3){body.innerHTML='<div class="game"></div>';
      GAMES.match({goal:'🔗 Tap a clue on the left, then the product it belongs to. (Tapping a clue reads it out loud.)',pairs:R.p.map(p=>[`${p.k[p.sig][1]} ${p.k[p.sig][0]}`,`${p.e} ${p.w}`,`${p.k[p.sig][0]} (${p.k[p.sig][2]}) → <b>${p.w}</b> ${p.e}`]),say:n=>kwa(R.p[n].k[R.p[n].sig][0])},body.querySelector('.game'),()=>markDone(i,3,true))}
    else if(st===4){body.innerHTML='<div class="game"></div>';
      const items=[...shuf(R.p).map(p=>({prompt:`<div class="ko">👂 Which one is this?</div><div class="btns" style="justify-content:center"><button class="pri big" type="button" data-a="vh${p.n}">🔊 Play again</button></div>`,audio:'vh'+p.n,opts:shuf(R.p).map(o=>({html:`<span class="bigp">${o.e}</span>`,ok:o===p})),yes:`${p.w} = ${p.en}`,no:'Listen again 🔊'})),
        ...shuf(R.p).map(p=>{const k=p.k[p.sig];return{prompt:`<div class="ko">👂 This is a CLUE word. Which product?</div><div class="btns" style="justify-content:center"><button class="pri big" type="button" data-a="${kwa(k[0])}">🔊 Play again</button></div>`,audio:kwa(k[0]),opts:shuf(R.p).map(o=>({html:`<span class="bigp">${o.e}</span>`,ok:o===p})),yes:`${k[0]} (${k[2]}) → ${p.w}`,no:'Listen again 🔊'}})];
      qset(body.querySelector('.game'),'👂 No reading! Hear it, then tap the picture. First the product names, then their clue words.',items,items.length-2,()=>markDone(i,4,true),true)}
    else{if(!done.has(i)){done.add(i);store('topikVocab',done);paint()}
      body.innerHTML=`<div class="sticker"><div class="stk-badge">${R.e}</div><p class="stk-t">Room sticker: <b>${R.ko} ${R.name}</b></p></div>
        <div class="recap">${R.p.map(p=>`<button type="button" class="rc" data-a="vh${p.n}">${p.e} <b>${p.w}</b> ← ${p.k.map(k=>k[0]).join(' · ')}</button>`).join('')}</div>
        <div class="twins">👯 ${R.twins}</div>
        <div class="btns"><button type="button" data-again>↺ Play this room again</button>${i<VR.length-1?`<a class="nextcard" href="#${id(i+1)}">Next room: ${VR[i+1].e} ${VR[i+1].ko} →</a>`:'<a class="nextcard" href="#vocab-speed">On to the speed round →</a>'}</div>`;
      beep(true);burst(body,R.e)}
  }
  q('.cards').innerHTML=VR.map((R,i)=>`<article class="card" id="${id(i)}" data-i="${i}"><div class="top"><span class="sym">${R.e}</span><h2 class="g">${R.ko}</h2><span class="tag">${R.name} · ${R.p.length} products</span></div>
    <p class="eli5"><small>In this room</small>${R.p.map(p=>`${p.e} ${p.w}`).join(' · ')}</p>
    <div class="path">${VSTEPS.map((t,n)=>`<button type="button" data-go="${n}"><span>${t.split(' ')[0]}</span><small>${t.split(' ').slice(1).join(' ')}</small></button>`).join('')}</div>
    <div class="jbody"></div><div class="jnav"><button type="button" data-nav="prev">← Back</button><button type="button" data-nav="next">Skip →</button></div></article>`).join('');
  VR.forEach((r,i)=>{renderStep(i);navPaint(i)});paint();
  q('.cards').addEventListener('click',e=>{const t=e.target,c=t.closest('.card');if(!c)return;const i=+c.dataset.i;let b;
    const go=s=>{J[i].step=s;renderStep(i);navPaint(i)};
    if(b=t.closest('[data-nav]')){const s=J[i].step;go(b.dataset.nav==='next'?Math.min(5,s+1):Math.max(0,s-1));c.scrollIntoView({block:'start'});return}
    if(b=t.closest('[data-go]')){go(+b.dataset.go);return}
    if(t.closest('[data-again]')){J[i]={step:0,d:[0,0,0,0,0]};go(0)}});
  // speed round
  const sp=()=>{const pick=shuf(ALL).slice(0,15);
    qset(q('.sstage'),'📢 What is this ad selling? (TOPIK 읽기 5 style)',pick.map(p=>({prompt:`<div class="adko big">${p.ad[0]}</div><div class="btns" style="justify-content:center">${auBtns('va'+p.n)}</div>`,audio:null,
      opts:optsFor(p,ALL,4).map(o=>({html:`${o.e} ${o.w}`,ok:o===p})),yes:`${p.w} (${p.en}). Clues: ${p.k.map(k=>k[0]).join(', ')}`,no:`Look for 🔑 <b>${p.k[p.sig][0]}</b>.`,after:'vh'+p.n})),13,null)};
  sp();
  let vOn=false;const vStop=()=>{vOn=false;au.onended=null;q('.vplnow').innerHTML=''};
  q('.vplgo').addEventListener('click',async()=>{if(plStop)plStop();vOn=true;plStop=vStop;
    for(const p of ALL.slice().sort((a,b)=>a.n-b.n)){if(!vOn)return;q('.vplnow').innerHTML=`<span class="num">#${p.n}</span> ${p.e} <b>${p.w}</b> <span class="m">(${p.en})</span>`;await playWait('vh'+p.n,false,true);await wait(900);
      for(const k of p.k){if(!vOn)return;q('.vplnow').innerHTML=`<span class="num">#${p.n} ${p.e} ${p.w}</span><br>${k[1]} <b>${k[0]}</b> <span class="m">${k[2]}</span>`;await playWait(kwa(k[0]),false,true);await wait(700)}
      await wait(600)}
    if(vOn){q('.vplnow').textContent='Finished all 50! 🎉';vOn=false}});
  q('.vplstop').addEventListener('click',()=>{au.pause();if(plStop)plStop()});
}

/* ================= router ================= */
const SECTIONS={
  b1:()=>makeBook({key:'b1',store:'topikG125',G:window.G,S:window.S,GM:window.GM,L:window.L,Q:window.Q,ap:'',n0:1,root:$('b1'),title:'연결어미 1–25: 25 little journeys',sub:'TOPIK II 합격 레시피 · 연결어미 Ranking 1–25, pages 15–16. Every grammar is a 7-stop journey with 민수 🧑. Finish one and you win its sticker.'}),
  b2:()=>makeBook({key:'b2',store:'topikG2650',G:window.G2,S:window.S2,GM:window.GM2,L:window.L2,Q:window.Q2,ap:'b',n0:26,root:$('b2'),title:'More grammar 26–50',sub:'TOPIK II 합격 레시피 · 연결어미 Ranking 26–30 + 종결어미 Ranking 1–20, pages 16–17. Same journeys, same 민수 🧑.'}),
  vocab:()=>makeVocab($('vocab'))};
const built={},BUNDLE={b1:'aud_b1.js',b2:'aud_b2.js',vocab:'aud_v.js'},loaded={};
const loadSounds=sec=>loaded[sec]||(loaded[sec]=new Promise(res=>{const n=$('sndnote');n.hidden=false;const s=document.createElement('script');s.src=BUNDLE[sec];s.onload=s.onerror=()=>{n.hidden=true;res()};document.body.appendChild(s)}));
window.TK={$,shuf,wait,play,playWait,auBtns,beep,burst,shake,fb,GAMES,load,store,au,setStop};
const EX=window.EXTRA||{},ALLSEC=['home','review','gym','learn','tests','clips','words','mockF','l3','l4','l5','l6','mock3','mock4','mock5','mock6','b1','b2','vocab'];let curSec=null;
const route=()=>{const h=decodeURIComponent(location.hash.slice(1));const sec=ALLSEC.find(s=>h===s||h.startsWith(s+'-'))||'home';
  if(curSec&&curSec!==sec&&EX[curSec]&&EX[curSec].leave)EX[curSec].leave();const was=curSec;curSec=sec;
  ['enbtn'].forEach(id=>{const b=$(id);if(b)b.hidden=!['b1','b2','vocab'].includes(sec)});
  for(const s of ALLSEC){$(s).hidden=s!==sec;const t=document.querySelector(`.tabs a[href="#${s}"]`);if(t)t.classList.toggle('on',s===sec||(s==='mock3'&&/^mock[456F]$/.test(sec)))}
  if(EX[sec]){if(plStop)plStop();au.pause();if(EX[sec].rebuild||!built[sec]){built[sec]=1;EX[sec].build($(sec),h)}else if(was!==sec&&EX[sec].enter)EX[sec].enter();window.scrollTo(0,0);return}
  if(!built[sec]){built[sec]=1;SECTIONS[sec]()}
  loadSounds(sec);
  if(h&&h!==sec){const el=document.getElementById(h);if(el)setTimeout(()=>el.scrollIntoView({block:'start'}),30)}else window.scrollTo(0,0)};
window.addEventListener('hashchange',route);route();
})();
