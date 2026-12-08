/* ===== UI round A (all 4 critics agreed): Today restructure + settings sheet (A9, A11, A12), empty states (A18),
   tests hub (A19), gloss popup (A20), grammar chips (A22), step rail auto-scroll (A17) ===== */
(()=>{
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}};
const $=id=>document.getElementById(id),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hash=()=>decodeURIComponent(location.hash.slice(1))||'home';
const A=()=>window.L3API;
const RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);

/* ---------- ⚙️ bottom sheet ---------- */
let sheet=null;
function ensureSheet(){if(sheet)return sheet;sheet=document.createElement('div');sheet.id='fxsheet';sheet.hidden=true;
  sheet.innerHTML=`<div class="shbg"></div><div class="shp" role="dialog" aria-label="Settings and guide"><button type="button" class="shh" aria-label="Close"></button><div class="shin"><div class="shtools"></div><div class="shmv"></div><div class="shguide"></div></div></div>`;
  document.body.appendChild(sheet);const close=()=>{sheet.classList.remove('open');setTimeout(()=>{sheet.hidden=true},RM()?0:220)};
  sheet.querySelector('.shbg').onclick=close;sheet.querySelector('.shh').onclick=close;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)close()});sheet._close=close;return sheet}
function tools(){const s=ensureSheet(),box=s.querySelector('.shtools');const bs=[...document.querySelectorAll('.topbar .tools button')].filter(b=>!b.classList.contains('gear')&&b.id!=='sndb');
  box.innerHTML=`<p class="shlab">Quick switches</p><div class="shrow">${bs.map((b,i)=>`<button type="button" data-px="${i}">${esc(b.textContent.trim())}</button>`).join('')}</div>`;
  box.querySelectorAll('[data-px]').forEach(p=>p.onclick=()=>{const b=bs[+p.dataset.px];b.click();setTimeout(()=>{p.textContent=b.textContent.trim()},60);if(b.id==='twbtn')s._close()})}
function open(part){const s=ensureSheet();
  if(part==='guide'&&!s.querySelector('.shguide').children.length){location.hash='#home';setTimeout(()=>open('guide'),600);return}
  document.querySelectorAll('.sov:not(.ob)').forEach(o=>o.remove());tools();s.hidden=false;requestAnimationFrame(()=>s.classList.add('open'));
  if(part==='guide'){const g=s.querySelector('.shguide');setTimeout(()=>g.scrollIntoView({block:'start'}),RM()?0:200)}}
window.SHEET={open,close:()=>sheet&&sheet._close()};
function hookGear(){const g=document.querySelector('.topbar .gear');if(g&&!g._ui){g._ui=1;g.onclick=e=>{e.preventDefault();document.body.classList.remove('toolsopen');open()}}}

