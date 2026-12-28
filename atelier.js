"use strict";

(() => {
  const B=Boite, $=id=>document.getElementById(id);
  const paths={
    help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.83c-1 .45-1 1.17-1 1.67M12 17h.02",
    open:"M3 18V6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v1M5 10h16a1 1 0 0 1 1 1l-2 8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z",
    save:"M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",
    print:"M6 9V3h12v6M6 17H3V9h18v8h-3m-12-3h12v7H6Zm11-2h.5",
    edit:"m4 16 12-12q1.5-1.5 3 0l1 1q1.5 1.5 0 3L8 20l-5 1Zm10-10 4 4",
    down:"m6 9 6 6 6-6",
    image:"M12 4H5q-2 0-2 2v12q0 2 2 2h14q2 0 2-2v-7M3 17l5-5 4 4 3-3 6 6M8 8a1 1 0 1 0 .01 0M19 2v6m-3-3h6",
    undo:"M8 5 3 10l5 5M3 10h11a6 6 0 0 1 6 6v3",
    redo:"m16 5 5 5-5 5m5-5H10a6 6 0 0 0-6 6v3",
    plus:"M12 5v14M5 12h14",
    close:"M6 6l12 12M6 18 18 6",
    locate:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5m5-6h6v6H9Z",
    check:"m4 12 5 5L20 6",
    rows:"M3 4h18v16H3Zm0 5h18M3 14h18M9 4v16",
    local:"M7 10V7a5 5 0 0 1 10 0v3M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM12 14v3",
    alert:"m10 4-8 15q-1 2 2 2h16q3 0 2-2L14 4q-2-4-4 0ZM12 9v5m0 3v.1",
    arrow:"M3 12h18m-6-6 6 6-6 6",
    ready:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7 12l3.5 3.5L17 9",
    info:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6m0-10h.01"
  };
  function icon(name) {
    const ns="http://www.w3.org/2000/svg";
    const svg=document.createElementNS(ns,"svg"), path=document.createElementNS(ns,"path");
    svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");
    path.setAttribute("d",paths[name]);svg.append(path);
    return svg;
  }
  function el(tag,cls="",content) {
    const a=document.createElement(tag);
    if(cls) a.className=cls;
    if(content!==undefined) a.textContent=content;
    return a;
  }
  function button(text,cls,fn) {
    const a=el("button",cls,text);
    a.type="button";a.onclick=fn;
    return a;
  }
  function swatch(c,cls="") {
    const a=el("span","swatch "+cls,c.code);
    a.style.backgroundColor=c.hex;a.style.color=B.ink(c.hex);
    return a;
  }
  function choice(id,from,to,now,label=n=>n) {
    const select=el("select");
    select.id=id;
    for(let i=from;i<=to;i++) select.add(new Option(label(i),String(i),false,i===now));
    return select;
  }
  const field=(title,input)=>{
    const label=el("label","field",title);
    label.append(input);return label;
  };
  const number=(n,sing,plural=sing+"s")=>`${n} ${n===1?sing:plural}`;
  const pieces=n=>number(n,"pièce");
  const dimensions=p=>`${p.w} × ${p.h} cases`;
  const explanation=s=>el("p","muted",s);
  const heading=(label,cls="")=>el("h3",cls,label);
  const rowOf=i=>1+Math.floor(i/p.w), colOf=i=>1+i%p.w;
  const position=i=>`Rang ${rowOf(i)} · colonne ${colOf(i)}`;
  const modeHint={motif:"Motif",codes:"Lettres",model:"Modèle avant répartition"};
  const needed=(n,word="case")=>number(n,word);
  const first=Motifs.agrumes();
  let p=first, r=B.solve(p), saved=true, mode="motif", cursor=0, editing=null;
  let undo=[],redo=[], focusTarget, cleanup, submit, messageTimer;
  let baseline=point(p,r,"le plan d’ouverture");
  const dialog=$("dialog"), body=$("dialog-body");
  let modalEdit=false, askDiscard=false, zoom=false;
  function toast(text) {
    clearTimeout(messageTimer);
    $("notify").textContent=text;
    messageTimer=setTimeout(()=>$("notify").textContent="",4900);
  }
  function clearToast(){
    if(!$("notify").textContent) return;
    clearTimeout(messageTimer);
    $("notify").textContent="";
  }
  document.addEventListener("pointerdown",clearToast,true);
  document.addEventListener("keydown",clearToast,true);
  function showError(message) {
    $("error").textContent=message;
    $("error").hidden=!message;
    if(message) $("error").scrollIntoView({block:"nearest"});
  }
  function dismiss() {
    if(!dialog.open) return;
    dialog.close();
    if(cleanup) cleanup();
    cleanup=null;
    if(focusTarget?.isConnected&&!focusTarget.disabled&&focusTarget.getClientRects().length) focusTarget.focus({preventScroll:true});
    else if(focusTarget!==document.body) $("locate").focus({preventScroll:true});
  }
  function popup(title,ok="",action=null,opts={}) {
    if(!dialog.open) focusTarget=document.activeElement;
    if(cleanup) cleanup();
    cleanup=opts.cleanup;
    submit=action;modalEdit=false;askDiscard=false;
    dialog.removeAttribute("closedby");
    $("cancel").className="quiet";
    body.replaceChildren();
    $("dialog-title").textContent=title;
    $("cancel").textContent=opts.cancel||"Annuler";
    $("cancel").hidden=!!opts.single;
    $("ok").textContent=ok;
    $("ok").hidden=!ok;
    $("ok").disabled=false;
    $("ok").className=opts.danger?"danger":"solid";
    $("dialog-actions").hidden=!ok&&opts.single;
    dialog.className=opts.cls||"";
    showError("");
    if(!dialog.open) dialog.showModal();
    dialog.scrollTop=0;
    $("close").focus({preventScroll:true});
  }
  function cancelPopup(event) {
    if($("laid-text")?.value.trim()&&(!askDiscard||event.currentTarget!==$("cancel"))){
      askDiscard=true;
      $("cancel").textContent="Abandonner la saisie";
      $("cancel").className="line remove";
      showError("Ces rangs ne sont pas validés. Continuez à les saisir ou choisissez Abandonner la saisie pour les effacer.");
      return;
    }
    dismiss();
  }
  function editDialog(){
    modalEdit=true;
    if(askDiscard){
      askDiscard=false;$("cancel").textContent="Annuler";$("cancel").className="quiet";showError("");
    }
  }
  body.addEventListener("input",e=>{ if(e.target.matches("input,textarea")) editDialog(); });
  $("close").onclick=$("cancel").onclick=cancelPopup;
  dialog.oncancel=e=>{ e.preventDefault(); cancelPopup(e); };
  dialog.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&$("laid-text")){
      event.preventDefault();
      cancelPopup(event);
    }
  });
  $("form").onsubmit=event=>{
    event.preventDefault();
    if($("ok").hidden||$("ok").disabled) return;
    try { if(submit?.()!==false) dismiss(); }
    catch(error){ showError(error.message); }
  };
  const localError=(message,title="Le projet reste ouvert")=>{
    popup(title,"Compris",null,{single:true});
    body.append(el("p","",message),explanation("Aucune modification n’a été appliquée."));
  };
  const snapshot=()=>({p,saved,mode,cursor,baseline});
  function commit(next,{replacing=false,known=false}={}) {
    const result=B.remember(next);
    undo.push(snapshot());
    if(undo.length>60) undo.shift();
    editing=null;redo=[];
    p=next;r=result;saved=known;
    if(replacing){
      cursor=p.laid.length===p.h?0:p.laid.length*p.w;mode="motif";
      baseline=point(p,r,"le plan d’ouverture");
    } else if(!baseline) baseline=point(p,r,"le premier plan calculable");
    render();
  }

  function stockInput(code,value) {
    if(editing?.code!==code) {
      editing={code,start:snapshot(),undo,redo,apply:B.beginStockEdit(p,code)};
    }
    const {start,apply}=editing;
    ({p,r}=apply(value));
    const changed=p!==start.p;
    // Un geste représente au plus une modification. Un retour au texte
    // initial rétablit aussi le repère, l’état enregistré et les deux piles.
    saved=changed?false:start.saved;
    baseline=start.baseline||point(p,r,"le premier plan calculable");
    undo=changed?[...editing.undo.slice(-59),start]:editing.undo;
    redo=changed?[]:editing.redo;
    render(true);
  }
  function travel(src,dest) {
    if(!src.length) return;
    dest.push(snapshot());
    ({p,saved,mode,cursor,baseline}=src.pop());
    r=B.solve(p);editing=null;
    render();
    toast(`« ${p.title} » · ${p.laid.length} / ${p.h} rangs collés`);
  }
  $("undo").onclick=()=>travel(undo,redo);
  $("redo").onclick=()=>travel(redo,undo);
  window.addEventListener("beforeunload",e=>{
    if(!saved||(dialog.open&&modalEdit)){ e.preventDefault();e.returnValue=true; }
  });
  // Les champs conservent la saisie native et son annulation propre.
  document.addEventListener("keydown",e=>{
    if(dialog.open||e.target.matches("input,textarea,select")||!(e.ctrlKey||e.metaKey)||e.altKey) return;
    if(e.key.toLowerCase()==="z"){ e.preventDefault(); (e.shiftKey?$("redo"):$("undo")).click(); }
    else if(e.key.toLowerCase()==="y"){ e.preventDefault(); $("redo").click(); }
  });

  const cells=[];
  function buildGrid() {
    const grid=$("grid");
    cells.length=0;
    grid.replaceChildren();
    grid.style.setProperty("--cols",p.w);
    grid.style.setProperty("--aspect",p.w/p.h);
    grid.setAttribute("aria-rowcount",p.h);
    grid.setAttribute("aria-colcount",p.w);
    for(let y=0;y<p.h;y++){
      const row=el("div","m-row");
      row.setAttribute("role","row");
      grid.append(row);
      for(let x=0;x<p.w;x++) {
        const i=y*p.w+x;
        const box=el("div","case"), a=button("","tile",()=>reserve(i));
        box.setAttribute("role","gridcell");box.append(a);row.append(box);
        a.onfocus=()=>focusCell(i,false);
        a.onkeydown=e=>{
          const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-p.w,ArrowDown:p.w,Home:-x,End:p.w-x-1}[e.key];
          if(offset===undefined) return;
          e.preventDefault();
          if((e.key==="ArrowLeft"&&x===0)||(e.key==="ArrowRight"&&x===p.w-1)) return;
          const next=e.ctrlKey&&e.key==="Home"?0:e.ctrlKey&&e.key==="End"?p.w*p.h-1:i+offset;
          if(next>=0&&next<cells.length) focusCell(next);
        };
        cells.push(a);
      }
    }
  }
  function focusCell(i,focus=true) {
    if(cells[cursor]) cells[cursor].tabIndex=-1;
    cursor=i;
    cells[i].tabIndex=0;
    if(focus){
      cells[i].focus({preventScroll:true});
      cells[i].scrollIntoView({block:"nearest",inline:"nearest"});
    }
  }
  function renderGrid() {
    const grid=$("grid"), model=mode==="model", missing=!r.ok&&!model;
    if(grid.getAttribute("aria-colcount")!==String(p.w)||grid.getAttribute("aria-rowcount")!==String(p.h)) buildGrid();
    grid.dataset.mode=mode;
    if(mode!=="codes") zoom=false;
    $("magnify").hidden=mode!=="codes";
    $("magnify").textContent=zoom?"Vue entière":"Agrandir";
    $("magnify").setAttribute("aria-pressed",zoom);
    $("field").classList.toggle("zoom",zoom);
    for(const a of document.querySelectorAll("[data-mode]")) a.setAttribute("aria-pressed",a.dataset.mode===mode);
    grid.setAttribute("aria-label",`${modeHint[mode]} · ${dimensions(p)}`);
    const prefix=p.laid.length*p.w;
    for(let i=0;i<cells.length;i++){
      const a=cells[i], cod=r.layout[i], c=r.byCode[cod], pinned=p.pins[i]!==".", laid=i<prefix;
      const color=model||!c?p.target[i]:c.hex;
      const state=model?"modèle "+color:c?`${cod} · ${c.name}${laid?" · collée":pinned?" · réservée":""}`:"à attribuer";
      const desc=`${position(i)} · ${state}`;
      a.tabIndex=i===cursor?0:-1;
      a.title=desc;
      a.setAttribute("aria-label",desc);
      a.style.backgroundColor=color;
      a.style.color=B.ink(color);
      a.className="tile"+(model?"":(pinned?" pinned":"")+(laid?" laid":"")+(!c?" pending":""));
      a.textContent=mode==="codes"?(c?cod:"·"):"";
    }
    for(let y=0;y<p.h;y++) grid.children[y].classList.toggle("boundary",!model&&p.laid.length>0&&y===p.laid.length);
    const note=$("ribbon");
    note.hidden=!model&&!missing&&!p.estimated;
    note.className=missing?"warning":"info";
    const reason=r.reason==="number"?"Quantité à corriger":r.gap?`Il manque ${pieces(r.gap)}`:"Réservation impossible";
    note.textContent=model?"Modèle réduit avant adaptation aux pots":missing?`${reason} · cases pâles en attente`:"Stock estimé · vérifiez les quantités dans les pots";
    const comments=[];
    if(!model&&p.laid.length) comments.push(p.laid.length===p.h?"Tous les rangs sont collés.":p.laid.length===1?"Premier rang collé.":`Rangs 1 à ${p.laid.length} collés.`);
    if(!model&&/[^.]/.test(p.pins)) comments.push("Point noir = couleur réservée.");
    $("grid-tip").textContent=zoom?"Faites défiler la grille pour lire les lettres.":comments.join(" ")||"Cliquez sur une case pour réserver sa couleur.";
  }
  document.querySelectorAll("[data-mode]").forEach(a=>a.onclick=()=>{
    mode=a.dataset.mode;renderGrid();
  });
  $("magnify").onclick=()=>{
    zoom=!zoom;
    renderGrid();
    if(zoom) cells[cursor].scrollIntoView({block:"nearest",inline:"nearest"});
  };
  function renderRuns(){
    const done=p.laid.length, noMore=done===p.h;
    $("next-title").textContent=noMore?"Pose terminée":`Rang ${done+1}`;
    $("progress").textContent=`${done} / ${p.h} rangs collés`;
    $("advance").disabled=!r.ok||p.estimated;
    $("advance").hidden=noMore;
    $("record").hidden=done!==0;
    const list=$("runs");
    list.replaceChildren();
    if(noMore){ list.append(explanation("Enregistrez la mosaïque pour conserver son état final."));return; }
    if(!r.ok||p.estimated) {
      list.append(explanation(p.estimated?"Confirmez votre inventaire pour valider la pose.":"Ajustez le stock ou les réservations pour obtenir les consignes."));return;
    }
    const seq=B.notation(p,r.layout.slice(done*p.w,(done+1)*p.w));
    const strip=el("div","strip");
    strip.setAttribute("aria-label","De gauche à droite");
    strip.append(icon("arrow"));
    for(const token of seq){
      const block=el("span","run");
      const spoken=`${token.n} × ${token.code} · ${token.name}`;
      block.append(el("span","",`${token.n} ×`),swatch(r.byCode[token.code],"tiny"));
      block.title=spoken;
      block.setAttribute("aria-label",spoken);
      strip.append(block);
    }
    list.append(strip);
  }
  function buildTable(){
    const rows=$("pots");rows.replaceChildren();
    for(const c of p.palette){
      const tr=el("tr"), tag=el("th"), num=el("td");
      tag.scope="row";
      const edit=button("","pot",()=>editPot(c.code));
      edit.title=`Modifier ${c.code} · ${c.name}`;
      edit.setAttribute("aria-label",edit.title);
      edit.append(swatch(c),el("span","name",c.name));
      tag.append(edit);
      const input=el("input","stock");
      input.type="text";input.inputMode="numeric";
      input.autocomplete="off";input.spellcheck=false;
      input.id=`stock-${c.code}`;input.value=c.stock;
      input.setAttribute("aria-label",`${c.code} · ${c.name} · pièces en pot`);
      input.setAttribute("aria-describedby","summary");
      input.onblur=()=>{editing=null;};
      input.onfocus=()=>input.select();
      input.onkeydown=event=>{
        if(event.isComposing||!["Enter","Escape"].includes(event.key)) return;
        event.preventDefault();
        if(event.key==="Escape"&&editing?.code===c.code){
          input.value=editing.start.p.palette.find(item=>item.code===c.code).stock;
          stockInput(c.code,input.value);
        }
        input.blur();
      };
      input.oninput=()=>{
        const value=input.value;
        const original=p.palette.find(item=>item.code===c.code).stock;
        if(value.length>80||/[\p{Cc}\p{Cs}]/u.test(value)){
          input.value=original;
          localError("Quantité trop longue ou caractère non accepté. Saisissez de 0 à 9 999 pièces.","Quantité précédente conservée");
          return;
        }
        if(value===original) return;
        stockInput(c.code,value);
      };
      num.append(input);
      const need=el("td","use"), left=el("td","remaining");
      need.id=`need-${c.code}`;left.id=`left-${c.code}`;
      tr.append(tag,num,need,left);rows.append(tr);
    }
  }
  function updateTable(soft){
    if(!soft) buildTable();
    for(const c of r.pots){
      const a=$(`stock-${c.code}`), issue=c.count===null||c.count<c.pinned;
      a.setAttribute("aria-invalid",String(issue));
      $(`need-${c.code}`).textContent=r.ok?c.need:"—";
      $(`left-${c.code}`).textContent=r.ok?c.left:"—";
    }
    $("total").textContent=r.total??"—";
    $("need").textContent=r.ok?r.open:"—";
    $("left").textContent=r.ok?r.extra:"—";
    $("estimate").hidden=!p.estimated;
    $("confirm").disabled=r.reason==="number";
    $("add").hidden=p.palette.length===B.CODES.length;
    $("sheet").disabled=!r.ok||p.estimated;
    const summary=$("summary"), nPins=p.pins.replaceAll(".","").length;
    const changed=differences().length;
    $("changes").hidden=!changed||p.estimated;
    $("changes").textContent=`Voir ${number(changed,"case modifiée","cases modifiées")}`;
    $("pins").hidden=!nPins;
    $("pins").textContent=`Voir ${nPins===1?"la case réservée":`les ${nPins} cases réservées`}`;
    let main, sub;
    if(r.reason==="number"){
      main=`Quantité à corriger · ${r.invalid.join(", ")}`;
      sub="Saisissez un nombre entier de 0 à 9 999. Un pot vide vaut 0. Le brouillon peut être enregistré.";
    } else if(!r.ok) {
      const problem=r.blocked.map(b=>`${b.code} · ${b.missing} à ajouter ou à libérer`).join(". ");
      main=r.gap?`Il manque ${pieces(r.gap)}`:"Réservation impossible";
      sub=`${r.total} en pot pour ${needed(r.open)}. `+(problem?`${problem}.`:"Recomptez vos pièces ou enregistrez le brouillon en attendant de compléter le stock.");
    } else if(p.estimated) {
      main="Répartition provisoire";
      sub="Confirmez les quantités pour obtenir la feuille de pose.";
    } else {
      main=!r.open?"Mosaïque terminée":r.extra?"Stock suffisant":"Stock exact";
      sub=`${pieces(r.open)} à poser · ${pieces(r.extra)} en réserve`;
    }
    summary.className=r.ok?(p.estimated?"info":"success"):"warning";
    const msg=el("div");
    msg.append(el("strong","",main),el("p","",sub));
    summary.replaceChildren(icon(r.ok?(p.estimated?"info":"ready"):"alert"),msg);
  }
  function render(soft=false) {
    $("title").textContent=p.title;
    $("title").classList.toggle("long",p.title.length>32);
    $("dimensions").textContent=`${dimensions(p)} · ${pieces(p.w*p.h)}`;
    $("save").classList.toggle("unsaved",!saved);
    $("save").title=saved?"Télécharger le projet modifiable en JSON":"Modifications à enregistrer en JSON";
    $("save").setAttribute("aria-label",saved?"Enregistrer le projet":"Enregistrer les modifications en attente");
    $("undo").disabled=!undo.length;
    $("redo").disabled=!redo.length;
    renderGrid();updateTable(soft);renderRuns();
  }

  $("rename").onclick=()=>{
    const name=el("input");
    name.id="new-title";name.value=p.title;
    popup("Renommer la mosaïque","Renommer",()=>{
      const title=name.value.trim();
      if(!B.isText(title,56)) throw new Error("Saisissez un titre de 1 à 56 caractères.");
      if(title!==p.title) commit({...p,title});
    });
    body.append(field("Titre",name));name.focus();name.select();
  };
  function editPot(id){
    const code=id||[...B.CODES].find(c=>!r.byCode[c]);
    if(!code) return;
    const original=r.byCode[code];
    const current=original||{name:`Teinte ${code}`,hex:"#328e70",stock:"0"};
    const name=el("input"), color=el("input"), rgb=el("input"), stock=el("input");
    name.id="pot-name";name.value=current.name;
    color.id="pot-color";color.type="color";color.value=current.hex.toLowerCase();
    rgb.id="pot-hex";rgb.value=current.hex;rgb.spellcheck=false;rgb.autocomplete="off";
    stock.id="pot-count";stock.inputMode="numeric";stock.value=current.stock;
    color.disabled=rgb.disabled=!!original?.done;
    const valid=()=>/^#[\da-fA-F]{6}$/.test(rgb.value.trim());
    color.oninput=()=>{ rgb.value=color.value; };
    rgb.oninput=()=>{ if(valid()) color.value=rgb.value.trim().toLowerCase(); };
    popup(original?`Pot ${code}`:`Nouveau pot ${code}`,original?"Appliquer":"Ajouter le pot",()=>{
      if(!B.isText(name.value.trim(),22)) throw new Error("Indiquez un nom de 1 à 22 caractères.");
      if(!valid()) throw new Error("Choisissez une couleur ou tapez son code sur six chiffres, par exemple #238C6F.");
      if(B.quantity(stock.value)===null) throw new Error("Comptez de 0 à 9 999 pièces entières.");
      const updated={code,name:name.value.trim(),hex:original?.done?original.hex:color.value,stock:stock.value.trim()};
      const palette=original?p.palette.map(c=>c.code===code?updated:c):p.palette.concat(updated);
      if(JSON.stringify(palette)!==JSON.stringify(p.palette)) commit({...p,palette});
    });
    const line=el("div","color-controls");
    line.append(field("Couleur",color),field("Code RVB",rgb),field("En pot",stock));
    body.append(field("Nom de la couleur",name),line);
    if(original) {
      const tip=original.done?"Des pièces de cette couleur sont collées. La teinte est fixée.":original.pinned?
        "Libérez les cases réservées avant de retirer ce pot.":p.palette.length===2?"Gardez au moins deux pots.":"";
      if(tip) body.append(explanation(tip));
      else {
        const remove=button("Retirer le pot","inline remove",()=>{
          popup(`Retirer le pot ${code} ?`,"Retirer le pot",()=>{
            const palette=p.palette.filter(c=>c.code!==code);
            commit({...p,palette,prior:p.prior?.includes(code)?null:p.prior});
          },{danger:true});
          body.append(el("p","",`La teinte « ${original.name} » et sa quantité seront retirées. Les cases libres seront recalculées.`));
          $("cancel").focus();
        });
        body.append(remove);
      }
    }
    name.focus();name.select();
  }
  $("add").onclick=()=>editPot();
  $("to-pots").onclick=()=>{
    $("pots-title").focus({preventScroll:true});
    $("pots-title").scrollIntoView({block:"start"});
  };
  $("confirm").onclick=()=>{
    commit({...p,estimated:false});
    toast("Quantités confirmées. Vous pouvez encore les corriger.");
  };
  function reserve(i) {
    const current=p.pins[i], planned=r.byCode[r.layout[i]], fixed=i<p.laid.length*p.w;
    popup(position(i),fixed?"Compris":"",null,{single:fixed});
    if(fixed){
      body.append(el("p","",`Cette case est déjà collée en ${planned.code} · ${planned.name}.`));return;
    }
    body.append(el("p","",planned?`${current==="."?"Couleur proposée":"Couleur réservée"} · ${planned.code} ${planned.name}`:"Cette case attend une couleur."));
    body.append(explanation("Choisissez une couleur à garder ici, même si le reste du motif change. Elle sera prise dans le stock."));
    const choose=code=>{
      if(current!==code){
        const next=B.pin(p,i,code);
        commit(next);
        if(mode==="model"){mode="motif";renderGrid();}
        focusCell(i,false);
        if(!r.ok) toast("Réservation modifiée. Vérifiez le stock avant la pose.");
      }
      dismiss();
    };
    const options=el("div","palette-choices");
    for(const c of r.pots) {
      const a=button("","pick",()=>choose(c.code));
      a.dataset.pick=c.code;
      a.setAttribute("aria-pressed",c.code===current);
      a.append(swatch(c),el("span","name",c.name),el("span","count",c.count??"—"));
      a.title=`${c.code} · ${c.name} · ${c.count===null?"quantité à corriger":pieces(c.count)+" en pot"}`;
      options.append(a);
    }
    body.append(options);
    if(current!=="."){
      const release=button("Libérer la case","inline",()=>choose("."));
      release.id="release";
      body.append(release);
    }
  }
  $("locate").onclick=()=>{
    const row=choice("find-row",1,p.h,rowOf(cursor)), col=choice("find-col",1,p.w,colOf(cursor));
    popup("Choisir une case","Voir la case",()=>{
      const i=(Number(row.value)-1)*p.w+Number(col.value)-1;
      reserve(i);return false;
    });
    const pair=el("div","pair");
    pair.append(field("Rang",row),field("Colonne",col));
    body.append(explanation("Comptez depuis le coin supérieur gauche. Le premier carré est au rang 1 et à la colonne 1."),pair);
  };
  // Un repère local permet de corriger une feuille déjà en main.
  function point(project,result,source) {
    if(!result.ok) return null;
    return {codes:result.layout,colors:result.byCode,source,approx:project.estimated};
  }
  function differences(){
    if(!baseline||!r.ok) return [];
    const changes=[];
    for(let i=p.laid.length*p.w;i<r.layout.length;i++){
      const old=baseline.colors[baseline.codes[i]], now=r.byCode[r.layout[i]];
      if(old.code!==now.code||old.hex.toLowerCase()!==now.hex.toLowerCase())
        changes.push({i,old,now});
    }
    return changes;
  }
  $("changes").onclick=()=>{
    const diffs=differences();
    if(!diffs.length) return;
    popup("Cases modifiées","Prendre ce plan comme repère",()=>{
      undo.push(snapshot());
      if(undo.length>60) undo.shift();
      redo=[];editing=null;
      baseline=point(p,r,"le repère choisi");
      render();
      toast("Nouveau repère pour cette session. La flèche Annuler récupère le précédent.");
    },{cancel:"Fermer",cls:"compare"});
    const origin=baseline.source+(baseline.approx?" (quantités estimées)":"");
    body.append(el("p","",`${number(diffs.length,"case libre","cases libres")} avec une autre lettre ou une autre teinte depuis ${origin}. Les rangs collés sont exclus.`));
    const scroll=el("div","compare-list"), table=el("table");
    scroll.tabIndex=0;
    scroll.setAttribute("aria-label","Liste des cases modifiées");
    table.setAttribute("aria-label","Couleurs avant et après");
    const head=table.createTHead().insertRow(), tbody=table.createTBody();
    for(const title of ["Rang · Col.","Avant","Maintenant"]){
      const th=el("th","",title);th.scope="col";head.append(th);
    }
    for(const {i,old,now} of diffs){
      const row=tbody.insertRow();
      const th=el("th","",`${rowOf(i)} · ${colOf(i)}`);
      th.scope="row";th.setAttribute("aria-label",position(i));row.append(th);
      for(const c of [old,now]) {
        const cell=row.insertCell(), tag=el("div","color-detail");
        const name=el("span","name",c.name);
        name.append(el("small","",c.hex.toUpperCase()));
        tag.append(swatch(c,"tiny"),name);cell.append(tag);
      }
    }
    scroll.append(table);
    body.append(scroll,explanation("Si vous refaites la feuille, vous pouvez comparer les prochains changements à ce plan. Le repère reste dans cette fenêtre et repart à zéro à l’ouverture d’un projet."));
    $("cancel").focus({preventScroll:true});
  };
  $("pins").onclick=()=>{
    popup("Cases réservées","Fermer",null,{single:true});
    body.append(explanation("Ouvrez une case pour changer sa couleur ou la libérer."));
    const list=el("div","pin-list");
    for(let i=0;i<p.pins.length;i++) if(p.pins[i]!=="."){
      const a=button("","pick",()=>reserve(i)), c=r.byCode[p.pins[i]];
      a.append(swatch(c),el("span","",`${position(i)} · ${c.name}`));
      list.append(a);
    }
    body.append(list);
  };
  // Les longues listes se construisent à la demande, sans survol obligatoire.
  function moreItems(items,label,makeItem) {
    const more=el("details","more-items"), list=el("div","reading-list");
    more.append(el("summary","",label));
    list.tabIndex=0;list.setAttribute("role","region");list.setAttribute("aria-label",label);
    more.ontoggle=()=>{
      if(more.open&&!list.childElementCount) {
        for(const item of items) list.append(makeItem(item));
      }
    };
    more.append(list);
    return more;
  }
  function listPreview(items,makeItem,singular,plural) {
    const box=el("div","reading");
    box.append(makeItem(items[0]));
    if(items.length>1) {
      const label=items.length===2?`Voir ${singular}`:`Voir les ${items.length-1} autres ${plural}`;
      box.append(moreItems(items.slice(1),label,makeItem));
    }
    return box;
  }
  function rowLine({row,letters,placed}) {
    const line=el("div",placed?"placed-row":"row-preview"), sequence=el("code","",letters);
    sequence.setAttribute("aria-label",[...letters].join(" "));
    line.append(el("strong","",`Rang ${row}`),sequence);
    return line;
  }
  function rowPreview(rows) {
    return listPreview(rows,rowLine,"l’autre rang","rangs");
  }
  function pinPreview(pins,byCode) {
    return listPreview(pins,({row,col,code,name})=>{
      const line=el("div","pin-preview");
      line.append(el("span","",`Rang ${row} · colonne ${col}`),swatch(byCode[code],"tiny"),el("strong","name",name));
      return line;
    },"l’autre réservation","réservations");
  }
  $("advance").onclick=()=>{
    if(!r.ok||p.estimated||p.laid.length===p.h) return;
    const done=p.laid.length;
    const select=choice("last-row",done+1,p.h,done+1,n=>`Rang ${n}`);
    const detail=el("div","strip"), summary=el("p"), checkRows=el("div");
    const {rows}=B.reading(p,r);
    const preview=()=>{
      const lines=r.layout.slice(done*p.w,Number(select.value)*p.w);
      checkRows.replaceChildren(rowPreview(rows.slice(0,Number(select.value)-done)));
      summary.textContent=`Les pots seront diminués de ${pieces(lines.length)}.`;
      detail.replaceChildren();
      for(const c of r.pots) {
        const n=[...lines].filter(k=>k===c.code).length;
        if(!n) continue;
        const block=el("span","run");
        block.append(swatch(c,"tiny"),el("span","name",c.name),el("span","",`−${n}`));detail.append(block);
      }
    };
    select.onchange=preview;
    popup("Valider la pose","Déduire et valider",()=>{
      const last=Number(select.value);
      commit(B.advance(p,last));
      cursor=last<p.h?last*p.w:0;
      focusCell(cursor,false);
      toast(`Pose validée jusqu’au rang ${last}. Les pots ont été mis à jour.`);
    });
    body.append(el("p","",`Confirmez uniquement les rangs que vous venez de coller selon ce plan, à partir du rang ${done+1}.`),
      field("Dernier rang collé inclus",select),checkRows,summary,detail,explanation("Ces cases ne bougeront plus. En cas d’erreur, utilisez la flèche Annuler avant de fermer le projet."));
    preview();
  };
  $("record").onclick=()=>{
    const data=el("textarea","codes");
    data.id="laid-text";data.rows=4;data.spellcheck=false;data.autocomplete="off";
    data.placeholder=`${p.w} lettres par ligne`;
    const slots=el("div","code-keys"), count=el("p","muted");
    const update=()=>{
      const rows=data.value.replace(/[ \t]/g,"").split("\n");
      count.textContent=`Dernière ligne · ${rows.at(-1).length} / ${p.w} lettres`;
    };
    const addCharacter=ch=>{
      data.setRangeText(ch,data.selectionStart,data.selectionEnd,"end");
      data.scrollTop=data.scrollHeight;editDialog();update();
    };
    for(const c of r.pots) {
      const key=button("","key",()=>addCharacter(c.code));
      key.title=c.name;key.setAttribute("aria-label",`Insérer ${c.code} · ${c.name}`);
      key.append(swatch(c));slots.append(key);
    }
    const line=button("Nouveau rang","line small",()=>addCharacter("\n"));
    const clear=button("Effacer","quiet small",()=>{
      if(data.selectionStart===data.selectionEnd) data.selectionStart=Math.max(0,data.selectionStart-1);
      addCharacter("");
    });
    slots.append(line,clear);
    popup("Reprendre des rangs déjà collés","Garder ces rangs",()=>{
      const next=B.record(p,data.value);
      commit(next);
      cursor=p.laid.length<p.h?p.laid.length*p.w:0;
      focusCell(cursor,false);
      toast("Rangs enregistrés dans le plan. Les pots n’ont pas été diminués.");
    });
    body.append(el("p","",`Entrez les rangs entiers depuis le haut, une ligne de ${p.w} lettres par rang, de gauche à droite.`),
      el("p","callout","Quantités inchangées. Comptez uniquement ce qui reste dans les pots aujourd’hui."),
      field("Rangs collés",data),count,slots,explanation("Les boutons permettent de remplir les rangs sans clavier. Les espaces et les minuscules sont acceptés."));
    dialog.setAttribute("closedby","none");
    data.oninput=update;update();
  };

  function preview(candidate,canvas) {
    const result=B.solve(candidate);
    const size=20, scale=Math.ceil(180/(size*Math.max(candidate.w,candidate.h)));
    canvas.width=candidate.w*size*scale;canvas.height=candidate.h*size*scale;
    const ctx=canvas.getContext("2d");
    ctx.scale(scale,scale);
    ctx.fillStyle="#fff";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    for(let i=0;i<candidate.target.length;i++){
      const c=result.byCode[result.layout[i]], posX=i%candidate.w*size, posY=Math.floor(i/candidate.w)*size;
      ctx.fillStyle=c?c.hex:candidate.target[i];
      ctx.globalAlpha=c?1:.38;
      ctx.fillRect(posX,posY,size-1,size-1);
      ctx.globalAlpha=1;
      if(candidate.pins[i]!=="."){
        ctx.font="bold 13px sans-serif";
        ctx.fillStyle=B.ink(c.hex);ctx.fillText(c.code,posX+3,posY+15);
        ctx.fillStyle="#fff";ctx.fillRect(posX+12,posY+1,6,6);
        ctx.fillStyle="#000";ctx.fillRect(posX+13,posY+2,4,4);
      }
    }
    canvas.setAttribute("role","img");
    canvas.setAttribute("aria-label",`${candidate.title} · ${dimensions(candidate)} · ${number(candidate.laid.length,"rang collé","rangs collés")}`);
    return result;
  }
  function replacement() {
    const msg=el("div",saved?"replace":"replace caution");
    msg.append(el("strong","",`Remplacera « ${p.title} » dans l’atelier.`));
    if(!saved) msg.append(el("p","","Le projet actuel a des modifications sans copie confirmée. Pour le garder, annulez et enregistrez-le."));
    return msg;
  }
  function offer(candidate,example=false) {
    const canvas=el("canvas","preview"), calc=preview(candidate,canvas);
    const status=calc.reason==="number"?"Quantité à compléter":calc.gap?`Il manque ${pieces(calc.gap)}`:
      calc.blocked?.length?"Réservation impossible":candidate.estimated?"Quantités à confirmer":`${pieces(calc.open)} à poser`;
    popup(example?"Charger cet exemple ?":"Ouvrir ce projet ?","Remplacer le projet",()=>{
      commit(candidate,{known:true,replacing:true});
    },{cls:"open-project"});
    const top=el("div","file-card"), info=el("div");
    info.append(heading(candidate.title),el("p","muted",dimensions(candidate)));
    if(candidate.laid.length){
      const placed=candidate.laid.map((letters,i)=>({row:i+1,letters,placed:true}));
      const more=moreItems(placed,number(placed.length,"rang collé","rangs collés"),rowLine);
      more.querySelector("summary").title="Voir les lettres des rangs déjà collés";
      info.append(more);
    } else info.append(explanation("Aucun rang collé"));
    info.append(el("p",calc.ok?"file-status":"file-status warning",status));
    top.append(canvas,info);
    body.append(top);
    const {rows,pins}=B.reading(candidate,calc);
    if(rows.length) body.append(rowPreview(rows));
    if(pins.length) {
      const group=el("section","file-pins");
      group.append(heading(number(pins.length,"réservation")),pinPreview(pins,calc.byCode));
      body.append(group);
    }
    const tags=el("div","file-pots");
    for(const c of calc.pots){
      const tag=el("div","run");
      tag.append(swatch(c,"tiny"),el("span","name",c.name),el("strong","",c.count??"—"));
      tags.append(tag);
    }
    body.append(heading("En pot"),tags,replacement());
    $("cancel").focus({preventScroll:true});
  }
  $("examples").onclick=()=>{
    popup("Choisir un exemple");
    const list=el("div","examples");
    for(const [candidate,info] of [
      [Motifs.agrumes(),"Un motif complet pour explorer les pots et la feuille."],
      [Motifs.tulipe(),"Deux rangs collés, une case réservée et une pièce à trouver."]
    ]){
      const a=button("","sample",()=>offer(candidate,true)), canvas=el("canvas"), block=el("span");
      preview(candidate,canvas);
      block.append(el("strong","",candidate.title),el("small","",info));
      a.append(canvas,block);list.append(a);
    }
    body.append(list);
  };
  function newImage(pic){
    const [width,height]=Reduire.size(pic.width,pic.height);
    const w=choice("img-cols",2,B.MAX,width), h=choice("img-rows",2,B.MAX,height), limit=choice("img-colors",2,B.CODES.length,6);
    const framing=el("select");
    framing.id="img-mode";
    framing.add(new Option("Image entière sur fond blanc","contain"));
    framing.add(new Option("Recadrer au centre","cover"));
    const line=el("div","trio"), canvas=el("canvas","preview"), totals=el("p","muted");
    line.append(field("Colonnes",w),field("Rangs",h),field("Pots max.",limit));
    let candidate;
    const refresh=()=>{
      try {
        candidate=Reduire.prepare(pic,Number(w.value),Number(h.value),framing.value,Number(limit.value));
        preview(candidate,canvas);
        totals.textContent=`${pieces(candidate.w*candidate.h)} · ${number(candidate.palette.length,"couleur")} · quantités à confirmer`;
        $("ok").disabled=false;showError("");
      } catch(error){
        $("ok").disabled=true;showError(error.message);
      }
    };
    popup("Préparer mon image","Remplacer le projet",()=>{
      commit(candidate,{replacing:true});
    },{cleanup:()=>pic.close()});
    body.append(canvas,totals,line,field("Cadrage",framing),
      explanation("L’image reste sur cet appareil. Ajustez les teintes proposées et les quantités d’après vos pots avant la pose."),replacement());
    for(const sel of [w,h,limit,framing]) sel.onchange=refresh;
    refresh();
    $("cancel").focus({preventScroll:true});
  }
  function chooseFile(id) {
    $(id).value="";
    $(id).click();
  }
  $("open").onclick=()=>chooseFile("project-input");
  $("image").onclick=()=>chooseFile("image-input");
  async function loadFile(input,image){
    const file=input.files[0];
    input.value="";
    if(!file) return;
    let active=true;
    popup("Lecture sur cet appareil","",null,{cleanup:()=>{active=false;}});
    body.append(explanation("Vérification du fichier…"));
    try {
      if(image){
        const pic=await Reduire.read(file);
        if(active) newImage(pic); else pic.close();
      } else {
        if(!file.size||file.size>131072) throw new Error("Choisissez un projet JSON non vide de 128 Kio au maximum.");
        const candidate=B.decode(await file.arrayBuffer());
        if(active) offer(candidate);
      }
    } catch(error) {
      if(active) localError(error.name==="Error"?error.message:"Le fichier est illisible. Choisissez un autre fichier local.");
    }
  }
  $("project-input").onchange=e=>loadFile(e.target,false);
  $("image-input").onchange=e=>loadFile(e.target,true);
  const outputName=prefix=>`${prefix}-${p.w}x${p.h}-${String(p.laid.length).padStart(2,"0")}`;
  function download(data,type,filename) {
    const url=URL.createObjectURL(new Blob([data],{type})), a=el("a");
    a.download=filename;a.href=url;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  $("save").onclick=()=>{
    const name=outputName("mosaique")+".json";
    try { download(B.encode(p),"application/json",name); }
    catch{ localError("Impossible de demander le téléchargement. Gardez cette fenêtre ouverte.","Projet non enregistré");return; }
    popup("Vérifier la copie","J’ai ma copie",()=>{
      saved=true;render();
    },{cancel:"Plus tard"});
    body.append(el("p","",`Téléchargement demandé pour « ${p.title} ».`),el("p","filename",name),
      explanation("Vérifiez que le fichier est bien arrivé. Vous pourrez le reprendre avec Ouvrir. Si le navigateur vous demande de remplacer une autre copie, choisissez un autre nom pour garder les deux."),
      el("p","callout","Sans copie, la fermeture de la page peut vous faire perdre votre travail."));
    $("cancel").focus();
  };
  $("sheet").onclick=()=>{
    if(!r.ok||p.estimated) return;
    const vector=Feuille.svg(p);
    const img=el("img","document");
    img.alt=`Feuille de pose de ${p.title}, ${dimensions(p)}`;
    const url=URL.createObjectURL(new Blob([vector],{type:"image/svg+xml"}));
    img.src=url;
    popup("Feuille de pose","Télécharger le SVG",()=>{
      download(vector,"image/svg+xml",outputName("pose")+".svg");
      toast("Fichier SVG demandé. Vérifiez vos téléchargements.");
    },{cls:"sheet-dialog",cleanup:()=>URL.revokeObjectURL(url),cancel:"Fermer"});
    const print=button("Imprimer","line",()=>window.print());
    print.prepend(icon("print"));print.id="print";
    const aside=el("div","print-hint");
    aside.append(print,explanation("Une page A4 en portrait. Pour reprendre le projet, utilisez aussi Enregistrer."));
    body.append(img,aside);
  };

  // Le menu Imprimer du navigateur doit fonctionner aussi hors de l’aperçu.
  window.addEventListener("beforeprint",()=>{
    const paper=$("paper");
    paper.replaceChildren();
    const busy=dialog.open&&!dialog.classList.contains("sheet-dialog");
    if(busy||!r.ok||p.estimated) {
      paper.append(heading("Feuille de pose indisponible"),el("p","",busy?"Fermez la fenêtre de dialogue et relancez l’impression depuis Feuille de pose.":p.estimated?
        "Confirmez les quantités de vos pots avant l’impression.":$("summary").innerText));
      return;
    }
    const doc=new DOMParser().parseFromString(Feuille.svg(p),"image/svg+xml");
    paper.append(document.importNode(doc.documentElement,true));
  });
  window.addEventListener("afterprint",()=>$("paper").replaceChildren());
  function guide(saving=false) {
    popup(saving?"Garder mon travail":"Comment ça marche ?","Compris",null,{single:true});
    const notes=saving?[
      ["Enregistrer pour continuer","Le fichier JSON garde le modèle réduit, les pots, les réservations et les rangs collés. Gardez une copie avant de quitter, même pour un projet incomplet. L’historique des annulations reste dans cette fenêtre."],
      ["Ouvrir pour reprendre","Avant de remplacer le projet, vérifiez les lettres des rangs, les noms des pots et les réservations. Deux finitions peuvent avoir la même couleur. Si le fichier répète un champ JSON dans le même objet, choisissez une autre copie."],
      ["Imprimer pour poser","La feuille SVG contient le plan et l’inventaire. Elle ne permet pas de rouvrir la mosaïque modifiable."],
      ["Sur votre appareil","Aucun envoi ni enregistrement automatique par l’atelier. Le dessin, le titre et les noms des pots peuvent rester reconnaissables dans vos fichiers."]
    ]:[
      ["1 · Choisir le modèle","Modifiez l’exemple ou ouvrez Mon image pour utiliser un PNG ou JPEG fixe, jusqu’à 12 Mio et 16 millions de pixels. Choisissez de 2 à 36 cases de côté et de 2 à 10 couleurs."],
      ["2 · Compter les pots","Cliquez sur une lettre pour régler une teinte. Corrigez les estimations avec vos quantités réelles. Chaque chiffre donne un aperçu. Entrée ou un clic ailleurs termine la saisie du pot. Échap l’annule."],
      ["3 · Préserver le travail fait","Si le haut du motif est déjà collé, ouvrez Rangs déjà collés. Indiquez chaque rang entier avec les lettres des pots. Leurs quantités restent inchangées. Pour garder une couleur sur une case libre, cliquez sur cette case."],
      ["4 · Coller un rang","Lisez les lettres de gauche à droite. Dans Valider la pose, vérifiez chaque rang collé avant de déduire ses pièces. Les flèches au-dessus de la grille annulent ou rétablissent une modification."],
      ["5 · Retrouver les corrections","Si une case change, Voir les cases modifiées sous les pots indique sa position, l’ancienne teinte et la nouvelle. Lettres puis Agrandir permet de lire une grille serrée."],
      ["6 · Conserver une copie","Enregistrer télécharge le projet JSON modifiable. Ouvrir le recharge. La feuille SVG sert à poser les pièces. Rien n’est enregistré automatiquement."],
      ["Un raccourci pour essayer","Dans Exemples, choisissez La tulipe. Passez le pot C de 8 à 9. Vérifiez la réservation au rang 3, colonne 3, puis consultez la feuille."]
    ];
    for(const [title,desc] of notes) body.append(heading(title),explanation(desc));
  }
  $("saving").onclick=()=>guide(true);
  $("help").onclick=()=>guide();
  for(const a of document.querySelectorAll("[data-icon]")) a.prepend(icon(a.dataset.icon));
  for(const a of document.querySelectorAll("[data-after]")) a.append(icon(a.dataset.after));
  render();
})();
