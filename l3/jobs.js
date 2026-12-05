// node l3/jobs.js > /home/claude/jobs3.json : lists every audio clip the 3급 pages can request.
global.window={};const fs=require('fs');
for(const f of ['ch1data','ch2data','ch3data','ch4data','ch5data','ch6data','ch7data','mockdata','units1','units2','units3','mockl'])eval(fs.readFileSync(__dirname+'/'+f+'.js','utf8'));
for(const d of ['l4','l5'])for(const f of ['ch1data','ch2data','mockdata','units'])eval(fs.readFileSync(__dirname+'/../'+d+'/'+f+'.js','utf8'));
for(const f of ['data','mockdata','units'])eval(fs.readFileSync(__dirname+'/../l6/'+f+'.js','utf8'));eval(fs.readFileSync(__dirname+'/../writing.js','utf8'));
eval(fs.readFileSync(__dirname+'/../gym/data.js','utf8'));eval(fs.readFileSync(__dirname+'/../spoken.js','utf8'));eval(fs.readFileSync(__dirname+'/../topics.js','utf8'));
eval(fs.readFileSync(__dirname+'/../ladders.js','utf8'));eval(fs.readFileSync(__dirname+'/../ladders3.js','utf8'));eval(fs.readFileSync(__dirname+'/../ladders456.js','utf8'));eval(fs.readFileSync(__dirname+'/../ladders_ext.js','utf8'));eval(fs.readFileSync(__dirname+'/../split.js','utf8'));window.SPLITALL();
const NAT={1:'한',2:'두',3:'세',4:'네',5:'다섯',6:'여섯',7:'일곱',8:'여덟',9:'아홉',10:'열',11:'열한',12:'열두',13:'열세',14:'열네',15:'열다섯',20:'스무',30:'서른'};
const SINO=n=>{const d=['','일','이','삼','사','오','육','칠','팔','구'];n=+n;if(n>=100)return String(n);const t=Math.floor(n/10),o=n%10;return (t?(t>1?d[t]:'')+'십':'')+d[o]};
const clean=t=>String(t).replace(/<[^>]+>/g,'').replace(/\(\s*(㉠|㉡|㉢|㉣)?\s*\)/g,' … ').replace(/[㉠㉡㉢㉣]/g,' … ')
  .replace(/(\d+)\s*~\s*(\d+)(주|개월|일|년|명|개|번|살|분)/g,'$1에서 $2$3')
  .replace(/((?:\d+(?:시|월|일|분|년)\s?)*\d+(?:시|월|일|분|년)(?:\([^)]*\))?)\s*~\s*((?:\d+(?:시|월|일|분|년)\s?)*\d+(?:시|월|일|분|년)(?:\([^)]*\))?)/g,(m,x,y)=>x.trim()+'부터 '+y.trim()+'까지').replace(/(\S+)~(\S+?)(?=[\s,.)]|$)/g,'$1부터 $2까지').replace(/\s*~\s*/g,', ')
  .replace(/\b(\d{1,2})권/g,(m,n)=>NAT[+n]?NAT[+n]+' 권':m).replace(/(\d{1,2})개국/g,(m,n)=>SINO(n)+' 개국').replace(/×\s*2/g,', 두 번')
  .replace(/[\u{1F000}-\u{1FFFF}⌀-⏿☀-➿️※•◎▣①②③④⑤]/gu,' ').replace(/\s*\/\s*/g,', ').replace(/\n+/g,' ').replace(/\s+/g,' ').trim();
const OVR={pat_0c:'네, 알겠습니다, 그럴게요.',pat_2:'남자의 요구',pat_2c:'네, 알겠습니다.',pat_3c:'네.',pat_4c:'네, 그게 좋겠어요.',pat_5:'여자의 계획, 제안',pat_6:'여자의 계획, 제안',sig_9:'두 번 말하는 것',nf_0:'접속사',nf_1:'지시어',nf_2:'도',nf_2c:'어디에서도',
 w53t_4c:'앞으로 이용자는 더 늘어날 것으로 전망된다.',w53t_5c:'조사 결과를 통해서 운동하는 사람이 늘었다는 것을 알 수 있다.',w52g_2c:'운동을 많이 한다고 해서 꼭 건강해지는 것은 아니다.',vrkitchen_L3:'신선한 과일을 그대로 한 잔에! 비타민이 가득해요.'};
