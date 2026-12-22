import {preview} from './paths.mjs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {chromium} from 'playwright'
import {fileURLToPath} from 'node:url'
import fs from 'node:fs/promises'
import {routes} from '../src/route.js'
import {prepareFilm} from './film-frame.mjs'
import {soundtrack} from './foley.mjs'

process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const draft=process.argv.includes('--draft')
const double=process.argv.includes('--double')
const fps=double?60:30,width=draft?960:1920,height=draft?540:1080
const high=process.argv.includes('--supersample')&&!draft
const reuse=process.argv.includes('--audio')
const n=process.argv.includes('--chiyoda')?3:process.argv.includes('--fukutoshin')?4:process.argv.includes('--second')?2:1
const stem=(double?'build/double-':'build/guide-')+n
const title=(n>2?'明治神宮前〈原宿〉駅 '+(n===3?'千代田線':'副都心線')+' 1番出口':'原宿駅 '+n+'番線')+'から G’s 東京校の講師卓まで'+(double?'　2倍速':'')
const name=['Harajuku-to-Gs','Harajuku-to-Gs-2','Meijijingumae-Chiyoda-to-Gs','Meijijingumae-Fukutoshin-to-Gs'][n-1]
const out=preview+'/'+(double?(n>2?name:'Harajuku-Platform-'+n+'-to-Gs')+'-2x':name)+'.mp4'
await fs.mkdir('build/film',{recursive:true})
await fs.mkdir(preview,{recursive:true})
function ff(args){
  const child=spawn('ffmpeg',['-y','-hide_banner','-loglevel','error',...args],{stdio:['pipe','inherit','inherit']})
  child.result=once(child,'exit').then(([code])=>{if(code!==0)throw Error('ffmpeg exited '+code)})
  return child
}
const frames=[]
if(!reuse){
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling']})
  let video
  try{
    const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:1})
    p.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,500))})
    p.on('pageerror',e=>console.error(e))
    await p.goto('http://127.0.0.1:5329/?qa')
    await p.waitForFunction(()=>!!window.qa,null,{timeout:45000})
    await p.evaluate(prepareFilm,{double,fps,n,width,height,samples:high?2:1,scale:high?1.33334:1})
    if(!draft)video=ff(['-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-threads','6','-preset','medium','-crf',high?'17':'19','-maxrate',double?(high?'16500k':'10600k'):(high?'12500k':'8200k'),'-bufsize',double?'28M':'24M','-g',String(fps*2),'-pix_fmt','yuv420p','-an',stem+'-image.mp4'])
    let count=0
    const begin=Date.now()
    while(count<fps*300){
      const frame=await p.evaluate(jump=>window.movieFrame(jump),draft&&count?3:0)
      const data=Buffer.from(frame.data,'base64')
      const s=frame.state
      if(count%(fps*6)===0||draft||frame.end)console.log(n,count,s.sim.toFixed(1),s.s.toFixed(1),s.cue,Math.round((Date.now()-begin)/1000)+'s')
      if(draft||count%(fps*10)===0||frame.end)await fs.writeFile('build/film/'+(double?'2x-':'')+(draft?'draft-':'')+n+'-'+count+'.jpg',data)
      if(video&&!video.stdin.write(data))await once(video.stdin,'drain')
      frames.push(s)
      count++
      if(frame.end)break
    }
    if(!frames.at(-1).done)throw Error('Incomplete route')
    if(!draft)await fs.writeFile(stem+'.json',JSON.stringify(frames))
  }finally{
    if(video)video.stdin.end()
    await browser.close()
    if(video)await video.result
  }
}else frames.push(...JSON.parse(await fs.readFile(stem+'.json','utf8')))
if(!draft){
  if(double&&(!frames.at(-1).done||!frames.every(({speed,sim},i)=>speed===2&&Math.abs(sim-(i+1)*2/fps)<1e-5)))throw Error('2× route incomplete')
  await soundtrack(stem+'.pcm',frames,fps,routes[n-1],double)
  const entries=routes[n-1].sections.map(ch=>({title:ch.title,start:frames.findIndex(f=>f.at===ch.id)}))
  const meta=[';FFMETADATA1']
  for(const [i,ch] of entries.entries()){
    const end=entries[i+1]?.start??frames.length
    if(ch.start===-1||end<=ch.start)throw new Error('Missing chapter '+ch.title)
    meta.push('[CHAPTER]','TIMEBASE=1/'+fps,'START='+ch.start,'END='+end,'title='+ch.title)
  }
  await fs.writeFile(stem+'.txt',meta.join('\n')+'\n')
  const mix=ff(['-i',stem+'-image.mp4','-f','s16le','-ar','48000','-ac','2','-i',stem+'.pcm',
    '-f','ffmetadata','-i',stem+'.txt','-map_chapters','2','-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',
    '-metadata','title='+title,'-metadata','comment=練習用3Dモデル。実際の案内と信号をご確認ください。',
    '-shortest',stem+'-final.mp4'])
  mix.stdin.end();await mix.result
  await fs.copyFile(stem+'-final.mp4',out)
  console.log(out,frames.length+' frames',(frames.length/fps).toFixed(2)+' s')
}
