// A short overview for sharing. All shots use live 3D geometry, including the
// two reverse angles on the cafe. The full walks are rendered by capture.mjs.
import {preview} from './paths.mjs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {chromium} from 'playwright'
import {fileURLToPath} from 'node:url'
import fs from 'node:fs/promises'
import {routes} from '../src/route.js'
import {soundtrack} from './foley.mjs'

process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const draft=process.argv.includes('--draft')
const fps=30,dir='build/highlights'
await fs.mkdir(dir,{recursive:true})
await fs.mkdir(preview,{recursive:true})
// Keep the full-HD copy for large displays. The small version is buffered
// as a Blob to allow seeking even when the static host returns HTTP 200.
async function compact(){
  const input=preview+'/Harajuku-40s.mp4'
  for(const pass of [1,2]){
    const result=pass===1?['-an','-f','null','-']:['-c:a','aac','-b:a','108k','-movflags','+faststart',preview+'/Harajuku-40s-mobile.mp4']
    const encoder=encode(['-i',input,'-vf','scale=1280:720:flags=lanczos','-c:v','libx264','-b:v','1430k','-threads','5','-preset','slow','-pix_fmt','yuv420p','-g','45','-pass',String(pass),'-passlogfile',dir+'/mobile',...result])
    encoder.stdin.end()
    await encoder.result
  }
}
if(process.argv.includes('--compact')){
  await compact()
  process.exit(0)
}
// Duration in tenths, route, start landmark, start/end offsets in metres,
// location line, main caption and optional camera direction.
const cuts=[
  [30,1,'start',0,4.17,'JR 原宿駅　山手線','駅から G’s 東京校まで','jr'],
  [23,1,'porch',2.05,6.31,'JR 原宿駅　東口','表参道改札を出て、交差点へ','city'],
  [20,3,'start',0,2.61,'明治神宮前〈原宿〉駅　千代田線','地下鉄なら1番出口へ','metro'],
  [30,3,'coffee',-5.25,.63,'代々木公園方面改札の先','正面はドーナツ店、その奥がスタバ','kiosk'],
  [25,3,'roundel',-5.12,-1.17,'1番出口への通路','ドーナツ店の左を直進','corner'],
  [25,3,'window',-.8,.77,'スタバの左側　1番出口側','右手にガラス越しの客席','window'],
  [25,3,'window',0,0,'スタバの右側　JR原宿駅側','お店の入口は反対の通路に','entry'],
  [27,3,'exitTurn',-6.61,1.96,'1番出口への通路','突き当たりを左へ','turn'],
  [25,3,'safe2',-2.78,.5,'1番出口を出て右へ','光る壁のロゴが目印','wall'],
  [23,3,'call',0,0,'丸いゲートの先の階段を下りる','インターホンで 011 を呼び出す','call'],
  [53,3,'campus',-2.73,4.27,'校舎への階段を下りた正面','木の板「G’s CREDO」の前で左へ','plaque'],
  [34,3,'sign',-2.54,.85,'ガラス扉を入って左が受付','青いサインをくぐって教室へ','sign'],
  [60,3,'lectern',-6.15,0,'G’s ACADEMY TOKYO','正面で光る講師卓に到着','goal']
].map(([tenths,n,id,a,b,place,caption,key])=>{
  const start=routes[n-1].mark[id]
  return {n,a:start+a,b:start+b,place,caption,key,length:tenths*3}
})
const count=cuts.reduce((a,k)=>a+k.length,0)
function prepare({cuts,count,draft}){
  const {w,ui,render}=window.qa
  const w0=draft?768:1920,h0=draft?432:1080,px=w0/1920
  const screen=document.querySelector('#scene')
  const movie=document.createElement('canvas')
  movie.width=w0;movie.height=h0
  const c=movie.getContext('2d',{alpha:false})
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
  render.resize(draft?1:4/3)
  const shade=c.createLinearGradient(0,h0*.52,0,h0)
  shade.addColorStop(0,'#03111500');shade.addColorStop(.61,'#0516198c');shade.addColorStop(1,'#041314f5')
  const mix=(a,b,f)=>a+(b-a)*f
  const clamp=x=>Math.min(1,Math.max(0,x))
  const smooth=x=>clamp(x)**2*(3-2*clamp(x))
  const ramp=(t,a,b)=>smooth((t-a)/(b-a))
  const ease=t=>t-.34*Math.sin(t*Math.PI*2)/(Math.PI*2)
  function shot(clip,u,seconds){
    const {key,n,a,b}=clip
    let v=ease(u)
    if(key==='goal')v=1-Math.pow(1-clamp(u/.737),1.38)
    if(key==='plaque')v=.32*ramp(u,-.15,.26)+.68*ramp(u,.26,1.11)
    w.goto(n,mix(a,b,v))
    w.time=seconds
    ui.opts.arrows=['jr','city','metro','corner','turn'].includes(key)
    if(key==='kiosk'){w.heading=.027;w.pitch=.024}
    if(key==='city'){w.pitch=.005;w.signalTime=1.01+seconds}
    if(key==='corner'){w.heading=mix(-.28,-.54,smooth(u));w.pitch=.004}
    if(key==='window'||key==='entry'){
      const windowSide=key==='window'
      w.inspect(windowSide?1:2)
      w.z+=(v-.5)*(windowSide?1.42:1.06)
      w.heading+=(v-.5)*(windowSide?-.286:.244)
    }
    if(key==='turn'){w.heading=ramp(u,.407,.958)*Math.PI*.5;w.pitch=mix(.048,-.053,ramp(u,.049,.411))+.108*ramp(u,.816,1)}
    if(key==='wall'){w.time+=6.6;w.heading=mix(1.097,1.352,ramp(u,.59,1.23))-.202*Math.sin(u*Math.PI);w.pitch=-.172}
    if(key==='call'){w.callTime=2.31*u;w.pitch=-.141;w.heading=-1.105+.051*(u-.5)}
    if(key==='plaque'){
      w.heading=mix(-Math.PI/2,-.056,ramp(u,.355,.645))
      w.pitch=-.087-.106*Math.sin(Math.PI*ramp(u,.426,.993))
    }
    if(key==='sign'){
      w.heading=.065+.727*(1-ramp(u,.044,.694))
      w.pitch=mix(-.168,.148,ramp(u,.105,.755))
    }
    if(key==='goal'){w.heading=0;w.pitch=mix(-.107,-.434,ramp(v,.363,1))}
    window.qa.draw()
  }
  function title({key,caption,place,n},frame){
    const color=n===1?'#a7de55':['wall','call','plaque','sign','goal'].includes(key)?'#ffdb38':'#56edc5'
    c.save();c.fillStyle=shade;c.fillRect(0,0,w0,h0)
    c.scale(px,px);c.textBaseline='middle'
    const line=(text,x,y,size,weight,fill)=>{
      c.font=weight+' '+size+'px "Helvetica Neue","Hiragino Sans",sans-serif'
      c.fillStyle=fill;c.fillText(text,x,y)
    }
    c.shadowColor='#041614ac';c.shadowBlur=10*px;c.shadowOffsetY=2*px
    c.fillStyle=color;c.beginPath();c.roundRect(85,857,12,42,4);c.fill()
    line(place,119,880,34,650,'#fcfffd')
    line(caption,82,965,key==='jr'?79:69,730,'#ffffff')
    c.shadowColor='transparent'
    c.fillStyle='#0d2429d9';c.beginPath();c.roundRect(1593,55,246,56,32);c.fill()
    c.textAlign='center'
    line('3D 案内　/　抜粋',1716,85,23,660,'#f0fff9')
    c.fillStyle='#f8ffff30';c.fillRect(0,1075,1920,5)
    c.fillStyle=color;c.fillRect(0,1075,1920*(frame+1)/count,5)
    c.restore()
  }
  window.getFrame=({i,f,frame})=>{
    const clip=cuts[i],samples=draft?1:2
    for(let k=0;k<samples;k++){
      const offset=.5+(k-(samples-1)/2)*.5
      shot(clip,(f+offset)/clip.length,(frame+offset)/30)
      c.globalAlpha=1/(k+1);c.drawImage(screen,0,0,w0,h0)
    }
    c.globalAlpha=1
    title(clip,frame)
    return {jpg:movie.toDataURL('image/jpeg',.965).slice(23),s:w.s,done:w.arrived,call:w.callTime}
  }
}

