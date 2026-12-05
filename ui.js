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
  tools();s.hidden=false;requestAnimationFrame(()=>s.classList.add('open'));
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
  // A9: this-week strip in the hero
  const hero=root.querySelector('.hero');if(hero&&!hero.querySelector('.wkstrip')){const cells=weekCells(M);if(cells.length){const at=hero.querySelector('.hscore')||hero.querySelector('.startbtn,.hs2');
    const html=`<div class="wkstrip" role="list" aria-label="This week">${cells.map(c=>`<a role="listitem" class="wkc ${c.done?'on':''}" href="${c.href}" ${c.jump?'data-jump="1"':''}><span class="wkv">${c.v}</span><span class="wkl">${c.l}</span></a>`).join('')}</div>`;
    if(at)at.insertAdjacentHTML('afterend',html);hero.querySelectorAll('.wkc[data-jump]').forEach(a=>a.onclick=e=>{e.preventDefault();const c=main.querySelector('.tk.cpk');c&&c.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'})})}}}
function weekLogs(M,k){const L=LS.get('topikLog',{}),dow=M.day%7;let n=0;for(let i=0;i<=dow;i++){const d=new Date();d.setDate(d.getDate()-i);const key=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();n+=(L[key]||{})[k]||0}return n}
function weekCells(M){const c=[];const heard=window.FX&&window.FX.heardWeek?Math.round(window.FX.heardWeek()):0;
  c.push({v:`👂 ${heard}`,l:'/ 210 min',done:heard>=210,href:'#gym-play'});
  const WW=LS.get('topikWW',{});
  if(M.wk>=4)c.push({v:'53',l:WW.w53===M.wk?'✓ done':'essay',done:WW.w53===M.wk,href:'#l3-w53'});
  if(M.wk>=7)c.push({v:'54',l:WW.w54===M.wk?'✓ done':'essay',done:WW.w54===M.wk,href:'#l6-e54'});
  if(M.wk<4){const n=weekLogs(M,'w');c.push({v:'✍️',l:n?'✓ writing':'writing',done:n>0,href:'#l3-w51'})}
  if(M.cps&&M.cps.length){const open=M.cpOpen.length;c.push({v:'📌',l:open?'checkpoint':'✓ checkpoint',done:!open,href:'#home',jump:1})}
  return c}

/* ---------- A18 empty states, A19 tests hub, A22 grammar chips, A17 rail ---------- */
function route(){const h=hash(),sec=h.split('-')[0];const root=$(sec);if(!root||root.hidden)return;
  if(sec==='review'){const g=root.querySelector('main .card .game');if(g&&!g.children.length&&!root.querySelector('.gsbox')){const card=g.closest('.card');const S=LS.get('topikSession',null);
    card.classList.add('empty');card.innerHTML=`<div class="emp">${window.FXMASCOT?window.FXMASCOT('sleep'):'😴'}<h3>All clear.</h3><p>Misses land here and come back right before you'd forget them. Next check-in: tomorrow.</p><a class="startbtn" href="#home">${S?'↩ Back to the session':'Back to Today'}</a></div>`;const nb=root.querySelector('main>.btns');nb&&nb.remove()}}
  if(sec==='learn'){root.querySelectorAll('.hub').forEach(hb=>{const pn=hb.querySelector('.pn');if(!pn||!/^0\//.test(pn.textContent))return;const f=hb.getAttribute('href')==='#b1'?'Start: -다가 →':'Start here →';const pr=hb.querySelector('.prow');if(pr)pr.outerHTML=`<span class="startl">${f}</span>`})}
  if(sec==='tests'){const M=window.TODAY&&window.TODAY();if(!M)return;const tk=LS.get('topikMocksTaken',[]).map(String),MK=LS.get('topikMockScore',{});const due={3:5,4:9,F:12};
    root.querySelectorAll('.hub').forEach(hb=>{const m=(hb.getAttribute('href')||'').match(/#mock(\w+)/);if(!m)return;const k=m[1],w=due[k];const tag=hb.querySelector('.htag');
      if(tk.includes(k)){const sc=MK[k];if(tag)tag.textContent=sc&&sc.lr!=null?`✓ ${sc.lr} pts`:sc&&sc.total!=null?`✓ ${sc.total}/300`:'✓ taken'}
      else if(w&&M.wk>=w){hb.classList.add('due');if(tag){tag.textContent=M.wk===w?'THIS WEEK':'OVERDUE';tag.classList.add('now')}}});
    if(!root.querySelector('.guiderow')){const m=root.querySelector('main');m&&m.insertAdjacentHTML('beforeend',`<button type="button" class="howrow guiderow">📖 Guide <span>test-day playbook · 12-week plan · which question is which</span></button>`);const b=root.querySelector('.guiderow');if(b)b.onclick=()=>open('guide')}}
  // A22: grammar chips "행동 전환: 의지 · 의외 — switching"
  root.querySelectorAll('.chips span,.tags span,.gtag,.kw').forEach(c=>{if(c.dataset.k2||!/—/.test(c.textContent))return;const [ko,en]=c.innerHTML.split('—');if(/[가-힣]/.test(ko)){c.innerHTML=`<b class="k2">${ko.trim()}</b> <span class="e2">— ${en.trim()}</span>`;c.dataset.k2=1}});
  const cur=root.querySelector('.path .cur');if(cur)cur.scrollIntoView({inline:'center',block:'nearest'})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.path button');if(b)setTimeout(()=>{const c=b.closest('.path').querySelector('.cur')||b;c.scrollIntoView({inline:'center',block:'nearest',behavior:RM()?'auto':'smooth'})},60)});

/* ---------- A20 gloss popup: word, then meaning, then breakdown ---------- */
function glfix(){const p=$('glpop');if(!p||p.hidden||p._fx===p.innerHTML)return;p.querySelectorAll(':scope>div:not(.ggm):not(.gph)').forEach(d=>{const b=d.querySelector('b');if(!b||d.dataset.fx)return;d.dataset.fx=1;const rest=d.innerHTML.slice(d.innerHTML.indexOf('</b>')+4).replace(/^\s*=\s*/,'');const [m,...br]=rest.split(' · ');
  d.innerHTML=`<b class="gw">${b.innerHTML}</b><span class="gm">${m}</span>${br.length?`<span class="gd">${br.join(' · ')}</span>`:''}`});p._fx=p.innerHTML}
new MutationObserver(()=>glfix()).observe(document.body,{childList:true,subtree:false});
document.addEventListener('click',()=>setTimeout(glfix,0),true);

window.UI={today,route,open};
window.addEventListener('hashchange',()=>setTimeout(()=>{hookGear();route()},260));
setTimeout(()=>{hookGear();route()},400);
})();
