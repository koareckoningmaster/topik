/* X7 pronunciation line: rule-based, word by word, silent when unsure (linguist-checked before it ships).
   Rules: 연음 (liaison), ㅎ탈락, 격음화, 비음화, 경음화 (obstruent + plain), 유음화, final neutralisation.
   Silent on: non-initial 의, possible ㄴ-insertion (coda + 이/야/여/요/유), unknown patterns. */
(()=>{
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.split(''),JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'.split(''),JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const dec=c=>{const n=c.charCodeAt(0)-0xac00;if(n<0||n>11171)return null;return [CHO[Math.floor(n/588)],JUNG[Math.floor(n%588/28)],JONG[n%28]]};
const com=(a,b,c)=>String.fromCharCode(0xac00+CHO.indexOf(a)*588+JUNG.indexOf(b)*28+JONG.indexOf(c||''));
const EXC={'맛있어요':'마시써요','맛있다':'마싣따','맛없어요':'마덥써요','멋있어요':'머시써요','했다':'핻따','있다':'읻따','없다':'업따','같아요':'가타요','좋아요':'조아요','많아요':'마나요','싫어요':'시러요','괜찮아요':'괜차나요'};
/* representative (neutralised) coda */
const REP={'ㄱ':'ㄱ','ㄲ':'ㄱ','ㅋ':'ㄱ','ㄳ':'ㄱ','ㄺ':'ㄱ','ㄴ':'ㄴ','ㄵ':'ㄴ','ㄶ':'ㄴ','ㄷ':'ㄷ','ㅅ':'ㄷ','ㅆ':'ㄷ','ㅈ':'ㄷ','ㅊ':'ㄷ','ㅌ':'ㄷ','ㅎ':'ㄷ','ㄹ':'ㄹ','ㄼ':'ㄹ','ㄽ':'ㄹ','ㄾ':'ㄹ','ㅀ':'ㄹ','ㄻ':'ㅁ','ㅁ':'ㅁ','ㅂ':'ㅂ','ㅍ':'ㅂ','ㅄ':'ㅂ','ㄿ':'ㅂ','ㅇ':'ㅇ'};
const SPLIT={'ㄳ':['ㄱ','ㅅ'],'ㄵ':['ㄴ','ㅈ'],'ㄶ':['ㄴ','ㅎ'],'ㄺ':['ㄹ','ㄱ'],'ㄻ':['ㄹ','ㅁ'],'ㄼ':['ㄹ','ㅂ'],'ㄽ':['ㄹ','ㅅ'],'ㄾ':['ㄹ','ㅌ'],'ㄿ':['ㄹ','ㅍ'],'ㅀ':['ㄹ','ㅎ'],'ㅄ':['ㅂ','ㅅ']};
const TENSE={'ㄱ':'ㄲ','ㄷ':'ㄸ','ㅂ':'ㅃ','ㅅ':'ㅆ','ㅈ':'ㅉ'},ASP={'ㄱ':'ㅋ','ㄷ':'ㅌ','ㅂ':'ㅍ','ㅈ':'ㅊ'};
const LEX={'장난감':'장난깜','싫증':'실쯩','문법':'문뻡','인기':'인끼','여권':'여꿘','물가':'물까','글자':'글짜','한자':'한짜','사건':'사껀','일정':'일쩡','결정':'결쩡','발전':'발쩐','갈등':'갈뜽','실수':'실쑤','열정':'열쩡','물질':'물찔','면접관':'면접꽌','덕분':'덕뿐','가능성':'가능썽','효과':'효과'};
function word(w){const r=word0(w);return r}
function word0(w0){if(EXC[w0])return EXC[w0];let w=w0;for(const k in LEX){if(w.includes(k)){w=w.replace(k,LEX[k]);break}}const r=word1(w);const out=r||w;return out===w0?null:out}
function word1(w){if(EXC[w])return EXC[w];const S=[...w].map(dec);if(S.some(x=>!x)||S.length<2)return null;
  for(let i=1;i<S.length;i++)if(S[i][0]==='ㅇ'&&S[i][1]==='ㅢ')return null;           /* non-initial 의: silent */
  for(let i=0;i+1<S.length;i++){const c=S[i][2],n=S[i+1];if(c&&c!=='ㅇ'&&n[0]==='ㅇ'&&['ㅣ','ㅑ','ㅕ','ㅛ','ㅠ'].includes(n[1]))return null} /* ㄴ-insertion risk */
  for(let i=0;i+1<S.length;i++){let [a,b,c]=S[i],[d,e,f]=S[i+1];if(!c)continue;
    if(d==='ㅇ'){ /* liaison / ㅎ-drop */
      if(c==='ㅎ'){S[i][2]='';continue}if(c==='ㄶ'){S[i][2]='';S[i+1][0]='ㄴ';continue}if(c==='ㅀ'){S[i][2]='';S[i+1][0]='ㄹ';continue}
      if(c==='ㅇ')continue;if(SPLIT[c]){S[i][2]=SPLIT[c][0];S[i+1][0]=SPLIT[c][1]==='ㅅ'?'ㅆ':SPLIT[c][1];continue}
      S[i][2]='';S[i+1][0]=c;continue}
    if(d==='ㅎ'&&ASP[REP[c]]&&REP[c]!=='ㄹ'){S[i][2]=SPLIT[c]?SPLIT[c][0]:'';S[i+1][0]=ASP[REP[c]];continue}           /* 축하→추카 */
    if((c==='ㅎ'||c==='ㄶ'||c==='ㅀ')&&ASP[d]){S[i][2]=c==='ㅎ'?'':SPLIT[c][0];S[i+1][0]=ASP[d];continue}                   /* 좋다→조타 */
    if((c==='ㅎ'||c==='ㄶ'||c==='ㅀ')&&d==='ㅅ'){S[i][2]=c==='ㅎ'?'':SPLIT[c][0];S[i+1][0]='ㅆ';continue}
    if((c==='ㅎ')&&d==='ㄴ'){S[i][2]='ㄴ';continue}                                                                       /* 놓는→논는 */
    const r=REP[c];
    if(d==='ㄴ'||d==='ㅁ'){ if(r==='ㄱ'){S[i][2]='ㅇ';continue} if(r==='ㄷ'){S[i][2]='ㄴ';continue} if(r==='ㅂ'){S[i][2]='ㅁ';continue} }
    if(d==='ㄹ'&&(r==='ㄱ'||r==='ㅂ'||r==='ㅁ'||r==='ㅇ')){ if(r==='ㄱ')S[i][2]='ㅇ';if(r==='ㅂ')S[i][2]='ㅁ';S[i+1][0]='ㄴ';continue}
    if(r==='ㄴ'&&d==='ㄹ'){S[i][2]='ㄹ';continue}if(r==='ㄹ'&&d==='ㄴ'&&!SPLIT[c]){S[i+1][0]='ㄹ';continue}
    if(c==='ㄺ'&&d==='ㄱ'){S[i][2]='ㄹ';S[i+1][0]='ㄲ';continue}                                                       /* 읽고→일꼬 */
    if((r==='ㄱ'||r==='ㄷ'||r==='ㅂ')&&TENSE[d]){S[i][2]=SPLIT[c]?(c==='ㄺ'?'ㄱ':SPLIT[c][0]==='ㄹ'?'ㅂ':SPLIT[c][0]):r;S[i+1][0]=TENSE[d];continue}
    if(SPLIT[c])S[i][2]=REP[c];}
  S.forEach(x=>{if(['ㅈ','ㅉ','ㅊ'].includes(x[0])&&x[1]==='ㅕ')x[1]='ㅓ'});
  const out=S.map(x=>com(x[0],x[1],x[2])).join('');return out===w?null:out}
function line(t){const seen=new Set(),out=[];(String(t).match(/[가-힣]+/g)||[]).forEach(x=>{if(seen.has(x))return;seen.add(x);const r=word(x);if(r)out.push(`${x} [${r}]`)});return out.length?out.join(' · '):null}
window.PRON={word,line};
})();
window.PRON_OK=true;
