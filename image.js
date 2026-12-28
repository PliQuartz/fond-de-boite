"use strict";

const Reduire = (function(B) {
  const LIMIT=12*1024*1024, PIXELS=16000000;
  function check(w,h,type){
    if(w===0 || h===0 || w*h>PIXELS || w>16384 || h>16384)
      throw new Error("Image trop grande ou vide. Choisissez au plus 16 millions de pixels et 16 384 pixels par côté.");
    return {w,h,type};
  }
  // Rejeter les formats inconnus et les dimensions excessives avant le décodage.
  function dimensions(bytes){
    if(!bytes.length||bytes.length>LIMIT) throw new Error("Choisissez un PNG ou un JPEG non vide de 12 Mio au maximum.");
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    const word=i=>view.getUint16(i), quad=i=>view.getUint32(i);
    if(bytes.length>=33 && quad(0)===0x89504e47 && quad(4)===0x0d0a1a0a && quad(8)===13 && quad(12)===0x49484452) {
      let pos=8;
      while(pos+12<=bytes.length){
        const id=quad(pos+4);
        if(id===0x6163544c) throw new Error("Ce PNG est animé. Choisissez une image fixe.");
        if(id===0x49444154) break;
        pos+=12+quad(pos);
      }
      return check(quad(16),quad(20),"image/png");
    }
    if(bytes.length>4 && word(0)===0xffd8){
      let p=2;
      while(p+3<bytes.length && bytes[p++]===0xff) {
        while(bytes[p]===0xff) p++;
        const marker=bytes[p++];
        if(marker===0xd9 || marker===0xda || p+2>bytes.length) break;
        if(marker===1 || (marker>=0xd0 && marker<=0xd7)) continue;
        const len=word(p);
        if(len<2 || p+len>bytes.length) break;
        if(marker>=0xc0 && marker<=0xcf && ![0xc4,0xc8,0xcc].includes(marker) && len>=8)
          return check(word(p+5),word(p+3),"image/jpeg");
        p+=len;
      }
    }
    throw new Error("Format inconnu ou image incomplète. Choisissez une image PNG ou JPEG.");
  }
  async function read(file) {
    if(!file.size || file.size>LIMIT) throw new Error("Choisissez un PNG ou un JPEG non vide de 12 Mio au maximum.");
    const bytes=new Uint8Array(await file.arrayBuffer());
    const {type}=dimensions(bytes);
    let picture;
    try {
      picture=await createImageBitmap(new Blob([bytes],{type}),{imageOrientation:"from-image"});
    } catch {
      throw new Error("Le navigateur n’a pas pu décoder cette image PNG ou JPEG. Essayez un autre fichier.");
    }
    try { check(picture.width,picture.height,type); }
    catch(error){ picture.close(); throw error; }
    return picture;
  }
  function size(width,height){
    const scale=Math.min(1,26/Math.max(width,height));
    return [width,height].map(n=>Math.max(2,Math.round(n*scale)));
  }
  // 12 × 12 sous-pixels par case. Les zones transparentes sont posées sur blanc.
  function sample(picture,w,h,mode) {
    if(!B.dimension(w)||!B.dimension(h)) throw new Error("Choisissez de 2 à 36 cases sur chaque côté.");
    const step=12, width=w*step, height=h*step;
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext("2d",{willReadFrequently:true});
    const factor=(mode==="cover"?Math.max:Math.min)(width/picture.width,height/picture.height);
    const dw=picture.width*factor, dh=picture.height*factor;
    ctx.fillStyle="#ffffff";ctx.fillRect(0,0,width,height);
    ctx.imageSmoothingEnabled=dw<picture.width || dh<picture.height;
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(picture,(width-dw)/2,(height-dh)/2,dw,dh);
    const pixels=ctx.getImageData(0,0,width,height).data;
    const target=[];
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){
      const sum=[0,0,0];
      for(let j=0;j<step;j++){
        let pos=((y*step+j)*width+x*step)*4;
        for(let i=0;i<step;i++,pos+=4){
          sum[0]+=pixels[pos];sum[1]+=pixels[pos+1];sum[2]+=pixels[pos+2];
        }
      }
      target.push(B.hex(sum.map(n=>n/(step*step))));
    }
    return target;
  }
  function prepare(picture,w,h,mode,limit) {
    if(!Number.isInteger(limit)||limit<2||limit>10) throw new Error("Choisissez de 2 à 10 pots.");
    const target=sample(picture,w,h,mode);
    const p=B.project("Ma mosaïque",w,h,target,B.suggest(target,limit),true);
    B.remember(p);
    return p;
  }
  return {dimensions,size,read,sample,prepare};
})(typeof module!=="undefined"?require("./calcul.js"):Boite);
if(typeof module!=="undefined") module.exports=Reduire;
