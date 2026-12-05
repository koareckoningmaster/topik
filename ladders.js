// 🪜 Ladders: for each unit, sentences that start tiny and grow ONE piece at a time up to real test level.
// Also: hook = the one thing to remember; eli5 = super-simple explanation (replaces the unit's old one).
// Loaded after all unit data. Adds a {k:'ladder'} step right after 👀 Meet.
(()=>{
const W=typeof window!=='undefined'?window:global.window;
const LAD=W.LADDERS=W.LADDERS||{};

/* ===== 3급 듣기 13: two friends talking ===== */
LAD.l13={hook:'Make two boxes in your head: 👨 box and 👩 box. Put every fact in the right box. The wrong answers move a fact into the WRONG box.',
eli5:`<p><b>What is this question?</b> Two people talk. Then you pick the sentence that is <b>true</b>.</p>
<p><b>What is the trick?</b> The wrong answers are almost true. They change ONE small thing:</p>
<ul><li>👨➡️👩 the <b>person</b> (he did it → “she did it”)</li><li>📅 the <b>time</b> (yesterday → “tomorrow”)</li><li>✅➡️❌ yes and no (he went → “he didn’t go”)</li></ul>
<p><b>Your job:</b> listen, and keep each fact with the right person.</p>`,
title:'From one tiny sentence to a real test question, one piece at a time.',
rungs:[
 {ko:'비가 와요.',en:'It’s raining.',hl:'비',nw:'비 = rain. 와요 = comes. In Korean, rain “comes”.',q:{p:'What is happening?',o:['It’s raining.','It’s snowing.'],a:0,why:'비 = rain.'}},
 {ko:'어제 비가 왔어요.',en:'It rained yesterday.',hl:['어제','왔어요'],nw:'어제 = yesterday. 와요 → <b>왔어요</b> = came (past).',q:{p:'When did it rain?',o:['Yesterday','Today'],a:0,why:'어제 = yesterday.'}},
 {ko:'어제 비가 와서 집에 있었어요.',en:'It rained yesterday, so I stayed home.',hl:'와서',nw:'-아서/어서 = “so”. First part = the reason, second part = what happened.',q:{p:'Why did I stay home?',o:['Because it rained.','Because I was sick.'],a:0,why:'와서 = (it) came, so…'}},
 {lines:[['여','어제 뭐 했어요?'],['남','비가 와서 집에 있었어요.']],en:'👩 What did you do yesterday? 👨 It rained, so I stayed home.',hl:'뭐 했어요',nw:'Now two people. 👩 asks, 👨 answers. The fact “stayed home” goes in the 👨 box.',q:{p:'Who stayed home?',o:['👨 The man','👩 The woman'],a:0,why:'He answered “I stayed home”: 👨 box.'}},
 {lines:[['여','어제 뭐 했어요?'],['남','비가 와서 집에 있었어요.']],tag:'test-style answers',en:'Same talk. Now the answers are written like on the test.',hl:'있었어요',nw:'Test answers use the <b>-다</b> form: 있었어요 → <b>있었다</b>. Same meaning, different ending.',q:{p:'Which is true? (test style)',o:['남자는 어제 집에 있었다.','여자는 어제 집에 있었다.'],a:0,why:'남자 = man. The woman only asked. The “여자는…” answer moved the fact into the 👩 box: that’s the trap!'}},
 {lines:[['여','민수 씨, 어제 등산 잘 다녀왔어요?'],['남','아니요, 비가 와서 못 갔어요. 집에서 영화를 봤어요.'],['여','아쉽네요. 그럼 다음 주에 같이 갈래요?']],tag:'real test level',en:'👩 Minsu, did you have a good hike yesterday? 👨 No, it rained so I couldn’t go. I watched a movie at home. 👩 What a shame. Then shall we go together next week?',hl:['못 갔어요','영화를 봤어요','다음 주'],nw:'This is real test size. Fill your boxes: 👨 = didn’t go hiking, watched a movie. 👩 = wants to go next week.',q:{p:'들은 내용과 같은 것을 고르십시오.',o:['남자는 어제 등산을 했다.','남자는 어제 집에서 영화를 봤다.','여자는 어제 영화를 봤다.','두 사람은 어제 같이 등산을 갔다.'],a:1,why:'👨 box: movie at home ✅. “등산을 했다” flips yes/no, “여자는…” moves the fact to 👩, “두 사람은…” adds something never said.'}}]};

/* ===== 4급 듣기 21–22: work talk, main thought ===== */
LAD.k2122={hook:'The main thought = what the person says they THINK. Listen for: -(으)ㄴ 것 같아요 · -다고 생각해요 · -는 게 좋겠어요 · and whatever comes after -지만 (but).',
eli5:`<p><b>What is this question?</b> Two people at work talk about a plan. <b>Q21</b> asks: what does ONE of them <b>think</b>? <b>Q22</b> asks: which fact is true?</p>
<p><b>How do I find what someone thinks?</b> People in Korean put their opinion inside special endings, like “I think…”, “it would be better to…”. Learn these endings and you can find the answer.</p>
<p><b>Your job:</b> 1) check if the question asks about 남자 (man) or 여자 (woman). 2) listen for that person’s “I think” sentence.</p>`,
title:'Build an opinion sentence piece by piece.',
rungs:[
 {ko:'좋아요.',en:'It’s good.',hl:'좋아요',nw:'좋다 = good.',q:{p:'좋아요 means…',o:['It’s good.','It’s bad.'],a:0}},
 {ko:'이게 더 좋아요.',en:'This one is better.',hl:'더',nw:'더 = more. 더 좋아요 = better.',q:{p:'더 좋아요 means…',o:['better','the best'],a:0}},
 {ko:'이게 더 좋은 것 같아요.',en:'I think this one is better.',hl:'좋은 것 같아요',nw:'<b>-(으)ㄴ 것 같아요</b> = “I think / it seems”. 🚨 Opinion alarm #1!',q:{p:'Is this a fact or an opinion?',o:['An opinion (I think…)','A fact'],a:0,why:'것 같아요 = I think → opinion.'}},
 {ko:'좀 비싸지만 이게 더 좋은 것 같아요.',en:'It’s a bit expensive, but I think this one is better.',hl:'비싸지만',nw:'<b>-지만</b> = but. The part AFTER 지만 is what the person really thinks. 🚨 Opinion alarm #2!',q:{p:'What does the speaker really think?',o:['This one is better.','It’s too expensive, so don’t buy it.'],a:0,why:'After 지만 → this one is better.'}},
 {ko:'좀 비싸지만 오래 쓸 수 있으니까 좋은 걸 사는 게 낫다고 생각해요.',en:'It’s a bit expensive, but since you can use it for a long time, I think it’s better to buy a good one.',hl:['있으니까','낫다고 생각해요'],nw:'<b>-(으)니까</b> = because (the reason). <b>-다고 생각해요</b> = “I think that…” 🚨 the clearest opinion alarm.',q:{p:'What is the reason?',o:['You can use it for a long time.','It’s on sale.'],a:0,why:'오래 쓸 수 있으니까 = because you can use it for a long time.'}},
 {lines:[['여','과장님, 이번 노트북은 싼 걸로 살까요?'],['남','글쎄요. 좀 비싸도 오래 쓸 수 있는 좋은 걸 사는 게 낫다고 생각해요. 싼 건 금방 고장 나서 또 사야 하잖아요.'],['여','네, 그럼 좋은 걸로 알아보겠습니다.']],tag:'real test level',en:'👩 Manager, shall we buy cheap laptops this time? 👨 Hmm. I think it’s better to buy good ones that last, even if a bit expensive. Cheap ones break quickly and we have to buy again. 👩 OK, then I’ll look for good ones.',hl:['낫다고 생각해요','잖아요'],nw:'Real test size. Q21 asks the MAN’s thought, so find his “I think” sentence.',q:{p:'남자의 중심 생각으로 가장 알맞은 것을 고르십시오.',o:['좀 비싸도 좋은 물건을 사는 것이 낫다.','노트북은 싼 것을 사야 한다.','노트북은 자주 바꾸는 것이 좋다.','새 노트북은 필요 없다.'],a:0,why:'-는 게 낫다고 생각해요 = his opinion. “싼 것을 사야 한다” is only what the woman asked about.'}}]};

/* ===== 5급 듣기 31–32: debate ===== */
LAD.v3132={hook:'In a debate, people say “yes, …but…”. Their REAL opinion always comes after 하지만 / -지만. The “yes” part is just being polite.',
eli5:`<p><b>What is this question?</b> Two people argue (a debate) about a rule or a social problem. <b>Q31:</b> what does the man (or woman) think? <b>Q32:</b> what is his attitude, how does he talk (he disagrees? he worries? he points out a problem?).</p>
<p><b>The big trick:</b> polite Koreans first say something nice about the other side (“Of course that’s true…”), THEN say “but…”, and THEN say what they really think.</p>
<p><b>Your job:</b> wait for the 하지만 / -지만. Write down what comes after it.</p>`,
title:'From “I agree” to a real debate, one piece at a time.',
rungs:[
 {ko:'찬성해요.',en:'I agree. (I’m for it.)',hl:'찬성',nw:'찬성 = for it, agree.',q:{p:'찬성해요 means…',o:['I’m for it.','I’m against it.'],a:0}},
 {ko:'저는 반대해요.',en:'I’m against it.',hl:'반대',nw:'반대 = against. 찬성 ↔ 반대 is the biggest pair in debates.',q:{p:'반대해요 means…',o:['I’m against it.','I’m for it.'],a:0}},
 {ko:'그 의견도 이해하지만 저는 반대합니다.',en:'I understand that opinion too, but I’m against it.',hl:'이해하지만',nw:'<b>이해하지만</b> = “I understand, but…”. Polite first, real opinion after 지만.',q:{p:'So is the speaker for or against?',o:['Against','For'],a:0,why:'After 지만 → 반대합니다.'}},
 {ko:'물론 좋은 점도 있습니다. 하지만 문제가 더 많다고 봅니다.',en:'Of course there are good points too. But I think there are more problems.',hl:['물론','하지만','다고 봅니다'],nw:'<b>물론 …</b> = “of course …” (the polite part). <b>-다고 봅니다</b> = “I think that…” (formal, used in debates).',q:{p:'What does the speaker really think?',o:['There are more problems.','It has good points, so do it.'],a:0,why:'Real opinion comes after 하지만.'}},
 {lines:[['여','학교에서 휴대폰 사용을 완전히 금지해야 합니다.'],['남','물론 수업 시간에 휴대폰은 문제가 됩니다. 하지만 완전히 금지하기보다 사용 규칙을 만드는 게 좋다고 봅니다.']],tag:'real test level',en:'👩 Phone use at school must be completely banned. 👨 Of course phones are a problem in class. But I think making rules for using them is better than banning them completely.',hl:['물론','하지만','좋다고 봅니다'],nw:'<b>-기보다</b> = “rather than”. Now find his real opinion after 하지만.',q:{p:'남자의 생각으로 가장 알맞은 것을 고르십시오.',o:['휴대폰 사용 규칙을 만드는 것이 좋다.','학교에서 휴대폰을 완전히 금지해야 한다.','수업 시간에는 휴대폰을 써도 된다.','휴대폰은 문제가 되지 않는다.'],a:0,why:'After 하지만: rules are better. “완전히 금지해야 한다” is HER opinion.'}},
 {lines:[['여','학교에서 휴대폰 사용을 완전히 금지해야 합니다.'],['남','물론 수업 시간에 휴대폰은 문제가 됩니다. 하지만 완전히 금지하기보다 사용 규칙을 만드는 게 좋다고 봅니다.']],tag:'Q32: attitude',en:'Same debate. Now: HOW does he talk?',hl:'물론',nw:'Q32 asks his attitude. He agrees with a small part (물론 = “sure, phones in class are a problem”) but says no to the ban.',q:{p:'남자의 태도로 가장 알맞은 것을 고르십시오.',o:['상대의 의견을 일부 인정하면서 다른 방법을 제시하고 있다.','상대의 의견에 전적으로 동의하고 있다.','휴대폰의 위험성을 경고하고 있다.','학생들의 행동을 비판하고 있다.'],a:0,why:'물론 = admits part of her view (일부 인정) + rules instead (다른 방법 제시).'}}]};

/* ===== 6급 읽기 42–43: novel, feelings ===== */
LAD.y4243={hook:'Novels never say “I was sad”. They show an ACTION. Read what happened just before + the action → then name the feeling.',
eli5:`<p><b>What is this question?</b> You read a piece of a Korean novel. One sentence is <u>underlined</u>. <b>Q42:</b> how does the character feel in that sentence? <b>Q43:</b> which fact is true?</p>
<p><b>The trick:</b> in novels, the writer doesn’t say “I felt happy”. They show it: “tears came out”, “I looked at the sky for a long time”. You have to guess the feeling from the action.</p>
<p><b>Your job:</b> read the sentence BEFORE the underline (what happened?) and the underline (what did the person do?). Then pick the feeling word.</p>`,
title:'From “I’m happy” to a real novel sentence.',
rungs:[
 {ko:'기뻤다.',en:'I was happy.',hl:'기뻤다',nw:'Novels use the <b>-다</b> form: 기뻐요 → 기뻤다 (was happy).',q:{p:'기뻤다 means…',o:['I was happy.','I was angry.'],a:0}},
 {ko:'선생님이 칭찬해 주셔서 기뻤다.',en:'The teacher praised me, so I was happy.',hl:'칭찬해 주셔서',nw:'Now we know WHY: 칭찬 = praise. -아/어서 = so.',q:{p:'Why was I happy?',o:['The teacher praised me.','I got a present.'],a:0}},
 {ko:'선생님이 내 마음을 알아주셔서 눈물이 났다.',en:'The teacher understood how I felt, so tears came out.',hl:'눈물이 났다',nw:'No feeling word now! Only an ACTION: 눈물이 났다 = tears came out. You must guess the feeling.',q:{p:'How does “I” feel?',o:['Deeply moved (감동)','Bored (지루함)'],a:0,why:'Someone understood me → tears = deeply moved.'}},
 {ko:'처음으로 누군가 나를 이해해 주었다. 가슴이 뭉클했다.',en:'For the first time, someone understood me. I felt a lump in my throat.',hl:'뭉클했다',nw:'<b>뭉클하다</b> = a warm lump in your chest (deeply touched). A TOPIK favourite.',q:{p:'뭉클하다 is a…',o:['warm, touched feeling','scary feeling'],a:0}},
 {ko:'나를 이렇게 이해해 준 사람이 또 있으랴.',en:'Could there be anyone else who understood me like this? (= Nobody ever did.)',hl:'있으랴',nw:'<b>-(으)랴</b> = an old “Could there be…?” It really means “NO, never”. It makes the feeling stronger.',q:{p:'있으랴 really means…',o:['No, there is nobody else.','Yes, there are many people.'],a:0,why:'A question that means “never” = very strong feeling.'}},
 {ko:'나는 시험을 또 망쳤다. 그런데 선생님은 나를 혼내지 않고 “많이 힘들었지?” 하고 물으셨다. <u>나는 고개를 숙인 채 한참 동안 아무 말도 하지 못했다.</u>',en:'I failed the test again. But the teacher didn’t scold me; she asked, “It was really hard, wasn’t it?” I kept my head down and couldn’t say anything for a long time.',tag:'real test level',hl:['혼내지 않고','고개를 숙인 채'],nw:'Before the underline: she was kind instead of angry (혼내지 않고 = without scolding). The underline: -(으)ㄴ 채 = “while still …” → head still down, no words. Put them together → the feeling.',q:{p:'밑줄 친 부분에 나타난 ‘나’의 심정으로 알맞은 것을 고르십시오.',o:['감동스럽다','억울하다','지루하다','자랑스럽다'],a:0,why:'Kind words when he expected anger + head down, no words = deeply moved. 억울하다 (unfair) needs someone blaming him wrongly.'}}]};

/* attach to units */
const attach=list=>{for(const u of list||[]){const L=LAD[u.id];if(!L||u._lad)continue;u._lad=1;if(L.hook)u.hook=L.hook;if(L.eli5)u.eli5=L.eli5;u.steps.unshift({k:'ladder',title:L.title,rungs:L.rungs,hook:L.hook})}};
W.LADDERS_ATTACH=()=>{for(const k of ['L3U','L4U','L5U','L6U'])attach(W[k])};
W.LADDERS_ATTACH();
})();
