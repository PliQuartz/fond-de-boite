"use strict";

const Motifs = (function(B) {
  function grid(title,rows,entries) {
    const palette=entries.map(([name,hex,count],i)=>({code:B.CODES[i],name,hex,stock:String(count)}));
    const codes=Object.fromEntries(palette.map(c=>[c.code,c.hex]));
    const p=B.project(title,rows[0].length,rows.length,[...rows.join("")].map(c=>codes[c]),palette);
    B.remember(p);
    return p;
  }
  function agrumes() {
    return grid("Les clémentines",[
      "AAGAAAAAAAAAAAABBAAAAAAAAA",
      "AAAAAAAAAADACCCBCBBAAACCCA",
      "AABBBBBAAACCCBBABCBACCBBBA",
      "AAACCBBBACCBBBAAABBCCBBBAA",
      "AAAACCBBCCBBBAAAAEBBEBAAAA",
      "AADAAACBCBBAAAAEEDDBEEEAAG",
      "ADGDAAAABBAAGAEDDGGDEEEFAA",
      "AADAAEEBBEAAAAEDGDEEEEEFAA",
      "AAAEEDDDBEEEAAEEEEEEEEEFAA",
      "AAEEDGGDEEEEFAEEEEEEEFFFAA",
      "AAEDGGDEEEEEFAFEEEEFFFFFDA",
      "AAEDDEEEEEEEFAAFFFFFFFADGD",
      "ABEEEEEEEEFFFAAAAFFFBBBBDA",
      "ABCEEEEEEFFFFAAAACBBBBBCAA",
      "ABBCCEEFFFFFAGAAABCBBCCAAA",
      "AABBCFFFFFFAAAABBBBBBBCAAA",
      "AAAABAFFFAAGAABBCCAAABCDAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAA",
    ],[
      ["Pin",     "#123f40", 195],
      ["Jade",    "#278866", 80],
      ["Pousse",  "#92bf65", 40],
      ["Miel",    "#ffd266", 30],
      ["Mandarine","#ff8b2a",85],
      ["Braise",  "#e54c28", 48],
      ["Crème",   "#fff1ca", 16]
    ]);
  }

  function tulipe() {
    const model=grid("La tulipe",[
      "AABAABAA",
      "AABBBBAA",
      "AABBBBAA",
      "AAACCACA",
      "ACACCACA",
      "AACCCCAA"
    ],[
      ["Sable","#ffe9b6",20],["Coquelicot","#db452c",3],["Feuille","#2a715b",8]
    ]);
    return B.pin(B.record(model, "AABAABAA\nAABBBBAA"),18,"B");
  }
  function hibou() {
    const model=grid("Hibou",[
      "ABAAABA",
      "ABBBBBA",
      "ABCBCBA",
      "ABBABBA",
      "AABABAA"
    ],[
      ["Crème","#FCECC6",13],["Nuit","#162A4A",14],["Ambre","#FFAF17",1]
    ]);
    // L'ouvrage a un carré bleu de plus que le modèle au premier rang.
    const debut=B.record(model,"ABABABA");
    return B.pin(B.pin(debut,16,"C"),18,"C");
  }
  return {agrumes,tulipe,hibou};
})(typeof module!=="undefined"?require("./calcul.js"):Boite);
if(typeof module!=="undefined") module.exports=Motifs;
