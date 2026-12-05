/* ===== A14: one original SVG icon set (24px grid, 2px stroke, angular 45° corners), used in neon chrome only.
   Every icon keeps its text label next to it. Emoji stay in content and reward moments. ===== */
(()=>{
const P={
 today:'M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z',
 review:'M4 10 V7 L7 4 H17 L20 7 M20 3 V7 H16 M20 14 V17 L17 20 H7 L4 17 M4 21 V17 H8',
 gym:'M4 16 V12 L7 6 L12 4 L17 6 L20 12 V16 M4 15 H8 V20 H4 Z M16 15 H20 V20 H16 Z',
 learn:'M4 5 H10 L12 7 L14 5 H20 V18 H14 L12 20 L10 18 H4 Z M12 7 V20',
 tests:'M6 3 H15 L19 7 V21 H6 Z M15 3 V7 H19 M9 14 L11 16 L15 11',
 grammar:'M4 12 H10 L14 6 H20 M10 12 L14 18 H20 M17 3 L20 6 L17 9 M17 15 L20 18 L17 21',
 unit:'M12 3 L21 8 L12 13 L3 8 Z M3 12 L12 17 L21 12 M3 16 L12 21 L21 16',
 write:'M15 4 L20 9 L9 20 H4 V15 Z M13 6 L18 11',
 play:'M3 12 H5 M7 8 V16 M11 5 V19 M15 9 V15 M19 11 V13',
 checkpoint:'M6 21 V4 H17 L15 8 L17 12 H6',
 bonus:'M13 2 L5 14 H11 L10 22 L19 9 H13 Z',
 book:'M5 4 H17 L19 6 V20 H7 L5 18 Z M5 18 H17 V4',
 ads:'M3 12 L12 3 H20 V11 L11 20 Z M15 6 H17 V8 H15 Z',
 spoken:'M4 5 H20 V16 H11 L6 20 V16 H4 Z M8 10 H8.5 M12 10 H12.5 M16 10 H16.5',
 topics:'M12 3 L21 12 L12 21 L3 12 Z M12 8 L16 12 L12 16 L8 12 Z',
 mock:'M9 2 H15 M12 2 V5 M12 5 L19 9 V17 L12 21 L5 17 V9 Z M12 9 V13 H15',
 flag:'M5 21 V3 M5 4 H19 V13 H5 M5 8.5 H19 M9.5 4 V13 M14 4 V13',
 cards:'M7 3 H19 V17 M4 7 H16 V21 H4 Z',
 meet:'M2 12 L7 6 H17 L22 12 L17 18 H7 Z M12 9 L15 12 L12 15 L9 12 Z',
 ladder:'M7 3 V21 M17 3 V21 M7 7 H17 M7 12 H17 M7 17 H17',
 recipe:'M4 6 H6 M9 6 H20 M4 12 H6 M9 12 H20 M4 18 H6 M9 18 H20',
 walk:'M4 4 H15 V15 H4 Z M15 15 L21 21',
 rank:'M4 20 V12 H9 V20 M10 20 V6 H15 V20 M16 20 V9 H21 V20',
 game:'M6 8 H18 L22 17 L18 19 L15 15 H9 L6 19 L2 17 Z M8 10 V14 M6 12 H10 M15 11 H16 M17 13 H18',
 link:'M9 15 L15 9 M7 11 L4 14 L10 20 L13 17 M17 13 L20 10 L14 4 L11 7',
 sticker:'M12 3 L14.5 8.5 L20.5 9 L16 13 L17.5 19 L12 16 L6.5 19 L8 13 L3.5 9 L9.5 8.5 Z',
 watch:'M3 5 H21 V19 H3 Z M10 9 L15 12 L10 15 Z',
 spot:'M4 4 H15 V15 H4 Z M15 15 L21 21 M8 7.5 H11 V9.5 L9.5 11 M9.5 12.5 V13',
 build:'M3 13 H11 V21 H3 Z M13 13 H21 V21 H13 Z M8 3 H16 V11 H8 Z',
 ear:'M7 9 L10 4 H15 L18 8 V12 L14 16 V19 L11 21 H8 M10 10 L12 8 L14 10 L12 13',
 lock:'M6 11 H18 V21 H6 Z M8 11 V7 L10 4 H14 L16 7 V11',
 slow:'M10 7 L15 12 L10 17',
 fast:'M5 7 L10 12 L5 17 M12 7 L17 12 L12 17',
 guide:'M5 3 H19 V21 H5 Z M9 8 H15 M9 12 H15 M9 16 H13',
 help:'M12 3 L21 12 L12 21 L3 12 Z M10 10 L12 8 L14 10 L12 12.5 V13.5 M12 16 V16.5',
 todo:'M5 4 H19 V20 H5 Z M8 9 L10 11 L13 8 M8 15 H16',
 check:'M5 12 L10 17 L19 7',
 x:'M6 6 L18 18 M18 6 L6 18'};
const EMO={'🏠':'today','🔁':'review','🎧':'gym','📚':'learn','📝':'tests','✨':'grammar','📗':'book','📘':'book','📕':'book','📓':'book','✍️':'write','🎒':'play','📌':'checkpoint','🚀':'bonus','🧩':'grammar','🛍️':'ads','🗣️':'spoken','🎯':'topics','🟢':'mock','🔵':'mock','🟣':'mock','⚫':'mock','🏁':'flag','📒':'cards','👀':'meet','🪜':'ladder','🍳':'recipe','🔍':'walk','📚 ':'rank','🎮':'game','✏️':'write','🔗':'link','🏅':'sticker','🤔':'spot','👂':'ear','🕵️':'walk','🐢':'slow','⚡':'fast','📋':'todo','❓':'help','📖':'guide','🔍 ':'walk'};
const TINT={gym:'c',play:'c',ear:'c',grammar:'m',write:'m',unit:'v',book:'v',review:'g',checkpoint:'y',bonus:'y',mock:'c',flag:'y',cards:'y',ads:'m',spoken:'c',topics:'m'};
const svg=n=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
window.ICON=svg;window.ICONP=P;
const SEL='.bnav .bi,.tki,.hi,.path button>span,.sl li>span';
const LEAD='h1.pt,h2.sec,.howrow,details>summary,.crow .chip,.ttx';
const DOTS={'🟢':'ok','🔵':'blue','🟣':'nm','⚫':'soft'};
function lead(neon){document.querySelectorAll(LEAD).forEach(el=>{const f=el.firstChild;
  if(neon){if(el.querySelector(':scope>.lic')||!f||f.nodeType!==3)return;const m=f.data.match(/^\s*(\S+?)\s/u);if(!m)return;const e=m[1];
    if(DOTS[e]){f.data=f.data.slice(m[0].length);el.insertAdjacentHTML('afterbegin',`<span class="lic ldot" data-emo="${e}" style="--dc:var(--${DOTS[e]})"></span>`);return}
    const n=EMO[e];if(!n||n==='book'&&!el.matches('h1.pt'))return;f.data=f.data.slice(m[0].length);el.insertAdjacentHTML('afterbegin',`<span class="lic icot t-${TINT[n]||'n'}" data-emo="${e}">${svg(n)}</span>`)}
  else{const s=el.querySelector(':scope>.lic');if(s){s.replaceWith(document.createTextNode(s.dataset.emo+' '))}}})}
function swap(){const neon=document.documentElement.classList.contains('neon');lead(neon);
  document.querySelectorAll(SEL).forEach(el=>{
    if(neon){if(el.dataset.ico)return;const e=el.textContent.trim();let n=EMO[e];if(!n&&el.closest('.path')&&e==='📚')n='rank';if(!n)return;el.dataset.emo=e;el.dataset.ico=n;el.innerHTML=svg(n);el.classList.add('icot','t-'+(TINT[n]||'n'))}
    else if(el.dataset.ico){el.textContent=el.dataset.emo;delete el.dataset.ico;el.className=el.className.replace(/\s?(icot|t-\w)\b/g,'')}})}
let q=0;const kick=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;swap()})};
new MutationObserver(kick).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
window.ICONSWAP=swap;
})();