function encode(args){
  const ff=spawn('ffmpeg',['-y','-loglevel','error',...args],{stdio:['pipe','inherit','inherit']})
  ff.result=once(ff,'exit').then(([code])=>{if(code!==0)throw Error('ffmpeg exit '+code)})
  return ff
}
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling']})
const width=draft?768:1920,height=draft?432:1080
const frames=[]
let video,frame=0,distance=0
try{
  const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:1})
  p.on('pageerror',e=>console.error(e))
  await p.goto('http://127.0.0.1:5329/?qa')
  await p.waitForFunction(()=>!!window.qa,null,{timeout:60000})
  await p.evaluate(prepare,{cuts,count,draft})
  if(!draft)video=encode(['-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-threads','5','-preset','slow','-crf','18','-maxrate','3700k','-bufsize','6M','-g','60','-an',dir+'/picture.mp4'])
  for(const [i,clip] of cuts.entries()){
    let prev
    console.log(frame,clip.place)
    const keep=[2,Math.floor(clip.length*.5),clip.length-2]
    for(let f=0;f<clip.length;f++,frame++){
      if(draft&&!keep.includes(f))continue
      const {jpg,s,call,done}=await p.evaluate(param=>window.getFrame(param),{i,f,frame})
      const bytes=Buffer.from(jpg,'base64')
      if(draft)await fs.writeFile(dir+'/frame-'+String(i*3+keep.indexOf(f)).padStart(2,'0')+'.jpg',bytes)
      if(video&&!video.stdin.write(bytes))await once(video.stdin,'drain')
      if(prev!=null)distance+=Math.abs(s-prev)
      prev=s
      frames.push({s:i<2?frame*.046:s,d:distance,call,done})
    }
  }
}finally{
  if(video)video.stdin.end()
  await browser.close()
  if(video)await video.result
}
if(!draft){
  if(!frames.at(-1).done||frame!==count)throw Error('Incomplete edit')
  await soundtrack(dir+'/sound.pcm',frames,fps,routes[2])
  const out=preview+'/Harajuku-40s.mp4'
  const mux=encode(['-i',dir+'/picture.mp4','-f','s16le','-ar','48000','-ac','2','-i',dir+'/sound.pcm','-c:v','copy','-c:a','aac','-b:a','144k','-movflags','+faststart','-metadata','title=駅から G’s 東京校へ　3D道案内ダイジェスト','-shortest',out])
  mux.stdin.end()
  await mux.result
  console.log(out,frame/fps+'s',(await fs.stat(out)).size)
  await compact()
}
