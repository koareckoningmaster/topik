// Per-card mini-games. Templates: timing(mid|after|instant|together|freeze), sort, rounds, match, keep, pump, spin, reveal
window.GM=[
/*1 다가*/{k:'timing',m:'mid',goal:"민수 is walking home 🏠. Tap <b>🏪 들러!</b> WHILE he's still walking, before he gets home.",btn:'🏪 들러!',ok:'집에 <b>가다가</b> 시장에 들렀어요! You switched in the MIDDLE ↪️. That\'s 다가.',late:"Too late, he's already home 🏠. Switching after you finish is 고 나서. 다가 = switch in the MIDDLE!"},
/*2 고 나서*/{k:'timing',m:'after',goal:"Tap <b>💻 일하기</b> until work is 100% done. THEN tap <b>🍻 친구 만나기</b>.",work:'💻 일하기',btn:'🍻 친구 만나기',ok:'<b>퇴근하고 나서</b> 친구들을 만났어요! 100% done ✅, then next.',early:"Work isn't finished! 고 나서 = only AFTER it's 100% done ✅."},
/*3 는데*/{k:'sort',goal:'Is each 는데 a "good… BUT bad" or a "so there I was, and…"?',bins:['⚖️ but (contrast)','🎬 sets the scene'],items:[
 ['이 옷은 <b>비싼데</b> 예뻐요','expensive … pretty',0,'Expensive 👎 but pretty 👍. Opposites → contrast.'],
 ['집에 <b>왔는데</b> 아무도 없었어요','came home … nobody there',1,'"I came home, and…" just sets the scene.'],
 ['키는 <b>큰데</b> 농구를 못해요','tall … bad at basketball',0,'Tall, but can\'t play. Surprise opposite → contrast.'],
 ['길을 <b>걷는데</b> 친구를 만났어요','walking … met a friend',1,'"I was walking, and…" sets the scene.'],
 ['한국어는 <b>어려운데</b> 재미있어요','hard … fun',0,'Hard 👎 but fun 👍 → contrast.'],
 ['백화점에 <b>갔는데</b> 세일 중이었어요','went to the store … a sale',1,'"I went, and look: a sale!" → scene.']]},
/*4 려고*/{k:'match',goal:'Match each GOAL 🎯 with what 민수 DOES for it.',pairs:[
 ['🏡 고향에 가다','🎫 표를 샀어요','고향에 <b>가려고</b> 표를 샀어요.'],
 ['💪 살을 빼다','🏃 운동해요','살을 <b>빼려고</b> 운동해요.'],
 ['🇰🇷 한국에서 일하다','📚 한국어를 공부해요','한국에서 <b>일하려고</b> 한국어를 공부해요.']]},
/*5 려면*/{k:'match',goal:'IF you want this 🔑 → you MUST do that. Match them!',pairs:[
 ['🚌 다음 버스를 타다','⏳ 30분 기다려야 해요','다음 버스를 <b>타려면</b> 30분 기다려야 해요.'],
 ['🏅 4급을 받다','📚 매일 공부해야 해요','4급을 <b>받으려면</b> 매일 공부해야 해요.'],
 ['🎬 그 영화를 보다','🎫 예매해야 해요','그 영화를 <b>보려면</b> 예매해야 해요.']]},
/*6 느라고*/{k:'sort',goal:'Who\'s to blame? Was 민수 BUSY doing it, or did it SUDDENLY happen?',bins:['🤹 busy doing it (느라고)','🌪️ sudden accident (바람에)'],items:[
 ['🎮 game → no homework','',0,'게임을 <b>하느라고</b> 숙제를 못 했어요. He chose to play.'],
 ['🚗💥 car broke → late','',1,'차가 고장 <b>나는 바람에</b> 늦었어요. Sudden accident!'],
 ['🧹 cleaning → missed a call','',0,'청소<b>하느라고</b> 전화를 못 받았어요.'],
 ['🌧️ sudden rain → wet clothes','',1,'비가 갑자기 <b>오는 바람에</b> 옷이 젖었어요. Rain isn\'t "busy doing" anything!'],
 ['📚 studying → no lunch','',0,'공부<b>하느라고</b> 점심을 못 먹었어요.'],
 ['⏰❌ alarm didn\'t ring → late','',1,'알람이 안 <b>울리는 바람에</b> 지각했어요.']]},
/*7 아야*/{k:'rounds',goal:'Each door is locked 🔒. Pick the ONLY key that opens it.',rounds:[
 {sc:'🎬🚪🔒',q:'Which key opens the cinema?',o:[['🎫 Ticket',1,'Click! 🔓'],['🍎 Apple',0,'An apple won\'t open it!'],['🧦 Sock',0,'Nope. 🧦']],say:'표가 <b>있어야</b> 들어갈 수 있어요.'},
 {sc:'✈️🚪🔒',q:'Which key gets you on the plane?',o:[['🍕 Pizza',0,'Nice try. 🍕'],['🛂 Passport',1,'Click! 🔓'],['🎮 Game',0,'Nope.']],say:'여권이 <b>있어야</b> 비행기를 탈 수 있어요.'},
 {sc:'🏅🔒 TOPIK 4급',q:'What unlocks level 4?',o:[['😴 Sleeping',0,'If only…'],['📺 TV',0,'Nope.'],['📚 Studying',1,'Only if you study! 😉']],say:'공부를 <b>해야</b> 4급을 받을 수 있어요.'}]},
/*8 까 봐*/{k:'rounds',goal:'민수 is a worrier 😟. For each "what if…?", pick what he does because he\'s scared.',rounds:[
 {sc:'☁️☁️ 😟💭🌧️',q:'"What if it rains?!" So he…',o:[['🌂 brings an umbrella',1,'Scared → careful!'],['🩳 wears shorts',0,'He\'s not worried at all? Then no 까 봐.']],say:'비가 <b>올까 봐</b> 우산을 가져왔어요.'},
 {sc:'⏰ 😟💭🏃',q:'"What if I\'m late?!" So he…',o:[['😴 sleeps more',0,'That makes it worse!'],['🚕 takes a taxi',1,'Scared → careful!']],say:'<b>늦을까 봐</b> 택시를 탔어요.'},
 {sc:'🍦 😟💭⚖️',q:'"What if I gain weight?!" So he…',o:[['🙅 skips the ice cream',1,'Scared → careful!'],['🍦🍦🍦 eats three',0,'Not very worried, then. 😂']],say:'살이 <b>찔까 봐</b> 아이스크림을 안 먹었어요.'}]},
/*9 거나*/{k:'rounds',goal:'Plan 민수\'s free time. 거나 = pick just ONE.',rounds:[
 {sc:'🎬 or 📚',q:'Free time! What does he do?',o:[['🎬 Movie',1,'One thing. Good!'],['📚 Book',1,'One thing. Good!'],['🎬+📚 both at once',0,'Both at the same time is 면서. 거나 = pick ONE.']],say:'영화를 <b>보거나</b> 책을 읽어요.'},
 {sc:'🍕 or 🍜',q:'Dinner time!',o:[['🍕+🍜 both',0,'Only ONE! That\'s 거나.'],['🍕 Pizza',1,'One thing. Good!'],['🍜 Ramyeon',1,'One thing. Good!']],say:'피자를 <b>먹거나</b> 라면을 먹어요.'},
 {sc:'⚽ or 🏊',q:'Weekend sport!',o:[['⚽ Soccer',1,'One thing. Good!'],['🏊 Swimming',1,'One thing. Good!'],['⚽+🏊 both',0,'Only ONE!']],say:'축구를 <b>하거나</b> 수영을 해요.'}]},
/*10 자마자*/{k:'timing',m:'instant',goal:'Tap <b>🛌 눕기</b>, then tap <b>😴 잠들기</b> IMMEDIATELY, in under 1 second!',a:'🛌 눕기',btn:'😴 잠들기!',ok:'<b>눕자마자</b> 잠이 들었어요! ⚡ Instantly.',late:'Too slow 🐌. That\'s just "after". 자마자 = the SAME second ⚡. Try again!'},
/*11 수록*/{k:'pump',goal:'Tap <b>⏳</b> to make time pass. Watch what happens to the regret.',btn:'⏳ 시간이 지나요',e:'😞',big:'😫',ok:'시간이 <b>지날수록</b> 후회가 많아져요! More time → more regret 📈. Snowball!'},
/*12 아서*/{k:'sort',goal:'Is each 아서 a REASON (so…) or LINKED STEPS (do it, then use it)?',bins:['➡️ reason: so…','👣 linked steps'],items:[
 ['배가 <b>고파서</b> 밥을 먹었어요','hungry … ate',0,'Hungry is the REASON.'],
 ['친구를 <b>만나서</b> 영화를 봤어요','met a friend … watched a movie',1,'Meet them, then watch WITH that friend. Linked.'],
 ['비가 <b>와서</b> 집에 있었어요','rain … stayed home',0,'Rain is the reason.'],
 ['사과를 <b>씻어서</b> 먹었어요','washed an apple … ate',1,'Wash it, then eat THAT apple. Linked.'],
 ['너무 <b>피곤해서</b> 일찍 잤어요','tired … slept early',0,'Tired is the reason.'],
 ['도서관에 <b>가서</b> 공부했어요','went to the library … studied',1,'Go there, then study THERE. Linked.']]},
/*13 그런지*/{k:'sort',goal:'Detective time 🕵️. Does 민수 KNOW the reason, or is he GUESSING?',bins:['😎 I KNOW → 아서','🤔 guessing → 아서 그런지'],items:[
 ['🩺 Doctor says: a cold → can\'t go to school','',0,'감기에 <b>걸려서</b> 학교에 못 갔어요. The doctor told him. He KNOWS.'],
 ['😊 Happy today… maybe the nice weather?','',1,'날씨가 <b>좋아서 그런지</b> 기분이 좋아요. Just a guess 🤔.'],
 ['🚌 Missed the bus → late','',0,'버스를 <b>놓쳐서</b> 늦었어요. He knows exactly why.'],
 ['🥱 Friend looks tired… maybe she slept late?','',1,'늦게 <b>자서 그런지</b> 피곤해 보여요. Guess!'],
 ['🏪 Store is empty… maybe because it\'s Monday?','',1,'월요일<b>이라서 그런지</b> 가게가 조용해요.'],
 ['🍔🍔🍔 Ate too much → stomach hurts','',0,'너무 많이 <b>먹어서</b> 배가 아파요. Sure!']]},
/*14 더니*/{k:'rounds',flash:true,goal:'A photo 📸 flashes for a second. Remember what you SAW. That memory is 더.',rounds:[
 {flash:'☀️😎',fl:'Last week, you SAW…',sc:'❄️🥶',q:'Now it\'s snowing! What did you see before?',o:[['❄️ cold',0,'Look again! It was warm before.'],['☀️ warm',1,'You saw it 📸 → then it changed.']],say:'날씨가 <b>따뜻하더니</b> 추워졌어요.'},
 {flash:'📚✏️🧑',fl:'Every day, you SAW your brother…',sc:'🏅🎉',q:'Now he passed! What did you see him doing?',o:[['📚 studying hard',1,'You saw it 📸 → it led to this.'],['🎮 gaming',0,'Look again!']],say:'동생이 열심히 <b>공부하더니</b> 합격했어요.'},
 {flash:'🍕🍕🍕😋',fl:'At lunch, you SAW your friend…',sc:'🤢',q:'Now he\'s sick! What did you see?',o:[['🥗 eating salad',0,'Look again!'],['🍕 eating tons',1,'You saw it 📸 → it led to this.']],say:'친구가 많이 <b>먹더니</b> 배탈이 났어요.'}]},
/*15 ㄹ지*/{k:'rounds',goal:'민수 is stuck choosing again 🤷. Pick what he says.',rounds:[
 {sc:'🍕 ❓ 🍜',q:'He can\'t pick dinner. He says…',o:[['뭘 <b>먹을지</b> 모르겠어요',1,'Stuck choosing → (으)ㄹ지 + 모르다 ✅'],['뭘 <b>먹거나</b> 모르겠어요',0,'거나 = or. It can\'t go with 모르다.'],['뭘 <b>먹어서</b> 모르겠어요',0,'아서 = because. Nope.']],say:'뭘 <b>먹을지</b> 모르겠어요.'},
 {sc:'🏖️ ❓ ⛰️',q:'Vacation: beach or mountain? He says…',o:[['어디에 <b>가서</b> 모르겠어요',0,'Nope.'],['어디에 <b>갈지</b> 아직 못 정했어요',1,'Stuck choosing → ㄹ지 ✅'],['어디에 <b>가도</b> 모르겠어요',0,'Nope.']],say:'어디에 <b>갈지</b> 아직 못 정했어요.'},
 {sc:'🕗 ❓ 🕘',q:'Leave at 8 or 9? He says…',o:[['언제 <b>출발할지</b> 고민 중이에요',1,'Stuck choosing → ㄹ지 ✅'],['언제 <b>출발하자마자</b> 고민 중이에요',0,'Nope.']],say:'언제 <b>출발할지</b> 고민 중이에요.'}]},
/*16 면서*/{k:'timing',m:'together',goal:'Turn on BOTH <b>🎧</b> and <b>🚗</b> to drive to the finish. One alone won\'t move!',a:'🎧 노래 듣기',b:'🚗 운전하기',ok:'노래를 <b>들으면서</b> 운전했어요! Two things at once.',one:'Only one thing on! 면서 = BOTH at the same time.'},
/*17 니까*/{k:'reveal',goal:'Open everything. Each time you DO something, you FIND a surprise.',items:[
 ['🧊 냉장고','냉장고를 <b>여니까</b>','🫙 아무것도 없었어요','I opened the fridge and… nothing!'],
 ['📬 우편함','우편함을 <b>보니까</b>','💌 편지가 있었어요','I checked the mailbox and… a letter!'],
 ['🪟 창문','창문을 <b>여니까</b>','❄️ 눈이 오고 있었어요','I opened the window and… snow!'],
 ['📦 상자','상자를 <b>여니까</b>','🐱 고양이가 있었어요','I opened the box and… a cat!']]},
/*18 면*/{k:'rounds',goal:'You\'re the rule machine 🚦. IF this → THEN what?',rounds:[
 {sc:'🌊🌊🌊',q:'IF the waves are high →',o:[['🏊 swim!',0,'Dangerous! 🦈'],['🚫🏊 no swimming',1,'Rule: if high → no swim.']],say:'파도가 <b>높으면</b> 수영을 할 수 없어요.'},
 {sc:'🌧️🌧️',q:'IF it rains →',o:[['☂️ use an umbrella',1,'If → then.'],['🕶️ sunglasses',0,'Hmm, no.']],say:'비가 <b>오면</b> 우산을 써요.'},
 {sc:'🍜🍜🍜🍜',q:'IF you eat too much →',o:[['💪 superpowers',0,'I wish.'],['🤢 stomachache',1,'If → then.']],say:'너무 많이 <b>먹으면</b> 배가 아파요.'}]},
/*19 든지*/{k:'spin',goal:'Spin the wheel 🎲. Whatever it lands on… watch the answer.',items:['🎨 그림','⚽ 축구','📚 공부','🎮 게임','🎤 노래','🍳 요리'],res:'💪 최선을 다해요!',ok:'뭘 <b>하든지</b> 최선을 다해요! Whatever → same answer. That\'s 든지.'},
/*20 데다가*/{k:'sort',tower:'🍜 이 식당은 싸요 👍',goal:'Build a tower of reasons on top of "this restaurant is cheap 👍". Only SAME-direction blocks stack!',bins:['🧱 stack it','❌ doesn\'t stack'],items:[
 ['맛있어요 👍','tasty',0,'싼 <b>데다가</b> 맛있어요. Good + good!'],
 ['너무 멀어요 👎','too far',1,'Good + bad doesn\'t stack. That\'s 는데: 싼데 너무 멀어요.'],
 ['서비스도 좋아요 👍','service is good too',0,'Another 👍. Stack it! (see 도)'],
 ['시끄러워요 👎','noisy',1,'Opposite direction. Not 데다가.'],
 ['깨끗해요 👍','clean',0,'👍 + 👍 + 👍. The tower grows!']]},
/*21 대신에*/{k:'rounds',goal:'Swap machine 🔄. Something\'s blocked. What do you do INSTEAD?',rounds:[
 {sc:'⛰️ + 🌧️',q:'Rain! No hiking. Instead…',o:[['🎬 watch a movie',1,'Swap ⛰️ → 🎬'],['⛰️ hike anyway',0,'In the rain?! Swap it!'],['⛰️+🎬 both',0,'Both = 데다가. We\'re SWAPPING.']],say:'등산을 <b>가는 대신에</b> 영화를 봐요.'},
 {sc:'🍔 + 💸❌',q:'No money to eat out. Instead…',o:[['🍔 eat out anyway',0,'With what money? 😅'],['🍳 cook at home',1,'Swap 🍔 → 🍳']],say:'외식하는 <b>대신에</b> 집에서 요리해요.'},
 {sc:'💼😩 hard job',q:'The job is hard. What makes up for it?',o:[['💰 a big salary',1,'Minus 👎, but a plus 👍 makes up for it. That\'s 대신에 too!'],['😩 it\'s boring too',0,'That\'s another minus. Nothing makes up for it.']],say:'일이 <b>힘든 대신에</b> 월급이 많아요.'}]},
/*22 아도*/{k:'keep',goal:'Papers 📄 keep raining on 민수. Keep tapping <b>🏋️</b> so he NEVER stops exercising, for 8 seconds!',btn:'🏋️ 운동!',ok:'아무리 <b>바빠도</b> 운동해요! Even if busy → still 🛡️.',fail:'He stopped because he got busy? 아/어도 = EVEN IF busy, keep going! Try again.'},
/*23 김에*/{k:'rounds',goal:'Bonus hunter 🎁. 민수 is going there ANYWAY. Which bonus fits?',rounds:[
 {sc:'🧑 → 🏪 mart',q:'He\'s going to the mart anyway. Bonus?',o:[['🥛 buy milk there too',1,'Already there → bonus 🎁'],['🗼 visit Paris',0,'Paris isn\'t on the way! That\'s a whole new trip.']],say:'마트에 <b>가는 김에</b> 우유도 살게요.'},
 {sc:'🧑🍳 cooking',q:'He\'s cooking anyway. Bonus?',o:[['🚗 wash the car',0,'Not part of cooking.'],['🍱 make some for you too',1,'Cooking anyway → make extra 🎁']],say:'요리하는 <b>김에</b> 네 것도 만들었어.'},
 {sc:'🧑‍💼 ✈️ 🏙️ Seoul',q:'Business trip to Seoul. Bonus?',o:[['👋 meet a friend in Seoul',1,'Two birds, one stone 🎁'],['🏝️ fly to Jeju',0,'Different place = not 김에.']],say:'서울에 <b>간 김에</b> 친구를 만났어요.'}]},
/*24 바람에*/{k:'sort',goal:'Oops or choice? Did it happen TO 민수 (🌪️ wind), or did he CHOOSE it?',bins:['🌪️ happened TO me (바람에)','🙋 I chose it (느라고)'],items:[
 ['🤢 stomachache → couldn\'t eat','',0,'배탈이 <b>나는 바람에</b> 못 먹었어요.'],
 ['📺 watching a drama → slept late','',1,'드라마를 <b>보느라고</b> 늦게 잤어요. He chose it!'],
 ['🚗🚗🚗 traffic jam → late','',0,'길이 <b>막히는 바람에</b> 지각했어요.'],
 ['🎉 hanging out → didn\'t study','',1,'친구랑 <b>노느라고</b> 공부를 못 했어요.'],
 ['📱💥 phone broke → couldn\'t call','',0,'핸드폰이 고장 <b>나는 바람에</b> 연락을 못 했어요.'],
 ['📦 moving house → so busy','',1,'이사<b>하느라고</b> 바빴어요.']]},
/*25 채로*/{k:'timing',m:'freeze',goal:'민수 is undressing… 🧢 then 🧦 then 👕. Tap <b>😴 잠들기</b> while his 👕 is STILL ON!',items:['🧢','🧦','👕'],btn:'😴 잠들기',ok:'옷을 <b>입은 채로</b> 잠이 들었어요! Still ON 📌.',late:'The 👕 is already off, so that\'s normal sleep. 채로 = with it STILL ON! Try again.'}
];