const out=[];const seen=new Set();
const add=(ch,name,text,voice)=>{if(OVR[name])text=OVR[name];if(!text||seen.has(ch+'|'+name))return;seen.add(ch+'|'+name);const t=clean(text);if(t.length<1)return;out.push({ch,name,text:t,voice:voice||'f'})};
const doItem=(ch,it)=>{
  if(it.lines)it.lines.forEach((l,k)=>{add(ch,`${it.id}_${k}`,l[1],l[0]==='남'?'m':'f');if(it._did)out.forEach(o=>{if(o.name===`${it.id}_${k}`)o.fresh=1})});
  if(it.title&&it.rows)add(ch,it.id+'_t',it.title+'. '+it.rows.map(r=>r[0]+': '+r[1]).join('. '));
  else if(it.text)add(ch,it.id+'_t',(it.title&&!it.title.startsWith('(')?it.title+'. ':'')+it.text);
  if(it.s)Object.keys(it.s).forEach((k,i)=>add(ch,`${it.id}_s${i}`,it.s[k]));
  if(it.ans)it.ans.forEach((a,k)=>add(ch,`${it.id}_a${k}`,a.split(' / ')[0]));
  if(it.model)add(ch,it.id+'_m',it.model);
  if(it.head)add(ch,it.id+'_t',it.head);
  if(it.box&&it.text)add(ch,it.id+'_t',it.text.replace(/\( (㉠|㉡|㉢|㉣) \)/g,' ')+' 보기. '+it.box);
};
const norm=a=>Array.isArray(a)?(a.length>=4?{ko:a[0],it:a[3]}:{ko:a[0],it:a[2]}):{ko:a,it:''};
for(const [pre,list] of [['l3_',window.L3U],['l4_',window.L4U],['l5_',window.L5U],['l6_',window.L6U]])for(const u of list){u.ch=pre+u.id;for(const s of u.steps){
  if(s.items)s.items.forEach(it=>doItem(u.ch,it));
  if(s.k==='ladder')s.rungs.forEach((r,i)=>{if(r.lines)r.lines.forEach((l,j)=>add(u.ch,`${u.id}_L${i}_${j}`,l[1],l[0]==='남'?'m':'f'));else add(u.ch,`${u.id}_L${i}`,r.ko,r.v||'f')});
  if(s.k==='rank'){s.data().forEach((r,i)=>{const n=norm(r);const sy=s.say?s.say(i):[n.ko,n.it];add(u.ch,`${s.rk}_${i}`,sy[0]);if(n.it&&/[가-힣]/.test(sy[1]||''))add(u.ch,`${s.rk}_${i}c`,sy[1])})}
  if(s.k==='game'&&s.g.type==='build')s.g.items.forEach((x,i)=>{});
}}
window.MOCK3L.forEach(it=>doItem('l3m',it));
add('l3m','m53',window.MOCK3.write[2].model);
window.MOCK4L.forEach(it=>doItem('l4m',it));
window.MOCK5L.forEach(it=>doItem('l5m',it));
window.MOCK6L.forEach(it=>doItem('l6m',it));
add('l6m','m54',window.MOCK6.write[0].model);
window.GYM.forEach(g=>g.items.forEach(it=>doItem('gym_'+g.id,it)));
eval(fs.readFileSync(__dirname+'/../gladders.js','utf8'));eval(fs.readFileSync(__dirname+'/../vocab.js','utf8'));eval(fs.readFileSync(__dirname+'/../vladders.js','utf8'));window.VLAD.forEach(L=>L.rungs.forEach((r,j)=>add('gl_vocab',`${L.id}_L${j}`,r.ko,'f')));for(const k of ['b1','b2'])window.GLAD[k].forEach((rs,i)=>rs.forEach((r,j)=>add('gl_'+k,`${k}g${i}_L${j}`,r.ko,'f')));
window.SPOKEN.forEach(x=>x.rungs.forEach((r,i)=>{if(r.lines)r.lines.forEach((l,j)=>add('spoken',`${x.id}_L${i}_${j}`,l[1],l[0]==='남'?'m':'f'));else add('spoken',`${x.id}_L${i}`,r.ko,'f')}));
window.SPOKENQ.forEach(it=>doItem('spoken',it));
window.TOPICS.forEach(P=>{P.words.forEach((w,i)=>add('topics',`${P.id}_w${i}`,w[0]));P.items.forEach(it=>doItem('topics',it))});
console.log(JSON.stringify(out));
