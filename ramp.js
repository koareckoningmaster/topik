/* ===== Ramp (unanimous, RAMP1/RAMP2 with every condition merged): teach before testing.
   R2 week-1 ramp · R3 Words first · R4 new-word budget + coverage ordering · R5 first time is free · R6 mastery gate (1 day max)
   R7 adaptive load · R8 baseline on day 4 · R9 help fades · X1 word check-ins · X2 sweet spot · X3 caught words · X4 pace line
   X5 question words · X6 Anki export · X8 glue cards · X9 met-by-dictionary-form · X10 warm-up ladder ===== */
(()=>{
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const A=()=>window.L3API,T=()=>window.TK;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dk=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const today=()=>dk(new Date()),daysAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return dk(d)};
const DAYMS=864e5,tmrw=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()+DAYMS};
const isPaper=()=>/^#(mock|l\d-w5|l\d-e5)/.test(location.hash)||document.body.classList.contains('timing');
const logOn=(dkey,k)=>(((window.logAll?window.logAll():LS.get('topikLog',{}))[dkey]||{})[k])||0;

/* ---------- X9: dictionary form from the GL breakdown ---------- */
const PARTICLE=new Set(['은','는','이','가','을','를','에','에서','도','하고','의','와','과','로','으로','만','까지','부터','에게','한테','께','요','랑','이랑','처럼','보다','마다','밖에','이나','나','든지','이에요','예요','입니다']);
function lemOf(s){const g=(window.GL||{})[s];if(!g)return null;const p=g.split(' · ');const m=p[0];
  if(/^\(.*\)$/.test(m.trim())||PARTICLE.has(s))return {glue:1,s,m};
  if(p.length<2)return {l:s,s,m};
  let f=p.slice(1).join(' · ').split(' + ')[0].trim().replace(/\(.*?\)/g,'').trim();f=f.split(/ or |\//)[0].trim();if(!/^[가-힣]+$/.test(f))f=s;
  if(PARTICLE.has(f))return {glue:1,s,m};return {l:f,s,m}}
const toks=t=>[...new Set(String(t||'').match(/[가-힣]+/g)||[])];
const skipK=new Set(['why','trap','coach','mk','en','how','plan','catch','src','_u','q','q2','model','check','ans']);
const txtOf=o=>{if(typeof o==='string')return o;if(Array.isArray(o))return o.map(txtOf).join(' ');if(o&&typeof o==='object')return Object.keys(o).filter(k=>!skipK.has(k)).map(k=>txtOf(o[k])).join(' ');return ''};
const freq=l=>{const W=window.WIDX||{};return W[l]==null?99999:W[l]};

/* ---------- met store, budget, word queue ---------- */
const MET=()=>LS.get('topikMet',{});
const isMet=l=>!!MET()[l];
function meet(l,info){const M=MET();if(!M[l]){M[l]={d:today(),...info};LS.set('topikMet',M)}}
const newToday=()=>Object.values(MET()).filter(x=>x.d===today()&&x.nw).length+Object.values(LS.get('topikQSeen',{})).filter(d=>d===today()).length+Object.values(LS.get('topikGlueSeenD',{})).filter(d=>d===today()).length;
function budget(){const M=window.TODAY&&window.TODAY();const day=M?M.day:0,wk=M?M.wk:1;return day<=2?8:wk<=2?12:wk<=4?15:20}
const left=()=>Math.max(0,budget()-newToday());
const IV=[1,3,7,14,30];
function wqAdd(l,ok){const Q=LS.get('topikWQ',{});if(!Q[l])Q[l]={b:0,due:tmrw(),n:0};LS.set('topikWQ',Q)}
function wqAns(l,ok){const Q=LS.get('topikWQ',{}),q=Q[l]||{b:0,n:0};if(ok){q.b=Math.min(IV.length-1,q.b+1);q.due=tmrw()+(IV[q.b]-1)*DAYMS}else{q.b=0;q.due=tmrw()}q.n++;Q[l]=q;LS.set('topikWQ',Q)}
const wqDue=()=>{const Q=LS.get('topikWQ',{}),now=Date.now();return Object.keys(Q).filter(l=>Q[l].due<=now).sort((a,b)=>Q[a].due-Q[b].due).slice(0,15)};

/* ---------- word audio ---------- */
let synthOK=null;
function sayWord(l,slow){const i=(window.WIDX||{})[l];
  if(i!=null&&window.L3API){const b=Math.floor(i/250);return A().need(`aud_w${b}.js`).then(()=>{if((window.AUD||{})['w_'+i]){T().play('w_'+i,!!slow);return true}return speak(l,slow)}).catch(()=>speak(l,slow))}
  return Promise.resolve(speak(l,slow))}
function speak(t,slow){try{const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=slow?.6:.9;speechSynthesis.cancel();speechSynthesis.speak(u);return true}catch(e){return false}}

/* ---------- irregular note (R3 c), only when the item's form differs ---------- */
function irreg(l,s){if(!l||!s||l===s)return '';const st=l.slice(0,-1),last=st.slice(-1),code=last.charCodeAt(0)-0xac00;if(code<0||code>11171)return '';const jong=code%28;
  if(jong===17&&/[워와운울]/.test(s.slice(st.length-1,st.length+1)))return '(ㅂ → 우)';
  if(jong===7&&s.startsWith(st.slice(0,-1))&&s.charCodeAt(st.length-1)%28===(0xac00+8)%28&&/[어아으]/.test(s[st.length]||''))return '(ㄷ → ㄹ)';
  if(last==='르'&&/[ㄹ라러]/.test(s))return '(르 → ㄹㄹ)';
  return ''}

/* ---------- R3: which words to pre-teach for an item ---------- */
function pickWords(it){const ans=(it.o&&it.a!=null)?toks(it.o[it.a]).map(lemOf).filter(x=>x&&!x.glue).map(x=>x.l):[];const ansSet=new Set(ans);
  const central=toks((it.lines||[]).map(x=>x[1]).join(' ')+' '+txtOf({t:it.text,p:it.p,passage:it.passage,stim:it.stim}));const other=toks(txtOf({o:it.o,b:it.blank}));
  const seen=new Map();const add=(t,c)=>{const L=lemOf(t);if(!L||L.glue||!L.l||L.l.length<1)return;if(ansSet.has(L.l)||isMet(L.l))return;if(!seen.has(L.l))seen.set(L.l,{l:L.l,s:t,m:L.m,c})};
  central.forEach(t=>add(t,1));other.forEach(t=>add(t,0));
  return [...seen.values()].sort((a,b)=>(b.c-a.c)||(freq(b.l)-freq(a.l))).slice(0,6)}
function unknownCount(it){const all=toks(txtOf(it));let u=0,n=0;all.forEach(t=>{const L=lemOf(t);if(!L||L.glue)return;n++;if(!isMet(L.l))u++});return {u,n}}

/* example line from a DIFFERENT item (never the item's own line before he listens) */
function exampleFor(l,s,itId){const R=A().reg();for(const k in R){if(k===itId||k.startsWith('mk'))continue;const it=R[k];if(!it.lines)continue;for(let j=0;j<it.lines.length;j++){const line=it.lines[j][1];if(line.includes(s)||line.includes(l.slice(0,-1))&&l.endsWith('다')&&line.length<40){return {ko:line,en:(window.EN||{})[A().lineName(it.id,j)]||'',name:A().lineName(it.id,j),it}}}}return null}

/* ---------- R5 / R9 ---------- */
const SEEN=()=>LS.get('topikSeen',{});
const firstEnc=it=>!isPaper()&&!it._rev&&!SEEN()[it._k||it.id];
function markSeen(it){const S=SEEN();S[it._k||it.id]=1;LS.set('topikSeen',S)}
function peekFree(it){const M=window.TODAY&&window.TODAY();return !isPaper()&&(firstEnc(it)||(M&&M.wk<=2))}

/* ---------- R3 Words first UI (runs inside the item area, before the item) ---------- */
function pre(it,mode){if(LS.get('topikTestNoPre',0))return false;if(isPaper()||!['prac','walk'].includes(mode)||it.model||it.ans)return false;if(it._pre)return false;return pickWords(it).length>0&&left()>0}
function preteach(host,it,go0){it._pre=1;const gs=host.closest('.gs');gs&&gs.classList.add('preteaching');const go=()=>{gs&&gs.classList.remove('preteaching');go0()};const W=pickWords(it).slice(0,Math.max(1,Math.min(6,left()+3)));if(!W.length){go();return}
  let i=0,newN=0;
  const card=()=>{if(i>=W.length||(left()<=0&&newN>0)){host.innerHTML='';go();return}const w=W[i];const ir=irreg(w.l,w.s);const ex=exampleFor(w.l,w.s,it._k||it.id);const emo=(window.WEMO||{})[w.l];
    /* H1/H3: first meeting shows everything at once: word + audio, meaning, an example from ANOTHER sentence (never this question's own line) */
    const hl=ex?esc(ex.ko).replace(esc(w.s),'<b class="whl">'+esc(w.s)+'</b>'):'';
    host.innerHTML=`<div class="wf card pre"><p class="wfh">🆕 Words first · ${i+1} of ${W.length}<button type="button" class="mini-a wfskip">Skip words ›</button></p>
      <div class="wfw"><b class="wl">${esc(w.l)}</b>${w.s!==w.l?`<span class="wsf">→ ${esc(w.s)} <small>(how it appears)</small>${ir?` <small class="wir">${ir}</small>`:''}</span>`:''}</div>
      ${window.PRON_OK&&window.PRON&&window.PRON.word(w.s)?`<p class="wpr">🗣 sounds like [${esc(window.PRON.word(w.s))}]</p>`:''}
      <p class="wm">${emo?`<span class="wemo" aria-hidden="true">${emo}</span> `:''}${esc(w.m)}</p>
      <div class="btns" style="justify-content:center"><button type="button" class="wsay">🔊 Hear it</button><button type="button" class="wslow">🐢 Slow</button></div>
      ${ex?`<div class="wexb"><p class="ko wex">${hl}</p>${ex.en?`<p class="mini">${esc(ex.en)}</p>`:''}<div class="btns"><button type="button" class="mini-a wexp">🔊 Example</button><button type="button" class="mini-a wexs">🐢 Slow</button></div></div>`:''}
      <p class="mini">🗣️ Say the word out loud once.</p>
      <div class="btns wkn"><button type="button" class="pri" data-kn="0">🆕 New to me</button><button type="button" data-kn="1">✅ Already knew it</button></div>
      <p class="mini wfn">🆕 words join your Review. Max 6 a question, rarest first.</p></div>`;
    const say=()=>sayWord(w.l);setTimeout(say,250);host.querySelector('.wsay').onclick=say;host.querySelector('.wslow').onclick=()=>sayWord(w.l,true);
    const xb=host.querySelector('.wexp');if(xb){xb.onclick=()=>{A().needIt(ex.it).then(()=>T().play(ex.name))};host.querySelector('.wexs').onclick=()=>{A().needIt(ex.it).then(()=>T().play(ex.name,true))}}
    host.querySelectorAll('[data-kn]').forEach(b=>b.onclick=()=>{const kn=b.dataset.kn==='1';if(!kn)newN++;meet(w.l,{m:w.m,s:w.s,src:it._k||it.id,nw:!kn,ex:ex?ex.ko:'',exen:ex?ex.en:''});wqAdd(w.l);
      if(kn){/* "already knew it" still gets one ears-first check on day 7 (familiarity is not knowing) */const Q=LS.get('topikWQ',{});if(Q[w.l]&&Q[w.l].n===0){Q[w.l].b=2;Q[w.l].due=tmrw()+6*DAYMS;LS.set('topikWQ',Q)}}else wqAns(w.l,false);i++;card()});
    host.querySelector('.wfskip').onclick=()=>{host.innerHTML='';go()}};
  card()}

/* ---------- R4: order a set by coverage; cap by the day's plan; X10-friendly ---------- */
function prepSet(g,items){const prog=LS.get('topikSetProg',{});const doneK=new Set(prog[g.id]||[]);let rest=items.filter(it=>!doneK.has(it._k||it.id));
  const P=plan();const cap=P.gym||rest.length;
  const d0=P.day===0,easy=x=>(x.len<=2?0:1)+(/이어질 수 있는 말/.test(x.it.q||'')?0:1);
  rest=rest.map(it=>({it,c:unknownCount(it),len:(it.lines||[]).length})).sort((a,b)=>(d0?easy(a)-easy(b):0)||(a.c.u-b.c.u)||(a.len-b.len)).map(x=>x.it);
  let out=rest.slice(0,cap);
  if(out.length<cap){const G=window.GYM||[];for(const g2 of G){if(g2.id===g.id||(g2.lv||3)!==(g.lv||3))continue;const d2=new Set(prog[g2.id]||[]);const more=g2.items.filter(x=>!d2.has(x.id)).map(x=>({...x,_k:x.id,plays:g2.plays,_set:g2.id}));more.forEach(()=>A().need(`aud_gym_${g2.id}.js`));out=out.concat(more.slice(0,cap-out.length));if(out.length>=cap)break}}
  /* budget deferral: an item whose pre-teach exceeds what's left waits (keep at least 3) */
  if(out.length>3){const L=left();out=out.filter((it,i)=>i<3||pickWords(it).length<=L+2)}
  return out}
function setDone(g,items){const prog=LS.get('topikSetProg',{});items.forEach(it=>{const sid=it._set||g.id;prog[sid]=prog[sid]||[];const k=it._k||it.id;if(!prog[sid].includes(k))prog[sid].push(k)});LS.set('topikSetProg',prog);
  return (prog[g.id]||[]).length>=g.items.length}
function setComplete(gid){const g=(window.GYM||[]).find(x=>x.id===gid);if(!g)return false;return ((LS.get('topikSetProg',{})[gid])||[]).length>=g.items.length}

/* ---------- R2 + R6 + R7 + R8 + X10: the day's plan ---------- */
const TYPE_UNIT=[[/이어질 수 있는 말/,'l48'],[/이어서 할 행동/,'l912'],[/중심 생각/,'l1719'],[/같은 것|일치/,'l13']];
function ydayAcc(){const y=daysAgo(1),ft=logOn(y,'ft'),fc=logOn(y,'fc');return ft>=8?{ft,fc,p:fc/ft}:null}
function plan(day,wk){const M0=day==null?(window.TODAY&&window.TODAY()):null;if(day==null){day=M0?M0.day:0;wk=M0?M0.wk:1}
  const P={day,wk,gym:null,g:null,unit:'full',cpHide:false,words:false,ladder:null,notes:[]};
  if(wk===1){if(day===0){P.gym=3;P.g=1;P.gHalf=1;P.unit='none';P.words=true}
    else if(day===1){P.gym=4;P.g=1;P.unit='meet';P.words=true}
    else if(day<=3){P.gym=5;P.g=1;P.words=day<=3}
    if(day<3)P.cpHide=true}
  if(day<=2)P.ladder=ladderFor(day);
  /* R7 adaptive (only new grammar/unit items shrink; never Review, gym, Deep, playlist, writing, checkpoints) */
  const ya=ydayAcc();if(ya){const base=P.g==null?(wk<=4?2:1):P.g;if(ya.p<.7){P.g=Math.max(1,base-1);P.notes.push(`🌱 Lighter today: yesterday was ${Math.round(ya.p*100)}% first try. One less new grammar story, more review.`);P.light=1}
    else if(ya.p>.9){P.g=Math.min(3,base+1);P.notes.push(`🚀 Yesterday was ${Math.round(ya.p*100)}% first try: one extra grammar story today.`)}}
  /* R6 mastery gate, 1 day max per story/unit */
  const gate=LS.get('topikGate',{});const GL2=LS.get('topikGLast',null);
  if(GL2&&GL2.d!==today()){const gs=LS.get('topikGSRS',{})[GL2.key+':'+GL2.i];const held=gate.g&&gate.g.id===GL2.key+':'+GL2.i;
    if(gs&&gs.box===0&&gs.n>0&&(!held||gate.g.d===today())){P.gGate=GL2.name||'your last grammar story';if(!held){gate.g={id:GL2.key+':'+GL2.i,d:today()};LS.set('topikGate',gate)}P.notes.push(`🔒 Locking in ${P.gGate} before the next one: its check-in is in Review today.`)}}
  const UL=LS.get('topikULast',null);
  if(UL&&UL.d!==today()&&A()){const R=A().reg(),RV=LS.get('topikReview',{}),ks=Object.keys(R).filter(k=>R[k]._u&&R[k]._u[1]===UL.id);const miss=ks.filter(k=>RV[k]&&RV[k].due<=Date.now()+DAYMS).length;const held=gate.u&&gate.u.id===UL.id;
    if(ks.length&&miss/ks.length>=.2&&(!held||gate.u.d===today())){P.uGate=UL.name||UL.id;if(!held){gate.u={id:UL.id,d:today()};LS.set('topikGate',gate)}P.notes.push(`🔒 Locking in ${P.uGate}: its missed questions are in Review today. The next unit opens tomorrow.`)}}
  return P}
function ladderFor(day){const G=window.GYM||[];if(!G.length)return null;const prog=LS.get('topikSetProg',{});let it=null;for(const g of G){if((g.lv||3)!==3)continue;const d=new Set(prog[g.id]||[]);const x=g.items.find(y=>!d.has(y.id));if(x){it=x;break}}
  if(!it)return null;const m=TYPE_UNIT.find(([re])=>re.test(it.q||''));return m?m[1]:'l48'}
const stepsOf=id=>(LS.get('topikSteps',{})[id])||[];
const meetLadderDone=id=>{const s=stepsOf(id);return s.includes(0)&&s.includes(1)};

/* ---------- events from the app ---------- */
window.addEventListener('topik:gstep',e=>{const d=e.detail||{};if(d.s>=2)window.dayLog&&window.dayLog('gp')});
window.addEventListener('topik:gdone',e=>{const d=e.detail||{};LS.set('topikGLast',{key:d.key,i:d.i,name:d.name,d:today()})});
window.addEventListener('topik:udone',e=>{const d=e.detail||{};LS.set('topikULast',{id:d.id,name:d.name,d:today()})});

/* ---------- X1 word check-in (inside 🔁 Review) ---------- */
function wordBox(host,onDone){const due=wqDue();let i=0;const M=MET();
  const nx=()=>{if(i>=due.length){host.innerHTML='<p class="ko" style="text-align:center">✅ Word check-in done!</p>';onDone&&onDone();return}const l=due[i],m=M[l]||{};
    host.innerHTML=`<div class="wf wck"><p class="wfh">🔤 Word ${i+1} of ${due.length} · ears first</p><div class="btns" style="justify-content:center"><button type="button" class="pri wsay">🔊 Hear the word</button></div><p class="mini">Say the meaning in your head, then reveal.</p><button type="button" class="wrev">👀 Reveal</button>
      <div class="wans" hidden><p class="wl" style="font-size:28px;font-weight:700">${esc(l)}</p><p class="wm">${(window.WEMO||{})[l]?`<span class="wemo" aria-hidden="true">${(window.WEMO||{})[l]}</span> `:''}${esc(m.m||(window.GL||{})[l]||'')}</p>${m.ex?`<p class="ko wex">${esc(m.ex)}</p>${m.exen?`<p class="mini">${esc(m.exen)}</p>`:''}`:''}<div class="btns" style="justify-content:center"><button type="button" data-kn="1">✅ Knew it</button><button type="button" data-kn="0">🔁 Not yet</button></div></div></div>`;
    const say=()=>sayWord(l);setTimeout(say,200);host.querySelector('.wsay').onclick=say;host.querySelector('.wrev').onclick=e=>{e.currentTarget.remove();host.querySelector('.wans').hidden=false};
    host.querySelectorAll('[data-kn]').forEach(b=>b.onclick=()=>{wqAns(l,b.dataset.kn==='1');i++;nx()})};nx()}

/* ---------- Round H: instruction sentences, first meeting (H2) + their review (H2d) ---------- */
const QSEEN=()=>LS.get('topikQSeen',{});
const qqAdd=i=>{const Q=LS.get('topikQQ',{});if(!Q[i])Q[i]={b:0,due:tmrw(),n:0};LS.set('topikQQ',Q)};
function qqAns(i,ok){const Q=LS.get('topikQQ',{}),q=Q[i]||{b:0,n:0};if(ok){q.b=Math.min(IV.length-1,q.b+1);q.due=tmrw()+(IV[q.b]-1)*DAYMS}else{q.b=0;q.due=tmrw()}q.n++;Q[i]=q;LS.set('topikQQ',Q)}
const qqDue=()=>{const Q=LS.get('topikQQ',{}),now=Date.now();return Object.keys(Q).filter(i=>Q[i].due<=now).sort((a,b)=>Q[a].due-Q[b].due).map(Number).slice(0,8)};
/* old deck finished before Round H: everything counts as met; reviews spread over ~5 days so Review doesn't spike */
(()=>{try{if(LS.get('topikQDone',0)&&!localStorage.getItem('topikQSeen')){const S={},Q={};(window.RAMPQ||[]).forEach((q,i)=>{S[i]=daysAgo(1);Q[i]={b:0,due:tmrw()+Math.floor(i/3)*DAYMS,n:0}});LS.set('topikQSeen',S);LS.set('topikQQ',Q)}}catch(e){}})();
function stemsToday(P){const S=QSEEN(),out=[];const sch=window.RAMPQSCHED||{};Object.keys(sch).map(Number).sort((a,b)=>a-b).forEach(d=>{if(d<=P.day)sch[d].forEach(i=>{if(!(i in S)&&!out.includes(i))out.push(i)})});return out.slice(0,6)}
/* which instruction sentence an item uses (wording varies on real papers, so match by key phrase) */
function stemFor(it){if(!it||it.model||it.ans)return -1;const q=String(it.q||'')+' '+String(it.q2||'');const L=!!it.lines;
  if(/이어서 할 행동/.test(q))return 1;if(/이어질/.test(q))return 0;if(/일치/.test(q))return 2;if(/그림|그래프/.test(q)&&L)return 3;if(/중심 생각/.test(q))return L?4:14;
  if(/들은 내용/.test(q))return 5;if(/의도/.test(q))return 6;if(/하고 있는지/.test(q))return 7;if(/누구인지/.test(q))return 8;if(/들어갈/.test(q)||(it.blank&&!L))return 9;
  if(/밑줄/.test(q))return 10;if(/무엇에 대한/.test(q))return 11;if(/배열|순서/.test(q))return 13;if(/같은 것/.test(q)&&!L)return 12;return -1}
const stemNeed=(it,mode)=>{if(LS.get('topikTestNoPre',0)||isPaper()||!['prac','walk','rev'].includes(mode))return -1;const i=stemFor(it);return i>=0&&!(i in QSEEN())?i:-1};
function stemGroups(i){const G=(window.RAMPQG||[])[i]||[],B=(window.RAMPQB||[])[i]||[];let bi=0;const nz=x=>x.replace(/\s/g,'');
  return G.map(([ko,en])=>{const parts=[];let acc='';while(bi<B.length&&nz(acc)!==nz(ko)){parts.push(B[bi]);acc+=B[bi][0];bi++}return {ko,en,parts}})}
function stemHTML(i,o){const q=(window.RAMPQ||[])[i],pv=(window.RAMPQPV||[])[i]||{lab:'',row:[]};const seen=new Set(LS.get('topikQChunks',[]));
  const gs=stemGroups(i).map(g=>{const det=g.parts.filter(p=>p[1]||g.parts.length>1).map(p=>`${esc(p[1]||p[0])} · ${esc(p[2])}`);
    return `<button type="button" class="tile qch${seen.has(g.ko)?' seen':''}"><span class="k">${esc(g.ko)}</span><span class="e">${esc(g.en)}</span>${det.length?`<span class="wd">${det.join('<br>')}</span>`:''}${seen.has(g.ko)?'<span class="sn">seen ✓</span>':''}</button>`}).join('');
  return `<p class="ko wq">${esc(q[0])}</p><p class="wm qen">${esc(q[1])}</p>
    <div class="btns" style="justify-content:center"><button type="button" class="wsay">🔊 Hear it</button><button type="button" class="wslow">🐢 Slow</button></div>
    <div class="tiles qbk">${gs}</div>
    <div class="qpv" role="img" aria-label="On the test, ${esc(pv.lab)}: ${esc(pv.row.join(', then '))}"><p class="qpl">ON THE TEST · ${esc(pv.lab)}</p><p class="qpr">${pv.row.map(esc).join(' <span class="ar">→</span> ')}</p></div>`}
function stemWire(box,i){const say=s=>{A().need('aud_ramp.js').then(()=>T().play('rq_'+i,!!s))};setTimeout(()=>say(),300);box.querySelector('.wsay').onclick=()=>say();box.querySelector('.wslow').onclick=()=>say(true);
  box.querySelectorAll('.qch').forEach(c=>c.onclick=()=>{box.querySelectorAll('.qch.on').forEach(x=>x.classList.remove('on'));c.classList.add('on');say()})}
/* dictionary-form glosses for instruction-sentence words (linguist-checked) */
const QDICT={"다음": "next, following", "대화": "conversation", "잘": "well, carefully", "듣다": "to listen, to hear", "이어지다": "to follow, to continue", "수": "way, ability (-(으)ㄹ 수 있다 = can)", "있다": "to be, to exist, to have", "말": "words, speech", "고르다": "to choose", "여자": "woman", "잇다": "to connect; 이어서 = next", "하다": "to do", "행동": "action", "알맞다": "to be suitable, right", "것": "thing, one", "내용": "content", "일치하다": "to match", "그림": "picture", "남자": "man", "중심": "center", "생각": "thought, idea", "맞다": "to be correct", "말하다": "to say, to speak", "의도": "intention", "무엇": "what", "누구": "who", "들어가다": "to go in", "가장": "most", "밑줄": "underline", "치다": "to draw (a line), to hit", "부분": "part", "의미": "meaning", "비슷하다": "to be similar", "대하다": "to be about, to face", "글": "text, writing", "같다": "to be the same, to be like", "순서": "order", "배열하다": "to arrange", "위": "above, top"};
function stemMet(i){const S=QSEEN();if(!(i in S)){S[i]=today();LS.set('topikQSeen',S)}qqAdd(i);const C=new Set(LS.get('topikQChunks',[]));stemGroups(i).forEach(g=>C.add(g.ko));LS.set('topikQChunks',[...C]);
  toks(((window.RAMPQ||[])[i]||[''])[0]).forEach(t=>{const L=lemOf(t);if(L&&!L.glue)meet(L.l,{m:QDICT[L.l]||L.m,s:t,src:'stem',nw:false})})}
/* inline: the first time an item of a new type appears, the full first-meeting card comes first (never the hidden version) */
function stemCard(host,i,go){A().need('aud_ramp.js');host.innerHTML=`<div class="wf card qs"><p class="wfh">📝 New question type · meet its instruction first</p>${stemHTML(i)}<p class="mini">🗣️ Say it out loud once. You’ll see this sentence above every question of this type.</p><div class="btns" style="justify-content:center"><button type="button" class="pri qok">✅ Got it, show me the question</button></div></div>`;
  stemWire(host,i);host.querySelector('.qok').onclick=()=>{stemMet(i);host.innerHTML='';go()}}
/* review (H2d): printed sentence first, as on the paper; audio second and only for listening sentences */
function qBox(host,onDone){const due=qqDue();let n=0;
  const nx=()=>{if(n>=due.length){host.innerHTML='<p class="ko" style="text-align:center">✅ Question sentences done!</p>';onDone&&onDone();return}const i=due[n],q=(window.RAMPQ||[])[i];
    host.innerHTML=`<div class="wf wck"><p class="wfh">📝 Question sentence ${n+1} of ${due.length}</p><p class="ko wq">${esc(q[0])}</p><p class="iq" style="text-align:center">What does this question want you to do?</p>
      ${i<=8?'<div class="btns" style="justify-content:center"><button type="button" class="mini-a qsay">🔊 Hear it (it is read aloud on the test)</button></div>':''}
      <button type="button" class="pri wrev">👀 Check</button><div class="wans" hidden><p class="wm">${esc(q[1])}</p><div class="tiles qbk">${stemGroups(i).map(g=>`<span class="tile qch"><span class="k">${esc(g.ko)}</span><span class="e">${esc(g.en)}</span></span>`).join('')}</div>
      <div class="btns" style="justify-content:center"><button type="button" data-kn="1">✅ I knew it</button><button type="button" data-kn="0">🔁 Not yet</button></div></div></div>`;
    const qs=host.querySelector('.qsay');if(qs)qs.onclick=()=>{A().need('aud_ramp.js').then(()=>T().play('rq_'+i))};host.querySelector('.wrev').onclick=e=>{e.currentTarget.remove();host.querySelector('.wans').hidden=false};
    host.querySelectorAll('[data-kn]').forEach(b=>b.onclick=()=>{qqAns(i,b.dataset.kn==='1');n++;nx()})};nx()}

/* ---------- X8: glue cards (days 1–4) ---------- */
function glueToday(day){if(day==null){const P=plan();day=P.day}if(day>3)return [];const seen=LS.get('topikGlueSeen',[]);return (window.RAMPGLUE||[]).map((g,i)=>({g,i})).filter(x=>!seen.includes(x.i)).slice(0,3)}
function wordsDeck(root,h){if(h==='words-mine'){myWords(root);return}const P=plan();const deck=[];
  const st=stemsToday(P);st.forEach(i=>deck.push({k:'q',i}));
  /* budget: instruction sentences are required (all Q1–20 by day 3); glue fills only the room that's left */
  glueToday().slice(0,Math.max(0,left()-st.length)).forEach(x=>deck.push({k:'g',...x}));
  const mine='<p class="mini" style="text-align:center;margin-top:14px"><a href="#words-mine">📋 My words ›</a> · everything you’ve met, with English</p>';
  if(!deck.length){root.innerHTML=`<main class="wrap"><section class="card"><h2 class="sec">🆕 Words first</h2><p>✅ Nothing new here today. Your new words arrive right before each question.</p><a class="startbtn" href="#home">Back to Today</a>${mine}</section></main>`;window.dayLog&&window.dayLog('wd');return}
  A().need('aud_ramp.js');let n=0;
  root.innerHTML=`<main class="wrap"><section class="card"><h2 class="sec">🆕 Words first</h2><p class="mini">${deck.some(x=>x.k==='q')?'TOPIK prints an instruction above every question. Today you meet the ones for today’s questions. Everything is shown: read the English, hear it, say it once.':'Little words that glue sentences together. Read, hear, say it once.'}</p><div class="wdk"></div>${mine}</section></main>`;
  const box=root.querySelector('.wdk');
  const nx=()=>{if(n>=deck.length){window.dayLog&&window.dayLog('wd');box.innerHTML=`<p class="ko" style="text-align:center">✅ Done! You'll see these above your questions today.</p><a class="startbtn" href="#home">Back to Today</a>`;return}const c=deck[n];
    if(c.k==='q'){const i=c.i;box.innerHTML=`<div class="wf qs"><p class="wfh">📝 Question words · ${n+1} of ${deck.length}</p>${stemHTML(i)}<p class="mini">🗣️ Say it out loud once.</p><div class="btns" style="justify-content:center"><button type="button" class="pri qok">✅ Got it</button><button type="button" class="qag">🔁 Show again later</button></div></div>`;
      stemWire(box,i);box.querySelector('.qok').onclick=()=>{stemMet(i);n++;nx()};box.querySelector('.qag').onclick=()=>{stemMet(i);deck.push(c);n++;nx()}}
    else{const g=c.g;box.innerHTML=`<div class="wf"><p class="wfh">🧩 Glue · ${n+1} of ${deck.length}<button type="button" class="mini-a wknow">I know this ›</button></p><p class="wl" style="font-size:30px;font-weight:700;text-align:center">${esc(g[0])}</p><p class="wm" style="text-align:center">${esc(g[1])}</p><p class="ko wex" style="text-align:center">${esc(g[2])}</p><p class="mini" style="text-align:center">${esc(g[3])}</p><div class="btns" style="justify-content:center"><button type="button" class="wsay">🔊 Hear the example</button><button type="button" class="wslow">🐢 Slow</button><button type="button" class="pri wok">Got it ›</button></div></div>`;
      const say=s=>T().play('rg_'+c.i,!!s);setTimeout(()=>say(),300);box.querySelector('.wsay').onclick=()=>say();box.querySelector('.wslow').onclick=()=>say(true);
      const fin=()=>{const s=LS.get('topikGlueSeen',[]);if(!s.includes(c.i)){s.push(c.i);LS.set('topikGlueSeen',s)}const D=LS.get('topikGlueSeenD',{});if(!D[c.i]){D[c.i]=today();LS.set('topikGlueSeenD',D)}n++;nx()};box.querySelector('.wok').onclick=fin;box.querySelector('.wknow').onclick=fin}};
  nx()}

/* ---------- H6: 📋 My words — a map of everything you've met (no tests, no scores) ---------- */
function myWords(root){const M=MET(),S=QSEEN();let mode=LS.get('topikMWMode','today'),qry='';const pd=d=>{const x=String(d||'').split('-').map(Number);return x.length===3?new Date(x[0],x[1]-1,x[2]).getTime():0};
  const lab=d=>{if(!d)return'';if(d===today())return'today';if(d===daysAgo(1))return'yesterday';const t=new Date(pd(d));return t.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})};
  const gram=[];[['b1','topikGW_b1','topikG125',window.G,window.S,''],['b2','topikGW_b2','topikG2650',window.G2,window.S2,'b']].forEach(([k,wk,dk2,G,SS,ap])=>{if(!G||!SS)return;let a=[],b=[];try{a=JSON.parse(localStorage.getItem(wk)||'[]');b=JSON.parse(localStorage.getItem(dk2)||'[]')}catch(e){}
    [...new Set([...a,...b])].sort((x,y)=>x-y).forEach(i=>{if(G[i]&&SS[i])gram.push({k,i,g:G[i].g,m:SS[i].eli5||'',au:SS[i].sc&&SS[i].sc[0]?ap+'e'+i+'_'+SS[i].sc[0].ex:null,bundle:'aud_'+k+'.js'})})});
  const draw=()=>{const q=qry.trim().toLowerCase(),hit=(...xs)=>!q||xs.some(x=>String(x||'').toLowerCase().includes(q)),inMode=d=>mode==='all'||d===today();
    const Q=Object.keys(S).map(Number).sort((a,b)=>a-b).filter(i=>inMode(S[i])).filter(i=>hit(RQ(i)[0],RQ(i)[1]));
    const W=Object.entries(M).map(([l,v])=>[l,QDICT[l]?{...v,m:QDICT[l]}:v]).filter(([l,v])=>inMode(v.d)).filter(([l,v])=>hit(l,v.m,v.s,v.ex)).sort((a,b)=>pd(b[1].d)-pd(a[1].d));
    const Gr=mode==='all'?gram.filter(g=>hit(g.g,g.m)):[];const total=Q.length+W.length+Gr.length;
    const qRows=(from,to,title)=>{const xs=Q.filter(i=>i>=from&&i<=to);return xs.length?`<h3 class="tlh">${title}</h3>`+xs.map(i=>`<div class="mwr"><div><p class="ko mk">${esc(RQ(i)[0])}</p><p class="mm">${esc(RQ(i)[1])}</p><p class="mx">${esc(((window.RAMPQPV||[])[i]||{}).lab||'')}</p></div><div class="mwa"><small>${lab(S[i])}</small><button type="button" class="mini-a" data-rq="${i}" aria-label="Listen">🔊</button></div></div>`).join(''):''};
    root.querySelector('.mwl').innerHTML=(total?'':`<p class="mini" style="text-align:center;margin:18px 0">${mode==='today'?'Nothing met yet today. Switch to All, or start today’s plan.':'Words you meet show up here.'}</p>`)+
      (Q.length?`<h2 class="sec">📝 Question sentences · ${Q.length}</h2>`+qRows(0,8,'Listening')+qRows(9,14,'Reading'):'')+
      (W.length?`<h2 class="sec">🔤 Words · ${W.length}</h2>`+W.map(([l,v])=>{const e=(window.WEMO||{})[l];return `<div class="mwr"><div><p class="ko mk">${esc(l)}</p><p class="mm">${e?`<span class="wemo" aria-hidden="true">${e}</span> `:''}${esc(v.m||(window.GL||{})[l]||'')}</p>${v.ex?`<p class="mx ko">${esc(v.ex)}</p>${v.exen?`<p class="mx">${esc(v.exen)}</p>`:''}`:''}</div><div class="mwa"><small>${lab(v.d)}</small><button type="button" class="mini-a" data-mw="${esc(l)}" aria-label="Listen">🔊</button></div></div>`}).join(''):'')+
      (Gr.length?`<h2 class="sec">🧩 Grammar · ${Gr.length}</h2>`+Gr.map(g=>`<div class="mwr gram"><div><p class="ko mk">${esc(g.g)}</p><p class="mm">${esc(g.m)}</p></div><div class="mwa">${g.au?`<button type="button" class="mini-a" data-ga="${esc(g.au)}" data-gb="${esc(g.bundle)}" aria-label="Listen">🔊</button>`:''}</div></div>`).join(''):(mode==='today'&&gram.length?'<p class="mini">🧩 Grammar you’ve met is under <b>All</b>.</p>':''));
    root.querySelectorAll('[data-rq]').forEach(b=>b.onclick=()=>{A().need('aud_ramp.js').then(()=>T().play('rq_'+b.dataset.rq))});
    root.querySelectorAll(".mwl [data-mw]").forEach(b=>b.onclick=()=>sayWord(b.dataset.mw));
    root.querySelectorAll('[data-ga]').forEach(b=>b.onclick=()=>{A().need(b.dataset.gb).then(()=>T().play(b.dataset.ga))});
    const sb=root.querySelector('.mws');sb.hidden=!(qry||total>20)};
  const RQ=i=>(window.RAMPQ||[])[i]||['',''];
  root.innerHTML=`<main class="wrap"><section class="card"><h2 class="sec">📋 My words</h2><p class="mini">Everything you’ve met, with English. A map to look things up, not a test. Tap 🔊 to hear any of it.</p>
    <div class="btns mwmode" role="group" aria-label="Show"><button type="button" data-m="today" aria-pressed="${mode==='today'}">Today</button><button type="button" data-m="all" aria-pressed="${mode==='all'}">All</button><button type="button" class="mini-a mwtw">📘 Test words ›</button></div>
    <input type="search" class="mws" placeholder="Search Korean or English" autocomplete="off" hidden><div class="mwl"></div></section></main>`;
  root.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;LS.set('topikMWMode',mode);root.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  root.querySelector('.mws').oninput=e=>{qry=e.target.value;draw()};root.querySelector('.mwtw').onclick=()=>window.TWOPEN&&window.TWOPEN();
  draw();setTimeout(()=>{const t=document.querySelector('.ttx');if(t)t.textContent='My words'},80)}

