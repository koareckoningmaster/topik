// 🪜 4급–6급 ladders (loaded after ladders.js).
(()=>{
const W=typeof window!=='undefined'?window:global.window;const LAD=W.LADDERS;
const E=(what,trick,job)=>`<p><b>What is this question?</b> ${what}</p><p><b>What is the trick?</b> ${trick}</p><p><b>Your job:</b> ${job}</p>`;

/* ===== 4급 ===== */
LAD.k2324={hook:'Turn what the person wants into ONE verb: 문의하다 (ask about) · 신청하다 (apply) · 변경하다 (change) · 취소하다 (cancel) · 요청하다 (request).',
eli5:E('Someone calls or visits a public place (city hall, a center, a hotel). <b>Q23:</b> what is the person doing? <b>Q24:</b> which fact is true?','All four answers end with “-고 있다”: asking, applying, changing, cancelling. You just need to know which ONE.','listen to the person’s first request, then match it to one of the 5 verbs.'),
title:'Five verbs for every errand.',
rungs:[
 {ko:'궁금한 게 있어서 전화했어요.',en:'I’m calling because I have a question.',hl:'궁금한 게',nw:'Asking for information = <b>문의하다</b>.',q:{p:'The caller is…',o:['asking a question (문의)','cancelling (취소)'],a:0}},
 {ko:'요리 교실을 신청하고 싶은데요.',en:'I’d like to sign up for the cooking class.',hl:'신청하고 싶은데요',nw:'<b>신청하다</b> = apply, sign up. -는데요 = a soft way to start a request.',q:{p:'신청하다 means…',o:['sign up','cancel'],a:0}},
 {ko:'예약 날짜를 바꾸고 싶은데요.',en:'I’d like to change my booking date.',hl:'바꾸고 싶은데요',nw:'바꾸다 = change → in the answers: <b>변경하다</b>.',q:{p:'This person wants to…',o:['change a booking (변경)','make a new booking (신청)'],a:0}},
 {ko:'다음 주 예약은 취소해 주세요.',en:'Please cancel next week’s booking.',hl:'취소해 주세요',nw:'<b>취소하다</b> = cancel.',q:{p:'취소하다 means…',o:['cancel','confirm'],a:0}},
 {lines:[['남','여보세요, 시청이죠? 다음 주 토요일 요리 교실을 신청했는데요, 날짜를 일요일로 바꿀 수 있을까요?'],['여','네, 성함을 말씀해 주시겠어요?']],tag:'real test level',en:'👨 Hello, is this City Hall? I signed up for the cooking class next Saturday. Could I change the date to Sunday? 👩 Yes, may I have your name?',hl:['신청했는데요','바꿀 수 있을까요'],nw:'Real test! Careful: 신청했는데요 is PAST (he already signed up). What does he want NOW?',q:{p:'남자가 무엇을 하고 있는지 고르십시오.',o:['신청한 날짜를 변경하고 있다.','요리 교실을 신청하고 있다.','요리 교실을 취소하고 있다.','요리 교실 위치를 묻고 있다.'],a:0,why:'He already applied; now he wants Saturday → Sunday = 변경. “신청하고 있다” is the past action (the trap).'}}]};

LAD.k2526={hook:'One question, one long answer: the main idea is at the END, often “-았/었으면 좋겠습니다” (I hope…) or “-아/어야 합니다”.',
eli5:E('A reporter asks ONE question about something new and trendy. The person gives ONE long answer. <b>Q25:</b> their main idea. <b>Q26:</b> a true fact.','The answer starts with a story (“at first…”) and ENDS with the main idea.','let the story go by, and grab the last sentence.'),
title:'A long answer, built to its ending.',
rungs:[
 {ko:'요즘 인기가 많아요.',en:'It’s popular these days.',hl:'인기',nw:'인기 = popularity. Interviews start with something trendy.',q:{p:'인기가 많다 means…',o:['popular','expensive'],a:0}},
 {ko:'처음에는 무서웠지만 지금은 즐거워요.',en:'It was scary at first, but now it’s fun.',hl:['처음에는','지금은'],nw:'처음에는 … 지금은 = at first … now. The STORY part (not the main idea yet).',q:{p:'Is this the main idea?',o:['No, just the story','Yes'],a:0}},
 {ko:'자연 속에서 시간을 보내면 생각이 정리돼요.',en:'Spending time in nature clears your head.',hl:'정리돼요',nw:'정리되다 = get sorted out. The benefit.',q:{p:'What’s the benefit?',o:['a clearer head','more money'],a:0}},
 {ko:'많은 분들이 한번 경험해 보셨으면 좋겠습니다.',en:'I hope many people will try it once.',hl:'보셨으면 좋겠습니다',nw:'<b>-았/었으면 좋겠습니다</b> = I hope / I wish. 🚨 The main-idea ending!',q:{p:'This sentence is…',o:['the main idea (a wish)','a fact'],a:0}},
 {lines:[['여','요즘 혼자 캠핑을 즐기는 사람이 많은데요. 어떤 매력이 있나요?'],['남','처음에는 혼자라서 조금 무서웠어요. 하지만 자연 속에서 조용히 시간을 보내다 보면 복잡했던 생각이 정리됩니다. 바쁜 생활에 지친 분들이 한번 경험해 보셨으면 좋겠습니다.']],tag:'real test level',en:'👩 Lots of people enjoy camping alone these days. What’s the appeal? 👨 At first it was a bit scary being alone. But when you spend quiet time in nature, your tangled thoughts get sorted out. I hope people worn out by busy lives will try it once.',hl:'보셨으면 좋겠습니다',nw:'Real test! Story → benefit → wish (the main idea).',q:{p:'남자의 중심 생각으로 가장 알맞은 것을 고르십시오.',o:['바쁜 생활에 지친 사람들이 혼자 캠핑을 경험해 보면 좋겠다.','캠핑은 여럿이 가야 안전하다.','혼자 캠핑하는 것은 무섭다.','캠핑 장비는 비싸다.'],a:0,why:'The last sentence (a wish) = the main idea. “혼자 캠핑하는 것은 무섭다” is only the story part.'}}]};

LAD.k2728={hook:'First find WHAT the person wants. Then name the purpose: 부탁 (request) · 제안 (suggest) · 권유 (recommend) · 지적 (point out a problem) · 설명 (explain).',
eli5:E('Two people talk. <b>Q27:</b> WHY is one of them saying all this? (to ask a favour? to suggest? to point out a problem?) <b>Q28:</b> a true fact.','The purpose comes from the main idea. If he says “the city should fix this”, he’s pointing out a problem.','find the main idea, then pick the purpose word that matches it.'),
title:'Same words, different purposes.',
rungs:[
 {ko:'창문 좀 열어 주세요.',en:'Please open the window.',hl:'열어 주세요',nw:'Purpose: <b>부탁하려고</b> (to ask a favour).',q:{p:'Purpose?',o:['to ask a favour','to complain'],a:0}},
 {ko:'같이 가는 게 어때요?',en:'How about going together?',hl:'어때요',nw:'Purpose: <b>제안하려고</b> (to suggest).',q:{p:'Purpose?',o:['to suggest','to explain'],a:0}},
 {ko:'이 앱 정말 편해요. 한번 써 보세요.',en:'This app is really handy. Give it a try.',hl:'써 보세요',nw:'Purpose: <b>권하려고 / 추천하려고</b> (to recommend).',q:{p:'Purpose?',o:['to recommend','to ask a favour'],a:0}},
 {ko:'자전거 도로가 중간에 끊겨서 위험해요.',en:'The bike lane stops in the middle, so it’s dangerous.',hl:'위험해요',nw:'A problem in society. Purpose: <b>지적하려고</b> (to point out a problem).',q:{p:'Purpose?',o:['to point out a problem','to recommend'],a:0}},
 {lines:[['여','민수 씨, 요즘 자전거 타고 출근한다면서요?'],['남','네, 그런데 자전거 도로가 끊긴 곳이 많아서 위험해요. 시에서 자전거 도로를 좀 더 안전하게 만들어야 한다고 생각해요.']],tag:'real test level',en:'👩 Minsu, I hear you bike to work these days? 👨 Yes, but there are lots of places where the bike lane breaks off, so it’s dangerous. I think the city should make the bike lanes safer.',hl:['위험해요','만들어야 한다고 생각해요'],nw:'Real test! Main idea: the city must make lanes safer → what purpose is that?',q:{p:'남자가 말하는 의도로 가장 알맞은 것을 고르십시오.',o:['자전거 도로의 문제점을 지적하려고','자전거 출근을 권하려고','자전거를 빌리려고','시청 위치를 물어보려고'],a:0,why:'Danger + “the city should…” = pointing out a problem (지적).'}}]};

LAD.k2930={hook:'Jobs are written as “(something)을/를 (do)하는 사람”. Listen for what they DO all day, then build that phrase.',
eli5:E('An interview with someone who has an unusual job. <b>Q29:</b> who is this person? <b>Q30:</b> a true fact.','The answers don’t use job names. They say “a person who does X”. So you only need to catch what they DO.','listen for the action and the thing (fix + books → 책을 고치는 사람).'),
title:'From an action to a job.',
rungs:[
 {ko:'저는 책을 고쳐요.',en:'I fix books.',hl:'고쳐요',nw:'고치다 = fix, repair.',q:{p:'What does this person do?',o:['fixes books','sells books'],a:0}},
 {ko:'책을 고치는 사람',en:'a person who fixes books',hl:'고치는 사람',nw:'<b>-는 사람</b> = a person who… This is how the answers describe jobs.',q:{p:'-는 사람 means…',o:['a person who…','a place where…'],a:0}},
 {ko:'무슨 일을 하세요?',en:'What do you do?',hl:'무슨 일',nw:'Interviewer question #1. The answer = the job.',q:{p:'The answer will tell you…',o:['the job','the price'],a:0}},
 {ko:'배우들이 먹는 음식을 맛있어 보이게 준비해요.',en:'I prepare the food actors eat so it looks delicious.',hl:'맛있어 보이게',nw:'-아/어 보이게 = so that it looks…',q:{p:'Who is the food for?',o:['actors (in filming)','restaurant guests'],a:0}},
 {lines:[['여','어떤 일을 하고 계신가요?'],['남','저는 영화나 드라마에 나오는 음식을 만들어요. 배우들이 먹는 장면에서 음식이 맛있어 보이도록 모양과 색깔을 꾸미는 일이죠.']],tag:'real test level',en:'👩 What kind of work do you do? 👨 I make the food that appears in movies and dramas. I style its shape and colour so the food looks delicious in scenes where actors eat.',hl:['영화나 드라마에 나오는 음식을 만들어요'],nw:'Real test! Action + thing → “a person who makes food for filming”.',q:{p:'남자는 누구인지 고르십시오.',o:['영화 촬영에 쓰는 음식을 만드는 사람','식당에서 일하는 요리사','영화에 나오는 배우','음식 맛을 평가하는 사람'],a:0,why:'He makes food FOR movies and dramas ✅. He isn’t a restaurant cook or an actor.'}}]};

LAD.q2122={hook:'Idioms don’t mean their words. The sentence around the blank already explains the meaning: read it, then pick the idiom that means the same.',
eli5:E('A short text with a blank. <b>Q21:</b> pick the idiom (a fixed phrase) that fits. <b>Q22:</b> the writer’s main idea.','The text would make sense even without the blank, so the words around it tell you what the idiom must mean.','read the sentence around the blank, say its meaning in English, then find the idiom with that meaning.'),
title:'Body-part idioms, then the real test.',
rungs:[
 {ko:'우리 엄마는 손이 커요.',en:'My mom is generous (always makes or gives a lot).',hl:'손이 커요',nw:'Literally “her hands are big”. Real meaning: <b>generous, makes a lot</b>.',q:{p:'손이 크다 really means…',o:['generous, makes a lot','has big hands'],a:0}},
 {ko:'민수 씨는 발이 넓어요.',en:'Minsu knows a lot of people.',hl:'발이 넓어요',nw:'Literally “wide feet”. Real meaning: <b>knows many people</b>.',q:{p:'발이 넓다 really means…',o:['knows many people','walks a lot'],a:0}},
 {ko:'그 사람은 눈이 높아요.',en:'That person has high standards.',hl:'눈이 높아요',nw:'Literally “high eyes”. Real meaning: <b>picky, high standards</b>.',q:{p:'눈이 높다 really means…',o:['picky, high standards','tall'],a:0}},
 {ko:'아이들 교육에 열을 올리는 부모가 많다.',en:'Many parents put enormous effort into their kids’ education.',hl:'열을 올리는',nw:'<b>열을 올리다</b> = put lots of energy into (lit. raise the heat).',q:{p:'열을 올리다 means…',o:['put lots of effort in','get a fever'],a:0}},
 {ko:'요즘 많은 회사들이 새로운 고객을 끌어들이기 위해 광고에 (  ). 광고비가 작년보다 두 배나 늘었다.',tag:'real test level',en:'These days many companies are (pouring effort) into ads to attract new customers. Ad spending has doubled from last year.',hl:'두 배나 늘었다',nw:'Real test! The next sentence explains the blank: spending DOUBLED.',q:{p:'(  )에 들어갈 가장 알맞은 것을 고르십시오.',o:['열을 올리고 있다','손을 놓고 있다','발을 끊고 있다','눈을 감고 있다'],a:0,why:'Doubled spending = lots of effort → 열을 올리다. 손을 놓다 = stop working; 발을 끊다 = stop going; 눈을 감다 = look away.'}}]};

LAD.q2527={hook:'Headline words are squeezed. For each half, ask: 😊 or 😟? up or down? Then pick the sentence with the same feelings.',
eli5:E('A short newspaper headline. You pick the sentence that explains it.','Headlines cut words and use hard ones (급증, 뒷전…). But you can still feel if each half is good or bad, up or down.','split the headline in two, mark each half 😊/😟 or ⬆️/⬇️, then match.'),
title:'Headline words, one at a time.',
rungs:[
 {ko:'감기 환자 급증',en:'Cold patients surge',hl:'급증',nw:'<b>급증</b> = sharp rise ⬆️ (급 = sudden, 증 = increase).',q:{p:'급증 means…',o:['a sudden rise','a sudden drop'],a:0}},
 {ko:'아침 기온 뚝',en:'Morning temperatures plunge',hl:'뚝',nw:'<b>뚝</b> = dropped sharply ⬇️ (a sound word).',q:{p:'뚝 means the temperature…',o:['dropped','rose'],a:0}},
 {ko:'편리함에 밀려 안전은 뒷전',en:'Safety pushed aside for convenience',hl:'뒷전',nw:'<b>뒷전</b> = put at the back, neglected 😟.',q:{p:'뒷전 feels…',o:['😟 neglected','😊 important'],a:0}},
 {ko:'휴가철 바닷가, 쓰레기로 몸살',en:'Beaches in vacation season suffer from trash',hl:'몸살',nw:'<b>몸살</b> = aching all over → in headlines: a place “suffering” 😟.',q:{p:'The beaches are…',o:['suffering from trash 😟','very clean 😊'],a:0}},
 {ko:'때 이른 더위에 에어컨 판매 급증',tag:'real test level',en:'Air-conditioner sales surge in early heat',hl:['때 이른','급증'],nw:'Real test! 때 이른 = earlier than usual. Half 1: early heat. Half 2: sales ⬆️.',q:{p:'다음 신문 기사의 제목을 가장 잘 설명한 것을 고르십시오.',o:['예년보다 일찍 더워져서 에어컨이 많이 팔리고 있다.','더위가 늦게 와서 에어컨이 잘 팔리지 않는다.','에어컨 가격이 크게 올랐다.','에어컨이 고장 나는 일이 늘었다.'],a:0,why:'Early heat + sales ⬆️ ✅. “늦게 와서… 잘 팔리지 않는다” flips both halves; “가격” is price, not sales.'}}]};

LAD.q2324={hook:'Before the underline = what happened. The underline = what I did. Say the feeling in English first, then find the Korean word.',
eli5:E('A short personal story. One sentence is <u>underlined</u>. <b>Q23:</b> how does “I” feel there? <b>Q24:</b> a true fact.','The writer rarely says the feeling. You work it out from what happened and what “I” did.','read just before and the underline, name the feeling in English, then match the Korean word.'),
title:'Feeling words, from easy to test level.',
rungs:[
 {ko:'내일 여행을 가서 설레요.',en:'I’m going on a trip tomorrow, so I’m excited.',hl:'설레요',nw:'<b>설레다</b> = excited (heart fluttering) about something coming.',q:{p:'설레다 =',o:['excited','scared'],a:0}},
 {ko:'발표를 앞두고 긴장돼요.',en:'I’m nervous before the presentation.',hl:'긴장돼요',nw:'<b>긴장되다</b> = nervous, tense.',q:{p:'긴장되다 =',o:['nervous','bored'],a:0}},
 {ko:'사람들 앞에서 넘어져서 창피했어요.',en:'I fell in front of people, so I was embarrassed.',hl:'창피했어요',nw:'<b>창피하다</b> = embarrassed.',q:{p:'창피하다 =',o:['embarrassed','proud'],a:0}},
 {ko:'잘못하지 않았는데 혼나서 억울했어요.',en:'I hadn’t done anything wrong, but I got scolded, so I felt it was unfair.',hl:'억울했어요',nw:'<b>억울하다</b> = it’s unfair (blamed for nothing).',q:{p:'억울하다 =',o:['treated unfairly','grateful'],a:0}},
 {ko:'열심히 준비했는데 행사가 취소돼서 아쉬웠어요.',en:'I prepared hard, but the event was cancelled, so it was a shame.',hl:'아쉬웠어요',nw:'<b>아쉽다</b> = disappointed, “what a shame”.',q:{p:'아쉽다 =',o:['disappointed, a shame','relieved'],a:0}},
 {ko:'나는 친구의 생일 파티에 가려고 일주일 동안 선물을 준비했다. 그런데 파티 날 아침, 파티가 취소되었다는 문자가 왔다. <u>나는 포장한 선물 상자를 한참 동안 바라보았다.</u>',tag:'real test level',en:'I spent a week preparing a gift for my friend’s birthday party. But on the morning of the party, a text came saying it was cancelled. I stared at the wrapped gift box for a long time.',hl:['일주일 동안','취소되었다는'],nw:'Real test! Before: a week of work, then cancelled. Underline: staring at the gift. Feeling in English: “what a shame…”.',q:{p:'밑줄 친 부분에 나타난 ‘나’의 심정으로 알맞은 것을 고르십시오.',o:['아쉽다','설레다','억울하다','자랑스럽다'],a:0,why:'Hard work wasted by a cancellation → 아쉽다. Nobody blamed her, so not 억울하다.'}}]};

LAD.q2831={hook:'Hold on to the words you know. Find the blank’s partner (the same idea said another way) or the examples it sums up. 따라서 = the blank is the result.',
eli5:E('A harder text with a blank. You pick the phrase that fills it.','Same game as 3급 16–18: the blank’s “partner” is somewhere in the text. The words are harder, but you don’t need all of them.','find the partner idea or the list of examples, then pick the answer that matches.'),
title:'From one fact to a full blank.',
rungs:[
 {ko:'꿀벌은 꽃가루를 옮긴다.',en:'Bees carry pollen.',hl:'옮긴다',nw:'꿀벌 = honeybee. 꽃가루 = pollen. 옮기다 = carry, move.',q:{p:'What do bees carry?',o:['pollen','water'],a:0}},
 {ko:'꽃가루가 옮겨져야 식물이 열매를 맺는다.',en:'Plants bear fruit only when pollen is carried.',hl:'열매를 맺는다',nw:'열매를 맺다 = bear fruit. -아야/어야 = only if.',q:{p:'Without bees, plants…',o:['can’t bear fruit','grow faster'],a:0}},
 {ko:'우리가 먹는 작물의 상당수가 꿀벌에 의존한다.',en:'Many of the crops we eat depend on bees.',hl:'의존한다',nw:'의존하다 = depend on. 상당수 = a large number.',q:{p:'의존하다 =',o:['depend on','avoid'],a:0}},
 {ko:'꿀벌이 줄어들면 과일도 (  ).',en:'If bees decline, fruit (also declines).',hl:['줄어들면','과일도'],nw:'Partner: bees ⬇️ → fruit ⬇️ (same direction).',q:{p:'What fills the blank?',o:['줄어든다','많아진다'],a:0}},
 {ko:'꿀벌은 꽃가루를 옮겨 식물이 열매를 맺게 돕는다. 실제로 우리가 먹는 작물의 상당수가 꿀벌에 의존한다. 따라서 꿀벌이 사라진다면 (  ).',tag:'real test level',en:'Bees help plants bear fruit by carrying pollen. In fact, much of what we eat depends on bees. Therefore, if bees disappear, (our food supply will be threatened).',hl:['의존한다','따라서'],nw:'Real test! 따라서 = therefore → the blank is the RESULT of everything before.',q:{p:'(  )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.',o:['우리의 식탁도 위협받게 된다','꽃이 더 많이 핀다','과일 가격이 내려간다','꿀을 더 많이 얻을 수 있다'],a:0,why:'Our food depends on bees → no bees = our table is in danger.'}}]};

/* ===== 5급 ===== */
LAD.v3334={hook:'Q33 = what is it ABOUT? The words that keep coming back (우주 음식… 우주 음식…) are the topic. Read the options first so you know what to listen for.',
eli5:E('One person gives a mini-lecture on an unusual topic. <b>Q33:</b> what is it about? <b>Q34:</b> a true fact.','A topic word repeats again and again. That repeated word, plus what is said about it, is the answer to Q33.','read the 4 options before the audio, then count which idea keeps coming back.'),
title:'One topic, built up sentence by sentence.',
rungs:[
 {ko:'우주에서 먹는 음식',en:'food eaten in space',hl:'우주',nw:'우주 = space. Our topic word.',q:{p:'우주 =',o:['space','ocean'],a:0}},
 {ko:'우주 음식은 얼려서 말립니다.',en:'Space food is frozen and then dried.',hl:'얼려서 말립니다',nw:'얼리다 = freeze. 말리다 = dry. Fact #1 about the topic.',q:{p:'Space food is…',o:['frozen, then dried','boiled'],a:0}},
 {ko:'우주에서는 국물이 떠다녀서 기계를 고장 낼 수 있습니다.',en:'In space, soup floats around and can break machines.',hl:'떠다녀서',nw:'떠다니다 = float around. Fact #2: no soupy food.',q:{p:'Why no soup in space?',o:['it floats and breaks machines','it tastes bad'],a:0}},
 {ko:'우주에서는 맛을 잘 느끼지 못해서 음식을 더 짜게 만듭니다.',en:'In space you can’t taste well, so food is made saltier.',hl:'느끼지 못해서',nw:'Fact #3. Notice: every sentence is about 우주 음식 → that’s the topic.',q:{p:'Space food is made…',o:['stronger tasting','sweeter'],a:0}},
 {ko:'우주에서는 국물이 둥둥 떠다녀서 기계를 고장 낼 수 있습니다. 그래서 우주 음식은 국물이 없는 형태로 만듭니다. 또 우주에서는 맛을 잘 느끼지 못하기 때문에 음식의 맛을 더 강하게 만듭니다.',tag:'real test level',en:'In space, soup floats around and can break machines. So space food is made without liquid. Also, since you can’t taste well in space, the food is made stronger in flavour.',hl:'우주 음식은',nw:'Real test! What do ALL the sentences talk about?',q:{p:'무엇에 대한 내용인지 가장 알맞은 것을 고르십시오.',o:['우주 음식의 특징','우주선이 고장 나는 원인','맛을 느끼는 원리','국물 요리 방법'],a:0,why:'Every sentence describes space food → its features (특징). “우주선이 고장 나는 원인” is one detail only.'}}]};

LAD.v3536={hook:'The FIRST sentence names the event. The speech verb tells you what they’re doing: 감사하다 · 사과하다 · 축하하다 · 소개하다 · 다짐하다 (promise).',
eli5:E('A speech at an event (an award, an apology, a company party). <b>Q35:</b> what is the speaker doing? <b>Q36:</b> a true fact.','The first sentence tells you the event, and speeches use a few fixed verbs: thank, apologize, congratulate, introduce, promise.','catch the first sentence, then the speech verb.'),
title:'Speech verbs, from short to a full speech.',
rungs:[
 {ko:'감사드립니다.',en:'Thank you. (very polite)',hl:'감사드립니다',nw:'감사하다 → 감사드리다 (humble). Thanking.',q:{p:'The speaker is…',o:['thanking','apologizing'],a:0}},
 {ko:'진심으로 사과드립니다.',en:'I sincerely apologize.',hl:'사과드립니다',nw:'<b>사과하다</b> = apologize. 진심으로 = sincerely.',q:{p:'The speaker is…',o:['apologizing','congratulating'],a:0}},
 {ko:'졸업을 진심으로 축하합니다.',en:'Heartfelt congratulations on your graduation.',hl:'축하합니다',nw:'<b>축하하다</b> = congratulate.',q:{p:'The speaker is…',o:['congratulating','introducing'],a:0}},
 {ko:'앞으로도 최선을 다하겠습니다.',en:'I will keep doing my best.',hl:'다하겠습니다',nw:'<b>-겠습니다</b> = I will (a promise). Promising = <b>다짐하다</b>.',q:{p:'The speaker is…',o:['promising','thanking'],a:0}},
 {ko:'오늘 이 상을 받게 되어 정말 영광입니다. 십 년 동안 함께 봉사해 준 동료들에게 감사드립니다. 앞으로도 어려운 이웃을 위해 계속 일하겠습니다.',tag:'real test level',en:'It’s a real honour to receive this award today. I thank my colleagues who volunteered with me for ten years. I will keep working for neighbours in need.',hl:['상을 받게 되어','감사드립니다'],nw:'Real test! First sentence: receiving an award → an award speech.',q:{p:'남자가 무엇을 하고 있는지 고르십시오.',o:['상을 받은 소감을 말하고 있다.','잘못에 대해 사과를 하고 있다.','신제품을 소개하고 있다.','봉사자를 모집하고 있다.'],a:0,why:'Receiving an award + thanks + promise = an acceptance speech (수상 소감).'}}]};

LAD.v3738={hook:'The host’s question is the map. The expert’s answer to it, often ending in “-는 것이 좋습니다”, is the main idea.',
eli5:E('A TV show: a host asks an expert about health, culture, science… <b>Q37:</b> the expert’s main idea. <b>Q38:</b> a true fact.','The host asks ONE question. The expert explains, then ends with advice. The advice is the main idea.','catch the host’s question, then the expert’s last “it’s good to…” sentence.'),
title:'From a fact to expert advice.',
rungs:[
 {ko:'낮잠을 자요.',en:'I take a nap.',hl:'낮잠',nw:'낮잠 = a daytime nap (낮 = daytime).',q:{p:'낮잠 =',o:['a nap','breakfast'],a:0}},
 {ko:'20분 정도 자면 집중력이 높아져요.',en:'If you sleep about 20 minutes, your focus goes up.',hl:'집중력이 높아져요',nw:'집중력 = concentration. A benefit.',q:{p:'A short nap makes focus…',o:['go up','go down'],a:0}},
 {ko:'30분 넘게 자면 오히려 더 피곤해져요.',en:'If you sleep more than 30 minutes, you actually get more tired.',hl:'오히려',nw:'<b>오히려</b> = actually, the opposite of what you’d expect.',q:{p:'A long nap makes you…',o:['more tired','less tired'],a:0}},
 {ko:'그러니 낮잠은 짧게 자는 것이 좋습니다.',en:'So it’s best to keep naps short.',hl:'자는 것이 좋습니다',nw:'<b>-는 것이 좋습니다</b> = the expert’s advice = 🚨 main idea.',q:{p:'This sentence is…',o:['the main idea (advice)','a small detail'],a:0}},
 {lines:[['남','박사님, 낮잠을 자면 정말 도움이 되나요?'],['여','네, 점심 후에 20분 정도 짧게 자면 오후 집중력이 높아집니다. 하지만 30분 넘게 자면 오히려 더 피곤해질 수 있습니다. 그러니 낮잠은 짧게 자는 것이 좋습니다.']],tag:'real test level',en:'👨 Doctor, does napping really help? 👩 Yes, a short 20-minute nap after lunch raises your afternoon focus. But sleeping over 30 minutes can actually make you more tired. So it’s best to keep naps short.',hl:'짧게 자는 것이 좋습니다',nw:'Real test! Host’s question → expert’s advice at the end.',q:{p:'여자의 중심 생각으로 가장 알맞은 것을 고르십시오.',o:['낮잠은 짧게 자는 것이 좋다.','낮잠은 길게 잘수록 좋다.','낮잠은 건강에 나쁘다.','점심을 먹은 후에는 운동을 해야 한다.'],a:0,why:'Her final advice ✅. “길게 잘수록” flips it; “건강에 나쁘다” overstates the “but” part.'}}]};

LAD.v3940={hook:'The first speaker repeats what came before: “그러니까 …-다는 말씀이시죠?”. Whatever is inside that sentence = the answer to Q39.',
eli5:E('You hear the middle of a conversation. <b>Q39:</b> what was said just BEFORE this part? <b>Q40:</b> a true fact.','The first speaker always sums up the part you missed: “So you’re saying that…, right?”','grab the first sentence; it IS the answer to Q39.'),
title:'Catch the summary sentence.',
rungs:[
 {ko:'그러니까',en:'So… (summing up)',hl:'그러니까',nw:'<b>그러니까</b> = “so, in other words”. A summary is coming.',q:{p:'After 그러니까 comes…',o:['a summary','a new topic'],a:0}},
 {ko:'-다는 말씀이시죠?',en:'You’re saying that …, right?',hl:'말씀이시죠',nw:'<b>-다는 말씀이시죠?</b> = “you’re saying that…, right?” It repeats what the other person JUST said.',q:{p:'This repeats…',o:['what was said before','a new question'],a:0}},
 {ko:'그러니까 버스 요금이 오른다는 말씀이시죠?',en:'So you’re saying bus fares will go up, right?',hl:'버스 요금이 오른다는',nw:'So BEFORE this, someone said: “bus fares will rise”.',q:{p:'What was said before?',o:['bus fares will rise','buses will be free'],a:0}},
 {lines:[['여','그러니까 다음 달부터 공원에서 담배를 피우면 벌금을 내야 한다는 말씀이시죠?'],['남','네, 공원 전체가 금연 구역이 됩니다. 처음 걸리면 5만 원, 두 번째부터는 10만 원입니다.']],tag:'real test level',en:'👩 So you’re saying that from next month, smoking in parks will mean paying a fine? 👨 Yes, the whole park becomes a no-smoking zone. First time caught: 50,000 won; from the second time: 100,000 won.',hl:'벌금을 내야 한다는 말씀이시죠',nw:'Real test! The first sentence holds the answer.',q:{p:'이 대화 전의 내용으로 가장 알맞은 것을 고르십시오.',o:['공원에서 담배를 피우면 벌금을 내게 된다.','공원이 새로 생긴다.','공원 벌금이 내려간다.','공원에서 행사가 열린다.'],a:0,why:'It’s inside 그러니까 … 말씀이시죠 ✅.'}}]};

LAD.x3234={hook:'You don’t need every word. Cross out the hard ones, keep the words you know, and check each option for ONE changed fact.',
eli5:E('A short information text with hard words. You pick the true sentence.','You don’t need to understand every word. The wrong answers still just change one fact (time, number, opposite).','skip words you don’t know, understand the main facts, then check each answer.'),
title:'A hard text, one fact at a time.',
rungs:[
 {ko:'하루살이는 곤충이다.',en:'The mayfly is an insect.',hl:'곤충',nw:'하루살이 = mayfly (lit. “one-day-liver”). 곤충 = insect.',q:{p:'곤충 =',o:['insect','fish'],a:0}},
 {ko:'이름 때문에 하루만 산다고 생각하기 쉽다.',en:'Because of its name, it’s easy to think it lives only one day.',hl:'생각하기 쉽다',nw:'-기 쉽다 = it’s easy to (think). ⚠️ A common belief, maybe wrong!',q:{p:'Is this the truth or a belief?',o:['a belief','the truth'],a:0}},
 {ko:'하지만 하루살이는 애벌레로 물속에서 1년 가까이 산다.',en:'But mayflies live in water as larvae for nearly a year.',hl:['하지만','1년 가까이'],nw:'애벌레 = larva (don’t know it? Skip it! “lives in water nearly a year” is enough).',q:{p:'How long do they live in water?',o:['nearly a year','one day'],a:0}},
 {ko:'어른이 된 후에는 며칠밖에 살지 못한다.',en:'After becoming adults, they live only a few days.',hl:'며칠밖에',nw:'-밖에 + negative = only. 며칠 = a few days.',q:{p:'Adults live…',o:['only a few days','a year'],a:0}},
 {ko:'하루살이는 이름 때문에 하루만 산다고 생각하기 쉽다. 하지만 하루살이는 애벌레로 물속에서 1년 가까이 산다. 다만 어른이 된 후에는 며칠밖에 살지 못한다.',tag:'real test level',en:'Because of its name, it’s easy to think the mayfly lives only a day. But it actually lives in water as a larva for nearly a year. Once it becomes an adult, though, it lives only a few days.',hl:['1년 가까이','다만','며칠밖에'],nw:'Real test! New: 다만 = “but / however” (adds a limit). Check each option against the facts.',q:{p:'다음 글의 내용과 같은 것을 고르십시오.',o:['하루살이는 물속에서 애벌레로 오래 산다.','하루살이는 하루만 산다.','하루살이는 어른이 된 후 1년을 산다.','하루살이는 물고기의 한 종류이다.'],a:0,why:'Nearly a year in water ✅. “하루만 산다” is the false belief, “어른이 된 후 1년” swaps the stages, “물고기” is wrong: it’s an insect.'}}]};

LAD.x3538={hook:'The topic = the writer’s “should” sentence (-ㄹ 필요가 있다 · -아야 한다 · 따라서 · 이처럼). A TRUE detail is not automatically the topic.',
eli5:E('A short text. You pick its topic (주제).','Some answers are TRUE facts from the text but not the topic. The topic is the writer’s main message, usually the last “should” sentence.','find the “should / need to / therefore” sentence. That is the topic.'),
title:'Fact or topic? Learn the difference.',
rungs:[
 {ko:'운동을 하면 땀이 난다.',en:'When you exercise, you sweat.',hl:'땀이 난다',nw:'A plain FACT. Not a topic.',q:{p:'Is this a topic sentence?',o:['No, just a fact','Yes'],a:0}},
 {ko:'건강을 지키려면 꾸준히 운동할 필요가 있다.',en:'To stay healthy, you need to exercise regularly.',hl:'할 필요가 있다',nw:'<b>-ㄹ 필요가 있다</b> = it’s necessary to. 🚨 Topic signal!',q:{p:'Is this a topic sentence?',o:['Yes','No'],a:0}},
 {ko:'많은 사람들이 바빠서 운동을 하지 않는다. 그러나 건강을 지키려면 운동을 해야 한다.',en:'Many people don’t exercise because they’re busy. But you must exercise to stay healthy.',hl:['그러나','해야 한다'],nw:'<b>그러나</b> + <b>-아야 한다</b> = the writer’s real message.',q:{p:'The writer’s message is…',o:['you must exercise','people are busy'],a:0}},
 {ko:'이처럼 운동은 몸과 마음을 모두 건강하게 만든다.',en:'In this way, exercise makes both body and mind healthy.',hl:'이처럼',nw:'<b>이처럼</b> = “like this” → a summary = the topic.',q:{p:'이처럼 starts…',o:['a summary','an example'],a:0}},
 {ko:'스마트폰은 생활을 편리하게 해 준다. 그러나 잠들기 전에 스마트폰을 보면 화면의 빛 때문에 깊이 잠들기 어렵다. 따라서 잠자리에 들기 한 시간 전에는 스마트폰을 멀리할 필요가 있다.',tag:'real test level',en:'Smartphones make life convenient. But looking at one before sleep makes deep sleep hard because of the screen light. So it’s necessary to keep your phone away an hour before bed.',hl:['그러나','따라서','멀리할 필요가 있다'],nw:'Real test! Sentence 1 is TRUE, but is it the topic?',q:{p:'다음 글의 주제로 가장 알맞은 것을 고르십시오.',o:['잠들기 전에는 스마트폰을 사용하지 않는 것이 좋다.','스마트폰은 생활을 편리하게 해 준다.','스마트폰 화면은 아주 밝다.','잠을 많이 자야 건강하다.'],a:0,why:'따라서 … 필요가 있다 = topic ✅. “생활을 편리하게 해 준다” is true but only the opening.'}}]};

LAD.x3941={hook:'Find the pointer in the box sentence (이, 그, 이러한, 이 덕분에). Put the box RIGHT AFTER the sentence it points to.',
eli5:E('A paragraph with four slots ㉠㉡㉢㉣ and one extra sentence in a box. Where does the box go?','The box sentence usually has a “pointer” word (this, that, thanks to this) that points back to one sentence.','find the pointer, find what it points to, and put the box right after that.'),
title:'Pointer words, one by one.',
rungs:[
 {ko:'그 결과 손님이 크게 늘었다.',en:'As a result, customers increased a lot.',hl:'그 결과',nw:'<b>그 결과</b> = as a result of THAT. Points back to a cause.',q:{p:'Before this sentence there must be…',o:['a cause','a result'],a:0}},
 {ko:'이 방법은 아주 간단하다.',en:'This method is very simple.',hl:'이 방법',nw:'<b>이 방법</b> = this method → a method was just described.',q:{p:'Before this sentence there must be…',o:['a method','a person’s name'],a:0}},
 {ko:'이 비누는 냄새가 심해서 쓰기 불편했다.',en:'This soap smelled so strong it was unpleasant to use.',hl:'이 비누',nw:'<b>이 비누</b> = this soap → a soap was just mentioned.',q:{p:'It goes right after a sentence about…',o:['a soap','a bath'],a:0}},
 {ko:'사람들은 오래전부터 비누를 사용했다. (㉠) 최초의 비누는 동물의 기름과 재로 만들었다. (㉡)',en:'People have used soap since long ago. (㉠) The very first soap was made from animal fat and ash. (㉡)',hl:'최초의 비누는',nw:'Box: “이 비누는 냄새가 심해서 쓰기 불편했다.” Which soap is “this soap”? The FIRST soap (최초 = the very first; fat + ash).',q:{p:'Where does the box go?',o:['㉡','㉠'],a:0,why:'“This soap” = the fat-and-ash soap → right after it, at ㉡.'}},
 {ko:'한 마을에서 버려진 공장을 도서관으로 바꾸었다. (㉠) 처음에는 찾는 사람이 많지 않았다. (㉡) 그러다 주민들이 직접 책을 기부하고 독서 모임을 열기 시작했다. (㉢) 그 결과 지금은 하루에 수백 명이 찾는 명소가 되었다. (㉣)',tag:'real test level',en:'A village turned an abandoned factory into a library. (㉠) At first, not many people came. (㉡) Then residents started donating books and running reading groups. (㉢) As a result, it’s now a famous spot visited by hundreds a day. (㉣)',hl:['주민들이 직접','그 결과'],nw:'Box: “이러한 주민들의 노력 덕분에 도서관에는 점점 활기가 돌았다.” (Thanks to these residents’ efforts, the library slowly came alive.)',q:{p:'<보기>의 문장이 들어가기에 가장 알맞은 곳을 고르십시오.',o:['㉢','㉠','㉡','㉣'],a:0,why:'“These residents’ efforts” points to the donating + reading groups sentence → right after it, at ㉢.'}}]};

/* ===== 6급 ===== */
LAD.e54={hook:'54 = 서론 (what’s happening + what it is) → 본론 (answer guiding questions 1 and 2, with reasons) → 결론 (따라서 … -아/어야 한다). Each part has its own frame.',
eli5:E('The big essay: 600–700 characters about a topic. The prompt gives you THREE guiding questions.','You don’t need fancy ideas. Answer the 3 questions in order, using fixed sentence frames, and the essay builds itself.','learn the frames, then for each guiding question write 2–3 sentences with a reason.'),
title:'From one sentence to an essay skeleton.',
rungs:[
 {ko:'책을 읽는다.',en:'(People) read books.',hl:'읽는다',nw:'54 uses the <b>-(ㄴ/는)다</b> style. 읽어요 → 읽는다.',q:{p:'In 54, which style?',o:['읽는다','읽어요'],a:0}},
 {ko:'책을 읽으면 생각이 넓어진다.',en:'Reading books broadens your thinking.',hl:'넓어진다',nw:'Cause → result. -아/어지다 = become.',q:{p:'넓어진다 =',o:['becomes broader','becomes narrow'],a:0}},
 {ko:'최근 책을 읽는 사람이 줄고 있다.',en:'Recently, the number of people who read books is decreasing.',hl:['최근','줄고 있다'],nw:'<b>서론 frame:</b> 최근 ~이/가 늘고/줄고 있다 = what’s happening now.',q:{p:'This sentence belongs in…',o:['서론 (intro)','결론 (conclusion)'],a:0}},
 {ko:'그 이유는 스마트폰으로 짧은 글만 읽기 때문이다.',en:'The reason is that people only read short texts on their phones.',hl:['그 이유는','때문이다'],nw:'<b>본론 frame:</b> 그 이유는 ~기 때문이다 = give a reason.',q:{p:'This sentence belongs in…',o:['본론 (body)','서론 (intro)'],a:0}},
 {ko:'따라서 하루에 조금이라도 책을 읽는 습관을 길러야 한다.',en:'Therefore, we should build the habit of reading at least a little each day.',hl:['따라서','길러야 한다'],nw:'<b>결론 frame:</b> 따라서 ~아/어야 한다 = your final message.',q:{p:'This sentence belongs in…',o:['결론 (conclusion)','본론 (body)'],a:0}},
 {ko:'최근 책을 읽는 사람이 줄고 있다. 그 이유는 스마트폰으로 짧은 글만 읽기 때문이다. 따라서 하루에 조금이라도 책을 읽는 습관을 길러야 한다.',tag:'the skeleton',en:'Recently fewer people read books. The reason is that they only read short texts on phones. Therefore we should build a daily reading habit.',hl:['최근','그 이유는','따라서'],nw:'That’s the skeleton of a 54 essay! The real one adds 2–3 sentences to each part.',q:{p:'Which part is MISSING from a real 54 essay here?',o:['examples and more reasons in the body','the -다 style'],a:0,why:'The skeleton is right; a 600–700자 essay adds examples (예를 들어…) and more reasons in each part.'}}]};

LAD.y4445={hook:'“많은 사람들이 …라고 믿는다” = the idea the writer will REJECT. The real view comes after 그러나, and is repeated after 이처럼.',
eli5:E('A harder essay. <b>Q44:</b> the topic. <b>Q45:</b> a blank.','Writers often start with what “many people believe”, then say 그러나 (however) and give their real view. The common belief is a trap answer.','skip the “people believe” part, read from 그러나, and check the 이처럼 summary.'),
title:'Belief → however → the writer’s real view.',
rungs:[
 {ko:'사람들은 많이 쉴수록 좋다고 생각한다.',en:'People think the more you rest, the better.',hl:'사람들은',nw:'“People think…” = a COMMON BELIEF. ⚠️ Probably not the writer’s view.',q:{p:'Is this the writer’s view?',o:['Probably not','Yes'],a:0}},
 {ko:'그러나 너무 오래 쉬면 오히려 더 피곤해진다.',en:'However, resting too long actually makes you more tired.',hl:['그러나','오히려'],nw:'<b>그러나</b> = the writer pushes back. Now we hear their real view.',q:{p:'The writer thinks…',o:['too much rest is bad','rest more'],a:0}},
 {ko:'이처럼 적당한 휴식이 중요하다.',en:'In this way, the right amount of rest is important.',hl:'이처럼',nw:'<b>이처럼</b> = summary → the topic.',q:{p:'The topic is…',o:['the right amount of rest','sleeping a lot'],a:0}},
 {ko:'매일 같은 시간에 공부하는 학생들이 더 좋은 결과를 얻었다.',en:'Students who studied at the same time every day got better results.',hl:'매일 같은 시간에',nw:'Evidence (a study result) supports the writer’s view.',q:{p:'What helped the students?',o:['a regular daily habit','being smart'],a:0}},
 {ko:'많은 사람들이 머리가 좋아야 공부를 잘한다고 믿는다. 그러나 연구에 따르면 성적에 더 큰 영향을 주는 것은 꾸준한 습관이다. 매일 같은 시간에 공부하는 학생들이 시험에서 더 좋은 결과를 얻었다. 이처럼 공부를 잘하려면 (  ).',tag:'real test level',en:'Many people believe you must be smart to do well in school. But research shows steady habits affect grades more. Students who studied at the same time daily got better results. Like this, to study well, (you need to build a steady study habit).',hl:['믿는다','그러나','이처럼'],nw:'Real test! Belief (trap) → 그러나 (real view) → 이처럼 + blank.',q:{p:'(  )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.',o:['꾸준히 공부하는 습관을 길러야 한다','머리가 좋아야 한다','시험을 자주 봐야 한다','많이 쉬어야 한다'],a:0,why:'이처럼 repeats the view after 그러나: steady habits ✅. “머리가 좋아야 한다” is the rejected belief.'}}]};

LAD.y4647={hook:'The box sentence has a pointer (이렇게, 이, 그). Put it right after what it points to, then check the NEXT sentence still flows.',
eli5:E('<b>Q46:</b> where does the box sentence go (㉠–㉣)? <b>Q47:</b> a true fact.','Same as 5급 39–41, with harder words. The pointer word (this, like this, thanks to this) tells you where it goes.','find the pointer, find what it points to, and check the sentence after it makes sense too.'),
title:'Pointers in harder texts.',
rungs:[
 {ko:'이렇게 만든 종이',en:'paper made this way',hl:'이렇게',nw:'<b>이렇게</b> = this way → a way of making something was just described.',q:{p:'Before it, there must be…',o:['how the paper was made','who bought the paper'],a:0}},
 {ko:'이 덕분에',en:'thanks to this',hl:'덕분에',nw:'<b>덕분에</b> = thanks to (a GOOD cause).',q:{p:'덕분에 follows a…',o:['good cause','bad cause'],a:0}},
 {ko:'이 때문에',en:'because of this',hl:'때문에',nw:'<b>이 때문에</b> = because of this (often a problem).',q:{p:'이 때문에 points…',o:['back to a cause','forward to an example'],a:0}},
 {ko:'종이가 없던 시절 사람들은 돌이나 나무에 글을 새겼다. 그러나 돌과 나무는 무겁고 다루기가 어려웠다.',en:'Before paper, people carved writing into stone or wood. But stone and wood were heavy and hard to handle.',hl:['돌이나 나무','무겁고'],nw:'Problem: heavy and hard to handle. What solution comes next?',q:{p:'What problem did stone and wood have?',o:['heavy and hard to handle','too expensive'],a:0}},
 {ko:'종이가 없던 시절 사람들은 돌이나 나무에 글을 새겼다. (㉠) 그러나 돌과 나무는 무겁고 다루기가 어려웠다. (㉡) 그러던 중 나무껍질과 천 조각으로 종이를 만드는 방법이 개발되었다. (㉢) 이 덕분에 책이 많아지고 지식이 빠르게 퍼졌다. (㉣)',tag:'real test level',en:'Before paper, people carved writing into stone or wood. (㉠) But they were heavy and hard to handle. (㉡) Then a way to make paper from bark and cloth scraps was developed. (㉢) Thanks to this, books multiplied and knowledge spread fast. (㉣)',hl:['종이를 만드는 방법','덕분에'],nw:'Box: “이렇게 만든 종이는 가볍고 값이 싸서 누구나 쉽게 쓸 수 있었다.” (Paper made this way was light and cheap, so anyone could use it.)',q:{p:'<보기>의 문장이 들어가기에 가장 알맞은 곳을 고르십시오.',o:['㉢','㉠','㉡','㉣'],a:0,why:'“Made this way” = right after the paper-making sentence (㉢). Then “thanks to that” (light + cheap) → more books. It flows.'}}]};

LAD.y4850={hook:'The PURPOSE lives in the last sentence (-ㄹ 필요가 있다 · -아/어야 한다). Before it, “good in that… but…” shows the attitude: half positive, then the problem.',
eli5:E('An opinion essay about a policy. <b>Q48:</b> why did the writer write it? <b>Q49:</b> a blank. <b>Q50:</b> the writer’s attitude in the underlined part.','These essays follow one shape: “this policy is good in that…” → “but there’s a problem” → “so we need to…”.','read the LAST sentence for the purpose; read the underline’s words (반갑다, 우려된다…) for the attitude.'),
title:'Build an opinion essay, piece by piece.',
rungs:[
 {ko:'정부가 청년들에게 월세를 지원하기로 했다.',en:'The government decided to support young people’s rent.',hl:'지원하기로 했다',nw:'The policy. 지원하다 = support (with money). 월세 = monthly rent.',q:{p:'What is the policy?',o:['rent support for young people','higher rent'],a:0}},
 {ko:'청년들의 부담을 덜어 준다는 점에서 반가운 일이다.',en:'It’s welcome news in that it eases young people’s burden.',hl:['점에서','반가운 일이다'],nw:'<b>-다는 점에서</b> = in that… <b>반갑다</b> = welcome, glad 😊 (attitude: positive).',q:{p:'The writer’s attitude here is…',o:['😊 positive','😟 negative'],a:0}},
 {ko:'그러나 지원 기간이 1년밖에 되지 않아 효과가 오래가기 어렵다.',en:'But since the support lasts only a year, the effect is unlikely to last.',hl:['그러나','1년밖에'],nw:'The PROBLEM. -밖에 안 되다 = only.',q:{p:'What’s the problem?',o:['it’s too short','it’s too expensive'],a:0}},
 {ko:'따라서 지원 기간을 늘릴 필요가 있다.',en:'Therefore it is necessary to extend the support period.',hl:'늘릴 필요가 있다',nw:'<b>-ㄹ 필요가 있다</b> = what the writer WANTS = the purpose.',q:{p:'The writer wants…',o:['a longer support period','to stop the support'],a:0}},
 {ko:'정부가 청년들에게 월세를 지원하기로 했다. 청년들의 주거 부담을 덜어 준다는 점에서 반가운 일이다. 그러나 지원 기간이 1년밖에 되지 않아 효과가 오래가기 어렵다. 따라서 지원 기간을 늘릴 필요가 있다.',tag:'real test level',en:'The government will support young people’s rent. It’s welcome in that it eases their housing burden. But the support lasts only a year, so the effect won’t last. Therefore the period needs to be extended.',hl:['반가운 일이다','그러나','필요가 있다'],nw:'Real test! Policy → 😊 → 그러나 problem → 따라서 what to do.',q:{p:'위 글을 쓴 목적으로 알맞은 것을 고르십시오.',o:['지원 기간을 늘려야 함을 주장하려고','새로운 정책을 소개하려고','청년들의 생활을 비판하려고','월세가 오른 이유를 설명하려고'],a:0,why:'The last sentence = the purpose ✅. “새로운 정책을 소개하려고” covers only the first sentence.'}}]};

LAD.z4142={hook:'Lectures: the start explains the topic; the speaker’s real point is in the LAST sentence (이처럼 … 것입니다 / 셈입니다).',
eli5:E('A lecture on a topic you probably don’t know. <b>Q41:</b> the main point. <b>Q42:</b> a true fact.','The beginning only explains the topic. The real point comes at the end.','don’t panic at the start; grab the last sentence.'),
title:'From the opening question to the point.',
rungs:[
 {ko:'여러분, 이것을 아십니까?',en:'Everyone, do you know this?',hl:'아십니까',nw:'A lecture often opens with a question to the audience.',q:{p:'This is the…',o:['opening','main point'],a:0}},
 {ko:'떡은 원래 귀한 음식이었습니다.',en:'Tteok (rice cake) was originally a precious food.',hl:'귀한',nw:'Explanation part. 귀하다 = precious, rare.',q:{p:'귀하다 =',o:['precious','cheap'],a:0}},
 {ko:'떡을 나누는 것은 “잘 지내자”는 인사였습니다.',en:'Sharing tteok was a greeting meaning “let’s get along”.',hl:'인사였습니다',nw:'More explanation: the reason behind the custom.',q:{p:'Sharing tteok was…',o:['a greeting','a payment'],a:0}},
 {ko:'이처럼 이사 떡은 이웃과 관계를 맺는 방법이었던 것입니다.',en:'In this way, moving-day tteok was a way to build ties with neighbours.',hl:['이처럼','것입니다'],nw:'<b>이처럼 … 것입니다</b> = 🚨 the main point.',q:{p:'This sentence is…',o:['the main point','a small detail'],a:0}},
 {ko:'여러분, 한국 사람들은 왜 이사를 가면 이웃에게 떡을 돌릴까요? 떡은 원래 귀한 음식이었습니다. 새로 이사 온 사람이 떡을 나누는 것은 “앞으로 잘 지내자”는 인사였지요. 이처럼 이사 떡은 이웃과 관계를 맺는 방법이었던 것입니다.',tag:'real test level',en:'Everyone, why do Koreans hand out tteok to neighbours when they move? Tteok was originally precious. A newcomer sharing tteok was a greeting: “let’s get along from now on.” In this way, moving-day tteok was a way to build ties with neighbours.',hl:'이처럼',nw:'Real test! Opening question → explanation → 이처럼 (the point).',q:{p:'이 강연의 중심 내용으로 가장 알맞은 것을 고르십시오.',o:['이사 떡은 이웃과 좋은 관계를 맺기 위한 인사였다.','떡은 비싼 음식이다.','이사할 때는 떡을 꼭 사야 한다.','이웃과 함께 떡을 만들었다.'],a:0,why:'The 이처럼 sentence ✅. “떡은 비싼 음식이다” is just background.'}}]};

LAD.z4344={hook:'Documentaries ask a question (“그런데 왜 …?”) and then answer it. That answer = Q43’s main idea, and often Q44’s reason.',
eli5:E('A nature documentary. The narrator talks in written style (-ㄴ다). <b>Q43:</b> main idea. <b>Q44:</b> often “why?”','The narrator asks a question in the middle, then answers it. That answer is what both questions want.','get used to the -ㄴ다 voice, catch the narrator’s question, then catch the answer.'),
title:'Narration style, step by step.',
rungs:[
 {ko:'새가 날아간다.',en:'A bird flies away.',hl:'날아간다',nw:'Documentary voice: <b>-ㄴ다 / -는다</b> (not -아요, not -습니다).',q:{p:'날아간다 =',o:['flies away','sits'],a:0},v:'m'},
 {ko:'겨울이 오면 새들은 따뜻한 남쪽으로 날아간다.',en:'When winter comes, birds fly to the warm south.',hl:'남쪽으로',nw:'Description of what the animals do.',q:{p:'Where do the birds go?',o:['the warm south','the cold north'],a:0},v:'m'},
 {ko:'그런데 이 새들은 어떻게 길을 찾을까?',en:'But how do these birds find their way?',hl:'어떻게',nw:'🚨 The narrator’s QUESTION. The answer is coming!',q:{p:'What comes next?',o:['the answer','a new animal'],a:0},v:'m'},
 {ko:'새들은 해와 별의 위치를 보고 방향을 찾는다.',en:'Birds find their direction by looking at the positions of the sun and stars.',hl:'해와 별의 위치',nw:'The ANSWER = the main idea (and the reason for Q44).',q:{p:'How do birds find the way?',o:['by the sun and stars','by following people'],a:0},v:'m'},
 {ko:'겨울이 오면 새들은 따뜻한 남쪽으로 날아간다. 그런데 이 새들은 어떻게 수천 킬로미터나 되는 길을 잃지 않고 찾아갈까? 새들은 낮에는 해의 위치를, 밤에는 별의 위치를 보고 방향을 찾는다.',tag:'real test level',en:'When winter comes, birds fly to the warm south. But how do they find a route thousands of kilometres long without getting lost? Birds find their direction from the sun’s position by day and the stars’ by night.',hl:['어떻게','해의 위치','별의 위치'],nw:'Real test! Question → answer.',q:{p:'새들이 길을 찾는 방법으로 맞는 것을 고르십시오.',o:['해와 별의 위치를 본다.','다른 새를 따라간다.','바람의 방향을 이용한다.','냄새를 맡는다.'],a:0,why:'Sun by day, stars by night ✅.'},v:'m'}]};

LAD.z4546={hook:'Q46 asks HOW the speaker talks: lists features → 설명하다 · compares two things → 비교하다 · tells how it was in the past → 과거(역사)를 설명하다 · worries → 우려하다.',
eli5:E('Another lecture. <b>Q45:</b> a true fact. <b>Q46:</b> HOW does the speaker talk?','Q46 isn’t about the content; it’s about the speaker’s style. Is she describing features? Comparing? Telling history? Worrying?','while listening, ask “what is she DOING with her words?”'),
title:'What is the speaker DOING?',
rungs:[
 {ko:'이 종이의 특징은 쉽게 찢어지지 않는다는 것입니다.',en:'This paper’s feature is that it doesn’t tear easily.',hl:'특징은',nw:'Listing features → <b>특징을 설명하다</b>.',q:{p:'The speaker is…',o:['explaining a feature','comparing'],a:0}},
 {ko:'한지는 일반 종이보다 훨씬 오래갑니다.',en:'Hanji lasts much longer than ordinary paper.',hl:'보다',nw:'A보다 B = comparing → <b>비교하다</b>.',q:{p:'The speaker is…',o:['comparing','worrying'],a:0}},
 {ko:'옛날에는 한지를 창문에 바르기도 했습니다.',en:'In the old days, people even pasted hanji on windows.',hl:'옛날에는',nw:'Talking about the past → 과거의 쓰임을 설명하다 (history). (회고하다 is only for a speaker’s own memories.)',q:{p:'This sentence is about…',o:['the past','the future'],a:0}},
 {ko:'이대로 가면 한지 기술이 사라질까 걱정입니다.',en:'I worry that hanji skills will disappear if things go on like this.',hl:'걱정입니다',nw:'Worrying → <b>우려하다</b>.',q:{p:'The speaker is…',o:['worrying (우려)','celebrating'],a:0}},
 {ko:'오늘은 한국의 전통 종이인 한지에 대해 말씀드리겠습니다. 한지는 닥나무 껍질로 만드는데, 바람은 잘 통하고 쉽게 찢어지지 않습니다. 그래서 옛날에는 창문에 바르기도 했지요. 또 오래 지나도 쉽게 상하지 않아서 오래 남겨야 할 기록에 사용되었습니다.',tag:'real test level',en:'Today I’ll talk about hanji, Korea’s traditional paper. It’s made from mulberry bark; air passes through it well and it doesn’t tear easily. So in the past it was even pasted on windows. It also doesn’t spoil easily over time, so it was used for records that had to last.',hl:['바람은 잘 통하고','쉽게 찢어지지 않습니다'],nw:'Real test! What is she doing: listing features, comparing, or worrying?',q:{p:'여자가 말하는 방식으로 가장 알맞은 것을 고르십시오.',o:['한지의 특징을 설명하고 있다.','한지와 일반 종이를 비교하고 있다.','한지의 문제점을 지적하고 있다.','한지 사용을 촉구하고 있다.'],a:0,why:'She lists what hanji is like and what it was used for → features.'}}]};

LAD.z4748={hook:'Expert talk: 기대됩니다 (positive) + 다만 (a worry) + 따라서 …아/어야 합니다 (the fix). The attitude is usually “positive, but with a condition”.',
eli5:E('An interviewer sums up a new policy; an expert explains. <b>Q47:</b> a true fact. <b>Q48:</b> the expert’s attitude.','Experts rarely say just “good” or “bad”. They say “it’s expected to help, BUT…, SO we must…”.','catch the three parts: the hope, the 다만 worry, and the 따라서 fix.'),
title:'Hope → worry → fix.',
rungs:[
 {ko:'쓰레기가 줄어들 것으로 기대됩니다.',en:'Trash is expected to decrease.',hl:'기대됩니다',nw:'<b>-(으)ㄹ 것으로 기대됩니다</b> = is expected to (😊 positive).',q:{p:'Attitude?',o:['😊 hopeful','😟 worried'],a:0}},
 {ko:'다만 작은 식당에는 부담이 될 수 있습니다.',en:'However, it could be a burden for small restaurants.',hl:'다만',nw:'<b>다만</b> = however, one concern.',q:{p:'다만 introduces…',o:['a concern','the main good point'],a:0}},
 {ko:'따라서 지원이 함께 이루어져야 합니다.',en:'Therefore, support must come along with it.',hl:['따라서','이루어져야 합니다'],nw:'<b>따라서 … -아/어야 합니다</b> = the fix (the expert’s condition).',q:{p:'This sentence gives…',o:['a solution / condition','a new problem'],a:0}},
 {ko:'그러니까 내년부터 모든 식당에서 음식물 쓰레기 양에 따라 요금을 내게 된다는 말씀이시죠?',en:'So you’re saying that from next year all restaurants will pay according to how much food waste they throw out?',hl:'말씀이시죠',nw:'The interviewer’s summary = the topic (the policy).',q:{p:'The policy is about…',o:['food-waste fees','restaurant prices'],a:0},v:'f'},
 {lines:[['여','그러니까 내년부터 모든 식당에서 음식물 쓰레기 양에 따라 요금을 내게 된다는 말씀이시죠?'],['남','네, 버리는 만큼 돈을 내면 쓰레기가 줄어들 것으로 기대됩니다. 다만 작은 식당에는 부담이 될 수 있습니다. 따라서 작은 식당에는 지원이 함께 이루어져야 합니다.']],tag:'real test level',en:'👩 So from next year, all restaurants pay according to the amount of food waste? 👨 Yes, paying for what you throw away is expected to reduce waste. However, it could burden small restaurants. So support must be given to small restaurants too.',hl:['기대됩니다','다만','따라서'],nw:'Real test! Hope + worry + fix.',q:{p:'남자의 태도로 가장 알맞은 것을 고르십시오.',o:['제도의 효과를 기대하면서 보완책을 제시하고 있다.','제도에 강하게 반대하고 있다.','쓰레기 문제를 가볍게 여기고 있다.','식당 주인들을 비판하고 있다.'],a:0,why:'기대됩니다 (hopeful) + 따라서 support (a fix = 보완책) ✅.'}}]};

LAD.z4950={hook:'The LAST sentence names the attitude: 기대됩니다 = optimistic · 우려됩니다 = worried · 시급합니다 = urging · 신중해야 합니다 = cautious.',
eli5:E('The last lecture on the test. <b>Q49:</b> a true fact. <b>Q50:</b> the speaker’s attitude.','The final sentence almost always contains one “attitude word”. Learn the four and you’ve got Q50.','wait for the last sentence and match its ending to one of the four attitudes.'),
title:'Four attitude endings.',
rungs:[
 {ko:'새로운 가능성이 열릴 것으로 기대됩니다.',en:'New possibilities are expected to open up.',hl:'기대됩니다',nw:'<b>기대됩니다</b> → optimistic (낙관하다 / 기대하다).',q:{p:'Attitude?',o:['optimistic','worried'],a:0}},
 {ko:'환경이 더 나빠질까 우려됩니다.',en:'I’m concerned the environment will get worse.',hl:'우려됩니다',nw:'<b>우려됩니다</b> → worried (우려하다).',q:{p:'Attitude?',o:['worried','optimistic'],a:0}},
 {ko:'대책 마련이 무엇보다 시급합니다.',en:'Preparing countermeasures is more urgent than anything.',hl:'시급합니다',nw:'<b>시급합니다</b> = urgent → urging action (촉구하다).',q:{p:'Attitude?',o:['urging action','satisfied'],a:0}},
 {ko:'결과를 판단하는 데에는 신중해야 합니다.',en:'We must be careful in judging the results.',hl:'신중해야 합니다',nw:'<b>신중해야 합니다</b> → cautious (신중하다 / 경계하다).',q:{p:'Attitude?',o:['cautious','excited'],a:0}},
 {ko:'최근 바다에 버려지는 플라스틱이 해마다 늘고 있습니다. 이 플라스틱은 잘게 부서져 물고기의 몸에 쌓이고, 결국 그 물고기를 먹는 사람의 몸에도 들어옵니다. 이제 일회용 플라스틱 사용을 줄이기 위한 국제적인 약속이 무엇보다 시급합니다.',tag:'real test level',en:'Plastic dumped in the sea grows every year. It breaks into tiny pieces that build up in fish, and eventually enters the bodies of people who eat those fish. Now an international agreement to cut single-use plastic is more urgent than anything.',hl:'시급합니다',nw:'Real test! Which attitude word is in the last sentence?',q:{p:'여자의 태도로 가장 알맞은 것을 고르십시오.',o:['국제적인 노력을 촉구하고 있다.','기술 발전을 낙관하고 있다.','문제를 과장하고 있다.','플라스틱 사용을 옹호하고 있다.'],a:0,why:'시급합니다 = urging (촉구) ✅.'}}]};

W.LADDERS_ATTACH();
})();
