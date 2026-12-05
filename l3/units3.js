// 3급 units, Chapters 5–7.
(()=>{
const U=window.L3U=window.L3U||[];
const co=(items,coach)=>items.map(x=>({...x,coach:x.coach||coach}));
const C5=window.CH5||{},C6=window.CH6||{},C7=window.CH7||{};
const OQ='다음을 순서대로 맞게 배열한 것을 고르십시오.',BQ='다음을 읽고 ( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.',GQ='다음 글 또는 그래프의 내용과 같은 것을 고르십시오.',G3Q='다음을 듣고 알맞은 그래프를 고르십시오.';

/* ===== 읽기 13–15 ===== */
U.push({id:'r1315',ch:5,q:'읽기 13–15번',e:'🧱',ko:'순서 배열',en:'Put the sentences in order',facts:['3 questions','2점 each','first sentence = 2 choices'],
 eli5:`<p>🧱 Four sentences, shuffled. Stack them in the right order like blocks.</p><p>Big trick: the options already tell you the first block is one of <b>two</b> sentences. Pick the one that can stand alone.</p>`,
 recipe:[['2️⃣','The options limit the first sentence to TWO. The one with the bigger, more general idea goes first.'],['🚫','A sentence with a linking word (그리고, 그러나…), a pointing word (이, 그, 저) or “also” -도 can’t be first.'],['🔗','Follow the linking and pointing words to stack the rest.']],
 steps:[{k:'recipe',rq:[['“이 가게에서는…” can be the first sentence.',false,'이 (this) points back to something earlier, so it can’t open the text.'],['The opener is usually the most general sentence.',true,'Yes: big idea first, details after.']]},
  {k:'rank',title:'🚫 Not-first signals',rk:'nf',quiz:false,data:()=>C5.notFirst.map(x=>[x[0],'🚫',null,x[1]]).map(x=>[x[0],x[1],x[3]])},
  {k:'walk',items:co((C5.past||[]).map((x,i)=>({id:'r13w'+i,src:x.src,q:OQ,s:x.s,o:x.o,a:x.a,why:x.steps.join(' ')})),['2️⃣ Which two sentences can be first? (look at the options)','🚫 Kill the one with 이/그/그래서/-도.','🔗 Follow the links.'])},
  {k:'game',intro:'🧱 Tap the sentences in the right order.',g:{type:'order',goal:'Tap the opener first, then the next block…',sets:[...(C5.past||[]).map(x=>({s:x.s,ans:x.o[x.a],why:x.steps[0]})),{s:{'가':'그래서 냉장고에 넣으면 오히려 빨리 상한다.','나':'바나나는 따뜻한 지역에서 자라는 과일이다.','다':'따라서 바나나는 서늘한 실온에 두는 것이 좋다.','라':'이런 과일은 차가운 온도에 약하다.'},ans:['나','라','가','다'],why:'General fact → 이런 과일 → 그래서 → 따라서 (conclusion).'}]}},
  {k:'prac',items:[
   {id:'r13p1',q:OQ,s:{'가':'그래서 많은 사람들이 아침마다 커피를 마신다.','나':'커피에는 잠을 깨우는 성분이 들어 있다.','다':'하지만 커피를 너무 많이 마시면 밤에 잠을 자기 어렵다.','라':'따라서 커피는 하루에 한두 잔만 마시는 것이 좋다.'},o:[['나','가','다','라'],['나','다','가','라'],['다','나','라','가'],['다','라','가','나']],a:0,why:'(다) starts with 하지만 → (나) first. 그래서 (가) → 하지만 (다) → 따라서 (라).'},
   {id:'r13p2',q:OQ,s:{'가':'이 도서관에서는 책 대신 \'사람 책\'을 빌린다.','나':'최근 특별한 도서관이 생겨 화제가 되고 있다.','다':'그 사람과 30분 동안 이야기를 나누면서 직업 경험을 들을 수 있다.','라':'\'사람 책\'은 소방관이나 요리사처럼 다양한 직업을 가진 사람들이다.'},o:[['가','나','라','다'],['가','라','나','다'],['나','가','라','다'],['나','라','다','가']],a:2,why:'(가) has 이 도서관 → (나) first. Then what you borrow (가) → who they are (라) → 그 사람 (다).'},
   {id:'r13p3',q:OQ,s:{'가':'그 후로 나는 매일 아침 그 할머니께 인사를 드린다.','나':'처음 이사 왔을 때 아는 사람이 없어서 외로웠다.','다':'그런데 어느 날 옆집 할머니께서 김치를 가지고 찾아오셨다.','라':'이제 이 동네는 나에게 고향 같은 곳이 되었다.'},o:[['나','다','가','라'],['나','라','다','가'],['다','가','나','라'],['다','나','라','가']],a:0,why:'(다) has 그런데 → (나) first. Lonely → 그런데 grandma came → 그 후로 → 이제 (now).'}]}],
 recap:['Options = 2 possible openers.','No 이/그/그래서/-도 in the opener.','Follow the links like a chain.']});

/* ===== 읽기 16–18 ===== */
U.push({id:'r1618',ch:6,q:'읽기 16–18번',e:'🕳️',ko:'빈칸 채우기',en:'Fill the blank',facts:['3 questions','2점 each','대응 & 종합 types'],
 eli5:`<p>🕳️ A paragraph with a hole. The text always hides a <b>twin</b> of the missing part somewhere else.</p><p><b>대응 (pairs):</b> A goes with B, so A′ goes with… B′! Find the pair. <b>종합 (sum-up):</b> examples first, then a blank that wraps them all up.</p>`,
 recipe:[['👯','대응: find a word or phrase before/after the blank that’s a synonym or similar.'],['🔍','Find the partner of the blank and understand it.'],['🔀','Check the linking word: same direction (그래서) → similar; flip (하지만, -이 아니라) → opposite.'],['🎁','종합: pick the phrase that covers ALL the examples. “-도 마찬가지이다” = the two cases are the same.']],
 steps:[{k:'recipe'},
  {k:'walk',items:co((C6.r16||[]).map((x,i)=>({id:'r16w'+i,src:x.src,q:BQ,text:x.text,o:x.o,a:x.a,why:x.why+' Pair: '+x.pair.join(' ↔ ')})),['👯 Find the partner of the blank.','🔀 Same direction or flipped?','🎯 Pick the matching option.'])},
  {k:'game',intro:'🔀 Same or flip? Linking words decide if the blank is a twin or an opposite.',g:{type:'sort',goal:'After this linking word, is the next part SIMILAR or OPPOSITE?',bins:['🟰 Similar','🔄 Opposite'],items:[['그래서','',0,'그래서 = so, same direction.'],['하지만','',1,'하지만 = but → flip.'],['-이 아니라','',1,'Not A but B → opposite.'],['따라서','',0,'Therefore → follows on.'],['반면에','',1,'On the other hand → contrast.'],['이처럼','',0,'Like this → sums up the same idea.'],['그러나','',1,'But → flip.'],['-도 마찬가지이다','',0,'“Same goes for…” → same.']]}},
  {k:'prac',items:[
   {id:'r16p1',q:BQ,text:'운동을 할 때 물을 마시는 것은 중요하다. 그런데 한꺼번에 많이 마시면 오히려 몸에 부담이 된다. 따라서 물은 ( ) 마시는 것이 좋다.',o:['조금씩 자주','한 번에 많이','운동이 끝난 후에만','차갑게 해서'],a:0,why:'Pair: 한꺼번에 많이 (bad) ↔ 조금씩 자주 (good).'},
   {id:'r16p2',q:BQ,text:'어떤 사람들은 비싼 물건이 무조건 좋다고 생각한다. 하지만 가격이 비싸다고 해서 품질이 항상 좋은 것은 아니다. 그러므로 물건을 살 때는 가격보다 ( ) 확인해야 한다.',o:['물건의 품질을 직접','다른 사람의 가격을','가게의 위치를','물건의 인기를'],a:0,why:'Pair: 가격 ↔ 품질. Price isn’t quality → check the quality.'},
   {id:'r16p3',q:BQ,text:'아이들은 놀이를 하면서 규칙을 지키는 법을 배운다. 또 친구와 함께 문제를 해결하며 협동심을 기른다. 그리고 놀이 속에서 상상력도 커진다. 이처럼 놀이는 아이들에게 ( ).',o:['많은 것을 배우게 해 준다','시간을 낭비하게 만든다','혼자 있는 법을 알려 준다','공부보다 덜 중요하다'],a:0,why:'종합: rules + teamwork + imagination → 이처럼 = it teaches many things.'}]}],
 recap:['Every blank has a twin in the text.','Linking word → same or flip.','이처럼 / 마찬가지 → sum it all up.']});

/* ===== 쓰기 51 ===== */
const K=(a,b)=>[['㉠',a],['㉡',b]];
const W51CK=[K(['드리려고','드리고자','드립니다','주려고','드릴게','드리겠'],['연락해주십시오','연락주십시오','연락해주세요','연락주세요','연락해주시기','연락주시기','연락바랍니다']),K(['다고합니다','다고해요','다고들었','다고하더라'],['어떻게']),K(['빌려줘서','빌려주셔서','빌려주어서'],['돌려주면','돌려드리면'])];
const W52CK=[K(['것은아니','건아니','지는않'],['느끼게','느끼도록']),K(['기때문'],['밝은표정','웃는']),K(['씻어야'],['사용하라고','쓰라고']),K(['저녁에','밤에','자기전에'],['말리고','말려야'])];
const w51walk=(C6.w51||[]).map((x,i)=>({id:'w51w'+i,src:x.src,title:x.title,text:x.text,ans:x.ans,how:x.how,check:W51CK[i]}));
U.push({id:'w51',ch:6,q:'쓰기 51번',e:'✉️',ko:'실용문 빈칸',en:'Fill a notice / message',facts:['2 blanks','10점','one sentence each'],
 eli5:`<p>✉️ A short message or web post with two holes, ㉠ and ㉡. You <b>write</b> one sentence in each.</p><p>Secret: you never invent new ideas. The words you need are already in the title and the text. You just glue them together with the right ending.</p>`,
 recipe:[['🏷️','Public post: read the TITLE. It tells you why it was written (and often the verb).'],['🙋','Who’s writing? Usually “me”. Who’s reading? A boss/teacher → extra polite, no -기 바랍니다.'],['🔧','Find the VERB from the title/text, conjugate it, and always add its object (N을/를).'],['❓','Look right after the blank: . or ? or more grammar?'],['🎩','Public = -(스)ㅂ니다 almost always.'],['♻️','Reuse words from the text. Accuracy first: easy, correct Korean beats risky, fancy Korean.']],
 steps:[{k:'recipe',rq:[['If the blank ends with ?, my sentence must be a question.',true,'Yes, e.g. 어떻게 해야 합니까?'],['To a teacher I can write “연락하기 바랍니다”.',false,'-기 바랍니다 is used toward the public or juniors, not to a senior.'],['Fancy grammar always gets more points, even if I’m not sure of it.',false,'Accuracy comes first: an error costs more than risky grammar earns. Use varied grammar only when you’re sure.']]},
  {k:'rank',title:'🧰 Endings you’ll use most (p.116, p.118)',rk:'w51g',quiz:false,data:()=>[...C6.w51pubGram.map(g=>[g[1],'📢','Public · '+g[0],g[2]]),...C6.w51privGram.map(g=>[g[1],'💌','Personal · '+g[0],g[2]])]},
  {k:'walk',items:w51walk},
  {k:'game',intro:'🧩 Build the missing sentence from pieces. Watch for trap pieces!',g:{type:'build',goal:'Tap the pieces in order.',items:[
   {pre:'다음 주에 고향으로 돌아갑니다. 그래서 지금',post:'. 책상, 의자, 컴퓨터 등이 있습니다.',ans:['제가','사용하던','물건을','무료로','드리려고 합니다'],extra:['받으려고 합니다','샀습니다'],why:'Title 무료로 드립니다 → 드리다 + plan -(으)려고 합니다 + object 물건을.'},
   {pre:'이번 주 금요일까지 방을 비워 줘야 합니다.',post:'. 제 전화번호는 010-1234-5678입니다.',ans:['금요일','전까지','연락해 주십시오'],extra:['연락해 줘','연락했습니다'],why:'Deadline + phone number → polite request -아/어 주십시오.'},
   {pre:'선배에게 물어보니 졸업생이 도서관을 이용하려면 출입증이',post:'.',ans:['필요하다고','합니다'],extra:['필요합니까','필요했습니다'],why:'선배에게 물어보니 = I heard it → indirect speech -다고 합니다.'},
   {pre:'수미 씨의 책 덕분에 과제를 잘했습니다. 그런데 책을 언제',post:'?',ans:['돌려주면','될까요'],extra:['빌려주면','됐어요'],why:'언제 + ? → -(으)면 될까요? 빌려주다 ↔ 돌려주다.'}]}},
  {k:'prac',items:[
   {id:'w51p1',title:'룸메이트를 구합니다',text:'저는 한국대학교 근처에 살고 있는 대학원생입니다. 방이 두 개인데 혼자 살기에는 너무 넓어서 같이 살 ( ㉠ ). 월세는 반씩 내면 됩니다. 관심이 있으신 분은 ( ㉡ ). 제 이메일 주소는 minsu@hanmail.net입니다.',ans:['사람을 구합니다 / 사람을 찾습니다','이메일로 연락해 주십시오'],how:['Title 구합니다 → 같이 살 + 사람을 구합니다.','관심이 있으신 분은… + an email address → 연락해 주십시오.'],check:[['㉠',['사람을구','사람을찾','분을구','분을찾','룸메이트를구','룸메이트를찾']],['㉡',['연락해','연락주','메일을보내','메일보내']]]},
   {id:'w51p2',title:'(문자 메시지: 왕밍 → 선생님)',text:'선생님, 안녕하세요. 저 왕밍입니다.\n다음 주 월요일에 수업에 갈 수 없을 것 같습니다.\n그날 고향에서 부모님이 ( ㉠ ). 공항에 마중을 나가야 합니다.\n혹시 그날 숙제가 있으면 ( ㉡ )?\n다음 수업 때 꼭 내겠습니다.',ans:['오십니다 / 오시기 때문입니다','알려 주시겠습니까 / 알려 주실 수 있습니까'],how:['Parents arriving (마중 = pick up) → honorific 오시다: 오십니다.','To a TEACHER + ? → polite request -아/어 주시겠습니까? (not -기 바랍니다).'],check:[['㉠',['오시','오십']],['㉡',['알려주시','말씀해주시','알려주실','말씀해주실','가르쳐주시','가르쳐주실']]]},
   {id:'w51p3',title:'환불 문의',text:'지난주에 이 쇼핑몰에서 운동화를 샀습니다. 그런데 신어 보니 사이즈가 너무 작습니다. 그래서 ( ㉠ ).\n환불을 받으려면 ( ㉡ )? 방법을 알려 주시면 감사하겠습니다.',ans:['환불을 받고 싶습니다 / 환불하고 싶습니다','어떻게 해야 합니까 / 어떻게 하면 됩니까'],how:['Title 환불 문의 → wish: 환불을 받고 싶습니다.','-(으)려면 + ? + 방법 → 어떻게 해야 합니까?'],check:[['㉠',['환불']],['㉡',['어떻게']]]}]}],
 recap:['Title → verb.','Object 을/를 + right ending.','. or ? after the blank decides the ending.','Senior reader → no -기 바랍니다.']});

/* ===== 쓰기 52 ===== */
U.push({id:'w52',ch:6,q:'쓰기 52번',e:'📝',ko:'설명문 빈칸',en:'Fill an explanation',facts:['2 blanks','10점','6 key grammars'],
 eli5:`<p>📝 Same as 51 but the text is an explanation (science, health, daily tips). The partner of each blank sits in the text, and one of <b>6 grammar frames</b> almost always fits.</p><p>✍️ 52 is written in the -다 style (때문이다, -아야 한다, 것은 아니다). Never -습니다 or -요 here.</p>`,
 recipe:[['👯','Find the synonym / similar phrase near the blank (대응).'],['🔀','Check the linking word: similar or opposite?'],['🧰','Pick one of the 6 frames (목적과 당위, 결과와 원인, 부분 부정, 인용, 의견, 비교).'],['♻️','Reuse the text’s words. Easy, correct Korean wins.']],
 steps:[{k:'recipe'},
  {k:'rank',title:'🧰 The 6 frames (p.122). The cue word tells you which one!',rk:'w52g',quiz:false,data:()=>C6.w52gram.map(g=>[g[1],'🧰',g[0],g[2]])},
  {k:'walk',items:(C6.w52||[]).map((x,i)=>({id:'w52w'+i,src:x.src,text:x.text,ans:x.ans,how:x.how,check:W52CK[i]}))},
  {k:'game',intro:'🧩 Build it with the right frame.',g:{type:'build',goal:'Tap the pieces in order.',items:[
   {pre:'그러나 환자에게 항상 밝은 분위기의 음악을',post:'.',ans:['들려주는','것은','아니다'],extra:['들려줘야','한다'],why:'People THINK… 그러나 항상 → 부분 부정: -는 것은 아니다.'},
   {pre:'그런데 전문가들은 손을 씻을 때 꼭',post:'.',ans:['비누를','사용하라고','한다'],extra:['사용했다','물로만'],why:'전문가들은 → 인용: -(으)라고 한다.'},
   {pre:'우리는 기분이 좋으면 밝은 표정을 짓는다. 왜냐하면',post:'.',ans:['감정이','우리의 표정에','영향을 주기','때문이다'],extra:['영향을 주어서','표정이'],why:'왜냐하면 → -기 때문이다.'},
   {pre:'더러워진 머리는 감고 자야 머릿결이 좋기 때문에',post:'.',ans:['저녁에','감는','것이','좋다'],extra:['아침에','감았다'],why:'Question 언제 감는 것이 좋을까? → 의견: -는 것이 좋다. 그러나 flips 아침 → 저녁.'}]}},
  {k:'prac',items:[
   {id:'w52p1',text:'잠을 잘 자려면 자기 전에 휴대 전화를 보지 않는 것이 좋다. 왜냐하면 휴대 전화의 밝은 빛이 ( ㉠ ). 그리고 잠들기 한두 시간 전에 따뜻한 물로 샤워를 하는 것도 도움이 된다. 하지만 샤워를 한다고 해서 ( ㉡ ). 너무 뜨거운 물로 샤워를 하면 오히려 잠이 깰 수 있기 때문이다.',ans:['잠을 방해하기 때문이다','항상 잠이 잘 오는 것은 아니다'],how:['왜냐하면 → -기 때문이다. Phone light is bad for sleep → 잠을 방해하다.','-다고 해서 → 부분 부정: 항상 -는 것은 아니다.'],check:[['㉠',['기때문']],['㉡',['것은아니','건아니','지는않']]]},
   {id:'w52p2',text:'물건을 오래 사용하기 위해서는 ( ㉠ ). 예를 들어 가죽 가방은 비가 오는 날 들고 나가지 않는 것이 좋다. 또 전문가들은 가방을 보관할 때 ( ㉡ ). 가방 안이 비어 있으면 모양이 쉽게 변하기 때문이다.',ans:['잘 관리해야 한다 / 아껴서 사용해야 한다','가방 안을 채워 두라고 한다'],how:['-기 위해서는 → -아/어야 한다.','전문가들은 → -(으)라고 한다. 비어 있으면 bad → opposite: fill it.'],check:[['㉠',['야한다']],['㉡',['라고한다']]]}]}],
 recap:['Cue word → frame: 왜냐하면 → 때문이다; 전문가들은 → -라고 한다; -기 위해서는 → -아야 한다.','Find the twin phrase; flip if the link flips.']});

/* ===== 읽기 10 ===== */
const r10w=(C7.r10||[]).map((x,i)=>({id:'r10w'+i,src:x.src,q:GQ,chart:x.type==='pie'?{t:x.title,type:'pie',data:x.data}:{t:x.title,type:'bars',groups:x.groups,series:x.series,nolab:true},o:x.o,a:x.a,why:x.why[x.a].replace('✅ ',''),trap:x.why}));
const ex=C7.expr||{rank:[],change:[],compare:[]};
U.push({id:'r10',ch:7,q:'읽기 10번',e:'📊',ko:'그래프 확인하기',en:'Read a graph',facts:['1 question','2점','options first'],
 eli5:`<p>📊 A pie or bar chart plus four sentences. Only one sentence tells the truth about the chart.</p><p>Read only the chart’s <b>title</b>, then the sentences, and check each sentence against the chart like a referee.</p>`,
 recipe:[['🏷️','Read only the chart TITLE first, then the options.'],['🔦','Check each option against the chart, one by one.'],['📚','Options use only comparison, ranking and change words → learn them.']],
 steps:[{k:'recipe'},
  {k:'game',intro:'📚 Graph words. Match the Korean to its meaning.',g:{type:'match',goal:'Tap a phrase, then its meaning.',pairs:[...ex.rank.slice(0,3),...ex.change.slice(0,3),...ex.compare.slice(2,4)].map(e=>[e[0],e[1],`${e[0]} = ${e[1]}`])}},
  {k:'walk',items:co(r10w,['🏷️ Title only.','🔦 Option ①: true? ②? ③? ④?','✅ One survives.'])},
  {k:'prac',items:[
   {id:'r10p1',q:GQ,chart:{t:'대학생이 아르바이트를 하는 이유',type:'pie',data:[['용돈',45],['학비',25],['경험',20],['기타',10]]},o:['경험을 위해 일하는 학생이 가장 많다.','학비 때문에 일하는 학생이 용돈 때문에 일하는 학생보다 많다.','용돈을 벌기 위해 일하는 학생은 전체의 반이 안 된다.','경험과 학비의 비율이 같다.'],a:2,why:'45% < 50% ✅.',trap:['용돈 is the most.','25 < 45.','✅','20 ≠ 25.']},
   {id:'r10p2',q:GQ,chart:{t:'주말 여가 활동',type:'bars',groups:['운동','영화 감상','쇼핑'],series:[['남자',[40,30,10]],['여자',[20,35,30]]],unit:'%'},o:['남자는 운동을 가장 많이 한다.','여자는 쇼핑보다 운동을 더 많이 한다.','영화 감상은 남자가 여자보다 많다.','남녀 모두 쇼핑을 가장 적게 한다.'],a:0,why:'남자 운동 40% is his highest ✅.',trap:['✅','20 < 30.','30 < 35.','Women: 운동 (20) is the least.']},
   {id:'r10p3',q:GQ,chart:{t:'1인 가구 비율 (연습용 자료)',type:'line',x:['2000년','2010년','2020년'],y:[15,24,32],unit:'%'},o:['1인 가구 비율이 계속 줄고 있다.','2010년에 비율이 가장 높았다.','2020년의 비율은 2000년의 두 배 이상이다.','10년마다 비율이 10%씩 올랐다.'],a:2,why:'32 ≥ 15 × 2 ✅.',trap:['It keeps rising.','2020 is highest.','✅','+9, then +8.']}]}],
 recap:['Title, then options, then check.','Learn 가장 / 그다음 / 반을 넘다 / 증가 / 감소.']});

/* ===== 듣기 3 ===== */
const l3w=(C7.l3||[]).map((x,i)=>({id:'l3w'+i,src:x.src,q:G3Q,lines:[[x.who,x.script]],o:x.charts,a:x.a,why:x.why,sig:[0]}));
U.push({id:'l3g',ch:7,q:'듣기 3번',e:'📈',ko:'그래프 이해하기',en:'Hear a survey, pick the graph',facts:['1 question','2점','rank + change'],
 eli5:`<p>📈 A news-style voice reads survey results. Four graphs are on the page; pick the one that matches what you hear.</p><p>Usually two of the graphs show a <b>change</b> (lines going up/down) and two show a <b>ranking</b> (1위, 2위, 3위). The audio gives both, so check both.</p>`,
 recipe:[['👀','Before the audio: look at what each graph shows (title, years, items).'],['👂','The audio gives a ranking AND a change. Check both against the graphs.'],['📚','Know ranking, change and comparison expressions.']],
 steps:[{k:'recipe'},
  {k:'walk',items:co(l3w,['👀 Preview the 4 graphs: which are change graphs, which are rankings?','👂 Note: up or down? 1위, 2위, 3위?','🎯 Only one graph fits.'])},
  {k:'prac',items:[
   {id:'l3p1',q:G3Q,lines:[['남','여러분은 주말에 무엇을 하십니까? 한 조사에 따르면 직장인들이 주말에 가장 많이 하는 일은 \'잠자기\'였고, 그다음은 \'운동하기\', \'영화 보기\' 순이었습니다. 또한 주말에 운동하는 직장인은 2018년 이후 계속 늘고 있습니다.']],o:[{t:'직장인 주말 활동',type:'rank',items:['잠자기','운동하기','영화 보기']},{t:'직장인 주말 활동',type:'rank',items:['운동하기','잠자기','영화 보기']},{t:'주말에 운동하는 직장인',type:'line',x:['2018','2019','2020'],y:[40,30,20],nolab:true},{t:'주말에 운동하는 직장인',type:'line',x:['2018','2019','2020'],y:[20,40,25],nolab:true}],a:0,why:'Ranking 잠자기 > 운동하기 > 영화 보기 ✅. Both line graphs are wrong: the audio says it keeps rising.'},
   {id:'l3p2',q:G3Q,lines:[['여','인주시의 공원 이용자 수가 크게 늘었습니다. 2016년에 3만 명이었던 이용자는 2020년에 9만 명이 되었습니다. 이용자들은 공원에서 \'산책\'을 가장 많이 했고, \'운동\'과 \'휴식\'이 뒤를 이었습니다.']],o:[{t:'공원 이용자 수',type:'line',x:['2016','2018','2020'],y:[3,5,9],unit:'만 명'},{t:'공원 이용자 수',type:'line',x:['2016','2018','2020'],y:[9,5,3],unit:'만 명'},{t:'공원에서 하는 활동',type:'rank',items:['운동','산책','휴식']},{t:'공원에서 하는 활동',type:'rank',items:['휴식','운동','산책']}],a:0,why:'3만 → 9만, rising ✅. The rankings put 산책 in the wrong place.'}]}],
 recap:['Preview: change graphs vs ranking graphs.','Audio gives both → check both.']});

/* ===== 쓰기 53 ===== */
const w53w=(C7.w53||[]).map((x,i)=>({id:'w53w'+i,src:x.src,topic:x.topic,info:x.info,chart:x.chart.type?x.chart:{...x.chart,type:'bars',unit:'%'},reasons:x.reasons?{t:x.reasons.t,rows:[['순위','남','여'],...x.reasons.rows]}:null,model:x.model,plan:i===0?['Sentence 1: 기관 + 대상 + 주제 + 조사를 하였다.','Sentences 2–3: 남자 그렇다 80%, 아니다 20% / 반면 여자 67%, 33%.','Sentences 4–5: the reasons, 1위 then 2위, for each.']:['Sentence 1: the change 4만 → 9만 → 21만 (about 5배).','Sentence 2: 특히 2012–2017 급격히 증가.','Sentence 3: 이유 → 도로 개발, 빌리는 곳 확대.','Sentence 4: 이용 목적 changes; 출퇴근 grew most.']}));
U.push({id:'w53',ch:7,q:'쓰기 53번',e:'🧾',ko:'그래프 설명하기',en:'Describe a graph in writing',facts:['200–300자','30점','no title'],
 eli5:`<p>🧾 You get a survey: who asked whom, a chart, maybe reasons. You write 200–300 characters describing it, like a news reporter.</p><p>It’s a <b>fill-in-the-template</b> job. Learn one template for ranking charts and one for change charts, and plug in the numbers.</p>`,
 recipe:[['🧱','Learn the overall shape of a ranking write-up and a change write-up.'],['😌','Use expressions you’re sure of. Accuracy comes first; varied grammar helps only when it’s correct.'],['✅','Grammar, spelling and spacing (띄어쓰기) matter most.'],['🔢','Describe every number with ranking, change and comparison words.'],['🧩','Charts come in pairs: 순위 + 비교 / 순위 + 원인·이유·전망 / 변화 + 비교 / 변화 + 원인·이유·전망.']],
 steps:[{k:'recipe',rq:[['Risky 5급 grammar is worth it even if I might get it wrong.',false,'Accuracy comes first. Varied grammar is rewarded only when it’s correct.'],['I should give my essay a title.',false,'The instructions say NOT to write a title.']]},
  {k:'rank',title:'🧱 Templates (p.133). Copy them until they’re automatic.',rk:'w53t',quiz:false,data:()=>[['순위 그래프','🏆','Ranking template',C7.w53tpl.rank],['변화 그래프','📈','Change template',C7.w53tpl.change],...C7.w53tpl.end.map(e=>[e[0],'➕','Ending: '+e[0],e[1]])]},
  {k:'game',intro:'🧩 Build chart sentences.',g:{type:'build',goal:'Tap the pieces in order.',items:[
   {pre:'',post:'.',ans:['자전거 이용자 수는','2007년 4만 명에서','2017년 21만 명으로','증가하였다'],extra:['감소하였다','가장 많았다'],why:'Change: A에서 B(으)로 증가하였다.'},
   {pre:'가장 많이 하는 운동은 걷기였으며',post:'.',ans:['그다음은','등산,','그리고 헬스가','그 뒤를 이었다'],extra:['증가하였다','가장 적었다'],why:'Ranking: 그다음은 … 뒤를 이었다.'},
   {pre:'이러한 변화의',post:'.',ans:['이유로는','자전거 도로의 개발을','들 수 있다'],extra:['전망된다','응답하였다'],why:'Reason: 이유로는 N을/를 들 수 있다.'},
   {pre:'앞으로 자전거 이용자는 계속',post:'.',ans:['늘어날','것으로','예상된다'],extra:['늘어났다','줄었다'],why:'Outlook: 앞으로 -(으)ㄹ 것으로 예상된다.'}]}},
  {k:'walk',items:w53w},
  {k:'prac',pass:1,items:[{id:'w53p1',topic:'대학생의 독서량 변화',info:['조사 기관: 인주대학교','조사 대상: 대학생 1,000명','원인: 스마트폰 사용 증가, 아르바이트로 인한 시간 부족'],chart:{t:'대학생 한 달 평균 독서량',type:'line',x:['2010년','2015년','2020년'],y:[3,2,1],unit:'권'},model:'인주대학교에서 대학생 1,000명을 대상으로 독서량에 대하여 조사를 하였다. 그 결과 대학생의 한 달 평균 독서량은 2010년 3권에서 2015년 2권, 2020년에는 1권으로 10년 동안 꾸준히 감소한 것으로 나타났다. 이러한 변화의 원인으로는 스마트폰 사용이 늘어난 것과 아르바이트 때문에 책을 읽을 시간이 부족해진 것을 들 수 있다. 특히 2010년에 비해 2020년의 독서량은 3분의 1로 줄었다.'}]}],
 recap:['Sentence 1: 기관 + 대상 + 주제.','Use the template; plug every number in.','200–300자, no title, -다 style, zero spacing mistakes.','💬 Paste essays in chat for grading.']});
})();
