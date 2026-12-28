/* Jede Aufnahme zeigt eine Seite direkt von vorn. Die sechs Mitten legen
   fest, welcher Farbcode im Modell zu welcher Richtung gehört. */
(() => {
  const keys = ['F','R','B','L','U','D'];
  const byFace = fn => Object.fromEntries(keys.map(f => [f, fn(f)]));
  const identity = byFace(f => f);
  const rotate = grid => [6,3,0,7,4,1,8,5,2].map(i => grid[i]);
  const home = solved();
  const positions = home.map(({p,sides}) => sides.map(({f,n}) => {
    const top = faces[f === 'U' ? 'B' : f === 'D' ? 'F' : 'U'];
    const right = cross(top,n);
    return {f, i:4 + dot(p,right) - 3 * dot(p,top), n};
  }));
  function normalize(grids) {
    return Object.fromEntries(keys.map(f => [grids[f][4],f]));
  }
  function toBlocks(grids) {
    const byColor = normalize(grids);
    return positions.map((stickers,k) => ({
      p:home[k].p.slice(),
      sides:stickers.map(({f,i,n}) => ({f:byColor[grids[f][i]],n:n.slice()}))
    }));
  }
  function fromBlocks(blocks,centers=identity) {
    const grids = byFace(() => Array(9));
    positions.forEach((stickers,k) => {
      for (const {f,i,n} of stickers) {
        grids[f][i] = centers[getSticker(blocks,home[k].p,n)];
      }
    });
    return grids;
  }

  // Alle Ecken gleich herum lesen. Ein Stein darf gedreht, aber nicht gespiegelt sein.
  const pieces = positions.filter(s => s.length>1).map(s =>
    s.length===3 && dot(cross(s[0].n,s[1].n),s[2].n)<0 ? [s[0],s[2],s[1]] : s
  );
  const ids = new Map();
  pieces.forEach((piece,id) => {
    const letters = piece.map(s => s.f).join('');
    for (let j=0; j<letters.length; j++) {
      ids.set(letters.slice(j)+letters.slice(0,j),id);
    }
  });
  const pieceId = (piece,grids,byColor) =>
    ids.get(piece.map(({f,i}) => byColor[grids[f][i]]).join(''));
  const markPiece = piece => piece.map(({f,i}) => f+i);
  function checkFields(grids) {
    const marks = [], seen = byFace(() => []);
    for (const f of keys) {
      if (!Array.isArray(grids?.[f]) || grids[f].length!==9)
        return {error:'Für jede Seite brauche ich neun Felder. Schau noch einmal nach.',marks:[f+'4']};
      for (let i=0; i<9; i++) {
        const color = grids[f][i];
        if (!keys.includes(color)) marks.push(f+i);
        else seen[color].push(f+i);
      }
    }
    if (marks.length) return {error:'Hier fehlen noch Farben. Tippe auf die markierten Felder.',marks};
    for (const f of keys) {
      const centers = seen[f].filter(key => key[1]==='4');
      if (centers.length>1) marks.push(...centers);
    }
    if (marks.length)
      return {error:'Jede Mitte braucht eine andere Farbe. Hast du eine Seite zweimal gezeigt?',marks};
    const extra = keys.filter(f => seen[f].length>9);
    if (extra.length) {
      const f = extra[0], missing = keys.find(k => seen[k].length<9);
      return {
        error:names[f]+' sehe ich '+seen[f].length+' Mal. Jede Farbe brauche ich genau 9 Mal. Schau nach, wo '+names[missing]+' fehlt.',
        marks:extra.flatMap(k => seen[k].filter(key => key[1]!=='4'))
      };
    }
    return null;
  }
  function diagnose(grids) {
    const issue = checkFields(grids);
    if (issue) return issue;
    const byColor = normalize(grids), first = new Map();
    const wrong = [], repeated = new Set();
    for (const piece of pieces) {
      const id = pieceId(piece,grids,byColor);
      if (id===undefined) wrong.push(...markPiece(piece));
      else if (first.has(id)) {
        for (const key of [...markPiece(first.get(id)),...markPiece(piece)]) repeated.add(key);
      } else first.set(id,piece);
    }
    if (wrong.length) return {
      error:'Diese Farben passen so nicht zusammen. Prüfe die markierten Felder und die Richtung der Seiten.',
      marks:wrong
    };
    if (repeated.size) return {
      error:'Diesen Stein sehe ich doppelt. Vergleiche die markierten Felder mit deinem Würfel.',
      marks:[...repeated]
    };
    return {error:'',marks:[]};
  }

  // Bei verdrehten Bildern nur eine eindeutige, vollständig geprüfte Lösung anbieten.
  function fixOrientation(grids,validFn) {
    if (checkFields(grids)) return null;
    const byColor = normalize(grids);
    const variants = byFace(f => {
      const list = [grids[f].slice()];
      for (let n=1; n<4; n++) {
        const next = rotate(list[n-1]);
        if (next.every((v,i) => v===list[0][i])) break;
        list.push(next);
      }
      return list;
    });
    const order = ['F','R','U','B','L','D'];
    const ready = order.map(() => []);
    for (const piece of pieces) {
      const depth = Math.max(...piece.map(s => order.indexOf(s.f)));
      ready[depth].push(piece);
    }
    const candidate = {};
    let result = null;
    function search(depth,used) {
      if (depth===keys.length) {
        if (!validFn(toBlocks(candidate))) return false;
        if (result) return true;
        result = {...candidate};
        return false;
      }
      for (const grid of variants[order[depth]]) {
        candidate[order[depth]] = grid;
        let mask = used;
        for (const piece of ready[depth]) {
          const id = pieceId(piece,candidate,byColor);
          if (id===undefined || (mask & (1<<id))) {mask=-1;break}
          mask |= 1<<id;
        }
        if (mask!==-1 && search(depth+1,mask)) return true;
      }
      return false;
    }
    return search(0,0) ? null : result;
  }
  globalThis.FaceMap = {toBlocks,fromBlocks,rotate,diagnose,fixOrientation};
})();
