// Das Videobild bleibt auf dem Gerät. An die Würfelprüfung gehen nur Farbcodes.
const Capture=(()=>{
 const video=document.createElement('video');
 video.preload='auto';video.muted=true;video.playsInline=true;video.disablePictureInPicture=true;
 video.setAttribute('playsinline','');
 const frame=document.createElement('canvas');
 frame.width=frame.height=216;
 const context=frame.getContext('2d',{willReadFrequently:true});
 const stopTracks=stream=>stream?.getTracks().forEach(t=>t.stop());
 let timer,stream,url,token=0,ended,reading=false,settings;
 function pause(){
  clearInterval(timer);video.pause();reading=false;
  video.onresize=video.ontimeupdate=video.onerror=video.onloadedmetadata=video.onseeked=video.onended=null;
  context.clearRect(0,0,216,216);
 }
 function close(){
  ++token;pause();
  stopTracks(stream);stream=null;video.srcObject=null;
  video.removeAttribute('src');video.load();
  if(url)URL.revokeObjectURL(url);
  url=settings=null;
 }
 async function start(file,onFailure) {
  close();
  const id=token;
  ended=()=>{if(token===id){close();onFailure('Die Kamera ist aus. Du kannst sie neu starten.')}};
  try{
   if(file){
    url=URL.createObjectURL(file);
    video.src=url;
   }else{
    if(!navigator.mediaDevices?.getUserMedia)throw Error('missing');
    const input=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:1280}},audio:false});
    if(token!==id){stopTracks(input);return false}
    stream=input;
    stream.getVideoTracks()[0].addEventListener('ended',ended,{once:true});
    video.srcObject=stream;
   }
   return true;
  }catch(e){
   if(token!==id)return false;
   close();
   onFailure(file?'Das Video lässt sich hier nicht öffnen. Versuch ein anderes Video.':
    e.name==='NotAllowedError'?'Die Kamera ist gesperrt. Erlaube den Kamerazugriff oder wähle ein Video.':
    e.name==='NotReadableError'?'Die Kamera ist gerade belegt. Schließe andere Kamera-Apps und probier es noch einmal.':
    'Hier ist keine Kamera verfügbar. Wähle ein Video oder male die Felder an.');
   return false;
  }
 }
 function crop(){
  if(!video.videoWidth||!video.videoHeight||video.readyState<2||video.seeking)return null;
  const w=video.videoWidth,h=video.videoHeight,length=Math.min(w,h);
  const {x,y,size}=settings;
  const edge=length*size;
  context.drawImage(video,w*x-edge/2,h*y-edge/2,edge,edge,0,0,216,216);
  return context.getImageData(0,0,216,216);
 }
 function mount(box,controls,process,onFailure){
  const id=token;
  pause();reading=true;
  const fail=()=>{if(token===id&&reading){
    const fromFile=!!url;close();
    onFailure(fromFile?'Das Video kann ich nicht abspielen. Probier ein anderes Video.':'Die Kamera liefert kein Bild. Bitte starte sie neu.');
  }};
  settings??={size:.78,x:.5,y:.5};
  box.replaceChildren(video);
  box.insertAdjacentHTML('beforeend','<div class="reticle" aria-hidden="true">'+
   '<div><b></b></div>'.repeat(9)+'</div>');
  const rect=box.querySelector('.reticle');
  const clamp=(n,s)=>Math.max(s/2,Math.min(1-s/2,n));
  function align(size,x,y){
   const ratio=video.videoWidth&&video.videoHeight?video.videoWidth/video.videoHeight:1;
   box.style.setProperty('--video-ratio',ratio);
   const fracW=size/Math.max(1,ratio),fracH=size*Math.min(1,ratio);
   settings={size,x:clamp(x,fracW),y:clamp(y,fracH)};
   rect.style.cssText='width:'+fracW*100+'%;left:'+settings.x*100+'%;top:'+settings.y*100+'%';
  }
  const realign=()=>align(settings.size,settings.x,settings.y);
  realign();
  video.onresize=realign;
  controls.innerHTML=(url?'<div class="filmline"><button class="circle" aria-label="Video starten">'+icon('play')+'</button><input type="range" min="0" max="1" value="0" step=".025" aria-label="Videostelle wählen"></div>':'')+
   '<label class="sizeline">Rahmen<input aria-label="Größe des Rahmens" type="range" min="20" max="98" step="1" value="78"></label>';
  controls.querySelector('.sizeline input').value=settings.size*100;
  controls.querySelector('.sizeline input').oninput=e=>align(+e.target.value/100,settings.x,settings.y);
  const drag=e=>{
   const r=box.getBoundingClientRect();
   align(settings.size,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
  };
  box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);drag(e)};
  box.onpointermove=e=>{if(box.hasPointerCapture(e.pointerId))drag(e)};
  video.onerror=fail;
  if(url){
   const play=controls.querySelector('button'),seek=controls.querySelector('.filmline input');
   const update=()=>{
    if(isFinite(video.duration)){seek.max=video.duration;seek.value=video.currentTime}
    play.innerHTML=icon(video.paused?'play':'stop');
    play.setAttribute('aria-label',video.paused?'Video starten':'Video anhalten');
   };
   video.onloadedmetadata=()=>{realign();update()};
   video.ontimeupdate=video.onseeked=video.onended=update;
   play.onclick=()=>{if(video.paused)video.play().then(update,fail);else{video.pause();update()}};
   seek.oninput=()=>{video.pause();video.currentTime=+seek.value};
   update();
   if(video.error)fail();
  }else video.play().catch(fail);
  if(!reading)return;
  let seen=false;
  const until=performance.now()+12000;
  timer=setInterval(()=>{
   try{
    const image=crop();
    if(image){
     seen=true;
     process(CubeColors.sample(image),rect,!video.paused);
    }else if(!seen&&!url&&performance.now()>until)fail();
   }catch{fail()}
  },145);
 }
 return {start,mount,close,pause,active:()=>!!(stream||url),isFile:()=>!!url};
})();
