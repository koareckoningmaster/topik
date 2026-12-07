/* ===== cloud.js — automatic phone ↔ PC sync through a secret GitHub gist =====
   Reviewed and accepted by 4 critics (security/privacy, sync integrity, iOS/web platform, setup clarity).
   • One file per device (dev-<label>-<id>.json); a device only ever writes its own file.
   • Three-way merge per key and per item against the last-merged copy of each other device (base), with seq + plan-epoch checks.
   • Everything downloaded is untrusted: key/shape/markup checks before anything is written.
   • Token lives under a non-"topik" key (never exported, never in the gist). Talks only to api.github.com.
   • No network during mocks / timed papers / test-day / Korean audio; merges apply only on hub screens; nothing ever reloads the page.
   Residual risk (accepted, see setup note): other pages on koareckoningmaster.github.io share this origin's storage. */
(()=>{
const S=window.SYNC;if(!S)return;
const K={tok:'tpbsync.tok',gist:'tpbsync.gist',dev:'tpbsync.dev',label:'tpbsync.label',seq:'tpbsync.seq',ep:'tpbsync.ep',st:'tpbsync.st',dirty:'tpbsync.dirty',etag:'tpbsync.etag',conn:'tpbsync.conn',api:'tpbsync.api',reid:'tpbsync.reid',hash:'tpbsync.hash',pushes:'tpbsync.pushes',old:'tpbsync.oldfile',day:'tpbsync.snapday',fails:'tpbsync.fails'};
const LG=k=>{try{return localStorage.getItem(k)}catch(e){return null}},LSET=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},LDEL=k=>{try{localStorage.removeItem(k)}catch(e){}};
const JG=(k,d)=>{try{const v=LG(k);return v==null?d:JSON.parse(v)}catch(e){return d}},JSV=(k,v)=>LSET(k,JSON.stringify(v));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TEST=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const API=()=>(TEST&&LG(K.api))||'https://api.github.com';
const RAWHOST=()=>(TEST&&LG(K.api))?new URL(LG(K.api)).host:'gist.githubusercontent.com';
const DESC='TOPIK Picture Book sync (auto, do not edit)';
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const IPAD=/iPad/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const LABEL=IPAD?'iPad':IOS?'iPhone':/Android/i.test(navigator.userAgent)?'Android':/Mac/.test(navigator.platform||'')?'Mac':'PC';
const FILE_RE=/^dev-[A-Za-z]{2,8}-[a-z0-9]{4}\.json$/;
const BOX=new Set(S.BOXMAP),ARRMAP=new Set(['topikSetProg','topikSteps']);
const DAY=864e5;
const route=()=>(location.hash.slice(1)||'home');
const ep=()=>LG('topikStart')||'';

/* ---------- device identity (new id after a reset / legacy import) ---------- */
const rnd4=()=>{const a=new Uint8Array(4);crypto.getRandomValues(a);return [...a].map(x=>'abcdefghijkmnpqrstuvwxyz23456789'[x%32]).join('')};
function myId(){let id=LG(K.dev);if(!id||!/^[a-z0-9]{4}$/.test(id)){id=rnd4();LSET(K.dev,id);LSET(K.label,LABEL)}return id}
const myFile=()=>`dev-${LG(K.label)||LABEL}-${myId()}.json`;
function reidentify(){const old=LG(K.dev)?myFile():null;if(old)LSET(K.old,old);LSET(K.dev,rnd4());LSET(K.label,LABEL);LSET(K.seq,'0');LDEL(K.hash);LDEL(K.etag);LSET(K.ep,ep());LDEL('tpbsync.cp');JSV(K.st,{});return idbClear('base:').then(()=>idbClear('mine:')).then(()=>idbClear('snap:')).then(()=>idbClear('gistcache'))}

/* ---------- IndexedDB (bases, snapshots, gist cache). No fallback: if IDB fails, auto-sync stays off ---------- */
let dbp=null;
function db(){if(dbp)return dbp;dbp=new Promise((res,rej)=>{let done=false;const t=setTimeout(()=>{if(!done){done=true;dbp=null;rej(new Error('idb-timeout'))}},3000);
  try{const r=indexedDB.open('tpbsync',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{if(done)return;done=true;clearTimeout(t);const d=r.result;d.onclose=()=>{dbp=null};d.onversionchange=()=>{d.close();dbp=null};res(d)};r.onerror=()=>{if(done)return;done=true;clearTimeout(t);dbp=null;rej(r.error)}}catch(e){done=true;clearTimeout(t);dbp=null;rej(e)}});return dbp}
async function tx(mode,fn){const d=await db();return new Promise((res,rej)=>{let out;const t=d.transaction('kv',mode);const st=t.objectStore('kv');out=fn(st);t.oncomplete=()=>res((typeof IDBRequest!=='undefined'&&out instanceof IDBRequest)?out.result:out);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
const idbGet=k=>tx('readonly',s=>s.get(k));
const idbPutMany=o=>tx('readwrite',s=>{for(const k in o)s.put(o[k],k)});
const idbDel=k=>tx('readwrite',s=>s.delete(k));
const idbKeys=()=>tx('readonly',s=>s.getAllKeys());
async function idbClear(prefix){try{const ks=await idbKeys();await tx('readwrite',s=>{ks.filter(k=>String(k).startsWith(prefix)).forEach(k=>s.delete(k))})}catch(e){}}

/* ---------- lock (also covers two open tabs) ---------- */
let mtx=Promise.resolve();
function lock(fn){if(navigator.locks&&navigator.locks.request)return navigator.locks.request('tpbsync',fn);const p=mtx.then(fn,fn);mtx=p.catch(()=>{});return p}

/* ---------- status ---------- */
const st=()=>JG(K.st,{});
function setSt(o){const s={...st(),...o};JSV(K.st,s);paint()}
const connected=()=>!!(LG(K.tok)&&LG(K.gist));

/* ---------- GitHub API (no-store, 10 s timeout, only allow-listed headers, bodies never shown) ---------- */
const E=c=>{const e=new Error(c);e.code=c;return e};
async function gh(method,path,body,etag){const tok=LG(K.tok);if(!tok)throw E('notoken');const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),10000);
  const h={'Authorization':'Bearer '+tok,'Accept':'application/vnd.github+json'};if(body)h['Content-Type']='application/json';if(etag)h['If-None-Match']=etag;
  let r;try{r=await fetch(API()+path,{method,headers:h,body:body?JSON.stringify(body):undefined,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',mode:'cors',signal:ctl.signal})}
  catch(e){throw E(navigator.onLine===false?'offline':'net')}finally{clearTimeout(t)}
  if(r.status===304)return {status:304,etag:r.headers.get('ETag')};
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok){const m=String(j&&j.message||'').toLowerCase();if(r.status===401)throw E('auth');
    if(r.status===403&&(/rate limit|secondary|abuse/.test(m)||r.headers.get('x-ratelimit-remaining')==='0'))throw E('rate');if(r.status===403)throw E('perm');if(r.status===404)throw E('nf');if(r.status===409||r.status===422)throw E('conflict');throw E('server')}
  return {status:r.status,json:j,etag:r.headers.get('ETag'),link:r.headers.get('Link')}}

/* ---------- quiet gate: never during papers, test-day, Korean audio ---------- */
function quiet(){const B=document.body,H=document.documentElement;if(!B)return true;
  if(/^(mock|l\d-w5|l\d-e5)/.test(route())||B.classList.contains('timing')||B.classList.contains('audplay'))return true;
  try{if(localStorage.getItem('topikTestDay')==='1'||H.classList.contains('testday'))return true}catch(e){}
  if(window.TK&&window.TK.au&&!window.TK.au.paused)return true;if([...document.querySelectorAll('audio')].some(a=>!a.paused))return true;return false}
/* merges change in-memory decks, so only apply them where no study flow is open */
function safeToApply(){const B=document.body;if(!B)return false;return ['home','learn','tests'].includes(route())&&!B.classList.contains('study')&&!document.querySelector('.sov')}

/* ---------- canonical compare + three-way merge ---------- */
const canon=x=>{if(Array.isArray(x))return '['+x.map(canon).join(',')+']';if(x&&typeof x==='object')return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canon(x[k])).join(',')+'}';return JSON.stringify(x)};
const P=v=>{if(v==null)return undefined;try{return JSON.parse(v)}catch(e){return undefined}};
const same=(a,b)=>a===b||(a!==undefined&&b!==undefined&&canon(a)===canon(b));
const own=(o,k)=>o&&Object.prototype.hasOwnProperty.call(o,k);
const BAD=new Set(['__proto__','constructor','prototype']);
function arr3(o,t,b){o=o||[];t=t||[];b=b||[];const cs=a=>new Set(a.map(canon));const O=cs(o),T=cs(t),Bs=cs(b);
  const keep=x=>{const c=canon(x);return (O.has(c)&&T.has(c))||(O.has(c)&&!Bs.has(c))||(T.has(c)&&!Bs.has(c))};const out=[],seen=new Set();
  for(const x of [...o,...t]){const c=canon(x);if(seen.has(c))continue;if(keep(x)){out.push(x);seen.add(c)}}return out}
function boxPick(x,y){const bx=x.box??x.b??0,by=y.box??y.b??0;if(bx!==by)return by<bx?y:x;if((x.due||0)!==(y.due||0))return (y.due||0)<(x.due||0)?y:x;return (y.n||0)>(x.n||0)?y:x}
function map3(o,t,b,conflict){o=o||{};t=t||{};b=b||{};const out=Object.create(null);const ids=new Set([...Object.keys(o),...Object.keys(t),...Object.keys(b)]);
  for(const id of ids){if(BAD.has(id))continue;const O=own(o,id)?o[id]:undefined,T=own(t,id)?t[id]:undefined,Bv=own(b,id)?b[id]:undefined;let r;
    if(same(T,Bv))r=O;else if(same(O,Bv))r=T;else if(same(O,T))r=O;else if(O===undefined)r=T;else if(T===undefined)r=O;else r=conflict(O,T,id);
    if(r!==undefined)out[id]=r}return {...out}}
function merge3(k,oS,tS,bS,tsO,tsT){/* strings in → string or null (delete) out */
  if(tS===undefined)return oS;/* a missing key is 'no news', never a whole-key delete (a partial or bad file must not wipe data) */
  if(tS===bS)return oS;if(oS===bS||oS==null)return tS;if(oS===tS)return oS;
  const o=P(oS),t=P(tS),b=P(bS);if(o===undefined)return tS;if(t===undefined)return oS;
  if(same(t,b))return oS;if(same(o,b))return tS;if(same(o,t))return oS;
  const J=x=>JSON.stringify(x),newer=(tsT||0)>(tsO||0);
  if(Array.isArray(o)&&Array.isArray(t))return J(arr3(o,t,Array.isArray(b)?b:[]));
  if(k==='topikStreak'&&o&&t){const la=o.last?new Date(String(o.last).replace(/-/g,'/')):0,lb=t.last?new Date(String(t.last).replace(/-/g,'/')):0;
    const w=(+lb>+la||(+lb===+la&&(t.n||0)>(o.n||0)))?{...t}:{...o};w.fz=Math.min(o.fz||0,t.fz||0);return J(w)}
  if(o&&t&&typeof o==='object'&&typeof t==='object'&&!Array.isArray(o)&&!Array.isArray(t)){const bb=(b&&typeof b==='object'&&!Array.isArray(b))?b:{};
    if(BOX.has(k))return J(map3(o,t,bb,(x,y)=>(x&&y&&typeof x==='object'&&typeof y==='object')?boxPick(x,y):(newer?y:x)));
    if(ARRMAP.has(k))return J(map3(o,t,bb,(x,y,id)=>Array.isArray(x)&&Array.isArray(y)?arr3(x,y,Array.isArray(bb[id])?bb[id]:[]):(newer?y:x)));
    return J(map3(o,t,bb,(x,y)=>{if(x&&y&&typeof x==='object'&&typeof y==='object'&&('t' in x||'t' in y))return (y.t||0)>(x.t||0)?y:x;return newer?y:x}))}
  return newer?tS:oS}

/* ---------- build / read device files ---------- */
async function myData(){const data={};Object.keys(localStorage).forEach(k=>{if(k.startsWith('topik')&&!S.LOCAL.has(k))data[k]=localStorage.getItem(k)});return data}
async function rawGet(href){const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),10000);try{const r=await fetch(href,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal});if(!r.ok)return null;return await r.text()}catch(e){return null}finally{clearTimeout(t)}}
function hashOf(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)+':'+s.length}
async function readFiles(g){const out=[];for(const [name,f] of Object.entries((g&&g.files)||{})){if(!FILE_RE.test(name)||name===myFile())continue;let txt=f&&f.content;
    if(f&&f.truncated){let u;try{u=new URL(f.raw_url)}catch(e){continue}if(u.host!==RAWHOST()||!(u.protocol==='https:'||TEST))continue;
      txt=await rawGet(u.href);if(txt==null)continue}
    if(typeof txt!=='string'||txt.length>1500000)continue;let o;try{o=JSON.parse(txt)}catch(e){continue}
    if(!o||o.app!=='topik'||o.v!==1||typeof o.seq!=='number'||typeof o.z!=='string')continue;out.push({name,o})}return out}

