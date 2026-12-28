const canvas=document.querySelector('#cube'),ctx=canvas.getContext("2d");
const palettes={
 U:['#fff368','#ffdc1b','#ffbc0a'],D:['#fff','#f9fcff','#dfe7fb'],
 R:['#ff6c6d','#ff414b','#e51d39'],L:['#ffb145','#ff861e','#ff620d'],
 F:['#56edaa','#18d783','#00b76a'],B:['#54baff','#2489ff','#1858e9']
};
const X=faces.R,Y=faces.U,Z=faces.F, axes=Object.values(faces);
const standard=[.606,.493];
let [yaw,pitch]=standard, width=0,height=0,unit=1, right,up,eye,cx,cy, visible=[], activeTurn=null, viewJob=0;
let targetState=null, state=starts[0], hint='R', anim=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(){
 let dims=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2.4);
 width=dims.width;height=dims.height;
 if(!width||!height)return;
 canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 unit=Math.min(width*.159,height*.149);
 cx=width/2;cy=height*.451;
 draw();
}
function project(v) {
 let k=unit*16/(16-dot(v,eye));
 return [cx+dot(v,right)*k,cy-dot(v,up)*k];
}
function rounded(q,r){
 const path=new Path2D();
 for(let i=0;i<4;i++){
   const p=q[i], a=q[(i+3)%4], b=q[(i+1)%4];
   const start=[p[0]+(a[0]-p[0])*r,p[1]+(a[1]-p[1])*r];
   if(!i)path.moveTo(...start);else path.lineTo(...start);
   path.quadraticCurveTo(...p,p[0]+(b[0]-p[0])*r,p[1]+(b[1]-p[1])*r);
 }
 path.closePath();return path;
}
function quad(p,u,v,size){
 let a=times(u,size),b=times(v,size),aa=times(a,-1),bb=times(b,-1);
 return [plus(p,aa,b),plus(p,a,b),plus(p,a,bb),plus(p,aa,bb)].map(project);
}
function gradient(q,stops){
 let top=Math.min(...q.map(p=>p[1])),bot=Math.max(...q.map(p=>p[1]));
 let x=Math.min(...q.map(p=>p[0])),x2=Math.max(...q.map(p=>p[0]));
 let g=ctx.createLinearGradient(x+.2*(x2-x),top,x+.52*(x2-x),bot);
 stops.forEach(([a,b])=>g.addColorStop(a,b)); return g;
}
function draw(){
 if(!width||!height)return;
 ctx.clearRect(0,0,width,height);
 const sy=Math.sin(yaw),cyaw=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
 eye=[sy*cp,sp,cyaw*cp];right=[cyaw,0,-sy];up=cross(eye,right);
 const moving=activeTurn, pieces=[];
 for(const b of (targetState||state)){
   const rotating=moving&&dot(b.p,moving.axis)===1;
   const tr=v=>rotating?rot(v,moving.axis,moving.a):v;
   const p=tr(b.p);
   const sides=[];
   for(const a of axes){
     const n=tr(a);
     let c=plus(p,times(n,.496)), visibleSide=dot(n,eye)-dot(c,n)/16;
     if(visibleSide<.001)continue;
     let v0=a[1]?times(Z,-a[1]):Y, u=tr(cross(v0,a)),v=tr(v0);
     let s=b.sides.find(s=>dot(a,s.n)>.99);
     sides.push({c,u,v,n,f:s?.f,depth:dot(c,eye),p});
   }
   pieces.push({depth:dot(p,eye)-dot(p,p)/32,sides:sides.sort((a,b)=>a.depth-b.depth),rotating});
 }
 pieces.sort((a,b)=>{
   if(moving&&!!a.rotating!==!!b.rotating){
    let front=dot(moving.axis,eye)>.03125;
    return front===!!a.rotating?1:-1;
   }return a.depth-b.depth;
 });
 visible=[];
 ctx.lineJoin="round";
 for(const piece of pieces){
   for(const side of piece.sides){
     const {c,u,v,n,f}=side;
     const q=quad(c,u,v,.5);
     let outline=rounded(q,.092);
     ctx.lineWidth=unit*.029;ctx.strokeStyle='#14152c';ctx.stroke(outline);
     ctx.fillStyle=gradient(q,[[0,'#38394e'],[.2,'#26273e'],[1,'#141529']]);ctx.fill(outline);
     if(!f)continue;
     const co=quad(plus(c,times(n,.006)),u,v,.448);
     const tile=rounded(co,.14);
     const [light,mid,dark]=palettes[f];
     ctx.fillStyle=gradient(co,[[0,light],[.13,mid],[.65,mid],[1,dark]]);
     ctx.fill(tile);
     ctx.lineWidth=unit*.01;ctx.strokeStyle='rgba(0,0,30,.19)';ctx.stroke(tile);
     ctx.save();ctx.clip(tile);
     ctx.lineWidth=unit*.045;
     ctx.strokeStyle=gradient(co,[[0,'rgba(255,255,255,.62)'],[.36,'rgba(255,255,255,.1)'],[.7,'rgba(50,20,20,.02)'],[1,'rgba(42,8,50,.15)']]);
     ctx.stroke(tile);
     ctx.fillStyle=gradient(co,[[0,'rgba(255,255,255,.095)'],[.7,'rgba(255,255,255,0)']]);ctx.fill(tile);
     ctx.restore(); visible.push({...side,q});
   }
 }
 if(!moving&&hint&&!targetState)drawHint(hint);
}
function drawHint(m){
 const axis=faces[m[0]], z=dot(eye,axis);
 if(z<-.12)return;
 let v=plus(eye,times(axis,-z));let norm=Math.hypot(...v);
 if(norm<.0001)v=m[0]==='U'||m[0]==='D'?Z:Y;else v=times(v,1/norm);
 const center=times(axis,1.52),sgn=m.endsWith("'")?1:-1;
 // Place the arc just outside the active face so all stickers stay visible.
 const point=a=>project(plus(center,rot(times(v,1.94),axis,sgn*a)));
 const path=new Path2D(), limit=.70;
 path.moveTo(...point(-limit));
 for(let k=1;k<=36;k++)path.lineTo(...point(-limit+2*limit*k/36));
 const end=point(limit),after=point(limit+.02);
 const theta=Math.atan2(after[1]-end[1],after[0]-end[0]);
 ctx.save();ctx.translate(...end);ctx.rotate(theta);
 const tip=new Path2D();tip.moveTo(-.12*unit,-.21*unit);tip.lineTo(.255*unit,0);tip.lineTo(-.12*unit,.21*unit);tip.closePath();
 ctx.restore();
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 for(const [color,w] of [['#46318b65',.27],['#fff',.245],['#7948f6',.134]]){
   ctx.strokeStyle=color;ctx.fillStyle=color;
   ctx.lineWidth=unit*w;ctx.stroke(path);
   ctx.save();ctx.translate(...end);ctx.rotate(theta);
   ctx.lineWidth=unit*(w-.065);ctx.fill(tip);ctx.stroke(tip);ctx.restore();
 }
 ctx.restore();
}
function hit(x,y){
 for(let f of visible.slice().reverse()){
   let dirs=f.q.map(([a,b],i)=>{let [c,d]=f.q[(i+1)%4];return (x-a)*(d-b)-(y-b)*(c-a)});
   if(dirs.every(e=>e<=0)||dirs.every(e=>e>=0))return f;
 }
}
function gesture(face,dx,dy){
 const o=project(face.c);
 let opts=[face.u,face.v].map(v=>{
    let p=project(plus(face.c,v));return [p[0]-o[0],p[1]-o[1]];
 });
 const [[a,b],[c,d]]=opts;
 let det=a*d-b*c;
 if(Math.abs(det)<.01)return;
 let x=(dx*d-dy*c)/det,y=(dy*a-dx*b)/det;
 const motion=Math.abs(x)>Math.abs(y)?times(face.u,Math.sign(x)):times(face.v,Math.sign(y));
 const axis=cross(face.n,motion), layer=dot(axis,face.p);
 if(Math.abs(layer)<.5)return;
 const side=Object.keys(faces).find(k=>dot(faces[k],axis)*layer>.9);
 if(side)return side+(layer>0?"'":"");
}
function tween(ms,fn){
 return new Promise(resolve=>{
   let time=performance.now();
   function step(t){
     let a=reduce?1:Math.min(1,Math.max(0,(t-time)/ms));
     if(fn(.5-.5*Math.cos(Math.PI*a))===false||a===1)resolve();else requestAnimationFrame(step);
   }requestAnimationFrame(step);
 });
}
function lookAt(target,ms=380){
 let job=++viewJob, a=yaw, b=pitch;
 const dy=Math.atan2(Math.sin(target[0]-a),Math.cos(target[0]-a));
 return tween(ms,k=>{if(job!==viewJob)return false; yaw=a+dy*k;pitch=b+(target[1]-b)*k;draw()});
}
function focusFor(m){
 return ({L:[-.72,.49],B:[2.56,.5],D:[.55,-.4],F:[.45,.49],R:standard,U:standard})[m?.[0]]||standard;
}
function spin(move,ms){
 return tween(ms,k=>{ activeTurn={axis:faces[move[0]],a:angle(move)*k};draw() }).then(()=>{activeTurn=null;state=turn(state,move);draw()});
}
function spinView(dx,dy){
 ++viewJob;yaw-=dx;pitch=Math.max(-1.5,Math.min(1.5,pitch+dy));draw();
}