/* ---------- Today ---------- */
function today(){const root=$('home');if(!root||root.hidden)return;const main=root.querySelector('main');const M=window.TODAY&&window.TODAY();if(!main||!M)return;hookGear();
  // A12: drop the explainer, goal chooser under the steps, settings/habits/guide into the sheet, "How this works" row
  root.querySelectorAll('.tlh').forEach(h=>{const p=h.nextElementSibling;if(p&&p.matches('p.mini')&&/goes through these in order/.test(p.textContent))p.remove()});
  const tl=main.querySelector('.tklist'),eg=$('eng-goal');if(tl&&eg&&eg.previousElementSibling!==tl)tl.after(eg);
  const s=ensureSheet(),mv=s.querySelector('.shmv'),gd=s.querySelector('.shguide');
  const hab=main.querySelector('.habits'),set=main.querySelector('details.settings');
  if(hab||set){const o1=!!mv.querySelector('.habits[open]'),o2=!!mv.querySelector('details.settings[open]');mv.innerHTML='';if(hab){hab.open=o1;mv.appendChild(hab)}if(set){set.open=o2;mv.appendChild(set)}}
  const gh=[...main.querySelectorAll('h3.tlh')].find(h=>/Guide/.test(h.textContent));
  if(gh){gd.innerHTML='';const parts=[];let n=gh;while(n){parts.push(n);n=n.nextElementSibling}parts.forEach(x=>gd.appendChild(x))}
  if(!main.querySelector('.howrow')){main.insertAdjacentHTML('beforeend',`<button type="button" class="howrow">❓ How this works <span>tap a word · 🇬🇧 lines · the daily session</span></button><button type="button" class="howrow guiderow">📖 Guide <span>test-day playbook · 12-week plan · which question is which</span></button>`);
    main.querySelector('.howrow').onclick=()=>window.ONBOARD&&window.ONBOARD(true);main.querySelector('.guiderow').onclick=()=>open('guide')}
  // A11: checkpoint card
  const cpq=main.querySelector('.cpq');
  main.querySelectorAll('.tklist .tk').forEach(li=>{const a=li.querySelector('[data-task]');const isCp=(a&&/^cp/.test(a.dataset.task))||li.querySelector('.cpin,.cpdone');if(!isCp)return;li.classList.add('cpk');
    if(!li.querySelector('.cptag'))li.insertAdjacentHTML('afterbegin',`<span class="cptag">WEEK ${M.wk} CHECKPOINT</span>`);
    if(cpq&&!li.classList.contains('tdone')){li.appendChild(cpq);cpq.classList.add('incard');const b=cpq.querySelector('.cptoday');if(b)b.textContent='📌 Do it today'}});
  // A9 + B7: "THIS WEEK" card directly under the hero: score bar to 150, then the week cells
  const hero=root.querySelector('.hero');if(hero){let tw=root.querySelector('.thisweek');if(!tw){tw=document.createElement('section');tw.className='card thisweek';tw.innerHTML='<h3 class="tlh">This week</h3>';hero.after(tw)}
    const hs=hero.querySelector('.hscore');if(hs){const old=tw.querySelector('.hscore');old&&old.remove();tw.appendChild(hs)}
    if(window.RAMP){let wl=tw.querySelector('.wlines');if(!wl){wl=document.createElement('div');wl.className='wlines';tw.appendChild(wl)}wl.innerHTML=window.RAMP.weekLines(M).map(x=>`<p class="mini">${x}</p>`).join('')}
    if(!tw.querySelector('.wkstrip')){const cells=weekCells(M);if(cells.length){tw.insertAdjacentHTML('beforeend',`<div class="wkstrip" role="list" aria-label="This week">${cells.map(c=>`<a role="listitem" class="wkc ${c.done?'on':''}" href="${c.href}" ${c.jump?'data-jump="1"':''}><span class="wkv">${c.ic&&window.ICON?`<span class="wki icot t-${c.t}">${window.ICON(c.ic)}</span>`:''}${c.v}</span><span class="wkl">${c.l}</span></a>`).join('')}</div>`);
      tw.querySelectorAll('.wkc[data-jump]').forEach(a=>a.onclick=e=>{e.preventDefault();const c=main.querySelector('.tk.cpk');c&&c.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'})})}}}
  // B5: timer button on official-paper checkpoint cards
  main.querySelectorAll('.tk.cpk').forEach(li=>{const k=(li.querySelector('[data-k]')||{}).dataset;const key=k&&k.k;if(!key||!TIMERS[key]||li.querySelector('.cptimer')||li.classList.contains('tdone'))return;
    const b=document.createElement('button');b.type='button';b.className='cptimer';b.textContent='⏱ Start timer';const row=li.querySelector('.btns');(row||li).insertAdjacentElement(row?'afterbegin':'beforeend',b);b.onclick=()=>timer(key,li)})}
function weekLogs(M,k){const L=window.logAll?window.logAll():LS.get('topikLog',{}),dow=M.day%7;let n=0;for(let i=0;i<=dow;i++){const d=new Date();d.setDate(d.getDate()-i);const key=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();n+=(L[key]||{})[k]||0}return n}
function weekCells(M){const c=[];const neon=document.documentElement.classList.contains('neon');const heard=window.FX&&window.FX.heardWeek?Math.round(window.FX.heardWeek()):0;
  c.push({v:(neon?'':'👂 ')+heard,ic:neon&&'ear',t:'c',l:'/ 210 min',done:heard>=210,href:'#gym-play'});
  const WW=LS.get('topikWW',{});
  if(M.wk>=4)c.push({v:'53',ic:neon&&'write',t:'m',l:WW.w53===M.wk?'✓ done':'essay',done:WW.w53===M.wk,href:'#l3-w53'});
  if(M.wk>=7)c.push({v:'54',ic:neon&&'write',t:'m',l:WW.w54===M.wk?'✓ done':'essay',done:WW.w54===M.wk,href:'#l6-e54'});
  if(M.wk>=2&&M.wk<4){const n=weekLogs(M,'w');c.push({v:neon?'':'✍️',ic:neon&&'write',t:'m',l:n?'✓ writing':'writing',done:n>0,href:'#l3-w51'})}
  if(M.cps&&M.cps.length){const open=M.cpOpen.length;c.push({v:neon?'':'📌',ic:neon&&'checkpoint',t:'y',l:open?'checkpoint':'✓ checkpoint',done:!open,href:'#home',jump:1})}
  return c}

/* ---------- B5 checkpoint timer: plain paper, no effects, one soft end tone ---------- */
const FULL=[['1교시 · 듣기 (listening)',60],['1교시 · 쓰기 (writing)',50],['2교시 · 읽기 (reading)',70]];
const TIMERS={'1_0':{n:'Official 64회 · baseline 듣기+읽기 1–20',s:[['듣기 1–20',24],['읽기 1–20',22,'22 min = target pace · the real test’s pace is 28']]},
 '2_0':{n:'Official 35회 · 듣기 1–20',s:[['듣기 1–20',24]]},'3_0':{n:'Official 36회 · 듣기 1–20',s:[['듣기 1–20',24]]},'4_0':{n:'Official 37회 · 듣기 1–20',s:[['듣기 1–20',24]]},'5_0':{n:'Official 41회 · 듣기 1–20',s:[['듣기 1–20',24]]},
 '6_0':{n:'Official 83회 · full paper',s:FULL},'7_0':{n:'Official 47회 · 듣기 1–30',s:[['듣기 1–30',36]]},'8_0':{n:'Official 102회 · 듣기 1–30',s:[['듣기 1–30',36]]},
 '9_0':{n:'Official 35회 · 듣기 21–30',s:[['듣기 21–30',12]]},'10_0':{n:'Official 36회 · 듣기 21–30',s:[['듣기 21–30',12]]},'11_0':{n:'Official 91회 · full paper',s:FULL},'12_1':{n:'Official 96회 · full paper',s:FULL}};
function timer(key,li){const T0=TIMERS[key];let k=0,left=T0.s[0][1]*60,iv=null;document.body.classList.add('timing');
  const ov=document.createElement('div');ov.className='cptmr';ov.setAttribute('role','dialog');document.body.appendChild(ov);
  const fmt=x=>Math.floor(x/60)+':'+String(x%60).padStart(2,'0');
  const close=()=>{clearInterval(iv);ov.remove();document.body.classList.remove('timing');const inp=li&&li.querySelector('.cpin');if(inp){inp.scrollIntoView({block:'center'});setTimeout(()=>inp.focus(),300)}else{const d=li&&li.querySelector('.cpdone');d&&d.scrollIntoView({block:'center'})}};
  const tone=()=>{try{const c=new (window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=660;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.12,c.currentTime+.05);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+1.2);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+1.3)}catch(e){}};
  const draw=()=>{const sec=T0.s[k];ov.innerHTML=`<div class="tin"><p class="tpn">${esc(T0.n)}</p><p class="tsn">Section ${k+1} of ${T0.s.length}: <b>${esc(sec[0])}</b></p><p class="tclk" aria-live="off">${fmt(left)}</p>${sec[2]?`<p class="tnote">${esc(sec[2])}</p>`:''}
    <div class="tbt">${k+1<T0.s.length?'<button type="button" class="tnx">Next section ›</button>':'<button type="button" class="tnx">Finish → enter score</button>'}<button type="button" class="tps" disabled>Pause</button></div><p class="tnote">The real test has no pause. Mark answers as you go.</p><button type="button" class="tcx">Cancel</button></div>`;
    ov.querySelector('.tnx').onclick=()=>{if(k+1<T0.s.length){k++;left=T0.s[k][1]*60;draw()}else close()};ov.querySelector('.tcx').onclick=()=>{clearInterval(iv);ov.remove();document.body.classList.remove('timing')}};
  draw();iv=setInterval(()=>{left--;const c=ov.querySelector('.tclk');if(c)c.textContent=fmt(Math.max(0,left));if(left===0){tone();const b=ov.querySelector('.tnx');if(b)b.classList.add('due')}if(left<-3600)clearInterval(iv)},1000)}
window.CPTIMER=timer;

/* ---------- A18 empty states, A19 tests hub, A22 grammar chips, A17 rail ---------- */
function route(){const h=hash(),sec=h.split('-')[0];const root=$(sec);if(!root||root.hidden)return;
  if(sec==='review'){const g=root.querySelector('main .card .game');if(g&&!g.children.length&&root.querySelector('.gsbox,.qqbox,.wqbox')){g.closest('.card').hidden=true}else if(g&&!g.children.length&&!root.querySelector('.gsbox,.qqbox,.wqbox')){const card=g.closest('.card');const S=LS.get('topikSession',null);
    card.classList.add('empty');card.innerHTML=`<div class="emp">${window.FXMASCOT?window.FXMASCOT('sleep'):'😴'}<h3>All clear.</h3><p>Misses land here and come back right before you'd forget them. Next check-in: tomorrow.</p><a class="startbtn" href="#home">${S?'↩ Back to the session':'Back to Today'}</a></div>`;const nb=root.querySelector('main>.btns');nb&&nb.remove()}}
  if(sec==='learn'){root.querySelectorAll('.hub').forEach(hb=>{const pn=hb.querySelector('.pn');if(!pn||!/^0\//.test(pn.textContent))return;const f=hb.getAttribute('href')==='#b1'?'Start: -다가 →':'Start here →';const pr=hb.querySelector('.prow');if(pr)pr.outerHTML=`<span class="startl">${f}</span>`})}
  if(sec==='tests'){const M=window.TODAY&&window.TODAY();if(!M)return;const tk=LS.get('topikMocksTaken',[]).map(String),MK=LS.get('topikMockScore',{});const due={3:5,4:9,F:12};
    root.querySelectorAll('.hub').forEach(hb=>{const m=(hb.getAttribute('href')||'').match(/#mock(\w+)/);if(!m)return;const k=m[1],w=due[k];const tag=hb.querySelector('.htag');
      if(tk.includes(k)){const sc=MK[k];if(tag)tag.textContent=sc&&sc.lr!=null?`✓ ${sc.lr} pts`:sc&&sc.total!=null?`✓ ${sc.total}/300`:'✓ taken'}
      else if(w&&M.wk>=w){hb.classList.add('due');if(tag){tag.textContent=M.wk===w?'THIS WEEK':'OVERDUE';tag.classList.add('now')}}});
    if(!root.querySelector('.offl')){const MS=LS.get('topikMS',{});const rows=Object.keys(TIMERS).map(k=>{const w=+k.split('_')[0],v=MS[k]||{};const done=v.score!=null||v.done;return `<li><button type="button" class="offr ${done?'on':''} ${w===M.wk?'now':''}" data-w="${w}"><span class="ow">W${w}</span><span class="on">${esc(TIMERS[k].n.replace(/^Official /,''))}</span><span class="os">${v.score!=null?'✓ '+v.score:v.done?'✓ done':w===M.wk?'this week':'week '+w}</span></button></li>`}).join('');
      const m=root.querySelector('main');m&&m.insertAdjacentHTML('beforeend',`<h3 class="tlh">📌 Official papers</h3><ul class="offl">${rows}</ul>`);root.querySelectorAll('.offr').forEach(b=>b.onclick=()=>{const w=+b.dataset.w;if(w===M.wk){location.hash='#home';setTimeout(()=>{const c=document.querySelector('#home .tk.cpk');c&&c.scrollIntoView({block:'center'})},500)}else if(window.ENGAGE)window.ENGAGE.toast(w<M.wk?`Week ${w}’s checkpoint: ${b.classList.contains('on')?'done ✓':'no score recorded'}.`:`This paper is your week-${w} checkpoint. It shows up on Today that week.`)})}
    if(!root.querySelector('.guiderow')){const m=root.querySelector('main');m&&m.insertAdjacentHTML('beforeend',`<button type="button" class="howrow guiderow">📖 Guide <span>test-day playbook · 12-week plan · which question is which</span></button>`);const b=root.querySelector('.guiderow');if(b)b.onclick=()=>open('guide')}}
  // A22: grammar chips "행동 전환: 의지 · 의외 — switching"
  root.querySelectorAll('.chips span,.tags span,.gtag,.kw,.top>.tag,span.tag').forEach(c=>{if(c.dataset.k2||!/—/.test(c.textContent))return;const [ko,en]=c.innerHTML.split('—');if(/[가-힣]/.test(ko)){c.innerHTML=`<b class="k2">${ko.trim()}</b> <span class="e2">— ${en.trim()}</span>`;c.dataset.k2=1}});
  const cur=root.querySelector('.path .cur');if(cur)cur.scrollIntoView({inline:'center',block:'nearest'})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.path button');if(b)setTimeout(()=>{const c=b.closest('.path').querySelector('.cur')||b;c.scrollIntoView({inline:'center',block:'nearest',behavior:RM()?'auto':'smooth'})},60)});

/* ---------- A20 gloss popup: word, then meaning, then breakdown ---------- */
function glfix(){const p=$('glpop');if(!p||p.hidden||p._fx===p.innerHTML)return;p.querySelectorAll(':scope>div:not(.ggm):not(.gph)').forEach(d=>{const b=d.querySelector('b');if(!b||d.dataset.fx)return;d.dataset.fx=1;const rest=d.innerHTML.slice(d.innerHTML.indexOf('</b>')+4).replace(/^\s*=\s*/,'');const [m,...br]=rest.split(' · ');
  d.innerHTML=`<b class="gw">${b.innerHTML}</b><span class="gm">${m}</span>${br.length?`<span class="gd">${br.join(' · ')}</span>`:''}`});p._fx=p.innerHTML}
new MutationObserver(()=>glfix()).observe(document.body,{childList:true,subtree:false});
document.addEventListener('click',()=>setTimeout(glfix,0),true);

window.UI={today,route,open};
/* overlays never outlive the screen they belong to, and never sit over timed paper */
window.addEventListener('hashchange',()=>{document.querySelectorAll('.sov:not(.ob),.fxcrt').forEach(o=>o.remove());const g=document.getElementById('glpop');if(g)g.hidden=true;if(window.SHEET)window.SHEET.close()});
window.addEventListener('hashchange',()=>setTimeout(()=>{hookGear();route()},260));
setTimeout(()=>{hookGear();route()},400);
})();
