"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const B=require("../calcul.js"),F=require("../feuille.js"),L=require("../langues.js"),M=require("../exemples.js");
const read=name=>fs.readFileSync(path.join(__dirname,"..",name),"utf8");
const clone=project=>B.decode(Buffer.from(B.encode(project)));
const correct=p=>B.beginStockEdit(p,"C")("9").p;
const stock=p=>p.palette.map(c=>c.stock);
const slots=s=>(s.match(/\{\d+\}/g)||[]).sort();

test("Chaque libellé possède deux versions avec les mêmes paramètres",()=>{
  for(const [id,pair] of Object.entries(L.messages)){
    assert.equal(pair.length,2,id);
    assert.ok(pair.every(value=>value.trim().length>0),id);
    assert.deepEqual(slots(pair[0]),slots(pair[1]),id);
  }
  const page=read("index.html");
  assert.match(page,/<html lang="fr">/);
  assert.ok(page.indexOf('src="langues.js"')>page.indexOf('src="exemples.js"'));
  assert.ok(page.indexOf('src="langues.js"')<page.indexOf('src="feuille.js"'));
  for(const [,id] of page.matchAll(/data-(?:text|label|title|content)="([^"]+)"/g)){
    assert.ok(Object.hasOwn(L.messages,id),id);
  }
  for(const file of ["atelier.js","feuille.js"]){
    for(const [,id] of read(file).matchAll(/\b(?:m|t|EntryError)\("([a-zA-Z]+)"/g)){
      assert.ok(Object.hasOwn(L.messages,id),id);
    }
  }
  assert.equal(L.text("en","requested",'Fleur $& {0} <A>'),'Download requested for “Fleur $& {0} <A>”.');
});

test("Les nouveaux exemples ont des noms locaux et la même répartition dans les deux langues",()=>{
  for(const [key,title] of [["agrumes","Clementines"],["tulipe","The tulip"],["hibou","The owl"]]){
    const fr=L.example("fr",key),en=L.example("en",key);
    assert.deepEqual(fr,M[key]());
    assert.equal(en.title,title);
    assert.equal(B.solve(fr).layout,B.solve(en).layout);
    assert.equal(fr.prior,en.prior);
    assert.deepEqual(stock(en),stock(fr));
    assert.equal(fr.pins,en.pins);
    assert.deepEqual(fr.laid,en.laid);
    assert.deepEqual(clone(en),en);
    assert.equal(L.fileName(fr),L.fileName(en));
    assert.equal(JSON.stringify(en).includes('"language":'),false);
    en.palette[0].name="X";
    assert.notEqual(L.example("en",key).palette[0].name,"X");
  }
  const owl=L.example("en","hibou");
  assert.deepEqual(owl.palette.map(c=>c.name),["Cream","Midnight","Amber"]);
  assert.equal(L.printable(owl),false);
  assert.equal(L.printable(B.pin(owl,18,".")),true);
  const french=B.decode(Buffer.from(read("exemples/tulipe.json")));
  assert.equal(french.title,"La tulipe");
  assert.deepEqual(french.palette.map(c=>c.name),["Sable","Coquelicot","Feuille"]);
  const english=correct(L.example("en","tulipe"));
  assert.equal(english.prior.slice(16,24),"AABBBAAA");assert.equal(english.pins[18],"B");
  assert.deepEqual(stock(B.advance(clone(english),3)),["15","0","9"]);
});

test("Noms de copie distincts entre brouillon et feuille, sans titre ni langue",()=>{
  for(const language of ["fr","en"]){
    const draft=L.example(language,"tulipe"),plan=correct(draft);
    const short=B.beginStockEdit(plan,"B")("0").p;
    const reserved=B.beginStockEdit(short,"A")("23").p;
    assert.equal(B.solve(reserved).total,B.solve(reserved).open);
    assert.ok(B.solve(reserved).blocked.length);
    const blank=B.beginStockEdit(plan,"A")("").p;
    const bad=B.beginStockEdit(plan,"A")("1.5").p;
    const estimate={...plan,estimated:true};
    for(const p of [draft,reserved,blank,bad,estimate]){
      assert.equal(L.fileName(p),"mosaique-8x6-02-prep.json");
      assert.equal(L.printable(p),false);
      assert.throws(()=>F.svg(p,"en"),/sheet/);
      assert.deepEqual(clone(p),p);
    }
    plan.title="Un nom dans le fichier";plan.palette[0].name="Nom réservé";
    assert.equal(L.fileName(plan),"mosaique-8x6-02-plan.json");
    assert.equal(L.fileName(B.advance(plan,6)),"mosaique-8x6-06-plan.json");
    assert.equal(L.printable(plan),true);
    assert.equal(L.fileName(clone(plan)),L.fileName(plan));
  }
});

