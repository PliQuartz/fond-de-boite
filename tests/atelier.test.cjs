"use strict";
const test=require("node:test"), assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const B=require("../calcul.js"),M=require("../exemples.js"),R=require("../image.js"),F=require("../feuille.js");
const read=name=>fs.readFileSync(path.join(__dirname,"..","exemples",name));
const copy=p=>B.decode(Buffer.from(B.encode(p)));
const checkSheet=(p,r,svg)=>{
  assert.match(svg,/width="210mm" height="297mm"/);
  assert.equal((svg.match(/<circle /g)||[]).length,p.pins.replaceAll(".","").length);
  const rows=[...svg.matchAll(/<g data-rang="(\d+)" data-codes="([A-J]+)">([\s\S]*?)<\/g>/g)];
  assert.equal(rows.length,p.h);
  for(const [i,[,num,codes,body]] of rows.entries()){
    assert.equal(+num,i+1);
    assert.equal(codes,r.layout.slice(i*p.w,(i+1)*p.w));
    const text=[...body.matchAll(/<text [^>]+>([^<]+)<\/text>/g)].map(m=>m[1]);
    assert.equal(text[0],num);assert.equal(text.slice(1).join(""),codes);
    assert.equal(body.includes("<path"),i<p.laid.length);
    const fills=[...body.matchAll(/<rect [^>]*fill="(#[0-9a-fA-F]{6})"/g)].map(m=>m[1]);
    assert.deepEqual(fills,[...codes].map(c=>r.byCode[c].hex));
  }
  const legend=[...svg.matchAll(/data-pot="(.)" data-stock="(\d+)" data-besoin="(\d+)" data-reste="(\d+)"/g)];
  assert.equal(legend.length,p.palette.length);
  for(const [,code,total,need,left] of legend){
    const count=[...r.layout.slice(p.laid.length*p.w)].filter(c=>c===code).length;
    assert.equal(+total,+p.palette.find(c=>c.code===code).stock);
    assert.equal(+need,count);assert.equal(+left,+total-count);
  }
};