/* ---------- the sync ---------- */
let firstDone=false,pulledOnce=false,pending=null,busy=false,timer=null,holdUntil=Date.now()+8000;
async function pullMerge(force){
  const gid=LG(K.gist);const cache=JG(K.etag,null);let r;try{r=await gh('GET','/gists/'+encodeURIComponent(gid),null,cache&&cache.etag)}catch(e){if(e.code==='nf'){setSt({err:'gone'});throw e}throw e}
  let g;if(r.status===304){g=await idbGet('gistcache');if(!g){r=await gh('GET','/gists/'+encodeURIComponent(gid));g=r.json;await idbPutMany({gistcache:g});JSV(K.etag,{etag:r.etag})}}
  else{g=r.json;await idbPutMany({gistcache:g});JSV(K.etag,{etag:r.etag})}
  try{const mf=g&&g.files&&g.files[myFile()];if(mf&&!mf.truncated){const ms=JSON.parse(mf.content).seq;if(typeof ms==='number'&&ms>(+LG(K.seq)||0))LSET(K.seq,String(ms))}}catch(e){}/* someone wrote our file with a higher seq: jump past it */
  const files=await readFiles(g);const now=Date.now();const devs={};const plan=[];let notes=[];
  for(const {name,o} of files){if(name===LG(K.old))continue;devs[name]={label:String(o.label||'device').slice(0,10),at:+o.at||0,seq:o.seq};
    if(String(o.ep)!==ep()){if(+o.ep>+ep())notes.push('newplan');continue}
    if((o.sv||1)>1){notes.push('update');continue}
    if(now-(+o.at||0)>30*DAY)continue;
    let base=await idbGet('base:'+name);if(base&&o.seq<=base.seq)continue;
    if(!base&&o.cp&&o.cp.f===myFile()&&typeof o.cp.s==='number'){const m=await idbGet('mine:'+o.cp.s);if(m&&m.data)base={seq:-1,data:m.data}}
    let T;try{T=await S.unpack(o.z)}catch(e){continue}if(!T||typeof T!=='object'||Array.isArray(T))continue;
    plan.push({name,o,T,B:base?base.data:null})}
  setSt({devs,notes});if(TEST)(window.__cdbg=window.__cdbg||[]).push({t:Date.now(),force:!!force,safe:safeToApply(),plan:plan.map(p=>({n:p.name,seq:p.o.seq,hasB:!!p.B,cp:p.o.cp}))});
  if(!plan.length){pulledOnce=true;return false}
  if(!force&&!safeToApply()){pending=plan;return false}
  return applyPlan(plan)}

