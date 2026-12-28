"use strict";
const test=require("node:test"), assert=require("node:assert/strict");
const B=require("../calcul.js"), M=require("../exemples.js");
const raw=s=>new TextEncoder().encode(s);
const round=p=>B.decode(raw(B.encode(p)));
function random(seed=2741) {
  let x=seed>>>0;
  return size=>{ x=(Math.imul(1664525,x)+1013904223)>>>0; return Math.floor(x*size/4294967296); };
}
function oracle(rows,caps) {
  let best=Infinity, leaves=0;
  function visit(i,score) {
    if(i===rows.length){leaves++;best=Math.min(best,score);return;}
    for(let j=0;j<caps.length;j++) if(caps[j]>0) {
      caps[j]--; visit(i+1,score+rows[i][j]); caps[j]++;
    }
  }
  visit(0,0);
  return {best,leaves};
}
test("Un choix local gaspille la teinte indispensable à la dernière case",()=>{
  const costs=[[1,4,8],[3,0,2],[0,11,13]];
  assert.deepEqual(B.assign(costs,[1,1,1]),[1,2,0]);
  assert.equal(oracle(costs,[1,1,1]).best,6);
  assert.throws(()=>B.assign(costs,[1,1,0]),/capacité/);
});
test("Affectations comparées à toutes les possibilités de 2 500 petits stocks",t=>{
  const rand=random();
  let checks=0;
  for(let r=0;r<2500;r++){
    const k=2+rand(3), n=1+rand(7), cap=Array(k).fill(0);
    for(let j=0, count=n+rand(4);j<count;j++) cap[rand(k)]++;
    const costs=Array.from({length:n},()=>Array.from({length:k},()=>rand(13)));
    const {best,leaves}=oracle(costs,[...cap]);
    const assigned=B.assign(costs,cap);
    assert.equal(assigned.length,n);
    assert.equal(assigned.reduce((s,c,i)=>s+costs[i][c],0),best);
    for(let c=0;c<k;c++) assert.ok(assigned.filter(a=>a===c).length<=cap[c]);
    checks+=leaves;
  }
  t.diagnostic(`${checks} répartitions complètes énumérées`);
});
test("La tulipe reprend exactement à 32 pièces et respecte le rouge imposé",()=>{
  const short=M.tulipe(), before=B.encode(short), failure=B.solve(short);
  assert.deepEqual(short.laid,["AABAABAA","AABBBBAA"]);
  assert.equal(failure.gap,1);assert.equal(failure.open,32);
  assert.throws(()=>B.advance(short,3),/stock/);
  assert.equal(B.encode(short),before);
  const p=round(short);
  assert.deepEqual(p,short);
  p.palette[2].stock="9";
  const r=B.remember(p);
  assert.equal(r.ok,true);
  assert.equal(r.layout.slice(0,16),short.laid.join(""));
  assert.equal(r.layout[18],"B");
  assert.deepEqual(r.pots.map(c=>c.need),[20,3,9]);
  assert.equal(r.extra,0);
  assert.deepEqual(B.solve(round(p)),r);
});
test("Une réservation impossible bloque aussi avec un excédent total",()=>{
  const p=M.tulipe(); p.palette[1].stock="0"; p.palette[0].stock="99";
  const r=B.solve(p);
  assert.equal(r.ok,false); assert.equal(r.gap,0);
  assert.deepEqual(r.blocked,[{code:"B",missing:1}]);
  assert.equal(B.solve(B.pin(p,18,".")).ok,true);
  assert.throws(()=>B.pin(p,15,"B"),/modifiée/);
});
test("Avancer ne change aucune case et décompte les rangs une seule fois",()=>{
  let p=M.agrumes();
  const a=B.solve(p), initial=JSON.stringify(p);
  assert.equal(a.open,468); assert.equal(a.extra,26);
  const many=B.advance(p,9);
  assert.equal(JSON.stringify(p),initial);
  for(let y=1;y<=p.h;y++){
    p=B.advance(p,y);
    const r=B.solve(p);
    assert.equal(r.layout,a.layout);
    assert.equal(r.open,p.w*(p.h-y));
    assert.equal(r.extra,a.extra);
    assert.equal(r.pots.reduce((s,c)=>s+c.done,0),p.w*y);
    assert.deepEqual(r.pots.map(c=>c.left),a.pots.map(c=>c.left));
    if(y===9) assert.deepEqual(p,many);
  }
  assert.throws(()=>B.advance(p,p.h),/libre/);
});
test("Une reprise extérieure conserve le stock saisi et refuse un code inconnu",()=>{
  const p=M.tulipe();p.pins=".".repeat(48);p.laid=[];
  const q=B.record(p,"ABAB ABAB\r\ncc cc abba");
  assert.deepEqual(q.laid,["ABABABAB","CCCCABBA"]);
  assert.deepEqual(q.palette,p.palette);
  assert.throws(()=>B.record(p,"ABC"),/3 lettres/);
  assert.throws(()=>B.record(p,"ABCXAAAA"),/colonne 4/);
  assert.throws(()=>B.record(q,"AAAAAAAA"),/déjà/);
  assert.throws(()=>B.record(B.pin(p,0,"C"),"AAAAAAAA"),/réservation/);
});
test("Les égalités conservent la proposition courante, jamais au détriment de la couleur",()=>{
  const p=B.project("Motif",2,2,["#101010","#101010","#101010","#101010"],
    [{code:"A",name:"Nuit",hex:"#101010",stock:"2"},{code:"B",name:"Lune",hex:"#101010",stock:"2"}]);
  p.prior="ABBA";
  assert.equal(B.solve(p).layout,"ABBA");
  p.target[0]="#ffffff"; p.palette[1].hex="#ffffff";
  assert.equal(B.solve(p).layout[0],"B");
});
test("Les erreurs de fichier ne deviennent jamais des consignes de pose",()=>{
  const p=M.tulipe();
  for(const bad of [{format:"autre"},{version:2},{w:37},{h:-1},{laid:["AAAAA"]},{target:[]},
    {pins:"AA"},{prior:"C".repeat(48)},{title:"abc\nx"},{x:3},{palette:[p.palette[0],p.palette[0]]},
    {palette:[...p.palette,{code:"D",hex:"#000000",stock:2,name:"c"}]}]){
    assert.throws(()=>B.decode(raw(JSON.stringify({...p,...bad}))));
  }
  for(const b of [new Uint8Array(),raw("["),new Uint8Array(131073),new Uint8Array([0xc0,0xff])])
    assert.throws(()=>B.decode(b));
  for (const s of ["", "12.5","-1","1e3","12345","abc"]){
    const copy=round(p); copy.palette[1].stock=s;
    const restored=round(copy);
    assert.equal(restored.palette[1].stock,s); assert.equal(B.solve(restored).reason,"number");
  }
});
