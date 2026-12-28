"use strict";

// Calcul pur, utilisable aussi dans les tests Node.
const Boite = (() => {
  const MAX = 36, CODES = "ABCDEFGHIJ", FORMAT = "fond-de-boite";
  const exact = (o,k) => o && typeof o==="object" && !Array.isArray(o)
    && Object.keys(o).length===k.length && k.every(x=>Object.hasOwn(o,x));
  const isText = (s,limit) => typeof s==="string" && s.trim().length>0 && s.length<=limit
    && !/[\p{Cc}\p{Cs}\u202a-\u202e\u2066-\u2069\ufffe\uffff]/u.test(s);
  const shade = s => typeof s==="string" && /^#[a-fA-F\d]{6}$/.test(s);
  const dimension = n => Number.isInteger(n) && n>=2 && n<=MAX;
  const quantity = s => typeof s==="string" && /^\d{1,4}$/.test(s.trim()) ? Number(s) : null;
  const hex = a => "#" + a.map(x => Math.round(x).toString(16).padStart(2, "0")).join("");
  const rgb = s => [1,3,5].map(i => parseInt(s.slice(i,i+2),16));
  const sum = a => a.reduce((x,y)=>x+y,0);
  const linear = Array.from({length:256}, (_,i) => {
    const x = i / 255;
    return x <= .04045 ? x / 12.92 : ((x+.055)/1.055) ** 2.4;
  });

  // Coordonnées Oklab de Björn Ottosson, arrondies au millième.
  function lab(color) {
    const [r,g,b] = rgb(color).map(v=>linear[v]);
    const l = Math.cbrt(.4122214708*r + .5363325363*g + .0514459929*b);
    const m = Math.cbrt(.2119034982*r + .6806995451*g + .1073969566*b);
    const s = Math.cbrt(.0883024619*r + .2817188376*g + .6299787005*b);
    return [
      .2104542553*l + .793617785*m - .0040720468*s,
      1.9779984951*l - 2.428592205*m + .4505937099*s,
      .0259040371*l + .7827717662*m - .808675766*s
    ].map(x=>Math.round(1000*x));
  }
  const distance = (a,b) => (a[0]-b[0])**2 + (a[1]-b[1])**2 + (a[2]-b[2])**2;
  const ink = s => {
    const [r,g,b]=rgb(s).map(v=>linear[v]);
    return .2126*r+.7152*g+.0722*b > .179 ? "#000" : "#fff";
  };

  // Palette suggérée à partir de l’image réduite. Chaque teinte reste réglable.
  function suggest(target,limit) {
    const samples=target.map(lab);
    const centres=[samples[Math.floor(samples.length/2)]];
    while(centres.length<limit){
      let best=0, candidate;
      for(const p of samples){
        const cost=Math.min(...centres.map(q=>distance(p,q)));
        if(cost>best){ best=cost; candidate=p; }
      }
      if(!candidate) break;
      centres.push(candidate);
    }
    let groups;
    for(let it=0;it<12;it++){
      groups=centres.map(()=>[]);
      samples.forEach((p,i)=>{
        const costs=centres.map(q=>distance(p,q));
        groups[costs.indexOf(Math.min(...costs))].push(i);
      });
      let changed=false;
      groups.forEach((g,j)=>{
        if(!g.length) return;
        const centre=[0,1,2].map(k=>sum(g.map(i=>samples[i][k]))/g.length);
        if(distance(centre,centres[j])>0) changed=true;
        centres[j]=centre;
      });
      if(!changed) break;
    }
    const out=groups.filter(g=>g.length).map(g=>{
      const tones=g.map(i=>rgb(target[i]));
      return {hex:hex([0,1,2].map(k=>sum(tones.map(p=>p[k]))/g.length)),stock:String(g.length)};
    }).sort((a,b)=>Number(b.stock)-Number(a.stock));
    if(out.length===1) out.push({hex:ink(out[0].hex)==="#fff"?"#ffffff":"#101010",stock:"0"});
    return out.map((p,i)=>({...p,code:CODES[i],name:`Teinte ${i+1}`}));
  }

  function check(ok,message) { if(!ok) throw new Error(message); }
  function validate(p) {
    check(p && p.format===FORMAT,"Ce fichier ne contient pas une mosaïque Fond de boîte.");
    check(p.version===1,"Cette version du fichier n’est pas prise en charge.");
    check(exact(p,["format","version","title","w","h","target","palette","estimated","laid","pins","prior"]),
      "Les champs du projet sont incomplets ou inconnus.");
    check(typeof p.estimated==="boolean","Le statut de comptage des pots est invalide.");
    check(isText(p.title,56),"Le titre du projet est invalide.");
    check(dimension(p.w) && dimension(p.h),`Chaque côté doit mesurer de 2 à ${MAX} cases.`);
    const n=p.w*p.h;
    check(Array.isArray(p.target) && p.target.length===n && p.target.every(shade),
      "Les couleurs du modèle ne correspondent pas aux dimensions.");
    check(Array.isArray(p.palette) && p.palette.length>=2 && p.palette.length<=CODES.length,
      "Il faut de 2 à 10 couleurs.");
    const codes=new Set();
    for(const c of p.palette) {
      check(exact(c,["code","hex","name","stock"]) && typeof c.code==="string" && c.code.length===1
        && CODES.includes(c.code) && !codes.has(c.code) && shade(c.hex) && isText(c.name,22),
        "Un pot est mal défini ou son code est répété.");
      // Les quantités incomplètes se conservent comme brouillon.
      check(typeof c.stock==="string" && c.stock.length<=80 && !/[\p{Cc}\p{Cs}]/u.test(c.stock),
        "La quantité d’un pot est illisible.");
      codes.add(c.code);
    }
    const known=(s,len,empty=false)=>typeof s==="string" && s.length===len
      && [...s].every(c=>codes.has(c)||(empty&&c==="."));
    check(Array.isArray(p.laid) && p.laid.length<=p.h && p.laid.every(row=>known(row,p.w)),
      "Les rangs collés ont une largeur incorrecte ou un code absent des pots.");
    const prefix=p.laid.join("");
    check(known(p.pins,n,true) && p.pins.startsWith(".".repeat(prefix.length)),
      "Une réservation est invalide ou empiète sur un rang collé.");
    check(p.prior===null || (known(p.prior,n) && p.prior.startsWith(prefix)),
      "La répartition précédente ne correspond pas aux rangs collés.");
    return p;
  }

  function project(title,w,h,target,palette,estimated=false) {
    return validate({format:FORMAT,version:1,title,w,h,target,palette,estimated,laid:[],pins:".".repeat(w*h),prior:null});
  }

  // Le texte a déjà passé le contrôle de syntaxe JSON. Une chaîne suivie de
  // deux-points est un nom. Ne jamais chercher ces noms dans les valeurs.
  function uniqueKeys(source) {
    const objects=[];
    for(let i=0;i<source.length;i++){
      const token=source[i];
      if(token==="{") objects.push(new Set());
      else if(token==="}") objects.pop();
      else if(token==='"'){
        const begin=i;
        while(++i<source.length && source[i]!=='"') {
          if(source[i]==="\\") i++;
        }
        const end=i+1;
        let j=end;
        while(j<source.length && " \n\r\t".includes(source[j])) j++;
        if(source[j]!==":") continue;
        // Les noms "pins" et "p\u0069ns" désignent la même clé.
        const key=JSON.parse(source.slice(begin,end));
        const keys=objects.at(-1);
        if(keys.has(key)){
          const line=source.slice(0,begin).split(/\r\n?|\n/).length;
          throw new Error(`Clé répétée dans un même objet JSON à la ligne ${line}. Choisissez une copie sans doublon.`);
        }
        keys.add(key);
      }
    }
  }
  function decode(bytes) {
    check(bytes && bytes.byteLength>0 && bytes.byteLength<=131072,"Choisissez un projet non vide de 128 Kio au maximum.");
    let obj,source;
    try {
      source=new TextDecoder("utf-8",{fatal:true}).decode(bytes);
      obj=JSON.parse(source);
    }
    catch { throw new Error("Fichier JSON illisible. Utilisez la copie créée avec Enregistrer."); }
    uniqueKeys(source);
    return validate(obj);
  }
  const encode=p=>JSON.stringify(validate(p),null,2)+"\n";
  // Après i insertions, les i cases ont un coût global minimal.
  // Une arête c → d déplace la case de c qui coûte le moins à réaffecter à d.
  function assign(costs,capacities) {
    const k=capacities.length, used=capacities.map(()=>0), assigned=[];
    const arc=new Float64Array(k*k), mover=new Int32Array(k*k);
    const dist=new Float64Array(k), prev=new Int32Array(k);
    for(let i=0;i<costs.length;i++) {
      const row=costs[i];
      let best=0;
      for(let c=1;c<k;c++) if(row[c]<row[best]) best=c;
      if(used[best]<capacities[best]){
        assigned.push(best); used[best]++;
        continue;
      }
      arc.fill(Infinity);
      for(let j=0;j<i;j++){
        const source=assigned[j], line=costs[j], old=line[source], offset=k*source;
        for(let d=0;d<k;d++){
          const delta=line[d]-old;
          if(delta<arc[offset+d]) { arc[offset+d]=delta; mover[offset+d]=j; }
        }
      }
      // Bellman-Ford sur les couleurs. Un déplacement peut avoir un coût négatif.
      dist.set(row); prev.fill(-1);
      for(let pass=1;pass<k;pass++){
        let changed=false;
        for(let c=0;c<k;c++){
          const base=dist[c], offset=k*c;
          for(let d=0;d<k;d++){
            const alt=base+arc[offset+d];
            if(alt<dist[d]) {dist[d]=alt; prev[d]=c; changed=true;}
          }
        }
        if(!changed) break;
      }
      let end=-1;
      for(let c=0;c<k;c++){
        if(used[c]<capacities[c] && (end<0 || dist[c]<dist[end])) end=c;
      }
      check(end!==-1,"La capacité totale ne suffit pas.");
      used[end]++;
      let steps=0;
      while(prev[end]!==-1){
        check(++steps<k,"Répartition impossible à vérifier.");
        const from=prev[end];
        assigned[mover[from*k+end]]=end;
        end=from;
      }
      assigned.push(end);
    }
    return assigned;
  }

  function solve(p) {
    validate(p);
    const n=p.w*p.h, prefix=p.laid.join(""), open=n-prefix.length;
    const pots=p.palette.map(c=>({...c,count:quantity(c.stock),pinned:0,done:0,need:0}));
    const byCode=Object.fromEntries(pots.map(c=>[c.code,c]));
    for(const c of prefix) byCode[c].done++;
    for(const c of p.pins) if(c!==".") byCode[c].pinned++;
    const invalid=pots.filter(c=>c.count===null);
    const partial={ok:false,open,pots,byCode,layout:prefix+p.pins.slice(prefix.length)};
    if(invalid.length) return {...partial,reason:"number",invalid:invalid.map(c=>c.code)};
    const total=sum(pots.map(c=>c.count)), gap=Math.max(0,open-total);
    const blocked=pots.filter(c=>c.count<c.pinned).map(c=>({code:c.code,missing:c.pinned-c.count}));
    if(gap || blocked.length) return {...partial,reason:"stock",total,gap,blocked};
    const layout=[...partial.layout], indexes=[], costs=[];
    const colors=pots.map(c=>lab(c.hex)), cache=new Map();
    // Un déplacement évité ne tranche qu’une égalité de coût de couleur.
    for(let i=prefix.length;i<n;i++){
      if(layout[i]!==".") continue;
      const t=p.target[i];
      if(!cache.has(t)) {
        const sample=lab(t);
        cache.set(t,colors.map(v=>distance(sample,v)*(n+1)));
      }
      const previous=p.prior?.[i], row=cache.get(t);
      costs.push(previous?row.map((v,j)=>v+(previous===pots[j].code?0:1)):row);
      indexes.push(i);
    }
    const solution=assign(costs,pots.map(c=>c.count-c.pinned));
    solution.forEach((j,i)=>layout[indexes[i]]=pots[j].code);
    for(let i=prefix.length;i<n;i++) byCode[layout[i]].need++;
    for(const c of pots){
      c.left=c.count-c.need;
      check(c.left>=0 && c.need>=c.pinned,"La répartition n’a pas passé le contrôle du stock.");
    }
    return {ok:true,open,total,pots,byCode,layout:layout.join(""),extra:total-open};
  }
  function remember(p) {
    const result=solve(p);
    if(result.ok) p.prior=result.layout;
    return result;
  }

  // Chaque prévisualisation repart du projet à l’entrée dans le champ.
  // Une quantité provisoire peut être réalisable sans devenir le départage suivant.
  function beginStockEdit(start,code) {
    const pot=start.palette.find(c=>c.code===code);
    check(pot,"Pot absent du projet.");
    return value=>{
      if(value===pot.stock) return {p:start,r:solve(start)};
      const palette=start.palette.map(c=>c===pot?{...pot,stock:value}:c);
      const next={...start,palette};
      return {p:next,r:remember(next)};
    };
  }

  // Lettres et réservations à montrer avant une ouverture ou un débit.
  function reading(p,result=solve(p)) {
    const rows=[], pins=[];
    if(result.ok) {
      for(let y=p.laid.length;y<p.h;y++){
        rows.push({row:y+1,letters:result.layout.slice(y*p.w,(y+1)*p.w)});
      }
    }
    for(let i=0;i<p.pins.length;i++){
      const code=p.pins[i];
      if(code!==".") pins.push({row:Math.floor(i/p.w)+1,col:i%p.w+1,code,name:result.byCode[code].name});
    }
    return {rows,pins};
  }
  function pin(p,i,code) {
    check(Number.isInteger(i) && i>=p.laid.length*p.w && i<p.w*p.h,"Cette case ne peut pas être modifiée.");
    check(code==="."||p.palette.some(c=>c.code===code),"Couleur absente des pots.");
    return {...p,pins:p.pins.slice(0,i)+code+p.pins.slice(i+1)};
  }

  function advance(p,last) {
    const r=solve(p);
    check(r.ok,"Complétez le stock avant de valider un rang.");
    check(!p.estimated,"Confirmez d’abord les quantités disponibles dans vos pots.");
    check(Number.isInteger(last) && last>p.laid.length && last<=p.h,"Indiquez un rang encore libre.");
    const consumed=r.layout.slice(p.laid.length*p.w,last*p.w);
    const rows=p.laid.concat(consumed.match(new RegExp(`.{${p.w}}`,"g")));
    const palette=p.palette.map(c=>({...c,stock:String(quantity(c.stock)-[...consumed].filter(x=>x===c.code).length)}));
    return validate({...p,laid:rows,palette,pins:".".repeat(last*p.w)+p.pins.slice(last*p.w),prior:r.layout});
  }

  // Reprise d’un ouvrage fait ailleurs. Les pots ont déjà été comptés après la pose.
  function record(p,text) {
    check(!p.laid.length,"Des rangs sont déjà validés.");
    check(typeof text==="string" && /^[a-zA-Z \t\r\n]+$/.test(text),"Écrivez les lettres des pots, un rang par ligne.");
    const rows=text.trim().split(/\r\n?|\n/).map(s=>s.replace(/[ \t]/g,"").toUpperCase());
    check(rows.length<=p.h,"Il y a plus de rangs que dans la grille.");
    const codes=p.palette.map(c=>c.code);
    rows.forEach((s,i)=>{
      check(s.length===p.w,`Rang ${i+1} · ${s.length} lettre${s.length===1?"":"s"} au lieu de ${p.w}.`);
      const bad=[...s].findIndex(c=>!codes.includes(c));
      check(bad===-1,`Rang ${i+1}, colonne ${bad+1} · utilisez les lettres ${codes.join(", ")}.`);
    });
    const prefix=rows.join("");
    for(let i=0;i<prefix.length;i++) {
      check(p.pins[i]==="." || p.pins[i]===prefix[i],`Une réservation diffère au rang ${1+Math.floor(i/p.w)}, colonne ${1+i%p.w}. Libérez-la d’abord.`);
    }
    return validate({...p,laid:rows,pins:".".repeat(prefix.length)+p.pins.slice(prefix.length),
      prior:p.prior?prefix+p.prior.slice(prefix.length):null});
  }

  function notation(p,row) {
    const tokens=[];
    for(const code of row) {
      const prev=tokens.at(-1);
      if(prev && prev.code===code) prev.n++;
      else tokens.push({code,n:1,name:p.palette.find(x=>x.code===code)?.name});
    }
    return tokens;
  }

  return Object.freeze({MAX,CODES,quantity,dimension,isText,rgb,hex,ink,lab,distance,suggest,
    validate,project,encode,decode,assign,solve,remember,beginStockEdit,reading,pin,advance,record,notation});
})();
if(typeof module!=="undefined") module.exports=Boite;
