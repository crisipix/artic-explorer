// Pointer ownership keeps aiming and held buttons independent on multi-touch screens.
export function joystickVector(dx,dy,radius=42,deadZone=.12){
  const length=Math.hypot(dx,dy),travel=Math.min(length,radius);
  const strength=Math.max(0,(travel/radius-deadZone)/(1-deadZone));
  return {strafe:length?dx/length*strength:0,forward:length?-dy/length*strength:0,knobX:length?dx/length*travel:0,knobY:length?dy/length*travel:0};
}
export function joystickTurbo(forward,strafe,threshold=.92){return Math.hypot(forward,strafe)>=threshold;}
export function installPointerControls({canvas, joystick, buttons, pointer, paused, catchFish, swim}) {
  const held = new Map();
  let aim = null, mouseSwim = null;
  let stick=null,axes={forward:0,strafe:0};
  const center = () => { pointer.x = pointer.y = 0; };
  const update = e => {
    const r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width * 2 - 1;
    pointer.y = (e.clientY - r.top) / r.height * 2 - 1;
  };
  const capture = (el, id) => { el.setPointerCapture(id); };
  const release = (el, id) => { if (el.hasPointerCapture(id)) el.releasePointerCapture(id); };
  const knob=joystick.querySelector('span');
  const turboButton=document.querySelector('[data-key="ShiftLeft"]');
  const turboButton=document.querySelector('[data-key="ShiftLeft"]');
  const help=document.createElement('p');help.className='mobile-instructions';
  help.textContent='Drag the joystick to move. Aim with another finger on the ocean; top rises, bottom dives. Tap fish to eat. Boost to escape; Climb at the surface.';
  document.querySelector('.instructions').append(help);
  const resetStick=()=>{
    const id=stick?.id;stick=null;axes={forward:0,strafe:0};
    knob.style.transform='translate(0px, 0px)';joystick.classList.remove('active');
    turboButton?.classList.remove('auto-turbo');
    turboButton?.classList.remove('auto-turbo');
    if(id!==undefined)release(joystick,id);
  };
  const moveStick=e=>{
    if(stick?.id!==e.pointerId)return;
    e.preventDefault();
    const value=joystickVector(e.clientX-stick.x,e.clientY-stick.y,stick.radius);
    axes={forward:value.forward,strafe:value.strafe};
    turboButton?.classList.toggle('auto-turbo',joystickTurbo(axes.forward,axes.strafe));
    turboButton?.classList.toggle('auto-turbo',joystickTurbo(axes.forward,axes.strafe));
    knob.style.transform=`translate(${value.knobX}px, ${value.knobY}px)`;
  };
  joystick.addEventListener('pointerdown',e=>{
    if(paused()||stick||e.button!==0)return;
    e.preventDefault();const r=joystick.getBoundingClientRect();
    stick={id:e.pointerId,x:r.left+r.width/2,y:r.top+r.height/2,radius:(r.width-knob.offsetWidth)/2};
    capture(joystick,e.pointerId);joystick.classList.add('active');moveStick(e);
  });
  joystick.addEventListener('pointermove',moveStick);
  for(const event of ['pointerup','pointercancel','lostpointercapture'])joystick.addEventListener(event,e=>{if(e.pointerId===stick?.id)resetStick();});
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
  const input={
    get forward(){return axes.forward;},
    get strafe(){return axes.strafe;},
    get turbo(){return joystickTurbo(axes.forward,axes.strafe);},
    has: key => [...held.values()].some(v=>v.key===key),
    clear() {
      resetStick();
      const oldAim=aim, oldMouse=mouseSwim; aim=null; mouseSwim=null;
      if(oldAim) release(canvas,oldAim.id);
      if(oldMouse!==null) release(canvas,oldMouse);
      for(const [id,{button}] of [...held]) {held.delete(id); release(button,id); button.classList.remove('held');}
      swim(false); center();
    }
  };
  addEventListener('resize',()=>input.clear());
  return input;
}