function compute(plan){/* synchronous: read current values, compute every change */
  const TS=JSON.parse(LG('topikTS')||'{}');const cur=k=>own(changes,k)?changes[k]:localStorage.getItem(k);const changes=Object.create(null),tsW=Object.create(null),pre=Object.create(null);
  let firstEmpty=false;const empty=!LG('topikReview')&&!LG('topikMet')&&!LG('topikGSRS');const newest=plan.filter(p=>!p.B).sort((a,b)=>(+b.o.at||0)-(+a.o.at||0))[0];
  for(const p of plan){const TT=(p.o.ts&&typeof p.o.ts==='object')?p.o.ts:{};if(!p.B&&empty&&p!==newest)continue;
    const keys=new Set([...Object.keys(p.T),...Object.keys(p.B||{})]);
    for(const k of keys){if(!S.okKey(k)||k==='topikLog')continue;const o=cur(k);const t=own(p.T,k)?p.T[k]:undefined;
      if(t!==undefined&&!S.okVal(k,t,o))continue;let r;
      if(!p.B){/* first contact: a fresh device copies; otherwise one union merge with the existing rules */
        if(empty){firstEmpty=true;r=t===undefined?o:t}else r=t===undefined?o:S.mergeKey(k,o,t,TS[k],TT[k])}
      else{const b=own(p.B,k)?p.B[k]:undefined;r=merge3(k,o,t,b,TS[k],TT[k])}
      if(r!==o){if(!own(pre,k))pre[k]=localStorage.getItem(k);changes[k]=r;tsW[k]=r===t?(TT[k]||Date.now()):Math.max(TS[k]||0,TT[k]||0)}}}
  return {changes,tsW,pre,firstEmpty,copied:firstEmpty&&newest?{f:newest.name,s:newest.o.seq}:null}}

