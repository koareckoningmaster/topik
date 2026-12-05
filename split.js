// Splits long spoken lines into sentence-sized lines (for replay, shadowing and word catch).
// Used by the app at load time and by l3/jobs.js when generating audio, so clip names (id_k) match.
(()=>{
const W=typeof window!=='undefined'?window:global.window;
const cut=t=>{if(t.length<=60)return[t];const p=t.split(/(?<=[.?!])\s+/).filter(Boolean);if(p.length<2)return[t];
  const out=[];for(const s of p){if(out.length&&(out[out.length-1].length<15))out[out.length-1]+=' '+s;else out.push(s)}
  if(out.length>1&&out[out.length-1].length<15){const l=out.pop();out[out.length-1]+=' '+l}return out};
const one=it=>{if(!it||!Array.isArray(it.lines)||it._split)return;const map=[],nl=[];
  it.lines.forEach((l,k)=>cut(l[1]).forEach(s=>{map.push(k);nl.push([l[0],s])}));it._split=1;
  if(it.catch&&it.catch.k==null){it.catch.k=nl.findIndex(x=>x[1].includes(it.catch.w));if(nl.length===it.lines.length)return}
  if(nl.length===it.lines.length)return;
  it.lines=nl;it._did=1;
  if(Array.isArray(it.sig))it.sig=nl.map((x,j)=>j).filter(j=>it.sig.includes(map[j]));
  if(it.catch&&!(it.catch.k>=0&&nl[it.catch.k]&&nl[it.catch.k][1].includes(it.catch.w))){const c=it.catch;const j=nl.findIndex((x,j)=>map[j]===c.k&&x[1].includes(c.w));if(j>=0)c.k=j}};
W.SPLITALL=()=>{const its=[];
  for(const k of ['L3U','L4U','L5U','L6U'])for(const u of W[k]||[])for(const s of u.steps||[])if(s.items)its.push(...s.items);
  for(const k of ['MOCK3L','MOCK4L','MOCK5L','MOCK6L'])its.push(...(W[k]||[]));
  for(const g of W.GYM||[])its.push(...g.items);
  its.forEach(one)};
})();
