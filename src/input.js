import {clamp} from './route.js'

export function controls(canvas,w,ui) {
  const held=new Set()
  const stick=document.querySelector('#stick'),knob=document.querySelector('#knob')
  const pad={x:0,y:0,id:null}
  const clearPad=()=>{
    pad.x=pad.y=0;pad.id=null
    knob.style.translate=''
  }
  let drag=null
  function reset(){held.clear();clearPad();drag=null}
  window.addEventListener('blur',reset)
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||!document.getElementById('fallback').hidden)return
    if(ui.opened()){
      if(ui.keyEntry(e.key))e.preventDefault()
      return
    }
    const key=e.code
    if(e.defaultPrevented)return
    if(w.tour>=0&&/^Digit[1-6]$/.test(key)){ui.visit(Number(key.at(-1))-1);return}
    if(key==='Space'&&e.target.matches('button:focus-visible')&&e.target.id!=='play')return
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','ShiftLeft','ShiftRight'].includes(key)){
      e.preventDefault()
      if(['ArrowUp','ArrowDown','KeyW','KeyA','KeyS','KeyD'].includes(key))ui.unlock()
      held.add(key)
      return
    }
    if(e.repeat)return
    const actions={
      Space:ui.play,KeyH:ui.toggleHUD,KeyR:ui.restart,KeyM:ui.sound,KeyF:ui.fullscreen,
      KeyC:ui.align,Slash:ui.help,KeyL:ui.map,
      Escape:()=>{if(ui.hidden())ui.toggleHUD();else if(w.tour>=0)ui.visit(-1);else w.setAuto(false)},
      Enter:()=>{if(w.canCall&&e.target===canvas)ui.dial()},
    }
    if(actions[key]&&(key!=='Enter'||e.target===canvas)){
      actions[key]();e.preventDefault()
    }
  })
  window.addEventListener('keyup',e=>held.delete(e.code))
  canvas.addEventListener('contextmenu',e=>e.preventDefault())
  canvas.addEventListener('pointerdown',e=>{
    if(drag||e.button!==0||ui.opened())return
    canvas.setPointerCapture(e.pointerId)
    canvas.focus({preventScroll:true})
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,delta:0}
  })
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return
    const k=clamp(Math.PI/Math.min(innerWidth*.98,innerHeight*1.45),.00155,.0063)
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    drag.x=e.clientX;drag.y=e.clientY;drag.delta+=Math.abs(dx)+Math.abs(dy)
    w.pan(dx*k,dy*k*.84)
  })
  canvas.addEventListener('pointerup',e=>{
    if(drag?.id!==e.pointerId)return
    const click=drag.delta<6
    drag=null
    if(click&&w.canCall&&!w.auto)ui.dial()
    else if(click&&ui.hidden())ui.toggleHUD()
  })
  canvas.addEventListener('lostpointercapture',e=>{
    if(drag?.id===e.pointerId)drag=null
  })
  function handlePad(e){
    if(e.pointerId!==pad.id)return
    const r=stick.getBoundingClientRect()
    const dx=e.clientX-r.x-r.width/2,dy=e.clientY-r.y-r.height/2
    const max=r.width*.32,len=Math.max(max,Math.hypot(dx,dy))
    pad.x=dx/len;pad.y=-dy/len
    if(Math.abs(pad.x)<.18)pad.x=0
    if(Math.abs(pad.y)<.09)pad.y=0
    knob.style.translate=pad.x*max+'px '+(-pad.y*max)+'px'
  }
  stick.addEventListener('pointerdown',e=>{
    if(pad.id!==null)return
    ui.unlock()
    pad.id=e.pointerId;stick.setPointerCapture(e.pointerId);handlePad(e)
  })
  stick.addEventListener('pointermove',handlePad)
  stick.addEventListener('lostpointercapture',clearPad)
  const key=(...codes)=>+codes.some(k=>held.has(k))
  function read(dt){
    const turn=key('ArrowLeft','KeyQ')-key('ArrowRight','KeyE')
    if(turn||drag)w.pan(dt*1.84*turn,0)
    const forward=key('KeyW','ArrowUp')-key('KeyS','ArrowDown')+pad.y
    const side=key('KeyD')-key('KeyA')+pad.x
    return {forward,side,fast:key('ShiftLeft','ShiftRight')>0}
  }
  return {read,reset}
}
