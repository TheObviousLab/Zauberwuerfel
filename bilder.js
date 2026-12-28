// Die Bildanleitung verwendet die Züge aus dem Lernweg oder aus „Mein Würfel“.
// Alle Berechnungen einschließlich der individuellen Druckvorlage bleiben im Browser.
(()=>{
 'use strict';
 const book=$('#bilder'),zoom=$('#nah'),G=Diagrams;
 let selection,custom,sheet,at,large,url;
 const ui=(act,ic,txt,desc=txt)=>'<button data-pic="'+act+'" aria-label="'+desc+'">'+(ic?icon(ic):'')+txt+'</button>';
 const closeBtn=ui('close','close','','Schließen');
 const narrow=matchMedia("(max-width:510px)");
 const label=id=>{
  if(id===-1)return custom.sheet.example?'Mein Würfel · Beispiel':'Mein Würfel · Meine Lösung';
  const d=G.entries[id],n=d.base??id;
  if(narrow.matches){
   const text=d.variant?(n===2?'Ecke':'Mitte')+' · '+d.variant:lessons[n].name;
   return (n+1)+' · '+text;
  }
  return 'Stufe '+(n+1)+' · '+lessons[n].title+(d.variant?' – '+d.variant:'');
 };
 narrow.addEventListener('change',()=>{
  if(book.open)for(const option of book.querySelector('select').options)option.textContent=label(+option.value);
 });
 function open(direct=false){
  if(book.open||anim)return;
  silence();
  custom=direct?null:Scanner.sheetData();
  at=direct?null:custom?custom.at:step;
  selection=custom?[-1,...G.bookOrder]:G.bookOrder;
  book.innerHTML='<div class="picBar"><h2 id="pictureTitle">'+icon('pictures')+'Bildanleitung</h2>'+
   '<a class="picAll" aria-label="Alle Stufen als PDF" href="'+GuidePrint.diagramName+'" download>'+icon('download')+'<span>Alle Stufen<span class="picLong"> als PDF</span></span></a>'+closeBtn+'</div>'+
   '<div class="picBody"><div class="picChoose">'+ui('previous','left','','Voriges Beispiel')+
   '<select aria-label="Beispiel wählen">'+selection.map(id=>'<option value="'+id+'">'+label(id)+'</option>').join('')+'</select>'+
   ui('next','right','','Nächstes Beispiel anzeigen')+'</div><div class="picContent"></div></div>';
  book.querySelector('select').addEventListener('change',e=>show(Number(e.target.value)));
  show(custom?-1:direct?0:level);
  book.showModal();
  book.scrollTop=0;
 }
 function show(id){
  const pos=selection.indexOf(id);
  if(pos===-1)return;
  sheet=id===-1?custom.sheet:G.lessonSheet(id);
  book.querySelector('select').value=id;
  book.querySelector('[data-pic="previous"]').disabled=pos===0;
  book.querySelector('[data-pic="next"]').disabled=pos===selection.length-1;
  const g=sheet,n=g.moves.length;
  const view=(g.custom||[3,9,5,6].includes(id))?'cube':g.check;
  const startView=id===4?'U':'cube';
  const frame=(grid,side,title,s)=>'<div>'+G.svg(grid,'',side)+'<div><strong>'+title+(side==='D'?' von unten':side==='U'?' von oben':'')+'</strong>'+s+'</div></div>';
  const double=g.moves.some(m=>m.endsWith('2'));
  const all=G.groups(g).map(({start,end,label,hint})=>{
   const moves=g.moves.slice(start,end);
   const bridge=end-start===1&&label;
   const cols=moves.length===6?3:Math.min(moves.length,4);
   const items=moves.map((m,j)=>{
    const i=start+j,isNow=i===at&&id===(custom?-1:level);
    return '<button class="picTile'+(m[0]==='B'?' picBack':'')+'" data-index="'+i+'"'+(isNow?' aria-current="step"':'')+' aria-label="Zug '+(i+1)+'. '+G.how(m)+'">'+
    '<span class="picMark"><b>'+(i+1)+'</b>'+(m.endsWith('2')?'<em>2×</em>':'')+'<span>'+G.key(m)+'</span></span>'+
    G.svg(g.grids[i],m)+'<span>'+G.captions[m]+'</span>'+
    (bridge?icon('right')+G.svg(g.grids[i+1]):'')+'</button>';
   }).join('');
   return (label?'<div class="picGroup"><h3>'+label+'</h3><span>'+hint+'</span></div>':'')+
    '<div class="picTiles'+(bridge?' picBridge':'')+'" style="--cols:'+cols+'">'+items+'</div>';
  }).join('');
  const front=G.frontTip+(double?' <b>2×</b> heißt zweimal in Pfeilrichtung.':'');
  const shown=book.querySelector('.picContent');
  shown.innerHTML='<p class="picHow">'+front+'</p>'+
   '<div class="picCompare">'+frame(g.grids[0],startView,'Start',g.from)+icon('right')+frame(g.grids[n],view,'Ziel',g.to)+'</div>'+
   '<div class="picMoves"><h3>'+(n===1?'Dein Zug':'Alle '+n+' Züge')+'</h3><a class="picOne" aria-disabled="true">'+icon('download')+(g.custom?'Meine Lösung als PDF':'Beispiel als PDF')+'</a></div>'+
   '<p class="picRead">Jedes Bild zeigt den Würfel vor dem Zug. Tippe darauf, um zu sehen, was sich ändert.</p>'+
   all+'<div class="picHint">'+icon('bulb')+'<div><strong>Kubis Tipp</strong>'+g.tip+'</div></div>'+
   '<h3>Nach Zug '+n+'</h3><div class="picSides">'+['F','R','B','L','U','D'].map(f=>'<div>'+G.svg(g.grids[n],'',f)+G.side[f]+'</div>').join('')+'</div>'+
   (g.custom?'':'<p class="picNote">Sieht dein Würfel anders aus? Unter „Mein Würfel“ bekommst du die passende Zugfolge.</p>')+
   '<div class="picFoot">'+ui('close',null,'Zurück zum Würfel')+(pos+1<selection.length?ui('next','right','Nächstes Beispiel'):'')+'</div>';
  book.scrollTop=0;
  prepare(g,shown.querySelector('.picOne'));
 }
 function release(){
  if(!url)return;
  const old=url;
  setTimeout(()=>URL.revokeObjectURL(old),30000);
  url=null;
 }
 async function prepare(g,link){
  release();
  try{
   const pdf=await GuidePrint.generate(g);
   if(!link.isConnected||sheet!==g)return;
   url=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));
   link.download=g.custom?'Alexanders-Wuerfel.pdf':'Stufe-'+(g.n+1)+(g.variant?'-'+g.variant.replaceAll(' ','-'):'')+'.pdf';
   link.href=url;
   link.removeAttribute('aria-disabled');
  }catch{
   link.textContent='PDF nicht verfügbar';
  }
 }
 function detail(i){
  if(i<0||i>=sheet.moves.length)return;
  large=i;
  const g=sheet,m=g.moves[i],back=m[0]==='B';
  if(!zoom.open){
   zoom.innerHTML='<div class="picBar"><h2 id="zoomTitle" aria-live="polite"></h2>'+closeBtn+'</div>'+
    '<div class="picBig"></div><div class="picFoot">'+ui('less','left','Zurück')+ui('more','right','Weiter')+'</div>';
  }
  $('#zoomTitle').textContent='Zug '+(i+1)+' von '+g.moves.length+' · '+G.key(m);
  zoom.querySelector('.picBig').innerHTML='<h3>'+G.how(m)+'</h3><div class="picPair">'+
  '<div>'+G.svg(g.grids[i],m)+(m.endsWith('2')?'2× drehen':'Vorher')+'</div>'+icon('right')+
  '<div>'+G.svg(g.grids[i+1],'',back?'back':'cube')+'Danach</div></div><p>'+(back?G.backTip:G.frontTip)+'</p>';
  zoom.querySelector('[data-pic="less"]').disabled=i===0;
  zoom.querySelector('[data-pic="more"]').disabled=i===g.moves.length-1;
  if(!zoom.open)zoom.showModal();
 }
 function navigate(by){
  const pos=selection.indexOf(sheet.custom?-1:sheet.id)+by;
  if(selection[pos]!==undefined)show(selection[pos]);
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-action="pictures"]')){open();return}
  const panel=e.target.closest('#bilder,#nah');
  if(!panel)return;
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.index!==undefined){detail(+b.dataset.index);return}
  switch(b.dataset.pic){
   case 'close':panel.close();break;
   case 'less':detail(large-1);break;
   case 'more':detail(large+1);break;
   case 'previous':navigate(-1);break;
   case 'next':navigate(1);break;
  }
 });
 zoom.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight')detail(large+1);
  if(e.key==='ArrowLeft')detail(large-1);
 });
 book.addEventListener('close',()=>{
  release();sheet=custom=null;
  book.replaceChildren();zoom.replaceChildren();
  if(location.hash==='#bilder')history.replaceState(null,'',location.pathname+location.search);
 });
 window.addEventListener('hashchange',()=>{
  if(location.hash==='#bilder')open(true);
  else if(book.open){zoom.close();book.close()}
 });
 if(location.hash==='#bilder')open(true);
})();
