// Runs inside the local QA browser. The GPU view and path are exactly the same
// as in the interactive edition. The 2D pass only adds wayfinding captions.
export function prepareFilm({fps=30,n=1,width=1920,height=1080,samples=2,scale=1,double=false}){
  const {w,ui}=window.qa
  const scene=document.querySelector('#scene')
  const film=document.createElement('canvas')
  film.width=width;film.height=height
  const c=film.getContext('2d',{alpha:false})
  c.imageSmoothingEnabled=true
  c.imageSmoothingQuality='high'
  qa.render.resize(scale)
  const px=width/1920
  let wall=0,linger=0,frame=0
  w.time=0;w.goto(n,0)
  ui.opts.arrows=true
  const clamp=x=>Math.min(1,Math.max(0,x))
  const angle=x=>Math.atan2(Math.sin(x),Math.cos(x))
  let rate=1
  if(double){
    const speed=document.querySelector('#speed')
    speed.click();speed.click()
    document.querySelector('#play').click()
    if(w.speed!==2||!w.auto)throw Error('Failed to start 2× guidance')
  }
  function tick(real){
    wall+=real
    if(double){
      if(w.arrived)linger+=real
      w.step(real*w.speed)
      return
    }
    if(wall<1.72){w.step(real);return}
    if(w.arrived){linger+=real;w.step(real);return}
    if(!w.auto)w.setAuto(true)
    // Spend more time where people need to read a sign or see a turn.
    const {r,s}=w,m=r.mark
    const corner=Math.abs(angle(r.at(s+1.68).az-r.at(s-.7).az))
    const stairs=r.stairs.some(([a,b])=>s>a-.8&&s<b+.4)
    let target=stairs?1.66:2.26
    if(s<m.lead+1||s>=m.ring||s>m.gateTurn-2&&s<m.ticket+1)target=1.52
    if(n===4&&((s>m.link&&s<m.elevator-5.2)||(s>m.along+1&&s<m.escalator-7.1)))target=2.89
    if(r.metro&&s>m.ticket-2.1&&s<m.exitTurn)target=1.28
    if(r.metro&&s>m.exitL2-2.1&&s<m.ring)target=1.39
    if(s>=m.doorTurn-4&&s<m.down3+.5)target=1.19
    if((s>m.campus-1&&s<m.campus+1.2)||s>m.light+.26)target=1.18
    if(s>m.classroom)target=1.045
    target=Math.max(1.031,target/(1+corner*.93))
    if(w.stopped)target=1.35
    if(w.onCall)target=1
    rate+=(target-rate)*(1-Math.exp(-real*6))
    w.step(real*rate)
  }
  const ink='#102226',yellow='#ffda34',pale='#f3f7f4',green='#97d752'
  const metro=n>=3
  const code=metro?(n===3?'C':'F'):'JY'
  const line=metro?(n===3?'千代田線':'副都心線')+'　1番出口':'山手線 '+(n===1?'内回り':'外回り')+'　'+n+'番線'
  const color=metro?(n===3?'#009b7a':'#a86e44'):green
  function rect(x,y,a,b,r,col){
    c.fillStyle=col;c.beginPath();c.roundRect(x,y,a,b,r);c.fill()
  }
  function text(t,x,y,size,col=pale,weight=650,align='left',max=1300){
    c.textAlign=align;c.font=weight+' '+size+'px "Helvetica Neue","Hiragino Sans","Yu Gothic",sans-serif'
    c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y,max)
  }
  const shade=c.createLinearGradient(0,0,0,height)
  shade.addColorStop(0,'rgba(4,16,23,.68)')
  shade.addColorStop(.19,'rgba(6,13,19,.0)')
  shade.addColorStop(.68,'rgba(6,13,19,0)')
  shade.addColorStop(1,'rgba(2,16,19,.82)')
  function overlay(){
    c.save()
    c.fillStyle=shade;c.fillRect(0,0,width,height)
    c.scale(px,px)
    const {cue,section,r,s}=w
    // Route number and current landmark remain in the same places.
    rect(54,48,64,64,metro?32:16,color);rect(59,53,54,54,metro?27:11,pale)
    text(code,86,68,20,ink,800,'center');text(metro?(n===3?'03':'15'):'19',86,92,26,ink,800,'center')
    c.shadowBlur=14;c.shadowColor='#0e202cdc';c.shadowOffsetY=3
    text((metro?'明治神宮前駅':'原宿駅')+'  →  G’s 東京校',139,81,40,'#ffffff',700)
    c.shadowBlur=0;c.shadowOffsetY=0;c.shadowColor='transparent'
    rect(53,132,283,45,26,'#122228e2')
    rect(77,149,13,13,7,color)
    text(line,102,155,22,pale,600)
    if(double){
      rect(346,132,88,45,23,'#ffdb3d')
      text('2×',390,155,28,ink,780,'center')
    }
    const stage=section.title
    c.font='600 26px "Hiragino Sans",sans-serif'
    const len=c.measureText(stage).width+122
    rect(1864-len,50,len,57,29,'#102227e6')
    text(String(section.i+1).padStart(2,'0'),1889-len,79,25,green,750)
    rect(1939-len,65,1,27,0,'#eafff479')
    text(stage,1961-len,79,26,pale,650)
    // Two-line instructions use the same arrows and phrasing as the simulator.
    const width2=954,x=960-width2/2,y=871
    c.shadowBlur=24;c.shadowColor='#0412186e';c.shadowOffsetY=3
    rect(x,y,width2,153,27,'#0d2025ed')
    c.shadowBlur=0;c.shadowColor='transparent';c.shadowOffsetY=0
    rect(x+26,y+23,94,94,21,w.arrived?'#58eac4':w.stopped?'#ff8258':yellow)
    const path=document.querySelector('#dir svg path')
    c.save();c.translate(x+42,y+39);c.scale(2.57,2.57)
    c.lineCap='round';c.lineJoin='round'
    c.lineWidth=Number(path.parentElement.getAttribute('stroke-width'))
    c.strokeStyle=ink;c.stroke(new Path2D(path.getAttribute('d')));c.restore()
    text(cue.title,x+150,y+48,42,'#ffffff',700,'left',772)
    text(cue.detail,x+151,y+99,27,'#dfebea',500,'left',768)
    rect(x+31,y+133,width2-62,4,3,'#516466')
    const part=s/r.length
    if(part>.003)rect(x+31,y+133,part*(width2-62),4,2,green)
    for(const mark of [...r.sections,{s:r.length}]){
      const d=mark.s/r.length
      rect(x+27+d*(width2-62),y+131,8,8,4,d<=part?green:'#bac6c3')
    }
    if(w.onCall){
      rect(684,781,552,72,22,'#102227eb')
      text('0 1 1'.slice(0,1+Math.min(2,Math.floor(w.callTime/.56))*2),720,817,38,'#73f2c5',750)
      text(w.callTime<1.62?'番号を入力':w.callTime<2.4?'呼び出し中':w.callTime<4.82?'G’s 東京校　応答中':'扉が開きます',875,818,26)
    }
    if(wall<5.2||w.stopped||w.arrived){
      c.shadowBlur=9;c.shadowColor='#09151ae0'
      text('練習用 3D モデル',1865,1005,21,'#f9fbf6',600,'right')
    }
    c.restore()
  }
  window.movieFrame=(jump=0)=>{
    if(jump)for(let k=0;k<jump*fps;k++)tick(1/fps)
    for(let i=0;i<samples;i++){
      tick(1/(fps*samples))
      qa.draw()
      c.globalAlpha=1/(i+1)
      c.drawImage(scene,0,0,width,height)
    }
    c.globalAlpha=1
    overlay()
    return {
      data:film.toDataURL('image/jpeg',samples>1?.968:.941).slice(23),
      state:{frame:frame++,speed:w.speed,s:w.s,sim:w.time,d:w.distance,call:w.callTime,stopped:w.stopped,at:w.section.id,cue:w.cue.title,done:w.arrived},
      end:linger>=(double?2.45:3.55)
    }
  }
}