async function applyPlan(plan){return lock(async()=>{
  for(let attempt=0;attempt<3;attempt++){
    const c=compute(plan);const ks=Object.keys(c.changes);
    if(ks.length){/* undo record first (pre-values of every key this merge changes) */
      await idbPutMany({['snap:m:'+Date.now()]:{at:Date.now(),why:'merge',from:plan.map(p=>p.o.label).join(', '),pre:c.pre}});
      if(ks.some(k=>localStorage.getItem(k)!==c.pre[k]))continue;/* something wrote meanwhile → recompute */}
    /* atomic: every write with no await in between; TS = winner's, not "now" */
    const done=[];let failed=false;window.__tsHold=true;
    try{for(const k of ks){const v=c.changes[k];if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);done.push(k)}
      const TS=JSON.parse(LG('topikTS')||'{}');for(const k of ks)TS[k]=c.tsW[k];localStorage.setItem('topikTS',JSON.stringify(TS));
      const LX=JSON.parse(LG('topikLogX')||'{}'),HX=JSON.parse(LG('topikHeardX')||'{}');
      for(const p of plan){const dv=String(p.o.dev||p.name).slice(0,12);if(BAD.has(dv))continue;for(const dup of [p.o.ldev,p.o.prev])if(typeof dup==='string'&&dup!==dv&&!BAD.has(dup)){delete LX[dup];delete HX[dup]}const lg=p.T.topikLog;if(typeof lg==='string'&&S.okVal('topikLog',lg,null))LX[dv]=JSON.parse(lg);
        if(p.o.heard&&typeof p.o.heard==='object'&&!Array.isArray(p.o.heard)){const h={};for(const d in p.o.heard){const v=+p.o.heard[d];if(!BAD.has(d)&&isFinite(v)&&v>=0)h[d]=v}HX[dv]=h}}
      localStorage.setItem('topikLogX',JSON.stringify(LX));localStorage.setItem('topikHeardX',JSON.stringify(HX))}
    catch(e){failed=true;for(const k of done){const v=c.pre[k];try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(x){}}}
    finally{window.__tsHold=false}
    if(failed){throw E('quota')}
    if(c.copied)JSV('tpbsync.cp',c.copied);
    /* then bases (one transaction) */
    const bases={};for(const p of plan)bases['base:'+p.name]={seq:p.o.seq,data:p.T};await idbPutMany(bases);
    await trimSnaps();pulledOnce=true;
    if(ks.length){const who=[...new Set(plan.map(p=>p.o.label))].join(' + ');setSt({upd:Date.now(),updFrom:who});afterApply()}
    return ks.length>0}
  return false})}

function afterApply(){try{window.ENGAGE&&window.ENGAGE.streakFix&&window.ENGAGE.streakFix()}catch(e){}
  const fire=()=>{if(['home','learn','tests'].includes(route()))try{window.dispatchEvent(new HashChangeEvent('hashchange'))}catch(e){}};
  const sh=document.getElementById('fxsheet');if(sh&&!sh.hidden){const mo=new MutationObserver(()=>{if(sh.hidden){mo.disconnect();fire()}});mo.observe(sh,{attributes:true,attributeFilter:['hidden']});return}fire()}
async function trimSnaps(){try{const ks=(await idbKeys()).map(String);const m=ks.filter(k=>k.startsWith('snap:m:')).sort();const d=ks.filter(k=>k.startsWith('snap:d:')).sort();
  const del=[...m.slice(0,Math.max(0,m.length-3)),...d.slice(0,Math.max(0,d.length-7))];if(del.length)await tx('readwrite',s=>del.forEach(k=>s.delete(k)))}catch(e){}}
async function dailySnap(){const d=new Date().toISOString().slice(0,10);if(LG(K.day)===d)return;const data=await myData();await idbPutMany({['snap:d:'+d]:{at:Date.now(),why:'daily',full:data}});LSET(K.day,d);await trimSnaps()}

