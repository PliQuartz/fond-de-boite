"use strict";

(() => {
  const B=Boite, $=id=>document.getElementById(id);
  const L=Langues;
  // L’adresse choisit un exemple à l’ouverture seulement. Changer le fragment
  // en cours de travail ne doit jamais remplacer un projet ni ses quantités.
  let exampleId=/^#(?:(?:en|fr)\/)?(hibou|tulipe)$/.exec(location.hash)?.[1]||"agrumes";
  const readLanguage=()=>/^#en(?:\/(?:hibou|tulipe))?$/.test(location.hash)?"en":"fr";
  let lang=readLanguage();
  const t=(key,...values)=>L.text(lang,key,...values);
  const m=(key,...values)=>()=>t(key,...values);
  const count=(n,one,many=one+"s")=>t(n===1?one:many,n);
  class EntryError extends Error {
    constructor(key){super(t(key));this.key=key;}
  }
  const diagnostic=error=>error instanceof EntryError?m(error.key):()=>L.diagnostic(lang,error.message);

  // Seuls les messages liés explicitement sont traduits. Les champs, les noms
  // et les sélections restent en place, y compris dans un dialogue ouvert.
  const bindings=new WeakMap();
  function write(node,attr,value) {
    if(attr) node.setAttribute(attr,value);
    else {
      let slot=Array.from(node.childNodes).find(n=>n.nodeType===Node.TEXT_NODE);
      if(!slot){slot=document.createTextNode("");node.append(slot);}
      slot.data=value;
    }
  }
  function put(node,value,attr=""){
    if(typeof value==="function"){
      if(!bindings.has(node)) bindings.set(node,new Map());
      bindings.get(node).set(attr,value);
      write(node,attr,value());
    }else{
      bindings.get(node)?.delete(attr);
      write(node,attr,value);
    }
  }
  function translate(node) {
    bindings.get(node)?.forEach((read,attr)=>write(node,attr,read()));
  }
  const paths={
    globe:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c5 5 5 15 0 20-5-5-5-15 0-20Z",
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
    if(typeof content==="function") put(a,content);
    else if(content!==undefined) a.textContent=content;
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
    for(let i=from;i<=to;i++){
      const option=el("option","",label(i));option.value=String(i);
      select.add(option);option.selected=i===now;
    }
    return select;
  }
  const field=(title,input)=>{
    const label=el("label","field",title);
    label.append(input);return label;
  };
  const pieces=n=>count(n,"tile");
  const dimensions=p=>t("dimensions",p.w,p.h);
  const progress=()=>t("progress",p.laid.length,p.h);
  const explanation=s=>el("p","muted",s);
  const heading=(label,cls="")=>el("h3",cls,label);
  const rowOf=i=>1+Math.floor(i/p.w), colOf=i=>1+i%p.w;
  const position=i=>t("position",rowOf(i),colOf(i));
  const modeHint={motif:"motif",codes:"codes",model:"modelTitle"};
  // Le premier exemple accompagne le choix de langue jusqu’au début du travail.
  let welcome=true;
  let p=L.example(lang,exampleId),r=B.solve(p),saved=true,mode="motif",cursor=p.laid.length*p.w,editing=null;
  let undo=[],redo=[], focusTarget, cleanup, submit, messageTimer;
  let baseline=point(p,r,"opening");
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
    put($("error"),message);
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
    if(!opts.help) welcome=false;
    if(!dialog.open) focusTarget=document.activeElement;
    if(cleanup) cleanup();
    cleanup=opts.cleanup;
    submit=action;modalEdit=false;askDiscard=false;
    dialog.removeAttribute("closedby");
    $("cancel").className="quiet";
    body.replaceChildren();
    put($("dialog-title"),title);
    put($("cancel"),opts.cancel||m("cancel"));
    $("cancel").hidden=!!opts.single;
    put($("ok"),ok);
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
      put($("cancel"),m("discard"));
      $("cancel").className="line remove";
      showError(m("discardWarn"));
      return;
    }
    dismiss();
  }
  function editDialog(){
    modalEdit=true;
    if(askDiscard){
      askDiscard=false;put($("cancel"),m("cancel"));$("cancel").className="quiet";showError("");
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
    catch(error){ showError(diagnostic(error)); }
  };
  const localError=(message,title=m("kept"))=>{
    popup(title,m("ok"),null,{single:true});
    body.append(el("p","",message),explanation(m("noChange")));
  };
  // Un lien reproduit le modèle vierge. Les titres, les noms des pots,
  // les quantités et les fichiers ouverts ne participent jamais à l’adresse.
  function syncAddress() {
    const sample=exampleId==="hibou"||exampleId==="tulipe";
    const fragment=sample?"#"+(lang==="en"?"en/":"")+exampleId:"#"+lang;
    if(location.hash===fragment||(!location.hash&&fragment==="#fr")) return;
    try { history.replaceState(null,"",fragment); }
    catch { location.hash=fragment; }
  }
  function snapshot(){
    welcome=false;
    return {p,saved,mode,cursor,baseline,exampleId};
  }
  function commit(next,{replacing=false,known=false,source=null}={}) {
    const result=B.remember(next);
    undo.push(snapshot());
    if(undo.length>60) undo.shift();
    editing=null;redo=[];
    p=next;r=result;saved=known;
    if(replacing){
      exampleId=source;
      syncAddress();
      cursor=p.laid.length===p.h?0:p.laid.length*p.w;mode="motif";
      baseline=point(p,r,"opening");
    } else if(!baseline) baseline=point(p,r,"possible");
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
    baseline=start.baseline||point(p,r,"possible");
    undo=changed?[...editing.undo.slice(-59),start]:editing.undo;
    redo=changed?[]:editing.redo;
    render(true);
  }
  function travel(src,dest) {
    if(!src.length) return;
    dest.push(snapshot());
    ({p,saved,mode,cursor,baseline,exampleId}=src.pop());
    r=B.solve(p);editing=null;
    syncAddress();
    render();
    toast(t("history",p.title,progress()));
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
  // Pour un seul pot en défaut, le détail tient au-dessus de la grille.
  // Avec plusieurs, le bilan près des quantités détaille chaque manque.
  function reservationIssue(calc) {
    if(calc.blocked.length!==1) return t("potsShort",calc.blocked.map(pot=>pot.code).join(", "));
    const c=calc.byCode[calc.blocked[0].code];
    return t("potShort",c.code,pieces(c.count),count(c.pinned,"reservation"));
  }
  // Un pot peut manquer de deux pièces alors qu’il n’en manque qu’une
  // au total. Montrer le stock et la réservation sans additionner les manques.
  function stockIssue(calc) {
    if(!calc.blocked.length) return t("gap",pieces(calc.gap));
    const detail=reservationIssue(calc);
    if(!calc.gap) return detail;
    return t("stockFor",calc.total,count(calc.open,"cell"))+" "+detail;
  }
  function renderGrid() {
    const grid=$("grid"), model=mode==="model", missing=!r.ok&&!model;
    if(grid.getAttribute("aria-colcount")!==String(p.w)||grid.getAttribute("aria-rowcount")!==String(p.h)) buildGrid();
    grid.dataset.mode=mode;
    grid.setAttribute("aria-describedby",model||missing?"ribbon grid-tip":"grid-tip");
    if(mode!=="codes") zoom=false;
    $("magnify").hidden=mode!=="codes";
    $("magnify").textContent=zoom?t("fit"):t("zoom");
    $("magnify").setAttribute("aria-pressed",zoom);
    $("field").classList.toggle("zoom",zoom);
    for(const a of document.querySelectorAll("button[data-mode]")) a.setAttribute("aria-pressed",a.dataset.mode===mode);
    grid.setAttribute("aria-label",`${t(modeHint[mode])} · ${dimensions(p)}`);
    const prefix=p.laid.length*p.w;
    for(let i=0;i<cells.length;i++){
      const a=cells[i], cod=r.layout[i], c=r.byCode[cod], pinned=p.pins[i]!==".", laid=i<prefix;
      const color=model||!c?p.target[i]:c.hex;
      const state=model?t("shade",color):c?`${cod} · ${c.name}${laid?" · "+t("laid"):pinned?" · "+t("reserved"):""}`:t("pending");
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
    let reason="";
    if(missing) reason=r.reason==="number"?t("invalid"):stockIssue(r);
    note.textContent=model?t("reduced"):missing?t("faded",reason):t("estimated");
    const comments=[];
    if(!model&&p.laid.length) comments.push(p.laid.length===p.h?t("allLaid"):p.laid.length===1?t("firstLaid"):t("rowsLaid",p.laid.length));
    if(!model&&/[^.]/.test(p.pins)) comments.push(t(missing&&r.blocked?.length?"revisePin":"blackDot"));
    $("grid-tip").textContent=zoom?t("scroll"):comments.join(" ")||t("gridHint");
  }
  document.querySelectorAll("button[data-mode]").forEach(a=>a.onclick=()=>{
    mode=a.dataset.mode;renderGrid();
  });
  $("magnify").onclick=()=>{
    zoom=!zoom;
    renderGrid();
    if(zoom) cells[cursor].scrollIntoView({block:"nearest",inline:"nearest"});
  };
  function renderRuns(){
    const done=p.laid.length, noMore=done===p.h;
    $("next-title").textContent=noMore?t("done"):t("nextRow",done+1);
    $("progress").textContent=progress();
    $("advance").disabled=!r.ok||p.estimated;
    $("advance").hidden=noMore;
    $("record").hidden=done!==0;
    const list=$("runs");
    list.replaceChildren();
    if(noMore){ list.append(explanation(t("keepFinal")));return; }
    if(!r.ok||p.estimated) {
      list.append(explanation(p.estimated?t("confirmBefore"):t("adjust")));return;
    }
    const seq=B.notation(p,r.layout.slice(done*p.w,(done+1)*p.w));
    const strip=el("div","strip");
    strip.setAttribute("aria-label",t("direction"));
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
      edit.append(swatch(c),el("span","name",c.name));
      tag.append(edit);
      const input=el("input","stock");
      input.type="text";input.inputMode="numeric";
      input.autocomplete="off";input.spellcheck=false;
      input.id=`stock-${c.code}`;input.value=c.stock;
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
          localError(m("countOverflow"),m("previousCount"));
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
      const edit=a.closest("tr").querySelector(".pot");
      edit.querySelector(".name").textContent=c.name;
      edit.title=t("potEdit",c.code,c.name);
      edit.setAttribute("aria-label",edit.title);
      a.setAttribute("aria-label",t("potCount",c.code,c.name));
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
    $("sheet").disabled=!L.printable(p,r);
    const summary=$("summary"), nPins=p.pins.replaceAll(".","").length;
    const changed=differences().length;
    $("changes").hidden=!changed||p.estimated;
    $("changes").textContent=count(changed,"change");
    $("pins").hidden=!nPins;
    $("pins").textContent=nPins===1?t("onePin"):t("pins",nPins);
    let main, sub;
    if(r.reason==="number"){
      main=t("invalidIn",r.invalid.join(", "));
      sub=t("countHelp");
    } else if(!r.ok) {
      const problem=r.blocked.map(b=>t("unpin",b.code,b.missing)).join(". ");
      main=r.gap?t("gap",pieces(r.gap)):t("blocked");
      sub=t("stockFor",r.total,count(r.open,"cell"))+" "+(problem?`${problem}.`:t("countAgain"));
    } else if(p.estimated) {
      main=t("draft");
      sub=t("confirmSheet");
    } else {
      main=!r.open?t("finished"):r.extra?t("enough"):t("exact");
      sub=t("balance",pieces(r.open),pieces(r.extra));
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
    $("save").title=saved?t("saveTitle"):t("saveChanged");
    $("save").setAttribute("aria-label",saved?t("saveLabel"):t("saveEdited"));
    $("undo").disabled=!undo.length;
    $("redo").disabled=!redo.length;
    renderGrid();updateTable(soft);renderRuns();
  }

  $("rename").onclick=()=>{
    const name=el("input");
    name.id="new-title";name.value=p.title;
    popup(m("renameProject"),m("renameAction"),()=>{
      const title=name.value.trim();
      if(!B.isText(title,56)) throw new EntryError("enterTitle");
      if(title!==p.title) commit({...p,title});
    });
    body.append(field(m("title"),name));name.focus();name.select();
  };
  function editPot(id){
    const code=id||[...B.CODES].find(c=>!r.byCode[c]);
    if(!code) return;
    const original=r.byCode[code];
    const current=original||{name:t("newShade",code),hex:"#328e70",stock:"0"};
    const name=el("input"), color=el("input"), rgb=el("input"), stock=el("input");
    name.id="pot-name";name.value=current.name;
    color.id="pot-color";color.type="color";color.value=current.hex.toLowerCase();
    rgb.id="pot-hex";rgb.value=current.hex;rgb.spellcheck=false;rgb.autocomplete="off";
    stock.id="pot-count";stock.inputMode="numeric";stock.value=current.stock;
    color.disabled=rgb.disabled=!!original?.done;
    const valid=()=>/^#[\da-fA-F]{6}$/.test(rgb.value.trim());
    color.oninput=()=>{ rgb.value=color.value; };
    rgb.oninput=()=>{ if(valid()) color.value=rgb.value.trim().toLowerCase(); };
    popup(original?m("pot",code):m("newPot",code),original?m("apply"):m("addPot"),()=>{
      if(!B.isText(name.value.trim(),22)) throw new EntryError("enterName");
      if(!valid()) throw new EntryError("chooseColour");
      if(B.quantity(stock.value)===null) throw new EntryError("whole");
      const updated={code,name:name.value.trim(),hex:original?.done?original.hex:color.value,stock:stock.value.trim()};
      const palette=original?p.palette.map(c=>c.code===code?updated:c):p.palette.concat(updated);
      if(JSON.stringify(palette)!==JSON.stringify(p.palette)) commit({...p,palette});
    });
    const line=el("div","color-controls");
    line.append(field(m("colour"),color),field(m("rgb"),rgb),field(m("stock"),stock));
    body.append(field(m("colourName"),name),line);
    if(original) {
      const tip=original.done?m("locked"):original.pinned?
        m("releaseFirst"):p.palette.length===2?m("minimum"):"";
      if(tip) body.append(explanation(tip));
      else {
        const remove=button(m("remove"),"inline remove",()=>{
          popup(m("questionRemove",code),m("remove"),()=>{
            const palette=p.palette.filter(c=>c.code!==code);
            commit({...p,palette,prior:p.prior?.includes(code)?null:p.prior});
          },{danger:true});
          body.append(el("p","",m("removeImpact",original.name)));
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
    toast(t("confirmed"));
  };
  function reserve(i) {
    const current=p.pins[i], planned=r.byCode[r.layout[i]], fixed=i<p.laid.length*p.w;
    popup(()=>position(i),fixed?m("ok"):"",null,{single:fixed});
    if(fixed){
      body.append(el("p","",m("fixed",planned.code,planned.name)));return;
    }
    body.append(el("p","",planned?()=>`${t(current==="."?"suggested":"pinned")} · ${planned.code} ${planned.name}`:m("awaiting")));
    body.append(explanation(m("choosePin")));
    const choose=code=>{
      if(current!==code){
        const next=B.pin(p,i,code);
        commit(next);
        if(mode==="model"){mode="motif";renderGrid();}
        focusCell(i,false);
        if(!r.ok) toast(t("pinChange"));
      }
      dismiss();
    };
    const options=el("div","palette-choices");
    for(const c of r.pots) {
      const a=button("","pick",()=>choose(c.code));
      a.dataset.pick=c.code;
      a.setAttribute("aria-pressed",c.code===current);
      a.append(swatch(c),el("span","name",c.name),el("span","count",c.count??"—"));
      put(a,()=>`${c.code} · ${c.name} · ${c.count===null?t("checkCount"):t("inStock",pieces(c.count))}`,"title");
      options.append(a);
    }
    body.append(options);
    if(current!=="."){
      const release=button(m("release"),"inline",()=>choose("."));
      release.id="release";
      body.append(release);
    }
  }
  $("locate").onclick=()=>{
    const row=choice("find-row",1,p.h,rowOf(cursor)), col=choice("find-col",1,p.w,colOf(cursor));
    popup(m("locate"),m("showCell"),()=>{
      const i=(Number(row.value)-1)*p.w+Number(col.value)-1;
      reserve(i);return false;
    });
    const pair=el("div","pair");
    pair.append(field(m("row"),row),field(m("column"),col));
    body.append(explanation(m("origin")),pair);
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
    popup(m("diff"),m("setBaseline"),()=>{
      undo.push(snapshot());
      if(undo.length>60) undo.shift();
      redo=[];editing=null;
      baseline=point(p,r,"chosen");
      render();
      toast(t("newBaseline"));
    },{cancel:m("close"),cls:"compare"});
    const origin=()=>baseline.approx?t("approx",t(baseline.source)):t(baseline.source);
    body.append(el("p","",()=>t("compare",count(diffs.length,"free"),origin())));
    const scroll=el("div","compare-list"), table=el("table");
    scroll.tabIndex=0;
    put(scroll,m("diffList"),"aria-label");
    put(table,m("diffColours"),"aria-label");
    const head=table.createTHead().insertRow(), tbody=table.createTBody();
    for(const title of [m("coords"),m("before"),m("now")]){
      const th=el("th","",title);th.scope="col";head.append(th);
    }
    for(const {i,old,now} of diffs){
      const row=tbody.insertRow();
      const th=el("th","",`${rowOf(i)} · ${colOf(i)}`);
      th.scope="row";put(th,()=>position(i),"aria-label");row.append(th);
      for(const c of [old,now]) {
        const cell=row.insertCell(), tag=el("div","color-detail");
        const name=el("span","name",c.name);
        name.append(el("small","",c.hex.toUpperCase()));
        tag.append(swatch(c,"tiny"),name);cell.append(tag);
      }
    }
    scroll.append(table);
    body.append(scroll,explanation(m("diffHelp")));
    $("cancel").focus({preventScroll:true});
  };
  $("pins").onclick=()=>{
    popup(m("pinList"),m("close"),null,{single:true});
    body.append(explanation(m("howRelease")));
    const list=el("div","pin-list");
    for(let i=0;i<p.pins.length;i++) if(p.pins[i]!=="."){
      const a=button("","pick",()=>reserve(i)), c=r.byCode[p.pins[i]];
      a.append(swatch(c),el("span","",()=>`${position(i)} · ${c.name}`));
      list.append(a);
    }
    body.append(list);
  };
  // Les longues listes se construisent à la demande, sans survol obligatoire.
  function moreItems(items,label,makeItem) {
    const more=el("details","more-items"), list=el("div","reading-list");
    more.append(el("summary","",label));
    list.tabIndex=0;list.setAttribute("role","region");put(list,label,"aria-label");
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
      const label=items.length===2?m(singular):m(plural,items.length-1);
      box.append(moreItems(items.slice(1),label,makeItem));
    }
    return box;
  }
  function rowLine({row,letters,placed}) {
    const line=el("div",placed?"placed-row":"row-preview"), sequence=el("code","",letters);
    sequence.setAttribute("aria-label",[...letters].join(" "));
    line.append(el("strong","",m("nextRow",row)),sequence);
    return line;
  }
  function rowPreview(rows) {
    return listPreview(rows,rowLine,"otherRow","otherRows");
  }
  function draftCard({rows,estimated,differentPins}) {
    const box=el("section","draft-card");
    box.tabIndex=0;
    box.setAttribute("role","group");
    const title=heading(m(estimated?"estimatedLetters":"savedLetters"));
    title.id="draft-title";
    box.setAttribute("aria-labelledby",title.id);
    const note=el("p","",m("draftOnly"));
    note.id="draft-notice";
    const description=[note.id];
    box.append(title,note);
    if(differentPins){
      const warning=el("p","pin-alert",m("differentPins"));
      warning.id="draft-pins";
      box.append(warning);
      description.push(warning.id);
    }
    const draftLine=({row,letters})=>{
      const item=el("div","draft-row");
      item.id="draft-row-"+row;
      item.setAttribute("role","img");
      put(item,()=>t("nextRow",row)+" · "+[...letters].join(" "),"aria-label");
      item.append(el("strong","",m("nextRow",row)),el("code","",letters));
      return item;
    };
    // Deux rangs courts tiennent dans l'espace d’un rang et de sa commande.
    const shown=rows.length===2&&rows[0].letters.length<=12?2:1;
    for(const row of rows.slice(0,shown)){
      const line=draftLine(row);
      box.append(line);
      description.push(line.id);
    }
    box.setAttribute("aria-describedby",description.join(" "));
    const rest=rows.slice(shown);
    if(rest.length){
      const label=rest.length===1?m("otherRow"):m("otherRows",rest.length);
      const more=moreItems(rest,label,draftLine);
      more.querySelector("summary").setAttribute("aria-describedby","draft-title draft-notice");
      more.querySelector(".reading-list").setAttribute("aria-describedby","draft-notice");
      box.append(more);
    }
    return box;
  }
  function pinPreview(pins,byCode,displayName) {
    return listPreview(pins,({row,col,code})=>{
      const line=el("div","pin-preview");
      line.append(el("span","",m("position",row,col)),swatch(byCode[code],"tiny"),el("strong","name",displayName(code)));
      return line;
    },"otherPin","otherPins");
  }
  $("advance").onclick=()=>{
    if(!r.ok||p.estimated||p.laid.length===p.h) return;
    const done=p.laid.length;
    const select=choice("last-row",done+1,p.h,done+1,n=>m("nextRow",n));
    const detail=el("div","strip"), summary=el("p"), checkRows=el("div");
    const {rows}=B.reading(p,r);
    const preview=()=>{
      const lines=r.layout.slice(done*p.w,Number(select.value)*p.w);
      checkRows.replaceChildren(rowPreview(rows.slice(0,Number(select.value)-done)));
      put(summary,()=>t("deductText",pieces(lines.length)));
      detail.replaceChildren();
      for(const c of r.pots) {
        const n=[...lines].filter(k=>k===c.code).length;
        if(!n) continue;
        const block=el("span","run");
        block.append(swatch(c,"tiny"),el("span","name",c.name),el("span","",`−${n}`));detail.append(block);
      }
    };
    select.onchange=preview;
    popup(m("advance"),m("deduct"),()=>{
      const last=Number(select.value);
      commit(B.advance(p,last));
      cursor=last<p.h?last*p.w:0;
      focusCell(cursor,false);
      toast(t("through",last));
    });
    body.append(el("p","",m("checkLaid",done+1)),
      field(m("lastRow"),select),checkRows,summary,detail,explanation(m("fixedRows")));
    preview();
  };
  $("record").onclick=()=>{
    const data=el("textarea","codes");
    data.id="laid-text";data.rows=4;data.spellcheck=false;data.autocomplete="off";
    put(data,m("lineWidth",p.w),"placeholder");
    const slots=el("div","code-keys"), count=el("p","muted");
    const update=()=>{
      const rows=data.value.replace(/[ \t]/g,"").split("\n");
      put(count,m("lastLine",rows.at(-1).length,p.w));
    };
    const addCharacter=ch=>{
      data.setRangeText(ch,data.selectionStart,data.selectionEnd,"end");
      data.scrollTop=data.scrollHeight;editDialog();update();
    };
    for(const c of r.pots) {
      const key=button("","key",()=>addCharacter(c.code));
      key.title=c.name;put(key,m("insert",c.code,c.name),"aria-label");
      key.append(swatch(c));slots.append(key);
    }
    const line=button(m("newRow"),"line small",()=>addCharacter("\n"));
    const clear=button(m("erase"),"quiet small",()=>{
      if(data.selectionStart===data.selectionEnd) data.selectionStart=Math.max(0,data.selectionStart-1);
      addCharacter("");
    });
    slots.append(line,clear);
    popup(m("recordTitle"),m("keepRows"),()=>{
      const next=B.record(p,data.value);
      commit(next);
      cursor=p.laid.length<p.h?p.laid.length*p.w:0;
      focusCell(cursor,false);
      toast(t("recorded"));
    });
    body.append(el("p","",m("recordRows",p.w)),
      el("p","callout",m("unchanged")),
      field(m("laidInput"),data),count,slots,explanation(m("withoutKeys")));
    dialog.setAttribute("closedby","none");
    data.oninput=update;update();
  };

  function preview(candidate,canvas,caption=()=>candidate.title) {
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
    put(canvas,()=>`${caption()} · ${dimensions(candidate)} · ${count(candidate.laid.length,"laidRow")}`,"aria-label");
    return result;
  }
  function replacement() {
    const msg=el("div",saved?"replace":"replace caution");
    msg.append(el("strong","",m("replaces",p.title)));
    if(!saved) msg.append(el("p","",m("pendingChanges")));
    return msg;
  }
  function offer(candidate,example=null,id=null) {
    // Les exemples peuvent changer de langue jusqu’à leur adoption. Un projet
    // choisi dans un fichier conserve toujours ses propres textes.
    const project=example||(()=>candidate);
    const label=()=>project().title;
    const displayName=code=>()=>project().palette.find(c=>c.code===code).name;
    const canvas=el("canvas","preview"), calc=preview(candidate,canvas,label);
    const status=()=>calc.reason==="number"?t("missingCount"):!calc.ok?stockIssue(calc):
      candidate.estimated?t("confirmCounts"):t("remaining",pieces(calc.open));
    popup(example?m("loadExample"):m("openProject"),m("replace"),()=>{
      commit(project(),{known:true,replacing:true,source:id});
    },{cls:"open-project"});
    const top=el("div","file-card"), info=el("div");
    info.append(heading(label),el("p","muted",()=>dimensions(candidate)));
    if(candidate.laid.length){
      const placed=candidate.laid.map((letters,i)=>({row:i+1,letters,placed:true}));
      const more=moreItems(placed,()=>count(placed.length,"laidRow"),rowLine);
      put(more.querySelector("summary"),m("seeLaid"),"title");
      info.append(more);
    } else info.append(explanation(m("noneLaid")));
    info.append(el("p",calc.ok?"file-status":"file-status warning",status));
    top.append(canvas,info);
    body.append(top);
    const {rows,pins}=B.reading(candidate,calc);
    const draft=L.draftPreview(candidate,calc);
    const review=draft&&draftCard(draft);
    if(review) body.append(review);
    else if(rows.length) body.append(rowPreview(rows));
    if(pins.length) {
      const group=el("section","file-pins");
      group.append(heading(()=>count(pins.length,"reservation")),pinPreview(pins,calc.byCode,displayName));
      body.append(group);
    }
    const tags=el("div","file-pots");
    for(const c of calc.pots){
      const tag=el("div","run");
      tag.append(swatch(c,"tiny"),el("span","name",displayName(c.code)),el("strong","",c.count??"—"));
      tags.append(tag);
    }
    body.append(heading(m("stock")),tags,replacement());
    (review||$("cancel")).focus({preventScroll:true});
    if(review) review.scrollIntoView({block:"nearest"});
  }
  $("examples").onclick=()=>{
    popup(m("chooseExample"));
    const list=el("div","examples");
    for(const [id,info] of [["agrumes","fruitChoice"],["tulipe","tulipChoice"],["hibou","owlChoice"]]){
      const versions={};
      const sample=()=>versions[lang]??=L.example(lang,id);
      const a=button("","sample",()=>offer(sample(),sample,id)), canvas=el("canvas"), block=el("span");
      const title=()=>sample().title;
      preview(sample(),canvas,title);
      block.append(el("strong","",title),el("small","",m(info)));
      a.append(canvas,block);list.append(a);
    }
    body.append(list);
  };
  function newImage(pic){
    const [width,height]=Reduire.size(pic.width,pic.height);
    const w=choice("img-cols",2,B.MAX,width), h=choice("img-rows",2,B.MAX,height), limit=choice("img-colors",2,B.CODES.length,6);
    const framing=el("select");
    framing.id="img-mode";
    for(const key of ["contain","cover"]){
      const option=el("option","",m(key));option.value=key;framing.add(option);
    }
    const line=el("div","trio"), canvas=el("canvas","preview"), totals=el("p","muted");
    line.append(field(m("columns"),w),field(m("rows"),h),field(m("maxPots"),limit));
    let candidate;
    const refresh=()=>{
      try {
        candidate=Reduire.prepare(pic,Number(w.value),Number(h.value),framing.value,Number(limit.value));
        preview(candidate,canvas,m("newImage"));
        put(totals,()=>t("newEstimate",pieces(candidate.w*candidate.h),count(candidate.palette.length,"colourCount")));
        $("ok").disabled=false;showError("");
      } catch(error){
        $("ok").disabled=true;showError(diagnostic(error));
      }
    };
    popup(m("prepare"),m("replace"),()=>{
      commit(L.imageLabels(lang,candidate),{replacing:true});
    },{cleanup:()=>pic.close()});
    body.append(canvas,totals,line,field(m("framing"),framing),
      explanation(m("imageHint")),replacement());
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
    popup(m("reading"),"",null,{cleanup:()=>{active=false;}});
    body.append(explanation(m("checking")));
    try {
      if(image){
        const pic=await Reduire.read(file);
        if(active) newImage(pic); else pic.close();
      } else {
        if(!file.size||file.size>131072) throw new EntryError("fileSize");
        const candidate=B.decode(await file.arrayBuffer());
        if(active) offer(candidate);
      }
    } catch(error) {
      if(active) localError(error.name==="Error"?diagnostic(error):m("unreadable"));
    }
  }
  $("project-input").onchange=e=>loadFile(e.target,false);
  $("image-input").onchange=e=>loadFile(e.target,true);
  function sheetName(){
    const rows=String(p.laid.length).padStart(2,"0");
    return "pose-"+p.w+"x"+p.h+"-"+rows+(lang==="en"?"-en":"")+".svg";
  }
  function download(data,type,filename) {
    const url=URL.createObjectURL(new Blob([data],{type})), a=el("a");
    a.download=filename;a.href=url;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  $("save").onclick=()=>{
    welcome=false;
    const name=L.fileName(p,r), ready=L.printable(p,r);
    try { download(B.encode(p),"application/json",name); }
    catch{ localError(m("failed"),m("unsaved"));return; }
    popup(m("verify"),m("myCopy"),()=>{
      saved=true;render();
    },{cancel:m("later")});
    body.append(el("p","",m("requested",p.title)),
      el("strong","file-kind",m(ready?"planFile":"prepFile")),el("p","filename",name),
      explanation(m("saveHint")),el("p","callout",m("saveWarning")));
    $("cancel").focus();
  };
  let refreshSheet=null;
  $("sheet").onclick=()=>{
    if(!L.printable(p,r)) return;
    welcome=false;
    const img=el("img","document");
    put(img,()=>t("sheetAlt",p.title,dimensions(p)),"alt");
    let vector,url;
    const refresh=()=>{
      vector=Feuille.svg(p,lang);
      const previous=url;
      url=URL.createObjectURL(new Blob([vector],{type:"image/svg+xml"}));
      img.src=url;
      if(previous) URL.revokeObjectURL(previous);
    };
    popup(m("sheet"),m("getSheet"),()=>{
      download(vector,"image/svg+xml",sheetName());
      toast(t("svgRequested"));
    },{cls:"sheet-dialog",cleanup:()=>{URL.revokeObjectURL(url);refreshSheet=null;},cancel:m("close")});
    const print=button(m("print"),"line",()=>window.print());
    print.prepend(icon("print"));print.id="print";
    const aside=el("div","print-hint");
    aside.append(print,explanation(m("pageHint")));
    body.append(img,aside);
    refreshSheet=refresh;
    refresh();
  };

  // Le menu Imprimer du navigateur doit fonctionner aussi hors de l’aperçu.
  window.addEventListener("beforeprint",()=>{
    welcome=false;
    const paper=$("paper");
    paper.replaceChildren();
    const busy=dialog.open&&!dialog.classList.contains("sheet-dialog");
    if(busy||!L.printable(p,r)) {
      paper.append(heading(t("unavailable")),el("p","",busy?t("busy"):p.estimated?
        t("beforePrint"):$("summary").innerText));
      return;
    }
    const doc=new DOMParser().parseFromString(Feuille.svg(p,lang),"image/svg+xml");
    paper.append(document.importNode(doc.documentElement,true));
  });
  window.addEventListener("afterprint",()=>$("paper").replaceChildren());
  function guide(saving=false) {
    popup(m(saving?"saveHelp":"guide"),m("ok"),null,{single:true,help:true});
    const notes=saving?["keep","name","open","paper","privacy"].map(key=>[key+"Heading",key+"Help"]):
      [...[1,2,3,4,5,6].map(i=>["step"+i,"help"+i]),["shortcut","tryIt"]];
    for(const [title,desc] of notes) body.append(heading(m(title)),explanation(m(desc)));
  }
  $("saving").onclick=()=>guide(true);
  $("help").onclick=()=>guide();
  const switches=[$("language"),$("dialog-language")];
  const staticNodes=new Set();
  for(const [data,attr] of [["text",""],["title","title"],["label","aria-label"],["content","content"]]){
    for(const node of document.querySelectorAll("[data-"+data+"]")){
      staticNodes.add(node);
      put(node,m(node.dataset[data]),attr);
    }
  }
  function switchLabels() {
    document.documentElement.lang=lang;
    for(const a of switches){
      a.lang=lang==="en"?"fr":"en";
      put(a,lang==="en"?"Français":"English");
      a.title=lang==="en"?"Passer au français":"Switch to English";
    }
  }
  function setLanguage(next) {
    if(next===lang) return;
    lang=next;
    clearToast();
    switchLabels();
    staticNodes.forEach(translate);
    if(welcome){
      p=L.example(lang,exampleId);
      r=B.solve(p);
      baseline=point(p,r,"opening");
    }
    render(true);
    if(dialog.open){
      dialog.querySelectorAll("*").forEach(translate);
      if(refreshSheet) refreshSheet();
    }
  }
  for(const a of switches) {
    // Un clic de souris sur la langue ne doit pas couper une frappe en deux.
    a.onmousedown=e=>{
      if(e.button===0&&document.activeElement?.matches("input,textarea")) e.preventDefault();
    };
    a.onclick=()=>{
      const next=lang==="en"?"fr":"en";
      setLanguage(next);
      syncAddress();
    };
  }
  window.addEventListener("hashchange",()=>{
    setLanguage(readLanguage());
    syncAddress();
  });
  switchLabels();
  for(const a of document.querySelectorAll("[data-icon]")) a.prepend(icon(a.dataset.icon));
  for(const a of document.querySelectorAll("[data-after]")) a.append(icon(a.dataset.after));
  render();
})();
