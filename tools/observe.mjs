import {chromium} from 'playwright'
import fs from 'node:fs/promises'
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling']})
const home='http://127.0.0.1:5329/'
await fs.mkdir('build/observe',{recursive:true})
try{
  const p=await browser.newPage({viewport:{width:1280,height:720}})
  p.on('pageerror',e=>console.warn(e.stack))
  p.on('console',e=>{if(e.type()==='error')console.error(e.text().slice(0,500))})
  const start=Date.now()
  await p.goto(home)
  await p.waitForFunction(()=>!!window.qa)
  const timing=await p.evaluate(()=>{
    const gl=qa.render.renderer.getContext()
    const info=gl.getExtension('WEBGL_debug_renderer_info')
    return {gpu:info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'unknown',ms:performance.now()}
  })
  console.log('Ready',Date.now()-start,timing)
  const clips=['start','hall','gateTurn','porch','safe1','ring','mirror','light']
  for(const id of clips){
    const sample=await p.evaluate(async id=>{
      qa.goto(1,id)
      const timer=()=>new Promise(res=>requestAnimationFrame(res))
      for(let k=0;k<5;k++)await timer()
      let t=performance.now(),sample=[]
      for(let k=0;k<36;k++){
        await timer()
        const next=performance.now()
        sample.push(next-t)
        t=next
      }
      const stat=qa.stats()
      return [Math.round(36000/sample.reduce((a,b)=>a+b,0)),Math.round(sample.sort((a,b)=>a-b)[31]),stat.scale,stat.calls,stat.triangles]
    },id)
    console.log(id,sample)
  }
  await p.setViewportSize({width:560,height:315})
  await p.goto(home+'?qa&clean')
  await p.waitForFunction(()=>!!window.qa)
  await p.evaluate(()=>{
    const w=qa.w
    w.time=0;w.goto(1,0,true)
  })
  for(let j=0;j<6;j++){
    const raw=await p.evaluate(({j})=>{
      const el=document.createElement('canvas');el.width=5*300;el.height=5*169
      const c=el.getContext('2d'),w=qa.w
      for(let i=0;i<25;i++){
        const t=j*25+i
        if(t>0)w.step(1)
        qa.draw()
        let x=i%5*300,y=Math.floor(i/5)*169
        c.drawImage(document.querySelector('#scene'),x,y,300,169)
        c.fillStyle='#101012dc';c.fillRect(x,y,62,17)
        c.font='12px sans-serif';c.fillStyle='#fff';c.fillText(t+'s / '+w.s.toFixed(0),x+5,y+12)
      }
      return el.toDataURL('image/jpeg',.89).split(',')[1]
    },{j})
    await fs.writeFile('build/observe/'+j+'.jpg',Buffer.from(raw,'base64'))
    console.log('saved sheet',j)
  }
}finally{await browser.close()}
