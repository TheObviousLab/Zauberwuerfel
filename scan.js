// Geführter Scan, Farbkontrolle und Zug-für-Zug-Hilfe für den echten Würfel.
const Scanner=(()=>{
 'use strict';
 const sides=['F','R','B','L','U','D'];
 const sideNames={F:'Vorne',R:'Rechts',B:'Hinten',L:'Links',U:'Oben',D:'Unten'};
 const realColors={...palettes};
 const colors=['D','U','R','L','F','B'];
 const defaultScheme=()=>({F:'F',R:'L',B:'B',L:'R',U:'U',D:'D'});
 const userPanel=$('#scanner');
 const file=document.createElement('input');file.type='file';file.accept='video/*';
 const btn=(act,cl,ic,txt,disabled=false,title='')=>button('scan-'+act,cl,ic,txt,disabled,title);
 const colorVar=c=>'--tile:'+realColors[c][1];
 const dotColor=c=>'<span class="paintChip" style="'+colorVar(c)+'"></span>';
 const centerName=c=>dotColor(c)+names[c];
 const safeColors=()=>Object.assign(palettes,realColors);
 let previous,phase='start',scheme=defaultScheme(),grids={},refs={},marks=[],draft=[],weak=[],measured;
 let position=0,ink='F',sample,videoMode=false,worker,watchdog,correction,notice='',inReview=false;
 let plan=[],idx=0,shown=false,example=false,initial,validPlan=false,automatic=true;
 const current=()=>sides[position],center=()=>scheme[current()];
 const above=()=>scheme[current()==='U'?'B':current()==='D'?'F':'U'];
 const count=()=>Object.keys(grids).length;
 const active=()=>mode==='scan';
 function cancelWork(){
  clearTimeout(watchdog);worker?.terminate();worker=null;
 }
 function enter(){
  if(anim||active())return;
  previous={mode,state,yaw,pitch,targetState,practice};
  mode='scan';targetState=null;practice=false;
  if(validPlan){restore();show('guide')}
  else if(count()===6)summary();
  else show('start');
 }
 function leave(){
  if(!active())return;
  restoreCenters();
  closeCamera();cancelWork();silence();toast('');++viewJob;
  safeColors();
  ({mode,state,yaw,pitch,targetState,practice}=previous);
  userPanel.hidden=true;userPanel.replaceChildren();canvas.hidden=false;
  $('#drag').hidden=false;$('.stageTools').hidden=false;
  $('#playarea').classList.remove('scanning','showcase','solving');
  $('#stage').classList.remove('withPanel');
  $('#lesson').classList.remove('scanCard');
  if(location.hash==='#kamera')history.replaceState(null,'',location.pathname+location.search);
  render();requestAnimationFrame(fit);
 }
 function restoreCenters(){
  if(grids.R){scheme.R=grids.R[4];scheme.L=scheme.R==='L'?'R':'L'}
 }
 function closeCamera(){Capture.close();sample=measured=null}
 function reset(){
  closeCamera();cancelWork();safeColors();
  grids={};refs={};scheme=defaultScheme();marks=[];draft=[];weak=[];
  validPlan=example=inReview=videoMode=false;
  correction=initial=null;plan=[];idx=position=0;shown=false;
  show('start');
 }
 function show(next,text=''){
  silence();toast('');++viewJob;phase=next;notice=text;
  render();
  if(matchMedia('(max-width:740px)').matches&&stage.getBoundingClientRect().top<0)
   stage.scrollIntoView({block:'start'});
 }
 function top(label,ic='camera'){
  return '<div class="lessonTop"><span class="tag">'+icon(ic)+label+'</span>'+readBtn()+'</div>';
 }
 function intro(title,words){
  return '<h1>'+title+'</h1><p class="intro">'+words+'</p>';
 }
 function alertText(text){
  return text?'<p role="status" class="scanMessage">'+text+'</p>':'';
 }
 const actions=(main,sub='',extra='')=>'<div class="actions">'+main+(sub?'<div class="sub">'+sub+'</div>':'')+'</div>'+extra;
 const privacy='<p class="privateNote">Deine Bilder bleiben auf diesem Gerät.</p>';
 function stageHTML(html){
  userPanel.innerHTML=html;
 }
 function renderScan(){
  const view3D=['start','guide'].includes(phase);
  if(!view3D&&$('#playarea').classList.contains('full'))enlarge();
  path.hidden=$('#goal').hidden=true;
  $('#realCube').setAttribute('aria-pressed','true');
  $('#learn').setAttribute('aria-pressed','false');
  $('#free').setAttribute('aria-pressed','false');
  $('#playarea').classList.toggle('scanning',!view3D);
  $('#playarea').classList.toggle('showcase',phase==='start');
  $('#playarea').classList.toggle('solving',phase==='guide');
  $('#stage').classList.toggle('withPanel',!view3D);
  lesson.classList.remove('freeLesson');lesson.classList.add('scanCard');
  userPanel.hidden=view3D;
  canvas.hidden=$('#drag').hidden=$('.stageTools').hidden=!view3D;
  hint=null;
  if(view3D){
   userPanel.replaceChildren();
   $('#drag span').textContent='Zum Anschauen ziehen';
  }
  switch(phase){
   case 'start':startPage();break;
   case 'waiting':
    stageHTML('<img class="waitingKubi" src="kubi.webp" alt="Kubi">');
    lesson.innerHTML=top('Mein Würfel')+intro('Kamera einschalten','Erlaube den Zugriff auf die Kamera, damit ich die Farben sehen kann.')+
     actions(btn('cancel','outline','close','Abbrechen'))+privacy;
    break;
   case 'film':filmPage();break;
   case 'paint':paintPage();break;
   case 'overview':case 'busy':overviewPage();break;
   case 'guide':guidePage();break;
  }
  if(view3D)fit();
 }
 function startPage(){
  safeColors();state=run(solved(),parse("R U' F2 L B D' R F"));[yaw,pitch]=standard;
  const more=count()>0;
  lesson.innerHTML=top('Mein Würfel')+intro(more?'Weiter geht’s!':'Dein echter Würfel',more?
   'Du hast schon '+count()+' von 6 Seiten. Lass die Reihen so, wie sie sind.':
   'Zeig mir alle sechs Seiten. Dann helfe ich dir, deinen Würfel Zug für Zug zu lösen.')+
   (notice?alertText(notice):robot('Bereit, Alexander?',more?'Wir machen bei der nächsten Seite weiter.':'Dreh den ganzen Würfel. Lass alle Reihen so, wie sie sind.'))+
   actions(btn('camera','primary','camera','Kamera starten'),
    btn('file','','film','Video öffnen')+btn('manual','','paint','Selbst malen'),
    more?btn('restart','learnTip','reset','Von vorne beginnen'):btn('example','learnTip','play','Beispiel ausprobieren'))+privacy;
 }
 function help(){
  modal('So zeigst du mir deinen Würfel',
   '<p><strong>Vorbereiten</strong> · Nimm einen 3×3-Würfel. Stell dein Handy auf und nutze helles Licht ohne Spiegelungen. Halte die grüne Mitte zur Kamera und die gelbe nach oben.</p>'+
   '<p><strong>Filmen</strong> · Lass eine Seite genau ins Raster passen. Du kannst den Rahmen verschieben oder verkleinern. Halte kurz still. Prüf die neun Farben und bestätige. Dreh immer den ganzen Würfel.</p>'+
   '<p><strong>Video öffnen</strong> · Wähle eine Aufnahme. Tippe auf den Pfeil, damit ich nach der Seite suche. Du kannst auch den oberen Regler zur passenden Stelle ziehen. Das Bild sollte alle neun Felder gerade von vorne zeigen. Tippe auf „Bild übernehmen“.</p>'+
   '<p><strong>Farben</strong> · Wähle eine Farbe und tippe auf ein Feld. Bei Rot und Orange kannst du auch die Mitte der rechten Seite tauschen. Mit dem runden Pfeil drehst du das Bild.</p>'+
   '<p><strong>Lösen</strong> · Halte die grüne Mitte zu dir und Gelb oben. Lass dir einen Zug zeigen, mach ihn nach und vergleiche die Farben. Tippe dann auf „Weiter“. Bei einem Fehler kannst du den Zug wiederholen oder deinen Würfel neu zeigen.</p>'+
   '<p>Die Kamera ist beim Lösen aus. Die Seite erkennt nicht, ob du richtig gedreht hast. Sie lädt keine Aufnahmen hoch.</p>');
 }
 function readText(){
  return [...lesson.querySelectorAll('h1,.intro,.instruction,.scanMessage,.howTo')].map(e=>e.innerText).join('. ');
 }
 function home(){
  lookAt(phase==='guide'&&idx<plan.length?focusFor(plan[idx]):standard);
 }
 function howTo(){
  if(inReview)return 'Die Mitte ist '+names[center()]+'. Halte '+names[above()]+' nach oben.';
  return [
   'Halte die grüne Mitte zur Kamera. Gelb bleibt oben.',
   'Dreh den ganzen Würfel nach links. Zeig die rechte Seite. Gelb bleibt oben.',
   'Noch einmal nach links. Jetzt zeigt die blaue Mitte zur Kamera.',
   'Dreh noch einmal nach links. Die gelbe Mitte bleibt oben.',
   'Hol Grün zurück nach vorne. Kipp den Würfel, bis Gelb zur Kamera zeigt. Blau ist oben.',
   'Hol Grün wieder nach vorne. Kipp die Unterseite zur Kamera. Grün ist jetzt oben.'
  ][position];
 }
 function direction(){
  return '<div class="orientation"><span>'+centerName(above())+' oben</span><span>'+centerName(center())+' in der Mitte</span></div>';
 }
 function head(){
  return top('Seite '+(position+1)+' von 6',videoMode?'camera':'paint');
 }
 function firstEmpty(){return sides.findIndex(f=>!grids[f])}
 function failed(text){
  if(!active())return;
  if(count()===6)summary(text);else show('start',text);
 }
 async function startCapture(source){
  videoMode=true;inReview=count()===6;
  if(!inReview)position=firstEmpty();
  show('waiting');
  if(await Capture.start(source,failed)&&active())show('film');
 }
 file.onchange=()=>{const f=file.files[0];file.value='';if(f&&active())startCapture(f)};
 function matchesCenter(c){
  return c===center() || (current()==='R'&&!grids.L&&['L','R'].includes(c));
 }
 function filmPage(){
  const movie=Capture.isFile();
  sample=null;
  stageHTML(direction()+'<div class="cameraBox"></div><div class="filmTools"></div>');
  lesson.innerHTML=head()+intro(sideNames[current()]+' zeigen',howTo())+
   '<p class="howTo">'+(movie?'Starte das Video oder verschieb den Regler. Zieh den Rahmen auf die neun Felder.':'Halte alle neun Felder gerade ins Raster. Halte kurz still.')+'</p>'+
   '<p class="scanMessage" id="status" role="status">'+(movie?'Bewege den Regler unter dem Bild.':'Die Kamera startet …')+'</p>'+
   actions(btn('take','primary','camera','Bild übernehmen',true),btn('byHand','','paint','Selbst malen')+btn('cancel','','close','Beenden'))+
   '<label class="auto"><input type="checkbox" '+(automatic?'checked':'')+'> Bild automatisch übernehmen</label>';
  $('.auto input').onchange=e=>{automatic=e.target.checked};
  let key='',stable=0;
  const status=$('#status'),take=$('[data-action="scan-take"]');
  Capture.mount($('.cameraBox'),$('.filmTools'),(tiles,rect,playing)=>{
   const result=tiles.map(t=>({...t,...CubeColors.classify(t.rgb,refs)}));
   sample=result;
   take.disabled=false;
   const good=t=>t.quality>=.5&&t.confidence>=.52;
   const middle=result[4].color;
   const ready=matchesCenter(middle)&&result.every(good);
   const id=result.map(t=>t.color).join('');
   rect.querySelectorAll('b').forEach((el,i)=>{
    el.style.background=realColors[id[i]][1];
    el.textContent=good(result[i])?'':'?';
   });
   // Keine einfarbige Wand automatisch übernehmen.
   stable=automatic&&playing&&ready&&key===id&&new Set(id).size>1?stable+1:0;key=id;
   const message=!matchesCenter(middle)?current()==='R'&&!grids.L?'Zeig die orange oder die rote Mitte.':
    'Such die Mitte in '+names[center()]+'.':!ready?'Prüf das Licht und richte die Felder aus.':
    !playing||!automatic||new Set(id).size===1?'Passt das Bild? Tippe auf „Bild übernehmen“.':'Gut so! Kurz stillhalten …';
   if(status.textContent!==message)status.textContent=message;
   if(stable>=(movie?4:7)&&!dialog.open)takePicture();
  },failed);
 }
 function takePicture(){
  if(!sample||phase!=='film')return;
  Capture.pause();ping();
  const got=sample[4].color;
  if(current()==='R'&&!grids.L&&matchesCenter(got)&&got!==center())swapSides();
  measured=sample;sample=null;
  draft=measured.map(t=>t.color);
  weak=measured.map((t,i)=>t.quality<.5||t.confidence<.52?i:-1).filter(i=>i>=0);
  const wrong=got!==center();
  draft[4]=center();ink=center();
  show('paint',wrong?'Ich sehe '+names[got]+' in der Mitte. Schau nach, ob du wirklich '+names[center()]+' zeigst.':weak.length?'Die Felder mit „?“ sind unsicher. Prüfe die Farben.':'');
 }
 function manual(){
  closeCamera();videoMode=false;inReview=count()===6;
  if(!inReview)position=firstEmpty();
  edit();
 }
 function edit(){
  measured=null;
  draft=grids[current()]?.slice()||Array(9).fill(center());
  weak=draft.map((_,i)=>marks.includes(current()+i)?i:-1).filter(i=>i>=0);
  ink=center();show('paint');
 }
 function swapSides(){[scheme.R,scheme.L]=[scheme.L,scheme.R]}

 function tiles(grid,id,large=false){
  return grid.map((c,i)=>{
   const marked=large?weak.includes(i):marks.includes(id+i);
   const css=' style="'+colorVar(c)+'" class="tile'+(marked?' unsure':'')+'"';
   if(!large)return '<span'+css+'>'+(marked?'?':'')+'</span>';
   const label='Feld '+(i+1)+', '+names[c]+(i===4?', feste Mitte':'')+(marked?', prüfen':'');
   return '<button data-action="scan-field'+i+'"'+css+' aria-label="'+label+'"'+(i===4?' disabled':'')+'>'+(marked?'?':i===4?'<span class="dotCenter"></span>':'')+'</button>';
  }).join('');
 }
 function palette(){
  return colors.map(c=>'<button aria-label="'+names[c]+'" title="'+names[c]+'" data-action="scan-ink'+c+'" aria-pressed="'+(ink===c)+'" style="'+colorVar(c)+'">'+(ink===c?icon('check'):'')+'</button>').join('');
 }
 function paintPage(){
  const right=current()==='R';
  stageHTML(direction()+'<div class="tileGroup">'+tiles(draft,current(),true)+'</div><div class="palette" aria-label="Farben">'+palette()+'</div>');
  const redo=Capture.active()?btn('retake','','camera','Neues Bild'):
   inReview?btn('camera','','camera','Einlesen'):position>0?btn('back','','undo','Zurück'):'';
  lesson.innerHTML=head()+intro(videoMode&&measured?'Stimmen die Farben?':sideNames[current()]+' anmalen',measured?
   'Vergleiche das Bild mit deinem Würfel.':howTo())+
   '<p class="howTo">Wähle eine Farbe und tippe auf ein Feld. Du malst mit <strong id="ink">'+names[ink]+'</strong>.</p>'+
   alertText(notice)+
   (right?btn('swap','swap','mix','Deine Mitte ist '+names[scheme.L]+'?'):'')+
   actions(btn('confirm','primary','check',inReview?'Änderung übernehmen':position===5?'Alle Seiten prüfen':'Seite stimmt'),
    redo+btn('rotate','','cw','Bild drehen'),btn('cancel','learnTip','close',inReview?'Abbrechen':'Pause machen'));
 }
 function saveSide(){
  const side=current();
  grids[side]=draft.slice();
  if(side==='R'&&grids.L&&grids.L[4]!==scheme.L){
   grids.L[4]=scheme.L;delete refs.L;delete refs.R;
  }
  // Für die Kalibrierung nur den Farbwert der bestätigten Mitte verwenden.
  delete refs[center()];
  if(measured&&measured[4].color===center()&&measured[4].quality>.45)refs[center()]=measured[4].rgb;
  measured=null;sample=null;ping();
  validPlan=false;marks=[];correction=null;
  if(count()===6){summary();return}
  position=firstEmpty();
  if(Capture.active())show('film');else edit();
 }
 function summary(text=''){
  scheme.R=grids.R[4];scheme.L=grids.L[4];
  closeCamera();inReview=true;
  const report=FaceMap.diagnose(grids);
  marks=report.marks;
  show('overview',text||report.error);
 }
 function overviewPage(){
  const busy=phase==='busy';
  stageHTML('<div class="sixFaces">'+sides.map((s,i)=>
   '<button aria-label="'+sideNames[s]+', '+names[scheme[s]]+' bearbeiten" data-action="scan-edit'+i+'" '+(busy?'disabled':'')+'><span class="tinyFace">'+tiles(grids[s],s)+'</span>'+sideNames[s]+'</button>').join('')+'</div>');
  const different=correction?sides.filter(s=>correction[s].join('')!==grids[s].join('')).map(s=>names[scheme[s]]).join(', '):'';
  const issue=FaceMap.diagnose(grids);
  const mismatch=colors.some(c=>Object.values(grids).flat().filter(x=>x===c).length!==9);
  let title=busy?'Ich rechne …':correction?'Bild verdreht?':notice?'Schau noch mal':'Alle sechs Seiten';
  let line=busy?'Ich suche einen Weg für deinen Würfel.':correction?'Ich kann diese Bilder passend drehen. Prüf sie danach noch einmal.':'Tippe auf eine Seite, um Farben zu ändern oder sie noch einmal zu zeigen.';
  lesson.innerHTML=top(example?'Beispiel':'6 von 6 Seiten','cube')+intro(title,line)+
   (busy?'<div role="status" class="spinner"></div>':correction?robot('Diese Seiten passen gedreht',different):
   notice?alertText(notice):robot('Alles richtig, Alexander?','Halte die grüne Mitte zu dir. Die gelbe Mitte zeigt nach oben.'))+
   actions(busy?btn('stop','outline','close','Abbrechen'):correction?btn('fix','primary','cw','Bilder drehen'):
     mismatch?btn('edit'+sides.findIndex(s=>marks.some(m=>m[0]===s)),'primary','paint','Farben prüfen'):
     btn('solve','primary','play',issue.error?'Richtung prüfen':'Lösung finden'),
     busy?'':btn('restart','','reset','Neu beginnen')+(correction?btn('noFix','','paint','Selbst prüfen'):''));
 }
 function calculate(){
  cancelWork();
  show('busy');
  const fail=()=>{cancelWork();summary('Ich konnte die Lösung nicht laden. Prüfe deine Internetverbindung und versuch es noch einmal.')};
  try{
   worker=new Worker('cube-worker.js?v=3');
   worker.onerror=fail;
   watchdog=setTimeout(fail,40000);
   worker.onmessage=({data})=>{
    cancelWork();
    if(data.error){
     correction=data.proposal||null;
     summary(data.error);return;
    }
    const start=FaceMap.toBlocks(grids);
    if(!Array.isArray(data.moves)||!matches(run(start,data.moves))){fail();return}
    // Ein Schritt ist immer eine Vierteldrehung.
    plan=data.moves.flatMap(m=>m.endsWith('2')?[m[0],m[0]]:[m]);
    initial=start;idx=0;shown=false;validPlan=true;
    restore();show('guide');
    if(!plan.length)celebrate();
   };
   worker.postMessage(grids);
  }catch{fail()}
 }
 function restore(){
  sides.forEach(s=>palettes[s]=realColors[scheme[s]]);
  state=run(initial,plan.slice(0,idx+Number(shown)));
  [yaw,pitch]=focusFor(plan[idx]);
 }
 function guidePage(){
  const done=idx===plan.length;
  const m=plan[idx],f=m?.[0];
  const count=plan.length;
  const label=done?'Fertig':('Zug '+(idx+1)+' von '+count);
  hint=done||shown?null:m;
  const bar='<progress class="route" max="'+(count||1)+'" value="'+(done?count||1:idx+Number(shown))+'" aria-label="Fortschritt"></progress>';
  const positionHint=f==='B'?'Schau jetzt von hinten auf Blau. Lass Gelb oben.':'Halte Grün zu dir und Gelb nach oben.';
  const words=f==='B'?'Dreh die Rückseite '+(m.endsWith("'")?'gegen den':'im')+' Uhrzeigersinn.':moveWords[m];
  lesson.innerHTML=top((example?'Beispiel · ':'')+label,'cube')+bar+
    (done?intro(count?'Geschafft, Alexander!':'Schon gelöst!',count?'Schau dir alle sechs Seiten an. Hat jede Seite nur noch eine Farbe?':'Jede Seite hat bereits eine einzige Farbe.')+
     robot('Stark gemacht!',count?'Stimmt alles? Dann hast du deinen Würfel gelöst!':'Du kannst den Würfel mischen und mir noch einmal zeigen.')+
     actions(btn('restart','primary','camera','Neuer Würfel'),(count?btn('backStep','','undo','Zurück'):'')+btn('study','','book','Lernen')):
     intro(shown?'Jetzt bist du dran!':sideNames[f]+' drehen',positionHint)+
     robot('Mitte '+names[scheme[f]]+' · '+(shown?'Vergleiche die Farben':'Eine Vierteldrehung'),shown?'Mach den Zug nach. Sieht dein Würfel so aus?':words)+
     actions(shown?btn('nextStep','primary','check',idx+1===count?'Ja, fertig!':'Passt, weiter'):btn('play','primary','play','Zug zeigen'),
      btn('backStep','','undo',shown?'Vorher':'Zurück',!shown&&!idx)+(shown?btn('again','','reset','Noch mal'):btn('check','','cube','Alle Seiten'))))+
     (count?'<div class="pictureLinks">'+button('pictures','','pictures','Bildanleitung')+btn('rescan','','camera','Neu zeigen')+'</div>':
      btn('rescan','learnTip','camera','Würfel neu zeigen'));
 }
 async function move(action){
  if(anim||!validPlan)return;
  anim=true;silence();toast('');++viewJob;hint=null;
  lesson.querySelectorAll('button').forEach(button=>button.disabled=true);
  const orient=async m=>{
   const [x,y]=focusFor(m);
   if(Math.cos(yaw-x)<.995||Math.abs(pitch-y)>.1)await lookAt([x,y],460);
  };
  if(action==='play'||action==='again'){
   const m=plan[idx];
   if(shown){state=run(initial,plan.slice(0,idx));shown=false;draw()}
   await orient(m);await spin(m,1200);shown=true;ping();
  }else if(action==='nextStep'&&shown){
   shown=false;idx++;await orient(plan[idx]);
   if(idx===plan.length)celebrate();
  }else if(action==='backStep'&&(shown||idx>0)){
   if(!shown)idx--;
   const m=plan[idx];await orient(m);await spin(invert(m),750);
   shown=false;
  }
  anim=false;render();
 }
 function action(a){
  if(a.startsWith('ink')){
   ink=a.slice(3);$('#ink').textContent=names[ink];$('.palette').innerHTML=palette();return;
  }
  if(a.startsWith('field')){
   const i=+a.slice(5);
   if(i===4)return;
   weak=weak.filter(k=>k!==i);draft[i]=ink;
   $('.tileGroup').innerHTML=tiles(draft,current(),true);return;
  }
  if(a.startsWith('edit')){
   const p=+a.slice(4);
   if(p<0||p>=6)return;
   position=p;correction=null;videoMode=false;inReview=true;edit();return;
  }
  switch(a){
   case 'camera':startCapture();break;
   case 'file':file.click();break;
   case 'manual':case 'byHand':manual();break;
   case 'take':takePicture();break;
   case 'retake':measured=null;show('film');break;
   case 'swap':{
    const blank=draft.every(c=>c===center())&&!measured;
    swapSides();draft[4]=center();ink=center();notice='';
    if(blank)draft.fill(center());
    paintPage();break;
   }
   case 'rotate':
    draft=FaceMap.rotate(draft);
    weak=weak.map(i=>(i%3)*3+2-Math.floor(i/3));paintPage();break;
   case 'confirm':saveSide();break;
   case 'back':if(position>0){position--;closeCamera();edit()}break;
   case 'cancel':closeCamera();restoreCenters();if(count()===6)summary();else show('start');break;
   case 'example':
    reset();example=true;
    grids=FaceMap.fromBlocks(run(solved(),parse("R U F'")),scheme);
    summary();break;
   case 'check':{
    const currentView=FaceMap.fromBlocks(state,scheme);
    modal('So sieht dein Würfel jetzt aus','<p>Grün ist vorne. Gelb ist oben. Bei der gelben Seite ist Blau am oberen Rand, bei der weißen ist es Grün.</p><div class="sixFaces compare">'+sides.map(s=>'<div><span class="tinyFace">'+tiles(currentView[s],s)+'</span>'+sideNames[s]+'</div>').join('')+'</div>'+button('close','primary','check','Weiter'),false);break;
   }
   case 'fix':grids=correction;correction=null;summary();break;
   case 'noFix':correction=null;summary();break;
   case 'solve':calculate();break;
   case 'stop':cancelWork();summary();break;
   case 'play':case 'again':case 'nextStep':case 'backStep':move(a);break;
   case 'study':leave();begin(level);break;
   case 'rescan':case 'restart':
    if(validPlan&&idx===plan.length){reset();break}
    modal('Neu anfangen?', '<p>Die bisherigen Seiten und Züge gehen dabei verloren.</p>'+button('scan-reset','primary','reset','Ja, neu anfangen')+button('close','learnTip','undo','Hier weitermachen'),false);break;
   case 'reset':dialog.close();reset();break;
  }
 }
 function interrupt(){
  if(!active()||!['waiting','film','paint'].includes(phase))return;
  if(phase==='waiting'||Capture.active()){
   const fromFile=Capture.isFile();
   closeCamera();
   if(phase==='paint'){videoMode=false;notice='Die Aufnahme ist beendet. Du kannst die Farben fertig ausmalen.';render()}
   else failed(fromFile?'Das Video ist geschlossen. Du kannst es wieder öffnen.':'Die Kamera ist aus. Du kannst weitermachen, sobald du bereit bist.');
  }
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt()});
 window.addEventListener('pagehide',interrupt);
 window.addEventListener('hashchange',()=>{if(location.hash==='#kamera')enter();else leave()});
 function sheetData(){
  if(!active()||phase!=='guide'||!plan.length)return null;
  return {sheet:Diagrams.personal(initial,plan,scheme,example),at:idx};
 }
 return {enter,leave,help,home,render:renderScan,action,readText,sheetData};
})();
if(location.hash==='#kamera')Scanner.enter();