test("L’anglais de la feuille ne traduit jamais les titres ni les noms du projet",()=>{
  const p=correct(M.tulipe());
  p.title="Enregistrer & <Open> {0}";
  p.palette[0].name="Sable";p.palette[1].name="Teinte 1";p.palette[2].name="Save";
  const before=B.encode(p),fr=F.svg(p),en=F.svg(p,"en");
  assert.match(en,/Enregistrer &amp; &lt;Open&gt; \{0\} · Placement sheet/);
  assert.match(en,/xml:lang="en"/);assert.match(en,/Start at row 3/);
  assert.match(en,/2 \/ 6 laid +· +32 to lay/);
  for(const name of ["Sable","Teinte 1","Save"])assert.ok(en.includes(">"+name+"<"));
  assert.match(fr,/Reprendre au rang 3/);
  assert.equal(B.encode(p),before);
  assert.equal(F.svg(clone(p),"fr"),fr);
  const data=s=>s.match(/<g data-(?:rang|pot)="[^>]+>[\s\S]*?<\/g>/g);
  assert.equal(data(en).length,p.h+p.palette.length);
  assert.deepEqual(data(en),data(fr));
  assert.equal((en.match(/<circle /g)||[]).length,1);
  const complete=F.svg(B.advance(p,6),"en");assert.match(complete,/All rows laid/);
  assert.doesNotMatch(complete,/Start at row/);
});

test("Le libellé initial d’une image ne change ni les couleurs ni les quantités",()=>{
  const p=B.project("Ma mosaïque",2,2,Array(4).fill("#010203"),B.suggest(Array(4).fill("#010203"),2),true);
  const original=clone(p), en=L.imageLabels("en",p);
  assert.equal(en.title,"My mosaic");assert.deepEqual(en.palette.map(c=>c.name),["Shade 1","Shade 2"]);
  assert.deepEqual(p,original);
  assert.deepEqual(L.imageLabels("fr",en),original);
  assert.deepEqual(stock(en),stock(original));assert.equal(B.solve(en).layout,B.solve(original).layout);
  assert.equal(L.fileName(en),"mosaique-2x2-00-prep.json");
});

test("Les refus dynamiques conservent la ligne, les lettres et les coordonnées",()=>{
  const check=(fn,re)=>{
    assert.throws(fn,e=>{
      assert.equal(L.diagnostic("fr",e.message),e.message);
      assert.match(L.diagnostic("en",e.message),re);
      return true;
    });
  };
  const start=L.example("fr","agrumes"),raw=B.encode(start);
  check(()=>B.decode(Buffer.from('{\n  "pins":null,\n  "p\\u0069ns":".."}')),/Repeated key .* line 3/);
  check(()=>B.decode(Buffer.from(raw.replace('"stock":','"stock":"0","stock":'))),/Repeated key/);
  check(()=>B.decode(Buffer.from('{')),/Unreadable JSON/);
  check(()=>B.record(start,"A"),/Row 1 · 1 letter instead of 26/);
  check(()=>B.record(start,"AA"),/Row 1 · 2 letters instead of 26/);
  check(()=>B.record(start,"A".repeat(25)+"Z"),/Row 1, column 26 .* A, B, C, D, E, F, G/);
  check(()=>B.record(B.pin(start,5,"C"),"A".repeat(26)),/row 1, column 6/);
  check(()=>B.advance(M.tulipe(),3),/Complete your tile counts/);
  assert.equal(L.diagnostic("en","unknown"),L.text("en","errUnexpected"));
});

test("Les diagnostics fixes du moteur et du lecteur d’images ont une traduction",()=>{
  for(const file of ["calcul.js","image.js"]){
    // Les diagnostics complets et non paramétrés de ces modules sont des
    // phrases. Les messages contenant une position sont vérifiés ci-dessus.
    const sentences=Array.from(read(file).matchAll(/"([^"\n]+ [^"\n]*\.)"/g),m=>m[1]);
    assert.ok(sentences.length>=5,file);
    for(const s of sentences){
      assert.equal(L.diagnostic("fr",s),s,file+" · "+s);
      assert.notEqual(L.diagnostic("en",s),s);
      assert.notEqual(L.diagnostic("en",s),L.text("en","errUnexpected"));
    }
  }
  assert.throws(()=>B.validate({...M.tulipe(),w:1}),error=>
    L.diagnostic("en",error.message)==="Each side must have 2 to 36 cells.");
});

test("Deux brouillons homonymes montrent leurs lettres sans autoriser la pose",()=>{
  const palette=["Ivoire mat","Ivoire nacré","Porcelaine"].map((name,i)=>
    ({name,code:"ABC"[i],hex:"#d4d1c8",stock:["2","1",""][i]}));
  const start={...B.project("Ivoire",3,3,Array(9).fill("#d4d1c8"),palette),
    laid:["BCA"],pins:"......A.."};
  for(const [second,last,left] of [["CBA","ACC",["1","0","2"]],["CCA","ABC",["1","1","1"]]]) {
    const p=clone({...start,prior:"BCA"+second+last});
    const content=B.encode(p);
    assert.equal(L.fileName(p),"mosaique-3x3-01-prep.json");
    assert.deepEqual(L.draftPreview(p),{
      estimated:false,differentPins:false,rows:[{row:2,letters:second},{row:3,letters:last}]
    });
    assert.equal(B.encode(p),content);
    assert.deepEqual(B.reading(p).rows,[]);
    assert.equal(L.printable(p),false);
    for(const lang of ["fr","en"]) assert.throws(()=>F.svg(p,lang));
    assert.throws(()=>B.advance(p,2));
    const ready=B.beginStockEdit(p,"C")("3").p;
    assert.equal(L.draftPreview(ready),null);
    assert.deepEqual(B.reading(ready).rows.map(x=>x.letters),[second,last]);
    assert.equal(B.encode(p),content);
    const next=B.advance(ready,2);
    assert.deepEqual(next.laid,["BCA",second]);
    assert.deepEqual(stock(next),left);
    assert.equal(next.pins,start.pins);
    const finished=B.advance(next,3);
    assert.equal(finished.pins,".........");
    assert.deepEqual(stock(finished),["0","0","0"]);
    assert.equal(L.draftPreview(finished),null);
  }
});

test("L’aperçu sépare ancien calcul, réservation actuelle et estimation",()=>{
  const short=M.tulipe();
  assert.equal(short.prior,null);
  assert.equal(L.draftPreview(short),null);
  const printed=correct(short);
  const estimate={...printed,estimated:true};
  assert.equal(L.draftPreview(estimate).estimated,true);
  assert.equal(L.draftPreview(estimate).rows[0].letters,"AABBBAAA");
  assert.equal(L.printable(estimate),false);
  assert.throws(()=>B.advance(estimate,3));
  const changed=B.pin(B.beginStockEdit(printed,"C")("").p,16,"B");
  const preview=L.draftPreview(changed);
  assert.equal(preview.differentPins,true);
  assert.equal(preview.rows[0].letters,"AABBBAAA");
  assert.equal(B.reading(changed).pins[0].code,"B");
  const fixed=correct(changed);
  assert.equal(B.reading(fixed).rows[0].letters[0],"B");
  assert.equal(L.draftPreview(fixed),null);
  const blocked=B.beginStockEdit(fixed,"B")("0").p;
  assert.ok(L.draftPreview(blocked));
  assert.equal(L.printable(blocked),false);
  assert.throws(()=>B.advance(blocked,3));
  assert.match(L.text("fr","reduced"),/feuille de pose/);
  assert.match(L.text("en","reduced"),/placement sheet/);
});
