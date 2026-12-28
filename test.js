const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
for(const f of ['model','lessons'])vm.runInThisContext(fs.readFileSync(''+f+'.js','utf8'));
const sticker=(b,f)=>b.sides.find(s=>dot(s.n,faces[f])===1)?.f;
const good=b=>b.sides.every(s=>dot(s.n,faces[s.f])===1);
const whiteEdge=b=>b.sides.length===2&&b.sides.some(s=>s.f==='D');
const petals=s=>s.filter(b=>whiteEdge(b)&&sticker(b,'U')==='D').length;
const edge=b=>b.sides.length===2;
const topEdge=b=>edge(b)&&b.p[1]===1;
const place=b=>b.sides.every(s=>dot(b.p,faces[s.f])===1);
const checks=[
 s=>petals(s)===4,
 s=>s.filter(whiteEdge).every(good),
 s=>s.filter(b=>b.p[1]===-1).every(good),
 s=>s.filter(b=>b.p[1]!==1).every(good),
 s=>s.filter(topEdge).every(b=>sticker(b,'U')==='U'),
 s=>s.filter(edge).every(good),
 s=>s.every(place),
 matches];
assert.equal(courses.length,8);
for(let i=0;i<8;i++){
 const start=starts[i],goal=starts[i+1]||solved();
 assert(!checks[i](start));assert(checks[i](goal));
 assert(lessons[i].real.length&&goals[i]);
 let s=start;
 for(let [j,m] of courses[i].entries()){
   assert(moveWords[m]);
   s=turn(s,m);
   assert.equal(s.flatMap(b=>b.sides).length,54);
   if(i===0)assert.equal(petals(s),j+1);
   if(i===1)assert.equal(petals(s)+s.filter(b=>whiteEdge(b)&&good(b)).length,4);
 }
 assert(same(s,goal));assert(same(run(s,reverse(courses[i])),start));
 console.log('OK:',lessons[i].title,courses[i].length);
}
for (const m of Object.keys(faces)) {
 assert(matches(run(solved(),[m,m,m,m])));
 assert(same(run(solved(),[m,m]),turn(solved(),m+'2')));
}
for(let n=0;n<100;n++){
 const scramble=Array.from({length:35},()=>Object.keys(faces)[Math.floor(Math.random()*6)]+['',"'","2"][Math.floor(Math.random()*3)]);
 const state=run(solved(),scramble);
 assert(matches(run(state,reverse(scramble))));
}
console.log('Alle',courses.flat().length,'Züge und 100 zufällige Mischungen geprüft.');

