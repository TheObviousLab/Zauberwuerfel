/* A4, Portrait. Alle Würfel und Pfeile werden als Vektoren gedruckt. */
const GuidePrint=(()=>{
 'use strict';
 const G=Diagrams,W=595.28,H=841.89,L=32,R=W-L,M=W/2,A=R-L;
 const dark='#242042',ink='#454364',violet='#5a32c1',plum='#4b279e',mint='#0a755f',
  light='#f2effe',pale='#ecfaf5',line='#e0dfec',muted='#656280',white='#ffffff';
 const diagramName='Alexanders-Bildanleitung.pdf';
 // QR-Code zur Bildanleitung, erzeugt aus der öffentlichen Adresse im Fuß der Seite.
 const qr=[
  "111111100010100010110011001111111",
  "100000100111000101100110101000001",
  "101110101100001010110101101011101",
  "101110101110000000101000101011101",
  "101110101111111111111101001011101",
  "100000101011000001001010001000001",
  "111111101010101010101010101111111",
  "000000001010001010101100000000000",
  "101111100011011001000010101111100",
  "111011011110110001111001001101101",
  "000010101101111101001010010010110",
  "001001000000110001100111011011101",
  "011111101000001110000001110011001",
  "101011001011010100111001011000111",
  "000100101101111111000100111111110",
  "100111010001111100001111011101100",
  "000111110010110101000010110111001",
  "011010001011110010111101011101110",
  "100110100100011110100000010110110",
  "101111010011010110001110010111111",
  "001011111101001100110010110011011",
  "111111000111110111011001001001101",
  "100110110111101000100010110001110",
  "100010000010111010001111100001110",
  "101110111011111011010010111110010",
  "000000001111110011011110100010101",
  "111111100100010101001001101010100",
  "100000101100001101110101100011111",
  "101110101011001010000010111111011",
  "101110101100100100111100110010111",
  "101110101110001110001110001100000",
  "100000100000001100100111010011100",
  "111111101010000101011011110100010"
];
 function page(){
  const p=[];
  const text=(x,y,text,size=12,bold=false,color=dark,align='left')=>p.push({type:'text',x,y,text:String(text),size,bold,color,align});
  const rect=(x,y,w,h,r,fill,stroke,sw=.85)=>p.push({type:'rect',x,y,w,h,r,fill,stroke,sw});
  const dot=(cx,cy,r,fill,stroke,sw=1)=>p.push({type:'circle',cx,cy,r,fill,stroke,sw});
  const path=(d,stroke,sw=1,fill=null)=>p.push({type:'path',d,stroke,sw,fill});
  const rule=(y)=>path([['M',L,y],['L',R,y]],line,1);
  function block(x,y,content,maxw,size=12,weight=false,color=ink,lead=1.28){
   const lines=[];
   for(const word of content.split(' ')){
    const last=lines.at(-1),s=last+' '+word;
    if(last&&Paper.width(s,size,weight)<=maxw)lines[lines.length-1]=s;
    else lines.push(word);
   }
   lines.forEach((s,i)=>text(x,y+i*size*lead,s,size,weight,color));
   return lines.length;
  }
  const centered=(x,y,content,size,bold=true,color=dark)=>text(x,y,content,size,bold,color,'center');
  const fitText=(x,y,s,max,size,color=ink)=>centered(x,y,s,Math.min(size,size*max/Paper.width(s,size,true)),true,color);
  const cube=(g,m,view,x,y,size)=>p.push(...G.drawing(g,m,view,x,y,size));
  function forward(x,y,color=violet,d=1){
   path([['M',x-11*d,y],['L',x+10*d,y],['M',x+3*d,y-7*d],['L',x+10*d,y],['L',x+3*d,y+7*d]],color,2.7*d);
  }
  function tag(x,y,w,value,bg=light,fg=violet){
   rect(x,y,w,23,11,bg);
   centered(x+w/2,y+15,value,10.8,true,fg);
  }
  function header(label){
   cube(FaceMap.fromBlocks(solved()),'','cube',L,22,25);
   text(L+31,40,'Würfel',15,true,dark);
   text(L+31+Paper.width('Würfel',15,true),40,'helden',15,true,violet);
   text(L+136,39.4,'Alexanders Bildanleitung',11,false,muted);
   const tw=Paper.width(label,10.8,true)+28;
   tag(R-tw,22,tw,label);rule(58);
  }
  function title(s,rightLabel){
   text(L,94,s,26,true);
   if(rightLabel)text(R,92,rightLabel,12,true,violet,'right');
  }
  function footer(i,count){
   rule(795);
   text(L,813,'theobviouslab.github.io/Zauberwuerfel/#bilder',9.8,false,muted);
   text(R,813,'Seite '+i+' von '+count,10,true,ink,'right');
  }
  function topInfo(g){
   const out=g.grids.at(-1);
   const view=(g.custom||[3,9,5,6].includes(g.id))?'cube':g.check;
   const leftView=g.id===4?'U':'cube';
   rect(L,111,A,121,15,light);
   const pad=L+12;
   cube(g.grids[0],'',leftView,pad,125,94);
   text(L+118,141,leftView==='U'?'Start von oben':'Start',13,true,violet);
   block(L+118,161,g.from,124,11.8);
   dot(M,171.5,16,white);forward(M,171.5,violet,.83);
   cube(out,'',view,M+25,125,94);
   text(M+129,141,view==='D'?'Ziel von unten':view==='U'?'Ziel von oben':'Ziel',13,true,mint);
   block(M+129,161,g.to,125,11.8);
  }
  function stepCard(g,i,x,y,w,h,compact=false){
   const m=g.moves[i],back=m[0]==='B',twice=m.endsWith('2');
   const sz=compact?58:Math.min(w-21,h-(twice?54:47),129);
   rect(x,y,w,h,10,white,back?'#9ebee9':line);
   const nr=compact?9:10.7;
   dot(x+nr+7,y+nr+7,nr,back?'#1e59a5':violet);
   centered(x+nr+7,y+nr+7+(compact?3:3.7),i+1,compact?9.5:10.8,true,white);
   text(x+w-9,y+(compact?19:21),G.key(m),compact?10:11.5,true,muted,'right');
   const cy=compact?y+3:y+19+(h-47-sz)*.5+(twice?3.5:0);
   cube(g.grids[i],m,'cube',x+(w-sz)/2,cy,sz);
   if(twice){
    const x2=x+w/2,y2=y+15;
    dot(x2,y2,11,'#ffde68','#edb82b',.65);
    centered(x2,y2+3.8,'2×',11.5,true,dark);
   }
   fitText(x+w/2,y+h-(compact?7:11),G.captions[m],w-11,compact?10.2:11.5,back?'#164d8c':dark);
  }
  function row(g,start,end,y,h,cols){
   const gap=8,w=(A-(cols-1)*gap)/cols;
   for(let i=start;i<end;i++)stepCard(g,i,L+(i-start)*(w+gap),y,w,h);
  }
  function panel(y,grids,heading){
   text(L,y,heading,12.7,true);
   text(R,y,'Grün vorne · Gelb oben',10.4,true,muted,'right');
   const faces=['F','R','B','L','U','D'];
   faces.forEach((f,i)=>{
    const x=L+(i+.5)*A/6;
    cube(grids,'',f,x-28,y+8,56);
    centered(x,y+76,G.side[f],10.4,true,ink);
   });
  }
  function tip(words){
   rect(L,726,A,55,12,pale);
   text(L+14,748,'Kubis',12,true,mint);text(L+14,763,'Tipp',12,true,mint);
   path([['M',L+62,737],['L',L+62,770]],'#b2dfd1',1.2);
   const n=block(L+76,747.5,words,A-90,11.8,false,'#215549',1.3);
   if(n>2)throw Error('Tipp kürzen: '+words);
  }
  function lesson(g){
   header('Stufe '+(g.n+1)+' von 8');
   title(g.title,g.variant||'Beispiel');
   topInfo(g);
   const n=g.moves.length;
   text(L,263,'Deine '+n+' Züge',17,true);
   text(R,262,'Von links nach rechts lesen. Jedes Bild zeigt den Stand vor dem Zug.',10.4,false,ink,'right');
   if(n<=4){
    row(g,0,n,278,192,n);
    panel(500,g.grids[0],'Alle Seiten am Start');
   }else{
    row(g,0,n/2,278,151,n/2);
    row(g,n/2,n,438,151,n/2);
   }
   panel(621,g.grids[n],'So sieht es nach Zug '+n+' aus');
   tip(g.tip);
  }
  function last(g){
   header('Stufe 8 von 8');
   title(g.title,'26 Züge · 2 Ecken');
   text(L,116,'Grün bleibt vorne. Dreh immer alle vier Züge einer Zeile, auch wenn Gelb schon oben ist.',12.1,false,ink);
   const group=(y,s,t)=>{
    text(L,y,s,14.4,true,violet);text(R,y,t,10.6,true,ink,'right');
   };
   const bridge=(i,y,words)=>{
    rect(L,y,A,43,9,pale);dot(L+20,y+21.5,11,mint);centered(L+20,y+25,i+1,10.8,true,white);
    cube(g.grids[i],g.moves[i],'cube',L+42,y+2,39);
    text(L+96,y+25,G.captions[g.moves[i]],12,true,mint);
    text(L+218,y+25,words,11.1,false,ink);
    cube(g.grids[i+1],'','cube',R-51,y+2,39);
   };
   const round=(i,y)=>{
    const gap=7,w=(A-3*gap)/4;
    for(let j=0;j<4;j++)stepCard(g,i+j,L+j*(w+gap),y,w,79,true);
   };
   group(144,'1. Ecke · 2 Runden','Vorne rechts oben zeigt Gelb nach rechts.');
   round(0,153);round(4,237);
   bridge(8,322,'Jetzt ist die zweite Ecke vorne rechts oben.');
   group(389,'2. Ecke · 4 Runden','Unten sieht es kurz wild aus. Mach auch Zug 25.');
   for(let i=0;i<4;i++)round(9+4*i,399+84*i);
   bridge(25,737,'Geschafft, Alexander! Jede Seite hat eine Farbe.');
  }
  function legend(){
   header('Pfeile lesen');
   title('So geht’s, Alexander!');
   text(L,116,'Jede Stufe zeigt ein Beispiel. Die Nummern sagen dir, welches Bild als Nächstes dran ist.',12,false,ink);
   const model=G.lessonSheet(0);
   rect(L,135,A,137,15,light);
   cube(model.grids[0],'R','cube',L+13,145,91);
   forward(L+123,188);
   cube(model.grids[1],'','cube',L+145,145,91);
   centered(L+59,255,'Vor dem Zug',11.5,true,plum);centered(L+190,255,'Danach',11.5,true,mint);
   text(L+262,162,'Dreh die rechte Seite hoch.',15.2,true,dark);
   block(L+262,184,'Halte die grüne Mitte zu dir. Die gelbe Mitte bleibt oben. Folge dem Pfeil mit der rechten Reihe.',247,12.2,false,ink);
   block(L+262,240,'Vergleiche danach deinen Würfel mit dem nächsten Bild.',247,11.6,true,violet);
   text(L,304,'Die zwölf Grundzüge',17,true);
   text(R,303,'Ein Pfeil ist eine Vierteldrehung.',11,false,ink,'right');
   const mvs=['R',"R'",'L',"L'",'U',"U'",'D',"D'",'F',"F'",'B',"B'"];
   const w=(A-24)/4;
   const modelGrid=FaceMap.fromBlocks(solved());
   mvs.forEach((m,i)=>{
    const x=L+i%4*(w+8),y=318+110*Math.floor(i/4);
    rect(x,y,w,102,10,white,line);
    text(x+10,y+19,G.key(m),11.5,true,violet);
    cube(modelGrid,m,'cube',x+(w-74)/2,y+5,74);
    centered(x+w/2,y+92,G.captions[m],11.2,true);
   });
   dot(L+13,665,12,'#ffde68');centered(L+13,669,'2×',12,true);
   text(L+35,669,'Zweimal in Pfeilrichtung ergibt eine halbe Runde. Ein Strich am Buchstaben kehrt die Richtung um.',11,false,ink);
   text(L,693,'Hinten',11.8,true,violet);
   text(L+47,693,'Schau direkt auf Blau und lass Gelb oben. Danach zeigt Grün wieder zu dir.',11.4,false,ink);
   rect(L,712,A,69,12,pale);
   text(L+14,734,'Dein Würfel sieht anders aus?',13.2,true,mint);
   block(L+14,753,'Öffne „Mein Würfel“ auf der Lernseite. Zeig alle sechs Seiten. Dann bekommst du die passende Bildanleitung für deinen Würfel.',413,11.5,false,ink);
   rect(R-74,715,63,63,5,white);
   const s=1.54;
   qr.forEach((line,j)=>[...line].forEach((v,i)=>{if(v==='1')rect(R-42.5+(i-16.5)*s,746.5+(j-16.5)*s,s+.02,s+.02,0,dark)}));
  }
  function custom(g,start,end){
   header(g.example?'Mein Würfel · Beispiel':'Mein Würfel');
   title(g.title,'Züge '+(start+1)+' bis '+end+' von '+g.moves.length);
   const right=names[g.grids[0].R[4]];
   text(L,117,'Grün bleibt vorne, Gelb oben und '+right+' rechts. Dreh pro Bild eine Viertelrunde.',12,false,ink);
   const n=end-start;
   const rows=Math.ceil(n/4);
   const h=rows===3?140:rows===2?155:174;
   const y=rows===3?147:rows===2?261:258;
   for(let i=0;i<rows;i++){
    const s=start+i*4;
    row(g,s,Math.min(end,s+4),y+(h+9)*i,h,n<4?Math.max(n,2):4);
   }
   if(rows<3)panel(150,g.grids[start],'Vor Zug '+(start+1));
   if(rows===1)panel(476,g.grids[end],'Nach Zug '+end);
   if(rows!==1)panel(622,g.grids[end],'Nach Zug '+end);
   else{
    text(L,620,'Schau genau hin',16,true,violet);
    block(L,642,'Jedes Bild zeigt den Würfel vor dem Zug. Schau auf den Pfeil, mach die Bewegung nach und vergleiche die Farben mit dem nächsten Bild.',A,12.6);
   }
   tip(g.tip);
  }
  return {p,legend,lesson,last,custom,footer};
 }
 function pages(sheet){
  const list=[];
  const add=()=>{const t=page();list.push(t);return t};
  if(!sheet)add().legend();
  if(sheet?.custom){
   for(let i=0;i<sheet.moves.length;i+=12)add().custom(sheet,i,Math.min(i+12,sheet.moves.length));
  }else{
   for(const g of sheet?[sheet]:G.bookOrder.map(G.lessonSheet)){
    if(g.id===7)add().last(g);else add().lesson(g);
   }
  }
  list.forEach((t,i)=>t.footer(i+1,list.length));
  return list.map(t=>t.p);
 }
 const generate=sheet=>Paper.pdf(pages(sheet));
 return {pages,generate,diagramName};
})();