window.EXTRA=window.EXTRA||{};window.EXTRA.words={build:wordsDeck,rebuild:true};

/* ---------- X3: words you caught ---------- */
function caught(box,it){if(box.querySelector('.caught'))return;const M=MET();const ls=[];toks(txtOf(it)).forEach(t=>{const L=lemOf(t);if(L&&!L.glue&&M[L.l]&&M[L.l].src!=='stem'&&(Date.now()-new Date(M[L.l].d.replace(/-/g,'/')).getTime())<14*DAYMS&&!ls.includes(L.l))ls.push(L.l)});
  if(!ls.length)return;const mw=box.querySelector('.mw');if(!mw)return;mw.insertAdjacentHTML('beforeend',`<div class="caught mini">✅ You caught ${ls.length} of your new word${ls.length>1?'s':''}: ${ls.map(l=>`<button type="button" class="cw" data-l="${esc(l)}">${esc(l)}</button>`).join(' ')}</div>`);
  mw.querySelectorAll('.cw').forEach(b=>b.onclick=()=>sayWord(b.dataset.l))}

/* ---------- X2 sweet spot, X4 pace (lines for the THIS WEEK card) ---------- */
function weekLines(M){const out=[];const ya=ydayAcc();const t=logOn(today(),'ft'),c=logOn(today(),'fc');
  out.push(`🎯 Sweet spot: about 8 in 10 right on the first try${ya?` · yesterday ${Math.round(ya.p*100)}%`:t?` · today so far ${c}/${t}`:''}`);
  const d=A().done(),n3=(window.L3U||[]).filter(u=>d.has(u.id)).length,exp=Math.min(25,(M.wk-1)*4);out.push(`📗 3급 units ${n3}/25 · plan pace: ${exp} by now`);
  if(M.wk>=4&&exp-n3>=4)out.push('Behind by 4+ units: one 🚀 Intense day this week catches up.');
  if(M.wk>=5&&M.wk<=6)out.push('Week 6’s official paper decides 3급 or 4급 for this test date (110 = go for 4급).');
  return out.concat(plan().notes)}

