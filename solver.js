/* Lokaler Löser für 3×3-Würfel. Benötigt nur model.js.
   Die Farben sind durch ihre jeweilige Mitte (U, D, F, B, R, L) benannt. */
(() => {
  'use strict';
  const corners = ['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'];
  const edges = ['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
  const directions = 'UDFBRL';
  const moves = [...directions].flatMap(f => [f, f + "'", f + '2']);
  const all = moves.map((_, i) => i);
  const restricted = all.filter(i => i < 6 || i % 3 === 2);
  const key = v => (v[0]+1)*9 + (v[1]+1)*3 + (v[2]+1);
  const normal = new Map(Object.entries(faces).map(([f,v]) => [key(v), f]));
  const position = s => key(plus(...[...s].map(f => faces[f])));
  const slot = [...corners, ...edges, ...directions].map(s => [position(s), s]);
  const vector = v => v && v.length === 3 && v.every(i => i === 0 || i === 1 || i === -1);
  function parity(p) {
    let v = 0;
    for (let i=0; i<p.length; i++) for (let j=0; j<i; j++) v ^= p[j] > p[i];
    return v;
  }
  function check(ok, message) {
    if (!ok) throw new Error(message || 'Es fehlen Felder. Zeig mir noch mal alle sechs Seiten.');
  }
  // An jeder Ecke lesen wir die drei Farben in derselben Umlaufrichtung.
  // Nur zyklische Drehungen sind möglich, keine Spiegelungen.
  function decode(blocks) {
    check(Array.isArray(blocks) && blocks.length === 26);
    const cells = [], count = Object.fromEntries([...directions].map(f => [f, 0]));
    for (const b of blocks) {
      check(b && vector(b.p) && !cells[key(b.p)] && Array.isArray(b.sides));
      const cell = cells[key(b.p)] = {};
      for (const s of b.sides) {
        check(s && vector(s.n) && typeof s.f==='string' && s.f.length===1 && directions.includes(s.f));
        const f = normal.get(key(s.n));
        check(f && dot(b.p,s.n) === 1 && !cell[f]);
        cell[f] = s.f;
        count[s.f]++;
      }
    }
    const labels = slot.map(([p,s]) => [...s].map(f => {
      check(cells[p]?.[f]);
      return cells[p][f];
    }).join(''));
    check(labels.slice(20).join('') === directions, 'Prüfe die sechs Mitten. Jede braucht eine andere Farbe.');
    check(Object.values(count).every(n => n === 9), 'Jede Farbe kommt neunmal vor. Prüfe bitte die Farben.');
    function read(start, pieces, label) {
      const perm = [], ori = [];
      for (const s of labels.slice(start, start + pieces.length)) {
        const i = pieces.findIndex(x => (s+s).includes(x));
        check(i >= 0, 'Diese Farben passen an einer ' + label + ' nicht zusammen. Prüfe die Farben und wie herum du die Seiten hältst.');
        check(!perm.includes(i), 'Eine ' + label + ' ist doppelt. Prüfe die Farben und die Richtung der Seiten.');
        perm.push(i);
        ori.push(s.indexOf(pieces[i][0]));
      }
      return [perm,ori];
    }
    const [cp,co] = read(0,corners,'Ecke');
    const [ep,eo] = read(8,edges,'Kante');
    check(co.reduce((a,b) => a+b) % 3 === 0, 'Eine Ecke wirkt verdreht. Prüfe die Farben an den Ecken.');
    check(eo.reduce((a,b) => a+b) % 2 === 0, 'Eine Kante wirkt verdreht. Prüfe die Farben an den Kanten.');
    check(parity(cp) === parity(ep), 'Zwei Steine wirken vertauscht. Prüfe, ob jede Seite richtig herum liegt.');
    return {cp,ep,co,eo};
  }
  function validate(blocks) {
    try { decode(blocks); return null; }
    catch (e) { return e.message; }
  }

  // Alle Zugtabellen stammen direkt aus dem Modell der 3D-Ansicht.
  let deltas, shortPaths, tables;
  function apply(a,b) {
    return {
      cp:b.cp.map(i => a.cp[i]), ep:b.ep.map(i => a.ep[i]),
      co:b.cp.map((i,j) => (a.co[i]+b.co[j])%3),
      eo:b.ep.map((i,j) => a.eo[i]^b.eo[j])
    };
  }
  function signature(s) {
    return String.fromCharCode(...s.cp,...s.ep,...s.co,...s.eo);
  }
  // Züge auf derselben Seite lassen sich zusammenfassen. Gegenseiten
  // dürfen in beliebiger Reihenfolge gedreht werden, wir wählen nur eine.
  const options = ids => Array.from({length:7}, (_,last) =>
    ids.map((m,i) => i).filter(i => {
      const face = Math.floor(ids[i]/3);
      return face !== last && !(face % 2 === 0 && last === face+1);
    })
  );
  const firstOptions = options(all), secondOptions = options(restricted);
  function nearby(input) {
    // Bis sechs Züge genügen zwei kleine Suchen von je drei Zügen.
    function walk(s,n,last,path,visit) {
      if (!n) return visit(signature(s), path);
      for (const m of firstOptions[last]) {
        path.push(m);
        const result = walk(apply(s,deltas[m]), n-1, Math.floor(m/3),path,visit);
        path.pop();
        if (result) return result;
      }
    }
    if (!shortPaths) {
      shortPaths = new Map();
      const home = decode(solved());
      for (let d=0; d<=3; d++) walk(home,d,6,[],(k,p) => {
        if (!shortPaths.has(k)) shortPaths.set(k, reverse(p.map(i => moves[i])));
      });
    }
    for (let d=0; d<=3; d++) {
      const found = walk(input,d,6,[],(k,p) => {
        const end = shortPaths.get(k);
        if (end) return p.map(i => moves[i]).concat(end);
      });
      if (found) return found;
    }
  }

  // Erster Abschnitt: Alle Steine ausrichten und die vier Kanten der
  // mittleren Ebene dorthin bringen. Die letzte Orientierung folgt aus
  // der Summe der anderen, also speichern wir nur 7 bzw. 11 Stellen.
  function number(a,base) {
    let n=0;
    for (let i=0; i<a.length-1; i++) n = n*base+a[i];
    return n;
  }
  function orientationTable(n,base,perm,ori) {
    const size = base**(n-1), table = new Uint16Array(size * 18);
    const a = new Uint8Array(n);
    for (let id=0; id<size; id++) {
      let x=id,sum=0;
      for (let i=n-2; i>=0; i--) {
        a[i]=x%base; sum+=a[i]; x=Math.floor(x/base);
      }
      a[n-1]=(base-sum%base)%base;
      for (let m=0; m<18; m++) {
        const p=deltas[m][perm], o=deltas[m][ori];
        let k=0;
        for (let i=0; i<n-1; i++) k=k*base+(a[p[i]]+o[i])%base;
        table[id*18+m]=k;
      }
    }
    return table;
  }
  const bits = new Uint8Array(4096);
  for (let i=1; i<4096; i++) bits[i]=bits[i>>1]+(i&1);
  const sliceID = new Uint16Array(4096);
  function sliceTable() {
    const table = new Uint16Array(495*18);
    let next=0;
    for (let i=4095; i>=0; i--) if (bits[i]===4) sliceID[i]=next++;
    for (let mask=0; mask<4096; mask++) if (bits[mask]===4) {
      for (let m=0; m<18; m++) {
        const p=deltas[m].ep;
        let v=0;
        for (let i=0; i<12; i++) v |= ((mask>>p[i])&1)<<i;
        table[sliceID[mask]*18+m]=sliceID[v];
      }
    }
    return table;
  }
  // Zweiter Abschnitt: U und D sowie halbe Drehungen der anderen Seiten
  // erhalten die Ausrichtung. Nur noch drei Reihenfolgen sind zu lösen.
  function rank(a,offset,n) {
    let r=0,seen=0;
    for (let i=0; i<n-1; i++) {
      const v=a[offset+i]-offset, bit=1<<v;
      r=r*(n-i)+v-bits[seen & (bit-1)];
      seen |= bit;
    }
    return r;
  }
  function permutationTable(perm,offset,n) {
    const size=n===4 ? 24 : 40320, table=new Uint16Array(size*10);
    const current=new Uint8Array(12), result=new Uint8Array(12);
    const maps=restricted.map(m => deltas[m][perm]);
    for (let id=0; id<size; id++) {
      let x=id;
      for (let i=n-1; i>=0; i--) {
        current[i+offset]=offset+x%(n-i);
        x=Math.floor(x/(n-i));
        for (let j=i+1; j<n; j++) if (current[j+offset]>=current[i+offset]) current[j+offset]++;
      }
      for (let m=0; m<10; m++) {
        const p=maps[m];
        for (let j=offset; j<offset+n; j++) result[j]=current[p[j]];
        table[id*10+m]=rank(result,offset,n);
      }
    }
    return table;
  }

  function prepare() {
    // Breitensuche ab dem Ziel: Jede Teilaufgabe liefert eine Untergrenze.
    // Eine gemeinsame Warteschlange hält den Speicherbedarf klein.
    const queue = new Uint32Array(2187*495);
    function distances(A,B,k) {
      const nb=B.length/k, size=(A.length/k)*nb;
      const d=new Uint8Array(size).fill(255);
      d[0]=0; queue[0]=0;
      let end=1;
      for (let i=0; i<end && end<size; i++) {
        const s=queue[i], next=d[s]+1;
        const a=Math.floor(s/nb)*k, b=(s%nb)*k;
        for (let m=0; m<k; m++) {
          const t=A[a+m]*nb+B[b+m];
          if (d[t]===255) { d[t]=next; queue[end++]=t; }
        }
      }
      return d;
    }
    const twist=orientationTable(8,3,'cp','co'), flip=orientationTable(12,2,'ep','eo'), slice=sliceTable();
    const corner=permutationTable('cp',0,8), edge=permutationTable('ep',0,8), middle=permutationTable('ep',8,4);
    return {twist,flip,slice,corner,edge,middle,
      dTwist:distances(twist,slice,18), dFlip:distances(flip,slice,18),
      dCorner:distances(corner,middle,10), dEdge:distances(edge,middle,10)};
  }
  function search(input) {
    tables ??= prepare();
    const {twist,flip,slice,corner,edge,middle,dTwist,dFlip,dCorner,dEdge}=tables;
    const path=[];
    let attempts=0, fallback;
    function phase2(a,b,c,left,last) {
      if (!left) return a===0 && b===0 && c===0;
      for (const i of secondOptions[last]) {
        const z=middle[c*10+i], x=corner[a*10+i];
        if (dCorner[x*24+z]>=left) continue;
        const y=edge[b*10+i];
        if (dEdge[y*24+z]>=left) continue;
        const m=restricted[i];
        path.push(m);
        if (phase2(x,y,z,left-1,Math.floor(m/3))) return true;
        path.pop();
      }
      return false;
    }
    function finish(full=false) {
      fallback ??= path.slice();
      const s=path.reduce((p,i) => apply(p,deltas[i]), input);
      const a=rank(s.cp,0,8), b=rank(s.ep,0,8), c=rank(s.ep,8,4);
      const h=Math.max(dCorner[a*24+c],dEdge[b*24+c]);
      // Mehrere kurze Fortsetzungen probieren, bevor die volle Tiefe nötig ist.
      const limit=path.length && !full ? Math.min(18,13+Math.floor(attempts++/16)) : 18;
      for (let n=h; n<=limit; n++) if (phase2(a,b,c,n,6)) return true;
      return false;
    }
    function phase1(a,b,c,left,last) {
      if (!left) return finish();
      for (const m of firstOptions[last]) {
        if (left===1 && (m<6 || m%3===2)) continue;
        const z=slice[c*18+m], x=twist[a*18+m];
        if (dTwist[x*495+z]>=left) continue;
        const y=flip[b*18+m];
        if (dFlip[y*495+z]>=left) continue;
        path.push(m);
        if (phase1(x,y,z,left-1,Math.floor(m/3))) return true;
        path.pop();
      }
      return false;
    }
    const a=number(input.co,3), b=number(input.eo,2);
    const c=sliceID[input.ep.reduce((mask,e,i) => mask | ((e>=8 ? 1 : 0)<<i),0)];
    const h=Math.max(dTwist[a*495+c],dFlip[b*495+c]);
    for (let n=h; n<=12; n++) if (phase1(a,b,c,n,6)) return path.map(i => moves[i]);
    if (fallback) {
      path.push(...fallback);
      if (finish(true)) return path.map(i => moves[i]);
    }
    throw new Error('Ich konnte den Weg nicht finden. Bitte prüfe die Seiten noch einmal.');
  }
  function solve(blocks) {
    const cube=decode(blocks);
    if (matches(blocks)) return [];
    deltas ??= moves.map(m => decode(turn(solved(),m)));
    const path=nearby(cube) || search(cube);
    // Am Übergang können noch zwei Drehungen derselben Seite zusammenfallen.
    const result=[];
    for (const m of path) {
      if (result[result.length-1]?.[0]!==m[0]) { result.push(m); continue; }
      const amount=t => t.endsWith('2') ? 2 : t.endsWith("'") ? 3 : 1;
      const n=(amount(result.pop())+amount(m))%4;
      if (n) result.push(m[0]+['','','2',"'"][n]);
    }
    check(matches(run(blocks,result)), 'Die Lösung passt nicht. Prüfe bitte alle sechs Seiten.');
    return result;
  }
  globalThis.CubeSolve = Object.freeze({validate,solve});
})();
