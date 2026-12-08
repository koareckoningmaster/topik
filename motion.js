/* ===== UI round D (unanimous): M1 ripple · M2 overlay exit · M3 page motion · M4 count-up · M7 keyboard · M8 device line
   D1 merge-import + main device + "send today" · D2 performance fallback · D3 PC cue · D5 font rendering ===== */
(()=>{
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const H=document.documentElement,RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const off=()=>H.classList.contains('fxoff')||RM();const HANGUL=/[가-힣]/;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const toast=m=>window.ENGAGE&&window.ENGAGE.toast(m);
const dk=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),today=()=>dk(new Date());

/* ---------- key timestamps (for "newest wins" when merging) ---------- */
(()=>{const P=Storage.prototype,set0=P.setItem;let busy=false;P.setItem=function(k,v){set0.call(this,k,v);if(busy||window.__tsHold||this!==localStorage||!String(k).startsWith('topik')||k==='topikTS')return;busy=true;try{const T=JSON.parse(localStorage.getItem('topikTS')||'{}');T[k]=Date.now();set0.call(localStorage,'topikTS',JSON.stringify(T))}catch(e){}busy=false}})();
if(!LS.get('topikDev',null))LS.set('topikDev',Math.random().toString(36).slice(2,8)+(innerWidth>=1024?'-pc':'-ph'));

/* ---------- M1 ripple (never on Hangul-bearing elements or answer options) ---------- */
document.addEventListener('pointerdown',e=>{if(off()||H.classList.contains('mlow'))return;const t=e.target.closest&&e.target.closest('button,.startbtn,.nextcard,a.card,.hub,.tk a.tkrow,.clipcard,.wkc,.bnav a,.howrow,.offr');if(!t||t.closest('.opts,.cq,.wf,.iset .chip,#glpop,.game>.btns'))return;if(HANGUL.test(t.textContent))return;
  const r=t.getBoundingClientRect(),cs=getComputedStyle(t);const c=document.createElement('span');c.className='mrip';c.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${cs.borderRadius}`;const i=document.createElement('i');i.style.left=(e.clientX-r.left)+'px';i.style.top=(e.clientY-r.top)+'px';c.appendChild(i);document.body.appendChild(c);setTimeout(()=>c.remove(),320)},true);

/* ---------- M2 overlays animate out ---------- */
(()=>{const rm0=Element.prototype.remove;Element.prototype.remove=function(){if(this.classList&&this.classList.contains('sov')&&!this._closing&&!off()&&this.isConnected){this._closing=1;this.classList.add('sov-out');setTimeout(()=>rm0.call(this),160);return}return rm0.call(this)}})();

/* ---------- M3 direction-aware page motion ---------- */
const NAV=['home','review','gym','learn','tests'];let prev=(location.hash.slice(1)||'home');
const depth=h=>h==='home'?0:h.split('-').length;
window.addEventListener('hashchange',()=>{try{studyFlag()}catch(e){}const h=location.hash.slice(1)||'home';const a=prev.split('-')[0],b=h.split('-')[0];const p0=prev;prev=h;if(off())return;
  setTimeout(()=>{const sec=document.getElementById(b);if(!sec||sec.hidden)return;const m=sec.querySelector(':scope>main,:scope>.wrap,:scope>header')||sec.firstElementChild;if(!m)return;let cls;
    const study=!!sec.querySelector('.iset,.opts,.passage,.script,.unit,.game,.wf,.jbody');
    if((a!==b&&NAV.includes(a)&&NAV.includes(b))||study)cls='mfade';else cls=depth(h)>=depth(p0)?'mslide-r':'mslide-l';
    m.classList.remove('mslide-r','mslide-l','mfade');void m.offsetWidth;m.classList.add(cls);setTimeout(()=>m.classList.remove(cls),260)},20)});

/* ---------- M4 count-up for the THIS WEEK numbers ---------- */
function countUps(){if(off())return;const M=JSON.parse(sessionStorage.getItem('topikCU')||'{}');document.querySelectorAll('#home .thisweek .wkv').forEach((el,i)=>{const tn=[...el.childNodes].reverse().find(n=>n.nodeType===3&&/\d/.test(n.data));if(!tn)return;const v=+tn.data.replace(/\D/g,'');const from=M[i];M[i]=v;if(from==null||from===v)return;const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/600);tn.data=tn.data.replace(/\d+/,Math.round(from+(v-from)*k));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});sessionStorage.setItem('topikCU',JSON.stringify(M))}

/* ---------- M7 keyboard (PC) ---------- */
const curItem=()=>{const s=[...document.querySelectorAll('body>div:not([hidden]) .iset')].filter(x=>x.offsetParent);return s.find(x=>{const r=x.getBoundingClientRect();return r.bottom>80&&r.top<innerHeight})||s[0]};
document.addEventListener('keydown',e=>{if(e.isComposing||e.keyCode===229)return;const tg=e.target;if(tg&&(tg.matches('input,textarea,select,[contenteditable]')))return;
  if(e.key==='Escape'){if(window.SHEET)window.SHEET.close();const g=document.getElementById('glpop');if(g)g.hidden=true;const o=[...document.querySelectorAll('.sov')].pop();if(o&&!o.classList.contains('ob'))o.remove();return}
  if(document.body.classList.contains('timing')||e.metaKey||e.ctrlKey||e.altKey)return;const it=curItem();if(!it)return;
  const click=b=>{if(b&&!b.disabled&&b.offsetParent){b.click();return true}return false};
  if(e.code==='Space'){e.preventDefault();const p=it.querySelector('.wf .wsay')||it.querySelector('.listen>button.pri');click(p);return}
  if(e.shiftKey&&/^Digit[1-7]$/.test(e.code)){e.preventDefault();click(it.querySelectorAll('.crow .ln1')[+e.code.slice(5)-1]);return}
  if(/^[1-4]$/.test(e.key)){const os=[...it.querySelectorAll('.opts.mq button')].filter(x=>x.offsetParent);if(os.length){e.preventDefault();click(os[+e.key-1])}return}
  if(e.key==='s'||e.key==='S'){click(it.querySelector('.crow .chip[data-slow="1"]'));return}
  if(e.key==='Enter'){const w=it.querySelector('.wf .wrev');if(click(w))return;const root=it.closest('.gs')||it.parentElement;click(root&&root.querySelector(':scope>.btns [data-nx]'))}});
function kbHint(){if(innerWidth<1024||LS.get('topikKbHint',0))return;const it=curItem();if(!it||it.querySelector('.kbhint'))return;it.insertAdjacentHTML('afterbegin','<p class="kbhint">⌨️ <kbd>Space</kbd> play · <kbd>S</kbd> slow · <kbd>⇧1–7</kbd> replay a line · <kbd>1–4</kbd> answer · <kbd>Enter</kbd> next · <kbd>Esc</kbd> close</p>');LS.set('topikKbHint',1)}

/* ---------- D1 sync: merge key by key ---------- */
const BOXMAP=['topikReview','topikGSRS','topikWQ'];
function mergeKey(k,mine,theirs,tsM,tsT){
  if(mine==null)return theirs;if(theirs==null)return mine;
  let a,b;try{a=JSON.parse(mine);b=JSON.parse(theirs)}catch(e){return (tsT||0)>(tsM||0)?theirs:mine}
  const J=x=>JSON.stringify(x);
  if(Array.isArray(a)&&Array.isArray(b))return J([...new Set([...a,...b].map(x=>J(x)))].map(x=>JSON.parse(x)));
  if(k==='topikLog'){const o={...a};for(const d in b){o[d]=o[d]||{};for(const f in b[d])o[d][f]=Math.max(o[d][f]||0,b[d][f])}return J(o)}
  if(k==='topikMet'){const o={...b,...a};return J(o)}
  if(BOXMAP.includes(k)){const o={...a};for(const id in b){const x=o[id],y=b[id];if(!x){o[id]=y;continue}const bx=x.box??x.b??0,by=y.box??y.b??0;if(by>bx||(by===bx&&(y.due||0)>(x.due||0)))o[id]=y}return J(o)}
  if(k==='topikLis'){const o={...a};for(const id in b)if(!o[id]||(b[id].t||0)>(o[id].t||0))o[id]={...o[id],...b[id]};return J(o)}
  if(k==='topikMS'||k==='topikMockScore'){const o={...a};for(const id in b)if(!o[id]||(b[id].t||0)>(o[id].t||0))o[id]=b[id];return J(o)}
  if(k==='topikSetProg'||k==='topikSteps'){const o={...a};for(const id in b)o[id]=[...new Set([...(o[id]||[]),...(b[id]||[])])];return J(o)}
  if(k==='topikStreak'){const la=a.last?new Date(a.last.replace(/-/g,'/')):0,lb=b.last?new Date(b.last.replace(/-/g,'/')):0;return J(lb>la||(+lb===+la&&(b.n||0)>(a.n||0))?b:a)}
  if(a&&b&&typeof a==='object'&&typeof b==='object'){return J((tsT||0)>(tsM||0)?{...a,...b}:{...b,...a})}
  return (tsT||0)>(tsM||0)?theirs:mine}
const LOCAL=new Set(['topikMWMode','topikScoreShown','topikStarsSeen','topikMotion','topikTiltOn','topikMlow','topikPull','topikCPRev','topikLogX','topikPlayCap','topikSignDay','topikArrive','topikDev','topikTS','topikMain','topikTheme','topikVol','topikSound','topikTestDay','topikBoot','topikSession','topikKbHint','topikHeardD','topikHeardX','topikMoved','topikFxAct','topikClips','topikTestNoPre','topikResetDec5','topikResetDec6','topikStepsV2','topikOnboard']);
async function pack(o){const s=JSON.stringify(o);try{if(window.CompressionStream){const cs=new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'));const buf=new Uint8Array(await new Response(cs).arrayBuffer());let bin='';buf.forEach(x=>bin+=String.fromCharCode(x));return 'Z'+btoa(bin)}}catch(e){}return 'J'+btoa(unescape(encodeURIComponent(s)))}
async function unpack(code){code=code.trim().replace(/\s+/g,'');if(code[0]==='Z'){const bin=atob(code.slice(1)),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));return JSON.parse(await new Response(ds).text())}
  if(code[0]==='J')code=code.slice(1);return JSON.parse(decodeURIComponent(escape(atob(code))))}
async function exportAll(todayOnly){const TS=LS.get('topikTS',{}),mid=new Date().setHours(0,0,0,0);const o={_dev:(window.CLOUD&&window.CLOUD.connected&&window.CLOUD.connected()&&window.CLOUD.id())||LS.get('topikDev',''),_main:!!LS.get('topikMain',false),_at:Date.now(),_ts:TS,_heard:LS.get('topikHeardD',{})};
  Object.keys(localStorage).filter(k=>k.startsWith('topik')&&!LOCAL.has(k)).forEach(k=>{if(!todayOnly||(TS[k]||0)>=mid)o[k]=localStorage.getItem(k)});return pack(o)}
/* untrusted input check (manual codes and cloud files): key names, JSON shape, no markup, size */
const KEYRE=/^topik[A-Za-z0-9_]{1,40}$/,BAD=new Set(['__proto__','constructor','prototype']);
function okVal(k,v,cur){if(typeof v!=='string'||v.length>1500000||v.indexOf('<')>=0)return false;let x;try{x=JSON.parse(v)}catch(e){return false}
  const deep=(o,d)=>{if(d>6)return false;if(typeof o==='string')return o.indexOf('<')<0;if(o&&typeof o==='object'){for(const kk of Object.keys(o)){if(BAD.has(kk)||kk.indexOf('<')>=0)return false;if(!deep(o[kk],d+1))return false}}return true};if(!deep(x,0))return false;
  if(cur!=null){let c;try{c=JSON.parse(cur)}catch(e){return true}const t=z=>z===null?'null':Array.isArray(z)?'array':typeof z;if(t(c)!==t(x)&&!(t(c)==='null'||t(x)==='null'))return false}return true}
function okKey(k){return KEYRE.test(k)&&!LOCAL.has(k)&&!BAD.has(k)}
async function importMerge(code){let o;try{o=await unpack(code)}catch(e){return false}if(!o||typeof o!=='object')return false;const TS=LS.get('topikTS',{}),TT=o._ts||{};
  if(o._dev&&typeof o._dev==='string'&&!BAD.has(o._dev)&&o.topikLog&&okVal('topikLog',o.topikLog,null)){const X=LS.get('topikLogX',{});X[String(o._dev).slice(0,40)]=JSON.parse(o.topikLog);LS.set('topikLogX',X)}
  for(const k in o){if(!okKey(k)||k==='topikLog')continue;if(!okVal(k,o[k],localStorage.getItem(k)))continue;const m=mergeKey(k,localStorage.getItem(k),o[k],TS[k],TT[k]);if(m!=null)localStorage.setItem(k,m)}
  if(o._dev&&o._heard){const X=LS.get('topikHeardX',{});X[o._dev]=o._heard;LS.set('topikHeardX',X)}
  LS.set('topikMoved',{d:new Date().toLocaleDateString(),dev:o._dev||'other device',dir:'in'});return true}
window.SYNC={exportAll,importMerge,mergeKey,pack,unpack,LOCAL,BOXMAP,okKey,okVal};

/* ---------- sync UI: replaces the old copy/load buttons; main device; "send today" ---------- */
function syncPanel(){const host=document.getElementById('fx-set');if(!host||host.querySelector('.syncp'))return;const mv=LS.get('topikMoved',null),main=LS.get('topikMain',null);
  host.insertAdjacentHTML('afterbegin',`<div class="syncp"><p><b>🔁 Phone ↔ PC</b><br><span class="mini">Progress is saved on each device. Moving it <b>merges</b>: nothing gets overwritten or lost.${mv?` Last moved: ${esc(mv.d)} (${mv.dir==='in'?'from':'to'} ${esc(mv.dev)}).`:''}</span></p>
   <p><label><input type="checkbox" class="smain" ${main?'checked':''}> This is my main device</label></p>
   <div class="btns"><button type="button" class="sexp">📤 Copy everything</button><button type="button" class="sexpt">📤 Copy today only</button><button type="button" class="simp">📥 Merge a code</button></div>
   <textarea class="simpt" rows="3" hidden placeholder="Paste the code here" style="width:100%"></textarea><button type="button" class="simpgo" hidden>Merge it into this device</button></div>`);
  const sp=host.querySelector('.syncp');sp.querySelector('.smain').onchange=e=>{LS.set('topikMain',e.target.checked);toast(e.target.checked?'⭐ This is now your main device.':'OK: not the main device.')};
  const cp=async t=>{const c=await exportAll(t);try{await navigator.clipboard.writeText(c);toast('📤 Copied! On the other device: ⚙️ → 📥 Merge a code.')}catch(e){const ta=sp.querySelector('.simpt');ta.hidden=false;ta.value=c;ta.select();toast('Select all and copy the code shown.')}LS.set('topikMoved',{d:new Date().toLocaleDateString(),dev:'other device',dir:'out'})};
  sp.querySelector('.sexp').onclick=()=>cp(false);sp.querySelector('.sexpt').onclick=()=>cp(true);
  sp.querySelector('.simp').onclick=()=>{sp.querySelector('.simpt').hidden=false;sp.querySelector('.simpgo').hidden=false};
  sp.querySelector('.simpgo').onclick=async()=>{const ok=await importMerge(sp.querySelector('.simpt').value);if(ok){toast('📥 Merged!');setTimeout(()=>location.reload(),700)}else toast('That code didn’t work. Copy it again.')};
  /* hide the old overwrite-style buttons */
  const habit=host.closest('.habits');if(habit)habit.querySelectorAll('.expb,.impb,.impt,.impgo').forEach(x=>{const p=x.closest('.btns')||x;p.style.display='none'})}

/* ---------- M8 + D1 + D3 lines on Today ---------- */
function todayLines(){const tw=document.querySelector('#home .thisweek');if(!tw||tw.querySelector('.devline'))return;const main=LS.get('topikMain',null),M=window.TODAY&&window.TODAY();const L=[];
  if(window.CLOUD&&window.CLOUD.connected&&window.CLOUD.connected()){/* auto-sync shows its own line */}
  else if(main===false)L.push(`<p class="mini devline">📱💻 Not your main device: when you finish, <button type="button" class="mini-a sendt">📤 Send today to my main device</button></p>`);
  else if(main===true)L.push(`<p class="mini devline">⭐ Main device · did a session on your other device? <button type="button" class="mini-a impo">📥 Import from my other device</button></p>`);
  else L.push(`<p class="mini devline">📱💻 Using more than one device? Turn on ☁️ Auto-sync: ⚙️ → 📲 App &amp; habits.</p>`);
  if(innerWidth>=1024&&M){const g=[];if(M.essayDue)g.push('✍️ this week’s 53/54');if(M.cpOpen&&M.cpOpen.length)g.push('📌 checkpoint timer');if(g.length)L.push(`<p class="mini devline">💻 Good device today for: ${g.join(' · ')}</p>`)}
  tw.insertAdjacentHTML('beforeend',L.join(''));const s=tw.querySelector('.sendt');if(s)s.onclick=async()=>{const c=await exportAll(true);try{await navigator.clipboard.writeText(c);toast('📤 Today copied. On your main device: Today → 📥 Import from my other device.')}catch(e){prompt('Copy this code:',c)}LS.set('topikMoved',{d:new Date().toLocaleDateString(),dev:'main device',dir:'out'})};
  const im=tw.querySelector('.impo');if(im)im.onclick=async()=>{const c=prompt('Paste the code from your other device:');if(!c)return;const ok=await importMerge(c);toast(ok?'📥 Merged!':'That code didn’t work.');if(ok)setTimeout(()=>location.reload(),700)}}
/* end panel: send-today button on a non-main device */
new MutationObserver(()=>{const p=document.querySelector('.fxend .scard');if(p&&!p.querySelector('.sendt2')&&LS.get('topikMain',null)===false){const b=document.createElement('button');b.type='button';b.className='sendt2';b.textContent='📤 Send today to my main device';const pl=p.querySelector('.pl');(pl||p).insertAdjacentElement('afterend',b);b.onclick=async()=>{const c=await exportAll(true);try{await navigator.clipboard.writeText(c);toast('📤 Copied!')}catch(e){prompt('Copy this code:',c)}}}}).observe(document.body,{childList:true});
/* D3: the paper reminder on the 53/54 screens (PC) */
function essayNote(){if(innerWidth<1024)return;const h=location.hash;if(!/^#l\d-(w53|e54)/.test(h))return;const sec=document.getElementById(h.slice(1).split('-')[0]);const m=sec&&sec.querySelector('main');if(!m||m.querySelector('.papernote'))return;m.insertAdjacentHTML('afterbegin','<p class="card mini papernote">✍️ On test day you write by hand: once a week, copy your best essay onto 원고지 paper (one syllable per square).</p>')}

/* ---------- D2: performance safety net ---------- */
(()=>{if(LS.get('topikMlow',0)){H.classList.add('mlow');return}let n=0,bad=0,last=performance.now();const tick=t=>{const dt=t-last;last=t;if(n>10&&dt>40)bad++;n++;if(n<120)requestAnimationFrame(tick);else if(bad>18){H.classList.add('mlow');LS.set('topikMlow',1)}};setTimeout(()=>requestAnimationFrame(tick),1500)})();

/* ---------- D5: Korean rendering ---------- */
const st=document.createElement('style');st.textContent=':lang(ko),.ko,.iset,.passage,.script,.opts,.wf{font-synthesis:none}';document.head.appendChild(st);
function langMark(){document.querySelectorAll('.iset,.passage,.script,.opts,.wf,.cline').forEach(e=>{if(!e.lang)e.lang='ko'})}

/* ---------- wiring ---------- */
function pcCols(){const m=document.querySelector('#home main.home2');if(!m)return;const wide=innerWidth>=1024;const has=m.querySelector(':scope>.lcol');
  if(wide&&!has){const L=document.createElement('div');L.className='lcol';const R=document.createElement('div');R.className='rcol';[...m.children].forEach(c=>(c.matches('.hero,.thisweek')?L:R).appendChild(c));m.append(L,R)}
  else if(wide&&has){const L=m.querySelector(':scope>.lcol'),R=m.querySelector(':scope>.rcol');[...m.children].forEach(c=>{if(c!==L&&c!==R)(c.matches('.hero,.thisweek')?L:R).appendChild(c)})}
  else if(!wide&&has){const L=m.querySelector(':scope>.lcol'),R=m.querySelector(':scope>.rcol');[...L.children,...R.children].forEach(c=>m.appendChild(c));L.remove();R.remove();const tw=m.querySelector('.thisweek'),hero=m.querySelector('.hero');if(hero&&tw)hero.after(tw);if(hero)m.prepend(hero)}}
window.addEventListener('resize',()=>{clearTimeout(window.__rz);window.__rz=setTimeout(pcCols,150)});
function studyFlag(){const b=(location.hash.slice(1)||'home').split('-')[0];document.body.classList.toggle('study',!['home','learn','tests'].includes(b)||document.body.classList.contains('onstep'))}
document.addEventListener('touchstart',()=>{},{passive:true});
const after=()=>{studyFlag();pcCols();syncPanel();todayLines();countUps();kbHint();essayNote();langMark()};
window.addEventListener('hashchange',()=>setTimeout(after,420));
new MutationObserver(()=>{clearTimeout(window.__mo);window.__mo=setTimeout(after,120)}).observe(document.body,{childList:true,subtree:true});
setTimeout(after,600);
})();
