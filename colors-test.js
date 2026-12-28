'use strict';
const assert=require('node:assert/strict');
require('./colors.js');
const {sample,classify}=globalThis.CubeColors;
const palette={R:[215,35,48],L:[250,120,21],U:[241,220,15],F:[29,170,82],B:[35,100,214],D:[240,238,235]};
const other={R:[183,36,37],L:[255,89,6],U:[250,223,63],F:[87,190,43],B:[15,144,210],D:[235,236,237]};
const lights=[[1,1,1],[1,.91,.80],[.84,.93,1.05],[.91,1,.95],[1.09,.98,.90]];
const paint=(palette,l,m=1)=>Object.fromEntries(Object.entries(palette).map(([k,v])=>[k,v.map((c,i)=>Math.min(255,Math.round(c*l[i]*m)))]));
let seed=2304;
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function frame(size, pixel){
 const data=new Uint8ClampedArray(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const index=4*(y*size+x);
   data.set(pixel(3*x/size,3*y/size),index);
   data[index+3]=255;
 }
 return {width:size,height:size,data};
}
function scene(colors,layout,size){
 return frame(size,(x,y)=>{
   x+=.08*(y-1.5);
   y-=.055*(x-1.5);
   const i=Math.floor(x)+3*Math.floor(y);
   const dx=Math.abs(x-Math.floor(x)-.5),dy=Math.abs(y-Math.floor(y)-.5);
   if(Math.max(dx,dy)>.443)return [15,16,19];
   if(i===4 && dx<.208 && dy<.208)return [30,40,47];
   if((x%1-.34)**2+(y%1-.30)**2<.009)return [255,255,255];
   return colors[layout[i]]?.map(c=>c*(.82+.087*x)+16*random()-8)||[0,0,0];
 });
}
let fields=0;
for(const set of [palette,other])for(const lamp of lights){
 const centers=paint(set,lamp);
 for(const calibration of [{},{U:centers.U,F:centers.F},centers]){
   for(const brightness of [.48,.73,1]){
     for(const [layout,size] of [['UFBRDLULR',180],['DLFRUBLRF',97]]){
       const tiles=sample(scene(paint(set,lamp,brightness),layout,size));
       assert.equal(tiles.length,9);
       tiles.forEach(({rgb,quality},i)=>{
         const result=classify(rgb,calibration);
         const debug=JSON.stringify({lamp,layout,rgb,quality,i,result,calibration});
         assert.equal(result.color,layout[i],debug);
         assert(quality>.5 && quality<=1,debug);
         assert(result.confidence>=0 && result.confidence<=1,debug);
         fields++;
       });
     }
   }
 }
}
const calibrated={...palette, R:[214,68,24],L:[240,133,33]};
assert.equal(classify([214,68,24],calibrated).color,'R');
assert.equal(classify([240,133,33],calibrated).color,'L');
assert(classify([245,71,29]).confidence<.52);
for(const value of [[0,0,0],[24,12,10],[210,160,130]]){
 const patch=sample(frame(120,()=>value))[0];
 assert(patch.quality<.50);
 assert(classify(value).confidence<.52);
}
const chaos=sample(frame(120,()=>Array.from({length:3},()=>random()*255)));
assert(chaos.every(t=>t.quality<.30));
const glare=sample(frame(120,(x,y)=>x%1<.50?[255,255,255]:palette.B));
assert(glare.every(t=>t.quality<.50));
console.log(fields,'synthetische Farbfelder mit Aufdruck, Schatten, Lichtreflexen und Farbverschiebungen geprüft.');