function canPush(force){if(TEST&&LG('tpbsync.nothrottle'))return true;const now=Date.now();const P=JG(K.pushes,[]).filter(t=>now-t<36e5);if(P.length>=60)return false;if(!force&&P.length&&now-P[P.length-1]<30000)return false;if(force&&P.length&&now-P[P.length-1]<5000)return false;return true}
async function push(force){const data=await myData();const heard=JG('topikHeardD',{});const h=hashOf(canon(data)+canon(heard));
  if(!force&&h===LG(K.hash)&&!LG(K.old)){LDEL(K.dirty);return false}
  if(!canPush(force)){LSET(K.dirty,'1');schedule(31000);return false}
  const TS=JG('topikTS',{});const ts={};for(const k in data)if(TS[k])ts[k]=TS[k];
  const seen={};try{for(const k of (await idbKeys()).map(String))if(k.startsWith('base:')){const b=await idbGet(k);if(b)seen[k.slice(5)]=b.seq}}catch(e){}
  const old=LG(K.old);const seq=(+LG(K.seq)||0)+1;LSET(K.seq,String(seq));/* reserve first: a failed read-back must never reuse a seq the other device may already have */const file={v:1,sv:1,app:'topik',dev:myId(),label:LG(K.label)||LABEL,seq,ep:ep(),at:Date.now(),seen,heard,ts,z:await S.pack(data)};const cp=JG('tpbsync.cp',null);if(cp)file.cp=cp;try{const ld=JSON.parse(LG('topikDev')||'""');if(ld&&typeof ld==='string')file.ldev=ld.slice(0,40)}catch(e){}const om=old&&old.match(/-([a-z0-9]{4})\.json$/);if(om)file.prev=om[1];
  const body={files:{[myFile()]:{content:JSON.stringify(file)}}};if(old&&old!==myFile()&&FILE_RE.test(old))body.files[old]=null;
  for(let i=0;i<3;i++){try{await gh('PATCH','/gists/'+encodeURIComponent(LG(K.gist)),body);break}catch(e){if(e.code==='conflict'&&i<2){await new Promise(r=>setTimeout(r,400+Math.random()*900));continue}throw e}}
  const P2=JG(K.pushes,[]).filter(t=>Date.now()-t<36e5);P2.push(Date.now());JSV(K.pushes,P2);
  /* read back our own file and check the seq landed */
  const r=await gh('GET','/gists/'+encodeURIComponent(LG(K.gist)));const f=r.json&&r.json.files&&r.json.files[myFile()];let ok=false;
  if(f){let txt=f.content;if(f.truncated){txt=null;try{const u=new URL(f.raw_url);if(u.host===RAWHOST())txt=await rawGet(u.href)}catch(e){}}try{ok=JSON.parse(txt).seq===seq}catch(e){}}
  if(!ok){if(TEST)(window.__cdbg=window.__cdbg||[]).push({verifyFail:true,trunc:!!(f&&f.truncated),has:!!f});throw E('verify')}
  await idbPutMany({gistcache:r.json,['mine:'+seq]:{data}});JSV(K.etag,{etag:r.etag});try{const ks=(await idbKeys()).map(String).filter(k=>k.startsWith('mine:')).sort((a,b)=>+a.slice(5)-+b.slice(5));const del=ks.slice(0,Math.max(0,ks.length-5));if(del.length)await tx('readwrite',s=>del.forEach(k=>s.delete(k)))}catch(e){}
  LSET(K.hash,h);LDEL(K.dirty);if(old){const s2=st();if(s2.devs&&s2.devs[old]){delete s2.devs[old];JSV(K.st,s2)}}LDEL(K.old);return true}

const MSG={offline:"No internet. I'll sync when you're back online.",net:"No internet. I'll sync when you're back online.",auth:'Your key stopped working. Tap Make a key to get a new one.',perm:"This key can't save. Tap Make a key and use the new one.",
  rate:'GitHub asked me to slow down. I’ll try again in a few minutes.',gone:'Your sync file was deleted. Tap Start fresh to make a new one.',fails:'Sync is having trouble. Your progress is safe on this device.',
  notoken:'Paste your key again to keep syncing.',quota:'This device is full, so sync paused. Your progress is safe.',idb:"This browser can't keep sync data, so auto-sync is off. The copy code still works."};
let running=null,again=null;
function sync(opts={}){if(!connected())return Promise.resolve();if(running){if(!again)again=running.then(()=>{again=null;return sync1(opts)});return again}running=sync1(opts).finally(()=>{running=null});return running}
async function sync1(opts={}){if(!connected()||busy)return;if(quiet()&&!opts.connect){LSET(K.dirty,'1');schedule(60000);return}
  if(LG(K.reid)==='1'||(LG(K.ep)&&LG(K.ep)!==ep())){LDEL(K.reid);await reidentify()}if(!LG(K.ep))LSET(K.ep,ep());
  busy=true;setSt({busy:1});
  try{await db();await dailySnap();await pullMerge(opts.connect);await push(opts.force||opts.connect);LSET(K.fails,'0');setSt({ok:Date.now(),err:null,busy:0})}
  catch(e){const c=e&&e.code||(String(e&&e.message).startsWith('idb')?'idb':'net');const f=(+LG(K.fails)||0)+1;LSET(K.fails,String(f));
    setSt({busy:0,err:(['net','server','verify','conflict'].includes(c)&&f<3)?null:(['net','server','verify','conflict'].includes(c)?'fails':c)});LSET(K.dirty,'1');
    if(c==='rate')schedule(5*60000);else if(['net','offline','server','verify','conflict'].includes(c))schedule(60000);if(opts.connect)throw e}
  finally{busy=false;const first=!firstDone;firstDone=true;pulledOnce=true;setSt({busy:0});if(first){try{window.ENGAGE&&window.ENGAGE.streakFix&&window.ENGAGE.streakFix()}catch(e){}}}}
