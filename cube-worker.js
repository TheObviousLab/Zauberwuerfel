// Separater Rechenprozess. Empfängt sechs kleine Listen mit Farbkürzeln.
importScripts('model.js','face-map.js?v=3','solver.js?v=3');
self.onmessage=({data:grids})=>{
 try{
  const {error,marks}=FaceMap.diagnose(grids);
  const blocks=error?null:FaceMap.toBlocks(grids);
  const message=error||CubeSolve.validate(blocks);
  if(message){
   const proposal=FaceMap.fixOrientation(grids, b=>!CubeSolve.validate(b));
   self.postMessage({error:message,marks,proposal});
  }else self.postMessage({moves:CubeSolve.solve(blocks)});
 }catch{
  self.postMessage({error:'Die Berechnung hat nicht geklappt. Prüfe bitte die Farben noch einmal.'});
 }
};
