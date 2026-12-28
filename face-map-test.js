const vm = require('node:vm'), fs = require('node:fs'), assert = require('node:assert/strict');
for (const f of ['model','face-map']) vm.runInThisContext(fs.readFileSync(__dirname+'/'+f+'.js','utf8'));
const {toBlocks,fromBlocks,rotate,diagnose,fixOrientation}=FaceMap;
const one = move => fromBlocks(turn(solved(),move));
const blank = () => fromBlocks(solved());
const ok = {error:'',marks:[]};
const check = (g,...expected) => {
  const {error,marks}=diagnose(g);
  assert(error);
  for (const mark of expected) assert(marks.includes(mark), mark+' fehlt bei '+marks);
};
const swap = (g,a,b) => {
  [g[a[0]][a[1]],g[b[0]][b[1]]] = [g[b[0]][b[1]],g[a[0]][a[1]]];
  return g;
};
assert.deepEqual(rotate([0,1,2,3,4,5,6,7,8]),[6,3,0,7,4,1,8,5,2]);
const front = one('F'), right = one('R');
assert.equal(front.U.join(''),'UUUUUULLL');
assert.equal(front.R.join(''),'URRURRURR');
assert.equal(front.D.join(''),'RRRDDDDDD');
assert.equal(front.L.join(''),'LLDLLDLLD');
assert.equal(right.U.join(''),'UUFUUFUUF');
assert.equal(right.B.join(''),'UBBUBBUBB');
assert.equal(right.D.join(''),'DDBDDBDDB');
assert.equal(right.F.join(''),'FFDFFDFFD');
assert.equal(one('U').F.join(''),'RRRFFFFFF');
assert.deepEqual(toBlocks(blank()),solved());

const keys = Object.keys(faces);
let seed=52372;
const integer=n => ((seed=seed*16807%2147483647)%n);
for (let i=0; i<100; i++) {
  const colors=keys.slice(), centers=Object.fromEntries(keys.map(f => [f,colors.splice(integer(colors.length),1)[0]]));
  const scramble=Array.from({length:25},() => keys[integer(6)]+['',"'","2"][integer(3)]);
  const mixed=run(solved(),scramble);
  const grids=fromBlocks(mixed,centers);
  assert.deepEqual(diagnose(grids),ok);
  assert.deepEqual(fromBlocks(toBlocks(grids),centers),grids);
  assert(matches(run(toBlocks(grids),reverse(scramble))));
  const crooked=Object.fromEntries(keys.map(f => [f,Array(integer(4)).fill(0).reduce(rotate,grids[f])]));
  assert.deepEqual(fixOrientation(crooked,b => matches(run(b,reverse(scramble)))),grids);
}
let grids = blank();
grids.F[5]=null; check(grids,'F5');
grids=blank(); grids.F[4]='U'; check(grids,'F4','U4');
grids=blank(); grids.B[1]='D'; check(grids,'B1');
assert.equal(fixOrientation(grids,()=>true),null);
check(swap(blank(),'F1','D3'),'U7','F1');
check(swap(blank(),'F1','B7'),'F1','B7','U1','D1');
check(swap(blank(),'U8','R0'),'U8','R0','F2');
assert.equal(fixOrientation(blank(),()=>false),null);
let attempts=0;
assert.deepEqual(fixOrientation(blank(),b => {attempts++;return matches(b)}),blank());
assert.equal(attempts,1);
assert.deepEqual(fixOrientation({...right,U:rotate(right.U)},b => matches(turn(b,"R'"))),right);
assert.equal(fixOrientation(one('F2'),b => matches(turn(b,'F2')) || matches(turn(b,'B2'))),null);
console.log('Seiten, Drehrichtungen, 100 Mischungen, Farbfehler und mehrdeutige Bilder geprüft.');
