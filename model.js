/* Right-handed coordinates: x right, y up, z front. */
const faces = {R:[1,0,0], L:[-1,0,0], U:[0,1,0], D:[0,-1,0], F:[0,0,1], B:[0,0,-1]};
const names={R:"Rot",L:"Orange",F:"Grün",B:"Blau",U:"Gelb",D:"Weiß"};
const plus=(...vs)=>vs.reduce((a,b)=>a.map((v,i)=>v+b[i]));
const times=(p,k)=>p.map(v=>v*k);
const dot=(p,q)=>p.reduce((r,n,i)=>r+n*q[i],0);
const cross=(p,q)=>p.map((_,i)=>p[(i+1)%3]*q[(i+2)%3]-p[(i+2)%3]*q[(i+1)%3]);
function rot(p,axis,a){
 const c=Math.cos(a),s=Math.sin(a);
 return plus(times(p,c),times(cross(axis,p),s),times(axis,dot(p,axis)*(1-c)));
}
function solved(){
 let blocks=[];
 for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
   const p=[x,y,z]; if(!x&&!y&&!z) continue;
   let sides=Object.entries(faces).filter(([f,n])=>dot(n,p)===1).map(([f,n])=>({f,n}));
   blocks.push({p,sides});
 }
 return blocks;
}
function turn(blocks,m){
 const axis=faces[m[0]], a=angle(m);
 const change=v=>rot(v,axis,a).map(Math.round);
 return blocks.map(b=>dot(b.p,axis)===1?{p:change(b.p),sides:b.sides.map(s=>({f:s.f,n:change(s.n)}))}:b);
}
const angle=m=>(m.endsWith("'")?1:m.endsWith("2")?-2:-1)*Math.PI/2;
const invert=m=>m.endsWith('2')?m:m.length===2?m[0]:m+"'";
const reverse=seq=>seq.slice().reverse().map(invert);
const run=(start,seq)=>seq.reduce(turn,start);
const matches=(state)=>state.every(b=>b.sides.every(s=>dot(s.n,faces[s.f])===1));
const same=(a,b)=>a.every((v,i)=>dot(v.p,b[i].p)===dot(v.p,v.p)&&v.sides.every((s,j)=>dot(s.n,b[i].sides[j].n)===1));
const getSticker=(bs,p,n)=>bs.find(b=>p.every((e,i)=>e===b.p[i]))?.sides.find(s=>dot(n,s.n)===1)?.f;
const parse=s=>s.trim().split(/\s+/).filter(Boolean);
const finalDance="R' D' R D ";
const courses=[
"R F' L B'",
"F2 U R2 B2 U L2",
"R U R'",
"U R U' R' U' F' U F",
"F R U R' U' F'",
"R U R' U R U2 R' U",
"U R U' L' U R' U' L",
finalDance.repeat(2)+"U "+finalDance.repeat(4)+"U'"
].map(parse);
const starts=courses.map((_,i)=>run(solved(),reverse(courses.slice(i).flat())));
