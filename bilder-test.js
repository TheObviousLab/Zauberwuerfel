/* node bilder-test.js prüft nur. Mit --pdf wird danach die Druckfassung erstellt. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
for (const name of ['model','face-map','lessons','paper','diagram','print-guide']) {
  const filename = path.join(__dirname, name + '.js');
  vm.runInThisContext(fs.readFileSync(filename, 'utf8'), {filename});
}

const G = Diagrams;
const grid = FaceMap.fromBlocks;
function checkSteps(sheet, state, centers) {
  assert.equal(sheet.grids.length, sheet.moves.length + 1);
  assert.deepEqual(sheet.grids[0], grid(state, centers));
  for (const [i, move] of sheet.moves.entries()) {
    state = turn(state, move);
    assert.deepEqual(sheet.grids[i+1], grid(state, centers), sheet.title + ', Zug ' + (i+1));
  }
  return state;
}

// Die beiden Zusatzbeispiele beginnen anders und enden am selben Etappenziel.
assert.deepEqual([...G.bookOrder].sort((a,b) => a-b), [0,1,2,3,4,5,6,7,8,9]);
for (const id of G.bookOrder) {
  const sheet = G.lessonSheet(id);
  const target = starts[sheet.n+1] || solved();
  const start = id < 8 ? starts[id] : FaceMap.toBlocks(sheet.grids[0]);
  assert.deepEqual(grid(checkSteps(sheet, start)), grid(target));
  const parts = G.groups(sheet).map(({start,end}) => sheet.moves.slice(start,end).join(' '));
  const round = "R' D' R D";
  assert.deepEqual(parts, id === 7
    ? [[round,round].join(' '), 'U', Array(4).fill(round).join(' '), "U'"]
    : [sheet.moves.join(' ')]);
  assert.equal(GuidePrint.pages(sheet).length, 1);
}
assert.equal(G.lessonSheet(8).grids[0].F[2], 'D');
assert.equal(G.lessonSheet(9).grids[0].U[7], 'L');

// Bei geraden Pfeilen die Spitze, bei Kreispfeilen den Verlauf oben prüfen.
const sample = grid(starts[0]);
for (const f of Object.keys(faces)) for (const suffix of ['', "'", '2']) {
  const move = f + suffix;
  const drawing = G.drawing(sample, move);
  const stem = drawing.at(-2).d;
  const [,x,y] = stem[0], [,tx,ty] = drawing.at(-1).d[0];
  const sign = suffix === "'" ? -1 : 1;
  if (f === 'F' || f === 'B') {
    assert.equal(stem[1][0], 'C');
    assert.equal(Math.sign(tx-x), sign, move);
  } else if (f === 'R' || f === 'L') {
    assert.equal(Math.sign(ty-y), f === 'R' ? -sign : sign, move);
  } else {
    assert.equal(Math.sign(tx-x), f === 'U' ? -sign : sign, move);
  }
  const front = f === 'B' ? sample.B : sample.F;
  assert.deepEqual(drawing.slice(21,30).map(p=>p.fill), front.map(c=>G.paint[c]));
  assert.equal(G.captions[move].includes('2×'), suffix === '2');
  assert.doesNotMatch(G.svg(sample, move), /NaN|undefined|Infinity/);
}

// Ein eingelesener Würfel mit Orange rechts und zwei Seitenwechseln im Ausdruck.
const centers = {F:'F', B:'B', R:'L', L:'R', U:'U', D:'D'};
const moves = courses[7];
const own = G.personal(starts[7], moves, centers, false);
assert(matches(checkSteps(own, starts[7], centers)));
assert.equal(own.grids[0].R[4], 'L');
assert.equal(GuidePrint.pages(own).length, 3);

async function checkPdf(sheet, count) {
  const bytes = await GuidePrint.generate(sheet);
  const pdf = Buffer.from(bytes).toString('latin1');
  assert.match(pdf, /^%PDF-/);
  assert.equal(pdf.match(/\/Type \/Page\b/g).length, count);
  assert.match(pdf, /%%EOF\s*$/);
  return bytes;
}
async function main() {
  await checkPdf(own, 3);
  const book = await checkPdf(undefined, 11);
  console.log('10 Beispiele, 18 Pfeile, alle Zwischenstände, persönliche Züge und beide PDF-Fassungen geprüft.');
  if (process.argv.includes('--pdf')) fs.writeFileSync(path.join(__dirname, GuidePrint.diagramName), book);
}
main().catch(error => {console.error(error); process.exitCode = 1;});
