/* Ramp data: X5 question phrases (exact TOPIK wording, from A2.STEM) and X8 glue cards. */
window.RAMPQ=[
 ['다음 대화를 잘 듣고 이어질 수 있는 말을 고르십시오.','Listen carefully to the conversation and choose what could be said next.','이어질 = could come next'],
 ['다음 대화를 잘 듣고 여자가 이어서 할 행동으로 알맞은 것을 고르십시오.','Listen and choose what the woman will do next.','이어서 할 행동 = the next action'],
 ['다음을 듣고 내용과 일치하는 것을 고르십시오.','Listen and choose the statement that matches what you heard.','일치하는 것 = the one that matches'],
 ['다음을 듣고 알맞은 그림을 고르십시오.','Listen and choose the matching picture.','그림 = picture'],
 ['다음을 듣고 남자의 중심 생각을 고르십시오.','Listen and choose the man’s main idea.','중심 생각 = main idea'],
 ['들은 내용으로 맞는 것을 고르십시오.','Choose the statement that is correct, based on what you heard.','맞는 것 = the correct one'],
 ['남자가 말하는 의도로 알맞은 것을 고르십시오.','Choose why the man is saying this (his intention).','의도 = intention'],
 ['여자는 무엇을 하고 있는지 고르십시오.','Choose what the woman is doing.','하고 있는지 = what (she) is doing'],
 ['남자는 누구인지 맞는 것을 고르십시오.','Choose who the man is.','누구인지 = who (he) is'],
 ['( )에 들어갈 가장 알맞은 것을 고르십시오.','Choose the best answer for the blank ( ).','들어갈 = that goes in'],
 ['밑줄 친 부분과 의미가 비슷한 것을 고르십시오.','Choose the option closest in meaning to the underlined part.','밑줄 친 = underlined · 비슷한 = similar'],
 ['다음은 무엇에 대한 글인지 고르십시오.','Choose what the text is about.','무엇에 대한 = about what'],
 ['다음 글의 내용과 같은 것을 고르십시오.','Choose the statement that matches the text.','같은 것 = the same one'],
 ['다음을 순서대로 맞게 배열한 것을 고르십시오.','Choose the option that puts the sentences in the right order.','순서대로 = in order · 배열한 = arranged'],
 ['위 글의 중심 생각을 고르십시오.','Choose the main idea of the text above.','위 글 = the text above']];
/* [form, meaning, example, example English] in order of usefulness; at most 3 a day on days 1–4 */
window.RAMPGLUE=[
 ['은/는','topic marker: “as for…”, what the sentence is about','저는 학생이에요.','I am a student. (As for me, I’m a student.)'],
 ['이/가','subject marker: who or what does it','비가 와요.','It’s raining. (Rain comes.)'],
 ['을/를','object marker: the thing the action is done to','커피를 마셔요.','I drink coffee.'],
 ['에','to / at (a place you go or are) · at (a time)','학교에 가요.','I go to school.'],
 ['에서','at / in: the place where an action happens','집에서 공부해요.','I study at home.'],
 ['도','also, too','저도 가요.','I’m going too.'],
 ['하고','and / with (between nouns)','친구하고 밥을 먹어요.','I eat with a friend.'],
 ['의','’s (possessive): “of”','친구의 가방이에요.','It’s my friend’s bag.'],
 ['-아/어요','polite everyday ending (present)','지금 가요.','I’m going now.'],
 ['-았/었-','past tense','어제 영화를 봤어요.','I watched a movie yesterday.'],
 ['-고','and (joins two actions or facts)','밥을 먹고 커피를 마셔요.','I eat and then drink coffee.'],
 ['-(으)ㄹ 거예요','will / going to (future, plan)','내일 친구를 만날 거예요.','I’m going to meet a friend tomorrow.']];