test("Les exemples fournis sont bien les trois projets de l’atelier",()=>{
  assert.deepEqual(B.decode(read("clementines.json")),M.agrumes());
  assert.deepEqual(B.decode(read("tulipe.json")),M.tulipe());
  assert.deepEqual(B.decode(read("hibou.json")),M.hibou());
  assert.deepEqual(R.dimensions(read("voilier.png")),{type:"image/png",w:140,h:110});
  assert.deepEqual(R.size(3600,1800),[26,13]);
  assert.deepEqual(R.size(1,300),[2,26]);
  const initial=B.solve(M.agrumes());
  assert.equal(initial.layout.slice(0,26),"AAGAAAAAAAAAAAABBAAAAAAAAA");
  assert.deepEqual(B.notation(M.agrumes(),initial.layout.slice(0,26)).map(t=>[t.code,t.n]),[["A",2],["G",1],["A",12],["B",2],["A",9]]);
});
test("En-têtes d’images et limites avant décodage",()=>{
  for(const input of [Buffer.alloc(0),Buffer.from("<svg/>"),Buffer.alloc(12*1024*1024+1),Buffer.from([255,216,255,255,255])])
    assert.throws(()=>R.dimensions(input));
  const png=read("voilier.png");
  png.writeUInt32BE(4000,16);png.writeUInt32BE(4000,20);assert.equal(R.dimensions(png).w,4000);
  png.writeUInt32BE(4001,16);assert.throws(()=>R.dimensions(png),/trop grande/);
  png.writeUInt32BE(0,16);assert.throws(()=>R.dimensions(png));
  png.write("acTL",37,"ascii");assert.throws(()=>R.dimensions(png),/animé/);
  const jpg=Buffer.from([255,216,255,224,0,4,1,2,255,194,0,8,8,0,96,0,241,1,255,217]);
  assert.deepEqual(R.dimensions(jpg),{w:241,h:96,type:"image/jpeg"});
  jpg[10]=8;assert.throws(()=>R.dimensions(jpg));
});
test("Les estimations ne permettent ni débit ni impression, même après réouverture",()=>{
  const p=copy({...M.agrumes(),estimated:true});
  assert.ok(B.solve(p).ok);assert.throws(()=>B.advance(p,1),/Confirmez/);
  assert.throws(()=>F.svg(p),/Confirmez/);assert.throws(()=>F.svg(M.tulipe()),/stock/);
  p.estimated=false;assert.equal(B.advance(p,1).laid.length,1);
});
test("La feuille conserve lettres, pictogrammes et comptes, y compris à la dernière ligne",()=>{
  const sample=M.tulipe();sample.palette[2].stock="9";
  sample.title=`L'été “verre” & <pluie> "A"`;
  sample.palette[0].name="Sable & soleil";
  const p=B.pin(sample,47,"C");
  const svg=F.svg(p);
  assert.match(svg,/L&apos;été “verre” &amp; &lt;pluie&gt; &quot;A&quot;/);
  assert.doesNotMatch(svg,/<script\b|<image\b|<foreignObject\b|\bhref=|<metadata\b/i);
  for(const q of [p,B.advance(p,4),B.advance(p,6),M.agrumes()]) checkSheet(q,B.solve(q),F.svg(q));
});
test("Les couleurs unies restent modifiables, les quantités suggérées se somment",()=>{
  assert.deepEqual(B.lab("#ff0000"),[628,225,126]);
  assert.deepEqual(B.lab("#000000"),[0,0,0]);assert.deepEqual(B.lab("#ffffff"),[1000,0,0]);
  assert.equal(B.ink("#ffffff"),"#000");assert.equal(B.ink("#101010"),"#fff");
  const mono=B.suggest(Array(9).fill("#b5a800"),10);
  assert.equal(mono.length,2);assert.equal(mono[0].stock,"9");assert.equal(mono[1].stock,"0");
  const img=Array.from({length:184},(_,n)=>B.hex([n,255-n,n%7]));
  for(const k of [2,4,5,10]){
    const sample=B.suggest(img,k);
    assert.ok(sample.length<=k);assert.equal(sample.reduce((s,x)=>s+Number(x.stock),0),img.length);
    assert.deepEqual(B.suggest(img,k),sample);
  }
});
test("Les grands écarts de couleur, la capacité nulle et la grille maximale restent contrôlés",()=>{
  const palette=[...B.CODES].map((code,i)=>({code,hex:B.hex([i,i,i]),stock:i===9?"1296":"0",name:"M".repeat(22)}));
  const p=B.project("W".repeat(56),36,36,Array(1296).fill("#000000"),palette);
  p.pins=".".repeat(1295)+"J";
  const r=B.remember(p);assert.equal(r.layout,"J".repeat(1296));assert.equal(r.extra,0);
  assert.ok(Buffer.byteLength(B.encode(p))<128*1024);
  checkSheet(p,r,F.svg(p));
  const q=B.advance(p,35);
  assert.equal(q.palette.at(-1).stock,"36");
  assert.equal(q.pins.at(-1),"J");
  assert.deepEqual(copy(q),q);
  assert.throws(()=>B.advance(q,37));
  assert.throws(()=>B.record(M.agrumes(),"\ufb03".repeat(8)+"AA"));
  assert.throws(()=>B.validate({...p,palette:[...p.palette,p.palette[0]]}));
  assert.throws(()=>B.validate({...p,estimated:"non"}));
});
test("Un stock fictif permet 500 reprises reproductibles, avant et après le rang suivant",()=>{
  let seed=59384;
  const pick=n=>{seed=(Math.imul(seed,48271)+11257)>>>0;return Math.floor(seed*n/4294967296);};
  const shade=()=>B.hex([pick(256),pick(256),pick(256)]);
  for(let run=0;run<500;run++){
    const w=2+pick(9),h=2+pick(9),k=2+pick(9),laid=pick(h);
    const palette=Array.from({length:k},(_,i)=>({code:B.CODES[i],name:"Pot "+B.CODES[i],hex:shade(),stock:"0"}));
    const witness=Array.from({length:w*h},()=>B.CODES[pick(k)]).join("");
    const p=B.project("Essai",w,h,Array.from({length:w*h},shade),palette);
    const fixed=w*laid;
    p.laid=Array.from({length:laid},(_,j)=>witness.slice(j*w,j*w+w));
    p.pins=[...witness].map((c,i)=>i>=fixed&&pick(4)===0?c:".").join("");
    for(const c of p.palette)c.stock=String([...witness.slice(fixed)].filter(x=>x===c.code).length+pick(3));
    const original=B.encode(p), r=B.solve(p);
    assert.equal(B.encode(p),original);
    assert.equal(r.ok,true);assert.equal(r.layout.slice(0,fixed),witness.slice(0,fixed));
    for(let i=fixed;i<w*h;i++) if(p.pins[i]!==".")assert.equal(r.layout[i],p.pins[i]);
    for(const c of r.pots){
      assert.equal(c.need,[...r.layout.slice(fixed)].filter(a=>a===c.code).length);
      assert.equal(c.count-c.need,c.left);assert.ok(c.left>=0);
    }
    const after=B.advance(p,laid+1), report=B.solve(copy(after));
    assert.equal(report.layout,r.layout);
    assert.equal(report.total,r.total-w);
    assert.equal(report.extra,r.extra);
    assert.deepEqual(report.pots.map(c=>c.left),r.pots.map(c=>c.left));
  }
});

test("Hibou · le total suffit mais une même pièce ne peut pas servir deux fois",()=>{
  const p=M.hibou(),r=B.solve(p);
  assert.equal(r.ok,false);assert.equal(r.open,28);assert.equal(r.total,28);
  assert.equal(r.gap,0);assert.deepEqual(r.blocked,[{code:"C",missing:1}]);
  assert.equal(p.prior,null);
  assert.equal(p.target[3],p.palette[0].hex);assert.equal(p.laid[0][3],"B");
  assert.throws(()=>B.advance(p,3));assert.throws(()=>F.svg(p));
  for(const [i,row] of [[18,"ABCBABA"],[16,"ABABCBA"]]){
    const next=B.pin(p,i,"."),sol=B.remember(next);
    assert.equal(sol.ok,true);
    assert.equal(sol.layout,"ABABABA"+"ABBBBBA"+row+"ABBABBA"+"AABABAA");
    assert.equal(next.pins[34-i],"C");assert.equal(next.pins[i],".");
    checkSheet(next,sol,F.svg(next));
    const end=B.advance(copy(next),3);
    assert.deepEqual(end.laid,["ABABABA","ABBBBBA",row]);
    assert.deepEqual(end.palette.map(x=>x.stock),["8","6","0"]);
    assert.equal(end.pins,".".repeat(35));assert.equal(end.prior,sol.layout);
    checkSheet(end,B.solve(end),F.svg(end));
  }
  assert.deepEqual(p,M.hibou());
  const two=copy(p);two.palette[0].stock="12";two.palette[2].stock="2";
  const solved=B.solve(two);
  assert.equal(solved.layout.slice(14,21),"ABCBCBA");
  checkSheet(two,solved,F.svg(two));
  assert.deepEqual(B.advance(two,3).palette.map(x=>x.stock),["8","6","0"]);
});
