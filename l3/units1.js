// 3급 units, Chapters 1–2. Past items (기출) are from the book; items without src are new.
(()=>{
const U=window.L3U=window.L3U||[];
const sh=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const co=(items,coach)=>items.map(x=>({...x,coach:x.coach||coach}));
const R_Q12='( )에 들어갈 가장 알맞은 것을 고르십시오.',R_Q34='밑줄 친 부분과 의미가 비슷한 것을 고르십시오.',R_Q58='다음은 무엇에 대한 글인지 고르십시오.';
const L_Q12='다음을 듣고 알맞은 그림을 고르십시오.',L_Q48='다음 대화를 잘 듣고 이어질 수 있는 말을 고르십시오.',L_Q912='다음 대화를 잘 듣고 여자가 이어서 할 행동으로 알맞은 것을 고르십시오.';

/* ===== Ch1-1 읽기 1–2 ===== */
U.push({id:'g12',ch:1,q:'읽기 1–2번',e:'🧩',ko:'알맞은 문법',en:'Pick the grammar',facts:['2 questions','2점 each','3급 grammar'],
 eli5:`<p>🧩 A sentence has a <b>hole</b>. Four grammar pieces want to jump in. Only one fits.</p><p>Two kinds of holes: a hole in the <b>middle</b> needs <b>glue</b> (연결어미) that sticks the front to the back. A hole at the <b>end</b> needs a <b>finish</b> (종결어미): past, now, or future?</p>`,
 mock:`<p><b>1.</b> 휴대 전화를 ( &nbsp; &nbsp; ) 내려야 할 역을 지나쳤다.</p><p>① 보든지 &nbsp; ② 보다가 &nbsp; ③ 보려면 &nbsp; ④ 보고서</p>`,
 recipe:[['🧠','Know each 3급 grammar’s <b>job</b> (기능) and <b>meaning</b>. That’s what the 📗📘 grammar journeys are for.'],['✂️','Hole in the <b>middle</b>? Cut the sentence: FRONT ✂️ BACK. How are they linked: time, reason, surprise, purpose, contrast? Pick the glue that makes that link.'],['⏰','Hole at the <b>end</b>? Check the time of the back: past, present or future (look for 어제, 내일, 지금). Then pick.'],['❓','Question word before the hole (누가, 언제, 어디, 무엇, 어떻게, 어느)? Think <b>-든지</b> (any, doesn’t matter), <b>-(으)ㄹ지</b> (wondering), <b>-(으)ㄴ/는지</b> (checking).']],
 steps:[{k:'recipe',rq:[['For a hole in the middle, I split the sentence into front and back first.',true,'Yes! ✂️ Then ask how the two halves connect.'],['For a hole at the end, the tense of the sentence doesn’t matter.',false,'It matters a lot: decide past / present / future first.'],['누가, 언제, 어디 before the hole is a clue for -든지 / -(으)ㄹ지 / -(으)ㄴ/는지.',true,'Right, question words call those three.']]},
  {k:'walk',items:co([
   {id:'g12w1',src:'60회 읽기 1번',q:R_Q12,text:'휴대 전화를 ( ) 내려야 할 역을 지나쳤다.',o:['보든지','보다가','보려면','보고서'],a:1,why:'Doing A (looking at the phone) → something unexpected happened (missed the stop). That’s -다가.',trap:['-든지 = any / either: no choice here.','✅ -다가: in the middle of A, B happened.','-(으)려면 = if you want to: wrong meaning.','-고서 = after finishing A: you don’t finish looking and then miss the stop.']},
   {id:'g12w2',src:'60회 읽기 2번',q:R_Q12,text:'한국 친구 덕분에 한국 문화를 많이 ( ).',o:['알게 되었다','알도록 했다','알아도 된다','알아야 한다'],a:0,why:'덕분에 (thanks to) = a cause, and the result already happened → past change: -게 되었다.',trap:['✅ -게 되다 = came to (a change). Past fits 덕분에.','-도록 하다 = make someone do: wrong.','-아도 되다 = permission: wrong.','-아야 하다 = must: wrong.']}],
   ['✂️ Split it: FRONT | hole | BACK.','🔗 How do the halves link? (time / reason / surprise…)','🎯 Pick the glue with that job.'])},
  {k:'link',intro:'🧠 Recipe step 1 says: know the grammar. Your 50 grammar journeys live here:',links:[['b1','📗 연결어미 1–25 journeys'],['b2','📘 문법 26–50 journeys']]},
  {k:'game',intro:'⏰ Tense detective! The ending must match the time clue.',g:{type:'quiz',goal:'Tap the ending that fits the time clue (the bold word).',items:[
   {p:'<div class="ko"><b>어제</b> 친구와 영화를 ( ).</div>',o:['봤어요','볼 거예요','보려고 해요','보고 있어요'],a:0,yes:'어제 = yesterday → past 봤어요.'},
   {p:'<div class="ko"><b>다음 주에</b> 부산으로 여행을 ( ).</div>',o:['갔어요','가려고 해요','갔던 거예요','가 버렸어요'],a:1,yes:'다음 주 = next week → plan -(으)려고 해요.'},
   {p:'<div class="ko">동생은 <b>지금</b> 방에서 숙제를 ( ).</div>',o:['했다','할 것이다','하고 있다','했었다'],a:2,yes:'지금 = now → -고 있다.'},
   {p:'<div class="ko"><b>예전에는</b> 매운 음식을 잘 ( ).</div>',o:['먹을 거예요','먹곤 했어요','먹으려고 해요','먹어 볼게요'],a:1,yes:'예전에는 = in the past, a habit → -곤 했다.'},
   {p:'<div class="ko"><b>내일</b> 비가 많이 ( ).</div>',o:['왔다','오고 있었다','올 것 같다','왔던 것이다'],a:2,yes:'내일 = tomorrow → a guess about the future: -(으)ㄹ 것 같다.'},
   {p:'<div class="ko">한국에 온 지 <b>벌써 1년이</b> ( ).</div>',o:['될 거예요','되었어요','되려고 해요','되어야 해요'],a:1,yes:'벌써 + time passed → it has become 1 year: 되었어요.'}],pass:5}},
  {k:'prac',items:[
   {id:'g12p1',q:R_Q12,text:'비가 많이 ( ) 축구 경기가 취소되었다.',o:['오는 바람에','오는 대신에','오도록','오더라도'],a:0,why:'Unexpected cause → bad result: -는 바람에.'},
   {id:'g12p2',q:R_Q12,text:'친구가 도와준 ( ) 이사를 일찍 끝낼 수 있었다.',o:['대신에','덕분에','탓에','김에'],a:1,why:'A good result thanks to someone: -(으)ㄴ 덕분에. (탓에 is for BAD results.)'},
   {id:'g12p3',q:R_Q12,text:'시험이 끝나면 친구들과 제주도로 여행을 ( ).',o:['갔다','가 버렸다','가려고 한다','가는 중이다'],a:2,why:'시험이 끝나면 = in the future → plan: -(으)려고 한다.'},
   {id:'g12p4',q:R_Q12,text:'이 공원은 어디에서 ( ) 사진이 예쁘게 나온다.',o:['찍든지','찍을지','찍는지','찍으려면'],a:0,why:'어디 + “it doesn’t matter where” → -든지.'},
   {id:'g12p5',q:R_Q12,text:'공원을 ( ) 고등학교 친구를 우연히 만났다.',o:['걷다가','걷도록','걷고자','걷자마자'],a:0,why:'While walking (A), something unexpected happened (B): -다가.'},
   {id:'g12p6',q:R_Q12,text:'매일 30분씩 연습했더니 한국어 발음을 ( ).',o:['잘할 것이다','잘하게 되었다','잘해야 한다','잘하기로 했다'],a:1,why:'-았/었더니 = I did A, and the result is… → past change -게 되었다.'}]}],
 recap:['Middle hole → ✂️ split, find the link, pick the glue.','End hole → check past / present / future first.','Question word → -든지 / -(으)ㄹ지 / -(으)ㄴ/는지.']});

/* ===== Ch1-2 읽기 3–4 ===== */
const FAM=window.FAM||[];
const br=s=>(s.match(/\[(.*?)\]/)||[,''])[1];
const famGame=()=>sh(FAM).slice(0,10).map(f=>{const tw=f[4].slice(1);const right=br(tw[Math.floor(Math.random()*tw.length)]);const others=sh(FAM.filter(x=>x!==f)).slice(0,3).map(x=>br(x[4][1]));const o=sh([right,...others]);
  return{p:`<div class="ko">${f[4][0].replace('[','<u><b>').replace(']','</b></u>')}</div><p class="mini">Which piece means the same as the underlined part?</p>`,o,a:o.indexOf(right),yes:`Family ${f[0]}: ${f[1]} (${f[2]} · ${f[3]})`,no:`Family job: ${f[2]} (${f[3]})`,after:`fam_${FAM.indexOf(f)}`}});
U.push({id:'g34',ch:1,q:'읽기 3–4번',e:'👯',ko:'유사 문법',en:'Grammar twins',facts:['2 questions','2점 each','Q4 can be harder'],
 eli5:`<p>👯 Some grammar pieces are <b>twins</b>: they look different but do the same job. One is underlined; you find its twin.</p><p>The book gives you <b>40 twin families</b>. Learn the families and this question becomes a matching game.</p>`,
 mock:`<p><b>3.</b> 동생은 차를 <u>타기만 하면</u> 멀미를 한다.</p><p>① 탈 만해서 &nbsp; ② 타는 탓에 &nbsp; ③ 탈 때마다 &nbsp; ④ 타는 동안</p>`,
 recipe:[['🧠','Know 3급 grammar’s job and meaning.'],['🔧','Look at the underlined grammar’s <b>job</b> (기능) first: guess? reason? condition? Find the option with the same job.'],['💡','No option with the same job? Then look for the same <b>meaning</b>.']],
 steps:[{k:'recipe'},
  {k:'walk',items:co([
   {id:'g34w1',src:'60회 읽기 3번',q:R_Q34,text:'동생은 차를 <u>타기만 하면</u> 멀미를 한다.',o:['탈 만해서','타는 탓에','탈 때마다','타는 동안'],a:2,why:'-기만 하면 = every single time A happens, B happens → -(으)ㄹ 때마다.',trap:['-(으)ㄹ 만하다 = worth doing.','-는 탓에 = because of (blame).','✅ every time = -(으)ㄹ 때마다','-는 동안 = during.']},
   {id:'g34w2',src:'60회 읽기 4번',q:R_Q34,text:'이 컴퓨터는 낡아서 <u>수리해 봐야</u> 오래 쓰기 어렵다.',o:['수리해 보니까','수리하는 대로','수리하는 바람에','수리한다고 해도'],a:3,why:'-아/어 봐야 here = “even if you do it, no use” → -(ㄴ/는)다고 해도 (even if).',trap:['-아/어 보니까 = I tried and found out.','-는 대로 = as soon as / just as.','-는 바람에 = because (unexpected).','✅ even if = -(ㄴ/는)다고 해도']}],
   ['🔧 What’s the underlined grammar’s job?','🔎 Find the option with the same job.','💡 No match? Then match the meaning.'])},
  {k:'rank',title:'👯 The book’s 40 twin families (pp.21–25). Each card: the main grammar, its job, and its twins.',rk:'fam',n:10,ask:'These are twins. Which family?',
   data:()=>FAM.map(f=>[f[1],'👯',f[2]+' · '+f[3],f[4].slice(1).map(br).join(', ')]),
   say:i=>[FAM[i][4][0].replace(/[\[\]]/g,''),FAM[i][4].slice(1).map(s=>s.replace(/[\[\]]/g,'')).join(' ')]},
  {k:'game',intro:'👯 Twin hunt! A real sentence, one underlined piece. Find its twin.',g:{type:'quiz',goal:'Tap the twin of the underlined grammar.',items:famGame(),pass:8}},
  {k:'prac',items:[
   {id:'g34p1',q:R_Q34,text:'친구를 만나러 <u>가는 길에</u> 꽃을 샀다.',o:['가는 김에','가는 도중에','가는 대로','가는 바람에'],a:1,why:'-는 길에 = on the way (while going) → -는 도중에.'},
   {id:'g34p2',q:R_Q34,text:'너무 피곤해서 일찍 <u>잘 수밖에 없었다</u>.',o:['자야만 했다','잘 뻔했다','잘 리가 없었다','자는 척했다'],a:0,why:'-(으)ㄹ 수밖에 없다 = no other choice → -아/어야만 했다.'},
   {id:'g34p3',q:R_Q34,text:'지금 <u>출발해 봤자</u> 기차를 탈 수 없을 것이다.',o:['출발하는 대신','출발하나 마나','출발하는 김에','출발한 덕분에'],a:1,why:'-아/어 봤자 = it’s useless even if you do → -(으)나 마나.'},
   {id:'g34p4',q:R_Q34,text:'그 사람은 내 질문을 듣고도 아무것도 <u>모르는 척했다</u>.',o:['모르는 체했다','모를 뻔했다','모를 리가 없었다','모르기 마련이었다'],a:0,why:'-는 척하다 = pretend → -는 체하다.'},
   {id:'g34p5',q:R_Q34,text:'꾸준히 노력하면 실력이 <u>늘기 마련이다</u>.',o:['느는 법이다','늘 뻔했다','늘 리가 없다','느는 척한다'],a:0,why:'-기 마련이다 = naturally bound to → -는 법이다.'}]}],
 recap:['Underlined grammar → find its JOB first.','Same job = twin. No twin? Match the meaning.','Learn the 40 families: 추측, 정도, 당위, 유일, 포함…']});

/* ===== Ch1-3..6 읽기 5–8 광고 ===== */
const adRecipe=[['🔎','Find the <b>nouns</b> and <b>verbs</b> in the ad fast.'],['🎯','Pick the option that those words point to.'],['📚','Learn the book’s Ranking lists: the same clue words come back every year.']];
U.push({id:'ad5',ch:1,q:'읽기 5번',e:'🛍️',ko:'제품 광고',en:'Product ads',facts:['1 question','2점','Ranking 50 products'],
 eli5:`<p>🛍️ A tiny ad that never says what it sells. You’re a detective: it only drops <b>clues</b> (“bubbles… soft skin…” → 비누!).</p>`,
 mock:`<p><b>5.</b> 몸에 좋은 영양소가 가득~ 매일 아침 신선함을 마셔요.</p><p>① 과자 &nbsp; ② 안경 &nbsp; ③ 우유 &nbsp; ④ 신발</p>`,
 recipe:adRecipe,
 steps:[{k:'recipe'},
  {k:'walk',items:co([{id:'ad5w1',src:'60회 읽기 5번',q:R_Q58,text:'몸에 좋은 영양소가 가득~\n매일 아침 신선함을 마셔요.',o:['과자','안경','우유','신발'],a:2,why:'Clues: 몸에 좋다, 영양소, 마시다 → something you drink that’s healthy = 우유.',trap:['과자 is eaten, not drunk.','안경 has nothing to do with nutrients.','✅ 우유 = milk','신발 = shoes.']}],['🔎 Circle the nouns: 영양소.','🔎 Circle the verbs: 마셔요.','🎯 What do you drink every morning that’s full of nutrients?'])},
  {k:'link',intro:'📙 All 50 products and their clue words, with a room for each group, live in the ad-words journeys:',links:[['vocab','📙 광고 단어 50: product-ad rooms']]},
  {k:'prac',items:[
   {id:'ad5p1',q:R_Q58,text:'손에 쏙 들어오는 가벼운 크기!\n언제 어디서나 음악을 즐기세요.',o:['우산','이어폰','냉장고','침대'],a:1,why:'음악을 즐기다 + small and light → earphones.'},
   {id:'ad5p2',q:R_Q58,text:'부드러운 거품으로 깨끗하게~\n피부가 촉촉해집니다.',o:['비누','치약','화장지','세제'],a:0,why:'거품 + 피부 → soap (치약 is for teeth, 세제 for clothes).'},
   {id:'ad5p3',q:R_Q58,text:'비가 와도 걱정 없어요!\n가볍게 접어서 가방 속에 쏙~',o:['모자','우산','수건','지갑'],a:1,why:'비 + 접다 (fold) → umbrella.'}]}],
 recap:['Nouns + verbs = clues.','The ad never names the product.','Ranking 50 → 📙 광고 단어.']});

U.push({id:'ad6',ch:1,q:'읽기 6번',e:'🏪',ko:'업소 광고',en:'Shop & place ads',facts:['1 question','2점','Ranking 40 places'],
 eli5:`<p>🏪 Same detective game, but the ad is for a <b>place</b>: a laundromat, a bank, a dentist… The clue words tell you where you are.</p>`,
 mock:`<p><b>6.</b> 큰 이불도 깨끗하게 / 세탁부터 건조까지 한 번에 해결!</p><p>① 우체국 &nbsp; ② 여행사 &nbsp; ③ 편의점 &nbsp; ④ 빨래방</p>`,
 recipe:adRecipe,
 steps:[{k:'recipe'},
  {k:'walk',items:co([{id:'ad6w1',src:'60회 읽기 6번',q:R_Q58,text:'큰 이불도 깨끗하게\n세탁부터 건조까지 한 번에 해결!',o:['우체국','여행사','편의점','빨래방'],a:3,why:'Clues: 이불, 깨끗하게, 세탁, 건조 → a place that washes and dries = 빨래방.',trap:['우체국 = post office.','여행사 = travel agency.','편의점 = convenience store.','✅ 빨래방 = laundromat']}],['🔎 Nouns: 이불, 세탁, 건조.','🎯 Where do you wash AND dry a big blanket?'])},
  {k:'rank',title:'🏪 업소 광고 Ranking 40 (p.31–33): each place + its ad clue words.',rk:'pl',data:()=>window.PLACES||[],ask:'Which place is this ad for?'},
  {k:'prac',items:[
   {id:'ad6p1',q:R_Q58,text:'아픈 이, 더 이상 참지 마세요!\n편안하게 치료해 드립니다.',o:['약국','치과','안과','미용실'],a:1,why:'이 (tooth) + 치료 → dentist.'},
   {id:'ad6p2',q:R_Q58,text:'작은 돈도 차곡차곡 모으면\n든든한 내일이 됩니다.',o:['은행','시장','서점','식당'],a:0,why:'돈을 모으다 + 내일 (future) → bank (a 은행 clue word in the Ranking).'},
   {id:'ad6p3',q:R_Q58,text:'싱싱한 채소와 과일을\n농장에서 바로 식탁까지!',o:['꽃집','채소 가게','옷 가게','가구점'],a:1,why:'채소, 과일, 싱싱하다 → vegetable shop.'}]}],
 recap:['Ad 6 = a PLACE.','Clue words point to what happens there.','Ranking 40 places.']});

U.push({id:'ad7',ch:1,q:'읽기 7번',e:'📣',ko:'공익 광고',en:'Public-service ads',facts:['1 question','2점','Ranking 20 campaigns'],
 eli5:`<p>📣 An ad that sells nothing. It asks everyone to be good: save energy, don’t start fires, help neighbors. Which campaign is it?</p>`,
 mock:`<p><b>7.</b> 등산할 때 담배와 라이터는 두고 가세요. 작은 실천이 아름다운 산을 지킵니다.</p><p>① 건강 관리 &nbsp; ② 전기 절약 &nbsp; ③ 화재 예방 &nbsp; ④ 교통 안전</p>`,
 recipe:adRecipe,
 steps:[{k:'recipe'},
  {k:'walk',items:co([{id:'ad7w1',src:'60회 읽기 7번',q:R_Q58,text:'등산할 때 담배와 라이터는 두고 가세요.\n작은 실천이 아름다운 산을 지킵니다.',o:['건강 관리','전기 절약','화재 예방','교통 안전'],a:2,why:'Clues: 담배, 라이터, 산을 지키다 → don’t start a fire in the mountains = 화재 예방.',trap:['담배 could fool you into 건강, but 라이터 + 산을 지키다 = fire.','Nothing about electricity.','✅ fire prevention','Nothing about traffic.']}],['🔎 Nouns: 담배, 라이터, 산.','🎯 What bad thing can a lighter cause on a mountain?'])},
  {k:'rank',title:'📣 공익 광고 Ranking 20 (p.35): groups 공동체 · 환경 · 절약 · 안전 · 건강 · 공공생활.',rk:'pu',data:()=>window.PUBLIC||[],ask:'Which campaign?'},
  {k:'prac',items:[
   {id:'ad7p1',q:R_Q58,text:'쓰지 않는 플러그는 뽑아 주세요.\n작은 습관이 에너지를 지킵니다.',o:['전기 절약','봉사 활동','언어 예절','교통 안전'],a:0,why:'플러그, 에너지 → saving electricity.'},
   {id:'ad7p2',q:R_Q58,text:'따뜻한 한마디가 상대방의 하루를 바꿉니다.\n바르고 고운 말을 사용합시다.',o:['환경 보호','언어 예절','건강 관리','자원 절약'],a:1,why:'한마디, 바르고 고운 말 → language etiquette.'},
   {id:'ad7p3',q:R_Q58,text:'한 번 쓰고 버리는 컵 대신\n나만의 컵을 사용해 보세요.',o:['일회용품 줄이기','화재 예방','전기 절약','이웃 사랑'],a:0,why:'한 번 쓰다 + 버리다 → reduce disposables.'}]}],
 recap:['Ad 7 = a campaign, not a product.','Watch for trick clues (담배 ≠ always 건강).','Ranking 20.']});

U.push({id:'ad8',ch:1,q:'읽기 8번',e:'📋',ko:'광고의 상세 설명',en:'What part of the ad?',facts:['1 question','2점','Ranking 20 labels'],
 eli5:`<p>📋 Now the text is a small <b>notice</b>: rules, steps, how to apply… You name the <b>kind</b> of information: 주의 사항? 사용 방법? 교환 안내?</p>`,
 mock:`<p><b>8.</b> • 검사 전날 밤 9시 이후에는 아무것도 드시면 안 됩니다. • 정확한 검사를 위해 음주를 피하십시오.</p><p>① 상품 안내 &nbsp; ② 주의 사항 &nbsp; ③ 사용 순서 &nbsp; ④ 장소 문의</p>`,
 recipe:adRecipe,
 steps:[{k:'recipe'},
  {k:'walk',items:co([{id:'ad8w1',src:'60회 읽기 8번',q:R_Q58,text:'• 검사 전날 밤 9시 이후에는 아무것도 드시면 안 됩니다.\n• 정확한 검사를 위해 음주를 피하십시오.',o:['상품 안내','주의 사항','사용 순서','장소 문의'],a:1,why:'-(으)면 안 됩니다, 피하십시오 = don’t do this → warnings = 주의 사항.',trap:['No product.','✅ things to be careful about','No step 1, step 2.','No question about a place.']}],['🔎 Look at the endings: -면 안 됩니다, 피하십시오.','🎯 “Don’t do X” = which label?'])},
  {k:'rank',title:'📋 상세 설명 Ranking 20 (p.39–40): each label + the words that appear with it.',rk:'de',data:()=>window.DETAIL||[],ask:'Which label do these words go with?'},
  {k:'prac',items:[
   {id:'ad8p1',q:R_Q58,text:'• 구입 후 7일 이내에 영수증을 가지고 오십시오.\n• 사용한 제품은 바꿀 수 없습니다.',o:['교환 안내','모집 안내','관람 안내','행사 안내'],a:0,why:'영수증, 바꾸다 (exchange) → 교환 안내.'},
   {id:'ad8p2',q:R_Q58,text:'① 전원 버튼을 누르십시오.\n② 원하는 메뉴를 선택하십시오.',o:['주의 사항','사용 순서','장소 문의','신청 방법'],a:1,why:'① ② steps for a machine → 사용 순서.'},
   {id:'ad8p3',q:R_Q58,text:'• 공연 중에는 사진 촬영을 할 수 없습니다.\n• 음식물은 가지고 들어올 수 없습니다.',o:['관람 안내','교환 안내','제품 소개','수업 안내'],a:0,why:'공연, 촬영 금지, 음식물 → rules for watching a show = 관람 안내.'}]}],
 recap:['Ad 8 = name the TYPE of info.','Endings tell you: -면 안 됩니다 → 주의 사항; ①② → 순서.','Ranking 20.']});

/* ===== Ch2-1 듣기 1–2 ===== */
const C2=window.CH2||{};
U.push({id:'l12',ch:2,q:'듣기 1–2번',e:'🖼️',ko:'알맞은 그림',en:'Pick the picture',facts:['2 questions','2점 each','PLACE is everything'],
 eli5:`<p>🖼️ You hear a short talk and pick the picture. The secret: <b>where</b> are they? Look at the 4 pictures <b>before</b> the audio starts.</p><p>Type A: four <b>different places</b> → which place? Type B: the <b>same place</b> four times → what are the man and woman doing?</p>`,
 recipe:[['👀','Look at the pictures BEFORE the audio. Different places or the same place?'],['📍','Different places → listen for WHERE (분실물 센터? 백화점?).'],['🙋','Same place → listen for WHAT each person does.']],
 steps:[{k:'recipe',rq:[['I should wait for the audio before looking at the pictures.',false,'No! Preview the pictures first: that tells you what to listen for.'],['If all 4 pictures show the same place, I listen for the actions.',true,'Yes, then the place won’t help you.']]},
  {k:'walk',items:co([
   {id:'l12w1',src:'60회 듣기 1번',q:L_Q12,lines:[['여','무엇을 도와 드릴까요?'],['남','이 지갑, 누가 잃어버린 것 같아요. 이 앞에 있었어요.'],['여','네, 이쪽으로 주세요.']],pics:1,o:['🏢👛 분실물 센터 – 지갑을 맡긴다','🏢✍️ 분실물 센터 – 연락처를 쓴다','🏬🚶 백화점 매장 – 매장에 간다','🏬👛 백화점 매장 – 지갑을 고른다'],a:0,sig:[1,2],why:'Different places (type A). He found a wallet someone lost and hands it over (이쪽으로 주세요) → lost-and-found, giving the wallet.',trap:['✅ handing in the wallet','Right place, wrong action: nobody writes contact info.','Wrong place.','Wrong place: he isn’t shopping.']},
   {id:'l12w2',src:'60회 듣기 2번',q:L_Q12,lines:[['남','수미야, 괜찮아? 많이 아프겠다.'],['여','응, 다리가 아파서 못 일어나겠어.'],['남','그래? 내가 도와줄 테니까 천천히 일어나 봐.']],pics:1,o:['🏃🏃‍♀️ 함께 뛴다','🤢🧑 남자는 배가 아프다','🦵🤝 여자는 다리가 아프다','🤸🤸 함께 준비 운동을 한다'],a:2,sig:[1,2],why:'Same place (type B: a sports field). She can’t get up because her leg hurts; he helps her up.',trap:['They aren’t running now.','It’s HER, and her LEG.','✅ her leg hurts, he helps','No warm-up.']}],
   ['👀 Preview: same place or different places?','👂 Listen for the place or the action.','🎯 Pick.'])},
  {k:'rank',title:'📍 듣기 1–2 Ranking 40 (p.44–46): places + what people talk about there.',rk:'c2p',data:()=>C2.places||[],ask:'Where are these people?'},
  {k:'prac',items:[
   {id:'l12p1',q:L_Q12,lines:[['남','이 책, 다음 주까지 빌릴 수 있어요?'],['여','네, 학생증 주시겠어요?'],['남','여기 있습니다.']],pics:1,o:['📚🪪 도서관 – 책을 빌린다','📚💳 서점 – 책을 산다','🏫✏️ 교실 – 공부한다','🏦🪪 은행 – 통장을 만든다'],a:0,why:'빌리다 (borrow) + 학생증 → library.'},
   {id:'l12p2',q:L_Q12,lines:[['여','이 바지 좀 입어 봐도 돼요?'],['남','네, 탈의실은 저쪽에 있습니다.'],['여','감사합니다.']],pics:1,o:['👖🛒 옷 가게 – 바지를 계산한다','👖🚪 옷 가게 – 입어 보러 간다','🧺👖 세탁소 – 바지를 맡긴다','🏠👖 집 – 옷을 정리한다'],a:1,why:'Same shop, different actions: she asks to try them on and goes to the fitting room.'},
   {id:'l12p3',q:L_Q12,lines:[['남','환자분, 어디가 불편하세요?'],['여','어제부터 목이 아프고 열이 나요.'],['남','그럼 입을 크게 벌려 보세요.']],pics:1,o:['💊🧑‍⚕️ 약국 – 약을 산다','🏥🩺 병원 – 진찰을 받는다','🦷🪥 치과 – 이를 닦는다','🏨🛏️ 호텔 – 방을 예약한다'],a:1,why:'목이 아프다, 열, 입을 벌리다 → a doctor examining her.'},
   {id:'l12p4',q:L_Q12,lines:[['여','민수 씨, 이 상자 좀 같이 들어 줄래요?'],['남','네, 어디로 옮길까요?'],['여','저기 창고로요.']],pics:1,o:['📦🧑‍🤝‍🧑 함께 상자를 든다','📦✂️ 상자를 연다','📦📮 상자를 부친다','📦🛒 상자를 산다'],a:0,why:'같이 들어 줄래요? + 옮기다 → carrying the box together.'}]}],
 recap:['Preview the 4 pictures first.','Different places → listen for WHERE.','Same place → listen for WHO does WHAT.']});

/* ===== Ch2-2 듣기 4–8 ===== */
U.push({id:'l48',ch:2,q:'듣기 4–8번',e:'💬',ko:'이어질 말',en:'What comes next?',facts:['5 questions','2점 each','회사·학교 always appear'],
 eli5:`<p>💬 You hear two lines of a conversation. Then it stops. What’s the <b>next thing</b> the person would say?</p><p>Pretend you’re in the conversation: if someone said that to YOU, what would you answer?</p>`,
 recipe:[['📍','Think: where are they? (회사, 학교, 집, 식당…)'],['🙋','Daily talk: imagine YOU are the other person. How would you reply?'],['🎯','The right reply answers the LAST line (a question → an answer; bad news → comfort).']],
 steps:[{k:'recipe'},
  {k:'walk',items:co((C2.past48||[]).map(x=>({id:'p48_'+x.n,src:`60회 듣기 ${x.n}번`,q:L_Q48,lines:x.lines,o:x.o,a:x.a,why:x.why,sig:[x.lines.length-1]})),['📍 Where are they?','👂 What does the LAST line ask or say?','🎯 Pick the reply that fits it.'])},
  {k:'rank',title:'💬 듣기 4–8 Ranking 20 (p.50–51): places + topics.',rk:'c2t',data:()=>C2.topics||[],ask:'Where would this talk happen?'},
  {k:'prac',items:[
   {id:'l48p1',q:L_Q48,lines:[['여','민수 씨, 회의 자료 다 준비했어요?'],['남','아직요. 복사만 하면 돼요.']],o:['그럼 회의를 취소할게요.','그럼 빨리 복사해 주세요.','자료를 벌써 다 읽었어요.','회의는 어제 끝났어요.'],a:1,why:'He only needs to copy → natural boss reply: “then copy it quickly.”'},
   {id:'l48p2',q:L_Q48,lines:[['남','이번 주말에 같이 등산 갈래요?'],['여','미안해요. 주말에 친구 결혼식이 있어요.']],o:['그럼 다음에 같이 가요.','결혼식이 정말 재미있었어요.','저도 등산을 좋아해요.','주말에 비가 왔어요.'],a:0,why:'She can’t go → “then next time.”'},
   {id:'l48p3',q:L_Q48,lines:[['여','저, 여기 주문한 음식이 아직 안 나왔는데요.'],['남','죄송합니다. 손님이 많아서 조금 늦어지고 있습니다.']],o:['음식이 너무 맛있어요.','그럼 얼마나 더 기다려야 해요?','계산은 카드로 할게요.','다음에 또 올게요.'],a:1,why:'He says it’s late → the customer asks how much longer.'},
   {id:'l48p4',q:L_Q48,lines:[['남','수미 씨, 시험 결과 나왔어요?'],['여','네, 생각보다 점수가 잘 나왔어요.']],o:['다음에는 꼭 붙을 거예요.','축하해요. 열심히 공부하더니 잘됐네요.','시험이 언제예요?','점수가 안 나와서 걱정이에요.'],a:1,why:'Good news → congratulate.'},
   {id:'l48p5',q:L_Q48,lines:[['여','이 가방 좀 들어 줄 수 있어요? 너무 무거워서요.'],['남','그럼요. 어디까지 가세요?']],o:['저 버스 정류장까지만 부탁해요.','가방이 너무 비싸요.','저는 가방이 없어요.','어제 가방을 샀어요.'],a:0,why:'He asks WHERE → she answers with a place.'}]}],
 recap:['Find the place.','Answer the LAST line.','Be the other person: what would you say?']});

/* ===== Ch2-3 듣기 9–12 ===== */
U.push({id:'l912',ch:2,q:'듣기 9–12번',e:'🏃',ko:'이어서 할 행동',en:'What will she do next?',facts:['4 questions','2점 each','회사 always appears'],
 eli5:`<p>🏃 A 4-line conversation. Question: what will the <b>woman</b> (sometimes the man!) do <b>right after</b> it ends?</p><p>The answer hides in one line: the man’s <b>request</b> (“please do X”) or the woman’s <b>plan</b> (“I’ll do X”). The book’s 7 patterns tell you which line.</p>`,
 recipe:[['🔍','Check who the question asks about: 여자 or 남자!'],['📍','Think where they are.'],['🧭','Use the 7 patterns to find the line with the request or plan.'],['⚠️','Options often list things they ALREADY did or will do LATER. You want the NEXT action.']],
 steps:[{k:'recipe',rq:[['The question always asks about the woman.',false,'Usually, but not always. Check every time.'],['If she says “네, 알겠습니다” after his request, she will do what he asked.',true,'Yes: his request line + her 네 = her next action.']]},
  {k:'rank',title:'🧭 The book’s 7 patterns (p.64–66): which line holds the answer.',rk:'pat',quiz:false,data:()=>(C2.patterns||[]).map(p=>[p[1],'🧭',p[3],p[2]])},
  {k:'walk',items:co((C2.past912||[]).map(x=>({id:'p912_'+x.n,src:`60회 듣기 ${x.n}번`,q:L_Q912,lines:x.lines,o:x.o,a:x.a,why:x.why,sig:[x.key]})),['👤 Who: 여자 or 남자?','🧭 Which pattern? Find the request or plan line.','🎯 Pick the NEXT action.'])},
  {k:'game',intro:'🙏 or 📝? Request lines (he asks her) vs. plan lines (she will). The book lists both (p.66).',g:{type:'sort',goal:'Is this a REQUEST to someone, or the speaker’s own PLAN?',bins:['🙏 Request','📝 Plan'],items:[...(C2.requests||[]).map(r=>[r,'',0,'A request: asking someone else to do it.']),...(C2.plans||[]).slice(0,6).map(r=>[r,'',1,'A plan: the speaker will do it.'])]}},
  {k:'prac',items:[
   {id:'l912p1',q:L_Q912,lines:[['남','수미 씨, 내일 회의 시간이 바뀐 거 알아요?'],['여','아니요, 몰랐어요. 몇 시로 바뀌었어요?'],['남','세 시로요. 다른 팀에도 좀 알려 주세요.'],['여','네, 지금 바로 연락할게요.']],o:['회의에 들어간다.','다른 팀에 연락한다.','회의 시간을 바꾼다.','회의 자료를 만든다.'],a:1,sig:[2,3],why:'His request (line 3) + her plan (line 4): contact the other team.'},
   {id:'l912p2',q:L_Q912,lines:[['여','손님, 이 신발은 지금 이 사이즈밖에 없습니다.'],['남','그래요? 한 사이즈 큰 건 언제 들어와요?'],['여','다음 주에 들어옵니다. 연락처를 남겨 주시면 알려 드릴게요.'],['남','네, 여기 제 전화번호예요.']],o:['신발을 신어 본다.','다른 신발을 찾는다.','남자의 연락처를 적는다.','신발을 포장한다.'],a:2,sig:[2,3],why:'She asks for his number; he gives it → she writes it down next.'},
   {id:'l912p3',q:L_Q912,lines:[['남','이 프린터가 또 안 되네요.'],['여','종이가 걸린 거 아니에요? 제가 한번 볼게요.'],['남','고마워요. 저는 서비스 센터에 전화해 볼게요.'],['여','네, 그럼 저는 종이부터 꺼내 볼게요.']],o:['서비스 센터에 전화한다.','프린터에서 종이를 꺼낸다.','새 프린터를 산다.','서류를 복사한다.'],a:1,sig:[3],why:'The MAN calls the service center; the WOMAN takes out the paper. Check who the question asks about!'},
   {id:'l912p4',q:L_Q912,lines:[['여','과장님, 신입 사원 교육 자료 보셨어요?'],['남','네, 잘 만들었더라고요. 그런데 사진을 몇 장 더 넣으면 좋겠어요.'],['여','알겠습니다. 어떤 사진을 넣을까요?'],['남','지난번 행사 사진이요. 그걸 넣고 다시 보여 주세요.']],o:['행사를 준비한다.','신입 사원을 교육한다.','자료에 사진을 넣는다.','과장님께 사진을 찍어 드린다.'],a:2,sig:[3],why:'Pattern: his request comes last (넣고 다시 보여 주세요) → she adds the photos first.'}]}],
 recap:['Check 여자 or 남자 every time.','Request line + 네 = her next action.','Not what they already did, not what comes much later: the NEXT thing.']});
})();
