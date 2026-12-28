/* Eine gemeinsame Zeichnung für Bildschirm und Papier.
   Die Farben jedes Einzelbilds kommen aus dem 3D-Modell vor dem angegebenen Zug. */
const Diagrams=(()=>{
 'use strict';
 const paint={U:'#ffda25',D:'#ffffff',R:'#f44351',L:'#ff8a23',F:'#13c68a',B:'#2985ef'};
 const edge='#22233d',arrow='#4817ac',white='#ffffff';
 const captions={
  R:'Rechts hoch', "R'":'Rechts runter', R2:'Rechts 2× hoch',
  L:'Links runter', "L'":'Links hoch', L2:'Links 2× runter',
  U:'Oben nach links', "U'":'Oben nach rechts', U2:'Oben 2× links',
  D:'Unten nach rechts', "D'":'Unten nach links', D2:'Unten 2× rechts',
  F:'Vorne rechtsrum', "F'":'Vorne linksrum', F2:'Vorne 2× rechtsrum',
  B:'Hinten rechtsrum', "B'":'Hinten linksrum', B2:'Hinten 2× rechtsrum'
 };
 const side={U:'Oben',D:'Unten',F:'Vorne',B:'Hinten',R:'Rechts',L:'Links'};
 const how=m=>moveWords[m]||'Dreh die untere Reihe eine halbe Runde.';
 const key=m=>m.replace("'","’");
 const frontTip='Halte Grün zu dir und Gelb nach oben.';
 const backTip='Schau von hinten auf Blau. Gelb bleibt oben. Danach ist Grün wieder vorne.';
 const entries=[
  {from:'Am Anfang liegt noch kein weißes Blatt neben der gelben Mitte.',to:'Vier weiße Blätter berühren die gelbe Mitte.',check:'U',
   tip:'Zähl die weißen Blätter nach jedem Zug. Bei Zug 4 schaust du von hinten auf Blau. Gelb bleibt oben.'},
  {from:'Die weißen Kanten liegen als Blume um Gelb.',to:'Unten ist ein weißes Kreuz. Auch die Seitenfarben passen.',check:'D',
   tip:'Passt die Farbe unter dem Blatt zur Mitte? Dreh diese Seite eine halbe Runde. Für Zug 4 schau von hinten auf Blau.'},
  {from:'Vorne rechts oben sitzt die weiße Ecke. Weiß zeigt nach rechts.',to:'Unten ist alles weiß. Auch der unterste Ring passt.',check:'D',variant:'Weiß rechts',
   tip:'Die Ecke hat drei Farben. Im Beispiel gehört sie zwischen die weiße, die grüne und die rote Mitte.'},
  {from:'Grün steht über Grün. Oben an der Kante siehst du Rot.',to:'Die grün-rote Kante sitzt jetzt rechts in der Mitte.',check:'F',variant:'Nach rechts',
   tip:'Schau auf die zweite Farbe der Kante. Steht die passende Mitte rechts, nimm diese Zugfolge.'},
  {from:'Auf der Oberseite liegt ein gelber Strich quer.',to:'Oben ist ein gelbes Kreuz. Die Ecken zählen noch nicht.',check:'U',
   tip:'Achte auf die vier Kanten neben der Mitte. Ist erst ein Winkel da? Halte seine Arme links und hinten und mach die Folge einmal.'},
  {from:'Rechts und hinten passen die Kanten schon zu den Mitten.',to:'Jetzt passen alle vier Kanten zu den Seitenmitten.',check:'F',
   tip:'Vorne und links tauschen die Kanten die Plätze. Dreh auch beim letzten Bild die obere Reihe noch einmal nach links.'},
  {from:'Vorne rechts oben ist die Ecke schon am richtigen Platz.',to:'Alle vier Ecken sind am richtigen Platz. Zwei sind noch verdreht.',check:'U',
   tip:'Vergleiche die drei Farben jeder Ecke mit den drei Mitten rundherum. Gelb darf noch zur Seite zeigen.'},
  {from:'Zwei gelbe Ecken zeigen nach rechts.',to:'Jede Seite hat jetzt nur noch eine Farbe.',check:'U',
   tip:'Dreh immer alle vier Züge einer Runde. Unten sieht es kurz wild aus. Das gehört dazu!'},
  {from:'Vorne rechts oben sitzt die weiße Ecke. Weiß zeigt zu dir.',to:'Unten ist alles weiß. Die Ecke sitzt vorne rechts.',check:'D',variant:'Weiß vorne',base:2,seq:"U R U' R'",
   tip:'Hier siehst du das weiße Feld von vorne. Beginne mit der oberen Reihe. Dann kommt die rechte Seite dran.'},
  {from:'Grün steht über Grün. Oben an der Kante siehst du Orange.',to:'Die grün-orange Kante sitzt jetzt links in der Mitte.',check:'F',variant:'Nach links',base:3,seq:"U' L' U L U F U' F'",
   tip:'Die orange Mitte ist in diesem Beispiel links. Die Kante soll dorthin. Beginne mit der oberen Reihe nach rechts.'}
 ];
 const bookOrder=[0,1,2,8,3,9,4,5,6,7];
 function build(start,moves,centers){
  let state=start;
  const grids=[FaceMap.fromBlocks(state,centers)];
  for(const m of moves){
   state=turn(state,m);
   grids.push(FaceMap.fromBlocks(state,centers));
  }
  return {moves,grids};
 }
 function lessonSheet(id){
  const info=entries[id],n=info.base??id;
  const moves=info.seq?parse(info.seq):courses[n];
  const start=info.seq?run(starts[n+1],reverse(moves)):starts[n];
  return {...build(start,moves),...info,id,n,title:lessons[n].title};
 }
 function personal(start,moves,centers,example){
  return {...build(start,moves,centers),custom:true,example,
   title:example?'Beispiel mit drei Zügen':'Alexanders Würfel',
   check:'U',from:'So sieht der Würfel vor dem ersten Zug aus.',
   to:'Alle sechs Seiten sind einfarbig.',
   tip:'Vergleiche nach jedem Zug die Farben mit dem nächsten Bild. Für einen Zug hinten schau direkt auf die blaue Mitte.'};
 }
 function groups(sheet){
  if(sheet.id===7)return [
   {start:0,end:8,label:'Erste Ecke · 2 Runden',hint:'Auch wenn Gelb schon oben ist, mach Zug 8 fertig.'},
   {start:8,end:9,label:'Nächste Ecke holen',hint:'Dreh nur die obere Reihe nach links.'},
   {start:9,end:25,label:'Zweite Ecke · 4 Runden',hint:'Mach alle vier Runden fertig, auch Zug 25.'},
   {start:25,end:26,label:'Zum Schluss',hint:'Oben einmal nach rechts. Jetzt passen die Seiten.'}
  ];
  return [{start:0,end:sheet.moves.length}];
 }
 function drawing(grid,move='',view='cube',x=0,y=0,size=100){
  const items=[],k=size/100;
  const pt=([a,b])=>[+(x+k*a).toFixed(2),+(y+k*b).toFixed(2)];
  const path=(commands,fill,stroke,sw)=>items.push({type:'path',
   d:commands.map(([op,...pairs])=>[op,...pairs.flatMap(pt)]),
   fill,stroke,sw:sw*k});
  function polygon(ps,fill,stroke,sw){
   path([...ps.map((p,i)=>[i?'L':'M',p]),['Z']],fill,stroke,sw);
  }
  const face=(colors,o,a,b)=>{
   const at=(u,v)=>[o[0]+u*a[0]+v*b[0],o[1]+u*a[1]+v*b[1]];
   polygon([at(0,0),at(3,0),at(3,3),at(0,3)],edge,edge,2.4);
   colors.forEach((f,i)=>{
    const l=i%3,t=Math.floor(i/3);
    polygon([at(l,t),at(l+1,t),at(l+1,t+1),at(l,t+1)],paint[f],edge,1.58);
   });
   return at;
  };
  if(view!=='cube'&&view!=='back'){
   face(grid[view],[5,5],[30,0],[0,30]);
   return items;
  }
  const back=move[0]==='B'||view==='back';
  // Bei der Rückansicht zeigt die bisher linke Seite nach rechts.
  face(back?grid.U.slice().reverse():grid.U,[31,3],[21,3.5],[-8.5,6.5]);
  face(back?grid.L:grid.R,[68.5,33],[8.5,-6.5],[0,21]);
  const at=face(back?grid.B:grid.F,[5.5,22.5],[21,3.5],[0,21]);
  if(!move)return items;
  const f=move[0],inv=move.endsWith("'");
  let stem,tip,base;
  if(f==='F'||f==='B'){
   const dir=inv?-1:1;
   const arc=a=>at(1.5+dir*1.03*Math.cos(a),1.5+1.03*Math.sin(a));
   const tan=(a,n)=>at(1.5+dir*1.03*(Math.cos(a)-n*Math.sin(a)),1.5+1.03*(Math.sin(a)+n*Math.cos(a)));
   const start=Math.PI*.80,span=Math.PI*1.18/3,bend=4/3*Math.tan(span/4);
   stem=[['M',arc(start)]];
   for(let i=0;i<3;i++){
    const a=start+span*i;
    stem.push(['C',tan(a,bend),tan(a+span,-bend),arc(a+span)]);
   }
   base=arc(start+3*span);tip=arc(start+3*span+.61);
  }else{
   const vertical=f==='L'||f==='R';
   const fixed=f==='R'||f==='D'?2.5:.5;
   const forward=(f==='L'||f==='D')!==inv;
   const line=t=>vertical?at(fixed,t):at(t,fixed);
   const p=line(forward?.32:2.68);
   base=line(forward?2.10:.9);tip=line(forward?2.74:.26);
   stem=[['M',p],['L',base]];
  }
  const dx=tip[0]-base[0],dy=tip[1]-base[1],norm=Math.hypot(dx,dy);
  const corners=[1,-1].map(s=>[base[0]-s*dy*8.15/norm,base[1]+s*dx*8.15/norm]);
  path(stem,null,white,10.6);polygon([tip,...corners],white,white,4.7);
  path(stem,null,arrow,6.3);polygon([tip,...corners],arrow,arrow,.65);
  return items;
 }
 function svg(grid,move='',view='cube'){
  const paths=drawing(grid,move,view).map(p=>'<path d="'+p.d.map(seg=>seg.join(' ')).join(' ')+'" fill="'+(p.fill||'none')+'" stroke="'+p.stroke+'" stroke-width="'+p.sw+'"/>').join('');
  return '<svg class="picCube" viewBox="0 0 100 100" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">'+paths+'</svg>';
 }
 return {lessonSheet,personal,bookOrder,entries,how,key,side,captions,paint,groups,drawing,svg,frontTip,backTip};
})();
