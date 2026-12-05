// 🪜 Ladders for the 광고 단어 rooms, built from the room's own words and ads: word → clue → ad → another ad → test.
(()=>{
const W=typeof window!=='undefined'?window:global.window;
W.VLAD=(W.VR||[]).map(R=>{const [p1,p2,p3]=R.p,ck=p=>p.k[p.sig]||p.k[0];
  const hls=p=>p.k.map(k=>k[0]).filter(k=>p.ad[0].includes(k));
  const tw=R.twins||'',others=p=>R.p.filter(x=>x!==p&&!(tw.includes(p.w)&&tw.includes(x.w)));
  return {id:'vr'+R.id,hook:'Ads hide the product’s name. Collect 2–3 clue words, then ask: what ONE thing does all of this? That’s the answer.',rungs:[
   {ko:p1.w,en:p1.en,hl:p1.w,nw:`${p1.e} A product word. Tap ▶, then say it out loud.`,q:{p:`${p1.w} means…`,o:[p1.en,others(p1)[0].en],a:0}},
   {ko:ck(p1)[0],en:ck(p1)[2],hl:ck(p1)[0],nw:`🔑 The strongest clue word for ${p1.w}. Ads say THIS instead of the product’s name.`,q:{p:`Which product does “${ck(p1)[0]}” point to?`,o:[p1.w,(others(p1).find(x=>x!==p2)||others(p1)[0]).w],a:0}},
   {ko:p1.ad[0],en:p1.ad[1],hl:hls(p1),nw:'A real ad sentence. The yellow words are clues. Clues → product.',q:{p:'What is this ad selling?',o:[p1.w,...others(p1).filter(x=>x!==p2||!tw.includes(p1.w)).slice(0,2).map(x=>x.w)],a:0}},
   {ko:p2.ad[0],en:p2.ad[1],hl:hls(p2),nw:`Another ad from this room. Clues: ${p2.k.slice(0,3).map(k=>k[0]).join(', ')}.`,q:{p:'What is this ad selling?',o:[p2.w,...others(p2).filter(x=>x!==p3).slice(0,2).map(x=>x.w)],a:0}},
   {ko:p3.ad[0],en:p3.ad[1],hl:hls(p3),tag:'real test level',nw:'Real test! Same as 읽기 5: find the clue words, then name the product.',q:{p:'무엇에 대한 광고인지 고르십시오.',o:[p3.w,...others(p3).slice(0,3).map(x=>x.w)],a:0,why:`Clues: ${p3.k.map(k=>k[0]).join(', ')} → ${p3.w} (${p3.en}).`}}]}});
})();