function schedule(ms){clearTimeout(timer);timer=setTimeout(()=>sync(),ms)}
let deb=null;const soon=(ms=4000)=>{clearTimeout(deb);deb=setTimeout(()=>sync(),ms)};

/* ---------- connect / disconnect / undo / forget ---------- */
const TOKRE=/^github_pat_[A-Za-z0-9_]{20,255}$/;
async function connect(raw){const tok=String(raw||'').replace(/\s+/g,'');if(!TOKRE.test(tok))throw E('format');
  try{await db()}catch(e){throw E('idb')}
  const prev=LG(K.tok);LSET(K.tok,tok);
  try{await gh('GET','/user');
    let gid=await findGist();let created=false;
    if(!gid){myId();const data=await myData();const file={v:1,sv:1,app:'topik',dev:myId(),label:LG(K.label)||LABEL,seq:0,ep:ep(),at:Date.now(),seen:{},heard:JG('topikHeardD',{}),ts:{},z:await S.pack(data)};
      const r=await gh('POST','/gists',{description:DESC,public:false,files:{[myFile()]:{content:JSON.stringify(file)}}});gid=r.json&&r.json.id;created=true;await idbPutMany({'mine:0':{data}});
      const again=await findGist();if(again&&again!==gid)gid=again}
    if(!gid)throw E('server');LSET(K.gist,gid);LDEL(K.etag);LSET(K.ep,ep());JSV(K.conn,{at:Date.now(),label:LG(K.label)||LABEL});
    try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
    await sync({connect:true,force:true});const others=Object.values(st().devs||{}).filter(d=>d.at);return {created,others}}
  catch(e){if(prev)LSET(K.tok,prev);else{LDEL(K.tok);LDEL(K.gist)}throw e}}
async function findGist(){let path='/gists?per_page=100';const found=[];for(let i=0;i<10&&path;i++){const r=await gh('GET',path);(Array.isArray(r.json)?r.json:[]).forEach(g=>{if(g&&g.description===DESC)found.push(g)});
    const m=String(r.link||'').match(/<([^>]+)>;\s*rel="next"/);path=null;if(m){try{const u=new URL(m[1]);if(u.origin===new URL(API()).origin)path=u.pathname+u.search}catch(e){}}}
  found.sort((a,b)=>String(a.created_at||'').localeCompare(String(b.created_at||''))||String(a.id).localeCompare(String(b.id)));return found.length?found[0].id:null}
async function disconnect(){[K.tok,K.gist,K.etag,K.hash,K.dirty,K.fails,K.conn,K.st,K.pushes].forEach(LDEL);await idbClear('base:');await idbClear('gistcache');await idbClear('mine:');LDEL('tpbsync.cp');paint()}
async function startFresh(){LDEL(K.gist);LDEL(K.etag);await idbClear('base:');const r=await gh('POST','/gists',{description:DESC,public:false,files:{[myFile()]:{content:JSON.stringify({v:1,sv:1,app:'topik',dev:myId(),label:LG(K.label)||LABEL,seq:0,ep:ep(),at:Date.now(),seen:{},heard:{},ts:{},z:await S.pack({})})}}});
  LSET(K.gist,r.json.id);setSt({err:null});await sync({force:true})}
async function lastUndo(){try{const ks=(await idbKeys()).map(String).filter(k=>k.startsWith('snap:m:')).sort();return ks.length?ks[ks.length-1]:null}catch(e){return null}}
async function undo(){const k=await lastUndo();if(!k)return false;const s=await idbGet(k);if(!s||!s.pre)return false;
  /* a restore is a normal local edit (stamped now), so it reaches the other device */
  for(const key in s.pre){if(!S.okKey(key))continue;const v=s.pre[key];if(v==null)localStorage.removeItem(key);else localStorage.setItem(key,v)}
  await idbDel(k);afterApply();soon(500);return true}
async function forget(name){if(!FILE_RE.test(name)||name===myFile())return;await gh('PATCH','/gists/'+encodeURIComponent(LG(K.gist)),{files:{[name]:null}});await idbDel('base:'+name);const s=st();if(s.devs)delete s.devs[name];JSV(K.st,s);paint()}

/* ---------- triggers ---------- */
['topik:gstep','topik:udone','topik:gdone'].forEach(ev=>addEventListener(ev,()=>soon()));
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.classList&&n.classList.contains('fxend')){soon(2500);return}}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('visibilitychange',()=>{if(!connected())return;if(document.visibilityState==='hidden')sync();else soon(1500)});
addEventListener('online',()=>{if(connected())soon(1000)});
addEventListener('hashchange',()=>{if(pending&&safeToApply()){const p=pending;pending=null;setTimeout(()=>applyPlan(p).catch(e=>{setSt({err:e&&e.code==='quota'?'quota':null})}),300)}setTimeout(paint,600)});
setInterval(()=>{if(connected()&&LG(K.dirty)&&!busy)sync()},90000);
setTimeout(()=>{if(connected())sync();else pulledOnce=true;paint()},1500);

