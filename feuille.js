"use strict";

// Feuille autonome. Aucune référence à l'image, aux fichiers ou au système.
const Feuille = (function(B) {
  const esc = value => String(value).replace(/[&<>"']/g,c=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"
  })[c]);
  const f = number=>Number(number.toFixed(2));
  const ink="#142e2a", accent="#0f624f";
  function svg(p) {
    const r=B.solve(p);
    if(!r.ok) throw new Error("Le stock ne permet pas de produire la feuille de pose.");
    if(p.estimated) throw new Error("Confirmez vos quantités avant de produire la feuille de pose.");
    const placed=p.laid.length, free=placed<p.h;
    const out=[
      '<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 1000 1414" role="img" aria-labelledby="title desc">',
      `<title id="title">${esc(p.title)} · Feuille de pose</title>`,
      `<desc id="desc">${p.w} colonnes, ${p.h} rangs dont ${placed} collés. ${r.open} pièces à poser. Lire chaque rang de gauche à droite.</desc>`,
      '<rect width="1000" height="1414" fill="white"/>',
      '<g font-family="Arial, sans-serif" fill="#142e2a">'
    ];
    const add=s=>out.push(s);
    const rect=(x,y,w,h,fill,attr="")=>add(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}"${attr}/>`);
    const units=value=>Array.from(String(value)).reduce((s,c)=>s+(/[ilI., ]/.test(c)?.35:/[WM@]|[^\x00-\xff]/.test(c)?1.03:.69),0);
    const text=(x,y,value,size=18,anchor="start",weight=400,color=ink,width=null)=>{
      const letters=units(value);
      const fit=width && letters*size>width ? ` textLength="${width}" lengthAdjust="spacingAndGlyphs"` : "";
      add(`<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" font-size="${f(size)}" font-weight="${weight}" fill="${color}"${fit}>${esc(value)}</text>`);
    };
    text(52,55,"FOND DE BOÎTE     /     FEUILLE DE POSE",16,"start",700,accent);
    text(948,55,`${p.w} colonnes × ${p.h} rangs`,18,"end");
    text(52,104,p.title,Math.max(24,Math.min(36,891/units(p.title))),"start",700,ink,891);
    text(52,143,free?`Reprendre au rang ${placed+1}   →   de gauche à droite`:"Tous les rangs sont collés",21,"start",700,accent);
    text(948,143,`${placed} / ${p.h} collés   ·   ${r.open} à poser`,19,"end");
    const size=Math.min(866/p.w,774/p.h,98);
    const x0=516-size*p.w/2, y0=569-size*p.h/2;
    const edge=Math.min(18,size*.66), letter=Math.min(37,size*.64);
    for(let x=0;x<p.w;x++) text(x0+(x+.5)*size,y0-8,x+1,edge,"middle",700);
    for(let y=0;y<p.h;y++){
      const yc=y0+(y+.5)*size;
      const row=r.layout.slice(y*p.w,(y+1)*p.w);
      add(`<g data-rang="${y+1}" data-codes="${row}">`);
      if(y<placed) {
        const a=x0-49;
        add(`<path d="M${f(a)} ${f(yc)}l5 5 9 -11" stroke="${ink}" fill="none" stroke-width="3"/>`);
      }
      text(x0-9,yc+edge*.34,y+1,edge,"end",700);
      for(let x=0;x<p.w;x++){
        const code=row[x], c=r.byCode[code], left=x0+x*size, top=y0+y*size;
        rect(left,top,size,size,c.hex,' stroke="#eeeeed" stroke-width="0.95"');
        text(left+size/2,yc+letter*.35,code,letter,"middle",700,B.ink(c.hex));
        if(p.pins[y*p.w+x]!==".") {
          const rad=Math.min(size*.103,6);
          add(`<circle cx="${f(left+size-1.6*rad)}" cy="${f(top+1.6*rad)}" r="${f(rad)}" fill="black" stroke="white" stroke-width="1.1"/>`);
        }
      }
      add("</g>");
    }
    if(placed&&free){
      const y=y0+placed*size;
      rect(x0-3,y-2,size*p.w+6,4,"#ffffff");
      add(`<path d="M${f(x0-3)} ${f(y)}h${f(size*p.w+6)}" stroke="black" stroke-width="2" stroke-dasharray="9 4"/>`);
    }
    text(52,989,"Coche en marge = rang collé     •     Point en coin = couleur réservée, incluse dans « À poser »",18);
    rect(52,1011,896,2,ink);
    const per=Math.ceil(r.pots.length/2);
    for(let side=0;side<2;side++){
      const origin=52+side*462;
      for(const [dx,label] of [[0,"Couleur"],[282,"En pot"],[364,"À poser"],[434,"Reste"]]){
        text(origin+dx,1044,label,17,dx?"end":"start",700);
      }
      r.pots.slice(side*per,(side+1)*per).forEach((c,j)=>{
        const y=1087+j*48;
        add(`<g data-pot="${c.code}" data-stock="${c.count}" data-besoin="${c.need}" data-reste="${c.left}">`);
        rect(origin,y-25,32,32,c.hex,' rx="3" stroke="#bdbeb9" stroke-width=".9"');
        text(origin+16,y-2,c.code,19,"middle",700,B.ink(c.hex));
        if(units(c.name)<=11) text(origin+43,y,c.name,19,"start",400,ink,182);
        else {
          const chars=Array.from(c.name);
          const mid=Math.ceil(chars.length/2);
          const cut=[mid,mid-1,mid+1,mid-2,mid+2].find(i=>chars[i]===" ")??mid;
          const chunks=[chars.slice(0,cut).join(""),chars.slice(cut).join("")];
          const lines=chunks.map((s,i)=>{
            const fit=units(s)*16>182?' textLength="182" lengthAdjust="spacingAndGlyphs"':"";
            return `<tspan x="${origin+43}" y="${y-12+i*18}"${fit}>${esc(s)}</tspan>`;
          });
          add(`<text font-size="16">${lines.join("")}</text>`);
        }
        for(const [dx,val] of [[282,c.count],[364,c.need],[434,c.left]]) text(origin+dx,y,val,20,"end",dx===364?700:400);
        rect(origin,y+15,434,1,"#c9d0cb");
        add("</g>");
      });
    }
    rect(52,1313,896,2,ink);
    text(52,1348,"Les pots sont comptés après le dernier rang collé. Refaire la feuille après toute modification.",18);
    text(52,1380,"Se fier aux lettres pour la pose. Les couleurs dépendent du papier et de l’écran.",16);
    text(948,1380,"PliQuartz",16,"end",700,accent);
    add("</g></svg>");
    return out.join("\n")+"\n";
  }
  return {svg};
})(typeof module!=="undefined"?require("./calcul.js"):Boite);
if(typeof module!=="undefined") module.exports=Feuille;
