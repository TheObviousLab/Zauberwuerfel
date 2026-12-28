const vm = require('node:vm'), fs = require('node:fs'), assert = require('node:assert/strict');
for (const f of ['model','face-map','solver'])
  vm.runInThisContext(fs.readFileSync(__dirname+'/'+f+'.js','utf8'));

const {validate,solve} = CubeSolve;
const {toBlocks,fromBlocks} = FaceMap;
const options = Object.keys(faces).flatMap(f => [f,f+"'",f+'2']);
assert.deepEqual(solve(solved()), []);
for (const m of options) assert.deepEqual(solve(turn(solved(),m)),[invert(m)]);
for (const seq of ["R U R' U'",'R F L2 U2 B D2', 'D2 R2 U2 F2 B2 L2']) {
  const moves = parse(seq);
  assert(solve(run(solved(),moves)).length <= moves.length);
}

// Die Anzahl der Farben stimmt auch bei diesen mechanisch unmöglichen Würfeln.
function invalid(coords, expected) {
  const g = fromBlocks(solved());
  const colors = coords.map(([f,i]) => g[f][i]);
  coords.forEach(([f,i],j) => {g[f][i]=colors[(j+1)%coords.length];});
  const blocks = toBlocks(g);
  assert.match(validate(blocks),expected);
  assert.throws(() => solve(blocks),expected);
}
invalid(['U7','F1'], /Kante wirkt verdreht/);
invalid(['U8','F2','R0'], /Ecke wirkt verdreht/);
invalid(['U8','F2'], /Ecke nicht zusammen/);
invalid(['F1','R1'], /Steine wirken vertauscht/);
invalid(['F1','B7'], /Kante ist doppelt/);
assert(validate(solved().slice(1)));
assert(validate(null));
const bad=solved();
bad[0].sides[0].f='?';
assert(validate(bad));

// Mit neuer Farbanordnung und beliebiger Reihenfolge der Steine einlesen.
let seed=59135;
function random(n) { seed=(seed*48271)%2147483647; return seed%n; }
const tests = [
  parse("U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2"),
  parse('L2 R2 B2 D2 U2 F2 R2 D2 U R2 D B2 U L2 U F2'),
  ...Array.from({length:100},() => Array.from({length:40},() => options[random(18)]))
];
for (const scramble of tests) {
  const original=run(solved(),scramble);
  const colors=Object.keys(faces);
  const centers=Object.fromEntries(Object.keys(faces).map(f => [f,colors.splice(random(colors.length),1)[0]]));
  const scan=toBlocks(fromBlocks(original,centers)).reverse();
  for (const b of scan) b.sides.reverse();
  const copy=JSON.stringify(scan);
  assert.equal(validate(scan),null);
  const solution=solve(scan);
  assert(solution.every(m => options.includes(m)));
  assert(matches(run(original,solution)));
  assert.equal(JSON.stringify(scan),copy);
}
console.log('18 einzelne Drehungen, kurze Folgen, unmögliche Würfel und',tests.length,'Mischungen geprüft.');
