const status=document.getElementById('offlineStatus');
document.querySelector('#overlay section').append(document.getElementById('installInfo'));
if(import.meta.env?.PROD && 'serviceWorker' in navigator){
  addEventListener('load',async()=>{
    try {
      await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
      await navigator.serviceWorker.ready;
      status.textContent='Ready for offline play';
    } catch {status.textContent='Offline setup unavailable. You can still play online.';}
  });
} else {status.textContent='Offline installation is available on the hosted site.';}
