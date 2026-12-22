import {chromium} from 'playwright'
import fs from 'node:fs/promises'
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling']})
try{
const slim=process.argv.includes('--sm')
const portrait=process.argv.includes('--portrait')
const page=await browser.newPage({hasTouch:portrait||process.argv.includes('--touch'),isMobile:portrait||process.argv.includes('--touch'),viewport:{width:Number(process.env.W||(portrait?390:slim?784:1376)),height:Number(process.env.H||(portrait?844:slim?458:824))}})
page.on('pageerror',e=>console.log(e.stack))
page.on('console',m=>{if(m.type()!=='debug')console.log(m.type(),m.text().slice(0,1700))})
await page.goto('http://127.0.0.1:5329/?qa'+(process.env.LOW||process.argv.includes('--low')?'&low':'')+(process.env.UI||process.argv.includes('--ui')?'':'&clean'))
await page.waitForFunction(()=>!!window.qa,{},{timeout:20000})
console.log(await page.evaluate(()=>[qa.render.hdr,qa.render.renderer.info.memory,qa.render.renderer.info.render]))
await fs.mkdir('build/look',{recursive:true})
for(const a of process.argv.slice(2).filter(a=>!a.startsWith('--'))){
  let [id,offset=0,az,pitch,t=0,n=1]=a.split(',')
  await page.evaluate(([id,offset,az,pitch,t,n])=>{
    qa.w.goto(+n,0)
    if(id.startsWith('shop')){
      qa.w.goto(+n,qa.w.r.mark.coffee)
      qa.w.inspect(Number(id.slice(4)))
      if(offset)qa.w.z+=Number(offset)
      if(az)qa.w.heading=+az
      if(pitch)qa.w.pitch=+pitch
      qa.draw(true);return
    }
    if(id.startsWith('view')){qa.ui.visit(Number(id.slice(4)));qa.draw(true);return}
    const s=Number(id)>=0?Number(id):qa.w.r.mark[id]
    if(s===undefined)throw Error('Location '+id)
    qa.goto(+n,s+Number(offset),+t,az?Number(az):null,pitch?Number(pitch):null)
  },[id,offset,az,pitch,t,n])
    if(process.argv.includes('--map'))await page.evaluate(()=>qa.ui.map())
  if(process.argv.includes('--help'))await page.evaluate(()=>qa.ui.help())
  if(process.argv.includes('--keypad'))await page.evaluate(()=>qa.ui.dial())
  await page.screenshot({path:'build/look/'+a+'.jpg',type:'jpeg',quality:93})
  if(await page.locator('[open]').count())await page.keyboard.press("Escape")
  console.log(a,await page.evaluate(()=>[qa.w.x,qa.w.z,qa.w.s,qa.render.renderer.info.render.calls,qa.render.renderer.info.render.triangles]))
}
}finally{await browser.close()}
