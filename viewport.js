export function installViewport({canvas,renderer,camera,pause,message}) {
  let lost=false;
  const fullscreen=document.createElement('button');
  fullscreen.id='fullscreen';fullscreen.textContent='Fullscreen';
  fullscreen.setAttribute('aria-pressed','false');
  document.querySelector('footer>span:last-child').append(fullscreen);
  function resize(){
    // Set CSS size first: browser chrome and virtual keyboards can shrink visualViewport.
    const width=Math.round(window.visualViewport?.width||innerWidth);
    const height=Math.round(window.visualViewport?.height||innerHeight);
    document.documentElement.style.setProperty('--view-width',width+'px');
    document.documentElement.style.setProperty('--view-height',height+'px');
    const rect=canvas.getBoundingClientRect();
    camera.aspect=rect.width/Math.max(1,rect.height);camera.updateProjectionMatrix();
    renderer.setSize(rect.width,rect.height,false);
  }
  fullscreen.onclick=async()=>{
    if(!document.fullscreenEnabled||!document.documentElement.requestFullscreen){
      message('Fullscreen is unavailable here. You can add the game to your Home Screen.');return;
    }
    try{
      if(document.fullscreenElement) await document.exitFullscreen();
      else {
        await document.documentElement.requestFullscreen();
        try{await screen.orientation?.lock?.('landscape');}catch{/* Optional on many browsers. */}
      }
    }catch{message('Fullscreen could not start. You can keep playing in this view.');}
    resize();
  };
  document.addEventListener('fullscreenchange',()=>{
    const active=!!document.fullscreenElement;
    fullscreen.textContent=active?'Exit fullscreen':'Fullscreen';
    fullscreen.setAttribute('aria-pressed',String(active));
    if(!active) screen.orientation?.unlock?.();
    resize();
  });
  addEventListener('resize',resize);addEventListener('orientationchange',resize);
  screen.orientation?.addEventListener?.('change',resize);
  window.visualViewport?.addEventListener('resize',resize);
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();lost=true;pause(true);
    document.getElementById('start').disabled=true;
    document.getElementById('error').textContent='Graphics interrupted. Waiting to restore; reload if it does not recover. Saved progress is kept.';
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    lost=false;resize();document.getElementById('start').disabled=false;
    document.getElementById('error').textContent='Graphics restored. Tap Continue exploring.';
  });
  resize();
  return {resize,get lost(){return lost;}};
}
