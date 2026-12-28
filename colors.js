// Kameraauswertung ohne Bildspeicher. Die Buchstaben entsprechen den Farben in model.js.
(() => {
 'use strict';
 const ramp = (a, b, x) => Math.min(1, Math.max(0, (x-a)/(b-a)));
 const arc = (a,b) => Math.abs((a-b+540)%360-180);
 function hsv([r,g,b]){
   const v=Math.max(r,g,b), d=v-Math.min(r,g,b);
   const h=d===0 ? 0 : v===r ? (g-b)/d : v===g ? 2+(b-r)/d : 4+(r-g)/d;
   return {h:(360+60*h)%360, s:v ? d/v : 0, v};
 }

 // Gedämpftes Rotorange kann z. B. auch ein Finger vor dem Würfel sein.
 function uncertainOrange({h,s,v}){
   return h>=5 && h<=36 && s>.24 && (s<.59 || (s<.74 && v<105));
 }

 function patch({data,width,height},col,row){
   const points=[], channels=[[],[],[]];
   let total=0;
   // Ein Randstreifen bleibt frei. Die Mitte kann einen Aufdruck tragen.
   for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){
     if(row===1 && col===1 && Math.abs(i)<5 && Math.abs(j)<5)continue;
     total++;
     const x=Math.floor((col+.5+i*.044)*width/3);
     const y=Math.floor((row+.5+j*.044)*height/3);
     const p=4*(y*width+x);
     const r=data[p],g=data[p+1],b=data[p+2],v=Math.max(r,g,b);
     if(data[p+3]<128 || v<24)continue;
     points.push([r,g,b,v]);
     channels[0].push(r); channels[1].push(g); channels[2].push(b);
   }
   if(!points.length)return {rgb:[0,0,0],quality:0};
   const median=channels.map(c=>c.sort((a,b)=>a-b)[c.length>>1]);
   const peak=Math.max(...median);
   // Nur ähnliche Farben mitteln, damit Glanzflecken und Fugen wenig Einfluss haben.
   let mass=0, clipped=0;
   const sum=[0,0,0];
   for(const p of points){
     const v=p[3];
     const delta=Math.max(...median.map((m,i)=>Math.abs(p[i]/v-m/peak)));
     const w=(1-ramp(.075,.24,delta))*(1-ramp(.18,.58,Math.abs(v/peak-1)));
     for(let i=0;i<3;i++)sum[i]+=w*p[i];
     mass+=w;
     if(Math.min(p[0],p[1],p[2])>=251)clipped++;
   }
   const rgb=mass ? sum.map(v=>Math.round(v/mass)) : median;
   const tone=hsv(rgb);
   const uniform=ramp(.36,.92,mass/total);
   const light=ramp(25,80,tone.v)*(1-.36*clipped/total);
   return {rgb,quality:uniform*light*(uncertainOrange(tone) ? .36 : 1)};
 }
 function sample(imageData){
   return Array.from({length:9},(_,i)=>patch(imageData,i%3,Math.floor(i/3)));
 }

 // Typische Farbtöne, nicht Helligkeiten. Mit den eingelesenen Mitten lässt
 // sich insbesondere der Abstand zwischen Rot und Orange genauer abschätzen.
 const hues={R:357,L:26,U:57,F:130,B:221};
 function classify(rgb,centers={}){
   const white=centers.D;
   const balance=white && Math.min(...white)>38 && Math.min(...white)>.52*Math.max(...white);
   const avg=balance ? (white[0]+white[1]+white[2])/3 : 1;
   const gain=balance ? white.map(v=>Math.min(1.28,Math.max(.78,avg/v))) : [1,1,1];
   const adjusted=values=>hsv(gain.map((g,i)=>g*values[i]));
   const t=adjusted(rgb), whites=balance ? adjusted(white).s : .10;
   const limit=.27+Math.min(.10,.70*whites);
   const light=ramp(16,71,Math.max(...rgb));
   if(t.s<=limit){
     return {color:'D',confidence:light*(.24+.76*ramp(0,.18,limit-t.s))};
   }
   const scores=[];
   for(const [color,fallback] of Object.entries(hues)){
     const ref=centers[color] && adjusted(centers[color]);
     // Ausreißer einer noch nicht bestätigten Aufnahme nicht übernehmen.
     const calibrated=ref && ref.v>=35 && ref.s>.30 && arc(ref.h,fallback)<(color==='F'||color==='B'?55:32);
     const hue=calibrated ? ref.h : fallback;
     const delta=arc(t.h,hue);
     const cost=calibrated ? Math.hypot(delta,12*(t.s-ref.s),4*Math.log(t.v/ref.v)) : delta;
     scores.push({color,cost,hue,delta});
   }
   scores.sort((a,b)=>a.cost-b.cost);
   const [first,second]=scores;
   const separation=Math.min(32,Math.max(7,.58*arc(first.hue,second.hue)));
   const margin=.18+.82*ramp(0,separation,second.cost-first.cost);
   const saturation=.24+.76*ramp(0,.27,t.s-limit);
   const fit=1-.86*ramp(26,60,first.delta);
   const confidence=light*Math.min(margin,saturation,fit,uncertainOrange(t) ? .36 : 1);
   return {color:first.color,confidence};
 }
 globalThis.CubeColors={sample,classify};
})();
