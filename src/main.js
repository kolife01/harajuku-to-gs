import {makeCampus} from './campus.js'
import {makeStreet} from './street.js'
import {makeMetro} from './metro/exit.js'
import {makeOlympia} from './olympia.js'
import {makeStation} from './station.js'
import {loadArt} from './surface.js'
import {flush} from './world.js'
import {makeRender} from './render.js'
import {makePlatforms} from './rail/platform.js'
import {makeWalkers} from './life/walkers.js'
import {makeTraffic} from './life/traffic.js'
import {makeGuide} from './guide.js'
import {Walk,shopViews} from './walk.js'
import {userInterface} from './ui.js'
import {controls} from './input.js'
import {fallback} from './fallback.js'
import {routes} from './route.js'
const $=id=>document.getElementById(id)
const params=new URLSearchParams(location.search)
const manualFrames=__DEV__&&params.has('qa')
const clean=__DEV__&&params.has('clean')
const isLow=params.has('low')||(!params.has('high')&&matchMedia('(pointer:coarse)').matches)
const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
const from=params.get('from')
const origin=from==='chiyoda'||from==='metro'?3:from==='fukutoshin'?4:params.get('platform')==='2'?2:1
const w=new Walk(origin)
const at=params.get('at')
if(at&&Object.hasOwn(w.r.mark,at))w.goto(origin,at==='campus'?w.r.mark.campus-.81:w.r.mark[at])
if(!at&&params.has('pos')&&Number.isFinite(Number(params.get('pos'))))w.goto(origin,Number(params.get('pos'))*w.r.length/100)
const shop=shopViews.findIndex(v=>v.id===params.get('shop'))
if(shop>=0&&w.r.metro){
  if(!w.nearCafe)w.goto(origin,w.r.mark.coffee)
  w.inspect(shop)
}
let ended=false,sessionAudio=null
function fail(reason){
  if(ended)return
  ended=true
  sessionAudio?.silent(true)
  console.warn('3D rendering unavailable',String(reason))
  $('loading').hidden=true
  document.querySelector('dialog[open]')?.close()
  $('unhide').hidden=true
  document.body.classList.add('preparing')
  fallback(w)
}
async function boot(){
  const canvas=$('scene')
  if(__DEV__&&params.has('stills'))return fail('stills')
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('WebGL context lost')})
  // Check WebGL before initializing the scene. Three reuses this context.
  if(!canvas.getContext('webgl2',{alpha:true,powerPreference:'high-performance',antialias:false}))
    return fail('WebGL 2 unavailable')
  const render=makeRender(canvas,isLow)
  let input
  let scale=1,last=0,movingAverage=16,samples=0
  function quality(mode){
    scale=mode==='light'?.69:1
    movingAverage=16;samples=0
    render.resize(scale)
    render.economy=mode==='light'
    ui.update(true)
  }
  const ui=userInterface(w,{clear:()=>input?.reset(),quality,clean})
  sessionAudio=ui.audio
  function progress(f,msg){
    document.querySelector('.loadingLine i').style.width=(f*100)+'%'
    if(msg)$('loadingNote').textContent=msg
  }
  await loadArt(k=>progress(.04+k*.39))
  progress(.45,'駅構内を組み立てています')
  await nextFrame()
  if(ended)return
  const platforms=makePlatforms()
  const station=makeStation()
  progress(.58,'原宿駅前を準備しています')
  await nextFrame()
  if(ended)return
  const street=makeStreet()
  makeOlympia()
  const campus=makeCampus(render.hdr&&!isLow)
  const metro=makeMetro()
  const walkers=makeWalkers(isLow)
  const traffic=makeTraffic(isLow)
  const guide=makeGuide()
  flush()
  progress(.77,'光と反射を調整しています')
  await nextFrame()
  if(ended)return
  render.init(platforms)
  progress(.95,'案内を始めます')
  await nextFrame()
  if(ended)return
  function draw(force=false){
    campus(w);station(w);street(w);metro(w)
    if(!w.r.metro)platforms.update(w)
    walkers(w,ui.opts.people)
    traffic(w)
    guide(w,!ui.hidden()&&ui.opts.arrows)
    render.draw(w,!ui.opts.motion)
    ui.update(force)
  }
  input=controls(canvas,w,ui)
  $('loading').hidden=true
  document.body.classList.remove('preparing')
  render.resize(scale)
  draw(true)
  let maxFrame=0
  function loop(t){
    if(ended)return
    if(!document.hidden&&!ui.opened()){
      const millis=last?Math.min(150,Math.max(0,t-last)):0
      const dt=millis*.001
      if(millis>0){
        movingAverage+=.055*(millis-movingAverage)
        if(++samples>85&&ui.opts.quality==='adaptive'){
          const target=movingAverage>36?Math.max(.63,scale-.13):movingAverage<19.7?Math.min(1,scale+.09):scale
          if(scale!==target){scale=target;render.resize(scale)}
          render.economy=scale<.78
          samples=0
        }
      }
      const cmd=input.read(dt)
      const speed=w.auto?w.speed:1
      if(!ui.seeking())w.step(dt*speed,cmd)
      draw()
      last=t
      maxFrame=Math.max(maxFrame,millis)
    }else last=0
    requestAnimationFrame(loop)
  }
  function resized(){
    if(ended)return
    render.resize(scale);draw(true)
  }
  window.addEventListener('resize',resized)
  window.visualViewport?.addEventListener('resize',resized)
  document.addEventListener('visibilitychange',()=>{
    if(ended)return
    last=0;input.reset()
    ui.audio.silent(document.hidden||!!ui.opened())
  })
  if(__DEV__)window.qa={
    render,w,ui,draw,controls:input,
    stats:()=>({scale,movingAverage,maxFrame,low:isLow,...render.renderer.info.render}),
    goto(n,s,t=0,az,pitch){
      w.time=t
      w.goto(n,typeof s==='number'?s:routes[n-1].mark[s])
      if(az!=null)w.heading=az
      if(pitch!=null)w.pitch=pitch
      draw(true)
    },
    advance(dt,cmd){
      w.step(dt,cmd||input.read(dt));draw(true)
    }
  }
  if(!manualFrames)requestAnimationFrame(loop)
}
boot().catch(e=>{console.error(e);fail(e)})