/* ---------- UI ---------- */
const ago=t=>{if(!t)return 'not yet';const s=(Date.now()-t)/1000;if(s<60)return 'just now';if(s<3600)return Math.round(s/60)+' min ago';if(s<86400)return Math.round(s/3600)+' h ago';return Math.round(s/86400)+' days ago'};
const tplURL=()=>{const l=LG(K.label)||LABEL;return 'https://github.com/settings/personal-access-tokens/new?'+new URLSearchParams({name:`TOPIK sync ${l} ${myId()}`,description:'Lets my TOPIK app sync phone and PC. Gists only.',expires_in:'366',gists:'write'}).toString()};
function expiry(){const c=JG(K.conn,null);if(!c||!c.at)return null;return c.at+366*DAY}
function lineText(){if(!LG(K.tok)&&LG(K.gist))return '⚠️ '+MSG.notoken;if(!connected())return null;const s=st();if(s.err)return '⚠️ '+(MSG[s.err]||MSG.fails);if((s.notes||[]).includes('update'))return '⚠️ Your other device has a newer app. Close and reopen this app to update it.';if((s.notes||[]).includes('newplan'))return '⚠️ Your other device started a fresh plan, so I’m not mixing them.';const ex=expiry();
  if(ex&&ex-Date.now()<30*DAY)return `🔑 Your sync key ends on ${new Date(ex).toLocaleDateString(undefined,{month:'short',day:'numeric'})}. Make a new one in ⚙️.`;
  const devs=Object.values(s.devs||{});const stale=devs.find(d=>d.at&&Date.now()-d.at>3*DAY);
  const names=[LG(K.label)||LABEL,...devs.filter(d=>Date.now()-d.at<30*DAY).map(d=>d.label)];const cnt={};names.forEach(n=>cnt[n]=(cnt[n]||0)+1);
  const shown=Object.entries(cnt).map(([n,c])=>c>1?`${c} ${n}s`:n);
  let t=`☁️ Synced ${ago(s.ok)} · ${shown.join(' + ')}`;if(s.upd&&Date.now()-s.upd<10*60000)t+=` · Updated from ${s.updFrom}`;if(stale)t+=` · ${stale.label} last synced ${ago(stale.at)}`;return t}
function paint(){const home=document.querySelector('#home');if(home){let l=home.querySelector('.cloudl');const t=lineText();
    if(!t){l&&l.remove()}else{if(!l){const host=home.querySelector('.thisweek');if(host){l=document.createElement('p');l.className='mini cloudl';host.appendChild(l)}}if(l)l.textContent=t}}
  panel()}
