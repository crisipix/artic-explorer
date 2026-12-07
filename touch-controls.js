// Pointer ownership keeps aiming and held buttons independent on multi-touch screens.
export function installPointerControls({canvas, buttons, pointer, paused, catchFish, swim}) {
  const held = new Map();
  let aim = null, mouseSwim = null;
  const center = () => { pointer.x = pointer.y = 0; };
  const update = e => {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width * 2 - 1;
    pointer.y = (e.clientY - r.top) / r.height * 2 - 1;
  };
  const capture = (el, id) => { el.setPointerCapture(id); };
  const release = (el, id) => { if (el.hasPointerCapture(id)) el.releasePointerCapture(id); };
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('pointerdown', e => {
    if (paused()) return;
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      if (aim) return;
      aim = {id:e.pointerId, x:e.clientX, y:e.clientY, moved:false, at:performance.now()};
      capture(canvas, e.pointerId);
      update(e);
    } else if (e.button === 2) {
      mouseSwim = e.pointerId; swim(true); capture(canvas, e.pointerId);
    } else if (e.button === 0) catchFish(e);
  });
  canvas.addEventListener('pointermove', e => {
    if (paused()) return;
    if (e.pointerType === 'mouse') update(e);
    else if (aim?.id === e.pointerId) {
      if (Math.hypot(e.clientX-aim.x,e.clientY-aim.y)>10) aim.moved=true;
      update(e);
    }
  });
  function finish(e) {
    if (aim?.id === e.pointerId) {
      const tap = e.type === 'pointerup' && !aim.moved && performance.now()-aim.at<400 && Math.hypot(e.clientX-aim.x,e.clientY-aim.y)<=10;
      aim = null; center(); release(canvas,e.pointerId);
      if (tap && !paused()) catchFish(e);
    }
    if (mouseSwim === e.pointerId) { mouseSwim=null; swim(false); release(canvas,e.pointerId); }
  }
  for (const event of ['pointerup','pointercancel','lostpointercapture']) canvas.addEventListener(event,finish);
  canvas.addEventListener('pointerleave', e => { if(e.pointerType==='mouse' && mouseSwim===null) center(); });
  for (const button of buttons) {
    button.addEventListener('pointerdown', e => {
      e.preventDefault();
      if(paused()) return;
      held.set(e.pointerId,{button,key:button.dataset.key});
      capture(button,e.pointerId); button.classList.add('held');
    });
    const up = e => {
      held.delete(e.pointerId); release(button,e.pointerId);
      if(![...held.values()].some(v=>v.button===button)) button.classList.remove('held');
    };
    for(const event of ['pointerup','pointercancel','lostpointercapture']) button.addEventListener(event,up);
  }
  return {
    has: key => [...held.values()].some(v=>v.key===key),
    clear() {
      const oldAim=aim, oldMouse=mouseSwim; aim=null; mouseSwim=null;
      if(oldAim) release(canvas,oldAim.id);
      if(oldMouse!==null) release(canvas,oldMouse);
      for(const [id,{button}] of [...held]) {held.delete(id); release(button,id); button.classList.remove('held');}
      swim(false); center();
    }
  };
}
