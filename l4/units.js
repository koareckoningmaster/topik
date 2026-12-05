// 4급 units (듣기 21–30, 읽기 21–31). Past items (기출) are from the book; items without src are new.
(()=>{
const U=window.L4U=window.L4U||[];
const C1=window.L4C1||{},C2=window.L4C2||{};
const sh=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const co=(items,coach)=>items.map(x=>({...x,coach:x.coach||coach}));
const Q2L='들은 내용으로 맞는 것을 고르십시오.',Q2R='이 글의 내용과 같은 것을 고르십시오.';
// listening pair → item (Q1 shown first as "blank" question)
const LP=(id,x)=>({id,src:x.src,lines:x.lines,sig:x.sig,blank:{q:x.q1,o:x.o1,a:x.a1,why:x.why1},q2:Q2L,o:x.o,a:x.a,trap:x.trap,why:x.trap?x.trap[x.a].replace('✅ ',''):x.why});
const NP=(id,lines,q1,o1,a1,why1,o,a,why,sig)=>({id,lines,sig,blank:{q:q1,o:o1,a:a1,why:why1},q2:Q2L,o,a,why});
const twice=['🔁 From question 21 on, every recording is played TWICE.','1st listen: catch the main idea. 2nd listen: check the details in the options.'];
const pick=(o,right,n)=>{const others=sh(o.filter(x=>x!==right)).slice(0,n-1);return sh([right,...others])};

/* ===== 듣기 21–22 ===== */
U.push({id:'k2122',lv:4,ch:1,q:'듣기 21–22번',e:'🧑‍💼',ko:'공적 대화',en:'Work & formal talks',facts:['2 questions, 1 recording','2점 each','played twice'],
 eli5:`<p>🧑‍💼 Two people at work or school talk it over: a meeting, a boss’s order, an opinion. Q21 asks the <b>main idea</b> of one person. Q22 asks which detail is true.</p><p>Same 10 signal phrases as 3급 17–19 (“-는 게 낫지 않을까요?”, “-아야 해요”…), just a longer talk.</p>`,
 recipe:[['👤','Check first: whose main idea, 남자 or 여자?'],['🧑‍💼','It’s a meeting-style talk: listen to what one person tells the other.'],['📡','Find the main idea with the 10 signal types.'],['🪤','Q22 options twist the talk’s facts.']],
 steps:[{k:'recipe'},
  {k:'rank',title:'🧑‍💼 What these talks are about (p.154)',rk:'k21t',data:()=>C1.topics2122,ask:'What kind of talk is this?'},
  {k:'link',intro:'📡 The 10 signal phrases are the key. Review them in the 3급 unit if they’re not automatic yet:',links:[['l3-l1719','💡 3급 듣기 17–19: the 10 signals']]},
  {k:'walk',items:co([LP('k2122w',C1.past.l2122)],[...twice,'👤 Whose main idea? (남자)','📡 His signal: 토론방이 더 낫지 않을까요?'])},
  {k:'prac',pass:2,items:[
   NP('k2122p1',[['여','부장님, 다음 달 신제품 홍보 행사 장소 말인데요. 작년처럼 호텔에서 하는 게 어떨까요?'],['남','글쎄요. 이번 제품은 젊은 층을 위한 거니까 사람들이 많이 다니는 거리에서 하는 게 더 효과적일 것 같아요.'],['여','그런데 야외에서 하면 날씨가 걱정이에요. 비가 오면 준비한 게 소용없어지잖아요.'],['남','그럼 비가 올 때를 대비해서 천막을 준비하면 되지요. 사람들이 직접 제품을 만져 볼 수 있게 하는 게 중요해요.']],
    '남자의 중심 생각으로 알맞은 것을 고르십시오.',['홍보 행사는 호텔에서 하는 것이 좋다.','젊은 층이 많은 거리에서 홍보 행사를 하는 것이 좋다.','날씨가 나쁘면 행사를 취소해야 한다.','신제품 홍보는 인터넷으로 해야 한다.'],1,'Signals: -는 게 더 효과적일 것 같아요 + -는 게 중요해요.',
    ['작년 행사는 거리에서 열렸다.','여자는 천막을 이미 준비했다.','남자는 날씨 때문에 행사를 걱정하고 있다.','이번 신제품은 젊은 층을 위한 것이다.'],3,'이번 제품은 젊은 층을 위한 거니까 ✅. Last year it was a hotel; SHE worries about weather; the tent is only an idea.',[1,3]),
   NP('k2122p2',[['남','김 대리, 요즘 신입 사원들이 회의 시간에 의견을 잘 말하지 않는 것 같아요.'],['여','네, 선배들 앞이라 그런지 많이 조심스러워하더라고요.'],['남','회의 전에 메모지에 의견을 미리 적어서 내게 하면 어떨까요? 이름을 안 쓰게 하면 부담도 덜 느낄 거예요.'],['여','좋은 생각이네요. 그럼 다음 회의부터 그렇게 해 볼게요.']],
    '남자의 중심 생각으로 알맞은 것을 고르십시오.',['신입 사원은 회의에 참석하지 않아도 된다.','신입 사원 교육을 더 늘려야 한다.','의견을 편하게 낼 수 있는 방법을 마련해야 한다.','회의 시간을 줄이는 것이 좋다.'],2,'Suggestion signal (-면 어떨까요?) → a way to share ideas comfortably.',
    ['여자는 신입 사원이다.','다음 회의부터 메모지에 의견을 쓸 것이다.','신입 사원들은 회의에서 의견을 많이 낸다.','메모지에는 이름을 꼭 써야 한다.'],1,'그럼 다음 회의부터 그렇게 해 볼게요 ✅. No names on the notes; new staff speak LITTLE.',[2])]}],
 recap:['Whose main idea? Check first.','10 signals → main idea.','Two listens: idea first, details second.']});

/* ===== 듣기 23–24 ===== */
const doing=[['회의실 예약을 다음 주로 바꾸고 싶은데요.','예약을 변경하고 있다.',['예약을 취소하고 있다.','회의실을 안내하고 있다.','회의 결과를 보고하고 있다.']],
 ['수영 강좌에 등록하려면 어떻게 해야 하나요?','등록 방법을 문의하고 있다.',['강좌를 추천하고 있다.','등록을 취소하고 있다.','강좌 시간을 변경하고 있다.']],
 ['이번 행사는 2층 대강당에서 열리니까 그쪽으로 가시면 됩니다.','행사 장소를 안내하고 있다.',['행사를 신청하고 있다.','행사 장소를 문의하고 있다.','행사를 취소하고 있다.']],
 ['주문한 물건이 아직 안 왔는데 배송 상황 좀 확인해 주세요.','배송 확인을 요청하고 있다.',['물건을 주문하고 있다.','배송 방법을 설명하고 있다.','주문을 취소하고 있다.']],
 ['이 책은 초보자도 쉽게 읽을 수 있어서 추천해 드려요.','책을 추천하고 있다.',['책을 주문하고 있다.','책 내용을 문의하고 있다.','책을 반납하고 있다.']],
 ['조사 결과 고객 만족도가 지난해보다 10% 올랐습니다.','조사 결과를 보고하고 있다.',['고객에게 사과하고 있다.','조사 방법을 문의하고 있다.','고객 만족도를 조사하고 있다.']]];
U.push({id:'k2324',lv:4,ch:1,q:'듣기 23–24번',e:'🏛️',ko:'공공 시설 용무',en:'Errands at public places',facts:['2 questions, 1 recording','2점 each','“무엇을 하고 있는지”'],
 eli5:`<p>🏛️ Someone calls or visits a public place (city office, center, hotel, museum) to get information. Q23: <b>what is the man/woman doing?</b> (asking? applying? changing a booking?) Q24: true detail.</p>`,
 recipe:[['1️⃣','Read the options FIRST and guess what business the person has there.'],['🔤','The options are verbs: 문의하다, 신청하다, 변경하다… Learn them, and listen for the object: “(무엇)을 -고 있다”.'],['🪤','Q24 options twist the talk’s facts.']],
 steps:[{k:'recipe'},
  {k:'rank',title:'🔤 Option verbs Ranking 9 (p.164)',rk:'k23v',data:()=>C1.verbs2324,ask:'Which group do these verbs belong to?'},
  {k:'game',intro:'🎯 What is the speaker doing? Pick the option-style answer.',g:()=>({type:'quiz',goal:'Read the line. Which option describes it?',items:doing.map(d=>{const o=sh([d[1],...d[2]]);return{p:`<div class="ko">${d[0]}</div>`,o,a:o.indexOf(d[1]),yes:d[1]}}),pass:5})},
  {k:'walk',items:co([LP('k2324w',C1.past.l2324)],[...twice,'1️⃣ Options first: all about 정장 대여.','👂 He asks 어떻게 하면 되나요? → asking HOW.'])},
  {k:'prac',pass:2,items:[
   NP('k2324p1',[['여','여보세요, 시립 도서관이지요? 집에 안 읽는 책이 많은데 도서관에 기증할 수 있나요?'],['남','네, 가능합니다. 다만 출판된 지 5년이 안 된 책만 받고 있습니다. 그리고 낙서가 있거나 찢어진 책은 받지 않습니다.'],['여','책이 꽤 많은데 직접 가져가야 하나요?'],['남','스무 권 이상이면 저희가 집으로 찾아가서 가져옵니다. 홈페이지에서 방문 날짜를 신청해 주세요.']],
    '여자는 무엇을 하고 있는지 고르십시오.',['책 기증 방법을 문의하고 있다.','책 대출 기간을 확인하고 있다.','도서관 이용 시간을 알아보고 있다.','찢어진 책의 교환을 요청하고 있다.'],0,'기증할 수 있나요? + 직접 가져가야 하나요? → asking how to donate.',
    ['도서관은 오래된 책도 모두 받는다.','낙서가 있는 책도 기증할 수 있다.','책이 스무 권 이상이면 도서관에서 가지러 온다.','방문 날짜는 전화로 신청해야 한다.'],2,'스무 권 이상이면 저희가 집으로 찾아가서 ✅. Only books under 5 years; no scribbles; book the visit on the homepage.',[0,3]),
   NP('k2324p2',[['남','저, 지난주에 여기서 여권을 신청했는데요. 언제 찾을 수 있을까요?'],['여','보통 신청하고 열흘 정도 걸립니다. 성함을 말씀해 주시면 확인해 드리겠습니다.'],['남','김민수입니다. 그런데 다음 주 금요일에 출국해야 해서요. 그 전에 받을 수 있을까요?'],['여','확인해 보니 이번 주 목요일에 나옵니다. 찾으러 오실 때 신분증을 꼭 가지고 오세요.']],
    '남자는 무엇을 하고 있는지 고르십시오.',['여권을 새로 신청하고 있다.','여권이 나오는 날짜를 알아보고 있다.','출국 날짜를 변경하고 있다.','신분증 발급을 요청하고 있다.'],1,'언제 찾을 수 있을까요? → asking WHEN it’s ready.',
    ['남자는 이번 주에 출국한다.','여권은 신청하고 한 달 후에 나온다.','남자는 어제 여권을 신청했다.','여권을 찾을 때 신분증이 필요하다.'],3,'신분증을 꼭 가지고 오세요 ✅. He leaves NEXT Friday; it takes about 10 days; he applied last week.',[0,2])]}],
 recap:['Options first → guess the errand.','Know the option verbs.','“(무엇)을 -고 있다”: catch the object.']});

/* ===== 듣기 25–26 ===== */
U.push({id:'k2526',lv:4,ch:1,q:'듣기 25–26번',e:'📰',ko:'최신 인터뷰',en:'Hot-topic interview',facts:['2 questions, 1 recording','2점 each','main idea usually at the END'],
 eli5:`<p>📰 A reporter asks one question about something new and trendy; the person answers in one long turn. Q25: their <b>main idea</b>. Q26: true detail.</p><p>Big tip from the book: the main idea is usually in the <b>last part</b> of the answer.</p>`,
 recipe:[['👤','Check: whose main idea?'],['❓','Catch the interviewer’s question topic.'],['📡','Use the 10 signals.'],['🔚','One question, one answer: the main idea is usually at the END.'],['🪤','Options twist the interview facts.']],
 steps:[{k:'recipe',rq:[['In 25–26 the main idea is usually near the end of the answer.',true,'Yes, the book says it’s mostly in the last part.'],['The recording is played only once.',false,'From question 21 on, it’s played twice.']]},
  {k:'walk',items:co([LP('k2526w',C1.past.l2526)],[...twice,'❓ Question: how is your playground different?','🔚 Last part: 놀이기구가 없기 때문에… 상상력.'])},
  {k:'prac',pass:2,items:[
   NP('k2526p1',[['여','요즘 \'제로 웨이스트 가게\'가 화제인데요. 사장님 가게는 어떤 곳인가요?'],['남','저희 가게에서는 포장을 하지 않고 물건을 팝니다. 손님들이 집에서 통이나 장바구니를 가져와서 필요한 만큼만 담아 가는 거죠. 처음에는 불편하다는 손님도 있었지만 지금은 쓰레기가 줄어드는 걸 직접 느끼면서 단골이 되시는 분들이 많아요. 작은 불편함을 참으면 환경을 지킬 수 있다는 걸 많은 분들이 알게 되셨으면 좋겠습니다.']],
    '남자의 중심 생각으로 알맞은 것을 고르십시오.',['포장을 잘해야 손님이 늘어난다.','작은 불편함을 참으면 환경을 지킬 수 있다.','장바구니는 가게에서 무료로 줘야 한다.','물건은 한꺼번에 많이 사는 것이 좋다.'],1,'Wish signal at the END: -(으)면 좋겠습니다.',
    ['이 가게는 물건을 포장해서 판다.','처음부터 모든 손님이 이 방식을 좋아했다.','이 가게에는 단골손님이 없다.','손님들은 필요한 만큼만 물건을 산다.'],3,'필요한 만큼만 담아 가는 거죠 ✅. No packaging; some found it inconvenient at first; many became regulars.',[1]),
   NP('k2526p2',[['남','선생님께서는 은퇴 후에 마을 어르신들에게 스마트폰 사용법을 가르치고 계신다고요?'],['여','네, 요즘은 은행 일이나 병원 예약도 스마트폰으로 하잖아요. 그런데 어르신들은 방법을 몰라서 불편을 겪는 경우가 많아요. 그래서 일주일에 두 번 마을 회관에서 수업을 하고 있어요. 나이가 많다고 새로운 기술을 배우지 못하는 건 아니에요. 천천히 반복해서 알려 드리면 누구나 배울 수 있습니다.']],
    '여자의 중심 생각으로 알맞은 것을 고르십시오.',['어르신들은 스마트폰을 쓰지 않는 게 좋다.','은행 일은 직접 가서 처리해야 한다.','천천히 반복해서 가르치면 나이와 상관없이 배울 수 있다.','스마트폰 수업은 매일 하는 것이 효과적이다.'],2,'It asks about the WOMAN. Her last sentences: 누구나 배울 수 있습니다.',
    ['수업은 일주일에 두 번 마을 회관에서 한다.','여자는 지금 회사에 다니고 있다.','어르신들은 병원 예약을 쉽게 한다.','여자는 은퇴 전에 스마트폰 수업을 시작했다.'],0,'일주일에 두 번 마을 회관에서 ✅. She’s retired; elders struggle; she started AFTER retiring.',[1])]}],
 recap:['Main idea often at the end.','Interviewer’s question = topic.','Check 남자/여자.']});

/* ===== 듣기 27–28 ===== */
const IN=C1.intent2728||[];
const intentLines=[['이번 정책은 시민들의 의견을 전혀 듣지 않고 만들어졌어요. 정말 문제예요.',0],['이 앱을 쓰면 가계부 정리가 쉬워요. 한번 써 보세요.',2],['이 제도는 올해부터 시행됐는데, 아이를 낳으면 지원금을 받을 수 있대요.',1],['요즘 아이들이 밖에서 놀지 않아서 걱정이에요.',4],['이사를 갈까 말까 고민인데, 어떻게 하면 좋을까요?',3],['맞아요. 저도 같은 생각이에요. 회의를 줄이는 게 좋겠어요.',5],['김 대리, 이 보고서 내일 오전까지 정리해서 보내 주세요.',6]];
U.push({id:'k2728',lv:4,ch:1,q:'듣기 27–28번',e:'🎯',ko:'의견/의논 (의도)',en:'Why is he saying this?',facts:['2 questions, 1 recording','2점 each','7 intention types'],
 eli5:`<p>🎯 Two people discuss a social issue, some info or a worry. Q27: <b>why</b> is the man (or woman) saying all this? To criticize? To suggest? To explain? Q28: true detail.</p>`,
 recipe:[['➡️','Check the direction: 남자가 여자에게 or 여자가 남자에게?'],['💡','Find their MAIN IDEA first, then pick the intention that matches it.'],['🎯','The talk is a social problem, info, or a personal worry → the intention fits one of 7 types.']],
 steps:[{k:'recipe'},
  {k:'rank',title:'🎯 Intention Ranking 7 (p.167)',rk:'k27i',data:()=>IN,ask:'Which intention uses these words?'},
  {k:'game',intro:'🎯 Why is the speaker saying this?',g:()=>({type:'quiz',goal:'Pick the speaker’s intention.',items:intentLines.map(([s,k])=>{const o=pick([0,1,2,3,4,5,6],k,4);return{p:`<div class="ko">${s}</div>`,o:o.map(x=>`${IN[x][1]} ${IN[x][0]} <small>${IN[x][2]}</small>`),a:o.indexOf(k),yes:`${IN[k][0]}: ${IN[k][3]}`}}),pass:6})},
  {k:'walk',items:co([LP('k2728w',C1.past.l2728)],[...twice,'➡️ 남자가 여자에게.','💡 His main idea: it was good (좋지 않았어요? / 괜찮지 않아요?) → he’s telling her its value (의의).'])},
  {k:'prac',pass:2,items:[
   NP('k2728p1',[['여','민수 씨, 요즘 회사 근처에 공유 자전거가 생겼던데 이용해 봤어요?'],['남','아니요. 그런데 길에 아무렇게나 세워 둔 자전거가 너무 많아서 걸어 다니기가 불편하더라고요.'],['여','그래도 버스 정류장까지 가기 편해서 좋던데요.'],['남','편한 건 알지만 이용한 뒤에 정해진 곳에 세워 두지 않는 사람이 많으니까 문제예요. 사람들이 지나다니는 데 방해가 되잖아요.']],
    '남자가 말하는 의도로 알맞은 것을 고르십시오.',['공유 자전거 이용 방법을 설명하려고','공유 자전거 이용을 권유하려고','공유 자전거 이용의 문제점을 지적하려고','자전거 보관소 설치를 부탁하려고'],2,'He says it twice: badly parked bikes are a problem → 문제점을 지적.',
    ['남자는 공유 자전거를 자주 탄다.','여자는 공유 자전거가 편리하다고 생각한다.','공유 자전거는 회사 안에만 있다.','사람들은 자전거를 정해진 곳에 잘 세워 둔다.'],1,'버스 정류장까지 가기 편해서 좋던데요 ✅. He hasn’t used it; people DON’T park properly.',[1,3]),
   NP('k2728p2',[['남','수미 씨, 요즘 \'디지털 디톡스\'라는 말 들어 봤어요?'],['여','아니요, 그게 뭔데요?'],['남','일정 시간 동안 스마트폰이나 컴퓨터를 사용하지 않는 거예요. 저도 지난달부터 주말에는 휴대 전화를 꺼 두는데, 잠도 잘 자고 가족들과 대화도 많이 하게 됐어요.'],['여','그래요? 그런데 연락이 안 되면 불편하지 않아요?'],['남','처음엔 그랬는데 급한 연락은 생각보다 많지 않더라고요. 수미 씨도 한번 해 보세요.']],
    '남자가 여자에게 말하는 의도로 알맞은 것을 고르십시오.',['디지털 디톡스를 권하려고','휴대 전화의 문제점을 비판하려고','가족과의 대화를 부탁하려고','급한 연락 방법을 알려 주려고'],0,'Ends with -아/어 보세요 → he’s recommending it (권유).',
    ['여자는 디지털 디톡스를 해 본 적이 있다.','남자는 요즘 잠을 잘 못 잔다.','남자에게는 급한 연락이 자주 온다.','남자는 주말에 휴대 전화를 꺼 둔다.'],3,'주말에는 휴대 전화를 꺼 두는데 ✅. She’d never heard of it; he sleeps WELL; few urgent calls.',[2,4])]}],
 recap:['Direction first (남→여 or 여→남).','Main idea → intention.','7 intentions: 비판, 설명, 제안, 의논, 우려, 동조, 지시.']});

/* ===== 듣기 29–30 ===== */
const jobs=[['저는 사람들이 잃어버린 강아지나 고양이를 찾아 주는 일을 합니다.','잃어버린 동물을 찾아 주는 사람'],['음식 사진이 맛있어 보이도록 음식을 예쁘게 꾸미는 일을 해요.','음식을 보기 좋게 꾸미는 사람'],['어르신들의 이야기를 듣고 그분들의 인생을 책으로 써 드려요.','다른 사람의 인생을 글로 쓰는 사람'],['경기장의 잔디가 잘 자라도록 관리하는 것이 제 일입니다.','경기장 잔디를 관리하는 사람'],['새로 나온 게임을 미리 해 보고 오류를 찾아냅니다.','게임의 오류를 찾는 사람'],['오래된 피아노를 고치고 소리를 맞추는 일을 합니다.','피아노를 고치는 사람']];
U.push({id:'k2930',lv:4,ch:1,q:'듣기 29–30번',e:'👷',ko:'직업 인터뷰',en:'Who is this person?',facts:['2 questions, 1 recording','2점 each','unusual jobs'],
 eli5:`<p>👷 An interview with someone who has an unusual job. Q29: <b>who are they?</b> The options are written like “(something)을 (do)하는 사람”. Q30: true detail.</p>`,
 recipe:[['👤','Check whether the interviewee is the man or the woman.'],['🔁','Usually 여-남-여-남 (sometimes just 여-남).'],['🧾','Read the options: jobs are described as “(무엇)을 (무엇)하는 사람”. Listen for what they actually DO.'],['❓','Q1 of the interviewer: what do you do? Q2: more detail. Listen to the questions too!'],['🪤','Options twist the interview facts.']],
 steps:[{k:'recipe'},
  {k:'game',intro:'👷 Job detective! Read what they do, pick the job.',g:()=>({type:'quiz',goal:'Which option describes this person?',items:jobs.map(([s,j])=>{const o=pick(jobs.map(x=>x[1]),j,4);return{p:`<div class="ko">${s}</div>`,o,a:o.indexOf(j),yes:j}}),pass:5})},
  {k:'walk',items:co([LP('k2930w',C1.past.l2930)],[...twice,'❓ Her question: 야외 공연장 관리는 쉽지 않으시겠어요.','👂 He keeps people behind the safety line → safety.'])},
  {k:'prac',pass:2,items:[
   NP('k2930p1',[['여','선생님께서 하시는 일은 정확히 어떤 일인가요?'],['남','오래되거나 손상된 책을 원래 모습에 가깝게 되살리는 일을 합니다. 찢어진 종이를 붙이고, 곰팡이를 없애고, 떨어진 표지를 다시 만들기도 하지요.'],['여','가장 어려운 점은 무엇인가요?'],['남','책마다 종이와 상태가 달라서 똑같은 방법을 쓸 수가 없다는 점이에요. 그래서 작업 전에 몇 주 동안 책의 상태를 조사하기도 합니다.']],
    '남자는 누구인지 맞는 것을 고르십시오.',['책을 쓰는 사람','헌책을 파는 사람','손상된 책을 복원하는 사람','도서관에서 책을 빌려주는 사람'],2,'손상된 책을 원래 모습에 가깝게 되살리는 일 → restoring books.',
    ['남자는 모든 책을 같은 방법으로 고친다.','남자는 책의 표지를 다시 만들기도 한다.','남자는 작업이 끝난 후에 책의 상태를 조사한다.','남자는 새 책만 다룬다.'],1,'떨어진 표지를 다시 만들기도 하지요 ✅. Each book is different; he checks BEFORE working; old books.',[1]),
   NP('k2930p2',[['남','오늘 이 공연장 무대에서 들리는 모든 소리를 책임지고 계신다고 들었습니다.'],['여','네, 저는 공연 전에 마이크와 스피커를 점검하고, 공연 중에는 노래와 악기 소리가 관객에게 잘 들리도록 크기를 조절합니다.'],['남','공연 중에 실수가 생기면 어떻게 하세요?'],['여','공연은 다시 할 수 없으니까 늘 긴장하고 있어요. 문제가 생기면 바로 준비해 둔 다른 마이크로 바꿉니다.']],
    '여자는 누구인지 맞는 것을 고르십시오.',['공연장에서 소리를 조절하는 사람','무대에서 노래를 부르는 사람','악기를 만드는 사람','공연 표를 판매하는 사람'],0,'This time the interviewee is the WOMAN: she controls the sound.',
    ['여자는 공연이 끝난 후에 마이크를 점검한다.','여자는 공연 중에 긴장하지 않는다.','공연은 실수하면 다시 할 수 있다.','공연 중 문제가 생기면 다른 마이크로 바꾼다.'],3,'준비해 둔 다른 마이크로 바꿉니다 ✅. She checks BEFORE; always tense; can’t redo a show.',[1])]}],
 recap:['Who is interviewed: 남 or 여?','Job = “(무엇)을 (무엇)하는 사람”.','The interviewer’s two questions frame the answers.']});

/* ===== 읽기 21–22 ===== */
const ID=C2.idioms||[];
const blankIdiom=(ko,ex)=>{for(let n=ko.length;n>=3;n--){const p=ko.slice(0,n);const i=ex.indexOf(p);if(i>=0){let j=i+p.length;while(j<ex.length&&!/[\s.,!?]/.test(ex[j]))j++;return ex.slice(0,i)+'(　　)'+ex.slice(j)}}return null};
U.push({id:'q2122',lv:4,ch:2,q:'읽기 21–22번',e:'🗝️',ko:'관용 표현·중심 생각',en:'Idioms + main idea',facts:['2 questions, 1 passage','2점 each','idioms & proverbs'],
 eli5:`<p>🗝️ A short opinion or info text. Q21: a blank that needs an <b>idiom</b> (관용 표현) or a proverb (속담), like “열을 올리다” = to put lots of effort in. Q22: the writer’s main idea.</p><p>The sentence would make sense even without the blank, so the words around it explain what the idiom must mean.</p>`,
 recipe:[['📚','Idioms need daily study: 187 different ones have appeared on past TOPIKs. Proverbs appear sometimes (3 times so far).'],['🔗','The sentence works without the blank → match the idiom to the words that explain it.'],['📡','Q22: find the main idea with the same 10 signals (e.g. “-는 데 도움이 된다”, 그래서, -아야 한다).']],
 steps:[{k:'recipe'},
  {k:'rank',title:'🗝️ 30 high-frequency idioms & proverbs (my list: the book’s idiom booklet isn’t in the PDF)',rk:'q21i',quiz:false,data:()=>ID.map(x=>[x[0],x[1],x[2],x[3]])},
  {k:'game',intro:'🗝️ Idiom slot machine! Which idiom fits the sentence?',g:()=>({type:'quiz',goal:'Fill the blank with the right idiom.',items:sh(ID).slice(0,10).map(x=>{const p=blankIdiom(x[0],x[3]);const o=pick(ID.map(y=>y[0]),x[0],4);return{p:`<div class="ko">${p||x[3]}</div>`,o,a:o.indexOf(x[0]),yes:`${x[0]} = ${x[2]}`,after:`q21i_${ID.indexOf(x)}`}}),pass:8})},
  {k:'walk',items:co([{id:'q2122w',src:C2.past.r2122.src,text:C2.past.r2122.text,blank:{q:'( )에 들어갈 알맞은 것을 고르십시오.',...C2.past.r2122.blank},q2:'위 글의 중심 생각을 고르십시오.',o:C2.past.r2122.o,a:C2.past.r2122.a,trap:C2.past.r2122.trap,why:'Signal 9 type (-는 데 어려움이 있을 수 있다): early reading can get in the way of development.'}],['🔗 Q21: parents who want early reading → they put lots of effort in.','📡 Q22: the end says early reading can hurt balanced development.'])},
  {k:'prac',pass:2,items:[
   {id:'q2122p1',text:'요즘 회사에서 다른 사람의 의견을 잘 듣지 않고 자기 생각만 고집하는 사람들이 있다. 이런 사람들은 다른 사람이 좋은 아이디어를 말해도 ( ). 하지만 다양한 의견을 들어야 더 좋은 결과를 얻을 수 있다. 다른 사람의 의견에 귀를 기울이는 태도가 함께 일하는 데 꼭 필요하다.',blank:{q:'( )에 들어갈 알맞은 것을 고르십시오.',o:['귓등으로 듣는다','발이 넓다','손이 크다','입이 무겁다'],a:0,why:'귓등으로 듣다 = to hear with the back of your ear = not really listen.'},q2:'위 글의 중심 생각을 고르십시오.',o:['자기 생각을 끝까지 고집해야 한다.','다른 사람의 의견에 귀를 기울여야 한다.','좋은 아이디어는 혼자 생각해야 나온다.','회사에서는 말을 많이 하지 않는 것이 좋다.'],a:1,why:'Signal: -는 데 꼭 필요하다 → listening to others.'},
   {id:'q2122p2',text:'여행을 가면 기념품을 사는 사람들이 많다. 그런데 관광지의 기념품 가게 중에는 관광객에게 물건을 비싸게 파는 곳도 있어서 ( ) 경우가 종종 생긴다. 따라서 기념품을 사기 전에 여러 가게의 가격을 비교해 보는 것이 좋다. 또 인터넷에서 미리 가격을 알아보는 것도 도움이 된다.',blank:{q:'( )에 들어갈 알맞은 것을 고르십시오.',o:['손을 잡는','바가지를 쓰는','눈을 감아 주는','열을 올리는'],a:1,why:'Selling at high prices → tourists get overcharged = 바가지를 쓰다.'},q2:'위 글의 중심 생각을 고르십시오.',o:['기념품은 사지 않는 것이 좋다.','관광지에서는 인터넷을 사용하면 안 된다.','기념품을 사기 전에 가격을 비교하는 것이 좋다.','관광지 가게는 모두 비싸다.'],a:2,why:'Signal 1 after 따라서: -는 것이 좋다.'}]}],
 recap:['Idiom = the words around the blank explain it.','Study idioms a few a day.','Q22: 10 signals again.']});

/* ===== 읽기 23–24 ===== */
const FE=C2.feelings||[];
const feelQ=[['열심히 준비한 대회에서 1등을 했다.','뿌듯하다',['감격스럽다','자랑스럽다','홀가분하다']],['친구가 내 생일을 잊어버렸다.','서운하다'],['내가 하지 않은 일 때문에 혼이 났다.','억울하다'],['발표 직전에 자료가 사라졌다.','당황스럽다'],['어려운 시험이 드디어 끝났다.','홀가분하다'],['부모님께 거짓말을 한 것이 생각났다.','죄송스럽다'],['내일 첫 데이트를 한다.','설레다'],['기대했던 영화가 너무 지루했다.','실망스럽다']];
const P2=C2.past;
U.push({id:'q2324',lv:4,ch:4,q:'읽기 23–24번',e:'💭',ko:'등장인물의 심정',en:'How does the writer feel?',facts:['2 questions, 1 essay','2점 each','feeling words'],
 eli5:`<p>💭 A short personal story. One sentence is underlined. Q23: how does “I” feel at that moment? Q24: true detail.</p><p>Look just <b>before and after</b> the underline: that tells you the feeling. Then pick the matching feeling word.</p>`,
 recipe:[['👀','Read before AND after the underlined part to work out the feeling or attitude.'],['📚','Learn feeling words (어휘와 표현 p.38).'],['🪤','Q24 options flip what the characters said or did.']],
 steps:[{k:'recipe'},
  {k:'rank',title:'💭 24 feeling words for 23번 (my list)',rk:'q23f',quiz:false,data:()=>FE},
  {k:'game',intro:'💭 Feel it! Which feeling fits the situation?',g:()=>({type:'quiz',goal:'Pick the feeling.',items:feelQ.map(([s,f,ex])=>{const o=pick(FE.map(x=>x[0]).filter(x=>!(ex||[]).includes(x)),f,4);return{p:`<div class="ko">${s}</div>`,o:o.map(x=>`${(FE.find(y=>y[0]===x)||[,''])[1]} ${x}`),a:o.indexOf(f),yes:`${f} = ${(FE.find(y=>y[0]===f)||[,,''])[2]}`}}),pass:6})},
  {k:'walk',items:co([{id:'q2324w',src:P2.r2324.src,text:P2.r2324.text,blank:{q:'밑줄 친 부분에 나타난 나의 심정으로 알맞은 것을 고르십시오.',o:P2.r2324.blank.o,a:P2.r2324.blank.a,why:P2.r2324.blank.why},q2:Q2R,o:P2.r2324.o,a:P2.r2324.a,trap:P2.r2324.trap,why:'아버지는 그저 가만히 계셨다 = he didn’t say anything.'}],['👀 Before: she judged her dad wrongly.','👀 After: heavy heart → she feels sorry.'])},
  {k:'prac',pass:2,items:[
   {id:'q2324p1',text:'대학교 졸업식 날이었다. 시골에 계신 부모님은 농사일이 바빠서 못 오신다고 하셨다. 나는 괜찮다고 했지만 친구들이 가족과 사진을 찍는 모습을 보니 마음 한구석이 허전했다. 그때 누군가 내 이름을 불렀다. 돌아보니 꽃다발을 든 어머니와 아버지가 서 계셨다. 새벽 첫차를 타고 오셨다고 했다. <u>나는 아무 말도 못 하고 부모님을 꼭 안았다.</u> 그날 찍은 가족사진은 지금도 내 책상 위에 있다.',blank:{q:'밑줄 친 부분에 나타난 나의 심정으로 알맞은 것을 고르십시오.',o:['감격스럽다','억울하다','짜증스럽다','부담스럽다'],a:0,why:'Lonely → parents surprise her → speechless hug = deeply moved.'},q2:Q2R,o:['부모님은 졸업식에 오지 않았다.','부모님은 첫차를 타고 오셨다.','나는 졸업식에서 사진을 찍지 않았다.','가족사진은 잃어버렸다.'],a:1,why:'새벽 첫차를 타고 오셨다 ✅.'},
   {id:'q2324p2',text:'회사에서 처음으로 큰 발표를 맡았다. 일주일 동안 밤늦게까지 자료를 준비했다. 그런데 발표 당일 아침, 컴퓨터가 고장 나서 준비한 파일이 열리지 않았다. 다른 직원들이 모두 나만 쳐다보고 있었다. <u>얼굴이 빨개지고 머릿속이 하얘졌다.</u> 다행히 팀장님이 이메일로 보내 둔 파일을 찾아 주셔서 발표를 무사히 마칠 수 있었다. 그날 이후 나는 중요한 파일을 항상 두 곳에 저장해 둔다.',blank:{q:'밑줄 친 부분에 나타난 나의 심정으로 알맞은 것을 고르십시오.',o:['뿌듯하다','당황스럽다','서운하다','그립다'],a:1,why:'File won’t open, everyone staring, mind goes blank = flustered.'},q2:Q2R,o:['나는 발표 준비를 하루 만에 했다.','팀장님이 발표를 대신 했다.','발표 날 컴퓨터가 고장 났다.','나는 파일을 한 곳에만 저장한다.'],a:2,why:'발표 당일 아침, 컴퓨터가 고장 나서 ✅.'}]}],
 recap:['Before + after the underline = the feeling.','Know your feeling words.','Q24: watch for flipped actions.']});

/* ===== 읽기 25–27 ===== */
const HL=C2.headline||[];
U.push({id:'q2527',lv:4,ch:3,q:'읽기 25–27번',e:'🗞️',ko:'신문 기사 제목',en:'Explain the headline',facts:['3 questions','2점 each','headline words'],
 eli5:`<p>🗞️ A newspaper headline, squeezed short with tricky words (급증, 뒷전, 미지수…). Pick the sentence that explains it.</p><p>Even if you don’t know a word, ask: does it <b>feel</b> 😊 good or 😟 bad? Headlines usually have two halves; get each half’s feeling right.</p>`,
 recipe:[['📚','Learn words that headlines use a lot, and guess the hidden meaning through the options.'],['😊😟','Don’t know a word? Decide if it feels positive or negative.'],['🗂️','Common headline topics: hot topics, economy, policies, weather, shows, sports, health, life tips, accidents.']],
 steps:[{k:'recipe'},
  {k:'rank',title:'🗞️ 24 headline words (my list) – tap to hear',rk:'q25h',data:()=>HL,ask:'Which headline word means this?',n:8},
  {k:'game',intro:'😊 or 😟? Sort each headline half by its feeling.',g:{type:'sort',goal:'Good news, bad news, or can’t tell yet?',bins:['😊 Good','😟 Bad','❓ Can’t tell'],items:[['출산율 또 하락','',1,'하락 + 또 = bad.'],['수출 껑충','',0,'껑충 = big jump up.'],['취업 시장 청신호','',0,'청신호 = green light.'],['집값 고공 행진','',1,'Prices stuck high = bad for buyers.'],['물가 상승에 서민 울상','',1,'울상 = crying face.'],['관광객 급증, 지역 경제 들썩','',0,'Lively economy.'],['이용객 안전은 뒷전','',1,'Safety pushed back.'],['공급 안정은 미지수','',2,'미지수 = unknown.'],['건강에 빨간불','',1,'Red light = warning.'],['공원 꽃 활짝','',0,'In full bloom.']]}},
  {k:'walk',items:co(['h25','h26','h27'].map(k=>({id:'q25w'+k,src:P2[k].src,q:'다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.',head:P2[k].title,o:P2[k].o,a:P2[k].a,why:P2[k].why,trap:P2[k].trap})),['✂️ Split the headline in two.','😊😟 Feeling of each half?','🎯 Pick the option with BOTH halves right.'])},
  {k:'prac',items:[
   {id:'q25p1',q:'다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.',head:'장마 끝나자 채소 값 껑충, 장바구니 물가 비상',o:['장마가 끝난 후 채소 가격이 크게 올라 장 보는 데 부담이 커졌다.','장마 때문에 채소 가격이 내려갔다.','채소 가격이 안정되어 소비자들이 기뻐하고 있다.','장마가 길어져서 시장이 문을 닫았다.'],a:0,why:'껑충 = jumped up; 비상 = emergency for shoppers.'},
   {id:'q25p2',q:'다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.',head:'외국인 관광객 발길 이어져, 명동 상권 활짝',o:['외국인 관광객이 줄어 명동 가게들이 어려워졌다.','외국인 관광객이 계속 찾아와 명동의 장사가 잘되고 있다.','명동에 새 가게들이 문을 열 예정이다.','명동 상인들이 관광객을 위해 꽃을 심었다.'],a:1,why:'발길 이어져 = keep coming; 활짝 = business is blooming.'},
   {id:'q25p3',q:'다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.',head:'전기차 판매 급증, 충전소 부족은 여전',o:['전기차가 많이 팔리자 충전소 문제가 해결되었다.','전기차 판매가 줄어서 충전소도 줄었다.','충전소가 늘어나서 전기차 판매가 증가했다.','전기차 판매는 크게 늘었지만 충전소는 아직도 부족하다.'],a:3,why:'😊 sales soar + 😟 여전 (still) not enough chargers.'}]}],
 recap:['Split the headline into halves.','😊/😟 for each half.','Learn 급증, 하락, 껑충, 뚝, 뒷전, 미지수, 빨간불, 청신호.']});

/* ===== 읽기 28–31 ===== */
U.push({id:'q2831',lv:4,ch:5,q:'읽기 28–31번',e:'🧩',ko:'빈칸 채우기',en:'Fill the blank (harder)',facts:['4 questions','2점 each','대응 & 종합 again'],
 eli5:`<p>🧩 Same game as 3급 16–18, just harder words. Every blank has a <b>partner</b> somewhere in the text (대응), or it wraps up the examples (종합).</p><p>Even if some words are hard, hold on to the words you DO know and find the pair.</p>`,
 recipe:[['👯','대응 (A:B = A′:B′): find a synonym or similar phrase before/after the blank.'],['🔍','Find the blank’s partner and understand it.'],['🔀','Check the linking word: similar or opposite (정반대, 그러나…)?'],['🎁','종합: choose the phrase that covers ALL the examples.']],
 steps:[{k:'recipe'},
  {k:'link',intro:'🔀 Same method as 3급 16–18 (with the same-or-flip game):',links:[['l3-r1618','🕳️ 3급 읽기 16–18: fill the blank']]},
  {k:'walk',items:co(['r28','r30','r31a','r29','r31b'].map(k=>({id:'q28w'+k,src:P2[k].src,q:'다음을 읽고 ( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.',text:P2[k].text,o:P2[k].o,a:P2[k].a,why:`${P2[k].kind==='대응'?'👯 대응':'🎁 종합'}: ${P2[k].why}`})),['👯 대응 or 🎁 종합?','🔍 Find the partner phrase / list the examples.','🔀 Same or flipped?'])},
  {k:'prac',items:[
   {id:'q28p1',q:'다음을 읽고 ( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.',text:'사람들은 보통 많이 쉬면 피로가 풀린다고 생각한다. 그러나 하루 종일 누워 있으면 오히려 몸이 더 무거워진다. 몸을 너무 움직이지 않으면 혈액 순환이 잘되지 않기 때문이다. 그래서 전문가들은 피곤할 때일수록 ( ) 권한다.',o:['가벼운 운동을 하라고','하루 종일 잠을 자라고','음식을 적게 먹으라고','일을 더 많이 하라고'],a:0,why:'👯 Pair: not moving = bad → move a little (가벼운 운동).'},
   {id:'q28p2',q:'다음을 읽고 ( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.',text:'어떤 마을에서는 빈집을 고쳐 청년들에게 싸게 빌려준다. 또 마을 사람들은 청년들에게 농사짓는 방법을 가르쳐 준다. 청년들은 마을 축제를 준비하며 새로운 아이디어를 낸다. 이처럼 이 마을은 ( ) 함께 마을을 살리고 있다.',o:['청년과 주민이 서로 도우며','빈집을 모두 없애고','관광객을 많이 불러서','농사를 그만두고'],a:0,why:'🎁 종합: villagers help the young, the young bring ideas → they help each other.'},
   {id:'q28p3',q:'다음을 읽고 ( )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.',text:'식물은 동물처럼 움직일 수 없지만 위험에 대처하는 방법을 가지고 있다. 어떤 식물은 벌레가 잎을 먹기 시작하면 특별한 냄새를 낸다. 이 냄새는 그 벌레를 잡아먹는 다른 곤충을 불러온다. 즉, 식물은 ( ) 스스로를 지키는 것이다.',o:['다른 곤충의 도움을 받아','잎을 모두 떨어뜨려','자리를 옮겨서','벌레를 직접 잡아먹어'],a:0,why:'👯 즉 (in other words) = the smell calls OTHER insects → their help.'}]}],
 recap:['대응: find the partner phrase.','종합: wrap up all examples.','Hard words? Use the ones you know.']});
U.sort((a,b)=>a.ch-b.ch);
})();
// 🎯 word catch for 4급 listening items (k = null → the line that contains w)
(()=>{const C={k2324p1:['출판된',['출판된','출발한','줄어든','출석한']],k2324p2:['열흘',['열흘','여름','열 시','이틀']],k2324w:['사본을',['사본을','사진을','서류를','사번을']],k2728w:['교외로',['교외로','교회로','회의로','교육으로']],k2728p1:['방해가',['방해가','방향이','방학이','반대가']],k2728p2:['대화도',['대화도','대학도','대가도','대회도']]};
for(const u of window.L4U||[])for(const st of u.steps)(st.items||[]).forEach(it=>{if(C[it.id]&&it.lines)it.catch={k:null,w:C[it.id][0],o:C[it.id][1]}})})();
