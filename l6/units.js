// 6급 units (읽기 42–50, 듣기 41–50, 쓰기 54). Past items (기출) are from the book; items without src are new.
(()=>{
const U=window.L6U=window.L6U||[];
const D=window.L6D||{},P=D.past||{};
const sh=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const co=(items,coach)=>items.map(x=>({...x,coach:x.coach||coach}));
const Q2L='들은 내용과 일치하는 것을 고르십시오.';
const LP=(id,x)=>({id,src:x.src,lines:x.lines,sig:x.sig,blank:{q:x.q1,o:x.o1,a:x.a1,why:x.why1},q2:x.q2||Q2L,o:x.o,a:x.a,trap:x.trap,why:x.trap[x.a].replace('✅ ','')});
const NP=(id,lines,q1,o1,a1,why1,q2,o,a,why,sig)=>({id,lines,sig,blank:{q:q1,o:o1,a:a1,why:why1},q2:q2||Q2L,o,a,why});
const twice=['🔁 Played twice: 1st = topic and main idea, 2nd = details.','✍️ Note the LAST sentence: 6급 speakers put their point at the end.'];
const sig={k:'link',intro:'📡 6급 main ideas use the same 10 signal types:',links:[['l3-l1719','💡 3급 듣기 17–19: the 10 signals']]};
const themes={k:'rank',title:'🗂️ The 10 topic areas for 6급 texts and talks (p.244). They don’t repeat within one test.',rk:'y6t',quiz:false,data:()=>D.themes.map(t=>[t[0],t[1],t[2]])};

/* ===== 읽기 42–43 소설 ===== */
U.push({id:'y4243',lv:6,ch:1,q:'읽기 42–43번',e:'📖',ko:'소설',en:'Novel: feelings',facts:['2 questions, 1 passage','2점 each','famous Korean novels'],
 eli5:`<p>📖 A piece of a real Korean novel (anything from the 1930s to now). One sentence is underlined: how does the character feel? Then one detail question.</p><p>It’s 4급 읽기 23–24 again, just with literary Korean. Same trick: read <b>before and after</b> the underline, then pick the feeling word.</p>`,
 recipe:[['💭','Learn feeling words: many overlap with 4급 읽기 23번.'],['👀','Read before AND after the underline to work out the feeling.'],['🪤','Q43: options flip what the characters did.']],
 steps:[{k:'recipe'},
  {k:'link',intro:'💭 Feeling words are shared with 4급. Review them there:',links:[['l4-q2324','💭 4급 읽기 23–24: 24 feeling words']]},
  {k:'walk',items:co([{id:'y4243w',src:P.r4243.src,text:P.r4243.text,blank:P.r4243.blank,q2:'위 글의 내용과 같은 것을 고르십시오.',o:P.r4243.o,a:P.r4243.a,trap:P.r4243.trap}],['👀 Underline: “who else in my life has ever…?” (-(으)랴 = surely nobody).','➡️ After: understood for the first time, nearly cried → 감격스럽다.'])},
  {k:'prac',pass:1,items:[{id:'y4243p1',text:'할머니는 내가 서울로 떠나는 날 아침, 새벽부터 부엌에서 무언가를 만드셨다. 기차역까지 따라 나온 할머니는 보자기에 싼 도시락을 내 손에 쥐여 주셨다. “가다가 배고프면 먹어라.” 나는 괜찮다고 했지만 할머니는 끝내 손을 놓지 않으셨다. 기차가 출발하고 창밖으로 점점 작아지는 할머니를 보며 보자기를 풀었다. 그 안에는 내가 어릴 때 가장 좋아하던 주먹밥이 가지런히 들어 있었다. <u>나는 주먹밥을 한입 베어 물고는 한참 동안 창밖만 바라보았다.</u>',
   blank:{q:'밑줄 친 부분에 나타난 ‘나’의 심정으로 알맞은 것을 고르십시오.',o:['뭉클하다','억울하다','지루하다','당당하다'],a:0,why:'Grandma’s early-morning lunch of his childhood favorite → a lump in the throat (뭉클하다 = deeply touched).'},
   q2:'위 글의 내용과 같은 것을 고르십시오.',o:['할머니는 기차를 함께 타고 서울에 갔다.','할머니는 내가 좋아하던 음식을 싸 주셨다.','나는 도시락을 받지 않으려고 기차에서 내렸다.','할머니는 기차역에 나오지 않으셨다.'],a:1,why:'어릴 때 가장 좋아하던 주먹밥 ✅.'}]}],
 recap:['Before + after the underline.','-(으)랴 = rhetorical “surely not”.','Feeling words = shared with 4급.']});

/* ===== 읽기 44–45 ===== */
U.push({id:'y4445',lv:6,ch:2,q:'읽기 44–45번',e:'🧠',ko:'설명문: 주제 + 빈칸',en:'Topic + blank',facts:['2 questions, 1 passage','2점 each','10 topic areas'],
 eli5:`<p>🧠 A dense essay. Q44: the topic (same 10 signals). Q45: the blank (대응 or 종합, same as 3급 16–18).</p><p>The trick that wins 44: what “many people believe” is usually the thing the writer <b>disagrees</b> with after 그러나.</p>`,
 recipe:[['📡','Q44: find the main idea with the 10 signals (이처럼 = summary!).'],['👯','Q45: 대응 (find the partner phrase) or 종합 (wrap up the examples).'],['⚠️','“사람들은 …라고 믿는다” before 그러나 = NOT the writer’s view.']],
 steps:[{k:'recipe'},themes,sig,
  {k:'walk',items:co([{id:'y4445w',src:P.r4445.src,text:P.r4445.text,blank:P.r4445.blank,q2:P.r4445.q2,o:P.r4445.o,a:P.r4445.a,trap:P.r4445.trap}],['👯 Blank partner: “시간 부족 상태가 되어야만…” → making time pressure on purpose.','📡 Topic: 이처럼 (last sentence) sums it up.'])},
  {k:'prac',pass:1,items:[{id:'y4445p1',text:'사람들은 흔히 많이 쉴수록 창의적인 생각이 떠오른다고 생각한다. 그러나 아무것도 하지 않고 쉬기만 하는 것은 오히려 생각을 둔하게 만들 수 있다. 연구에 따르면 창의적인 아이디어는 어떤 문제에 깊이 몰두한 뒤 잠시 ( ) 떠오르는 경우가 많다. 문제를 충분히 고민한 뒤 산책이나 샤워처럼 가벼운 활동을 하면 뇌가 그동안 모은 정보를 새롭게 연결하기 때문이다. 결국 좋은 아이디어를 얻으려면 몰입과 휴식이 적절히 균형을 이루어야 한다.',
   blank:{q:'( )에 들어갈 내용으로 알맞은 것을 고르십시오.',o:['그 문제에서 벗어났을 때','다른 사람에게 물어볼 때','더 오래 고민할 때','일을 미룰 때'],a:0,why:'대응: 깊이 몰두한 뒤 → 잠시 (stepping away: a walk, a shower).'},
   q2:'위 글의 주제로 알맞은 것을 고르십시오.',o:['휴식을 많이 할수록 창의력이 높아진다.','창의적인 생각을 위해서는 몰입과 휴식의 균형이 필요하다.','산책은 건강에 도움이 된다.','어려운 문제는 혼자 고민해야 한다.'],a:1,why:'결국 … -아야 한다 (last sentence). ① is what “people think”, rejected by 그러나.'}]}],
 recap:['그러나 flips the common belief.','이처럼 / 결국 = the topic.','Blank: 대응 or 종합.']});

/* ===== 읽기 46–47 ===== */
U.push({id:'y4647',lv:6,ch:2,q:'읽기 46–47번',e:'🧩',ko:'문장 넣기 + 내용',en:'Insert a sentence + detail',facts:['2 questions, 1 passage','2점 each','same as 5급 39–41'],
 eli5:`<p>🧩 Q46 = the 5급 “where does <보기> go?” game. Q47 = which option matches the text.</p><p>Find the pointer word in <보기> (이 방법, 그 효과…) and put it right after what it points to.</p>`,
 recipe:[['🔎','Q46: solve exactly like 5급 읽기 39–41: find the pointer word and its partner.'],['🪤','Q47: check each option; watch for order and cause swaps.']],
 steps:[{k:'recipe'},
  {k:'link',intro:'📥 Same method as 5급:',links:[['l5-x3941','📥 5급 읽기 39–41: where does the sentence go?']]},
  {k:'walk',items:co([{id:'y4647w',src:P.r4647.src,text:P.r4647.text,box:P.r4647.box,blank:P.r4647.blank,q2:'위 글의 내용과 같은 것을 고르십시오.',o:P.r4647.o,a:P.r4647.a,trap:P.r4647.trap}],['🔎 이 방법 = which method? (the harpoon, just before ㉠)','🔗 Next sentence: 이 때문에 (because of that risk) → sticky tools.'])},
  {k:'prac',pass:1,items:[{id:'y4647p1',text:'한글은 세종대왕이 백성들이 쉽게 글을 배울 수 있도록 만든 문자이다. ( ㉠ ) 당시에는 한자를 사용했는데 한자는 글자 수가 많고 배우기 어려워 양반이 아닌 백성들은 글을 읽고 쓰기 힘들었다. ( ㉡ ) 그래서 세종은 소리를 낼 때의 입과 혀의 모양을 본떠 자음을 만들고 하늘, 땅, 사람을 본떠 모음을 만들었다. ( ㉢ ) 이렇게 만들어진 한글은 스물여덟 자만 익히면 거의 모든 소리를 적을 수 있었다. ( ㉣ )',box:'덕분에 한글은 슬기로운 사람은 아침이 끝나기 전에, 어리석은 사람도 열흘이면 배울 수 있는 글자라는 평가를 받았다.',
   blank:{q:'위 글에서 <보기>의 글이 들어가기에 가장 알맞은 곳을 고르십시오.',o:['㉠','㉡','㉢','㉣'],a:3,why:'덕분에 (thanks to that) follows “28 letters write almost every sound” → at ㉣.'},
   q2:'위 글의 내용과 같은 것을 고르십시오.',o:['한글은 양반들만 사용하던 문자였다.','한글의 모음은 하늘, 땅, 사람을 본떠 만들었다.','한자는 글자 수가 적어 배우기 쉬웠다.','한글은 처음에 스무 자로 만들어졌다.'],a:1,why:'하늘, 땅, 사람을 본떠 모음 ✅. It was for ordinary people; Chinese characters were many and hard; 28 letters.'}]}],
 recap:['Pointer word → partner sentence.','Q47: check order and cause.']});

/* ===== 읽기 48–50 ===== */
const r=P.r4850;
U.push({id:'y4850',lv:6,ch:2,q:'읽기 48–50번',e:'🏛️',ko:'논설문',en:'Opinion essay: purpose, blank, attitude',facts:['3 questions, 1 passage','2점 each','last sentence = purpose'],
 eli5:`<p>🏛️ An opinion essay about a policy or social issue. Q48: <b>why</b> did the writer write it? Q49: the blank. Q50: the writer’s attitude in the underlined part.</p><p>Q48 lives in the LAST sentence: is the writer positive or negative about the topic, and what do they want?</p>`,
 recipe:[['🔚','Q48: the last sentence shows if the writer is positive or negative about the topic → purpose (지적하려고, 강조하려고…).'],['👯','Q49: 대응 or 종합.'],['👀','Q50: read before and after the underline to guess the writer’s attitude.']],
 steps:[{k:'recipe'},{k:'link',intro:'🗂️ The 10 topic areas are in 읽기 44–45:',links:[['l6-y4445','🧠 읽기 44–45: topics + signals']]},
  {k:'game',intro:'🗣️ Attitude & manner verbs for 6급 (p.260). Match each to its meaning.',g:()=>({type:'match',goal:'Tap a verb, then its meaning.',pairs:sh(D.manner).slice(0,8).map(m=>{const [k,e]=m.split(' (');return[k,e.replace(')',''),m]})})},
  {k:'walk',items:co([{id:'y48w1',src:r.src,text:r.text,blank:{q:r.q48.q,o:r.q48.o,a:r.q48.a,why:r.q48.why},q2:r.q49.q,o:r.q49.o,a:r.q49.a,why:r.q49.why},{id:'y48w2',src:r.src,text:r.text,q:r.q50.q,o:r.q50.o,a:r.q50.a,why:r.q50.why}],['🔚 Last sentence: ease the conditions (-ㄹ 필요가 있다) → points out a problem.','👯 Blank partner: favors only a few big firms → limits.','👀 Underline 고무적이다 = encouraging → positive.'])},
  {k:'prac',pass:2,items:[
   {id:'y48p1',text:'최근 많은 지방 자치 단체들이 관광객을 끌어들이기 위해 앞다투어 지역 축제를 열고 있다. 지역 축제는 지역 경제를 살리고 주민들에게 자부심을 심어 준다는 점에서 <u>분명 의미 있는 일이다</u>. 그러나 다른 지역의 성공 사례를 그대로 따라 하다 보니 이름만 다를 뿐 내용은 비슷한 축제가 많아졌다. 이런 축제는 관광객들에게 금방 외면당하고 예산만 낭비하게 된다. 축제가 오래 사랑받으려면 ( ) 내용으로 채워져야 한다. 따라서 각 지역은 축제를 기획하기 전에 그 지역만이 가진 역사와 문화를 먼저 찾아내는 노력을 기울일 필요가 있다.',
    blank:{q:'위 글을 쓴 목적으로 알맞은 것을 고르십시오.',o:['지역 축제의 경제적 효과를 소개하려고','지역 축제의 획일화 문제를 지적하려고','관광객의 무관심을 비판하려고','축제 예산의 확대를 요구하려고'],a:1,why:'Last sentence: find what’s unique first → the problem is that festivals all look the same.'},
    q2:'( )에 들어갈 내용으로 알맞은 것을 고르십시오.',o:['그 지역만의 개성이 담긴','다른 지역에서 성공한','관광객이 많이 찾는','예산이 많이 드는'],a:0,why:'대응: 그 지역만이 가진 역사와 문화 (last sentence) ↔ copied, look-alike festivals.'},
   {id:'y48p2',text:'최근 많은 지방 자치 단체들이 관광객을 끌어들이기 위해 앞다투어 지역 축제를 열고 있다. 지역 축제는 지역 경제를 살리고 주민들에게 자부심을 심어 준다는 점에서 <u>분명 의미 있는 일이다</u>. 그러나 다른 지역의 성공 사례를 그대로 따라 하다 보니 이름만 다를 뿐 내용은 비슷한 축제가 많아졌다. 이런 축제는 관광객들에게 금방 외면당하고 예산만 낭비하게 된다. 축제가 오래 사랑받으려면 ( ) 내용으로 채워져야 한다. 따라서 각 지역은 축제를 기획하기 전에 그 지역만이 가진 역사와 문화를 먼저 찾아내는 노력을 기울일 필요가 있다.',
    q:'밑줄 친 부분에 나타난 필자의 태도로 알맞은 것을 고르십시오.',o:['지역 축제의 긍정적인 면을 인정하고 있다.','지역 축제의 폐지를 주장하고 있다.','지역 경제의 어려움을 우려하고 있다.','주민들의 참여 부족을 비판하고 있다.'],a:0,why:'분명 의미 있는 일이다 = clearly meaningful → acknowledging the good side (before the 그러나).'}]}],
 recap:['Last sentence → purpose.','Blank: 대응 or 종합.','Underline attitude: 고무적이다, 의미 있다 = positive.']});

/* ===== 듣기 41–42 ===== */
U.push({id:'z4142',lv:6,ch:3,q:'듣기 41–42번',e:'🎓',ko:'강연 (중심 내용)',en:'Lecture: main point',facts:['2 questions, 1 lecture','2점 each','point at the END'],
 eli5:`<p>🎓 A lecture on a topic you probably don’t know. The first part just <b>explains the topic</b>; the speaker’s real point comes in the <b>last part</b>.</p>`,
 recipe:[['1️⃣','Use the options to guess the topic in words before listening.'],['⏳','The topic is probably unfamiliar, so the first part explains it.'],['🔚','The lecture’s main point is in the LAST part.'],['📡','Q41 = main-idea method (10 signals).']],
 steps:[{k:'recipe'},
  {k:'walk',items:co([LP('z4142w',P.l4142)],[...twice,'🔚 Last sentence: 왕이 수라상을 정치에 적절히 이용했던 겁니다.'])},
  {k:'prac',pass:1,items:[NP('z4142p1',[['여','여러분, 한옥의 처마가 왜 길게 나와 있는지 생각해 보신 적 있습니까? 처마는 지붕의 끝부분이 벽 밖으로 길게 뻗어 나온 부분을 말하는데요. 여름에는 해가 높이 떠 있어서 긴 처마가 뜨거운 햇빛을 막아 줍니다. 반대로 겨울에는 해가 낮게 뜨기 때문에 햇빛이 처마 아래로 들어와 방 안 깊숙이까지 비추지요. 또 처마는 비가 와도 빗물이 벽에 닿지 않게 해서 나무로 된 벽을 보호합니다. 이처럼 처마의 길이는 계절에 따른 햇빛의 각도를 계산해서 정해진 것입니다.']],
   '이 강연의 중심 내용으로 맞는 것을 고르십시오.',['한옥의 처마는 자연환경을 고려해 만들어졌다.','한옥의 처마는 장식을 위해 길게 만들었다.','한옥은 여름보다 겨울에 살기 좋다.','처마의 길이는 집주인의 신분에 따라 달랐다.'],0,'이처럼 (last sentence): the length was calculated from the sun’s angle in each season.',
   null,['여름에는 처마 때문에 방 안이 더 더워진다.','겨울에는 햇빛이 방 안까지 들어온다.','처마는 빗물을 모으기 위해 만들었다.','처마의 길이는 모든 집이 같다.'],1,'겨울에는 … 방 안 깊숙이까지 비추지요 ✅.',[0])]}],
 recap:['First part = explanation.','Last part = the point.']});

/* ===== 듣기 43–44 다큐멘터리 ===== */
U.push({id:'z4344',lv:6,ch:4,q:'듣기 43–44번',e:'🐾',ko:'다큐멘터리',en:'Nature documentary',facts:['2 questions, 1 recording','2점 each','-(ㄴ/는)다 narration'],
 eli5:`<p>🐾 A nature documentary, usually about animals. The narrator speaks in written style: <b>-(ㄴ/는)다</b> (“오랑우탄이 나뭇잎을 뜯고 있다”), not -습니다.</p><p>Q43: main idea. Q44: often asks <b>why</b> something happens.</p>`,
 recipe:[['📡','Q43 = main-idea method (often signal 10: the key idea repeats).'],['❓','Q44 asks for an explanation or a reason: solve it like a “same content” question.'],['🎙️','Practise hearing -(ㄴ/는)다 narration: it sounds different from conversation.']],
 steps:[{k:'recipe'},
  {k:'walk',items:co([LP('z4344w',P.l4344)],[...twice,'❓ The narrator asks “why is it picking these leaves?”, then answers it: that’s the main idea.'])},
  {k:'prac',pass:1,items:[NP('z4344p1',[['남','겨울이 되면 북극곰은 먹이를 찾아 얼어붙은 바다 위로 나간다. 북극곰의 주된 먹이인 바다표범은 숨을 쉬기 위해 얼음에 뚫린 구멍으로 올라오는데, 북극곰은 그 구멍 옆에서 몇 시간이고 꼼짝 않고 기다린다. 그런데 최근 지구의 기온이 오르면서 바다가 얼어 있는 기간이 점점 짧아지고 있다. 얼음이 없으면 북극곰은 사냥을 할 수 없어 육지에서 굶주린 채 기다려야 한다. 결국 바다 얼음의 감소가 북극곰의 생존을 위협하고 있는 것이다.']],
   '이 이야기의 중심 내용으로 맞는 것을 고르십시오.',['북극곰은 사냥을 할 때 인내심이 강하다.','바다 얼음의 감소가 북극곰의 생존을 위협하고 있다.','북극곰은 겨울에 육지에서 사냥을 한다.','바다표범의 수가 늘어나고 있다.'],1,'결국 … 위협하고 있는 것이다 (last sentence).',
   '북극곰이 얼음 구멍 옆에서 기다리는 이유로 맞는 것을 고르십시오.',['추위를 피하기 위해서','물을 마시기 위해서','바다표범이 숨을 쉬러 올라오기 때문에','새끼를 보호하기 위해서'],2,'바다표범은 숨을 쉬기 위해 얼음에 뚫린 구멍으로 올라오는데 ✅.',[0])]}],
 recap:['Narration = -(ㄴ/는)다.','Main idea = what repeats / the last line.','Q44: a reason question.']});

/* ===== 듣기 45–46 ===== */
const manner=['나열하다','묘사하다','우려하다','경계하다','비교하다','증명하다','당부하다','강조하다','판단하다','진단하다','회고하다','대처하다','유보하다'];
U.push({id:'z4546',lv:6,ch:3,q:'듣기 45–46번',e:'💎',ko:'강연 (세부 내용·말하는 방식)',en:'Lecture: detail + how she speaks',facts:['2 questions, 1 lecture','2점 each','manner verbs'],
 eli5:`<p>💎 Another lecture. Q45: a true detail. Q46: <b>how</b> does the speaker talk? (explaining features? comparing types? looking back on history?)</p>`,
 recipe:[['1️⃣','Guess the topic from the options before listening.'],['😊😟','Decide if the speaker is positive or negative about the topic.'],['🔚','The ending shows the speaker’s manner and attitude.'],['📚','Manner verbs: 나열하다, 묘사하다, 우려하다, 경계하다, 비교하다, 증명하다, 당부하다, 강조하다, 판단하다, 진단하다, 회고하다, 대처하다, 유보하다.']],
 steps:[{k:'recipe'},
  {k:'game',intro:'🗣️ Manner verbs (p.260). Match each to its meaning.',g:()=>({type:'match',goal:'Tap a verb, then its meaning.',pairs:sh(D.manner.filter(m=>manner.some(v=>m.startsWith(v)))).slice(0,8).map(m=>{const [k,e]=m.split(' (');return[k,e.replace(')',''),m]})})},
  {k:'walk',items:co([LP('z4546w',P.l4546)],[...twice,'💎 She lists what amber is, how it’s different, and what makes it valuable → features and value.'])},
  {k:'prac',pass:1,items:[NP('z4546p1',[['남','오늘은 \'넛지\'라는 개념을 소개하려고 합니다. 넛지는 원래 \'팔꿈치로 살짝 찌르다\'라는 뜻인데요, 강요하지 않고 부드럽게 행동을 이끄는 방법을 말합니다. 예를 들어 한 공항에서는 남자 화장실 소변기에 작은 파리 그림을 그려 넣었는데, 사람들이 그 그림을 겨냥하면서 바닥에 흘리는 양이 80%나 줄었다고 합니다. 또 계단을 피아노 건반처럼 만들어 밟을 때마다 소리가 나게 하자 에스컬레이터 대신 계단을 이용하는 사람이 크게 늘었습니다. 이처럼 넛지는 벌금이나 규칙보다 적은 비용으로 큰 효과를 낼 수 있습니다.']],
   Q2L,['넛지는 규칙을 어기면 벌금을 내게 하는 방법이다.','파리 그림 덕분에 화장실 바닥이 더 깨끗해졌다.','피아노 계단 때문에 에스컬레이터 이용이 늘었다.','넛지는 많은 비용이 드는 방법이다.'],1,'바닥에 흘리는 양이 80%나 줄었다 ✅.',
   '남자가 말하는 방식으로 가장 알맞은 것을 고르십시오.',['넛지의 문제점을 비판하고 있다.','넛지가 생겨난 역사를 회고하고 있다.','넛지와 벌금 제도의 효과를 수치로 비교하고 있다.','넛지의 개념을 예를 들어 설명하고 있다.'],3,'Definition + two examples (fly sticker, piano stairs) → explaining with examples.',[0])]}],
 recap:['Q46 = manner verbs.','Positive or negative? Check the ending.']});

/* ===== 듣기 47–48 대담 ===== */
U.push({id:'z4748',lv:6,ch:3,q:'듣기 47–48번',e:'🎙️',ko:'대담',en:'Talk: detail + attitude',facts:['2 questions, 1 recording','2점 each','often about policy'],
 eli5:`<p>🎙️ An interviewer sums up a topic (often a <b>policy</b>), then an expert explains. Q47: true detail. Q48: the expert’s attitude.</p>`,
 recipe:[['1️⃣','Guess the topic from the options.'],['❓','Check what the interviewer asks or sums up.'],['😊😟','Is the expert positive or negative about it?'],['🔚','The ending (따라서 …) shows the expert’s attitude.']],
 steps:[{k:'recipe'},
  {k:'walk',items:co([LP('z4748w',P.l4748)],[...twice,'❓ Interviewer: we must discuss 적정 인구 first.','🔚 따라서 … 고려해야 합니다 → he presents the right direction.'])},
  {k:'prac',pass:1,items:[NP('z4748p1',[['여','그러니까 정부가 주 4일 근무제를 시범적으로 도입하겠다는 거군요.'],['남','네. 이번 제도는 일부 공공 기관에서 먼저 1년 동안 시행해 보고 그 결과를 바탕으로 확대 여부를 결정할 계획입니다. 근무 시간이 줄면 직원들의 피로가 줄고 업무 집중도가 높아질 것으로 기대됩니다. 다만 업무량이 그대로라면 남은 4일 동안 일이 몰려 오히려 부담이 커질 수 있습니다. 따라서 제도가 성공하려면 불필요한 회의나 보고를 줄이는 등 일하는 방식부터 바꿔야 합니다.']],
   Q2L,['주 4일 근무제는 모든 회사에서 바로 시행된다.','근무 시간이 줄면 업무 집중도가 떨어진다.','이 제도는 업무량을 크게 늘린다.','시범 운영 결과에 따라 확대 여부가 결정된다.'],3,'그 결과를 바탕으로 확대 여부를 결정 ✅.',
   '남자의 태도로 가장 알맞은 것을 고르십시오.',['제도 시행을 강하게 반대하고 있다.','제도의 성공 조건을 제시하고 있다.','제도의 효과를 확신하고 있다.','직원들의 불만을 대변하고 있다.'],1,'따라서 제도가 성공하려면 … 바꿔야 합니다.',[1])]}],
 recap:['Interviewer’s summary = topic.','따라서 … = attitude.']});

/* ===== 듣기 49–50 ===== */
U.push({id:'z4950',lv:6,ch:3,q:'듣기 49–50번',e:'🔬',ko:'강연 (화자의 태도)',en:'Lecture: detail + attitude',facts:['2 questions, 1 lecture','2점 each','last sentence = attitude'],
 eli5:`<p>🔬 The last lecture on the test. Q49: true detail. Q50: the speaker’s <b>attitude</b> (낙관하다? 촉구하다? 우려하다?).</p><p>The last sentence usually gives it away: “기대됩니다” = optimistic, “시급합니다” = urging.</p>`,
 recipe:[['1️⃣','Guess the topic from the options.'],['😊😟','Positive or negative about the topic?'],['🔚','The LAST sentence shows the attitude.']],
 steps:[{k:'recipe'},
  {k:'walk',items:co([LP('z4950w',P.l4950)],[...twice,'🔚 Last sentence: 새로운 가능성이 열릴 것으로 기대됩니다 → optimistic.'])},
  {k:'prac',pass:1,items:[NP('z4950p1',[['여','최근 많은 나라에서 동물 실험을 줄이기 위한 노력이 이어지고 있습니다. 예전에는 새로운 화장품이나 약을 만들 때 안전성을 확인하기 위해 동물 실험이 꼭 필요하다고 여겨졌는데요. 지금은 사람의 세포로 만든 인공 피부나 컴퓨터 모의실험으로 상당 부분을 대신할 수 있게 되었습니다. 실제로 몇몇 나라는 동물 실험을 거친 화장품의 판매를 금지하기도 했지요. 하지만 아직 모든 실험을 대체할 수 있는 단계는 아닙니다. 따라서 대체 기술 개발에 대한 지속적인 투자가 무엇보다 시급합니다.']],
   Q2L,['현재는 동물 실험이 전혀 필요하지 않다.','인공 피부로 일부 동물 실험을 대신할 수 있다.','모든 나라가 동물 실험 화장품의 판매를 금지했다.','예전에는 동물 실험 없이 약을 만들었다.'],1,'인공 피부나 컴퓨터 모의실험으로 상당 부분을 대신 ✅.',
   '여자의 태도로 가장 알맞은 것을 고르십시오.',['대체 기술에 대한 투자를 촉구하고 있다.','동물 실험의 필요성을 강조하고 있다.','화장품 판매 금지를 비판하고 있다.','인공 피부의 안전성을 의심하고 있다.'],0,'Last sentence: 투자가 무엇보다 시급합니다 → urging (촉구).',[0])]}],
 recap:['Last sentence = attitude.','기대 → 낙관; 시급 → 촉구; 걱정 → 우려.']});

/* ===== 쓰기 54 ===== */
const TOP=[['삶의 자세','🧭','Attitude to life','바람직한 인간관계, 문화상대주의, 조언을 받아들이는 자세, 바람직한 의사소통·대화법, 올바른 사과, 선의의 거짓말, 올바른 인터넷 사용 태도'],['현대 사회의 특징','🏙️','Modern society','실업 문제, 동물 실험, 반려동물, 사회 변화, 4차 산업 혁명'],['능력','💪','Abilities','자기 계발(외국어, 창의적 사고), 독서의 역할과 방법, 진로 선택, 현대 사회에 필요한 인재상, 진정한 리더십'],['인간 심리','🧠','Psychology','동기가 인간 심리에 미치는 영향, 칭찬의 긍정적·부정적인 면, 경쟁의 긍정적·부정적인 면, 실패를 통해 배울 수 있는 것'],['정보의 양면성','📺','Two sides of information','광고, 영화, 통계 자료, 신문·인터넷 정보의 양면성'],['교육','🎓','Education','역사·예술·체육 교육의 필요성, 조기 교육의 장단점, 바람직한 대학 교육'],['환경','🌍','Environment','환경오염을 줄이는 방법, 에너지·소비 절약, 자연 보존과 개발'],['봉사','🤝','Service','현대 사회에서 봉사의 가치, 기업의 사회 활동'],['삶의 만족도','😊','Life satisfaction','행복한 삶의 조건(경제적 여유, 성공의 조건)']];
const FRAMES=[['최근 ~이/가 늘고 있다','📈','Recently ~ is increasing (open with what’s happening)','최근 혼자 사는 사람이 늘고 있다.'],['~(이)란 ~을/를 말한다','📖','~ means … (define the topic in your own words)','조기 교육이란 학교에 들어가기 전에 받는 교육을 말한다.'],['~에는 장점도 있지만 문제점도 있다','⚖️','~ has good points but also problems (bridge to the body)','인터넷에는 장점도 있지만 문제점도 있다.'],['먼저 ~ 또한 ~','🔢','First ~, also ~ (list your points)','먼저 시간을 아낄 수 있다. 또한 비용도 줄일 수 있다.'],['그 이유는 ~기 때문이다','💡','The reason is that ~ (give a reason)','그 이유는 사람마다 생각이 다르기 때문이다.'],['예를 들어 ~','🧪','For example ~ (add an example)','예를 들어 매일 30분씩 운동을 하면 건강해진다.'],['반면 ~','↔️','On the other hand ~ (turn to the other side)','반면 지나친 칭찬은 부담이 될 수 있다.'],['~기 쉽다','⚠️','~ easily happens (state a risk)','스트레스를 받으면 공부에 흥미를 잃기 쉽다.'],['나는 ~에 찬성한다','🗳️','I agree with ~ (state your position)','나는 교복을 입는 것에 찬성한다.'],['따라서 ~아/어야 한다','🎯','Therefore we must ~ (the conclusion)','따라서 아이의 의견을 먼저 존중해야 한다.'],['이처럼 ~다면 ~ㄹ 것이다','🌱','Like this, if ~ then ~ will … (last sentence)','이처럼 서로 노력한다면 더 좋은 사회가 될 것이다.'],['~기 위해서는 ~아/어야 한다','🛠️','To ~, we must ~ (answer “어떻게 해야 하는가?”)','문제를 해결하기 위해서는 서로 대화해야 한다.'],['~은/는 ~에 긍정적인/부정적인 영향을 미친다','🌊','~ has a good/bad effect on ~','스마트폰은 아이의 수면에 부정적인 영향을 미친다.'],['첫째 ~ 둘째 ~','1️⃣','First ~, second ~ (list two reasons)','첫째, 시간을 아낄 수 있다. 둘째, 돈을 절약할 수 있다.']];
window.L6FRAMES=FRAMES;
const M54='조기 교육이란 학교에 들어가기 전의 아이들에게 음악이나 외국어 등 다양한 교육을 하는 것을 말한다. 요즘 주위에서 어릴 때부터 영어나 피아노 등을 배우는 아이들을 흔히 볼 수 있다. 이러한 조기 교육에는 장점도 있지만 문제점도 있다.\n먼저 조기 교육의 장점은 아이의 재능을 일찍 발견하고 키울 수 있다는 것이다. 실제로 예술 분야에서 이름을 알린 사람들 중에는 어릴 때부터 교육을 받은 경우가 많다. 또한 어릴 때 외국어나 악기를 배우면 아이의 학업 경쟁력을 높일 수 있다. 어릴 때 익힌 외국어 발음이나 악기 연주 실력은 나이가 들어서 배운 것보다 자연스러운 경우가 많기 때문이다.\n반면 조기 교육은 아이의 뜻보다 부모의 지나친 관심과 욕심에 따라 이루어지는 경우가 많다는 문제가 있다. 원하지 않는 공부를 억지로 하다 보면 아이가 스트레스를 받아 오히려 공부에 흥미를 잃을 수 있다. 또한 이러한 스트레스는 아이의 정서 발달에도 나쁜 영향을 미칠 수 있다.\n나는 조기 교육에 조건부로 찬성한다. 아이가 스스로 흥미를 느끼고 즐겁게 배울 수 있다면 조기 교육은 재능을 키우는 좋은 기회가 될 수 있기 때문이다. 그러나 부모의 욕심 때문에 아이에게 억지로 시키는 교육은 얻는 것보다 잃는 것이 더 많다. 따라서 조기 교육을 할 때는 무엇보다 아이의 흥미와 의견을 먼저 존중해야 한다.';
const P54='칭찬은 다른 사람의 좋은 점이나 잘한 일을 높이 평가하여 말하는 것이다. 우리는 일상생활에서 가족, 친구, 동료와 칭찬을 주고받으며 살아간다. 칭찬은 사람에게 큰 힘이 되지만 잘못된 칭찬은 오히려 부작용을 낳기도 한다.\n칭찬의 긍정적인 면은 자신감과 의욕을 높여 준다는 것이다. 칭찬을 받은 사람은 자신의 노력이 인정받았다고 느끼고 더 열심히 하려는 동기를 얻는다. 예를 들어 시험을 잘 본 학생에게 “그동안 정말 열심히 했구나”라고 말해 주면 그 학생은 다음 시험도 더 열심히 준비하게 된다. 또한 칭찬은 사람 사이의 관계를 부드럽게 만들어 준다.\n그러나 칭찬에는 부정적인 면도 있다. 지나친 칭찬은 상대방에게 계속 잘해야 한다는 부담을 줄 수 있다. 그리고 결과만 칭찬받은 사람은 실패를 두려워하여 어려운 일에 도전하지 않으려고 할 수도 있다.\n따라서 바람직한 칭찬을 하기 위해서는 결과보다 과정을 칭찬해야 한다. 예를 들어 “똑똑하구나”라는 말보다 “끝까지 노력하는 모습이 멋지다”라는 말이 더 효과적이다. 또한 칭찬은 구체적이고 진심이 담겨 있어야 한다. 막연하고 습관적인 칭찬은 상대에게 믿음을 주지 못한다. 그런 칭찬은 형식적인 인사로만 들리기 때문이다. 이처럼 올바른 방법으로 칭찬한다면 칭찬은 사람을 성장시키는 좋은 선물이 될 것이다.';
U.push({id:'e54',lv:6,ch:4,q:'쓰기 54번',e:'🖋️',ko:'논술문 600~700자',en:'The big essay',facts:['600–700자','50점','3 guiding questions'],
 eli5:`<p>🖋️ The final boss: a 600–700 character opinion essay. The prompt gives a topic and <b>three questions</b>. Answer all three, in order, and you have your essay.</p><p>Shape: <b>서론</b> (what it is, what’s happening) → <b>본론</b> (questions 1 and 2) → <b>결론</b> (question 3: your opinion + reasons). Don’t copy the prompt’s sentences, write in -(ㄴ/는)다 style, and never write a title.</p>`,
 recipe:[['🗂️','Know the topic families (p.273): they cycle.'],['🧱','Outline first: 4 paragraphs: 서론 / ① / ② / ③ + 결론. New idea = new paragraph.'],['✍️','-(ㄴ/는)다 style only; don’t copy the prompt word for word.'],['🧱','Use the sentence frames (next steps): Beginners can build a full essay from 8–10 of them.'],['✅','Accuracy first: grammar, spelling and spacing errors cost points. Use varied expressions only when you’re sure of them.'],['🔢','Aim for about 650 characters (spaces count). Under 600 loses points.']],
 steps:[{k:'recipe',rq:[['In 54 I can copy the prompt’s sentences to save time.',false,'The instructions forbid copying the prompt word for word.'],['The three questions in the prompt give me the structure of my essay.',true,'Yes: Q1 and Q2 = body, Q3 = conclusion.']]},
  {k:'rank',title:'🗂️ 54번 topic families (p.273–274)',rk:'e54t',quiz:false,data:()=>TOP},
  {k:'rank',title:'🧱 54번 sentence frames: tap to hear each one used in a sentence. Learn these and every essay has a skeleton.',rk:'e54f',n:8,clue:'en',ask:'Which frame does this job?',say:i=>[FRAMES[i][3],''],data:()=>FRAMES},
  {k:'walk',items:[{id:'e54w',src:'60회 쓰기 54번',topic:'조기 교육의 장점과 문제점',info:['요즘은 아이가 학교에 들어가기 전 어릴 때부터 악기나 외국어 등 여러 가지를 교육하는 경우가 많다. 이러한 조기 교육은 좋은 점도 있지만 문제점도 있다. 아래의 내용을 중심으로 \'조기 교육의 장점과 문제점\'에 대해 자신의 의견을 쓰라.','① 조기 교육의 장점은 무엇인가?','② 조기 교육의 문제점은 무엇인가?','③ 조기 교육에 찬성하는가, 반대하는가? 근거를 들어 자신의 의견을 쓰라.'],model:M54,len:'600~700',plan:['서론: 조기 교육이란? + 요즘 현황 + 장점도 문제점도 있다.','본론: ① 장점 (재능 발견, 경쟁력, 다양한 경험) ② 문제점 (부모의 강요, 스트레스, 정서 발달).','결론: ③ 찬성/반대 + 근거. (The model answer was written by me following the book’s outline on p.275.)']}]},
  {k:'game',intro:'🧱 Rebuild the model essay: put its sentences back in order (introduction and conclusion).',g:{type:'order',goal:'Tap the sentences in order.',sets:[{s:{'가':'조기 교육이란 학교에 들어가기 전의 아이들에게 음악이나 외국어 등 다양한 교육을 하는 것을 말한다.','나':'이러한 조기 교육에는 장점도 있지만 문제점도 있다.','다':'요즘 주위에서 어릴 때부터 영어나 피아노 등을 배우는 아이들을 흔히 볼 수 있다.','라':'먼저 조기 교육의 장점은 아이의 재능을 일찍 발견하고 키울 수 있다는 것이다.'},ans:['가','다','나','라'],why:'Definition → what’s happening now → “there are pros and cons” → 먼저 (first pro).'},{s:{'가':'나는 조기 교육에 조건부로 찬성한다.','나':'따라서 조기 교육을 할 때는 무엇보다 아이의 흥미와 의견을 먼저 존중해야 한다.','다':'아이가 스스로 흥미를 느끼고 즐겁게 배울 수 있다면 조기 교육은 좋은 기회가 될 수 있기 때문이다.','라':'그러나 부모의 욕심 때문에 억지로 시키는 교육은 얻는 것보다 잃는 것이 더 많다.'},ans:['가','다','라','나'],why:'Opinion → reason (-기 때문이다) → but → 따라서 (final message).'}]}},
  {k:'prac',pass:1,items:[{id:'e54p1',topic:'칭찬의 긍정적인 면과 부정적인 면',info:['칭찬은 사람에게 힘을 주지만 지나친 칭찬은 오히려 부담이 되기도 한다. 아래의 내용을 중심으로 자신의 생각을 쓰라.','① 칭찬의 긍정적인 면은 무엇인가?','② 칭찬의 부정적인 면은 무엇인가?','③ 바람직한 칭찬을 하기 위해서는 어떻게 해야 하는가?'],model:P54,len:'600~700'}]}],
 recap:['3 questions = your outline.','4 paragraphs: 서론 / ① / ② / ③ + 결론.','-다 style, no title, no copying, ~650자.','💬 Paste essays in chat for grading.']});
// 54 goes first: it’s worth 50 points, so start it early.
const ei=U.findIndex(u=>u.id==='e54');if(ei>0)U.unshift(...U.splice(ei,1));
})();
