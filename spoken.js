// 🗣️ Spoken endings card: the five endings TOPIK listening audio uses all the time but rarely teaches.
// Each entry = one ending, 4 rungs (tiny → longer → 2 turns → 4-turn TOPIK style). Option 0 is correct (the app shuffles).
// Audio names: rung with ko → `${id}_L${rungIndex}`; rung with lines → `${id}_L${rungIndex}_${lineIndex}`; quiz → `${id}_${lineIndex}`.
(()=>{
window.SPOKEN=[
{id:'sp1',g:'-잖아요',
 kid:'“You know this too, right?” -잖아요 = a reason we BOTH already know. It is never news. (Exception: “저기, 있잖아요…” at the START = “Hey, you know what?”, a way to get attention before news.)',
 tip:'TOPIK listening: the -잖아요 sentence is usually the speaker’s REASON or proof (“…, you know”). In 중심 생각 questions (17–21) the opinion sits right next to it. If a speaker says -잖아요, the listener already knew it, so an option saying the listener just found out is a trap.',
 hook:'잖아요 = “You KNOW!” 👉 Picture yourself tapping a friend’s arm: “Come on, you know this.” Shared knowledge only.',
 rungs:[
 {ko:'오늘 일요일이잖아요.',tag:'tiny',en:'It’s Sunday today, you know.',hl:'일요일이잖아요',nw:'<b>-잖아요</b> = “…, you know.” The speaker thinks you ALREADY know it’s Sunday.',q:{p:'Why does the speaker say 일요일이잖아요?',o:['To remind you of something you both already know','To tell you brand-new news','To ask whether today is Sunday','To say they wish it were Sunday'],a:0,why:'-잖아요 = shared knowledge: “you know this too”. It is not news and not a question.'}},
 {ko:'택시 말고 지하철 타요. 이 시간에는 길이 많이 막히잖아요.',tag:'+ a suggestion',en:'Let’s take the subway, not a taxi. The roads are really jammed at this hour, you know.',hl:['지하철 타요','막히잖아요'],nw:'Suggestion first, then <b>-잖아요</b> = the reason. A reason you both know makes the suggestion hard to say no to.',q:{p:'What job does 막히잖아요 do in this sentence?',o:['It gives the reason for taking the subway, as a fact both people know','It reports a traffic jam the speaker just heard about on the news','It asks whether the road is jammed','It suggests leaving later'],a:0,why:'Suggestion (지하철 타요) + shared reason (막히잖아요). Fresh news would be 막힌대요 (“I hear it’s jammed”), not -잖아요.'}},
 {lines:[['여','왜 우산을 가져가요? 지금 맑은데요.'],['남','오후에 비 온다고 했잖아요.']],tag:'2 turns',en:'👩 Why are you taking an umbrella? It’s sunny now. 👨 They said it would rain in the afternoon, remember?',hl:'했잖아요',nw:'<b>-다고 했잖아요</b> = “(they) said …, remember?” He reminds her of something she also heard.',q:{p:'What does the man mean by his answer?',o:['“You heard the forecast too, remember?”','“I just found out it will rain, and you don’t know yet.”','“Will it rain this afternoon?”','“I hope it rains this afternoon.”'],a:0,why:'He expects her to know the forecast → -잖아요. ⚠️ Nuance: -잖아요 can sound a little pushy (“come on, you know”), so it suits friends and equals. Don’t use it to give your boss NEW information.'}},
 {lines:[['여','민수 씨, 이번 주말에 같이 등산 갈래요?'],['남','가고 싶은데 이번 주는 안 될 것 같아요.'],['여','왜요? 무슨 일 있어요?'],['남','다음 주 월요일에 시험이 있잖아요. 수미 씨도 보는 시험이요.']],tag:'TOPIK style',en:'👩 Minsu, want to go hiking together this weekend? 👨 I’d like to, but I don’t think I can this week. 👩 Why? Is something going on? 👨 There’s an exam next Monday, remember? The one you’re taking too.',hl:['안 될 것 같아요','있잖아요'],nw:'The REASON for “no” comes with <b>-잖아요</b>: he thinks she should know, because she is taking the same exam.',q:{p:'Why does the man use 있잖아요 for his reason?',o:['He expects her to know about the exam, because she is taking it too','He is telling her about the exam for the first time','He is asking her whether there is an exam','He wants her to cancel her hiking plan'],a:0,why:'“수미 씨도 보는 시험이요” = she takes it too → she knows → -잖아요. If it were new to her, he would say 시험이 있거든요.'}}
 ]},

{id:'sp2',g:'-거든요',
 kid:'“Here’s why.” -거든요 = a reason or background the listener doesn’t know, or isn’t thinking of right now.',
 tip:'TOPIK listening: -거든요 is a reason flag. The sentence BEFORE it is usually a choice, a refusal or an opinion, and the -거든요 part is WHY. In 일치 questions, the -거든요 line often holds the fact behind the right answer.',
 hook:'잖아요 = you know. 거든요 = NOW you know. 🎁 -거든요 hands the listener a new piece of information.',
 rungs:[
 {ko:'저 오늘 좀 바쁘거든요.',tag:'tiny',en:'I’m a bit busy today, you see.',hl:'바쁘거든요',nw:'<b>-거든요</b> = “…, you see.” A reason the listener didn’t know.',q:{p:'Why does the speaker add -거든요?',o:['To give a reason the listener didn’t know','To remind the listener of something they both know','To ask if the listener is busy','To promise to be busy later'],a:0,why:'-거든요 hands over NEW background. Shared background would be 바쁘잖아요.'}},
 {ko:'오늘은 일찍 퇴근할게요. 아이가 아프거든요.',tag:'+ the action',en:'I’ll leave work early today. My child is sick, you see.',hl:['퇴근할게요','아프거든요'],nw:'Action first (퇴근할게요), reason after with <b>-거든요</b>. Spoken Korean often puts the reason LAST.',q:{p:'What does 아프거든요 explain?',o:['Why the speaker is leaving work early','Why the child got sick','Why the listener should go home','When the speaker will come back'],a:0,why:'-거든요 explains the sentence before it: leaving early ← the child is sick.'}},
 {lines:[['여','커피 한잔 할래요?'],['남','저는 괜찮아요. 요즘 밤에 잠이 잘 안 오거든요.']],tag:'2 turns',en:'👩 Want a cup of coffee? 👨 I’m fine, thanks. I can’t sleep well at night these days, you see.',hl:'안 오거든요',nw:'A polite “no” + <b>-거든요</b> = a soft refusal with a reason.',q:{p:'Why does the man end his answer with -거든요?',o:['To explain his refusal with something she didn’t know','To remind her that she knows he can’t sleep','To ask her why she can’t sleep','To complain that her coffee is bad'],a:0,why:'She didn’t know about his sleep → new reason → -거든요. If she already knew, he would say 안 오잖아요.'}},
 {lines:[['남','수미 씨, 점심 같이 먹을래요?'],['여','미안해요. 오늘도 도시락을 싸 왔어요.'],['남','요즘 계속 도시락이네요.'],['여','다음 달에 여행을 가거든요. 그래서 돈을 좀 모으고 있어요.']],tag:'TOPIK style',en:'👨 Sumi, want to have lunch together? 👩 Sorry. I brought a packed lunch again today. 👨 You’ve been bringing lunch a lot lately. 👩 I’m going on a trip next month, you see. So I’m saving some money.',hl:['가거든요','그래서'],nw:'<b>-거든요</b> + 그래서 = background → result. TOPIK loves this pair: first the reason, then 그래서 what she does.',q:{p:'Why does the woman use 가거든요?',o:['To give him new background: a trip next month is why she is saving','To remind him of a trip he already knows about','To invite him on her trip','To say she has just come back from a trip'],a:0,why:'He didn’t know (요즘 계속 도시락이네요 = he’s curious) → she explains with -거든요, then 그래서 = saving money. Option 2 would need -잖아요.'}}
 ]},

{id:'sp3',g:'-더라고요',
 kid:'“I saw it / felt it myself back then, and I’m telling you now.” -더라고요 = a report from your own experience.',
 tip:'TOPIK listening: -더라고요 means the speaker really experienced it. Options like “남자는 그곳에 가 본 적이 있다” come from these lines. ⚠️ It is for things you NOTICED (people, places, your own feelings, a surprise about yourself), not for your own planned actions: ✗ 제가 어제 공부하더라고요.',
 hook:'더 = “I was there 📷”. -더라고요 = playing back a photo from your memory: what you SAW, what you FELT.',
 rungs:[
 {ko:'그 식당 정말 맛있더라고요.',tag:'tiny',en:'That restaurant was really good (I found out).',hl:'맛있더라고요',nw:'<b>-더라고요</b> = I experienced it myself and I’m reporting it.',q:{p:'What does -더라고요 tell us?',o:['The speaker ate there and is reporting what they found','The speaker only heard about it from a friend','The speaker is guessing it will be good','The speaker is asking if it is good'],a:0,why:'-더라고요 = first-hand. Hearsay would be 맛있대요; a guess would be 맛있을 거예요.'}},
 {ko:'어제 명동에 갔는데 사람이 정말 많더라고요.',tag:'+ where and when',en:'I went to Myeongdong yesterday, and there were so many people.',hl:['갔는데','많더라고요'],nw:'Look at the two verbs. 갔는데 = MY action (normal past). 많더라고요 = what I NOTICED there (-더라고요).',q:{p:'Why is it 갔는데 but 많더라고요?',o:['Going was the speaker’s own action; the crowd was something they noticed','Both are things a friend told the speaker','The crowd is a guess about tomorrow','Using -더라고요 twice would be too polite'],a:0,why:'Your own deliberate action → normal past (갔어요). What you observed → -더라고요. ✗ 제가 명동에 가더라고요 sounds like you watched yourself on CCTV.'}},
 {lines:[['남','새로 생긴 헬스장 가 봤어요?'],['여','네, 어제 가 봤는데 생각보다 좁더라고요.']],tag:'2 turns',en:'👨 Have you been to the new gym? 👩 Yes, I went yesterday, and it was smaller than I expected.',hl:['가 봤는데','좁더라고요'],nw:'생각보다 + <b>-더라고요</b> = “I found out it was … (not what I expected)”. A very common pair.',q:{p:'What does 좁더라고요 tell you?',o:['She went and found it smaller than she expected','Someone told her the gym is small','She hasn’t been yet but thinks it is small','She asked the gym to make the room smaller'],a:0,why:'가 봤는데 = she went; 좁더라고요 = what she noticed there. 생각보다 = it surprised her.'}},
 {lines:[['여','민수 씨, 요즘 아침마다 달리기를 한다면서요?'],['남','네, 처음엔 힘들었는데 해 보니까 몸이 가볍더라고요.'],['여','저도 해 볼까요? 아침에 일어나는 게 힘들어서요.'],['남','저도 그랬는데 일주일쯤 지나니까 저절로 눈이 떠지더라고요.']],tag:'TOPIK style',en:'👩 Minsu, I hear you go running every morning these days? 👨 Yes, it was hard at first, but once I tried it, my body felt lighter. 👩 Should I try too? Getting up in the morning is hard for me. 👨 Same for me, but after about a week, my eyes just opened on their own.',hl:['가볍더라고요','떠지더라고요'],nw:'He uses <b>-더라고요</b> about HIMSELF. That’s OK: a light body and eyes opening on their own HAPPENED to him, and he noticed them. His running (a choice) is 달리기를 해요, not -더라고요.',q:{p:'Why can the man use -더라고요 about himself here?',o:['He is reporting changes he noticed in his own body, not actions he chose','He is describing actions he planned and did on purpose','He is repeating what a doctor told him','He is guessing what will happen to the woman'],a:0,why:'-더라고요 is fine for your own perceptions and surprises: 몸이 가볍더라고요, 눈이 떠지더라고요 ✅. ✗ 제가 아침마다 달리더라고요 (your own deliberate action) sounds wrong.'}}
 ]},

{id:'sp4',g:'-던데요',
 kid:'“I noticed this… (so?)” -던데요 = what you saw before, left a bit open. Often a soft “Actually…” to disagree or to hint.',
 tip:'TOPIK listening: -던데요 often starts a polite disagreement (“Really? It looked fine to me…”) or a hint (“He looked tired…” = maybe help him). Ask: what does the speaker WANT by leaving it open? That is the 의도/태도 answer.',
 hook:'던데 = 더 (I saw it 📷) + -ㄴ데 (… and? 🤔). A photo from memory, with “…” at the end.',
 rungs:[
 {ko:'그 영화 재미있던데요.',tag:'tiny',en:'I found that movie fun, though.',hl:'재미있던데요',nw:'<b>-던데요</b> = my own past impression, said softly, leaving room for your reply.',q:{p:'What is the speaker doing with -던데요?',o:['Sharing their own past impression and leaving room for a reply','Reporting what a critic wrote','Predicting the movie will be fun','Asking if the movie is fun'],a:0,why:'더 = I saw it myself; -ㄴ데요 = left open (“…, though”). It invites the other person to respond.'}},
 {ko:'아까 보니까 민수 씨가 많이 피곤해 보이던데요.',tag:'+ a hint',en:'I saw Minsu earlier, and he looked really tired.',hl:['아까 보니까','보이던데요'],nw:'아까 보니까 = “when I saw (him) earlier”. <b>-던데요</b> leaves the hint unsaid: maybe someone should check on him.',q:{p:'Why does the speaker end with 보이던데요?',o:['To share what they saw and hint that something should be done','To say Minsu told them he was tired','To order Minsu to go home','To say the speaker is tired'],a:0,why:'First-hand observation (아까 보니까) + open ending = a hint. The real message is unspoken: “maybe let him rest.”'}},
 {lines:[['남','이 가방 너무 비싸지 않아요?'],['여','그래요? 백화점에서는 더 비싸던데요.']],tag:'2 turns',en:'👨 Isn’t this bag too expensive? 👩 Really? It was even more expensive at the department store.',hl:['그래요?','비싸던데요'],nw:'그래요? + <b>-던데요</b> = the classic soft disagreement: “Really? What I saw was different…”.',q:{p:'What does the woman mean by her answer?',o:['She gently disagrees, using a price she saw herself','She agrees the bag is too expensive','She heard the department-store price from a friend','She is asking the shop for a discount'],a:0,why:'She saw the department-store price herself (더) and uses it to push back softly: “so this isn’t that expensive.”'}},
 {lines:[['여','민수 씨, 회사 앞에 새로 생긴 식당 가 봤어요?'],['남','아니요, 별로 맛없을 것 같아서 안 갔어요.'],['여','그래요? 저는 어제 가 봤는데 음식이 꽤 괜찮던데요.'],['남','그래요? 그럼 오늘 점심에 한번 가 볼까요?']],tag:'TOPIK style',en:'👩 Minsu, have you been to the new restaurant in front of the office? 👨 No, I didn’t go because I thought it wouldn’t be very good. 👩 Really? I went yesterday, and the food was pretty good. 👨 Really? Then shall we try it for lunch today?',hl:['것 같아서','괜찮던데요'],nw:'He GUESSES (맛없을 것 같아서). She has EXPERIENCE (<b>-던데요</b>). Experience beats a guess, so he changes his mind.',q:{p:'Why does the woman use 괜찮던데요?',o:['She softly disagrees with his guess, based on what she tasted herself','She agrees with him that the food is bad','She is repeating a review she read online','She is asking him whether the food is good'],a:0,why:'괜찮던데요 = first-hand (she went yesterday) + open ending = a polite “Actually, it was good…”. That’s why he says 한번 가 볼까요?'}}
 ]},

{id:'sp5',g:'-(으)ㄹ 텐데(요)',
 kid:'“I bet it will be… (so be careful / let me help).” -(으)ㄹ 텐데 = a guess, usually with worry or care.',
 tip:'TOPIK listening: the guess is never the point; the ADVICE or WORRY behind it is. “추울 텐데요” = take a coat. Options with 걱정하고 있다 / 권하고 있다 / 제안하고 있다 often come from a -(으)ㄹ 텐데 line. ② Wish / regret: -(으)면 좋을 텐데 = “it would be nice if…” (a TOPIK wish signal): 시간이 있으면 좋을 텐데. Past regret: 미리 예약했으면 좋았을 텐데 = “I wish I had booked.”',
 hook:'텐데 = “I bet… then…?” 🔮 You look into the future, see a problem, and leave the advice hanging.',
 rungs:[
 {ko:'밖에 추울 텐데요.',tag:'tiny',en:'It’s probably cold outside.',hl:'추울 텐데요',nw:'<b>-(으)ㄹ 텐데요</b> = “It will probably be…” + an unspoken “so…”.',q:{p:'What does the speaker mean with 추울 텐데요?',o:['They guess it’s cold and hint you should dress warmly','They went out and found it cold','They’re saying it was cold yesterday','They’re asking whether it’s cold'],a:0,why:'A guess + hidden advice: “It’ll be cold… (wear a coat).” A first-hand report would be 춥더라고요.'}},
 {ko:'지금 출발하면 길이 많이 막힐 텐데 내일 가는 게 어때요?',tag:'+ a suggestion',en:'If we leave now, the roads will probably be really jammed. How about going tomorrow?',hl:['막힐 텐데','가는 게 어때요'],nw:'<b>-(으)ㄹ 텐데</b> in the MIDDLE of a sentence = a guessed reason → then the suggestion.',q:{p:'What does 막힐 텐데 do here?',o:['It gives a guessed reason for suggesting tomorrow','It reports a traffic jam the speaker saw earlier','It asks whether the roads are jammed','It promises the roads will be clear'],a:0,why:'Guess (막힐 텐데) → suggestion (내일 가는 게 어때요?). The jam hasn’t happened yet; it’s a prediction.'}},
 {lines:[['여','오늘 밤에 이 보고서를 다 쓰려고요.'],['남','혼자 하면 힘들 텐데 제가 좀 도와줄까요?']],tag:'2 turns',en:'👩 I’m going to finish this whole report tonight. 👨 That’ll probably be hard on your own. Shall I help a bit?',hl:['힘들 텐데','도와줄까요'],nw:'<b>-(으)ㄹ 텐데</b> + an offer = care for the other person: “It’ll be hard for you, so let me help.”',q:{p:'Why does the man say 힘들 텐데?',o:['He guesses it will be hard for her and offers help out of concern','He found the report hard himself yesterday','He is telling her the report is easy','He is asking her to write his report'],a:0,why:'힘들 텐데 = a worried guess about HER; then 도와줄까요? = the offer. His own past experience would be 힘들더라고요.'}},
 {lines:[['남','수미 씨, 오늘 등산 간다면서요?'],['여','네, 점심 먹고 출발하려고요.'],['남','그럼 내려올 때쯤 어두울 텐데요. 오후에는 비 소식도 있고요.'],['여','그래요? 그럼 내일 아침 일찍 가야겠네요.']],tag:'TOPIK style',en:'👨 Sumi, I hear you’re going hiking today? 👩 Yes, I’m planning to leave after lunch. 👨 Then it’ll probably be dark by the time you come down. And rain is forecast for the afternoon. 👩 Really? Then I should go early tomorrow morning.',hl:['어두울 텐데요','비 소식도 있고요'],nw:'He never says “don’t go”. <b>-(으)ㄹ 텐데요</b> does the work: a worried guess, and she changes her plan herself.',q:{p:'What is the man really doing with 어두울 텐데요?',o:['Warning her with a guess so she will rethink her plan','Reporting that it was dark when he hiked yesterday','Agreeing that the afternoon is a good time to go','Asking her what time it gets dark'],a:0,why:'Guess + worry = an indirect warning. It works: she answers 내일 아침 일찍 가야겠네요. In TOPIK words: 걱정하고 있다 / 다른 시간을 권하고 있다.'}}
 ]}
];

// 🎯 Mixed final quiz. catch = word-catch dictation after the answer: line k, word w as written, 4 sound-alike chips.
window.SPOKENQ=[
{id:'spq1',lines:[['남','왜 벌써 집에 가요? 아직 여덟 시밖에 안 됐어요.'],['여','내일 아침 일찍 출장 가잖아요. 짐도 아직 안 쌌어요.'],['남','아, 맞다. 부산 간다고 했죠?']],q:'Why does the woman mention her business trip the way she does?',o:['She expects the man to already know about it','She is telling him about the trip for the first time','She is inviting him to come on the trip','She is complaining that the trip was cancelled'],a:0,why:'-잖아요 = shared knowledge. And he proves it: “아, 맞다. 부산 간다고 했죠?” (Oh right, you said Busan).',catch:{k:1,w:'가잖아요',o:['가잖아요','가거든요','갔잖아요','가겠지요']}},
{id:'spq2',lines:[['여','민수 씨, 요즘 왜 버스 타고 다녀요?'],['남','차가 고장 났거든요. 이번 주말에 고칠 거예요.']],q:'Why does the man take the bus these days?',o:['His car broke down, which she didn’t know','He sold his car last month','He prefers buses to driving','She told him to take the bus'],a:0,why:'She asks 왜 (she doesn’t know) → he answers with new background: “차가 고장 났거든요.”',catch:{k:1,w:'났거든요',o:['났거든요','났잖아요','나거든요','났던데요']}},
{id:'spq3',lines:[['여','그 책 다 읽었어요? 좀 어렵다고 하던데요.'],['남','네, 처음엔 어려웠는데 읽다 보니까 재미있더라고요.']],q:'What does the man’s answer show?',o:['He discovered while reading that the book was fun','He decided in advance that he would enjoy it','A friend told him the book was fun','He expects the book to get fun later'],a:0,why:'Line 1: 어렵다고 하던데요 = -다고 하- + -던데요 = “I heard (people say) it’s hard.” What she experienced first-hand is the HEARING, so -던데요 still fits. 읽다 보니까 + -더라고요 = something he noticed along the way (“as I kept reading, I found…”). A plan or a guess would need other endings.',catch:{k:1,w:'재미있더라고요',o:['재미있더라고요','재미있다고요','재미없더라고요','재미있었다고요']}},
{id:'spq4',lines:[['남','이번 시험 정말 어려웠죠?'],['여','그래요? 저는 생각보다 쉽던데요.'],['남','정말요? 저는 시간이 모자랐어요.']],q:'How does the woman respond to the man?',o:['She gently disagrees, based on her own experience','She agrees that the test was hard','She says she heard the test was easy','She asks him about his score'],a:0,why:'그래요? + -던데요 = soft disagreement from first-hand experience. He reacts with 정말요?, so she did NOT agree.',catch:{k:1,w:'쉽던데요',o:['쉽던데요','쉬운데요','쉬웠는데요','쉽겠는데요']}},
{id:'spq5',lines:[['여','이 상자는 제가 혼자 옮길게요.'],['남','꽤 무거울 텐데요. 같이 들어요.']],q:'What does the man mean?',o:['He guesses the box is heavy and offers to help','He already lifted it and found it light','He wants her to carry it alone','He is asking how heavy it is'],a:0,why:'-(으)ㄹ 텐데요 = a worried guess, then the offer: “같이 들어요.”',catch:{k:1,w:'무거울',o:['무거울','무거운','무거웠을','무서울']}},
{id:'spq6',lines:[['남','수미 씨, 오늘 회식 안 가요?'],['여','네, 오늘은 일찍 들어가 봐야 해요.'],['남','무슨 일 있어요?'],['여','오늘이 어머니 생신이거든요. 지난주에 말씀드렸잖아요.']],q:'Which best describes what the woman does in her last turn?',o:['She explains the reason and reminds him she told him before','She just found out that today is her mother’s birthday','She invites him to her mother’s birthday dinner','She decides to go to the company dinner after all'],a:0,why:'Two endings, two jobs: -거든요 gives the reason he asked for (무슨 일 있어요?), and -잖아요 reminds him he was already told.',catch:{k:3,w:'생신이거든요',o:['생신이거든요','생신이잖아요','생신이던데요','생신일 텐데요']}},
{id:'spq7',lines:[['여','민수 씨, 주말에 새로 생긴 공원에 가 봤어요?'],['남','네, 가 봤는데 생각보다 넓더라고요.'],['여','그래요? 주차하기는 어떻던데요?'],['남','주차장이 작아서 좀 불편하던데요. 버스 타고 가세요.']],q:'What does the man recommend, and why?',o:['Taking the bus, because he found the parking lot small','Driving, because the park is big','Not going, because the park is crowded','Walking, because the bus is slow'],a:0,why:'He went (가 봤는데), so all his reports are first-hand (-더라고요 / -던데요): big park, small parking lot → “버스 타고 가세요.” Note 어떻던데요? = asking about HIS experience.',catch:{k:3,w:'불편하던데요',o:['불편하던데요','불편하더라고요','불편할 텐데요','편하던데요']}},
{id:'spq8',lines:[['남','내일 소풍 가는데 날씨가 어떨까요?'],['여','오후부터 비가 온다고 했잖아요.'],['남','그럼 아이들이 많이 실망할 텐데요.'],['여','실내에서 할 수 있는 놀이를 준비해 가요.']],q:'What is the man worried about?',o:['The children will probably be disappointed by the rain','He forgot to pack lunch','The woman doesn’t know about the rain','The picnic has already been cancelled'],a:0,why:'-(으)ㄹ 텐데요 = a worried guess about the children. The woman uses -잖아요, so she knows about the rain, and her answer (실내 놀이) means the picnic is still on.',catch:{k:2,w:'실망할',o:['실망할','실망한','실망했을','실망하실']}}
];

// English for every audio line (blurred until tapped), keyed like the audio names above.
window.SPOKEN_EN={
 sp1_L0:"It’s Sunday today, you know.",
 sp1_L1:"Let’s take the subway, not a taxi. The roads are really jammed at this hour, you know.",
 sp1_L2_0:"Why are you taking an umbrella? It’s sunny now.",
 sp1_L2_1:"They said it would rain in the afternoon, remember?",
 sp1_L3_0:"Minsu, want to go hiking together this weekend?",
 sp1_L3_1:"I’d like to, but I don’t think I can this week.",
 sp1_L3_2:"Why? Is something going on?",
 sp1_L3_3:"There’s an exam next Monday, remember? The one you’re taking too.",
 sp2_L0:"I’m a bit busy today, you see.",
 sp2_L1:"I’ll leave work early today. My child is sick, you see.",
 sp2_L2_0:"Want a cup of coffee?",
 sp2_L2_1:"I’m fine, thanks. I can’t sleep well at night these days, you see.",
 sp2_L3_0:"Sumi, want to have lunch together?",
 sp2_L3_1:"Sorry. I brought a packed lunch again today.",
 sp2_L3_2:"You’ve been bringing lunch a lot lately.",
 sp2_L3_3:"I’m going on a trip next month, you see. So I’m saving some money.",
 sp3_L0:"That restaurant was really good (I found out).",
 sp3_L1:"I went to Myeongdong yesterday, and there were so many people.",
 sp3_L2_0:"Have you been to the new gym?",
 sp3_L2_1:"Yes, I went yesterday, and it was smaller than I expected.",
 sp3_L3_0:"Minsu, I hear you go running every morning these days?",
 sp3_L3_1:"Yes, it was hard at first, but once I tried it, my body felt lighter.",
 sp3_L3_2:"Should I try too? Getting up in the morning is hard for me.",
 sp3_L3_3:"Same for me, but after about a week, my eyes just opened on their own.",
 sp4_L0:"I found that movie fun, though.",
 sp4_L1:"I saw Minsu earlier, and he looked really tired.",
 sp4_L2_0:"Isn’t this bag too expensive?",
 sp4_L2_1:"Really? It was even more expensive at the department store.",
 sp4_L3_0:"Minsu, have you been to the new restaurant in front of the office?",
 sp4_L3_1:"No, I didn’t go because I thought it wouldn’t be very good.",
 sp4_L3_2:"Really? I went yesterday, and the food was pretty good.",
 sp4_L3_3:"Really? Then shall we try it for lunch today?",
 sp5_L0:"It’s probably cold outside.",
 sp5_L1:"If we leave now, the roads will probably be really jammed. How about going tomorrow?",
 sp5_L2_0:"I’m going to finish this whole report tonight.",
 sp5_L2_1:"That’ll probably be hard on your own. Shall I help a bit?",
 sp5_L3_0:"Sumi, I hear you’re going hiking today?",
 sp5_L3_1:"Yes, I’m planning to leave after lunch.",
 sp5_L3_2:"Then it’ll probably be dark by the time you come down. And rain is forecast for the afternoon.",
 sp5_L3_3:"Really? Then I should go early tomorrow morning.",
 spq1_0:"Why are you going home already? It’s only eight o’clock.",
 spq1_1:"I’m going on a business trip early tomorrow morning, remember? I haven’t even packed yet.",
 spq1_2:"Oh, right. You said you’re going to Busan, didn’t you?",
 spq2_0:"Minsu, why are you taking the bus these days?",
 spq2_1:"My car broke down, you see. I’m going to get it fixed this weekend.",
 spq3_0:"Did you finish that book? I heard it’s a bit difficult.",
 spq3_1:"Yes, it was hard at first, but as I kept reading, I found it fun.",
 spq4_0:"This test was really hard, wasn’t it?",
 spq4_1:"Really? I found it easier than I expected.",
 spq4_2:"Seriously? I ran out of time.",
 spq5_0:"I’ll move this box by myself.",
 spq5_1:"It’s probably pretty heavy. Let’s lift it together.",
 spq6_0:"Sumi, aren’t you going to the company dinner tonight?",
 spq6_1:"No, I have to head home early today.",
 spq6_2:"Is something going on?",
 spq6_3:"Today is my mother’s birthday, you see. I told you last week, remember?",
 spq7_0:"Minsu, did you go to the new park this weekend?",
 spq7_1:"Yes, I went, and it was bigger than I expected.",
 spq7_2:"Really? How was the parking?",
 spq7_3:"The parking lot was small, so it was a bit inconvenient. Take the bus.",
 spq8_0:"We’re going on a picnic tomorrow. I wonder what the weather will be like.",
 spq8_1:"They said it’ll rain from the afternoon, remember?",
 spq8_2:"Then the kids will probably be really disappointed.",
 spq8_3:"Let’s bring games we can play indoors."
};
})();
