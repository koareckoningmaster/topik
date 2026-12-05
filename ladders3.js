// 🪜 3급 ladders (loaded after ladders.js).
(()=>{
const W=typeof window!=='undefined'?window:global.window;const LAD=W.LADDERS;
const E=(what,trick,job)=>`<p><b>What is this question?</b> ${what}</p><p><b>What is the trick?</b> ${trick}</p><p><b>Your job:</b> ${job}</p>`;
const WHERE={p:'Where are they?'};

LAD.g12={hook:'Cut the sentence at the hole: FRONT ✂️ BACK. Ask: how are the two parts linked? (because / if / but / while). Pick the glue for that link.',
eli5:E('A sentence has a hole (  ). Four grammar endings want to go in. Only one fits.','The hole is usually the “glue” between two parts of the sentence. Each glue has ONE job: “so”, “if”, “but”, “while”…','cut the sentence at the hole, look at the link between the two halves, and pick the glue that does that job.'),
title:'One sentence, many kinds of glue.',
rungs:[
 {ko:'비가 와요.',en:'It’s raining.',hl:'비가 와요',nw:'Our starting sentence. 비 = rain.',q:{p:'비가 와요 means…',o:['It’s raining.','It’s sunny.'],a:0}},
 {ko:'비가 와서 우산을 써요.',en:'It’s raining, so I use an umbrella.',hl:'와서',nw:'<b>-아서/어서</b> = “so”. Front = reason, back = result.',q:{p:'와서 links the parts as…',o:['reason → result (so)','if'],a:0}},
 {ko:'비가 오면 우산을 써요.',en:'If it rains, I use an umbrella.',hl:'오면',nw:'<b>-(으)면</b> = “if / when”.',q:{p:'오면 means…',o:['if it rains','because it rains'],a:0}},
 {ko:'비가 오는데 우산이 없어요.',en:'It’s raining, but I don’t have an umbrella.',hl:'오는데',nw:'<b>-는데</b> = “and/but” (gives the background). Here: rain + no umbrella = a problem.',q:{p:'오는데 here feels like…',o:['but (a problem)','so'],a:0}},
 {ko:'비가 오니까 우산을 가져가세요.',en:'It’s raining, so take an umbrella.',hl:['오니까','가져가세요'],nw:'<b>-(으)니까</b> = “so / because” too. BUT: when the back is an order (-세요) or “let’s” (-ㅂ시다), you must use 니까, never 아서.',q:{p:'Back part = an order (가져가세요). Which glue?',o:['-(으)니까','-아서/어서'],a:0,why:'Orders and “let’s” only take -(으)니까.'}},
 {ko:'비가 많이 (  ) 우산을 꼭 가져가세요.',tag:'real test level',en:'It’s raining a lot, (so) be sure to take an umbrella.',hl:'가져가세요',nw:'Real test! Cut it: FRONT “it’s raining a lot” ✂️ BACK “take an umbrella!” (an order).',q:{p:'(  )에 들어갈 가장 알맞은 것을 고르십시오.',o:['오니까','와서','오면서','오지만'],a:0,why:'Reason + order → -(으)니까. 와서 can’t go with an order; 오면서 = while; 오지만 = but.'}}]};

LAD.g34={hook:'Twins look different but do the SAME JOB. Ask: what job does the underlined piece do (purpose? reason? if?). Then find the answer that does the same job.',
eli5:E('One part of a sentence is underlined. You pick the answer that means almost the same thing.','Korean has “grammar twins”: two endings that look different but do the same job. -려고 and -기 위해서 both mean “in order to”.','name the JOB of the underlined part, then find its twin.'),
title:'Meet the twins: different shape, same job.',
rungs:[
 {ko:'공부해요.',en:'I study.',hl:'공부해요',nw:'Start: one action.',q:{p:'공부해요 means…',o:['I study.','I sleep.'],a:0}},
 {ko:'공부하려고 도서관에 가요.',en:'I go to the library (in order) to study.',hl:'공부하려고',nw:'<b>-(으)려고</b> = “in order to” (the purpose).',q:{p:'Why do I go to the library?',o:['to study','because I studied'],a:0}},
 {ko:'공부하기 위해서 도서관에 가요.',en:'I go to the library in order to study.',hl:'공부하기 위해서',nw:'<b>-기 위해서</b> = “in order to”. 👯 Twin of -(으)려고! Same job: purpose.',q:{p:'-려고 and -기 위해서 are…',o:['twins (same job)','opposites'],a:0}},
 {ko:'버스가 늦게 와서 지각했어요.',en:'The bus came late, so I was late.',hl:'와서',nw:'<b>-아서/어서</b> = because (reason).',q:{p:'와서 does which job?',o:['reason','purpose'],a:0}},
 {ko:'버스가 늦게 오는 바람에 지각했어요.',en:'Because the bus came late, I ended up late.',hl:'오는 바람에',nw:'<b>-는 바람에</b> = because (and the result was BAD). 👯 Twin of -아서 when the result is bad.',q:{p:'-는 바람에 is a twin of…',o:['-아서/어서 (reason)','-(으)려고 (purpose)'],a:0}},
 {ko:'회의에 <u>늦지 않으려고</u> 택시를 탔어요.',tag:'real test level',en:'I took a taxi so as not to be late for the meeting.',hl:'늦지 않으려고',nw:'Real test! Job of the underlined part = purpose (in order not to be late).',q:{p:'밑줄 친 부분과 의미가 비슷한 것을 고르십시오.',o:['늦지 않기 위해서','늦지 않아서','늦지 않으면','늦지 않는데'],a:0,why:'-려고 = purpose → twin -기 위해서. The others are reason, if, but.'}}]};

LAD.ad5={hook:'Ads never say the product’s name. Collect the clue words (bubbles + wash + soft skin) and ask: what ONE thing does all of that? → 비누 (soap).',
eli5:E('A tiny ad for a product. You pick what it is selling.','The ad never says the product’s name. It only gives clues: what it does, how it feels.','collect 2–3 clue words, then ask “what thing does all of these?”'),
title:'Clue by clue: what is it selling?',
rungs:[
 {ko:'거품이 나요.',en:'It makes bubbles.',hl:'거품',nw:'거품 = bubbles / foam. Clue #1.',q:{p:'거품 means…',o:['bubbles','ice'],a:0}},
 {ko:'손을 깨끗이 씻어요.',en:'I wash my hands clean.',hl:'깨끗이 씻어요',nw:'깨끗이 = cleanly. 씻다 = wash. Clue #2.',q:{p:'씻어요 means…',o:['wash','eat'],a:0}},
 {ko:'피부가 부드러워요.',en:'My skin is soft.',hl:'피부',nw:'피부 = skin. 부드럽다 = soft. Clue #3.',q:{p:'피부 means…',o:['skin','hair'],a:0}},
 {ko:'거품은 풍성하게, 피부는 부드럽게!',en:'Rich foam, soft skin!',hl:['풍성하게','부드럽게'],nw:'Ad style: no verb, just “-게!” at the end. 풍성하다 = rich, plenty.',q:{p:'Bubbles + soft skin → this ad sells…',o:['soap','shoes'],a:0}},
 {ko:'풍성한 거품으로 하루의 피로를 깨끗이 씻어 내세요!',tag:'real test level',en:'Wash away the day’s tiredness with rich foam!',hl:['거품','씻어 내세요'],nw:'Real test! Clues: 거품 + 씻다. 피로 = tiredness (a trick word: it’s not medicine!).',q:{p:'무엇에 대한 글인지 고르십시오.',o:['비누','약','침대','우산'],a:0,why:'Foam + wash = soap. 피로 (tiredness) tries to pull you to 약 or 침대.'}}]};

LAD.ad6={hook:'Place ads: the clue VERBS tell you what people do there (맡기다 + 옷 + 얼룩 → 세탁소). Ask: where do people do that?',
eli5:E('A tiny ad for a PLACE (a shop, a bank, a hospital…). You pick which place.','It never says the place’s name. The verbs show what you DO there.','find the action words, then ask “where do people do this?”'),
title:'What do you DO there? That’s the place.',
rungs:[
 {ko:'빨래를 해요.',en:'I do the laundry.',hl:'빨래',nw:'빨래 = laundry.',q:{p:'빨래 means…',o:['laundry','cooking'],a:0}},
 {ko:'빨래를 맡기세요.',en:'Leave your laundry with us.',hl:'맡기세요',nw:'<b>맡기다</b> = leave something with someone (so they take care of it). Ad verb!',q:{p:'맡기다 means…',o:['leave it with someone','throw it away'],a:0}},
 {ko:'얼룩도 깨끗하게!',en:'Stains too, clean!',hl:'얼룩',nw:'얼룩 = a stain.',q:{p:'얼룩 means…',o:['a stain','a button'],a:0}},
 {ko:'맡기시면 다음 날 찾아가실 수 있습니다.',en:'If you leave it, you can pick it up the next day.',hl:['맡기시면','찾아가실'],nw:'찾아가다 = pick up (what you left).',q:{p:'Leave clothes + stains + pick up tomorrow → where?',o:['a dry cleaner','a bank'],a:0}},
 {ko:'얼룩진 옷, 이제 걱정하지 마세요! 맡기시면 다음 날 새 옷처럼 찾아가실 수 있습니다.',tag:'real test level',en:'Stained clothes? Don’t worry anymore! Leave them with us and pick them up like new the next day.',hl:['옷','맡기시면'],nw:'Real test! Clues: 옷 + 얼룩 + 맡기다.',q:{p:'무엇에 대한 글인지 고르십시오.',o:['세탁소','은행','병원','서점'],a:0,why:'Clothes, stains, leave them → 세탁소 (dry cleaner).'}}]};

LAD.ad7={hook:'Public-service ads ask everyone to DO or NOT DO something. Find the “please do / don’t” sentence → that’s the campaign.',
eli5:E('An ad that sells nothing. It asks people to be good (save energy, prevent fires, be safe…). You pick which campaign it is.','The important sentence is the request: “please do …” or “don’t …”.','find the request sentence and name what it’s about.'),
title:'From one word to a whole campaign.',
rungs:[
 {ko:'불이 났어요.',en:'There’s a fire.',hl:'불',nw:'불 = fire. 불이 나다 = a fire breaks out.',q:{p:'불 means…',o:['fire','water'],a:0}},
 {ko:'불조심하세요.',en:'Be careful with fire.',hl:'불조심',nw:'조심 = care, caution. 불조심 = fire safety. A request!',q:{p:'불조심하세요 asks you to…',o:['be careful with fire','light a fire'],a:0}},
 {ko:'작은 불씨가 큰 산불이 됩니다.',en:'A small spark becomes a big forest fire.',hl:['불씨','산불'],nw:'불씨 = a spark. 산불 = forest fire (산 = mountain).',q:{p:'산불 means…',o:['forest fire','mountain air'],a:0}},
 {ko:'산에서는 불을 피우지 마세요.',en:'Don’t light fires on the mountain.',hl:'피우지 마세요',nw:'<b>-지 마세요</b> = don’t. This is THE request sentence.',q:{p:'What is the ad asking?',o:['Don’t light fires on mountains.','Climb mountains more.'],a:0}},
 {ko:'작은 불씨 하나가 숲을 태웁니다. 등산할 때 성냥과 라이터는 집에 두고 오세요.',tag:'real test level',en:'One small spark burns a forest. When you go hiking, leave matches and lighters at home.',hl:['불씨','두고 오세요'],nw:'Real test! Request: leave matches and lighters at home.',q:{p:'무엇에 대한 글인지 고르십시오.',o:['산불 예방','전기 절약','교통 안전','건강 관리'],a:0,why:'Spark + burns a forest + no lighters → preventing forest fires (산불 예방).'}}]};

LAD.ad8={hook:'Look at the verb endings: “Don’t … / Keep away from …” = 주의 사항 (warnings). “First …, then …” = 사용 방법 (how to use).',
eli5:E('You read a small notice (rules, steps, how to apply). You pick what KIND of information it is.','You don’t need every word. The endings tell you: warnings sound like “don’t”, instructions sound like “first… then…”.','look at how the lines END, then name the kind of information.'),
title:'Warning or instructions? Look at the endings.',
rungs:[
 {ko:'주의하세요.',en:'Be careful.',hl:'주의',nw:'주의 = caution. 주의 사항 = warnings / cautions.',q:{p:'주의 means…',o:['caution','price'],a:0}},
 {ko:'물에 넣지 마십시오.',en:'Do not put it in water.',hl:'넣지 마십시오',nw:'<b>-지 마십시오</b> = do not (formal). A warning line.',q:{p:'This line is a…',o:['warning (주의 사항)','how to use (사용 방법)'],a:0}},
 {ko:'어린이의 손이 닿지 않는 곳에 보관하십시오.',en:'Keep out of children’s reach.',hl:'보관하십시오',nw:'보관하다 = keep, store. Another warning.',q:{p:'보관하다 means…',o:['keep / store','throw away'],a:0}},
 {ko:'먼저 버튼을 누르고, 그다음에 물을 넣으십시오.',en:'First press the button, then add water.',hl:['먼저','그다음에'],nw:'<b>먼저 … 그다음에</b> = first … then. Steps = 사용 방법 (how to use).',q:{p:'This line is…',o:['how to use (사용 방법)','a warning (주의 사항)'],a:0}},
 {ko:'물에 넣지 마십시오. 어린이의 손이 닿지 않는 곳에 보관하십시오. 뜨거운 곳에 두지 마십시오.',tag:'real test level',en:'Do not put in water. Keep out of children’s reach. Do not leave in a hot place.',hl:['마십시오','보관하십시오'],nw:'Real test! Three lines, all “don’t / keep away”.',q:{p:'무엇에 대한 내용인지 고르십시오.',o:['주의 사항','사용 방법','교환 안내','제품 소개'],a:0,why:'All lines are warnings → 주의 사항.'}}]};

LAD.l12={hook:'Before the audio, look at the 4 pictures. Different places → listen for WHERE. Same place → listen for WHAT each person is doing.',
eli5:E('You hear a short talk and pick the matching picture.','One sentence usually gives away the PLACE. “Where does it hurt?” = hospital. “I left my bag on the bus” = lost and found.','look at the pictures first, then catch the one “place” sentence.'),
title:'One sentence = one place.',
rungs:[
 {ko:'어디가 아프세요?',en:'Where does it hurt?',hl:'아프세요',nw:'아프다 = hurt. Who asks this? A doctor.',q:{...WHERE,o:['hospital','school'],a:0}},
 {ko:'무엇을 드릴까요?',en:'What can I get you?',hl:'드릴까요',nw:'드리다 = give (polite). A worker asks a customer.',q:{...WHERE,o:['a café or shop','a library'],a:0}},
 {ko:'이 책을 빌리고 싶어요.',en:'I’d like to borrow this book.',hl:'빌리고',nw:'빌리다 = borrow.',q:{...WHERE,o:['library','bank'],a:0}},
 {ko:'버스에 가방을 두고 내렸어요.',en:'I left my bag on the bus.',hl:'두고 내렸어요',nw:'두고 내리다 = leave something behind when you get off.',q:{p:'Where would you go to get it back?',o:['lost and found','post office'],a:0}},
 {lines:[['여','어떻게 오셨어요?'],['남','버스에 가방을 두고 내렸어요. 검은색 가방이에요.'],['여','잠시만요. 이 가방인가요?']],tag:'real test level',en:'👩 How can I help you? 👨 I left my bag on the bus. It’s a black bag. 👩 One moment. Is this the bag?',hl:'두고 내렸어요',nw:'Real test! The place sentence is in line 2.',q:{p:'두 사람이 있는 곳으로 알맞은 것을 고르십시오.',o:['분실물 센터','식당','병원','은행'],a:0,why:'Left a bag + “is this it?” = lost and found (분실물 센터).'}}]};

LAD.l48={hook:'Answer the LAST line like you are the other person: a question → an answer · bad news → comfort · thanks → “you’re welcome”.',
eli5:E('You hear two lines of talk. Then it stops. You pick what comes next.','Only the LAST line matters. If it’s a question, you need an answer. If it’s sad news, you need comfort.','pretend someone said the last line to YOU. What would you say back?'),
title:'What do you say back?',
rungs:[
 {ko:'고마워요.',en:'Thank you.',hl:'고마워요',nw:'Thanks → reply: “you’re welcome”.',q:{p:'Best reply?',o:['별말씀을요. (You’re welcome.)','미안해요. (Sorry.)'],a:0}},
 {ko:'늦어서 미안해요.',en:'Sorry I’m late.',hl:'미안해요',nw:'Sorry → reply: “it’s OK”.',q:{p:'Best reply?',o:['괜찮아요. (It’s OK.)','축하해요. (Congrats.)'],a:0}},
 {ko:'시험에 떨어졌어요.',en:'I failed the exam.',hl:'떨어졌어요',nw:'떨어지다 = fail (lit. fall). Bad news → comfort.',q:{p:'Best reply?',o:['다음에는 잘될 거예요. (Next time it’ll go well.)','정말 잘됐네요. (That’s great.)'],a:0}},
 {ko:'내일 같이 영화 볼래요?',en:'Do you want to see a movie together tomorrow?',hl:'볼래요',nw:'-(으)ㄹ래요? = do you want to…? An invitation → yes / no + details.',q:{p:'Best reply?',o:['좋아요. 몇 시에 만날까요?','어제 영화를 봤어요.'],a:0}},
 {lines:[['여','민수 씨, 이 서류 좀 복사해 줄 수 있어요?'],['남','네, 몇 장 해 드릴까요?']],tag:'real test level',en:'👩 Minsu, could you copy this document for me? 👨 Sure, how many copies should I make?',hl:'몇 장',nw:'Real test! Last line = a question: “how many?” → she answers with a number.',q:{p:'이어질 수 있는 말로 가장 알맞은 것을 고르십시오.',o:['열 장 부탁해요.','복사기가 고장 났어요.','서류를 다 봤어요.','네, 복사해 드릴게요.'],a:0,why:'“How many?” → “Ten, please.” “네, 복사해 드릴게요” is what HE would say.'}}]};

LAD.l912={hook:'Find the line with “-ㄹ게요” (I’ll do it) or “-아/어 주세요” (please do it). That is the next action. Then check WHO does it.',
eli5:E('You hear a short talk. You pick what the woman (or man) will do NEXT.','One line holds the answer: a plan (“I’ll go buy it”) or a request (“please copy this”). The other answers are things they already did, or will do later.','find the “I’ll…” or “please…” line, and check it’s the right person.'),
title:'Plans and requests: the next action.',
rungs:[
 {ko:'제가 할게요.',en:'I’ll do it.',hl:'할게요',nw:'<b>-(으)ㄹ게요</b> = I’ll do it (a promise / plan). 🚨 Next-action alarm!',q:{p:'할게요 means…',o:['I’ll do it.','I did it.'],a:0}},
 {ko:'이것 좀 복사해 주세요.',en:'Please copy this.',hl:'복사해 주세요',nw:'<b>-아/어 주세요</b> = please do it (a request). The listener does it next.',q:{p:'Who will copy?',o:['the listener','the speaker'],a:0}},
 {ko:'우유 좀 사 올게요.',en:'I’ll go and buy some milk.',hl:'사 올게요',nw:'사 오다 = go buy and come back.',q:{p:'Next, the speaker will…',o:['buy milk','drink milk'],a:0}},
 {lines:[['남','수미 씨, 회의 자료 좀 복사해 주세요.'],['여','네, 지금 바로 할게요.']],en:'👨 Sumi, please copy the meeting materials. 👩 Yes, I’ll do it right now.',hl:['복사해 주세요','할게요'],nw:'Request + “I’ll do it” = her next action.',q:{p:'What will the woman do next?',o:['copy the materials','start the meeting'],a:0}},
 {lines:[['여','배고프다. 우리 뭐 먹을까?'],['남','냉장고에 아무것도 없어. 마트에 가야겠다.'],['여','그럼 내가 갔다 올게. 너는 밥 좀 해 줘.'],['남','알았어.']],tag:'real test level',en:'👩 I’m hungry. What shall we eat? 👨 There’s nothing in the fridge. I guess we’ll have to go to the store. 👩 Then I’ll go. You make some rice. 👨 OK.',hl:['갔다 올게','해 줘'],nw:'Real test! Two actions: her plan (갔다 올게) and his job (밥 해 줘). Who does the question ask about?',q:{p:'여자가 이어서 할 행동으로 알맞은 것을 고르십시오.',o:['마트에 간다.','밥을 한다.','냉장고를 정리한다.','음식을 주문한다.'],a:0,why:'내가 갔다 올게 = her plan. 밥 is HIS job (the trap).'}}]};

LAD.l14={hook:'Announcements always give: WHEN + what you CAN’T do + what to do INSTEAD. Catch the time and the “please …” sentence.',
eli5:E('A loudspeaker announcement (in an apartment, a store, a station). You pick the true sentence.','Announcements follow one pattern: “Attention → when → what happens → please do this”. Wrong answers change the time or flip can/can’t.','catch the TIME and the “please…” line.'),
title:'Build an announcement piece by piece.',
rungs:[
 {ko:'안내 말씀 드리겠습니다.',en:'May I have your attention, please.',hl:'안내',nw:'The opening of almost every announcement. 안내 = information, notice.',q:{p:'This sentence means…',o:['Attention, please.','Thank you for waiting.'],a:0}},
 {ko:'오늘 오후 2시부터 4시까지 점검이 있습니다.',en:'There is an inspection today from 2 to 4 p.m.',hl:['2시부터','4시까지'],nw:'<b>-부터 -까지</b> = from … until. 점검 = inspection.',q:{p:'How long is the inspection?',o:['2 hours','4 hours'],a:0}},
 {ko:'이 시간에는 엘리베이터를 이용하실 수 없습니다.',en:'You cannot use the elevator during this time.',hl:'이용하실 수 없습니다',nw:'-(으)ㄹ 수 없다 = can’t. Watch this: wrong answers flip it to “can”.',q:{p:'During the inspection, the elevator…',o:['can’t be used','can be used'],a:0}},
 {ko:'계단을 이용해 주시기 바랍니다.',en:'Please use the stairs.',hl:'주시기 바랍니다',nw:'<b>-아/어 주시기 바랍니다</b> = please do (very polite). The “instead” sentence.',q:{p:'What should people do?',o:['use the stairs','wait in the lobby'],a:0}},
 {ko:'주민 여러분께 안내 말씀 드리겠습니다. 내일 오전 10시부터 12시까지 물탱크 청소가 있을 예정입니다. 이 시간에는 물이 나오지 않으니 미리 물을 받아 두시기 바랍니다.',tag:'real test level',en:'Attention, residents. Tomorrow from 10 a.m. to 12 noon the water tank will be cleaned. Water won’t run during this time, so please store some water in advance.',hl:['10시부터 12시까지','미리 물을 받아 두시기 바랍니다'],nw:'Real test! Fill the boxes: WHEN = tomorrow 10–12 · CAN’T = no water · INSTEAD = store water first.',q:{p:'들은 내용과 같은 것을 고르십시오.',o:['청소는 두 시간 동안 한다.','내일 오후에 물이 나오지 않는다.','물탱크 청소는 오늘 한다.','청소 중에도 물을 쓸 수 있다.'],a:0,why:'10 to 12 = 2 hours ✅. “오후” = wrong time, “오늘” = wrong day, “쓸 수 있다” flips can’t → can.'}}]};

LAD.l15={hook:'News = 5 boxes: WHEN · WHERE · WHAT happened · DAMAGE · CAUSE. Wrong answers change one box.',
eli5:E('You hear a short news report (an accident, the weather, a new rule). You pick the true sentence.','News always gives the same 5 facts. Each wrong answer changes one of them.','fill the 5 boxes in your head while you listen.'),
title:'One news report, built box by box.',
rungs:[
 {ko:'불이 났습니다.',en:'A fire broke out.',hl:'불이 났습니다',nw:'Box 3: WHAT happened.',q:{p:'What happened?',o:['a fire','a flood'],a:0}},
 {ko:'어제 오후 3시쯤 불이 났습니다.',en:'A fire broke out at around 3 p.m. yesterday.',hl:'어제 오후 3시쯤',nw:'Box 1: WHEN. -쯤 = about.',q:{p:'When?',o:['yesterday afternoon','yesterday morning'],a:0}},
 {ko:'어제 오후 3시쯤 인주시의 한 식당에서 불이 났습니다.',en:'At around 3 p.m. yesterday, a fire broke out at a restaurant in Inju City.',hl:'식당에서',nw:'Box 2: WHERE.',q:{p:'Where?',o:['a restaurant','an apartment'],a:0}},
 {ko:'다친 사람은 없었습니다.',en:'No one was hurt.',hl:'다친 사람은 없었습니다',nw:'Box 4: DAMAGE. 다치다 = get hurt.',q:{p:'Was anyone hurt?',o:['No','Yes'],a:0}},
 {ko:'경찰은 부엌에서 불이 시작된 것으로 보고 있습니다.',en:'Police believe the fire started in the kitchen.',hl:'부엌에서',nw:'Box 5: CAUSE (here: where the fire started). -(으)ㄴ 것으로 보다 = believe / see it as.',q:{p:'Where did it start?',o:['in the kitchen','outside'],a:0}},
 {ko:'어제 오후 3시쯤 인주시의 한 식당에서 불이 났습니다. 불은 30분 만에 꺼졌고 다친 사람은 없었습니다. 경찰은 부엌에서 불이 시작된 것으로 보고 있습니다.',tag:'real test level',en:'Around 3 p.m. yesterday, a fire broke out at a restaurant in Inju City. It was put out in 30 minutes and no one was hurt. Police believe it started in the kitchen.',hl:'30분 만에',nw:'Real test! All 5 boxes in one report.',q:{p:'들은 내용과 같은 것을 고르십시오.',o:['불은 식당 부엌에서 시작된 것 같다.','이 불로 사람이 다쳤다.','불은 어제 오전에 났다.','불은 아파트에서 났다.'],a:0,why:'Cause box ✅. “다쳤다” flips the damage, “오전” = wrong time, “아파트” = wrong place.'}}]};

LAD.l16={hook:'The reporter’s QUESTION tells you the topic. The person’s ANSWER gives the facts. Check each option against the answer.',
eli5:E('A reporter asks someone a question; they answer. You pick the true sentence.','The question tells you what the answer will be about, so catch it first.','catch the question, then fill your boxes with the answer’s facts.'),
title:'Question → answer → facts.',
rungs:[
 {ko:'어떻게 시작하게 되셨어요?',en:'How did you come to start (this)?',hl:'시작하게 되셨어요',nw:'A classic reporter question: “how did you get started?”',q:{p:'The answer will be about…',o:['how they started','how much it costs'],a:0}},
 {ko:'어릴 때부터 빵을 좋아해서 시작했어요.',en:'I started because I’ve loved bread since I was little.',hl:'좋아해서',nw:'The answer gives the reason.',q:{p:'Why did they start?',o:['loved bread since childhood','needed money'],a:0}},
 {ko:'매일 새벽 4시에 일어나서 빵을 만들어요.',en:'I get up at 4 a.m. every day and make bread.',hl:'새벽 4시',nw:'새벽 = early morning (before dawn). A fact for your boxes.',q:{p:'When does the baker get up?',o:['4 a.m.','4 p.m.'],a:0}},
 {lines:[['여','이 빵집을 30년 동안 하셨다고요?'],['남','네, 매일 새벽 4시에 일어나서 그날 팔 빵을 직접 만들어요.']],en:'👩 You’ve run this bakery for 30 years? 👨 Yes, I get up at 4 a.m. every day and make that day’s bread myself.',hl:['30년','직접'],nw:'직접 = myself, in person.',q:{p:'Who makes the bread?',o:['the baker himself','a factory'],a:0}},
 {lines:[['여','이 빵집을 30년 동안 하셨다고요? 비결이 뭔가요?'],['남','매일 새벽 4시에 일어나서 그날 팔 빵을 직접 만들어요. 그리고 남은 빵은 팔지 않고 근처 복지관에 보냅니다.']],tag:'real test level',en:'👩 You’ve run this bakery for 30 years? What’s the secret? 👨 I get up at 4 a.m. every day and make that day’s bread myself. And I don’t sell leftover bread; I send it to the welfare center nearby.',hl:'남은 빵',nw:'Real test! New fact: leftover bread → sent to a welfare center.',q:{p:'들은 내용과 같은 것을 고르십시오.',o:['남자는 남은 빵을 복지관에 보낸다.','남자는 오후에 빵을 만든다.','남자는 남은 빵을 다음 날 판다.','남자는 빵집을 3년 동안 했다.'],a:0,why:'Leftovers → welfare center ✅. Others change time, flip the fact, or change the number.'}}]};

LAD.r9={hook:'Read the 4 answers FIRST. Then hunt each one in the poster: 일시 (when) · 장소 (where) · 참가비 (cost) · 신청 (how) · ※ (small print).',
eli5:E('A poster or notice with dates, prices and how to sign up. You pick the true sentence.','Don’t read the whole poster first. The answers tell you what to look for.','read the answers, then check each one against the poster, like a detective.'),
title:'The 5 boxes of every notice.',
rungs:[
 {ko:'일시: 5월 3일 토요일 오전 10시',en:'Date & time: Saturday, May 3, 10 a.m.',hl:'일시',nw:'일시 = date and time. Box 1: WHEN.',q:{p:'일시 means…',o:['date & time','place'],a:0}},
 {ko:'장소: 시민 공원',en:'Place: Citizens’ Park',hl:'장소',nw:'장소 = place. Box 2: WHERE.',q:{p:'장소 means…',o:['place','price'],a:0}},
 {ko:'참가비: 무료',en:'Fee: free',hl:['참가비','무료'],nw:'참가비 = entry fee. 무료 = free. Box 3: COST.',q:{p:'How much does it cost?',o:['nothing','10,000 won'],a:0}},
 {ko:'신청 방법: 홈페이지에서 신청',en:'How to apply: apply on the website',hl:'신청',nw:'신청 = apply / sign up. Box 4: HOW.',q:{p:'Where do you sign up?',o:['on the website','at the park'],a:0}},
 {ko:'※ 선착순 30명',en:'※ First 30 people only',hl:'선착순',nw:'※ = small print. 선착순 = first come, first served. TOPIK LOVES testing the ※ line.',q:{p:'Can anyone join?',o:['Only the first 30.','Yes, everyone.'],a:0}},
 {ko:'인주시 사진 대회. 일시: 5월 3일 토요일 오전 10시. 장소: 시민 공원. 참가비: 무료. 신청 방법: 홈페이지에서 신청. ※ 선착순 30명',tag:'real test level',en:'Inju City Photo Contest. When: Sat May 3, 10 a.m. Where: Citizens’ Park. Fee: free. Apply: on the website. ※ First 30 people.',hl:'선착순 30명',nw:'Real test! Check each answer against the 5 boxes.',q:{p:'다음 글의 내용과 같은 것을 고르십시오.',o:['신청은 홈페이지에서 한다.','대회는 일요일에 한다.','참가비를 내야 한다.','누구나 몇 명이든 참가할 수 있다.'],a:0,why:'Box 4 ✅. “일요일” = wrong day (it’s 토요일), “참가비를 내야” = wrong (it’s 무료), “몇 명이든” = wrong (only the first 30).'}}]};

LAD.r1112={hook:'Articles: WHO did WHAT, WHERE, and WHAT HAPPENED after. Wrong answers flip one fact (found ↔ lost, had money ↔ no money).',
eli5:E('A short newspaper article. You pick the true sentence.','The wrong answers copy words from the article but change one fact.','keep track of who did what, then check each answer.'),
title:'An article, one fact at a time.',
rungs:[
 {ko:'한 학생이 지갑을 주웠다.',en:'A student found a wallet.',hl:'주웠다',nw:'줍다 → 주웠다 = picked up, found. Articles use the -다 form.',q:{p:'주웠다 means…',o:['found (picked up)','lost'],a:0}},
 {ko:'한 학생이 길에서 지갑을 주워 경찰서에 가져다주었다.',en:'A student found a wallet on the street and took it to the police station.',hl:'경찰서에 가져다주었다',nw:'가져다주다 = bring and hand over.',q:{p:'What did the student do with it?',o:['took it to the police','kept it'],a:0}},
 {ko:'지갑 안에는 현금 100만 원이 들어 있었다.',en:'There was 1 million won in cash inside the wallet.',hl:'현금 100만 원',nw:'현금 = cash.',q:{p:'Was there money in it?',o:['Yes, a lot','No'],a:0}},
 {ko:'지갑 주인은 학생에게 감사 인사를 전했다.',en:'The wallet’s owner thanked the student.',hl:'감사 인사',nw:'주인 = owner. 감사 인사 = a thank-you.',q:{p:'Who thanked whom?',o:['the owner → the student','the student → the owner'],a:0}},
 {ko:'한 고등학생이 길에서 현금 100만 원이 든 지갑을 주워 경찰서에 가져다주었다. 지갑 주인은 학생을 찾아가 감사 인사를 전했다.',tag:'real test level',en:'A high school student found a wallet with 1 million won in it on the street and took it to the police station. The owner visited the student to say thank you.',hl:'가져다주었다',nw:'Real test! Track: student = found + handed in. Owner = thanked.',q:{p:'다음 글의 내용과 같은 것을 고르십시오.',o:['학생은 지갑을 경찰서에 가져다주었다.','지갑에는 돈이 들어 있지 않았다.','지갑 주인은 학생을 만나지 못했다.','학생은 지갑을 잃어버렸다.'],a:0,why:'Found + handed in ✅. “돈이 들어 있지 않았다” flips the money, “만나지 못했다” = they did meet, “잃어버렸다” flips found ↔ lost.'}}]};

LAD.r1920={hook:'For the blank, read the sentence BEFORE and AFTER. Same direction → 그래서 / 게다가. Opposite → 하지만 / 그런데. An example → 예를 들면.',
eli5:E('A short explanation with a blank for a linking word (so, but, also…). Then one “which is true?” question.','The linking word shows how two sentences connect: same way, opposite way, or an example.','read the sentences on both sides of the blank and decide: same, opposite, or example?'),
title:'Linking words, one at a time.',
rungs:[
 {ko:'물을 많이 마셔요. 그래서 건강해요.',en:'I drink a lot of water. So I’m healthy.',hl:'그래서',nw:'<b>그래서</b> = so (cause → result).',q:{p:'그래서 means…',o:['so','but'],a:0}},
 {ko:'물은 건강에 좋아요. 게다가 돈도 들지 않아요.',en:'Water is good for your health. On top of that, it costs nothing.',hl:'게다가',nw:'<b>게다가</b> = on top of that (adds a second good/bad point).',q:{p:'게다가 adds…',o:['another point in the same direction','the opposite'],a:0}},
 {ko:'물은 몸에 좋아요. 하지만 너무 많이 마시면 안 돼요.',en:'Water is good for you. But you shouldn’t drink too much.',hl:'하지만',nw:'<b>하지만 / 그런데 / 그러나</b> = but (opposite direction).',q:{p:'하지만 means…',o:['but','so'],a:0}},
 {ko:'과일에는 물이 많아요. 예를 들면 수박은 90%가 물이에요.',en:'Fruit has lots of water. For example, watermelon is 90% water.',hl:'예를 들면',nw:'<b>예를 들면</b> = for example.',q:{p:'After 예를 들면 comes…',o:['an example','the opposite'],a:0}},
 {ko:'물은 우리 몸에 꼭 필요하다. (  ) 많은 사람들이 물을 충분히 마시지 않는다. 목이 마를 때만 물을 마시기 때문이다.',tag:'real test level',en:'Water is essential for our bodies. (However,) many people don’t drink enough water, because they only drink when thirsty.',hl:'필요하다',nw:'Real test! Before: “water is essential”. After: “people don’t drink enough”. Same or opposite?',q:{p:'(  )에 들어갈 알맞은 것을 고르십시오.',o:['그런데','그래서','게다가','예를 들면'],a:0,why:'Essential ↔ people don’t drink enough = opposite → 그런데.'}}]};

LAD.l1719={hook:'The main idea = the person’s “should” sentence: -는 게 좋아요 · -아/어야 해요 · -는 게 어때요? · -다고 생각해요.',
eli5:E('Two people talk something over. You pick what the man (or woman) really thinks.','People wrap their opinion in special endings. Learn the endings and the answer jumps out.','check whose opinion is asked, then listen for that person’s “should” sentence.'),
title:'Build an opinion, ending by ending.',
rungs:[
 {ko:'운동하세요.',en:'Exercise.',hl:'운동하세요',nw:'A plain request.',q:{p:'운동 means…',o:['exercise','study'],a:0}},
 {ko:'운동하는 게 좋아요.',en:'It’s good to exercise.',hl:'하는 게 좋아요',nw:'<b>-는 게 좋아요</b> = it’s good to (an opinion). 🚨 Signal #1.',q:{p:'Is this an opinion?',o:['Yes','No, a fact'],a:0}},
 {ko:'매일 운동해야 해요.',en:'You have to exercise every day.',hl:'해야 해요',nw:'<b>-아/어야 해요</b> = must, have to. 🚨 Signal #2.',q:{p:'-아야 해요 means…',o:['must','can'],a:0}},
 {ko:'같이 운동하는 게 어때요?',en:'How about exercising together?',hl:'하는 게 어때요',nw:'<b>-는 게 어때요?</b> = how about…? (a suggestion). 🚨 Signal #3.',q:{p:'This is a…',o:['suggestion','complaint'],a:0}},
 {ko:'바빠도 운동은 꼭 해야 한다고 생각해요.',en:'I think you must exercise even if you’re busy.',hl:['바빠도','해야 한다고 생각해요'],nw:'<b>-아도</b> = even if. <b>-다고 생각해요</b> = I think that… 🚨 Signal #4 (the clearest).',q:{p:'The speaker thinks…',o:['exercise even when busy','skip exercise when busy'],a:0}},
 {lines:[['여','요즘 너무 바빠서 운동할 시간이 없어요.'],['남','그래도 하루에 10분이라도 걷는 게 좋아요. 건강을 잃으면 일도 못 하잖아요.']],tag:'real test level',en:'👩 I’m so busy these days that I have no time to exercise. 👨 Still, it’s good to walk even 10 minutes a day. If you lose your health, you can’t work either.',hl:['걷는 게 좋아요','잖아요'],nw:'Real test! Find HIS signal sentence.',q:{p:'남자의 중심 생각으로 가장 알맞은 것을 고르십시오.',o:['바빠도 조금씩 운동하는 것이 좋다.','바쁘면 운동을 안 해도 된다.','일을 줄여야 한다.','건강보다 일이 중요하다.'],a:0,why:'-는 게 좋아요 = his opinion. “운동을 안 해도 된다” is closer to HER situation.'}}]};

LAD.l20={hook:'The interviewer’s question is the map. The answer to it (look for 가장 중요하다고 생각해요 / -지만) is the main idea.',
eli5:E('An interview again, but now you pick the person’s MAIN IDEA.','The answer to the interviewer’s question IS the main idea, usually in an “I think … is most important” sentence.','catch the question, then catch the “most important” sentence in the answer.'),
title:'From question to main idea.',
rungs:[
 {ko:'무엇이 가장 중요하다고 생각하세요?',en:'What do you think is most important?',hl:'가장 중요하다고',nw:'가장 = most. A very common interview question.',q:{p:'가장 means…',o:['most','a little'],a:0}},
 {ko:'저는 손님을 기억하는 게 가장 중요하다고 생각해요.',en:'I think remembering customers is the most important thing.',hl:'가장 중요하다고 생각해요',nw:'The answer repeats the question’s words → the main idea.',q:{p:'What is most important to them?',o:['remembering customers','low prices'],a:0}},
 {ko:'맛도 중요하지만 친절이 더 중요해요.',en:'Taste matters too, but kindness matters more.',hl:'중요하지만',nw:'<b>-지만</b> = but. The part AFTER 지만 wins.',q:{p:'Which matters more to them?',o:['kindness','taste'],a:0}},
 {lines:[['여','손님이 끊이지 않는 비결이 뭔가요?'],['남','음식 맛도 중요하지만, 저는 손님 한 분 한 분의 이름을 기억하는 게 가장 중요하다고 생각합니다.']],tag:'real test level',en:'👩 What’s your secret to always having customers? 👨 Taste matters too, but I think remembering the name of each and every customer is most important.',hl:['중요하지만','가장 중요하다고 생각합니다'],nw:'Real test! Question = the secret. Answer after 지만 = the main idea.',q:{p:'남자의 중심 생각으로 가장 알맞은 것을 고르십시오.',o:['손님 한 사람 한 사람을 기억하는 것이 중요하다.','음식 맛이 가장 중요하다.','가게가 커야 손님이 많다.','음식 값이 싸야 한다.'],a:0,why:'After 지만 + 가장 중요하다고 생각합니다 ✅. Taste is the part BEFORE 지만.'}}]};

LAD.r1315={hook:'A sentence that starts with 그래서 / 그런데 / 게다가 or uses 이·그 (this/that) can’t go first. Find the one that stands alone, then follow the link words.',
eli5:E('Four sentences are mixed up. You pick the right order.','Some sentences “lean back” on another sentence (they start with “so”, “but”, “this”). They can’t be first.','find the sentence that stands alone, put it first, then follow the link words.'),
title:'Which sentence can stand alone?',
rungs:[
 {ko:'그래서 우산을 샀다.',en:'So I bought an umbrella.',hl:'그래서',nw:'Starts with 그래서 (so) → it leans on a sentence before it. ❌ Can’t be first.',q:{p:'Can this sentence go first?',o:['No','Yes'],a:0}},
 {ko:'아침에 하늘이 흐렸다.',en:'The sky was cloudy in the morning.',hl:'아침에',nw:'No link word, no “this/that” → it stands alone. ✅ Can be first.',q:{p:'Can this sentence go first?',o:['Yes','No'],a:0}},
 {ko:'이 우산은 바람에도 잘 뒤집히지 않는다.',en:'This umbrella doesn’t turn inside out even in the wind.',hl:'이 우산',nw:'<b>이</b> (this) points back to something already said. ❌ Can’t be first.',q:{p:'Can this sentence go first?',o:['No','Yes'],a:0}},
 {ko:'(가) 아침에 하늘이 흐렸다. (나) 그런데 우산이 없었다. (다) 그래서 편의점에서 우산을 샀다.',en:'(A) The sky was cloudy in the morning. (B) But I had no umbrella. (C) So I bought one at a convenience store.',hl:['그런데','그래서'],nw:'Follow the links: (가) first → 그런데 (but) → 그래서 (so).',q:{p:'Right order?',o:['가-나-다','나-가-다'],a:0}},
 {ko:'(가) 그래서 사람들이 이 우산을 많이 산다. (나) 최근 바람에 강한 우산이 나왔다. (다) 이 우산은 바람이 세게 불어도 뒤집히지 않는다. (라) 게다가 가격도 비싸지 않다.',tag:'real test level',en:'(A) So people buy this umbrella a lot. (B) Recently an umbrella strong against wind came out. (C) This umbrella doesn’t flip even in strong wind. (D) On top of that, it isn’t expensive.',hl:['그래서','이 우산은','게다가'],nw:'Real test! Only (나) stands alone. Then 이 우산 → 게다가 → 그래서.',q:{p:'다음을 순서대로 맞게 배열한 것을 고르십시오.',o:['나-다-라-가','다-나-가-라','나-가-다-라','다-라-나-가'],a:0,why:'(나) alone first → (다) “this umbrella” → (라) “on top of that” → (가) “so people buy it”.'}}]};

LAD.r1618={hook:'The blank’s twin is already in the text. Find the pair (몸 ↔ 마음, A ↔ B), then fill the blank with the partner.',
eli5:E('A short text with a hole. You pick the phrase that fills it.','The text almost always contains a “partner” for the missing part, like body ↔ mind, or a list of examples that the blank sums up.','find the partner of the blank, then pick the answer that matches it.'),
title:'Find the partner, fill the hole.',
rungs:[
 {ko:'운동을 하면 몸이 건강해진다.',en:'If you exercise, your body gets healthy.',hl:'몸이',nw:'Remember this pair: exercise → body.',q:{p:'몸 means…',o:['body','mind'],a:0}},
 {ko:'운동을 하면 몸이 건강해진다. 책을 읽으면 (  ) 건강해진다.',en:'Exercise makes your body healthy. Reading makes your (mind) healthy.',hl:['몸이','책을 읽으면'],nw:'Pairs: 운동 ↔ 책, 몸 ↔ ? → the partner of body = 마음 (mind).',q:{p:'What fills the blank?',o:['마음이','몸이'],a:0,why:'몸 ↔ 마음 is the pair.'}},
 {ko:'사과, 바나나, 포도는 모두 (  )이다.',en:'Apples, bananas and grapes are all (fruit).',hl:'모두',nw:'Sum-up blank: examples first, then one word that covers them all.',q:{p:'What fills the blank?',o:['과일','채소'],a:0}},
 {ko:'형은 키가 크다. 동생도 마찬가지이다.',en:'The older brother is tall. The younger brother is the same.',hl:'마찬가지이다',nw:'<b>-도 마찬가지이다</b> = it’s the same for … too.',q:{p:'Is the younger brother tall?',o:['Yes','No'],a:0}},
 {ko:'몸이 건강하려면 여러 가지 음식을 골고루 먹어야 한다. 마찬가지로 (  ) 여러 가지 책을 골고루 읽어야 한다.',tag:'real test level',en:'To keep your body healthy, you need to eat many kinds of food evenly. In the same way, (to keep your mind healthy) you need to read many kinds of books evenly.',hl:['몸이 건강하려면','마찬가지로'],nw:'Real test! Partners: food ↔ books, body ↔ ? 마찬가지로 = in the same way → same frame, swap the partner.',q:{p:'(  )에 들어갈 내용으로 가장 알맞은 것을 고르십시오.',o:['마음이 건강하려면','몸이 건강하려면','돈을 아끼려면','시험을 잘 보려면'],a:0,why:'Food ↔ books, body ↔ mind → 마음이 건강하려면.'}}]};

LAD.w51={hook:'Never invent. Take the verb from the TITLE, add the right ending (-(스)ㅂ니다 to a teacher or boss), and check if a “.” or “?” follows the blank.',
eli5:E('A short message or post with two holes, ㉠ and ㉡. You WRITE one sentence in each.','You never need new ideas. The words you need are already in the title and the text. You just add the right ending.','find the verb in the title, make it polite, and check the punctuation after the hole.'),
title:'From a verb to a polite sentence.',
rungs:[
 {ko:'알려 주세요.',en:'Please let me know.',hl:'알려 주세요',nw:'알리다 = let someone know. -아/어 주세요 = please.',q:{p:'알려 주세요 means…',o:['please let me know','I know'],a:0}},
 {ko:'알려 주시기 바랍니다.',en:'Please let us know. (formal notice style)',hl:'주시기 바랍니다',nw:'Notice style for EVERYONE. ⚠️ Don’t use it to a teacher or boss: it sounds like an order.',q:{p:'To your teacher, is this OK?',o:['No, too bossy','Yes'],a:0}},
 {ko:'시간을 알려 주실 수 있습니까?',en:'Could you tell me the time?',hl:'주실 수 있습니까',nw:'<b>-아/어 주실 수 있습니까?</b> = could you please…? Perfect for a teacher. Ends with ?',q:{p:'This ends with…',o:['a question mark','a full stop'],a:0}},
 {ko:'책을 빌리고 싶습니다.',en:'I would like to borrow a book.',hl:'빌리고 싶습니다',nw:'<b>-고 싶습니다</b> = I would like to (polite). Ends with a full stop.',q:{p:'빌리다 means…',o:['borrow','buy'],a:0}},
 {ko:'제목: 책을 빌리고 싶습니다. 선생님, 안녕하십니까? 지난 수업 시간에 말씀하신 책을 (㉠). 그런데 그 책이 지금 도서관에 없습니다. 혹시 선생님께서 그 책을 (㉡)?',tag:'real test level',en:'Title: I’d like to borrow a book. Hello, teacher. I (would like to borrow) the book you mentioned in last class. But the library doesn’t have it now. Could you perhaps (lend me) the book?',hl:['빌리고 싶습니다','(㉡)?'],nw:'Real test! ㉠ ends with “.” → use the title’s verb. ㉡ ends with “?” → polite question.',q:{p:'㉠ 에 가장 알맞은 것은?',o:['빌리고 싶습니다','빌렸습니다','빌려 주세요','빌리지 않습니다'],a:0,why:'Title verb + “.” → 빌리고 싶습니다. (㉡ could be: 빌려 주실 수 있습니까)'}}]};

LAD.w52={hook:'The text gives you the words; you add a frame. 그러나 / 따라서 tell you the direction. “Not every …” = 모든 … -(으)ㄴ/는 것은 아니다.',
eli5:E('A short explanation with two holes, ㉠ and ㉡. You WRITE a phrase in each.','The partner of each hole is in the text. Link words like 그러나 (but) and 따라서 (therefore) tell you which direction to go.','find the partner, check the link word, and use one of the 6 grammar frames.'),
title:'From a fact to a written frame.',
rungs:[
 {ko:'운동은 건강에 좋다.',en:'Exercise is good for your health.',hl:'좋다',nw:'Written style: -다.',q:{p:'운동은 건강에 좋다 means…',o:['Exercise is good for health.','Exercise is hard.'],a:0}},
 {ko:'운동을 하지 않으면 건강이 나빠질 수 있다.',en:'If you don’t exercise, your health can get worse.',hl:'나빠질 수 있다',nw:'Frame: cause → result. -(으)ㄹ 수 있다 = can (possibility).',q:{p:'나빠지다 means…',o:['get worse','get better'],a:0}},
 {ko:'그러나 너무 많이 하면 오히려 몸이 다칠 수 있다.',en:'However, if you do too much, you can actually get hurt.',hl:['그러나','오히려'],nw:'그러나 = however (direction flips). 오히려 = actually, rather (the opposite of what you expect).',q:{p:'그러나 means…',o:['however','therefore'],a:0}},
 {ko:'모든 운동이 건강에 좋은 것은 아니다.',en:'Not every exercise is good for your health.',hl:'좋은 것은 아니다',nw:'<b>-(으)ㄴ/는 것은 아니다</b> = it’s not that… / not every… (부분 부정). Adjective → -(으)ㄴ (좋은), verb → -는 (하는). A top 52 frame.',q:{p:'This sentence says…',o:['some exercise isn’t good','no exercise is good'],a:0}},
 {ko:'운동은 건강에 좋다. 그러나 무리하게 운동을 하면 오히려 몸이 다칠 수 있다. 따라서 모든 운동이 (㉠). 자신에게 맞는 운동을 찾아야 한다.',tag:'real test level',en:'Exercise is good for health. However, overdoing it can actually hurt you. Therefore, not every exercise (is good for health). You must find the exercise that suits you.',hl:['그러나','따라서','모든'],nw:'Real test! 모든 (every) + the idea “not always good” → the 부분 부정 frame.',q:{p:'㉠ 에 가장 알맞은 것은?',o:['건강에 좋은 것은 아니다','건강에 좋다','나쁘다','몸이 다친다'],a:0,why:'모든 … -는 것은 아니다 = not every … ✅.'}}]};

LAD.r10={hook:'Learn the 5 chart words: 가장 (most) · 그다음 (next) · 보다 (than) · 늘다/줄다 (up/down) · 배 (times). Then check each answer against the chart.',
eli5:E('A chart and four sentences. Only one sentence matches the chart.','The sentences only use a few words: most, next, more than, went up, went down, times. Know them and it’s easy.','read the chart title, then check each sentence against the numbers, one by one.'),
title:'Chart words, one at a time.',
rungs:[
 {ko:'걷기가 가장 많다.',en:'Walking is the most common.',hl:'가장',nw:'<b>가장</b> = most. (가장 많다 = the most; 가장 적다 = the fewest)',q:{p:'가장 means…',o:['most','least'],a:0}},
 {ko:'그다음으로 등산이 많다.',en:'Hiking is next.',hl:'그다음으로',nw:'<b>그다음으로</b> = next (2nd place).',q:{p:'그다음 means…',o:['next','last'],a:0}},
 {ko:'등산이 수영보다 많다.',en:'Hiking is more common than swimming.',hl:'보다',nw:'<b>A가 B보다 많다</b> = A is more than B.',q:{p:'Which is bigger?',o:['hiking','swimming'],a:0}},
 {ko:'운동하는 사람이 작년보다 늘었다.',en:'The number of people who exercise rose compared to last year.',hl:'늘었다',nw:'<b>늘다</b> = go up. <b>줄다</b> = go down.',q:{p:'늘었다 means…',o:['went up','went down'],a:0}},
 {ko:'걷기는 수영의 두 배이다.',en:'Walking is twice as common as swimming.',hl:'두 배',nw:'<b>배</b> = times (두 배 = 2×, 세 배 = 3×).',q:{p:'두 배 = ?',o:['2 times','2 percent'],a:0}},
 {ko:'좋아하는 운동: 걷기 40%, 등산 30%, 수영 20%, 기타 10%.',tag:'real test level',en:'Favourite exercise: walking 40%, hiking 30%, swimming 20%, other 10%.',hl:'걷기 40%',nw:'Real test! Check each sentence against the numbers.',q:{p:'그래프의 내용과 같은 것을 고르십시오.',o:['걷기를 좋아하는 사람이 가장 많다.','수영이 등산보다 많다.','등산을 좋아하는 사람이 가장 적다.','걷기는 수영의 세 배이다.'],a:0,why:'40% = most ✅. 수영 20 < 등산 30; the fewest is 기타; 40 is 2× 20, not 3×.'}}]};

LAD.l3g={hook:'The voice gives a RANKING (1위 · 그다음 · 순) and a CHANGE (늘다 · 줄다). Check BOTH against the graphs.',
eli5:E('A voice reads survey results. You pick the matching graph.','The audio gives two things: who is 1st, 2nd, 3rd, and how a number changed over time.','before the audio, look at the 4 graphs. Then catch the ranking words and the change words.'),
title:'Hear the ranking, hear the change.',
rungs:[
 {ko:'1위는 걷기였습니다.',en:'First place was walking.',hl:'1위',nw:'<b>위</b> = place, rank (1위 = 1st).',q:{p:'1위 means…',o:['1st place','1 percent'],a:0}},
 {ko:'그다음은 등산, 수영 순이었습니다.',en:'Next came hiking, then swimming.',hl:['그다음은','순이었습니다'],nw:'<b>순</b> = in that order. So: 2nd hiking, 3rd swimming.',q:{p:'What is 3rd?',o:['swimming','hiking'],a:0}},
 {ko:'운동하는 사람은 2018년 이후 꾸준히 늘고 있습니다.',en:'The number of people who exercise has risen steadily since 2018.',hl:['이후','꾸준히 늘고'],nw:'<b>이후</b> = since / after. <b>꾸준히</b> = steadily. A rising line on the graph.',q:{p:'The line goes…',o:['up','down'],a:0}},
 {ko:'반면 책을 읽는 사람은 줄어들었습니다.',en:'On the other hand, the number of people who read has gone down.',hl:['반면','줄어들었습니다'],nw:'<b>반면</b> = on the other hand. <b>줄어들다</b> = go down.',q:{p:'Readers went…',o:['down','up'],a:0}},
 {ko:'직장인 300명에게 점심시간에 하는 일을 물었습니다. 1위는 산책, 그다음은 낮잠, 독서 순이었습니다.',tag:'real test level',en:'We asked 300 office workers what they do at lunchtime. First was a walk, then a nap, then reading.',hl:['1위는 산책','순이었습니다'],nw:'Real test! Picture the bar graph: which bar is tallest?',q:{p:'들은 내용과 맞는 순위를 고르십시오.',o:['산책 > 낮잠 > 독서','낮잠 > 산책 > 독서','독서 > 낮잠 > 산책','산책 > 독서 > 낮잠'],a:0,why:'1위 산책, 그다음 낮잠, then 독서.'}}]};

LAD.w53={hook:'Sentence 1 = WHO surveyed WHOM about WHAT (… -을/를 대상으로 … 조사하였다). Then: 가장 많았다 → 그다음으로 … 뒤를 이었다. Plug in the numbers.',
eli5:E('You get a survey and a chart. You WRITE 200–300 characters describing it, like a news reporter.','It’s a template. The same sentences work every time; you only change the names and numbers.','learn the template sentences, then fill in the chart’s words and numbers.'),
title:'Build the 53 template, sentence by sentence.',
rungs:[
 {ko:'조사하였다.',en:'(They) surveyed.',hl:'조사하였다',nw:'조사하다 = to survey. 53 uses -였다 / -었다 (written past).',q:{p:'조사하다 means…',o:['survey','study'],a:0}},
 {ko:'인주시가 20대 300명을 대상으로 조사하였다.',en:'Inju City surveyed 300 people in their 20s.',hl:'을 대상으로',nw:'<b>N을/를 대상으로</b> = with N as the subjects (who was asked).',q:{p:'Who was asked?',o:['300 people in their 20s','Inju City'],a:0}},
 {ko:'인주시가 20대 300명을 대상으로 좋아하는 운동에 대해 조사하였다.',en:'Inju City surveyed 300 people in their 20s about their favourite exercise.',hl:'에 대해',nw:'<b>N에 대해</b> = about N. Now sentence 1 is complete: WHO + WHOM + WHAT.',q:{p:'What was the survey about?',o:['favourite exercise','favourite food'],a:0}},
 {ko:'그 결과 ‘걷기’가 40%로 가장 많았다.',en:'As a result, “walking” was the most common at 40%.',hl:['로 가장 많았다'],nw:'<b>N이/가 숫자%로 가장 많았다</b> = the most, at …%.',q:{p:'Which is 1st?',o:['walking','hiking'],a:0}},
 {ko:'그다음으로 ‘등산’이 30%, ‘수영’이 20%로 뒤를 이었다.',en:'Next came “hiking” at 30% and “swimming” at 20%.',hl:['그다음으로','뒤를 이었다'],nw:'<b>뒤를 이었다</b> = came next, followed.',q:{p:'뒤를 이었다 means…',o:['followed (came next)','went down'],a:0}},
 {ko:'인주시가 20대 300명을 대상으로 좋아하는 운동에 대해 조사하였다. 그 결과 ‘걷기’가 40%로 가장 많았고, 그다음으로 ‘등산’이 30%, ‘수영’이 20%로 뒤를 이었다.',tag:'real test level',en:'Inju City surveyed 300 people in their 20s about their favourite exercise. As a result, “walking” was the most common at 40%, followed by “hiking” at 30% and “swimming” at 20%.',hl:['대상으로','가장 많았고','뒤를 이었다'],nw:'Real test! Sentences 1–3 joined into one paragraph (-았고 links “most” to “next”). A full 53 answer adds the chart’s other parts to reach 200–300자.',q:{p:'Which is the best first sentence for 53?',o:['인주시가 20대 300명을 대상으로 좋아하는 운동에 대해 조사하였다.','저는 걷기를 좋아해요.','걷기가 좋아요.','조사를 해 봤습니다.'],a:0,why:'WHO + 대상으로 + 에 대해 + 조사하였다, in -다 style ✅. Never -아요 or “I”.'}}]};

W.LADDERS_ATTACH();
})();
