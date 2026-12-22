import {preview} from './paths.mjs'
import {chromium,webkit} from 'playwright'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import {routes} from '../src/route.js'
import {chapters} from '../src/chapters.js'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const out='build/check'
await fs.mkdir(out,{recursive:true})
const useWebKit=process.argv.includes('--webkit')
const port=Number(process.env.CHECK_PORT||55329)
const home='http://127.0.0.1:'+port+'/'
const offline=new URL(preview+'/Harajuku-to-Gs.html','file://'+process.cwd()+'/').href
const errors=[],external=[],overlaps=[],report=[]
const chromeArgs={channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling']}
const alternative=path.join(os.homedir(),'Library/Caches/ms-playwright/webkit-2182/pw_run.sh')
const wkArgs=await fs.access(webkit.executablePath()).then(()=>({})).catch(()=>({executablePath:alternative}))
const browser=useWebKit?await webkit.launch(wkArgs):await chromium.launch(chromeArgs)
const server=spawn(process.execPath,['tools/build.mjs','--serve'],{env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','inherit']})
try{
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Could not start local server')})])
  const pageFor=async(width,height,mobile,standalone=false)=>{
    const page=await browser.newPage({
      viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1,
      offline:standalone&&!useWebKit,reducedMotion:'reduce'
    })
    if(standalone&&useWebKit)await page.route(/^https?:/,r=>r.abort())
    page.setDefaultTimeout(20000)
    page.on('request',r=>{if(/^https?:/.test(r.url())&&(standalone||!r.url().startsWith(home)))external.push(r.url().slice(0,220))})
    page.on('pageerror',e=>{console.error(e.message.slice(0,730));errors.push(e.message.slice(0,730))})
    page.on('console',m=>{if(m.type()==='error'){console.error(m.text().slice(0,680));errors.push(m.text().slice(0,680))}})
    return page
  }
  const shot=(p,tag)=>p.screenshot({path:out+'/'+(useWebKit?'webkit-':'')+tag+'.jpg',type:'jpeg',quality:90})
  const ready=async(p,url)=>{
    const start=Date.now()
    await p.goto(url)
    await p.waitForFunction(()=>document.getElementById('loading')?.hidden,null,{timeout:38000})
    if(!(await p.locator('#fallback').isHidden())){await shot(p,'fallback-error');throw Error('Unexpected fallback')}
    await p.waitForSelector('#action:not(:empty)')
    return Date.now()-start
  }
  const position=p=>p.evaluate(()=>({s:qa.w.s,auto:qa.w.auto,section:qa.w.section.id,admitted:qa.w.admitted,arrived:qa.w.arrived,a:qa.w.heading}))
  const advance=(p,t)=>p.evaluate(t=>qa.advance(t),t)
  const mark=(p,id,n=1)=>p.evaluate(([n,id])=>qa.goto(n,id),[n,id])
  async function tap(p,selector){
    const el=p.locator(selector)
    if(await p.evaluate(()=>navigator.maxTouchPoints))await el.tap()
    else await el.click()
  }
  const checkpoint=m=>{report.push(m);console.log(m)}
  {
    const p=await pageFor(1366,810,false,true)
    const ms=await ready(p,offline)
    assert.equal(await p.evaluate(()=>typeof window.qa),'undefined')
    assert.equal(await p.evaluate(()=>Object.keys(window.HARAJUKU_ASSETS||{}).length),(await fs.readdir('art')).length)
    await shot(p,'local-file')
    await tap(p,'#speed');await tap(p,'#speed')
    assert.equal(await p.textContent('#speed'),'2×')
    await tap(p,'#speed')
    assert.equal(await p.textContent('#speed'),'0.75×')
    await tap(p,'#speed')
    assert.equal(await p.textContent('#speed'),'1×')
    await tap(p,'#speed');await tap(p,'#speed')
    await tap(p,'#play')
    await p.waitForFunction(()=>+document.querySelector('.progress').getAttribute('aria-valuenow')>=1)
    const bar=p.locator('#seek')
    const rail=await bar.boundingBox()
    const seek=part=>p.mouse.click(rail.x+rail.width*part,rail.y+rail.height/2)
    await seek(.5)
    assert.equal(await p.getAttribute('#play','aria-pressed'),'true')
    assert.equal(await p.textContent('#speed'),'2×')
    assert(Math.abs(+await bar.getAttribute('aria-valuenow')-50)<4)
    await p.keyboard.press('Space')
    assert.equal(await p.textContent('#play span'),'自動案内')
    await seek(.33)
    assert(Math.abs(+await bar.getAttribute('aria-valuenow')-33)<3)
    assert.equal(await p.getAttribute('#play','aria-pressed'),'false')
    await tap(p,'#origin')
    await tap(p,'[data-origin="2"]')
    assert.match(await p.textContent('#track'),/外回り/)
    await tap(p,'#route')
    await tap(p,'#stops li:nth-child(10) button')
    await tap(p,'#dial')
    await p.keyboard.type('001')
    await tap(p,'#sendCall')
    assert.match(await p.textContent('#keyMessage'),/確認/)
    await p.keyboard.type('011')
    await p.keyboard.press('Enter')
    await p.waitForFunction(()=>!document.querySelector('#response').hidden)
    await shot(p,'local-call')
    await p.waitForFunction(()=>/扉を通/.test(document.querySelector('#action').textContent))
    await tap(p,'#help');await tap(p,'#stills')
    await p.waitForFunction(()=>document.querySelector('#album img')?.naturalWidth>500)
    await shot(p,'local-steps')
    await tap(p,'.backTo3d')
    await tap(p,'#minimap')
    await tap(p,'#stops li:nth-child(13) button')
    await tap(p,'#play')
    await p.waitForFunction(()=>document.querySelector('#hud').classList.contains('done'))
    assert.match(await p.textContent('#action'),/到着/)
    await shot(p,'local-arrived')
    await p.keyboard.press('r')
    assert.match(await p.textContent('#place'),/2番線/)
    checkpoint(['standalone file, no network, controls, route, simulated call, door, finish',ms])
    await p.close()
  }
  {
    const p=await pageFor(1280,800,false)
    await ready(p,home+'?qa')
    await p.keyboard.down('w');await advance(p,2.6);await p.keyboard.up('w')
    const a=await position(p)
    assert(a.s>4&&a.s<6)
    await p.mouse.move(712,312)
    await p.mouse.down();await p.mouse.move(442,421,{steps:10});await p.mouse.up()
    await advance(p,.016)
    const b=await position(p)
    assert(Math.abs(b.a-a.a)>.28)
    await p.evaluate(()=>{qa.w.pan(2.63,0);qa.draw(true)})
    assert(await p.isVisible('#backHint'))
    await p.keyboard.press('c')
    await advance(p,.016)
    assert(!(await p.isVisible('#backHint')))
    assert(Math.abs((await position(p)).a-a.a)<.075)
    await p.keyboard.press('h');assert(await p.locator('#hud').isHidden())
    await tap(p,'#unhide')
    await p.keyboard.press('m');assert.equal(await p.locator('#sound').getAttribute('aria-pressed'),'false')
    await p.keyboard.press('m');assert.equal(await p.locator('#sound').getAttribute('aria-pressed'),'true')
    await tap(p,'#help')
    await p.uncheck('#arrows');await p.uncheck('#people')
    await p.selectOption('#quality','light')
    await shot(p,'options')
    await p.keyboard.press('Escape')
    await advance(p,.02)
    assert(await p.evaluate(()=>!qa.ui.opts.arrows&&!qa.ui.opts.people&&qa.stats().scale<1))
    await tap(p,'#help');await p.check('#arrows');await p.check('#people')
    await p.selectOption('#quality','detail');await p.keyboard.press('Escape')
    await tap(p,'#route')
    assert.equal(await p.locator('#stops li').count(),routes[0].sections.length)
    await shot(p,'map')
    await p.keyboard.press('Escape')
    for(const n of [1,2,3,4]){
      await mark(p,'start',n)
      await tap(p,'#play')
      const result=await p.evaluate(()=>{
        const lights=[],calls=[],sections=new Set()
        let a=false,b=0
        for(let j=0;j<550&&!qa.w.arrived;j++){
          qa.w.step(.5)
          sections.add(qa.w.section.id)
          if(qa.w.onCall&&!a)calls.push(qa.w.s)
          if(qa.w.stopped!==b&&qa.w.stopped)lights.push(qa.w.stopped)
          if(qa.w.onCall!==a||qa.w.stopped!==b||j%8===0)qa.draw(true)
          a=qa.w.onCall;b=qa.w.stopped
        }
        qa.draw(true)
        return {sec:sections.size,calls,lights,arrived:qa.w.arrived,t:qa.w.time}
      })
      assert(result.arrived);assert.equal(result.sec,[17,17,18,22][n-1])
      assert.equal(result.calls.length,1);assert.deepEqual(result.lights,n>2?[]:[1,2])
      checkpoint(['complete walk',n,result])
    }
    await p.close()
  }
  {
    const p=await pageFor(390,844,true)
    await ready(p,home+'?qa&low')
    await shot(p,'phone')
    await tap(p,'#route');await shot(p,'phone-map');await tap(p,'[data-origin="2"]')
    if(!useWebKit){
      const session=await p.context().newCDPSession(p)
      const b=await p.locator('#stick').boundingBox()
      const contact=(id,x,y)=>({id,x,y,force:.6})
      const dispatch=(type,touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints})
      const s=contact(0,b.x+b.width/2,b.y+8)
      await dispatch('touchStart',[s]);await advance(p,1.5)
      assert((await position(p)).s>2)
      const a=(await position(p)).a
      await dispatch('touchStart',[s,contact(1,286,430)])
      await dispatch('touchMove',[s,contact(1,196,452)])
      await advance(p,.14)
      assert(Math.abs((await position(p)).a-a)>.24)
      await dispatch('touchEnd',[]);await advance(p,.12)
      await session.detach()
    }
    await tap(p,'#route');await tap(p,'#stops li:nth-child(10) button')
    await tap(p,'#dial')
    for(const k of ['0','1','1'])await tap(p,'#buttons [data-key="'+k+'"]')
    await shot(p,'phone-dial')
    await tap(p,'#sendCall');await advance(p,2.58);await shot(p,'phone-call')
    await advance(p,4.5)
    assert((await position(p)).admitted)
    await tap(p,'#play')
    await advance(p,61)
    assert((await position(p)).arrived)
    await tap(p,'#play');await advance(p,1.4)
    assert((await position(p)).s>0)
    await tap(p,'#play')
    checkpoint('mobile route, keypad, arrival and restart')
    await mark(p,'coffee',3)
    await tap(p,'#play');await advance(p,.35)
    const beforeShop=await position(p)
    await tap(p,'#checkCafe')
    await tap(p,'#views button:nth-child(2)');await advance(p,.04)
    assert.match(await p.textContent('#viewName'),/客席/)
    await tap(p,'#views button:nth-child(3)');await advance(p,.04)
    assert.match(await p.textContent('#viewName'),/入口/)
    await shot(p,'phone-entrance')
    await tap(p,'#backToWalk')
    assert.deepEqual(await position(p),beforeShop)
    await advance(p,4)
    assert((await position(p)).s>beforeShop.s)
    await mark(p,'classroom',3)
    await tap(p,'#play');await advance(p,9)
    assert((await position(p)).arrived)
    await tap(p,'#explore')
    await tap(p,'#views button:nth-child(6)');await advance(p,.05)
    assert.match(await p.textContent('#viewName'),/講師卓/)
    await tap(p,'#backToWalk');await advance(p,.04)
    await shot(p,'phone-lectern')
    checkpoint('mobile cafe viewpoints, guide return, illuminated lectern and classroom visit')
    await mark(p,'doorTurn',2)
    await tap(p,'#help')
    await p.evaluate(()=>{
      const ext=qa.render.renderer.getContext().getExtension('WEBGL_lose_context')
      if(ext)ext.loseContext()
      else document.querySelector('#scene').dispatchEvent(new Event('webglcontextlost',{cancelable:true}))
    })
    await p.locator('#fallback img').waitFor()
    assert.match(await p.textContent('#fallback h3'),/扉/)
    assert.equal(await p.getAttribute('#fallback [data-track="2"]','aria-pressed'),'true')
    await p.keyboard.press('ArrowRight')
    assert.match(await p.textContent('#fallback h3'),/鏡/)
    await p.keyboard.press('l')
    assert.equal(await p.locator('dialog[open]').count(),0)
    checkpoint('3D context loss preserves platform, location and reader controls')
    await p.close()
  }
  {
    for(const mobile of [false,true]){
      const p=await pageFor(1000,720,mobile)
      await ready(p,home+'?qa&low')
      const widths=mobile?[[320,620],[360,740],[390,844],[430,932],[600,892],[700,950],[667,375],[844,390],[932,430],[1024,768]]:
        [[520,820],[680,500],[785,642],[850,690],[981,710],[1000,696],[1024,768],[1161,686],[1440,900],[1920,1080]]
      for(const [width,height] of widths){
        await p.setViewportSize({width,height})
        const issues=await p.evaluate(()=>{
          const {w,ui}=qa
          const overflow=new Set(),q=s=>document.querySelector(s)
          const rect=s=>q(s).getBoundingClientRect()
          const overlap=(a,b)=>a.width&&b.width&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top
          // The upper row is narrower than the route buttons below it.
          // Check the actual visible text and buttons, not the empty corner.
          for(const n of [1,3,4]){
            w.goto(n,0)
            const r=w.r
            w.goto(n,r.mark.coffee||0);ui.update(true)
            for(const el of ['header .number','header h1','#origin','#swap','#checkCafe']){
              if(overlap(rect(el),rect('nav')))overflow.add(n+' '+el+'/nav')
              if(overlap(rect(el),rect('#minimap')))overflow.add(n+' '+el+'/minimap')
              if(rect(el).right>innerWidth)overflow.add(n+' '+el+'/outer edge')
            }
            for(const id of new Set([...r.maneuvers.map(c=>c.id),'lectern'])){
              w.goto(n,r.mark[id]);ui.update()
              for(const selector of ['#action','#detail']){
                const el=q(selector)
                if(el.clientWidth&&el.scrollWidth>el.clientWidth+1)overflow.add(id+' '+selector+' +'+(el.scrollWidth-el.clientWidth))
              }
              for(const selector of ['#manual','#minimap','#stick','#lookHint','#intercom']){
                if(overlap(rect('#navigator'),rect(selector)))overflow.add('guide/'+selector)
              }
              if(overlap(rect('#intercom'),rect('#manual')))overflow.add('intercom/manual')
              if(id==='call'){
                w.call();w.step(2.55);ui.update(true)
                if(overlap(rect('#intercom'),rect('#manual')))overflow.add('call/manual')
                if(rect('#intercom').left<0)overflow.add('call/offscreen')
              }
            }
          }
          return [...overflow]
        })
        if(issues.length)overlaps.push({width,height,mobile,issues})
        if([[667,375],[844,390],[320,620],[1000,696],[1024,768]].some(a=>a[0]===width&&a[1]===height)){
          await mark(p,'safe1')
          await shot(p,(mobile?'m':'d')+'-'+width)
        }
      }
      await p.close()
    }
    console.log('responsive layout warnings',JSON.stringify(overlaps))
  }
  {
    const p=await pageFor(390,844,true,true)
    await p.addInitScript(()=>{
      const native=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(name,...others){
        return name.startsWith('webgl')?null:native.call(this,name,...others)
      }
    })
    await p.goto(offline)
    await p.locator('#fallback img').waitFor()
    await tap(p,'#fallback [data-track="2"]')
    await shot(p,'fallback-start')
    for(const [i,[tag]] of chapters(2).entries()){
      if(i)await tap(p,'#fallback .next')
      await p.locator('#fallback img').evaluate(img=>img.decode())
      assert(await p.locator('#fallback img').evaluate(img=>img.naturalWidth>700),tag)
    }
    assert.match(await p.textContent('#fallback h3'),/到着/)
    await shot(p,'fallback-end')
    await tap(p,'#fallback [data-track="3"]')
    for(let j=0;j<chapters(3).findIndex(([tag])=>tag==='metro-coffee');j++)await tap(p,'#fallback .next')
    await tap(p,'#fallback .compare button:last-child')
    assert.match(await p.textContent('#fallback h3'),/スタバの入口/)
    await tap(p,'#fallback .next')
    assert.match(await p.textContent('#fallback h3'),/丸い看板/)
    checkpoint('offline stills and cafe comparison without WebGL')
    await p.close()
  }
  assert.deepEqual(external,[]);assert.deepEqual(errors,[])
  assert.deepEqual(overlaps,[])
  console.log('all browser checks passed')
}finally{
  server.kill('SIGTERM')
  await browser.close()
  await fs.writeFile(out+'/'+(useWebKit?'webkit':'chrome')+'.json',JSON.stringify({report,errors,external,overlaps},null,2))
}
