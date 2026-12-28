"use strict";
const test=require("node:test"), assert=require("node:assert/strict");
const B=require("../calcul.js"), F=require("../feuille.js");
const decode=text=>B.decode(Buffer.from(text,"utf8"));
const clone=p=>decode(B.encode(p));
function border(){
  const dark="#000000", light="#ffffff";
  const p=B.project("Liseré",11,2,[..."ABABABABABA"+"A".repeat(11)].map(t=>t==="A"?dark:light),[
    {code:"A",name:"Noir",hex:dark,stock:"10"},
    {code:"B",name:"Blanc",hex:light,stock:"10"}
  ]);
  const fixed=B.record(p,"ABABABABABA");
  const pinned=B.pin(fixed,11,"B");B.remember(pinned);
  const released=B.pin(pinned,11,".");B.remember(released);
  return released;
}
function ivory(letter="A"){
  const shade="#d4d1c8";
  const p=B.project("Damier ivoire",2,2,Array(4).fill(shade),[
    {code:"A",name:"Ivoire mat",hex:shade,stock:"1"},
    {code:"B",name:"Ivoire nacré",hex:shade,stock:"1"}
  ]);
  return B.pin(B.record(p,"AB"),2,letter);
}

test("Retaper 10 conserve le plan, la feuille, les réservations et le rang à débiter",()=>{
  const source=border();
  for(const start of [source,B.pin(source,11,"B"),B.pin(source,18,"A")]){
    const file=B.encode(start),sheet=F.svg(start);
    const rows=["ABABABABABA","BAAAAAAAAAA"];
    assert.equal(start.prior,rows.join(""));
    for(const values of [["10"],["1","10"],["","1","10"],["1","0","8","10"],["1","10000","","10"]]){
      const edit=B.beginStockEdit(start,"A");
      for(const text of values.slice(0,-1)) edit(text);
      const {p,r}=edit(values.at(-1));
      assert.equal(p,start);assert.equal(r.layout,rows.join(""));
      assert.equal(B.encode(p),file);assert.equal(F.svg(p),sheet);
      assert.equal(p.pins,start.pins);
      const laid=B.advance(p,2);
      assert.deepEqual(laid.laid,rows);
      assert.deepEqual(laid.palette.map(c=>c.stock),["0","9"]);
      assert.equal(B.encode(start),file);
    }
  }
});
test("Une vraie baisse s'applique et devient la référence de la saisie suivante",()=>{
  const p=border(), edit=B.beginStockEdit(p,"A");
  const {p:lower,r}=edit("1");
  assert.equal(r.ok,true);
  assert.deepEqual(r.pots.map(c=>c.need),[1,10]);
  assert.equal(lower.laid[0],p.laid[0]);
  assert.equal(lower.prior,r.layout);
  assert.notEqual(lower.prior,p.prior);
  assert.equal(F.svg(lower),F.svg(clone(lower)));
  assert.deepEqual(B.advance(lower,2).palette.map(c=>c.stock),["0","0"]);
  assert.deepEqual(B.advance(lower,2).laid,[p.laid[0],lower.prior.slice(11)]);
  const next=B.beginStockEdit(lower,"A");
  const up=next("10");
  assert.deepEqual(up,B.beginStockEdit(clone(lower),"A")("10"));
  assert.equal(next("1").p,lower);
  assert.throws(()=>B.beginStockEdit(p,"C"));
});
test("Les quantités intermédiaires ne départagent aucune solution à la place du dernier chiffre",()=>{
  const base=border();
  for(let a=0;a<=11;a++){
    const initial=B.beginStockEdit(base,"A")(String(a)).p;
    for(const end of ["", "0","1","7","10","11","12","009","9999","1.5"]){
      const direct=B.beginStockEdit(initial,"A")(end);
      const byKey=B.beginStockEdit(initial,"A");
      byKey("1");byKey("");byKey("2");byKey("01");
      for(let j=1;j<end.length;j++)byKey(end.slice(0,j));
      const final=byKey(end);
      assert.deepEqual(final,direct);
      assert.equal(B.encode(final.p),B.encode(direct.p));
      if(final.r.ok)assert.equal(F.svg(final.p),F.svg(direct.p));
      else assert.throws(()=>F.svg(final.p));
    }
  }
});
test("Les doublons d’un objet sont refusés indépendamment de l'ordre, du niveau ou des échappements",()=>{
  const p=ivory(), doc=JSON.stringify(p);
  const duplicates=[
    doc.replace('"pins":"..A."', '"pins":"..A.","pins":"..B."'),
    doc.replace('"pins":"..A."', '"pins":"..B.","pins":"..A."'),
    doc.replace('"pins":', String.raw`"p\u0069ns":null,"pins":`),
    doc.replace('"pins":', String.raw`"pins":"..A.","\u0070\u0069\u006e\u0073":`),
    doc.replace('"stock":', '"stock":"0",\r\n  "stock" \t:'),
    doc.replace('"stock":', String.raw`"\u0073tock":"1","stoc\u006B":`),
    doc.replace('"name":"Ivoire nacré"', '"name":"Émail","name":"Ivoire nacré"'),
    doc.replace('"title":', '"title":null,"title":'),
    doc.replace('"prior":null', '"prior":[{"a":1,"a":1}],"prior":null'),
    String.raw`{"array":[{"x":[{"a\"b":"ok","a\u0022b":"ok"}]}]}`,
    String.raw`{"a\\b":1,"a\u005Cb":2}`,
    String.raw`{"gel\u00e9":1,"gelé":2}`,
    String.raw`{"☀":0,"\u2600":1}`,
    String.raw`{"🌑":0,"\ud83c\udf11":0}`,
    String.raw`{"":false,"":false}`,
    String.raw`{"__proto__":0,"\u005f_proto__":1}`
  ];
  for(const data of duplicates)assert.throws(()=>decode(data),/Clé répétée/);
  assert.throws(()=>decode('{\n  "a":2,\r\n  "a":3}'),/ligne 3/);
  assert.throws(()=>decode('{"title":}'),/illisible/);
  assert.equal(B.encode(p),B.encode(ivory()));
});
test("Un nom identique dans deux pots ou cité au milieu d'une chaîne reste licite",()=>{
  const p=ivory();
  const values=[
    String.raw`{"pins":"..A.", "pins":"..B."}`,
    String.raw`\"stock\": 3, "stock": 1`,
    String.raw`\\\{:"stock": } [ "pins" : " ]`,
    String.raw`\\`,String.raw`\u0070ins`,String.raw`"\u0022":`,String.raw`"},"{`,
    '« pins » et "pins" : deux mots', 'Le champ "prior" : {A}', 'Faïence 🌑\\'
  ];
  for(const value of values){
    const candidate={...p,title:value};
    candidate.palette=candidate.palette.map(c=>({...c,name:'"stock": 4, "name":'}));
    const source=JSON.stringify(candidate,null,2);
    assert.deepEqual(decode(source),candidate);
    assert.deepEqual(decode("\ufeff"+source.replace('"pins": "..A."',String.raw`"p\u0069ns" : "..A."`)),candidate);
    assert.equal(clone(candidate).title,value);
  }
});
test("Deux finitions de même couleur se distinguent avant remplacement, même sans pose possible",()=>{
  for(const code of ["A","B"]){
    const p=ivory(code), before=B.encode(p);
    const details=B.reading(p);
    assert.deepEqual(details.rows,[{row:2,letters:code==="A"?"AB":"BA"}]);
    const name=code==="A"?"Ivoire mat":"Ivoire nacré";
    assert.deepEqual(details.pins,[{row:2,col:1,code,name}]);
    assert.equal(B.encode(p),before);
    assert.equal(B.advance(p,2).laid.at(-1),details.rows[0].letters);
    const {p:empty}=B.beginStockEdit(p,code)("");
    assert.deepEqual(B.reading(empty),{rows:[],pins:details.pins});
    assert.equal(B.reading(B.advance(p,2)).rows.length,0);
  }
});
test("La liste des réservations va du premier au dernier carré et exclut les rangs collés",()=>{
  const p=border();
  const locked={...p,pins:".".repeat(11)+"BAAAAAAAAAA"};
  const info=B.reading(locked);
  assert.equal(info.pins.length,11);
  assert.deepEqual(info.pins[0],{row:2,col:1,code:"B",name:"Blanc"});
  assert.deepEqual(info.pins.at(-1),{row:2,col:11,code:"A",name:"Noir"});
  assert.deepEqual(B.reading(B.advance(locked,2)),{rows:[],pins:[]});
});
test("Tout champ du format peut être échappé une fois, aucun ne peut être redéfini",()=>{
  const p=ivory("B"), source=JSON.stringify(p);
  let checks=0;
  for(const name of [...Object.keys(p),...Object.keys(p.palette[0])]){
    const key=`"${name}":`;
    for(let i=0;i<name.length;i++){
      const escaped=`\\u${name.charCodeAt(i).toString(16).padStart(4,"0")}`;
      const alias=`"${name.slice(0,i)}${escaped}${name.slice(i+1)}" \r\n :`;
      assert.deepEqual(decode(source.replace(key,alias)),p);
      for(const pair of [[key,alias],[alias,key]]){
        const duplicate=source.replace(key,`${pair[0]}null,\n ${pair[1]}`);
        assert.deepEqual(JSON.parse(duplicate),p);
        assert.throws(()=>decode(duplicate),/Clé répétée/);
        checks++;
      }
    }
  }
  assert.ok(checks>=100);
  const pad=text=>" ".repeat(131072-Buffer.byteLength(text))+text;
  assert.deepEqual(decode(pad(source)),p);
  assert.throws(()=>decode(pad(source.replace('"pins":','"pins":null,"pins":'))),/Clé répétée/);
  assert.throws(()=>decode(" "+pad(source)),/128 Kio/);
});
