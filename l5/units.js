// 5급 units (듣기 31–40, 읽기 32–41). Past items (기출) are from the book; items without src are new.
(()=>{
const U=window.L5U=window.L5U||[];
const C1=window.L5C1||{},C2=window.L5C2||{},P1=C1.past||{},P2=C2.past||{};
const sh=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const co=(items,coach)=>items.map(x=>({...x,coach:x.coach||coach}));
const Q2L='들은 내용으로 맞는 것을 고르십시오.';
const LP=(id,x)=>({id,src:x.src,lines:x.lines,sig:x.sig,blank:{q:x.q1,o:x.o1,a:x.a1,why:x.why1},q2:x.q2||Q2L,o:x.o,a:x.a,trap:x.trap,why:x.trap[x.a].replace('✅ ','')});
const NP=(id,lines,q1,o1,a1,why1,q2,o,a,why,sig)=>({id,lines,sig,blank:{q:q1,o:o1,a:a1,why:why1},q2:q2||Q2L,o,a,why});
const RP=(k,q,extra)=>({id:'x'+k,src:P2[k].src,q,text:P2[k].text,box:P2[k].box,o:P2[k].o,a:P2[k].a,trap:P2[k].trap,why:P2[k].why||(P2[k].trap?P2[k].trap[P2[k].a].replace('✅ ',''):''),...(extra||{})});
const twice=['🔁 Played twice: 1st listen = big picture, 2nd = details.','✍️ Jot down words you know while listening.'];
const sig={k:'link',intro:'📡 Main-idea questions use the same 10 signals you learned in 3급:',links:[['l3-l1719','💡 3급 듣기 17–19: the 10 signals']]};
const RQ1='다음을 읽고 내용이 같은 것을 고르십시오.',RQ2='다음 글의 주제로 가장 알맞은 것을 고르십시오.',RQ3='다음 글에서 <보기>의 문장이 들어가기에 가장 알맞은 곳을 고르십시오.';
const INS=['㉠','㉡','㉢','㉣'];

/* ===== 듣기 31–32 토론 ===== */
const A=C1.attitude||{agree:[],against:[],other:[]};
U.push({id:'v3132',lv:5,ch:1,q:'듣기 31–32번',e:'⚖️',ko:'토론',en:'Debate',facts:['2 questions, 1 recording','2점 each','attitude words'],
 eli5:`<p>⚖️ Two people argue about a social issue, a policy or the economy. Q31: what does one of them <b>think</b>? Q32: what is his/her <b>attitude</b> (반대? 지적? 공감?).</p><p>It’s a debate, so the answer to Q32 is very often “he’s <b>against</b> the other person”.</p>`,
 recipe:[['👤','Check: man or woman? Usually 남-여-남-여 (or 여-남-여-남).'],['🗞️','Topics: hot social issues, the economy, policies.'],['⚖️','Q32 (attitude): in a 찬반 debate, the answer is often the AGAINST position.'],['📡','Q31 (main idea): use the 10 signals.']],
 steps:[{k:'recipe'},
  {k:'game',intro:'⚖️ Attitude words (p.203). Sort each verb: agreeing, against, or neither.',g:()=>({type:'sort',goal:'Is this attitude FOR, AGAINST, or other?',bins:['👍 찬성 (for)','👎 반대 (against)','🧭 기타 (other)'],items:[...sh(A.agree).slice(0,5).map(w=>[w,'',0,'An agreeing attitude.']),...sh(A.against).slice(0,5).map(w=>[w,'',1,'An against attitude.']),...sh(A.other).slice(0,4).map(w=>[w,'',2,'Neutral: suggesting, analyzing, predicting…'])]})},
  sig,
  {k:'walk',items:co([LP('v3132w',P1.l3132)],[...twice,'👤 Q31–32 are about the MAN.','⚖️ He admits it’s sad (안타깝지만) but argues against her every time.'])},
  {k:'prac',pass:2,items:[
   NP('v3132p1',[['여','최근 일부 지역에서 초등학생의 휴대 전화 사용을 학교 안에서 전면 금지하는 방안을 추진하고 있습니다.'],['남','저는 전면 금지에는 찬성하기 어렵습니다. 휴대 전화는 위급한 상황에서 부모와 연락하는 중요한 수단이기도 하니까요.'],['여','하지만 수업 시간에 게임을 하거나 친구들과 메시지를 주고받느라 집중하지 못하는 학생들이 많다는 조사 결과도 있습니다.'],['남','그 문제는 수업 시간에만 휴대 전화를 걷어 두는 방식으로도 충분히 해결할 수 있다고 봅니다. 무조건 금지하기보다는 올바르게 사용하는 방법을 가르치는 것이 교육적으로도 더 의미가 있습니다.']],
    '남자의 생각으로 알맞은 것을 고르십시오.',['초등학생의 휴대 전화 사용을 전면 금지해야 한다.','휴대 전화를 올바르게 사용하는 법을 가르치는 것이 바람직하다.','학생들은 수업 시간에 휴대 전화로 공부해야 한다.','부모가 학생의 휴대 전화 사용 시간을 정해야 한다.'],1,'Signal 7 (-다고 봅니다) + comparison -기보다는 … 의미가 있습니다.',
    '남자의 태도로 알맞은 것을 고르십시오.',['상대방의 주장에 전적으로 동의하고 있다.','조사 결과의 신뢰성을 의심하고 있다.','대안을 제시하며 반대 의견을 밝히고 있다.','문제의 원인을 학생들에게 돌리고 있다.'],2,'He opposes the total ban (찬성하기 어렵습니다) and offers an alternative (collect phones only in class).',[1,3]),
   NP('v3132p2',[['남','정부가 대형 마트의 의무 휴업일을 없애는 방안을 검토하고 있는데요. 소비자 입장에서는 언제든 장을 볼 수 있어 편리해질 것으로 보입니다.'],['여','소비자의 편의도 중요하지만 의무 휴업일은 원래 동네 시장과 작은 가게를 보호하기 위해 만든 제도입니다.'],['남','그런데 실제로는 마트가 문을 닫는 날에도 사람들이 시장 대신 온라인으로 물건을 사는 경우가 많다고 합니다.'],['여','그렇다고 해서 제도를 바로 없애면 작은 가게들이 더 어려워질 수 있습니다. 시장을 살릴 수 있는 다른 지원책을 먼저 마련한 뒤에 논의해도 늦지 않습니다.']],
    '여자의 생각으로 알맞은 것을 고르십시오.',['대형 마트의 휴업일을 늘려야 한다.','소비자의 편의를 가장 먼저 생각해야 한다.','시장 지원책을 마련한 후에 제도 폐지를 논의해야 한다.','온라인 쇼핑을 제한하는 법이 필요하다.'],2,'This time it asks about the WOMAN: support first, then discuss (-ㄴ 뒤에 논의해도 늦지 않습니다).',
    '여자의 태도로 알맞은 것을 고르십시오.',['신중하게 접근할 것을 요구하고 있다.','새로운 제도의 효과를 기대하고 있다.','상대방의 의견을 전적으로 수용하고 있다.','제도의 문제점을 구체적으로 분석하고 있다.'],0,'그렇다고 해서 바로 없애면… → she asks for a careful, step-by-step approach.',[1,3])]}],
 recap:['Man or woman? Check first.','Q32 in a debate → often 반대.','Learn the attitude verbs: 반박하다, 지적하다, 우려하다, 촉구하다…']});

/* ===== 듣기 33–34 강연 ===== */
U.push({id:'v3334',lv:5,ch:1,q:'듣기 33–34번',e:'🎓',ko:'강연',en:'Lecture: what is it about?',facts:['2 questions, 1 recording','2점 each','one long speaker'],
 eli5:`<p>🎓 One person gives a mini-lecture on an unusual topic (space food, coins, animals…). Q33: <b>what is it about?</b> Q34: true detail.</p><p>It’s the first question type where one voice talks for a long time, so focus is everything.</p>`,
 recipe:[['1️⃣','Before the audio, quickly read Q33’s options: they tell you the topic.'],['🔁','It’s hard to use the main-idea signals here. Listen for what topic is being repeated.'],['✍️','Take notes with the words you know.']],
 steps:[{k:'recipe',rq:[['For 33–34, read Q33’s options before the audio starts.',true,'Yes: the options reveal the topic.'],['33–34 is a conversation between two people.',false,'It’s one speaker giving a lecture or talk.']]},
  {k:'walk',items:co([LP('v3334w',P1.l3334)],[...twice,'1️⃣ Options: all about 우주 식품.','🔁 She keeps describing how it’s MADE and what to watch for → 제조 시 고려 사항.'])},
  {k:'prac',pass:2,items:[
   NP('v3334p1',[['여','여러분은 왜 하품이 옮는지 아십니까? 다른 사람이 하품하는 모습을 보거나 소리만 들어도 따라서 하품을 하게 되는 경우가 많은데요. 연구자들은 이것이 상대방의 감정을 이해하는 공감 능력과 관련이 있다고 봅니다. 실제로 가족이나 친한 친구의 하품은 모르는 사람의 하품보다 훨씬 더 잘 옮는다고 합니다. 또 공감 능력이 아직 충분히 발달하지 않은 네 살 이하의 아이들에게서는 하품이 거의 옮지 않는다는 연구 결과도 있습니다.']],
    '무엇에 대한 내용인지 맞는 것을 고르십시오.',['하품을 줄이는 방법','하품이 옮는 이유','하품과 수면의 관계','아이들이 하품을 많이 하는 이유'],1,'Opening question + the whole talk: why yawns are contagious (empathy).',
    null,['하품은 소리만으로는 옮지 않는다.','모르는 사람의 하품이 더 잘 옮는다.','네 살 이하의 아이들은 하품이 잘 옮는다.','하품이 옮는 것은 공감 능력과 관련이 있다.'],3,'공감 능력과 관련이 있다고 봅니다 ✅. Sound alone works too; family yawns spread MORE; under-4s rarely catch them.',[0]),
   NP('v3334p2',[['남','오늘은 한옥의 온돌에 대해 말씀드리겠습니다. 온돌은 아궁이에서 불을 때면 뜨거운 공기가 방바닥 아래의 길을 지나가면서 바닥 전체를 데우는 방식입니다. 바닥에 깔린 돌은 열을 오래 저장하기 때문에 불을 끈 뒤에도 따뜻함이 한동안 유지됩니다. 또 따뜻한 공기가 아래에서 위로 올라가기 때문에 방 안 전체의 온도가 고르게 유지되지요. 이런 장점 때문에 오늘날의 아파트에도 바닥 난방이 널리 쓰이고 있습니다.']],
    '무엇에 대한 내용인지 맞는 것을 고르십시오.',['온돌의 난방 원리와 장점','한옥을 짓는 순서','온돌의 단점과 개선 방법','아파트 난방의 역사'],0,'How it works (원리) + 장점 → ①.',
    null,['온돌은 벽을 데워서 난방을 한다.','불을 끄면 바닥이 바로 차가워진다.','바닥 난방은 오늘날 아파트에서도 쓰인다.','온돌을 쓰면 방의 위쪽만 따뜻해진다.'],2,'오늘날의 아파트에도 바닥 난방이 널리 쓰이고 ✅. It heats the FLOOR; warmth lasts; the whole room is even.',[0])]}],
 recap:['Q33 options first → topic.','Track what’s repeated.','Take notes.']});

/* ===== 듣기 35–36 현장 연설 ===== */
const speeches=[['오늘 이 자리에서 큰 상을 받게 되어 정말 영광입니다.','수상 소감을 말하고 있다.'],['고객 여러분께 불편을 드려 진심으로 사과드립니다.','사과의 말을 전하고 있다.'],['신입 사원 여러분, 입사를 진심으로 환영합니다.','신입 사원을 환영하고 있다.'],['지금부터 제10회 인주시 음악 축제를 시작하겠습니다.','행사의 시작을 알리고 있다.'],['오늘 저희가 선보일 신제품은 배터리가 이틀 동안 유지됩니다.','신제품을 소개하고 있다.'],['개교 50주년을 맞은 우리 학교의 발전을 축하합니다.','기념일을 축하하고 있다.']];
U.push({id:'v3536',lv:5,ch:1,q:'듣기 35–36번',e:'🎤',ko:'현장 연설',en:'Speech at an event',facts:['2 questions, 1 recording','2점 each','first sentence = place'],
 eli5:`<p>🎤 A speech at an event: an award ceremony, a company anniversary, an apology, a product launch. Q35: <b>what is the speaker doing?</b> (thanking? apologizing? announcing?) Q36: true detail.</p>`,
 recipe:[['1️⃣','Read Q35’s options before the audio: they hint at where it is and what will be said.'],['🥇','The FIRST sentence tells you the place/event.'],['✍️','Take notes with the words you know.']],
 steps:[{k:'recipe'},
  {k:'game',intro:'🎤 First-sentence detective! What is the speaker doing?',g:()=>({type:'quiz',goal:'Hear the opening line. Which option fits?',items:speeches.map(([s,r])=>{const o=sh([r,...sh(speeches.filter(x=>x[1]!==r).map(x=>x[1])).slice(0,3)]);return{p:`<div class="ko">${s}</div>`,o,a:o.indexOf(r),yes:r}}),pass:5})},
  {k:'walk',items:co([LP('v3536w',P1.l3536)],[...twice,'🥇 First sentences: thanks to customers + camera malfunction.','👂 죄송합니다, 하자, 사죄 → an apology.'])},
  {k:'prac',pass:2,items:[
   NP('v3536p1',[['여','오늘 이 자리에서 \'올해의 봉사상\'을 받게 되어 정말 영광입니다. 사실 저는 처음에 어르신들께 도시락을 배달해 드리는 일이 이렇게 오래 계속될 줄 몰랐습니다. 매일 아침 도시락을 기다리시는 어르신들의 웃음이 저를 10년 동안 이 자리에 있게 해 주었습니다. 함께해 준 봉사자 여러분께도 감사드립니다. 이 상은 저 혼자가 아니라 우리 모두가 받는 상이라고 생각합니다. 앞으로도 변함없이 어르신들 곁을 지키겠습니다.']],
    '여자는 무엇을 하고 있는지 고르십시오.',['봉사자를 모집하고 있다.','수상 소감을 말하고 있다.','봉사 활동 방법을 설명하고 있다.','도시락 업체를 소개하고 있다.'],1,'상을 받게 되어 영광입니다 → an award speech.',
    null,['여자는 1년 동안 봉사 활동을 했다.','여자는 혼자서 봉사 활동을 했다.','여자는 이제 봉사 활동을 그만둘 것이다.','여자는 어르신들께 도시락을 배달했다.'],3,'도시락을 배달해 드리는 일 ✅. 10 years, with other volunteers, and she will continue.',[0]),
   NP('v3536p2',[['남','신입 사원 여러분, 입사를 진심으로 환영합니다. 우리 회사는 30년 전 작은 공장에서 시작해 지금은 전 세계 20개국에 제품을 수출하는 회사가 되었습니다. 이렇게 성장할 수 있었던 것은 직원 한 사람 한 사람이 새로운 생각을 두려워하지 않았기 때문입니다. 여러분도 실수를 걱정하기보다 자유롭게 의견을 내 주시기 바랍니다. 회사는 여러분의 도전을 적극적으로 지원하겠습니다.']],
    '남자는 무엇을 하고 있는지 고르십시오.',['신입 사원들을 환영하고 있다.','회사의 실수를 사과하고 있다.','새 공장의 완공을 축하하고 있다.','수출 계약 체결을 발표하고 있다.'],0,'First sentence: 입사를 진심으로 환영합니다.',
    null,['이 회사는 처음부터 큰 회사였다.','이 회사는 20개국에 제품을 수출한다.','회사는 직원들에게 실수하지 말라고 강조했다.','이 회사는 10년 전에 세워졌다.'],1,'20개국에 제품을 수출 ✅. It started small 30 years ago; he says don’t WORRY about mistakes.',[0])]}],
 recap:['Options first.','First sentence = the event.','Apology words: 죄송, 사과, 사죄, 하자.']});

/* ===== 듣기 37–38 교양 프로그램 ===== */
U.push({id:'v3738',lv:5,ch:1,q:'듣기 37–38번',e:'📺',ko:'교양 프로그램',en:'Educational TV interview',facts:['2 questions, 1 recording','2점 each','host’s question = key'],
 eli5:`<p>📺 A TV show: a host asks an expert about culture, health, science, education… Q37: the expert’s <b>main idea</b>. Q38: true detail.</p><p>The host’s question is the map: the answer to it is the main idea.</p>`,
 recipe:[['❓','Listen closely to WHAT the host asks: it’s the basis of the main idea.'],['📡','Use the main-idea signals.'],['👤','Check: man’s or woman’s main idea?']],
 steps:[{k:'recipe'},sig,
  {k:'walk',items:co([LP('v3738w',P1.l3738)],[...twice,'❓ Host: why is wood back as a building material?','🔁 She lists advantage after advantage (signal 10).'])},
  {k:'prac',pass:2,items:[
   NP('v3738p1',[['남','요즘 \'느리게 걷기\'가 건강에 좋다는 이야기가 많은데요, 정말 그런가요?'],['여','네, 빠르게 걷는 것만 운동이라고 생각하기 쉽지만 천천히 걸어도 충분히 효과가 있습니다. 특히 나이가 많거나 관절이 약한 분들은 무리하게 빨리 걷다가 오히려 다칠 수 있어요. 천천히 걸으면 주변 풍경을 즐기면서 스트레스도 줄일 수 있고요. 중요한 것은 속도가 아니라 매일 꾸준히 걷는 습관입니다.']],
    '여자의 중심 생각으로 알맞은 것을 고르십시오.',['운동은 빠르게 해야 효과가 있다.','걷기는 속도보다 꾸준함이 중요하다.','관절이 약한 사람은 걷기를 하면 안 된다.','걷기 전에 반드시 준비 운동을 해야 한다.'],1,'Signal 4 at the end: 중요한 것은 속도가 아니라 … 꾸준히.',
    null,['천천히 걸으면 스트레스를 줄일 수 있다.','느리게 걸으면 운동 효과가 전혀 없다.','나이가 많은 사람은 빨리 걸어야 한다.','이 프로그램은 달리기를 소개하고 있다.'],0,'스트레스도 줄일 수 있고요 ✅.',[1]),
   NP('v3738p2',[['여','최근 오래된 물건을 고쳐 쓰는 \'수리 카페\'가 늘고 있다고 들었습니다. 어떤 곳인가요?'],['남','고장 난 가전제품이나 옷, 가구 등을 가져오면 자원봉사자들이 무료로 고치는 방법을 알려 주는 곳입니다. 단순히 대신 고쳐 주는 것이 아니라 사람들이 직접 고쳐 보게 하는 것이 특징이지요. 물건을 쉽게 버리고 새로 사는 문화가 쓰레기 문제를 키우고 있습니다. 조금 불편하더라도 고쳐 쓰는 습관이 자리 잡아야 환경을 지킬 수 있습니다.']],
    '남자의 중심 생각으로 알맞은 것을 고르십시오.',['고장 난 물건은 새로 사는 것이 경제적이다.','수리는 전문가에게 맡겨야 안전하다.','자원봉사자를 더 많이 모집해야 한다.','물건을 고쳐 쓰는 습관이 자리 잡아야 한다.'],3,'Signal 2 at the end: -아야 환경을 지킬 수 있습니다.',
    null,['수리 카페에서는 돈을 받고 물건을 고쳐 준다.','수리 카페에서는 가전제품만 고칠 수 있다.','수리 카페에서는 사람들이 직접 물건을 고쳐 본다.','수리 카페는 점점 줄어들고 있다.'],2,'직접 고쳐 보게 하는 것이 특징 ✅. It’s free; clothes and furniture too; they’re increasing.',[1])]}],
 recap:['Host’s question = map.','Main idea often at the end.']});

/* ===== 듣기 39–40 대담 ===== */
const befores=[['그러니까 다음 달부터 버스 요금이 오른다는 말씀이시죠?','버스 요금 인상이 결정되었다.'],['결국 이번 조사로 바닷물 온도가 크게 올랐다는 것이 확인된 거군요.','바닷물 온도에 대한 조사 결과가 나왔다.'],['방금 새로운 치료법이 개발됐다고 하셨는데요.','새로운 치료법이 개발되었다.'],['아까 말씀하신 대로 이 지역 인구가 계속 줄고 있다면요.','지역 인구가 감소하고 있다.']];
U.push({id:'v3940',lv:5,ch:1,q:'듣기 39–40번',e:'🗣️',ko:'대담',en:'Talk: what came before?',facts:['2 questions, 1 recording','2점 each','first line = summary'],
 eli5:`<p>🗣️ You join a conversation in the middle. Q39: what was said <b>just before</b> this part? Q40: true detail.</p><p>Easy trick: the first speaker almost always <b>sums up</b> what came before (“그러니까 …라는 말씀이시죠?”, “…한 건가요?”).</p>`,
 recipe:[['⏪','Q39 asks about the part BEFORE the recording. The first speaker usually summarizes it, and the second speaker adds details.'],['🎯','Pick the option that matches that summary.']],
 steps:[{k:'recipe'},
  {k:'game',intro:'⏪ Rewind! Each line starts a recording. What happened before it?',g:()=>({type:'quiz',goal:'What was said before this line?',items:befores.map(([s,r])=>{const o=sh(befores.map(x=>x[1]));return{p:`<div class="ko">${s}</div>`,o,a:o.indexOf(r),yes:r}}),pass:3})},
  {k:'walk',items:co([LP('v3940w',P1.l3940)],[...twice,'⏪ Her first line sums up the past: 작사가와 작곡가들이 소송을 제기한 건가요?','📝 Then he explains the details.'])},
  {k:'prac',pass:2,items:[
   NP('v3940p1',[['여','그러니까 앞으로는 회사가 직원들에게 퇴근 후 업무 연락을 할 수 없게 된다는 말씀이시죠? 이 법이 왜 필요한 건가요?'],['남','네, 스마트폰이 보급되면서 퇴근 후에도 메시지로 업무 지시를 받는 경우가 많아졌습니다. 이 때문에 직장인들이 집에서도 제대로 쉬지 못하고 스트레스를 받는다는 조사 결과가 나왔죠. 다만 긴급한 상황에서는 예외적으로 연락할 수 있도록 했습니다. 이 법은 내년 1월부터 시행될 예정입니다.']],
    '이 담화 앞의 내용으로 알맞은 것을 고르십시오.',['퇴근 후 업무 연락을 금지하는 법이 만들어졌다.','직장인의 스마트폰 사용 시간이 줄었다.','회사가 직원들의 퇴근 시간을 앞당겼다.','업무용 메시지 앱이 새로 개발되었다.'],0,'그러니까 … 할 수 없게 된다는 말씀이시죠? sums up the earlier part.',
    null,['이 법은 이미 시행되고 있다.','긴급한 상황에서는 연락할 수 있다.','직장인들은 퇴근 후 업무 연락을 원한다.','스마트폰 보급으로 업무 스트레스가 줄었다.'],1,'긴급한 상황에서는 예외적으로 연락 ✅. It starts NEXT January; stress went UP.',[0]),
   NP('v3940p2',[['남','결국 이번 실험으로 꿀벌의 수가 크게 줄어든 원인이 확인됐다는 건데요, 구체적으로 어떤 결과가 나왔습니까?'],['여','네, 농작물에 뿌리는 일부 농약이 꿀벌의 방향 감각을 떨어뜨린다는 사실이 밝혀졌습니다. 방향 감각을 잃은 꿀벌은 꽃에서 꿀을 모은 뒤 벌집으로 돌아오지 못하게 됩니다. 꿀벌은 많은 농작물의 꽃가루를 옮기기 때문에 꿀벌이 사라지면 식량 생산에도 큰 피해가 생깁니다. 그래서 정부는 해당 농약의 사용을 제한하는 방안을 검토하고 있습니다.']],
    '이 담화 앞의 내용으로 알맞은 것을 고르십시오.',['꿀벌을 이용한 새로운 농약이 개발되었다.','정부가 농약 사용을 전면 금지했다.','꿀벌 수 감소의 원인을 밝히는 실험 결과가 나왔다.','꿀벌의 수가 다시 늘어나기 시작했다.'],2,'결국 이번 실험으로 … 원인이 확인됐다는 건데요 = the summary.',
    null,['일부 농약이 꿀벌의 방향 감각을 떨어뜨린다.','꿀벌은 농작물 생산과 관계가 없다.','정부는 이미 해당 농약 사용을 금지했다.','방향 감각을 잃은 꿀벌은 꿀을 모으지 못한다.'],0,'방향 감각을 떨어뜨린다 ✅. They DO collect nectar but can’t get home; the ban is only being considered.',[1])]}],
 recap:['Q39 = the first speaker’s summary.','그러니까 … 말씀이시죠? / 결국 … 건데요.']});

/* ===== 읽기 32–34 ===== */
U.push({id:'x3234',lv:5,ch:2,q:'읽기 32–34번',e:'🔬',ko:'설명문 내용 일치',en:'Info text: same content',facts:['3 questions','2점 each','5급 vocabulary'],traps:true,
 eli5:`<p>🔬 Same game as 3급 11–12 (find the true option), but the words are 5급 hard: mayflies, tears, time zones…</p><p>Secret: you don’t need every word. <b>Cross out</b> the words you don’t know, guess the meaning from the ones you do, and compare with the options.</p>`,
 recipe:[['✂️','Read while crossing out words you don’t know.'],['🧠','Guess the content from the words you DO know, then compare with the options.'],['🪤','Wrong options twist one fact (who, when, opposite…).']],
 steps:[{k:'recipe'},
  {k:'walk',items:co(['r32','r33','r34'].map(k=>RP(k,RQ1)),['✂️ Skip unknown words.','🔦 Check each option against the text.','🪤 Find the twist in the wrong ones.'])},
  {k:'game',intro:'🪤 Trap detector, 5급 edition.',g:{type:'trap6',items:[['하루살이는 성충이 되기까지 약 1년 걸린다.','하루살이는 성충이 되는 데에 1~2주 정도 걸린다.',1,'언제: ~1 year; adults live 1–2 weeks.'],['성충이 되면 입이 퇴화한다.','하루살이의 입은 성충이 되면서 기능이 더욱 발달한다.',6,'Opposite.'],['슬픈 눈물에도 항균 물질이 있다.','슬퍼서 흘리는 눈물에는 항균 물질이 빠져 있다.',6,'Opposite (뿐만 아니라).'],['태양의 위치로 지역 시간을 정했다.','예전에는 철도 회사가 지역의 기준 시간을 결정했다.',0,'누가: the sun’s position, not the railway.'],['표준시 이전에 승객들이 불편을 겪었다.','철도 승객들은 표준시의 적용으로 불편을 겪게 되었다.',5,'왜/cause reversed.']]}},
  {k:'prac',items:[
   {id:'x32p1',q:RQ1,text:'고래는 바다에 살지만 물고기가 아니라 포유류이다. 그래서 물속에서 숨을 쉬지 못하고 일정한 시간마다 물 위로 올라와 숨을 쉬어야 한다. 고래가 잠을 잘 때는 뇌의 반쪽만 잠들고 나머지 반쪽은 깨어 있다. 깨어 있는 뇌가 숨 쉬는 것을 조절하고 주변의 위험을 살피기 때문이다.',o:['고래는 물속에서 숨을 쉴 수 있다.','고래는 잠을 잘 때 뇌 전체가 잠든다.','고래는 잠을 자는 동안에도 숨을 쉴 수 있다.','고래는 포유류가 아니라 물고기에 속한다.'],a:2,why:'The awake half of the brain controls breathing ✅.'},
   {id:'x32p2',q:RQ1,text:'조선 시대에는 얼음을 저장하는 창고인 \'석빙고\'가 있었다. 겨울에 강에서 얼음을 잘라 석빙고에 넣어 두면 여름까지 녹지 않았다. 석빙고는 땅을 파서 반쯤 묻히게 짓고 지붕에 흙과 풀을 덮어 바깥의 더운 공기를 막았다. 또 천장에 구멍을 내어 안의 더운 공기가 밖으로 빠져나가도록 하였다.',o:['석빙고는 여름에 얼음을 만드는 곳이었다.','석빙고는 땅 위에 높이 지어졌다.','석빙고의 천장 구멍으로 더운 공기가 빠져나갔다.','석빙고의 지붕은 돌로만 덮여 있었다.'],a:2,why:'천장에 구멍을 내어 … 더운 공기가 빠져나가도록 ✅.'},
   {id:'x32p3',q:RQ1,text:'최근 직장인들 사이에서 점심시간에 운동을 하는 사람들이 늘고 있다. 퇴근 후에는 약속이나 야근 때문에 운동할 시간을 내기 어렵기 때문이다. 이들은 간단한 도시락으로 식사를 하고 회사 근처 헬스장에서 30분 정도 운동을 한다. 이러한 수요에 맞춰 점심시간에만 이용할 수 있는 저렴한 회원권을 내놓는 헬스장도 생겼다.',o:['직장인들은 주로 퇴근 후에 운동을 한다.','점심시간 전용 회원권을 파는 헬스장이 생겼다.','점심시간에 운동하는 직장인들은 식사를 하지 않는다.','점심시간 운동은 보통 두 시간 이상 걸린다.'],a:1,why:'점심시간에만 이용할 수 있는 저렴한 회원권 ✅.'}]}],
 recap:['Cross out unknown words.','Known words → meaning.','Same 6 traps as 3급.']});

/* ===== 읽기 35–38 ===== */
U.push({id:'x3538',lv:5,ch:2,q:'읽기 35–38번',e:'🧭',ko:'주제 (중심 생각)',en:'What’s the topic?',facts:['4 questions','2점 each','10 signals again'],
 eli5:`<p>🧭 Four short texts; pick the best <b>topic</b> for each. The question says “주제”, but you solve it exactly like a main-idea question: find the signal sentence.</p><p>Careful: some options are TRUE details but not the topic.</p>`,
 recipe:[['✂️','Cross out unknown words while reading.'],['📡','Find the main-idea signal (-ㄹ 필요가 있다, 그러나 + repeat, -ㄹ지도 모른다…).'],['🎯','Pick the option that says the same thing. A true detail is NOT automatically the topic.']],
 steps:[{k:'recipe'},sig,
  {k:'walk',items:co(['r35','r36','r37','r38'].map(k=>RP(k,RQ2)),['📡 Find the signal sentence (often after 그러나 or at the end).','🎯 Which option restates it?'])},
  {k:'prac',items:[
   {id:'x35p1',q:RQ2,text:'많은 사람들이 실패를 부끄러운 일로 여긴다. 그러나 실패는 무엇이 잘못되었는지 알려 주는 가장 정확한 선생님이다. 실패의 원인을 꼼꼼히 분석한 사람은 같은 실수를 반복하지 않는다. 따라서 실패를 두려워하기보다 그 속에서 배우려는 자세가 필요하다.',o:['실패하지 않도록 철저히 준비해야 한다.','실패는 부끄러운 일이므로 숨기는 것이 좋다.','실패에서 배우려는 자세가 필요하다.','실패의 원인은 다른 사람에게 있다.'],a:2,why:'따라서 + -가 필요하다 at the end.'},
   {id:'x35p2',q:RQ2,text:'최근 동네 작은 서점들이 다시 늘고 있다. 이런 서점들은 주인이 직접 고른 책을 팔고 작가와의 만남이나 독서 모임 같은 행사를 연다. 손님들은 책을 사는 것뿐만 아니라 사람들과 이야기를 나누는 공간으로 서점을 찾는다. 작은 서점이 단순히 책을 파는 곳을 넘어 지역의 문화 공간으로 자리 잡고 있는 것이다.',o:['작은 서점은 책값이 싸다.','작은 서점이 지역의 문화 공간이 되고 있다.','큰 서점에서는 독서 모임을 열지 않는다.','온라인 서점의 이용자가 줄고 있다.'],a:1,why:'The last sentence sums it up (-는 것이다).'},
   {id:'x35p3',q:RQ2,text:'아이들이 스스로 판단하고 행동할 수 있도록 하려면 작은 선택부터 맡겨 보는 것이 좋다. 오늘 입을 옷이나 읽을 책을 직접 고르게 하는 것이다. 처음에는 잘못된 선택을 할 수도 있지만 그 결과를 경험하면서 아이는 더 나은 판단을 하게 된다. 부모가 모든 것을 대신 결정해 주면 아이는 스스로 생각할 기회를 잃는다.',o:['부모는 아이의 옷을 직접 골라 줘야 한다.','아이들은 잘못된 선택을 하면 안 된다.','아이에게 책을 많이 읽게 해야 한다.','아이에게 작은 선택부터 스스로 하게 하는 것이 좋다.'],a:3,why:'Signal 1 in the first sentence (-는 것이 좋다), repeated by the last.'}]}],
 recap:['주제 = main idea.','Signal sentence → restated option.','True detail ≠ topic.']});

/* ===== 읽기 39–41 ===== */
U.push({id:'x3941',lv:5,ch:2,q:'읽기 39–41번',e:'📥',ko:'문장 넣기',en:'Where does the sentence go?',facts:['3 questions','2점 each','one is always a review'],
 eli5:`<p>📥 A paragraph with four slots ㉠㉡㉢㉣ and a <보기> sentence. Where does it fit?</p><p>Look for a word in <보기> that points back (그, 이, 그 효과, 하지만…) and find what it points to. One of the three is always a book or show <b>review</b>; history topics come up a lot.</p>`,
 recipe:[['🔎','Find the sentence where a word from <보기> FIRST appears.'],['🔁','Find the sentence that repeats an idea from <보기>.'],['🎯','The slot between those two is your answer. Two slots between them? Use linking words (그리고, 그러나), pointers (이, 그, 저) and -도.']],
 steps:[{k:'recipe'},
  {k:'link',intro:'🧱 It’s the 3급 put-in-order trick, one sentence at a time:',links:[['l3-r1315','🧱 3급 읽기 13–15: put in order']]},
  {k:'walk',items:co(['r39','r40','r41'].map(k=>RP(k,RQ3)),['🔎 Which word in <보기> points back or forward?','🎯 Put it right next to what it connects to.'])},
  {k:'prac',items:[
   {id:'x39p1',q:RQ3,text:'김치는 지역마다 맛이 다르다. ( ㉠ ) 날씨가 따뜻한 남쪽 지방에서는 김치가 쉽게 시기 때문에 소금과 젓갈을 많이 넣어 짜고 맵게 만든다. ( ㉡ ) 반면에 추운 북쪽 지방의 김치는 싱겁고 국물이 많은 편이다. ( ㉢ ) 이처럼 김치의 맛에는 그 지역의 날씨와 생활이 담겨 있다. ( ㉣ )',box:'이는 각 지역의 기후에 따라 김치를 만드는 방법이 달랐기 때문이다.',o:INS,a:0,why:'이는 = “tastes differ by region” → explain why right after it, then the examples (south, north).'},
   {id:'x39p2',q:RQ3,text:'종이는 중국에서 처음 만들어졌다. ( ㉠ ) 그 전에는 대나무 조각이나 비단에 글을 썼는데 대나무는 무겁고 비단은 너무 비쌌다. ( ㉡ ) 그러다가 나무껍질과 헌 천을 이용해 가볍고 값싼 종이를 만드는 방법이 개발되었다. ( ㉢ ) 그 결과 책이 널리 보급되어 더 많은 사람들이 지식을 얻을 수 있게 되었다. ( ㉣ )',box:'이 방법 덕분에 누구나 쉽게 종이를 구할 수 있게 되었다.',o:INS,a:2,why:'이 방법 = the new paper-making method (sentence before ㉢); then 그 결과 books spread.'}]}],
 recap:['Find the pointer word in <보기>.','Put it next to what it points to.','Linking words break ties.']});
})();
