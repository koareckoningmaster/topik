// 3급 units, Chapters 3–4.
(()=>{
const U=window.L3U=window.L3U||[];
const co=(items,coach)=>items.map(x=>({...x,coach:x.coach||coach}));
const C3=(window.CH3||{}).past||{},C4=window.CH4||{};
const P=(k,extra)=>({...C3[k],id:k,...(extra||{})});
const PB=(k,extra)=>{const x=P(k,extra);return{...x,blank:{o:x.blank,a:x.ba,why:x.bwhy}}};
const LQ='다음을 듣고 내용과 일치하는 것을 고르십시오.',RQ='다음 글의 내용과 같은 것을 고르십시오.';
const SIX=true;
const trapsOf=(keys,facts)=>keys.flatMap(k=>{const it=C3[k];return it.trap.map((t,j)=>j===it.a?null:[facts[k],it.o[j],t]).filter(Boolean)});

/* ===== 듣기 13 ===== */
U.push({id:'l13',ch:3,q:'듣기 13번',e:'👫',ko:'지인과의 대화',en:'Two friends talking',facts:['1 question','2점','who did what?'],traps:SIX,
 eli5:`<p>👫 Two people who know each other chat. The options mix up <b>who said or did what</b>: the man’s thing becomes the woman’s thing.</p><p>Keep two boxes in your head: 👨 box and 👩 box. Drop each fact in the right box.</p>`,
 recipe:[['👨👩','Track what the MAN said/did and what the WOMAN said/did separately.'],['🔄','The traps swap the people (누가) or flip a fact. Check each option: who? true?']],
 steps:[{k:'recipe'},
  {k:'walk',items:co([P('l13a',{q:LQ,sig:[0,3]}),P('l13b',{q:LQ,sig:[1,2]})],['📦 Make two boxes: 👨 / 👩.','👂 Listen and drop each fact in a box.','🪤 For each option: right person? right fact?'])},
  {k:'game',intro:'🪤 What did the trap change? Each card shows the true fact ✅ and a trap option 🪤.',g:{type:'trap6',items:[
   ['여자가 봉사 활동을 처음 해 보려고 한다.','남자는 봉사 활동을 시작하려고 한다.',0,'누가: it’s the woman, not the man.'],
   ['남자가 봉사 사이트를 이용해 봤다.','여자는 봉사 활동 검색 사이트를 이용해 봤다.',0,'누가: the man used it.'],
   ['남자는 어제 모임에 안 왔다.','남자는 모임에 참석했다.',6,'Opposite: he didn’t come.'],
   ['남자가 교통사고가 났다.','여자는 교통사고를 당했다.',0,'누가: it was the man.'],
   ['둘은 함께 봉사 활동을 한 적이 없다.','남자는 여자와 함께 봉사 활동을 한 적이 있다.',7,'Never said.'],
   ['남자는 얼마 전에 자동차를 샀다.','남자는 오래전에 자동차를 샀다.',1,'언제: it was recently.']]}},
  {k:'prac',items:[
   {id:'l13p1',q:LQ,lines:[['남','수미 씨, 요즘 요리 학원에 다닌다면서요?'],['여','네, 지난달부터 다니고 있어요. 민수 씨도 같이 다닐래요?'],['남','저는 회사 일이 바빠서 시간이 없어요.'],['여','주말 반도 있으니까 한번 알아보세요.']],o:['남자는 요리 학원에 다니고 있다.','여자는 지난달부터 요리를 배우고 있다.','요리 학원에는 주말 수업이 없다.','여자는 회사 일 때문에 바쁘다.'],a:1,why:'She started last month ✅.',trap:['누가: SHE goes, not him.','✅','Opposite: there IS a weekend class.','누가: HE is busy with work.']},
   {id:'l13p2',q:LQ,lines:[['여','민수야, 이 노트북 새로 샀어?'],['남','아니, 형이 쓰던 거 받은 거야.'],['여','그래? 새것처럼 깨끗하다.'],['남','형이 아껴서 썼거든. 그런데 배터리가 좀 빨리 닳아.']],o:['남자는 노트북을 새로 샀다.','여자는 형에게 노트북을 받았다.','노트북은 배터리가 빨리 닳는다.','노트북이 낡아서 깨끗하지 않다.'],a:2,why:'He says the battery runs out fast ✅.',trap:['어떻게: he got it from his brother.','누가: HE got it, not her.','✅','Opposite: it looks new and clean.']},
   {id:'l13p3',q:LQ,lines:[['남','어제 영화 재미있었어? 나는 일이 생겨서 못 갔잖아.'],['여','응, 생각보다 훨씬 재미있었어. 좋은 자리가 없어서 맨 앞자리에서 봤지만.'],['남','다음 주에 나도 보러 가야겠다.'],['여','그럼 미리 예매해. 주말에는 자리가 금방 없어져.']],o:['남자는 어제 영화를 봤다.','여자는 영화가 재미없었다.','여자는 맨 앞자리에서 영화를 봤다.','남자는 오늘 영화를 보러 갈 것이다.'],a:2,why:'좋은 자리가 없어서 맨 앞자리에서 봤지만 ✅.',trap:['Opposite: he couldn’t go.','Opposite: it was much more fun than expected.','✅','언제: NEXT WEEK.']},
   {id:'l13p4',q:LQ,lines:[['여','민수 씨, 이사한 집은 어때요?'],['남','회사에서 가까워서 좋아요. 걸어서 십 분이면 가요.'],['여','부럽네요. 저는 지하철로 한 시간이나 걸려요.'],['남','그래도 수미 씨 동네는 공원이 많아서 좋잖아요.']],o:['남자는 회사까지 지하철을 탄다.','여자의 집은 회사에서 가깝다.','남자는 걸어서 회사에 다닌다.','남자의 동네에는 공원이 많다.'],a:2,why:'걸어서 십 분 ✅.',trap:['어떻게: he walks; SHE takes the subway.','누가 / 반대: HER commute is an hour.','✅','누가: HER area has parks.']}]}],
 recap:['Two boxes: 👨 / 👩.','Traps swap people or flip facts.','Read every option against your boxes.']});

/* ===== 듣기 14 ===== */
U.push({id:'l14',ch:3,q:'듣기 14번',e:'📢',ko:'안내 방송',en:'Announcements',facts:['1 question','2점','Ranking 20 places'],traps:SIX,
 eli5:`<p>📢 A speaker announcement: “Attention residents…”, “Dear shoppers…”. First guess <b>where</b> it is. Each place has its usual announcements (the Ranking).</p>`,
 recipe:[['📍','Think of the PLACE: apartment, department store, park, library…'],['🪤','Options change ONE of the 6 facts (when, where, how…). Check them one by one.']],
 steps:[{k:'recipe'},
  {k:'rank',title:'📢 안내 방송 Ranking 20 (p.77–78): places + what they announce.',rk:'ann',data:()=>window.CH3.ann,ask:'Where would you hear this?'},
  {k:'walk',items:co([P('l14',{q:LQ,sig:[0]})],['📍 Where? (주민 여러분 = apartment)','📝 Note: what, when, how.','🪤 Check each option’s fact.'])},
  {k:'prac',items:[
   {id:'l14p1',q:LQ,lines:[['여','고객 여러분께 안내 말씀 드립니다. 오늘 저녁 일곱 시부터 한 시간 동안 1층 식품 매장에서 과일 특별 세일을 합니다. 모든 과일을 삼십 퍼센트 할인된 가격으로 판매하오니 많은 이용 바랍니다.']],o:['세일은 내일 저녁에 한다.','세일은 두 시간 동안 한다.','과일을 할인해서 판다.','세일은 2층에서 한다.'],a:2,why:'과일을 30% 할인 ✅.',trap:['언제: TODAY.','언제: one hour.','✅','어디서: 1층.']},
   {id:'l14p2',q:LQ,lines:[['남','주민 여러분, 내일 오전 열 시부터 오후 두 시까지 엘리베이터 안전 점검이 있습니다. 점검 시간에는 엘리베이터를 이용하실 수 없으니 계단을 이용해 주시기 바랍니다. 불편을 드려 죄송합니다.']],o:['점검은 오늘 오후에 한다.','점검 중에는 계단을 이용해야 한다.','엘리베이터가 고장 나서 수리한다.','점검 시간에도 엘리베이터를 탈 수 있다.'],a:1,why:'계단을 이용해 주시기 바랍니다 ✅.',trap:['언제: TOMORROW 10–2.','✅','왜: it’s a safety check, not a breakdown.','Opposite: you can’t use it.']},
   {id:'l14p3',q:LQ,lines:[['여','관람객 여러분께 알려 드립니다. 잠시 후 세 시부터 원숭이 공연이 시작됩니다. 공연장 안에서는 동물에게 음식을 주시면 안 됩니다. 공연은 삼십 분 동안 진행됩니다.']],o:['공연은 한 시간 동안 한다.','동물에게 음식을 줘도 된다.','공연은 세 시에 시작한다.','공연이 방금 끝났다.'],a:2,why:'세 시부터 시작 ✅ (동물원 → 동물 공연, a Ranking item).',trap:['언제: 30 minutes.','Opposite: you must NOT feed them.','✅','Opposite: it starts soon.']}]}],
 recap:['Place first (Ranking 20).','Note what / when / how.','One fact changes in each trap.']});

/* ===== 듣기 15 ===== */
U.push({id:'l15',ch:3,q:'듣기 15번',e:'📺',ko:'뉴스',en:'News',facts:['1 question','2점','Ranking 10 topics'],traps:SIX,
 eli5:`<p>📺 A short news report: an accident, the weather, a new rule… Figure out <b>what kind of news</b> it is, then catch the facts.</p>`,
 recipe:[['📰','Think: what is this news about? (Ranking 10)'],['🪤','Options twist one fact (6 traps).']],
 steps:[{k:'recipe'},
  {k:'rank',title:'📺 뉴스 Ranking 10 (p.80).',rk:'news',data:()=>window.CH3.news,ask:'Which kind of news?'},
  {k:'walk',items:co([P('l15',{q:LQ,sig:[0]})],['📰 Topic: 일기예보 + 사건사고.','📝 Note: now / tonight / damage.','🪤 Check each option.'])},
  {k:'prac',items:[
   {id:'l15p1',q:LQ,lines:[['여','오늘 오후 두 시쯤 인주시의 한 식당에서 불이 났습니다. 불은 삼십 분 만에 꺼졌고 식당 안에 있던 손님들은 모두 안전하게 밖으로 나왔습니다. 경찰은 주방에서 불이 시작된 것으로 보고 있습니다.']],o:['불은 오전에 났다.','다친 손님이 많다.','불은 주방에서 시작된 것 같다.','불을 끄는 데 세 시간이 걸렸다.'],a:2,why:'주방에서 불이 시작된 것으로 보고 있습니다 ✅.',trap:['언제: 2 PM.','Opposite: everyone got out safely.','✅','언제: 30 minutes.']},
   {id:'l15p2',q:LQ,lines:[['남','내일은 전국이 맑겠지만 아침 기온이 크게 떨어져 춥겠습니다. 특히 서울은 아침 기온이 영하 오 도까지 내려가겠습니다. 오후에는 기온이 조금 오르겠습니다.']],o:['내일은 비가 오겠다.','서울의 아침 기온은 영하 오 도이다.','오후에는 더 추워지겠다.','내일 아침은 따뜻하겠다.'],a:1,why:'서울 아침 영하 5도 ✅.',trap:['무엇: clear (맑겠다).','✅','Opposite: it warms up a bit.','Opposite: cold.']},
   {id:'l15p3',q:LQ,lines:[['여','다음 달부터 인주시의 모든 시내버스에서 교통카드로만 요금을 낼 수 있게 됩니다. 시는 현금을 받지 않으면 버스가 더 빨리 출발할 수 있다고 설명했습니다.']],o:['지금도 버스에서 현금을 받지 않는다.','다음 달부터 버스 요금이 오른다.','버스에서 교통카드만 사용할 수 있게 된다.','이 정책은 인주시의 일부 버스에만 해당된다.'],a:2,why:'교통카드로만 요금을 낼 수 있게 됩니다 ✅ (생활정보 news).',trap:['언제: from NEXT month.','Never said.','✅','Opposite: ALL buses (모든).']}]}],
 recap:['Name the news type.','Times and numbers are trap magnets.','모든 / 일부, 오전 / 오후: listen hard.']});

/* ===== 듣기 16 ===== */
U.push({id:'l16',ch:3,q:'듣기 16번',e:'🎙️',ko:'인터뷰',en:'Interview',facts:['1 question','2점','reporter’s question = key'],traps:SIX,
 eli5:`<p>🎙️ A reporter asks someone a question; they answer. The <b>question</b> tells you what the answer is about. Then catch the facts.</p>`,
 recipe:[['❓','Catch the reporter’s question first.'],['🪤','Options misstate the person’s info.']],
 steps:[{k:'recipe'},
  {k:'walk',items:co([P('l16',{q:LQ,sig:[0,1]})],['❓ Question: what do you need to become a 불꽃 연출가?','📝 Answer: license, careful & calm, artistic sense.','🪤 Which option keeps those facts?'])},
  {k:'prac',items:[
   {id:'l16p1',q:LQ,lines:[['여','빵집을 운영하신 지 벌써 이십 년이 됐다고 들었습니다. 오랫동안 사랑받는 비결이 뭘까요?'],['남','매일 새벽 네 시에 일어나서 그날 팔 빵을 직접 만듭니다. 그리고 남은 빵은 팔지 않고 근처 복지관에 보냅니다.']],o:['남자는 빵집을 운영한 지 십 년이 되었다.','남자는 남은 빵을 다음 날 판다.','남자는 새벽에 빵을 만든다.','남자는 빵을 사서 판다.'],a:2,why:'새벽 네 시에… 직접 만듭니다 ✅.',trap:['20 years.','Opposite: he gives them away.','✅','어떻게: he makes them himself.']},
   {id:'l16p2',q:LQ,lines:[['남','번역가가 되신 계기가 무엇인가요?'],['여','대학생 때 한국 소설을 읽고 너무 감동을 받았어요. 그래서 이 이야기를 다른 나라 사람들에게도 알려 주고 싶었어요. 지금까지 소설 열 권을 영어로 번역했습니다.']],o:['여자는 시를 번역한다.','여자는 대학생 때 한국 소설에 감동을 받았다.','여자는 소설 스무 권을 번역했다.','여자는 영어 소설을 한국어로 번역한다.'],a:1,why:'대학생 때 한국 소설을 읽고 감동 ✅.',trap:['무엇: novels.','✅','Ten books.','Reversed: Korean → English.']},
   {id:'l16p3',q:LQ,lines:[['여','이번 마라톤 대회에서 일등을 하셨는데요, 어떻게 준비하셨어요?'],['남','매일 아침 십 킬로미터씩 달렸습니다. 그리고 다리를 다치지 않으려고 운동 전에 꼭 스트레칭을 했어요.']],o:['남자는 이번 대회에서 이등을 했다.','남자는 저녁마다 달리기를 했다.','남자는 운동 전에 스트레칭을 했다.','남자는 대회 중에 다리를 다쳤다.'],a:2,why:'운동 전에 꼭 스트레칭 ✅.',trap:['He came FIRST.','언제: every MORNING.','✅','Never said (he stretched to avoid injury).']}]}],
 recap:['The reporter’s question frames everything.','Numbers and times = traps.']});

/* ===== 읽기 9 ===== */
U.push({id:'r9',ch:3,q:'읽기 9번',e:'📌',ko:'안내문',en:'Notices',facts:['1 question','2점','options first!'],traps:SIX,
 eli5:`<p>📌 A notice board poster: dates, prices, how to sign up. Don’t read the whole poster first! Read the <b>options</b>, then hunt each one down in the poster.</p>`,
 recipe:[['1️⃣','Read the OPTIONS first.'],['🔦','Check each option against the notice: 언제? 얼마? 어디? 기타 (the small ※ notes!)'],['🪤','Wrong options twist one of the 6 facts.']],
 steps:[{k:'recipe',rq:[['For 읽기 9 I read the whole notice carefully first.',false,'Options first, then hunt.'],['The small ※ notes often decide the answer.',true,'Yes, like ※ 당일 예약 불가.']]},
  {k:'walk',items:co([P('r9a',{q:RQ}),P('r9b',{q:RQ})],['1️⃣ Read the 4 options.','🔦 Find each one in the notice: 언제? 얼마? 어디? ※?','✅ Only one survives.'])},
  {k:'game',intro:'🪤 Trap detector for notices.',g:{type:'trap6',items:[
   ['캠핑장은 3월~11월에 이용할 수 있다.','캠핑장은 1년 내내 이용할 수 있다.',1,'언제: only March–November.'],
   ['예약은 이용 당일에는 할 수 없다.','예약은 이용 당일 홈페이지에서 하면 된다.',6,'Opposite: 당일 예약 불가.'],
   ['주차장 이용료는 요금에 포함되어 있다.','주차장을 이용하려면 돈을 따로 내야 한다.',6,'Opposite: 포함 = included.'],
   ['책이 도착하면 이메일로 알려 준다.','책이 도착하면 전화로 연락해 준다.',4,'어떻게: by email.'],
   ['신청은 도서관 홈페이지에서 한다.','필요한 책은 이메일로 신청을 해야 한다.',4,'어떻게: on the homepage.'],
   ['신청 기간은 4월 17일~30일이다.','사월 한 달 동안 도서 신청을 받는다.',1,'언제: two weeks, not the whole month.']]}},
  {k:'prac',items:[
   {id:'r9p1',q:RQ,title:'인주 시민 요가 교실',rows:[['📅 기간','5월 6일 ~ 6월 24일 (매주 토요일)'],['⏰ 시간','오전 10시 ~ 11시'],['📍 장소','인주시 문화센터 3층'],['💰 수강료','무료 (요가 매트는 각자 준비)'],['📝 신청','전화 신청 (선착순 20명)']],o:['요가 수업은 매일 있다.','수업료를 내야 한다.','요가 매트는 직접 가져가야 한다.','신청은 문화센터에 가서 해야 한다.'],a:2,why:'요가 매트는 각자 준비 ✅.',trap:['언제: Saturdays only.','얼마: free.','✅','어떻게: by phone.']},
   {id:'r9p2',q:RQ,title:'제5회 인주 벚꽃 축제',rows:[['📅 일시','4월 1일(토) ~ 4월 9일(일)'],['📍 장소','인주 강변 공원'],['🎉 행사','꽃길 걷기, 사진 대회, 밤 공연(오후 7시)'],['🚗','※ 축제 기간에는 공원 주차장을 이용할 수 없습니다.']],o:['축제는 2주일 동안 한다.','밤에도 공연을 볼 수 있다.','축제장에 차를 세울 수 있다.','사진 대회는 축제가 끝난 후에 열린다.'],a:1,why:'밤 공연(오후 7시) ✅.',trap:['언제: 9 days.','✅','Opposite: parking closed (※).','언제: it’s part of the festival.']},
   {id:'r9p3',q:RQ,title:'중고 물품 나눔 장터',rows:[['📅 날짜','10월 14일(토) 오후 1시 ~ 5시'],['📍 장소','한국대학교 학생회관 앞'],['🎁 내용','안 쓰는 물건을 가지고 오면 다른 물건과 바꿀 수 있습니다.'],['※','옷과 책만 가능합니다. 음식은 가지고 올 수 없습니다.']],o:['장터는 오전에 열린다.','음식도 바꿀 수 있다.','옷이나 책을 바꿀 수 있다.','물건을 돈을 내고 사야 한다.'],a:2,why:'옷과 책만 가능 ✅.',trap:['언제: afternoon.','Opposite: no food (※).','✅','어떻게: you exchange, not buy.']}]}],
 recap:['Options first, then hunt.','언제? 얼마? 어디? ※?','One twisted fact per trap.']});

/* ===== 읽기 11–12 ===== */
U.push({id:'r1112',ch:3,q:'읽기 11–12번',e:'📰',ko:'신문 기사',en:'News articles',facts:['2 questions','2점 each','8 topic types'],traps:SIX,
 eli5:`<p>📰 A short newspaper article: a kind stranger, a new rule, a weird animal fact… Spot the <b>topic</b>, then check the options for twisted facts.</p>`,
 recipe:[['🗞️','Think about the topic (8 types in the Ranking).'],['🪤','Options twist one fact: who, when, why…']],
 steps:[{k:'recipe'},
  {k:'rank',title:'📰 Article topics (p.88).',rk:'art',data:()=>window.CH3.articles,quiz:false},
  {k:'walk',items:co([P('r11',{q:RQ}),P('r12',{q:RQ})],['🗞️ Topic?','🔦 Check each option against the article.','🪤 Find the twist.'])},
  {k:'prac',items:[
   {id:'r11p1',q:RQ,text:'인주시의 한 버스 기사가 버스 안에서 쓰러진 승객을 구해 화제가 되고 있다. 기사는 승객이 갑자기 쓰러지자 버스를 세우고 응급 처치를 했다. 그리고 다른 승객들에게 구급차를 불러 달라고 부탁했다. 승객은 병원으로 옮겨져 건강을 되찾았다.',o:['승객이 기사를 구했다.','기사는 직접 구급차를 불렀다.','쓰러진 승객은 지금 건강하다.','기사는 버스를 세우지 않고 운전을 계속했다.'],a:2,why:'건강을 되찾았다 ✅ (미담).',trap:['누가: the driver saved the passenger.','누가: other passengers called.','✅','Opposite: he stopped the bus.']},
   {id:'r11p2',q:RQ,text:'요즘 혼자 밥을 먹는 사람들이 늘면서 1인용 메뉴를 파는 식당이 많아지고 있다. 이런 식당에는 혼자 앉을 수 있는 자리가 따로 있어서 다른 사람의 눈치를 보지 않아도 된다. 식당 주인들은 1인용 메뉴 덕분에 손님이 늘었다고 말한다.',o:['혼자 밥을 먹는 사람이 줄고 있다.','1인용 메뉴를 파는 식당이 늘고 있다.','이런 식당에는 혼자 앉는 자리가 없다.','1인용 메뉴 때문에 손님이 줄었다.'],a:1,why:'1인용 메뉴를 파는 식당이 많아지고 있다 ✅ (사회 현상).',trap:['Opposite: increasing.','✅','Opposite: there ARE solo seats.','Opposite: customers increased.']},
   {id:'r11p3',q:RQ,text:'고양이는 하루에 열두 시간 이상 잠을 잔다. 그러나 깊이 자는 시간은 짧고 대부분은 얕은 잠을 잔다. 그래서 작은 소리에도 금방 깨어난다. 이것은 야생에서 위험을 빨리 알아차리기 위한 습관이다.',o:['고양이는 하루에 여섯 시간 정도 잔다.','고양이는 대부분 깊은 잠을 잔다.','고양이는 작은 소리에도 쉽게 깬다.','고양이는 위험할 때 잠을 더 많이 잔다.'],a:2,why:'작은 소리에도 금방 깨어난다 ✅ (동물).',trap:['12+ hours.','Opposite: mostly light sleep.','✅','Never said.']}]}],
 recap:['Name the topic.','Read every option against the text.','Watch 늘다 / 줄다 flips.']});

/* ===== 읽기 19–20 ===== */
const conj=[['그래서','so → result'],['그러나 / 하지만','but → opposite'],['게다가','on top of that → add more'],['만약','if → condition'],['예를 들어','for example'],['따라서','therefore → conclusion'],['오히려','rather, instead (the reverse of what you expect)'],['실제로','in fact → a real example'],['반면에','on the other hand → contrast'],['이처럼','like this → summary']];
U.push({id:'r1920',ch:3,q:'읽기 19–20번',e:'🔗',ko:'설명문',en:'Explanations (2 questions)',facts:['1 passage, 2 questions','2점 each','blank = 접속사/부사'],traps:SIX,
 eli5:`<p>🔗 One passage, two questions. Q19: a blank that needs a <b>linking word</b> (그래서, 게다가, 만약…). Q20: which option matches the text.</p>`,
 recipe:[['📖','Read the PASSAGE first, then the options (opposite of 읽기 9!).'],['🔗','Learn the common linking words and adverbs: they fill Q19.'],['🪤','Q20 options twist one fact.']],
 steps:[{k:'recipe'},
  {k:'walk',items:co([PB('r19a',{q:'( )에 들어갈 말 / 내용과 같은 것'}),PB('r19b',{q:'( )에 들어갈 말 / 내용과 같은 것'})],['📖 Read the passage first.','🔗 What does the blank do: add, flip, condition?','🪤 Then check Q20 options.'])},
  {k:'game',intro:'🔗 Linking-word match. Tap a word, then its job.',g:{type:'match',goal:'Match each linking word to its job.',pairs:conj.slice(0,7).map(c=>[c[0],c[1],`${c[0]} = ${c[1]}`])}},
  {k:'prac',pass:2,items:[
   {id:'r19p1',q:'( )에 들어갈 말 / 내용과 같은 것',text:'아침을 먹지 않으면 점심에 음식을 많이 먹게 된다. ( ) 몸무게를 줄이고 싶은 사람은 오히려 아침을 꼭 먹는 것이 좋다. 아침을 먹으면 뇌에 에너지가 생겨서 오전에 일이나 공부에 집중하기도 쉽다.',blank:{o:['그런데','따라서','게다가','예를 들어'],a:1,why:'Front = reason (skip breakfast → eat more at lunch); back = conclusion → 따라서.'},o:['아침을 먹으면 점심을 더 많이 먹게 된다.','몸무게를 줄이려면 아침을 먹지 않는 것이 좋다.','아침을 먹으면 오전에 집중하기 쉽다.','아침을 먹으면 뇌의 에너지가 줄어든다.'],a:2,why:'오전에 집중하기도 쉽다 ✅.',trap:['Reversed: SKIPPING breakfast does that.','Opposite: eat breakfast.','✅','Opposite: it gives energy.']},
   {id:'r19p2',q:'( )에 들어갈 말 / 내용과 같은 것',text:'겨울에는 실내 공기가 건조해지기 쉽다. 공기가 건조하면 감기에 걸리기 쉽다. ( ) 피부도 쉽게 갈라진다. 이럴 때 젖은 수건을 방에 걸어 두면 습도를 높일 수 있다.',blank:{o:['게다가','그러나','만약','반면에'],a:0,why:'Adds another bad effect (피부도) → 게다가.'},o:['겨울에는 실내 공기가 습해진다.','건조한 공기는 감기와 관계가 없다.','젖은 수건으로 습도를 높일 수 있다.','피부가 갈라지면 공기가 건조해진다.'],a:2,why:'젖은 수건… 습도를 높일 수 있다 ✅.',trap:['Opposite: dry.','Opposite: dry air → colds.','✅','Reversed cause and effect.']}]}],
 recap:['Passage first, options second.','Blank = linking word: add / flip / if / so.','-도 in the next sentence often means 게다가.']});

/* ===== 듣기 17–19 ===== */
const SIG=C4.signals||[];
const sigItems=[['병원에 가는 게 좋지 않을까요?',0],['병원에 가야 빨리 나을 수 있어요.',1],['가장 중요한 건 병원에 빨리 가는 거예요.',3],['빨리 병원에 가 보세요.',4],['병원에 빨리 갔으면 좋겠어요.',5],['제 생각에는 치료부터 받는 게 먼저예요.',6],['운동을 해서 나쁠 건 없어요.',7],['무엇보다도 빨리 치료를 받는 것이 현명하다.',8],['그래서 사람들이 병원에 가는 거예요.',2],['같이 운동하는 게 어때요?',4],['매일 조금씩 걷는 게 필요해요.',3],['다른 사람의 의견도 들어 봐야 해요.',1]];
U.push({id:'l1719',ch:4,q:'듣기 17–19번',e:'💡',ko:'중심 생각',en:'His main idea',facts:['3 questions','2점 each','10 signal types'],
 eli5:`<p>💡 Two people talk something over. Question: what does the <b>man really think</b>? (Sometimes they ask about the woman: check!)</p><p>People show their opinion with <b>signal phrases</b>: “-는 게 좋겠어요”, “-아야 해요”, “-는 게 어때요?” Catch the signal → you have the answer.</p>`,
 recipe:[['👤','Check: 남자 or 여자 main idea?'],['📡','Listen for the 10 signal types (soft opinion, must, suggestion, wish…).'],['🔁','No signal? The main idea is what the person says TWICE.']],
 steps:[{k:'recipe'},
  {k:'rank',title:'📡 The 10 main-idea signals (p.96–98). Each card: the signal phrase + examples.',rk:'sig',quiz:false,data:()=>SIG.map(s=>[s[3],['🙂','💪','➡️','⭐','👉','🌠','🗣️','😊','📈','🔁'][s[0]-1],s[1]+' · '+s[2],s[4].join(' / ')]),say:i=>[SIG[i][4][0],SIG[i][4].slice(1).join(' ')]},
  {k:'game',intro:'📡 Signal spotter! Which kind of signal is this?',g:{type:'quiz',goal:'Name the signal type.',items:sigItems.map(([s,k])=>{const others=[0,1,3,4,5,6,7].filter(x=>x!==k).sort(()=>Math.random()-.5).slice(0,3);const o=[k,...others].sort(()=>Math.random()-.5);return{p:`<div class="ko">${s}</div>`,o:o.map(x=>`${SIG[x][1]} <small>${SIG[x][3]}</small>`),a:o.indexOf(k),yes:`${SIG[k][1]}: ${SIG[k][3]}`}}),pass:10}},
  {k:'walk',items:co((C4.past||[]).slice(0,3).map((x,i)=>({id:'l17w'+i,src:x.src,q:'다음을 듣고 남자의 중심 생각을 고르십시오.',lines:x.lines,o:x.o,a:x.a,why:x.why,sig:x.sig})),['👤 Man or woman? (here: 남자)','📡 Catch his signal lines.','🎯 Pick the option that says the same thing.'])},
  {k:'prac',items:[
   {id:'l17p1',q:'다음을 듣고 남자의 중심 생각을 고르십시오.',lines:[['여','민수 씨, 이번 휴가에 해외여행 갈 거예요?'],['남','아니요, 이번에는 집에서 푹 쉬려고요.'],['여','아깝잖아요. 휴가가 일주일이나 되는데.'],['남','여행도 좋지만 쉬는 게 더 중요할 때도 있어요. 요즘 너무 피곤했거든요.']],o:['휴가에는 꼭 해외여행을 가야 한다.','피곤할 때는 쉬는 것이 더 중요하다.','휴가가 일주일이면 너무 짧다.','여행을 가면 피곤이 풀린다.'],a:1,sig:[3],why:'Signal type 4 (중요하다): 쉬는 게 더 중요할 때도 있어요.'},
   {id:'l17p2',q:'다음을 듣고 남자의 중심 생각을 고르십시오.',lines:[['남','이 가방 정말 예쁘다. 그런데 너무 비싸네.'],['여','좋은 가방은 오래 쓰니까 괜찮아.'],['남','그래도 가방은 필요한 만큼만 사는 게 좋지 않을까? 집에 가방이 많잖아.']],o:['좋은 가방은 오래 쓸 수 있다.','비싼 가방이 더 예쁘다.','가방은 필요한 만큼만 사는 것이 좋다.','집에 가방을 더 사 놓아야 한다.'],a:2,sig:[2],why:'Signal type 1 (soft opinion): -는 게 좋지 않을까?'},
   {id:'l17p3',q:'다음을 듣고 남자의 중심 생각을 고르십시오.',lines:[['여','아이가 휴대 전화를 너무 많이 봐서 걱정이에요.'],['남','무조건 못 보게 하는 것보다 시간을 정해서 보게 하는 게 어때요?'],['여','그렇게 하면 약속을 지킬까요?'],['남','아이와 같이 규칙을 정하면 더 잘 지킬 거예요.']],o:['아이에게 휴대 전화를 사 주면 안 된다.','아이와 함께 사용 시간을 정하는 것이 좋다.','아이는 휴대 전화를 전혀 보면 안 된다.','부모가 휴대 전화를 덜 봐야 한다.'],a:1,sig:[1,3],why:'Suggestion (-는 게 어때요?) + repeated idea: set the time together.'}]}],
 recap:['Check 남자/여자.','Catch the signal phrase.','No signal → what’s said twice.']});

/* ===== 듣기 20 ===== */
U.push({id:'l20',ch:4,q:'듣기 20번',e:'🎤',ko:'인터뷰 중심 생각',en:'Interview main idea',facts:['1 question','2점','question = key'],
 eli5:`<p>🎤 An interview again, but now you pick the person’s <b>main idea</b>. The interviewer’s question is the map: the answer to it IS the main idea.</p>`,
 recipe:[['❓','Find the interviewer’s question.'],['📡','The answer to it, plus the 10 signals, gives the main idea.']],
 steps:[{k:'recipe'},
  {k:'walk',items:co((C4.past||[]).slice(3).map((x,i)=>({id:'l20w'+i,src:x.src,q:'다음을 듣고 남자의 중심 생각을 고르십시오.',lines:x.lines,o:x.o,a:x.a,why:x.why,sig:x.sig})),['❓ Question: why is the show popular?','📝 His answer: he asks experts at a normal listener’s level.','🎯 Same idea in the options?'])},
  {k:'prac',items:[
   {id:'l20p1',q:'다음을 듣고 남자의 중심 생각을 고르십시오.',lines:[['여','작은 식당인데도 손님이 끊이지 않는 이유가 뭘까요?'],['남','저는 손님 한 분 한 분의 이름을 기억하려고 노력합니다. 음식 맛도 중요하지만 손님이 대접받는다고 느끼는 게 가장 중요하다고 생각하거든요.']],o:['식당은 커야 손님이 많이 온다.','음식 맛만 좋으면 된다.','손님이 대접받는다고 느끼게 해야 한다.','손님의 이름을 물어보면 안 된다.'],a:2,sig:[1],why:'Signal 4 (가장 중요하다) answers the question.'},
   {id:'l20p2',q:'다음을 듣고 여자의 중심 생각을 고르십시오.',lines:[['남','선생님은 아이들에게 그림을 가르칠 때 무엇을 중요하게 생각하세요?'],['여','저는 잘 그리는 것보다 즐겁게 그리는 게 더 중요하다고 봐요. 그래서 아이들이 틀리게 그려도 고치라고 하지 않아요.']],o:['아이들이 즐겁게 그리는 것이 중요하다.','아이들의 그림을 자주 고쳐 줘야 한다.','그림은 잘 그려야 의미가 있다.','아이들은 그림을 배울 필요가 없다.'],a:0,sig:[1],why:'This time it asks about the WOMAN. Signal 7 (-다고 보다).'}]}],
 recap:['Interviewer’s question → main idea.','Check 남자 / 여자.']});
})();
