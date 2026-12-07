export class QualityGovernor {
  constructor({dpr=1,coarse=false,mode='auto'}={}) {
    this.dpr=dpr;this.ceiling=Math.min(dpr,coarse?1.25:1.7);this.setMode(mode);
  }
  setMode(mode){
    this.mode=['auto','low','high'].includes(mode)?mode:'auto';
    this.ratio=this.mode==='low'?Math.min(this.dpr,.8):this.mode==='high'?Math.min(this.dpr,2):this.ceiling;
    this.slow=this.fast=0;return this.ratio;
  }
  sample(seconds){
    if(this.mode!=='auto'||seconds<=0||seconds>.25)return false;
    this.slow=seconds>1/35?this.slow+seconds:0;
    this.fast=seconds<1/55?this.fast+seconds:0;
    const old=this.ratio;
    if(this.slow>2){this.ratio=Math.max(Math.min(this.dpr,.75),this.ratio-.15);this.slow=0;}
    if(this.fast>8){this.ratio=Math.min(this.ceiling,this.ratio+.1);this.fast=0;}
    return old!==this.ratio;
  }
  resetTiming(){this.fast=this.slow=0;}
}

export function installQuality({renderer,resize}) {
  let saved='auto';try{saved=localStorage.getItem('polar-drift-quality')||'auto';}catch{}
  const quality=new QualityGovernor({dpr:devicePixelRatio,coarse:matchMedia('(pointer:coarse)').matches,mode:saved});
  const label=document.createElement('label');label.id='qualitySetting';label.textContent='Graphics ';
  const select=document.createElement('select');select.id='quality';select.setAttribute('aria-label','Graphics quality');
  for(const [value,text] of [['auto','Auto'],['low','Low · smoother'],['high','High · sharper']]){const option=document.createElement('option');option.value=value;option.textContent=text;select.append(option);}
  select.value=quality.mode;label.append(select);document.querySelector('#overlay section').append(label);
  const apply=()=>{renderer.setPixelRatio(quality.ratio);resize();};
  select.onchange=()=>{quality.setMode(select.value);try{localStorage.setItem('polar-drift-quality',quality.mode);}catch{}apply();};
  apply();let last=0;
  return {tick(ms,paused){const dt=(ms-last)/1000;last=ms;if(paused)quality.resetTiming();else if(quality.sample(dt))apply();},get mode(){return quality.mode;}};
}
