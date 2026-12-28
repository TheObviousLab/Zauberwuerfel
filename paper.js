/* Vektor-PDF für die Bildanleitung. Maße in Punkten, Ursprung oben links.
   Die PDF-Standardschriften brauchen weder einen Download noch einen Server. */
(() => {
 'use strict';
 const title='Würfelhelden – Alexanders Bildanleitung';
 const pageHeight=841.89;
 const encoder=new TextEncoder();
 const ascii=s=>encoder.encode(s);
 // Laufweiten in Tausendstel Geviert für Helvetica und Helvetica-Bold,
 // in der Reihenfolge von WinAnsi ab dem Leerzeichen.
 const widths=[
  [
   278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,
   556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,
   1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,
   667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,
   333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,
   556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,761,
   556,0,222,556,333,1000,556,556,333,1000,667,333,1000,0,611,0,
   0,222,222,333,333,350,556,1000,333,1000,500,333,944,0,500,667,
   278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,
   400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,
   667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,
   722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,
   556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,
   556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500,
  ],
  [
   278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,
   556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,
   975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,
   667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,
   333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,
   611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,761,
   556,0,278,556,500,1000,556,556,333,1000,667,333,1000,0,611,0,
   0,278,278,500,500,350,556,1000,333,1000,556,333,944,0,500,667,
   278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,
   400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,
   722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,
   722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,
   556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,
   611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556,
  ],
 ];
 const extra='€\0‚ƒ„…†‡ˆ‰Š‹Œ\0Ž\0\0‘’“”•–—˜™š›œ\0žŸ';
 function codes(text){
  return Array.from(String(text).normalize('NFC'),ch=>{
   const n=ch.charCodeAt(0);
   if((n>=32&&n<=126)||(n>=160&&n<=255))return n;
   const i=extra.indexOf(ch);
   if(i>=0&&n)return i+128;
   if(/\s/u.test(ch))return 32;
   if(ch==='′')return 39;
   if(ch==='−')return 45;
   return 63;
  });
 }
 function width(text,size,bold=false){
  const w=widths[bold?1:0];
  return codes(text).reduce((sum,c)=>sum+w[c-32],0)*size/1000;
 }
 function literal(text){
  return '('+codes(text).map(c=>c>=127||c===40||c===41||c===92
   ?'\\'+c.toString(8).padStart(3,'0'):String.fromCharCode(c)).join('')+')';
 }
 function num(n){
  if(!Number.isFinite(n))throw Error('Ungültige Koordinate in der Bildanleitung.');
  return String(Math.round(n*1000)/1000);
 }
 function rgb(hex){
  if(!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(hex))throw Error('Ungültige Farbe: '+hex);
  let value=hex.slice(1);
  if(value.length===3)value=[...value].map(c=>c+c).join('');
  return value.match(/../g).map(c=>num(parseInt(c,16)/255)).join(' ');
 }
 const ops={M:'m',L:'l',C:'c',Z:'h'};
 function path(d){
  return d.map(([op,...args])=>{
   if(!Object.hasOwn(ops,op))throw Error('Unbekannter Pfadtyp: '+op);
   return [...args.map(num),ops[op]].join(' ');
  }).join(' ');
 }
 // Die Bézierkurven nähern die vier Viertelkreise an.
 function roundBox(x,y,w,h,r=0){
  r=Math.max(0,Math.min(w/2,h/2,r));
  if(!r)return [x,y,w,h].map(num).join(' ')+' re';
  const X=x+w,Y=y+h,k=r*(1-4*(Math.sqrt(2)-1)/3);
  return path([
   ['M',x+r,y],['L',X-r,y],['C',X-k,y,X,y+k,X,y+r],
   ['L',X,Y-r],['C',X,Y-k,X-k,Y,X-r,Y],
   ['L',x+r,Y],['C',x+k,Y,x,Y-k,x,Y-r],
   ['L',x,y+r],['C',x,y+k,x+k,y,x+r,y],['Z']
  ]);
 }
 function render(items){
  const lines=['1 0 0 -1 0 '+pageHeight+' cm 1 J 1 j'];
  let fill,stroke,sw;
  for(const item of items){
   const {type,x,y,w,h,r,cx,cy,text,size,bold,align}=item;
   const fg=type==='text'?(item.color||'#000'):item.fill;
   const paint=fg&&fg!=='none';
   if(paint&&fill!==fg){
    lines.push(rgb(fg)+' rg');fill=fg;
   }
   if(type==='text'){
    const left=x-(align==='right'?1:align==='center' ? 0.5 : 0)*width(text,size,bold);
    lines.push('BT /'+(bold?'B':'R')+' '+num(size)+' Tf 1 0 0 -1 '+num(left)+' '+num(y)+' Tm '+literal(text)+' Tj ET');
    continue;
   }
   const weight=item.sw??1;
   const draw=item.stroke&&item.stroke!=='none'&&weight>0;
   if(!paint&&!draw)continue;
   if(draw&&stroke!==item.stroke){
    lines.push(rgb(item.stroke)+' RG');stroke=item.stroke;
   }
   if(draw&&sw!==weight){
    lines.push(num(weight)+' w');sw=weight;
   }
   let shape;
   switch(type){
    case 'rect':shape=roundBox(x,y,w,h,r);break;
    case 'circle':shape=roundBox(cx-r,cy-r,2*r,2*r,r);break;
    case 'path':shape=path(item.d);break;
    default:throw Error('Unbekannte Zeichenart: '+type);
   }
   lines.push(shape+' '+(draw?(paint?'B':'S'):'f'));
  }
  return ascii(lines.join('\n')+'\n');
 }
 async function compress(raw){
  if(typeof CompressionStream!=='undefined'&&typeof Response!=='undefined'){
   try{
    const stream=new Response(raw).body.pipeThrough(new CompressionStream('deflate'));
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
    if(bytes.length<raw.length)return bytes;
   }catch{/* Ohne Komprimierung bleibt die PDF ebenfalls lesbar. */}
  }
  return raw;
 }
 async function pdf(pages){
  if(!pages.length)throw Error('Für die PDF fehlt eine Seite.');
  const parts=[],offsets=[0];
  let total=0;
  function append(data){
   const part=typeof data==='string'?ascii(data):data;
   parts.push(part);total+=part.length;
  }
  function object(id,body,bytes){
   offsets[id]=total;
   append(id+' 0 obj\n'+body+'\n');
   if(bytes){
    append('stream\n');append(bytes);append('\nendstream\n');
   }
   append('endobj\n');
  }
  append('%PDF-1.4\n%âãÏÓ\n');
  object(1,'<< /Type /Catalog /Pages 2 0 R >>');
  object(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(6+2*i)+' 0 R').join(' ')+'] /MediaBox [0 0 595.28 '+pageHeight+'] /Resources << /Font << /R 3 0 R /B 4 0 R >> >> >>');
  object(3,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  object(4,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  object(5,'<< /Title <FEFF'+[...title].map(c=>c.charCodeAt(0).toString(16).padStart(4,'0')).join('')+'> >>');
  for(const [i,page] of pages.entries()){
   const id=6+2*i;
   object(id,'<< /Type /Page /Parent 2 0 R /Contents '+(id+1)+' 0 R >>');
   const raw=render(page),data=await compress(raw);
   object(id+1,'<< /Length '+data.length+(data===raw?'':' /Filter /FlateDecode')+' >>',data);
  }
  const start=total;
  append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const offset of offsets.slice(1))append(String(offset).padStart(10,'0')+' 00000 n \n');
  append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R /Info 5 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
  const bytes=new Uint8Array(total);
  let pos=0;
  for(const part of parts){bytes.set(part,pos);pos+=part.length}
  return bytes;
 }
 globalThis.Paper=Object.freeze({width,pdf});
})();