/* word-by-word chips for the 15 instruction sentences (RAMPQ order), written by the linguist critic: [chunk as written, dictionary form or '', gloss] */
window.RAMPQB=(()=>{
const NX=['다음','','next, following'],NXO=['다음을','다음','the following (object)'],
DH=['대화를','대화','the conversation (object)'],JAL=['잘','','well, carefully'],
DG=['듣고','듣다','listen, and then'],AL=['알맞은','알맞다','suitable, right'],
GO=['것을','것','the one (object)'],GR=['고르십시오.','고르다','please choose (formal)'],
NJ=['남자는','남자','the man (topic)'],MN=['맞는','맞다','correct, right'],
JS=['중심 생각을','중심 생각','main idea (object)'],GL=['글의','글',"the text's"],
NY=['내용과','내용','with the content'];
return [
[NX,DH,JAL,DG,['이어질','이어지다','that will come next'],['수 있는','-(으)ㄹ 수 있다','that can'],['말을','말','words, a line (object)'],GR],
[NX,DH,JAL,DG,['여자가','여자','the woman (subject)'],['이어서','','next, right after'],['할','하다','will do'],['행동으로','행동','as the action'],AL,GO,GR],
[NXO,DG,NY,['일치하는','일치하다','that matches'],GO,GR],
[NXO,DG,AL,['그림을','그림','the picture (object)'],GR],
[NXO,DG,['남자의','남자',"the man's"],JS,GR],
[['들은','듣다','that you heard'],['내용으로','내용','based on the content'],MN,GO,GR],
[['남자가','남자','the man (subject)'],['말하는','말하다','says, is saying'],['의도로','의도','as the intention'],AL,GO,GR],
[['여자는','여자','the woman (topic)'],['무엇을','무엇','what (object)'],['하고 있는지','-고 있다','what (she) is doing'],GR],
[NJ,['누구인지','누구','who (he) is'],MN,GO,GR],
[['( )에','','in the blank ( )'],['들어갈','들어가다','that will go in'],['가장','','most'],AL,GO,GR],
[['밑줄','','underline'],['친','치다','drawn (밑줄 치다 = underline)'],['부분과','부분','with the part'],['의미가','의미','the meaning (subject)'],['비슷한','비슷하다','similar'],GO,GR],
[['다음은','다음','the following (topic)'],['무엇에','무엇','what'],['대한','대하다','about (에 대한)'],['글인지','글','what kind of text'],GR],
[NX,GL,NY,['같은','같다','the same'],GO,GR],
[NXO,['순서대로','순서','in order'],['맞게','맞다','correctly'],['배열한','배열하다','arranged'],GO,GR],
[['위','','above'],GL,JS,GR]
];})();
/* 15 instruction sentences as ≤6 meaningful chunks: [chunk as written, plain-English gloss]. Word-level detail comes from RAMPQB. */
window.RAMPQG=[
[['다음 대화를','the following conversation'],['잘 듣고','listen carefully, and'],['이어질 수 있는 말을','what could be said next'],['고르십시오.','please choose']],
[['다음 대화를','the following conversation'],['잘 듣고','listen carefully, and'],['여자가 이어서 할 행동으로','as what the woman will do next'],['알맞은 것을','the right one'],['고르십시오.','please choose']],
[['다음을 듣고','listen to the following, and'],['내용과 일치하는 것을','the one that matches the content'],['고르십시오.','please choose']],
[['다음을 듣고','listen to the following, and'],['알맞은 그림을','the right picture'],['고르십시오.','please choose']],
[['다음을 듣고','listen to the following, and'],['남자의 중심 생각을',"the man's main idea"],['고르십시오.','please choose']],
[['들은 내용으로','based on what you heard'],['맞는 것을','the correct one'],['고르십시오.','please choose']],
[['남자가 말하는 의도로','as why the man is saying it'],['알맞은 것을','the right one'],['고르십시오.','please choose']],
[['여자는','the woman'],['무엇을 하고 있는지','what (she) is doing'],['고르십시오.','please choose']],
[['남자는 누구인지','who the man is'],['맞는 것을','the correct one'],['고르십시오.','please choose']],
[['( )에 들어갈','that goes in the blank ( )'],['가장 알맞은 것을','the most suitable one'],['고르십시오.','please choose']],
[['밑줄 친 부분과','with the underlined part'],['의미가 비슷한 것을','the one with a similar meaning'],['고르십시오.','please choose']],
[['다음은','the following (text)'],['무엇에 대한 글인지','what the text is about'],['고르십시오.','please choose']],
[['다음 글의 내용과','with the content of the following text'],['같은 것을','the one that is the same'],['고르십시오.','please choose']],
[['다음을','the following'],['순서대로 맞게 배열한 것을','the one arranged in the right order'],['고르십시오.','please choose']],
[['위 글의','of the text above'],['중심 생각을','the main idea'],['고르십시오.','please choose']]];
/* H7: one clear emoji per concrete noun (linguist-checked; homographs and look-alikes removed) */
window.WEMO={"우산": "☂️", "커피": "☕", "밥": "🍚", "빵": "🍞", "우유": "🥛", "버스": "🚌", "지하철": "🚇", "기차": "🚆", "자전거": "🚲", "집": "🏠", "학교": "🏫", "병원": "🏥", "은행": "🏦", "편의점": "🏪", "책": "📕", "가방": "👜", "모자": "🧢", "옷": "👕", "안경": "👓", "시계": "⌚", "휴대폰": "📱", "컴퓨터": "🖥️", "카메라": "📷", "텔레비전": "📺", "돈": "💵", "카드": "💳", "선물": "🎁", "꽃": "🌼", "나무": "🌳", "산": "⛰️", "고양이": "🐱", "강아지": "🐶", "물고기": "🐟", "계란": "🥚", "주스": "🧃", "영화": "🎬", "음악": "🎵", "피아노": "🎹", "축구": "⚽", "수영": "🏊", "의자": "🪑", "침대": "🛏️", "문": "🚪", "의사": "🧑‍⚕️", "경찰": "👮", "선생님": "🧑‍🏫", "학생": "🧑‍🎓", "아기": "👶", "할머니": "👵", "가족": "👪", "호텔": "🏨", "식당": "🍽️", "백화점": "🏬", "그림": "🖼️", "신문": "📰", "상자": "📦", "휴지": "🧻", "비누": "🧼", "칼": "🔪", "결혼식": "💒", "엘리베이터": "🛗", "바나나": "🍌", "도시락": "🍱", "손": "✋", "발": "🦶", "귀": "👂", "자동차": "🚗", "트럭": "🚚", "배터리": "🔋", "이메일": "📧", "지갑": "👛", "아이": "🧒", "남자": "👨", "여자": "👩", "화장실": "🚻", "주차장": "🅿️"};
/* H2b: what each instruction's question looks like on the real paper (TOPIK II, checked against the 64th paper layout). Latin + icons only. */
window.RAMPQPV=[
 {lab:'Session 1 · Listening · Q4–8',row:['🎧 2 short lines','❓ the next line','①②③④']},
 {lab:'Session 1 · Listening · Q9–12',row:['🎧 short talk','👩 the woman','➡️ her next action','①②③④']},
 {lab:'Session 1 · Listening · Q13–16',row:['🎧 talk or announcement','✅ the sentence that matches','①②③④']},
 {lab:'Session 1 · Listening · Q1–3',row:['🎧 short talk','🖼 4 pictures or graphs','pick one']},
 {lab:'Session 1 · Listening · Q17–20',row:['🎧 talk','👨 the man','💡 his main idea','①②③④']},
 {lab:'Session 1 · Listening · Q21 on',row:['▶ one recording','2 questions [21~22]','✅ the correct statement','①②③④']},
 {lab:'Session 1 · Listening · Q21 on',row:['▶ one recording','2 questions','👨 the man','🎯 why he says it','①②③④']},
 {lab:'Session 1 · Listening · Q21 on',row:['▶ one recording','2 questions','👩 the woman','🏃 what she is doing','①②③④']},
 {lab:'Session 1 · Listening · Q21 on',row:['▶ one recording','2 questions','👨 the man','🪪 who he is','①②③④']},
 {lab:'Session 2 · Reading · Q1–2, Q16–18',row:['📄 sentence or paragraph with ( )','①②③④ fill the blank']},
 {lab:'Session 2 · Reading · Q3–4',row:['📄 sentence, one part underlined','≈ same meaning','①②③④']},
 {lab:'Session 2 · Reading · Q5–8',row:['📄 ad or notice box','🏷 what it is about','①②③④']},
 {lab:'Session 2 · Reading · Q9–12',row:['📄 notice, graph or article','✅ the same content','①②③④']},
 {lab:'Session 2 · Reading · Q13–15',row:['📄 4 sentences, mixed up','↕ the right order','①②③④']},
 {lab:'Session 2 · Reading · Q19 on',row:['📄 text above ↑','2 questions','💡 its main idea','①②③④']}];
/* H2c: days (plan day index) on which each sentence is first taught; all Q1–20 sentences by day 3, Q21+ in week 2 */
window.RAMPQSCHED={0:[3,0,1],1:[2,4,9,10],2:[11,12,13],7:[5],8:[6],9:[7],10:[8],11:[14]};