/* ---------- X6 export met words (UTF-8 CSV, every field quoted) ---------- */
function exportCSV(){const M=MET(),since=LS.get('topikMetExp',null);const rows=Object.entries(M).filter(([l,v])=>v.nw!==undefined&&v.src!=='stem'&&(!since||v.d!==undefined&&new Date(v.d.replace(/-/g,'/'))>=new Date(since.replace(/-/g,'/'))));
  const q=s=>'"'+String(s==null?'':s).replace(/"/g,'""')+'"';const csv='﻿'+[['Korean','Dictionary form','Meaning','Source sentence','Sentence English','Date met'].map(q).join(','),...rows.map(([l,v])=>[v.s||l,l,v.m||'',v.ex||'',v.exen||'',v.d].map(q).join(','))].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=`topik-met-words-${today()}.csv`;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);LS.set('topikMetExp',today());return rows.length}

function pronLines(d,it){if(!window.PRON_OK||!window.PRON||!it._deep||isPaper()||!it.lines)return;const ls=d.querySelectorAll('.ln');ls.forEach((el,j)=>{const L=it.lines[j];if(!L)return;const p=window.PRON.line(L[1]);if(p&&!el.nextElementSibling?.classList.contains('prl'))el.insertAdjacentHTML('afterend',`<p class="mini prl">🗣 sounds like: ${esc(p)}</p>`)})}
window.RAMP={stemNeed,stemCard,qBox,qqDue,myWords,stemFor,pronLines,glueToday,lemOf,pickWords,unknownCount,pre,preteach,prepSet,setDone,setComplete,plan,meetLadderDone,firstEnc,markSeen,peekFree,wordBox,wqDue,caught,weekLines,exportCSV,sayWord,budget,left};
})();
