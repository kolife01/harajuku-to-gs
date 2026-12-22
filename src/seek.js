import {clamp,sectionAt} from './route.js'

// The bar measures distance, so stops (signals, the intercom) hold the thumb
// still. Every point maps directly to the same path that drives the camera.
export function routeSlider(w,{clear,commit,refresh,focus}){
  const bar=document.getElementById('seek'),marks=document.getElementById('markers')
  const tip=document.getElementById('seekTip'),target=document.getElementById('target')
  let route,points,targets,drag=null,previous=-1,chapter=-1
  // Preserve every keyboard stop. Coalesce closely spaced dots on narrow
  // screens so the final few metres still have room for the playhead.
  function spaceDots(){
    const width=bar.clientWidth
    if(!route||!width)return
    let last=-Infinity
    targets=points.filter((s,i)=>{
      const x=s/route.length*width
      const visible=i===points.length-1||x-last>=14&&width-x>=14
      marks.children[i].hidden=!visible
      if(visible)last=x
      return visible
    })
  }
  new ResizeObserver(spaceDots).observe(bar)
  function update(){
    if(route!==w.r){
      route=w.r
      points=route.sections.map(v=>v.id==='campus'?v.s-.81:v.id==='lower2'?route.mark.call:v.s)
      marks.replaceChildren(...points.map(s=>{
        const dot=document.createElement('i')
        dot.style.left=s/route.length*100+'%'
        return dot
      }))
      targets=points
      spaceDots()
      previous=chapter=-1
      hide()
    }
    const progress=w.s/route.length,percent=Math.floor(progress*100)
    const section=w.section
    if(percent!==previous||section.i!==chapter){
      bar.setAttribute('aria-valuenow',percent)
      bar.setAttribute('aria-valuetext',section.title+'、'+percent+'%')
      previous=percent;chapter=section.i
    }
    for(let i=0;i<points.length;i++){
      const passed=points[i]<=w.s+.01
      const el=marks.children[i]
      if(el.classList.contains('past')!==passed)el.classList.toggle('past',passed)
    }
    bar.style.setProperty('--progress',progress*100+'%')
    document.getElementById('completion').style.transform='scaleX('+progress+')'
  }
  function position(e){
    const rect=bar.getBoundingClientRect()
    const raw=clamp((e.clientX-rect.left)/rect.width)*route.length
    const nearest=targets.reduce((a,b)=>Math.abs(a-raw)<Math.abs(b-raw)?a:b)
    // The visible chapter dots are also direct targets, especially on touch.
    return Math.abs(nearest-raw)*rect.width/route.length<=(drag?.moved?1.5:e.pointerType==='touch'?5:3.5)?nearest:raw
  }
  function preview(s){
    const f=s/route.length
    tip.hidden=false
    const text=sectionAt(route,s).title
    if(tip.textContent!==text)tip.textContent=text
    tip.dataset.percent=Math.floor(f*100)+'%'
    const x=bar.offsetLeft+bar.clientWidth*f,pad=tip.offsetWidth/2+4
    tip.style.left=clamp(x,pad,bar.parentElement.clientWidth-pad)+'px'
    target.style.left=f*100+'%'
    target.hidden=!!drag||Math.abs(s-w.s)*bar.clientWidth/route.length<8
  }
  function hide(){tip.hidden=target.hidden=true}
  function jump(s,play){
    // goto restores ticket gates, signal phases, door state and the sightline.
    w.goto(w.r.n,s,play)
    refresh()
  }
  bar.addEventListener('pointerdown',e=>{
    if(drag||e.button!==0||!e.isPrimary)return
    e.preventDefault()
    clear()
    bar.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,play:w.auto,from:e.clientX}
    bar.classList.add('dragging')
    const s=position(e)
    jump(s,drag.play);preview(s)
  })
  bar.addEventListener('pointermove',e=>{
    if(drag?.id===e.pointerId){
      if(Math.abs(e.clientX-drag.from)>4)drag.moved=true
      const s=position(e)
      if(s!==w.s)jump(s,drag.play)
      preview(s)
    }else if(!drag&&e.pointerType==='mouse')preview(position(e))
  })
  function finish(e){
    if(!drag||drag.id!==e.pointerId)return
    const {play}=drag
    const s=e.type==='pointerup'?position(e):w.s
    drag=null
    bar.classList.remove('dragging')
    hide()
    if(s!==w.s)jump(s,play)
    commit();focus()
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])bar.addEventListener(event,finish)
  bar.addEventListener('pointerleave',()=>{if(!drag)hide()})
  bar.addEventListener('blur',hide)
  bar.addEventListener('keydown',e=>{
    if(drag||e.altKey||e.metaKey||e.ctrlKey)return
    let s=w.s
    switch(e.key){
      case 'ArrowUp':case 'ArrowRight':s+=route.length/100;break
      case 'ArrowDown':case 'ArrowLeft':s-=route.length/100;break
      case 'PageUp':s=points.find(p=>p>s+.05)??route.length;break
      case 'PageDown':s=points.findLast(p=>p<s-.05)??0;break
      case 'Home':s=0;break
      case 'End':s=route.length;break
      default:return
    }
    e.preventDefault()
    clear()
    jump(clamp(s,0,route.length),w.auto)
    commit()
    hide()
  })
  return {update,seeking:()=>!!drag}
}
