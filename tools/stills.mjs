import {preview} from './paths.mjs'
import {chromium} from 'playwright'
import {chapters} from '../src/chapters.js'
import fs from 'node:fs/promises'
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
const p=await browser.newPage({viewport:{width:1152,height:648}})
p.on('pageerror',e=>console.error(e))
try{
  await p.goto('http://127.0.0.1:5329/?qa&clean')
  await p.waitForFunction(()=>window.qa)
  await p.evaluate(()=>qa.render.resize(1.44))
  const seen=new Set()
  for(const n of [1,2,3,4]){
    for(const [tag,id,shift,_,__,az] of chapters(n)){
      if(seen.has(tag))continue
      seen.add(tag)
      await p.evaluate(({id,shift,n,az,tag})=>{
        qa.w.goto(n,0)
        qa.goto(n,qa.w.r.mark[id]+shift,0,az)
        if(tag==='pantry'){qa.w.pantry=0;qa.draw(true)}
      },{id,shift,n,az,tag})
      await p.screenshot({type:'jpeg',quality:88,path:'art/step-'+tag+'.jpg'})
    }
  }
  for(const [i,label] of ['front','window','entry'].entries()){
    await p.evaluate(i=>{qa.w.goto(3,0);qa.w.goto(3,qa.w.r.mark.coffee);qa.w.inspect(i);qa.draw(true)},i)
    await p.screenshot({type:'jpeg',quality:90,path:'art/step-cafe-'+label+'.jpg'})
  }
  await p.setViewportSize({width:1920,height:1080})
  await p.goto('http://127.0.0.1:5329/?qa')
  await p.waitForFunction(()=>window.qa)
  await fs.mkdir(preview,{recursive:true})
  await p.evaluate(()=>qa.goto(1,'start'))
  await p.screenshot({type:'jpeg',quality:94,path:preview+'/Harajuku-to-Gs.jpg'})
  await p.setViewportSize({width:1200,height:630})
  await p.evaluate(async()=>{
    qa.ui.toggleHUD()
    document.getElementById('unhide').hidden=true
    qa.render.resize(1)
    qa.goto(1,'start')
    const overlay=document.createElement('div')
    overlay.style.cssText='position:fixed;inset:0;display:flex;flex-direction:column;justify-content:end;padding:56px 64px;color:white;background:linear-gradient(15deg,#061527f9,rgba(8,20,28,.65) 37%,transparent 72%);font-family:"Hiragino Sans",sans-serif;letter-spacing:.02em'
    overlay.innerHTML='<div style="display:flex;align-items:center;gap:20px;font-size:24px;font-weight:700"><b style="display:inline-block;color:#152025;background:#ffda34;padding:6px 18px;border-radius:7px;letter-spacing:.07em">3D 道案内</b>山手線 ・ 千代田線 ・ 副都心線</div><div style="font-size:51px;font-weight:710;margin:21px 0 8px">原宿駅・明治神宮前駅から</div><div style="font-size:77px;line-height:1.13;letter-spacing:-.025em;font-weight:830">G’s 東京校<span style="font-size:55px"> へ</span></div>'
    document.body.appendChild(overlay)
    await document.fonts.ready
  })
  await p.screenshot({type:'jpeg',quality:92,path:'og.jpg'})
  console.log('Saved',seen.size,'guide views, title frame and OG image')
}finally{await browser.close()}