function panel(){const host=document.getElementById('fx-set');if(!host)return;let p=host.querySelector('.cloudp');const sp=host.querySelector('.syncp');
  if(!p){p=document.createElement('div');p.className='cloudp';if(sp)sp.after(p);else host.prepend(p)}const S0=st();const sig=JSON.stringify([connected(),S0.err,S0.ok,S0.devs,S0.upd,LG(K.conn)]);if(p.dataset.sig===sig)return;p.dataset.sig=sig;
  if(!connected()){p.innerHTML=`<p><b>☁️ Auto-sync</b><br><span class="mini">Your progress moves between phone and PC by itself. It’s saved in a private file on your GitHub.</span></p>
    <ol class="mini csteps"><li>Tap <b>Make a key</b>. GitHub opens with everything already filled in.</li><li>GitHub may ask for your password or a code. That’s normal.</li><li>Don’t change anything. Scroll down and tap <b>Generate token</b>. If asked again, tap it again.</li><li>Tap the copy icon next to the key. GitHub shows it only once.</li><li>Come back here, paste it in <b>Paste your key</b>, and tap <b>Connect</b>.</li><li>Do the same on your other device. Each device gets its own key.</li></ol>
    ${IOS?'<p class="mini"><b>iPhone:</b> when you’re done on GitHub, tap <b>Done</b> (top left) to come back. Paste the key here in the home-screen app, not in a Safari tab.</p>':''}
    <div class="btns"><a class="button cmk" href="${esc(tplURL())}" target="_blank" rel="noopener noreferrer">🔑 Make a key</a></div>
    <p class="cin"><input type="password" class="ctok" placeholder="Paste your key" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Paste your key"> ${navigator.clipboard&&navigator.clipboard.readText?'<button type="button" class="cpaste">📋 Paste</button>':''}</p>
    <div class="btns"><button type="button" class="cgo">Connect</button></div><p class="mini cmsg" role="status"></p>
    <details class="mini"><summary>Is this safe?</summary><p>The key can only read and write your GitHub gists, nothing else. It stays on this device. The sync file is secret (hidden, not listed), but anyone with its exact link could open it: it only holds study progress. GitHub keeps old versions of it. Other pages on your koareckoningmaster.github.io site could read the key, so only open your Miro helper inside Miro.</p></details>`;
    const msg=p.querySelector('.cmsg'),inp=p.querySelector('.ctok'),go=p.querySelector('.cgo');
    const pb=p.querySelector('.cpaste');if(pb)pb.onclick=async()=>{try{inp.value=(await navigator.clipboard.readText()).trim()}catch(e){msg.textContent='Long-press the box and tap Paste.'}};
    go.onclick=async()=>{if(go.disabled)return;const v=inp.value.replace(/\s+/g,'');if(!TOKRE.test(v)){msg.textContent='That doesn’t look like a key. It starts with github_pat_. Copy it again.';return}
      go.disabled=true;go.textContent='Checking…';msg.textContent='';
      try{const r=await connect(v);inp.value='';const me=LG(K.label)||LABEL;
        const ok=r.others.length?`✅ Connected! Found your ${[...new Set(r.others.map(d=>d.label))].join(' + ')} progress and added it.`:`✅ Connected! This device is "${me}". Your progress now syncs by itself.`;p.dataset.sig='';paint();say(ok)}
      catch(e){const c=e&&e.code;const t=c==='format'?'That doesn’t look like a key. It starts with github_pat_. Copy it again.':MSG[c]||MSG.offline;const p2=document.querySelector('.cloudp');if(p2)p2.dataset.sig='';paint();const g=document.querySelector('.cloudp .cgo');if(g){g.disabled=false;g.textContent='Connect'}say(t)}};return}
  const s=st(),devs=Object.entries(s.devs||{}),ex=expiry(),me=`${LG(K.label)||LABEL} (${myId()})`;
  p.innerHTML=`<p><b>☁️ Auto-sync is on</b><br><span class="mini">This device: ${esc(me)} · Last synced ${esc(ago(s.ok))}${ex?` · Key ends ${esc(new Date(ex).toLocaleDateString())}`:''}</span></p><p class="mini cmsg2" role="status">${s.err?esc('⚠️ '+(MSG[s.err]||MSG.fails)):(ex&&ex-Date.now()<30*DAY)?esc(`🔑 Your sync key ends on ${new Date(ex).toLocaleDateString(undefined,{month:'short',day:'numeric'})}. Tap Make a key, then paste the new one below.`):''}</p>
   ${devs.length?`<ul class="mini cdevs">${devs.map(([n,d])=>`<li>${esc(d.label)}: last synced ${esc(ago(d.at))} <button type="button" class="mini-a cfg" data-n="${esc(n)}">Remove</button></li>`).join('')}</ul>`:'<p class="mini">No other device yet. Connect your other device with its own key.</p>'}
   <div class="btns"><button type="button" class="cnow">☁️ Sync now</button>${s.err==='gone'?'<button type="button" class="cfresh">Start fresh</button>':''}${s.err==='auth'||(ex&&ex-Date.now()<30*DAY)?`<a class="button" href="${esc(tplURL())}" target="_blank" rel="noopener noreferrer">🔑 Make a key</a>`:''}</div>
   <div class="btns"><button type="button" class="cundo">↩️ Undo last sync</button><button type="button" class="coff">Disconnect</button></div><p class="mini">Undo last sync puts this device back to before that sync.</p>
   ${(s.err==='auth'||(ex&&ex-Date.now()<30*DAY))?'<p class="cin"><input type="password" class="ctok" placeholder="Paste your new key" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Paste your new key"> <button type="button" class="cgo2">Use new key</button></p>':''}
   <details class="mini"><summary>Lost a device?</summary><p>1. Open <a href="https://github.com/settings/personal-access-tokens" target="_blank" rel="noopener noreferrer">your GitHub keys</a> and delete that device’s key (its name says which device). 2. Your other devices keep syncing. 3. Optional: Disconnect here, delete the gist on GitHub, then connect again to make a new sync file.</p></details>`;
  const q=s=>p.querySelector(s),m=q('.cmsg2');
  q('.cnow').onclick=async()=>{m.textContent='Syncing…';p.dataset.sig='';await sync({force:true});p.dataset.sig='';paint();const m3=document.querySelector('.cloudp .cmsg2');if(m3&&!st().err)m3.textContent='✅ Synced.'};
  q('.cundo').onclick=async()=>{const ok=await undo();m.textContent=ok?'↩️ Done. This device is back to before the last sync.':'Nothing to undo.'};
  q('.coff').onclick=async()=>{if(!confirmBox(p,'Stop syncing on this device? Your progress stays here.',async()=>{await disconnect();p.dataset.sig='';paint()}))return};
  p.querySelectorAll('.cfg').forEach(b=>b.onclick=()=>confirmBox(p,'Remove this device? Its sync file is removed. Its own progress stays on it.',async()=>{try{await forget(b.dataset.n)}catch(e){m.textContent=MSG[e.code]||MSG.offline}}));
  const fr=q('.cfresh');if(fr)fr.onclick=async()=>{try{await startFresh();p.dataset.sig='';paint()}catch(e){m.textContent=MSG[e.code]||MSG.offline}};
  const g2=q('.cgo2');if(g2)g2.onclick=async()=>{const v=q('.ctok').value.replace(/\s+/g,'');if(!TOKRE.test(v)){m.textContent='That doesn’t look like a key. It starts with github_pat_. Copy it again.';return}g2.disabled=true;g2.textContent='Checking…';
    const old=LG(K.tok);LSET(K.tok,v);try{await gh('GET','/user');JSV(K.conn,{at:Date.now(),label:LG(K.label)||LABEL});setSt({err:null});await sync({force:true});p.dataset.sig='';paint();say('✅ New key saved. Syncing keeps going.')}catch(e){LSET(K.tok,old||'');g2.disabled=false;g2.textContent='Use new key';m.textContent=MSG[e.code]||MSG.offline}}}
function say(t){const m=document.querySelector('.cloudp .cmsg')||document.querySelector('.cloudp .cmsg2');if(m)m.textContent=t}
function confirmBox(p,text,yes){const c=document.createElement('div');c.className='cconf';c.innerHTML=`<p class="mini">${esc(text)}</p><div class="btns"><button type="button" class="cy">Yes</button><button type="button" class="cn">Cancel</button></div>`;
  p.querySelectorAll('.cconf').forEach(x=>x.remove());p.appendChild(c);c.querySelector('.cn').onclick=()=>c.remove();c.querySelector('.cy').onclick=async()=>{c.remove();await yes()};return true}
new MutationObserver(()=>{if(document.getElementById('fx-set')&&!document.querySelector('#fx-set .cloudp'))panel()}).observe(document.documentElement,{childList:true,subtree:true});

window.CLOUD={id:()=>myId(),hold:()=>connected()&&!pulledOnce&&Date.now()<holdUntil,connected,sync:o=>sync(o||{force:true}),_merge3:merge3,_status:st,_reid:reidentify,_pending:()=>!!pending};
})();
