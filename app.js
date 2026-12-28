const $=q=>document.querySelector(q);
const symbols={
 pictures:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 camera:'<path d="M4 6h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
 film:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
 paint:'<path d="M20 3C14 6 9 12 9 14l2 2c2 0 8-7 10-12Z"/><path d="M11 16c1 5-6 6-9 4 3-1 1-8 7-6Z"/>',

 target:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
 book:'<path d="M12 6c-3-2-6-2.6-10-1v14c3.5-1.6 7-1 10 1 3-2 6.5-2.6 10-1V5c-4-1.6-7-1-10 1Zm0 0v14"/>',
 game:'<path d="M7 5h10c3 0 4 3 5.5 11 0 3-2.8 4.5-5 2l-2.3-2.5H8.8L6.5 18c-2.2 2.5-5 1-5-2C3 8 4 5 7 5Z"/><path d="M6 10.6h4M8 8.6v4M16 11.6h.01M18.5 9h.01"/>',
 volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 4.6a10.5 10.5 0 0 1 0 14.8"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6M16 15l6-6"/>',
 question:'<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9a2.8 2.8 0 1 1 4.2 2.4c-1 .6-1.5 1-1.5 2.3M12 17h.01"/>',
 orbit:'<path d="M6 7C3.3 8.2 2 10 2 12c0 3.4 4.5 6 10 6s10-2.6 10-6c0-2.1-1.4-3.9-4.1-5.1M7 3v5H2"/><path d="M12 4.5v5M12 14.5v5"/>',
 expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5m-16 0h5v5"/>',
 hand:'<path d="M8.2 12V4.4a1.6 1.6 0 0 1 3.2 0V11 2.9a1.65 1.65 0 0 1 3.3 0V11 5a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v6.2C21.1 19 18.5 22 14 22h-1c-3 0-5.1-1.4-6.7-3.8l-3.8-5.8a1.75 1.75 0 0 1 2.7-2.2l3 3.1Z"/>',
 flag:'<path d="M5 22V4c6-4 8 4 15 0v10c-7 4-9-4-15 0" fill="currentColor" fill-opacity=".12"/>',
 play:'<path d="M5 4c0-1.7 1.4-2.1 2.7-1.3l13 8c1.1.7 1.1 2 0 2.7l-13 8C6.5 22.2 5 21.7 5 20Z" fill="currentColor" stroke="none"/>',
 undo:'<path d="M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 12" transform="translate(0 -1)"/>',
 reset:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
 path:'<circle cx="5" cy="18" r="2.7"/><path d="M8 18h10a3 3 0 1 0 0-6H6a3 3 0 1 1 0-6h5"/><circle cx="18" cy="6" r="2.7"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
 back:'<path d="M4 6v12M20 5v14L8 12Z" fill="currentColor"/>',
 check:'<path d="m4 13 5 5L20 6" stroke-width="3"/>',
 bulb:'<path d="M8 16c0-3-3-3-3-7a7 7 0 1 1 14 0c0 4-3 4-3 7ZM9 19h6m-5 3h4"/>',
 mix:'<path d="M3 6h2c6 0 6 12 13 12h3M3 18h2c2 0 3-1 4-2M15 7c1-1 2-1 3-1h3m-3-3 3 3-3 3m0 6 3 3-3 3"/>',
 up:'<path d="M12 20V4m-7 7 7-7 7 7"/>',down:'<path d="M12 4v16m7-7-7 7-7-7"/>',
 left:'<path d="M20 12H4m7-7-7 7 7 7"/>',right:'<path d="M4 12h16m-7 7 7-7-7-7"/>',
 cw:'<path d="M21 5v6h-6m6 0a9 9 0 1 0-2 7"/>',ccw:'<path d="M3 5v6h6m-6 0a9 9 0 1 1 2 7"/>'
};
const svg=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+symbols[n]+'</svg>';
const icon=n=>'<i>'+svg(n)+'</i>';
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=svg(i.dataset.i));
const lesson=$('#lesson'),path=$('#path'),dialog=$('#dialog'),stage=$('#stage');
const pref='wuerfelhelden-v1';
let data={stars:[],index:0,sound:true};
try{Object.assign(data,JSON.parse(localStorage.getItem(pref))||{})}catch{}
const save=()=>{try{localStorage.setItem(pref,JSON.stringify(data))}catch{}};
let heldLesson=null;
let level=Number.isInteger(data.index)&&lessons[data.index]?data.index:0;
let mode='learn',step=0, practice=false,showTip=false,turns=[],freeState=solved(),toastTimer,speech,ac;
const moves=()=>courses[level];
const complete=()=>step===moves().length;
const nextMove=()=>moves()[step];
const currentText=()=>moveWords[nextMove()];
const soundButton=$('#sound');
function updateSound(){
 let t=data.sound?'Ton ausschalten':'Ton einschalten';
 soundButton.innerHTML=icon(data.sound?'volume':'mute');soundButton.title=t;soundButton.setAttribute('aria-label',t);
}
function ping(f=640,delay=0){
 if(!data.sound)return;
 try{
 ac??=new AudioContext();if(ac.state==='suspended')ac.resume();
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
 o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.21);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.23);
 }catch{}
}
function silence(){
 if(speech){speech=null;window.speechSynthesis?.cancel()}
 for(let b of document.querySelectorAll('[data-action="read"]'))b.innerHTML=icon('volume')+'Vorlesen';
}
function readOut(b){
 if(speech){silence();return}
 let text=mode==='scan'&&!dialog.open?Scanner.readText():dialog.open?$('#contents .readable').innerText:lesson.querySelector('h1').innerText.replace(/([^.!?])$/,'$1.')+' '+lesson.querySelector('.intro,.playIntro').innerText+' '+(lesson.querySelector('.instruction')?.innerText||'');
 if(mode==='learn'&&!dialog.open&&step>0&&!complete()&&!targetState&&!practice)text=currentText();
 const unavailable=()=>{silence();if(dialog.open)b.textContent='Keine Stimme verfügbar';else toast('Bitte aktiviere eine deutsche Vorlesestimme auf deinem Gerät.',3800)};
 if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){unavailable();return}
 if(!data.sound){data.sound=true;save();updateSound()}
 try{
 const s=speech=new SpeechSynthesisUtterance(text);const voices=speechSynthesis.getVoices();
 const german=voices.filter(v=>/^de([-_]|$)/i.test(v.lang));
 const voice=german.find(v=>/^de[-_]AT$/i.test(v.lang))||german.find(v=>/^de[-_]DE$/i.test(v.lang))||german[0];
 if(voices.length&&!voice){unavailable();return}
 if(voice)s.voice=voice;
 s.lang=voice?.lang.replace('_','-')||'de-AT';s.rate=.88;s.pitch=1.04;s.onend=()=>{if(speech===s)silence()};s.onerror=()=>{if(speech===s)unavailable()};
 b.innerHTML=icon('stop')+'Stopp';speechSynthesis.speak(s);
 }catch{unavailable()}
}
function toast(text,ms=1900){
 clearTimeout(toastTimer);const box=$('#feedback');box.hidden=!text;box.textContent=text;
 if(text)toastTimer=setTimeout(()=>{box.hidden=true},ms);
}
function celebrate(){
 ping(523);ping(659,.14);ping(784,.28);ping(1047,.42);
 if(reduce)return;
 const box=$('#confetti');
 for(let i=0;i<60;i++){
  const p=document.createElement('b');
  p.style.cssText='left:'+Math.random()*100+'%;background:'+['#7d54f7','#ffc526','#ff8469','#49dfbe','#6eb2ff'][i%5]+';--drift:'+(Math.random()-.5)*300+'px;animation-delay:'+Math.random()*.65+'s;animation-duration:'+(1.4+Math.random())+'s';box.append(p);setTimeout(()=>p.remove(),3300);
 }
}
function button(act,cl,ic,txt,disabled=false,title=''){
 return '<button data-action="'+act+'" class="'+cl+'"'+(disabled?' disabled':'')+(title?' aria-label="'+title+'" title="'+title+'"':'')+'>'+(ic?icon(ic):'')+txt+'</button>';
}
const readBtn=()=>button('read','listen','volume','Vorlesen');
const robot=(caption,words)=>'<div class="hintBox"><img src="kubi.webp" alt="Kubi"><div class="bubble" aria-live="polite"><span class="stepNum">'+caption+'</span><span class="instruction">'+words+'</span></div></div>';
function pathHTML(){
 return '<div class="pathHeading"><h2>'+icon('path')+'Alexanders Lernweg</h2><span>'+data.stars.length+' von 8 geschafft</span></div><div class="levels">'+lessons.map((l,i)=>{
   let won=data.stars.includes(i);
   return '<button data-id="'+i+'" class="level '+(won?'won':'')+'"'+(i===level?' aria-current="step"':'')+' aria-label="Stufe '+(i+1)+' · '+l.title+(won?', geschafft':'')+'"><span class="disc">'+(i+1)+(won?'<img alt="" src="star.svg">':'')+'</span><span class="lvlname">'+l.name+'</span></button>';
 }).join('')+'</div>';
}
const pairs=[
 ['R','Rechts','up','down'],['L','Links','up','down'],['U','Oben','left','right'],
 ['D','Unten','left','right'],['F','Vorne','ccw','cw'],['B','Hinten','ccw','cw']
];
function turnKeys(){
 return '<div class="turns">'+pairs.map(([f,title,a,b])=>{
   const first=['L','D','F','B'].includes(f)?f+"'":f;
   return '<div class="pair"><strong><span style="background:'+palettes[f][1]+'"></span>'+title+'</strong>'+button('move:'+first,'',a,'',false,moveWords[first])+button('move:'+invert(first),'',b,'',false,moveWords[invert(first)])+'</div>';
 }).join('')+'</div>';
}
function targetView(){
 if(anim||mode!=='learn'||complete())return;
 ++viewJob;silence();toast('');
 if(!targetState){
   targetState=starts[level+1]||solved();
   [yaw,pitch]=level===1||level===2?[.48,-.97]:level===0||level===4?[.32,1.05]:standard;
 }else{
   targetState=null;
   [yaw,pitch]=practice&&!showTip?standard:focusFor(nextMove());
 }
 render();
}
function render(){
 if(mode==='scan'){Scanner.render();return}
 $('#realCube').setAttribute('aria-pressed','false');
 const free=mode==='free',end=complete(),l=lessons[level],count=data.stars.length;
 const focus=document.activeElement?.dataset.action;
 $('#learn').setAttribute('aria-pressed',!free);$('#free').setAttribute('aria-pressed',free);
 path.hidden=free;
 $('#goal').hidden=free||end;
 $('#goal').setAttribute('aria-pressed',!!targetState);
 $('#goal').title=targetState?'Zurück zur Aufgabe':'Ziel ansehen';
 $('#goal span').textContent=targetState?'Zurück':'Ziel';
 $('#score').textContent=count;$('#stars').setAttribute('aria-label',count+' von 8 Sternen. Meine Sterne');
 lesson.classList.toggle('freeLesson',free);
 $('#drag span').textContent=targetState?'Dein Ziel · Zum Anschauen ziehen':free||practice&&!end?'Wischen zum Drehen':'Zum Anschauen ziehen';
 hint=free||end||(practice&&!showTip)?null:nextMove();
 if(free){
   lesson.innerHTML='<div class="lessonTop"><span class="tag">'+icon('game')+'Freies Spiel</span><strong class="stats">'+turns.length+' '+(turns.length===1?'Zug':'Züge')+'</strong></div><h1>'+(turns.length&&matches(state)?'Geschafft, Alexander!':'Los geht’s, Alexander!')+'</h1><p class="playIntro">Wisch über eine äußere Reihe oder nutze die Tasten. Zieh neben dem Würfel, um ihn anzuschauen.</p>'+turnKeys()+
   '<div class="actions">'+button('mix','primary','mix','Mischen')+'<div class="sub">'+button('undo','','undo','Zurück',!turns.length)+button('solve','','reset','Neu starten')+'</div></div>';
 }else{
   const next=level===7?data.stars.length===8?'Meine Sterne':'Weiter üben':'Nächste Stufe';
   let top='<div class="lessonTop"><span class="tag">'+icon(practice?'hand':'flag')+'Stufe '+(level+1)+(practice?' · Üben':'')+'</span>'+readBtn()+'</div>';
   let body='<h1>'+l.title+'</h1><p class="intro">'+l.intro+'</p>';
   let action='';
   if(targetState){
     body='<h1>'+l.title+'</h1><p class="intro">'+goals[level]+'</p>';
     body+=robot('Dein Ziel','Zieh am Würfel und schau dir auch die anderen Seiten an.');
     action=button('backGoal','primary','book','Zurück zur Aufgabe');
   }else if(end){
    body='<h1>'+(practice?'Stern verdient!':'Gut gemacht, Alexander!')+'</h1><p class="intro">'+(practice?(level===7?'Alexander, du hast den ganzen Zauberwürfel gelöst!':'Klasse, Alexander! Du kannst diese Züge jetzt selbst.'):'Jetzt bist du dran! Schaffst du die Züge selbst, bekommst du einen Stern.')+'</p>';
    body+=robot('Stufe '+(level+1)+' geschafft',level===7?'Jetzt hat jede Seite nur noch eine Farbe!':l.tip);
    action=button(practice?'next':'practice','primary',practice?'check':'hand',practice?next:'Selbst üben')+
      '<div class="sub">'+button('demo','','reset','Noch mal zeigen')+button(practice?'practice':'next','',practice?'hand':'check',practice?'Noch mal üben':next)+'</div>';
   }else if(practice){
     body+=robot('Zug '+(step+1)+' von '+moves().length,showTip?currentText():step===0?'Wisch über eine Reihe oder tippe auf „Drehtasten“.':"Richtig! Weißt du, wie es weitergeht?");
     action=button('keys','primary','hand','Drehtasten')+'<div class="sub">'+button('demo','','book','Zum Lernen')+button('tip','','bulb',showTip?'Tipp aus':'Tipp')+'</div>';
   }else{
     const grouping=level===7&&step!==8&&step!==25?' · Runde '+(1+Math.floor((step>8?step-9:step)/4))+(step<8?' von 2':' von 4'):'';
     const greeting=level===0&&step===0?'Hallo, Alexander! ':level===7&&step===0?'Fast geschafft, Alexander! ':'';
     body+=robot('Schritt '+(step+1)+' von '+moves().length+grouping,greeting+currentText());
     action=button('show','primary','play','Zug zeigen')+'<div class="sub">'+button('prev','','undo','Zurück',step===0)+button('practice','','hand','Selbst üben')+'</div>';
   }
   lesson.innerHTML=top+body+'<div class="actions">'+action+'</div>'+
    '<div class="pictureLinks">'+button('pictures','','pictures','Bildanleitung')+button('real','','bulb','Tipps')+'</div>';
   path.innerHTML=pathHTML();
 }
 if(focus)lesson.querySelector('[data-action="'+focus+'"]')?.focus({preventScroll:true});
 draw();
}
function begin(i,exercise=false){
 if(anim)return;
 if(mode==='scan')Scanner.leave();
 silence();toast('');++viewJob;
 if(mode==='free')freeState=state;
 mode='learn';heldLesson=null;targetState=null;practice=exercise;step=0;showTip=false;level=i;data.index=i;save();
 state=starts[level];[yaw,pitch]=standard;render();
}
function freePlay(){
 if(anim||mode==='free')return;
 silence();toast('');++viewJob;
 heldLesson={practice,step,showTip,state};
 mode='free';targetState=null;state=freeState;[yaw,pitch]=standard;render();
}
function updateComplete(){
 if(complete()){
  if(practice&&!data.stars.includes(level)){data.stars.push(level);save()}
  celebrate();
 }else ping(530+step*12);
}
async function demonstrate(back=false){
 if(anim||mode!=='learn'||practice||back&&!step||!back&&complete())return;
 silence();toast('');anim=true;
 const m=moves()[back?step-1:step];
 hint=null;
 const [x,y]=focusFor(m);
 if(Math.abs(Math.cos(yaw-x)-1)>.02||Math.abs(pitch-y)>.14)await lookAt([x,y],330);
 await spin(back?invert(m):m,m.endsWith('2')?1000:690);
 step+=back?-1:1;
 if(!back)updateComplete();
 const target=complete()?(level===1||level===2?[.6,-.84]:standard):focusFor(nextMove());
 if(Math.abs(Math.cos(yaw-target[0])-1)>.04||Math.abs(pitch-target[1])>.16)await lookAt(target,460);
 anim=false;render();
}
async function userTurn(m){
 if(anim||mode==='scan'||targetState||mode==='learn'&&(!practice||complete()))return;
 silence();toast('');anim=true;++viewJob;
 if(mode==='free'){
   await spin(m,300); turns.push(m);if(matches(state))celebrate();else ping(450);
 }else{
   const wanted=nextMove(), valid=wanted===m||wanted===m[0]+'2';
   hint=null;
   if(!valid){
    toast('Fast! Versuch eine andere Drehung.',2300);ping(205);
    await spin(m,235);await spin(invert(m),290);
   }else{
    if(wanted.endsWith('2')){await spin(m,360);await spin(m,360)}else await spin(wanted,400);
    step++;showTip=false;updateComplete();
    if(complete())await lookAt(level===1||level===2?[.6,-.84]:standard);
    else if(['B','D','L'].includes(nextMove()[0])||['B','D','L'].includes(m[0]))await lookAt(focusFor(nextMove()));
   }
 }
 anim=false;render();
}
async function freeCommand(cmd){
 if(anim||mode!=='free')return;
 anim=true;toast('');++viewJob;
 if(cmd==='mix'){
   state=solved();turns=[];let last='';
   for(let i=0;i<20;i++){
     let f;do{f=Object.keys(faces)[Math.floor(Math.random()*6)]}while(f===last);
     last=f;let m=f+['',"'","2"][Math.floor(Math.random()*3)];
     if(i<15)state=turn(state,m);else await spin(m,108);
   }ping();
 }else if(cmd==='undo'&&turns.length){await spin(invert(turns.pop()),300);ping(380)}
 else if(cmd==='solve'){state=solved();turns=[];[yaw,pitch]=standard;ping()}
 anim=false;render();
}
function modal(title,html,read=true){
 silence();$('#contents').innerHTML='<div class="helphead"><h2 id="modalTitle">'+title+'</h2>'+button('close','circle','close','',false,'Schließen')+'</div><div class="readable">'+html+'</div>'+(read?readBtn():'');
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('#contents .circle').focus({preventScroll:true});
}
function realGuide(){
 const l=lessons[level];
 modal(l.title,'<p><strong>Kubis Tipp</strong> · '+l.tip+'</p><ol>'+l.real.map(r=>'<li>'+r+'</li>').join('')+'</ol><p>Die Farben können bei dir anders stehen. Nutze die Farbfelder in der Mitte als Wegweiser.</p>');
}
function showStars(){
 modal('Alexanders Sterne','<div class="scores">'+lessons.map((_,i)=>'<img src="star.svg" alt="" class="'+(data.stars.includes(i)?'':'dim')+'">').join('')+'</div><p><strong>'+data.stars.length+' von 8 Sternen</strong></p><p>'+(data.stars.length===8?'Alle acht Sterne gehören dir, Alexander!':'Für jede Stufe, die du bei „Selbst üben“ schaffst, bekommst du einen Stern. Tipps sind erlaubt.')+'</p><p>Deine Sterne bleiben hier auf diesem Gerät gespeichert.</p>'+button('missing','primary','hand',data.stars.length===8?'Noch mal üben':'Übung starten'),false);
}
function help(){
 modal('So geht’s mit Kubi','<p><strong>Mein Würfel</strong> · Halte die sechs Seiten deines echten Würfels zur Kamera. Prüf die Farben. Dann zeige ich dir jeden Zug.</p><p><strong>Lernen</strong> · Mit „Ziel“ siehst du, wie der Würfel am Ende aussehen soll. Tippe auf „Zug zeigen“. Der Pfeil zeigt, in welche Richtung du drehen sollst. Mit jedem Antippen siehst du einen Zug. Du kannst jede Stufe einzeln auswählen.</p><p><strong>Selbst üben</strong> · Mach die Beispielzüge nach. Wisch über eine äußere Reihe oder öffne die Drehtasten. Bei einer halben Runde reicht ein Wisch. Für jede geschaffte Stufe bekommst du einen Stern.</p><p><strong>Ansicht</strong> · Zieh neben dem Würfel, um ihn von allen Seiten anzuschauen. Mit der runden Taste neben dem Vergrößern kommst du zurück. Gelb ist oben und Grün vorne.</p><p><strong>Dein Würfel</strong> · Bei jeder Stufe findest du Tipps, auch wenn dein Würfel anders aussieht. Eine Kante hat zwei Farben, eine Ecke drei. Die Mitte jeder Seite zeigt ihre Zielfarbe.</p><p><strong>Freies Spiel</strong> · Misch den Würfel und probiere eigene Lösungen. Vorne, hinten, links und rechts richten sich nach den farbigen Mitten auf den Tasten. Schau beim Drehen immer direkt auf die genannte Seite.</p>');
}
function enlarge(){
 let active=$('#playarea').classList.toggle('full');
 let b=$('#big');b.innerHTML=icon(active?'shrink':'expand');b.title=active?'Verkleinern':'Vergrößern';b.setAttribute('aria-label',b.title);requestAnimationFrame(fit);
}
function navigate(i,ex=false){
 begin(i,ex);
 if(matchMedia('(max-width:740px)').matches)stage.scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 const a=b.dataset.action;
 if(a==='close'){dialog.close();return}
 if(b.id==='sound'){data.sound=!data.sound;silence();updateSound();save();ping();return}
 if(b.id==='big'){enlarge();return}
 if(anim)return;
 if(b.id==='realCube'){if(mode!=='scan') Scanner.enter();return}
 if(mode==='scan'){
  if(b.id==='learn'||b.id==='free')Scanner.leave();
  else if(b.id==='help'){Scanner.help();return}
  else if(b.id==='home'){Scanner.home();return}
  else if(a?.startsWith('scan-')){Scanner.action(a.slice(5));return}
 }
 if(b.id==='help'){help();return}
 if(b.id==='stars'){showStars();return}
 if(b.id==='goal'||a==='backGoal'){targetView();return}
 if(b.id==='home'){
  const pos=!targetState&&mode==='learn'&&hint?focusFor(hint):standard;
  lookAt(pos);return;
 }
 if(b.id==='learn'){
  if(mode==='free'&&heldLesson){
    silence();toast('');++viewJob;freeState=state;
    ({practice,step,showTip,state}=heldLesson);
    heldLesson=null;mode='learn';[yaw,pitch]=focusFor(nextMove());render();
  }else if(mode!=='learn'||practice||targetState)begin(level);
  return;
 }
 if(b.id==='free'){freePlay();return}
 if(b.dataset.id!=null){navigate(+b.dataset.id);return}
 if(!a)return;
 if(a.startsWith('move:')){if(dialog.open)dialog.close();userTurn(a.slice(5));return}
 switch(a){
   case 'read':readOut(b);break;
   case 'show':demonstrate();break;
   case 'prev':demonstrate(true);break;
   case 'demo':begin(level);break;
   case 'practice':begin(level,true);break;
   case 'next':if(level===7&&data.stars.length===8)showStars();else navigate(level===7?lessons.findIndex((l,i)=>!data.stars.includes(i)):level+1);break;
   case 'tip':showTip=!showTip;render();if(showTip)lookAt(focusFor(nextMove()));break;
   case 'keys':modal('Drehtasten','<p>Such die passende Farbe in der Mitte. Die Pfeile zeigen, wie du drehen kannst.</p>'+turnKeys()+(showTip?'<p>'+currentText()+'</p>':''),false);break;
   case 'real':realGuide();break;
   case 'missing':dialog.close();navigate(Math.max(lessons.findIndex((l,i)=>!data.stars.includes(i)),0),true);break;
   case 'solve':case 'undo':case 'mix':freeCommand(a);break;
 }
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',silence);
let pointer=null;
canvas.addEventListener('pointerdown',e=>{
 if(anim||pointer||e.button!==0)return;
 ++viewJob;const {left,top}=canvas.getBoundingClientRect();
 const face=mode==='free'||mode==='learn'&&!targetState&&practice&&!complete()?hit(e.clientX-left,e.clientY-top):null;
 pointer={x:e.clientX,y:e.clientY,id:e.pointerId,face};
 canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove',e=>{
 if(!pointer||pointer.id!==e.pointerId||anim)return;
 const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
 if(!pointer.face){
   spinView(dx*.011,dy*.011);pointer.x=e.clientX;pointer.y=e.clientY;
 }else if(Math.hypot(dx,dy)>Math.max(unit*.28,14)){
   const m=gesture(pointer.face,dx,dy);pointer=null;
   if(m)userTurn(m);else toast('Wisch über eine äußere Reihe.');
 }
});
for(const event of ['pointerup','lostpointercapture','pointercancel'])canvas.addEventListener(event,e=>{if(pointer?.id===e.pointerId)pointer=null});
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||anim)return;
 if(e.key==='Escape'&&$('#playarea').classList.contains('full')){enlarge();return}
 if(e.target!==canvas)return;
 if(e.code==='Space'){e.preventDefault();lookAt(standard);return}
 const dir={ArrowUp:[0,.16],ArrowDown:[0,-.16],ArrowLeft:[.2,0],ArrowRight:[-.2,0]}[e.key];
 if(dir){e.preventDefault();spinView(...dir);return}
 if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&/^[fblrud]$/i.test(e.key)){e.preventDefault();userTurn(e.key.toUpperCase()+(e.shiftKey?"'":''))}
});
window.addEventListener('pagehide',silence);
new ResizeObserver(fit).observe(stage);
updateSound();begin(level);fit();
