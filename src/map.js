import {stationFrame,stationPoint,metropia} from './metro-route.js'
import {clamp} from './route.js'
const {PI,sin,cos}=Math
const ink='#1b2d31',build='#354749',floor='#51635e',soft='#45595c',road='#192a30',line='#71807a'
function setup(canvas){
  const d=Math.min(2.5,Math.max(1.5,devicePixelRatio))
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(w<1||h<1)return
  const width=Math.ceil(w*d),height=Math.ceil(h*d)
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
  const c=canvas.getContext('2d')
  c.setTransform(d,0,0,d,0,0)
  c.fillStyle=ink;c.fillRect(0,0,w,h)
  c.lineJoin='round';c.lineCap='round'
  return {c,w,h}
}
// The inset map uses the very same track points and turn radii as the walk.
export function drawMap(canvas,w,full=false){
  const ctx=setup(canvas)
  if(!ctx)return
  const {c,w:width,h:height}=ctx
  const wide=width>height*1.62
  const r=w.r,m=r.mark
  const rot=full?(wide?-PI/2:0):w.heading+PI
  const scale=full?Math.min((wide?height:width)/101,(wide?width:height)/187):
    width/(w.s>m.ring?18.5:w.s>m.outside?42:28)
  const midX=full?22:w.x,midZ=full?64:w.z
  const originX=width*.5,originY=height*(full?.5:.591)
  function xy(x,z){
    const u=(x-midX)*scale,v=(z-midZ)*scale
    return [originX+u*cos(rot)-v*sin(rot),originY+u*sin(rot)+v*cos(rot)]
  }
  function trace(points,color,weight){
    c.beginPath()
    for(const [i,p] of points.entries()){
      if(!i)c.moveTo(...p)
      else c.lineTo(...p)
    }
    c.lineWidth=weight;c.strokeStyle=color;c.stroke()
  }
  function dot(x,y,r,color,border){
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()
    if(border){c.lineWidth=1.5;c.strokeStyle=border;c.stroke()}
  }
  function txt(x,y,text,col,size,align='center'){
    c.font='600 '+size+'px "Helvetica Neue","Hiragino Sans","Yu Gothic",sans-serif'
    c.textAlign=align;c.textBaseline='middle'
    c.lineWidth=3;c.strokeStyle='#1b2d31dc';c.strokeText(text,x,y)
    c.fillStyle=col;c.fillText(text,x,y)
  }
  if(r.metro&&full){
    // Fold the stacked levels into a transit-style strip. A plan view would
    // put the two passes through B1 and the street on top of each other.
    const station=r.n===3?[['start','千代田線','B3']]:[['start','副都心線','B5'],['transfer','連絡通路','B4'],['chiyoda','千代田線','B3']]
    const items=[...station,['ticket','代々木公園方面改札','B1'],['coffee','ドーナツ店・スタバ','B1'],['outside','1番出口','地上'],['ring','丸いゲート',''],['call','呼び出し 011',''],['lectern','G’s 東京校 講師卓','']]
    const side=width>height*1.46
    const compact=side&&width<506
    const list=compact?items.filter(a=>!['transfer','call','ring'].includes(a[0])):items
    const x=width*.253,top=side?height*.54:height*.085,dy=(height-2*top)/(list.length-1),dx=(width-46)/(list.length-1)
    const pos=i=>side?[23+i*dx,top]:[x,top+i*dy]
    const idx=Math.max(0,list.findLastIndex(a=>m[a[0]]<=w.s+.16))
    const a=m[list[idx][0]],b=m[list[idx+1]?.[0]]
    const here=pos(idx+(b?clamp((w.s-a)/(b-a)):0))
    trace([pos(0),pos(list.length-1)],'#50e3ba',3)
    trace([pos(0),here],'#718984',3)
    for(const [i,[id,name,level]] of list.entries()){
      const [u,v]=pos(i)
      const col=i===idx?'#ffe05a':i<idx?'#adbcba':'#ffffff'
      dot(u,v,5,col,ink)
      if(side){
        const value=({start:r.n===4?'副都心線':'千代田線',ticket:'改札',coffee:'店前',lectern:'講師卓',call:'011',transfer:'連絡',ring:'ゲート'})[id]||name
        txt(u,v+(i%2?20:-20),value,col,10)
      }else{
        txt(u+17,v,name,col,clamp(width*.043,10,14),'left')
        if(level)txt(u-17,v,level,'#acbfbc',11,'right')
      }
    }
    dot(...here,7,'#ffdb34',ink)
    dot(...here,2.5,ink)
    return
  }
  c.save()
  c.translate(originX,originY);c.rotate(rot);c.scale(scale,scale);c.translate(-midX,-midZ)
  function rect(x,z,a,b,color){
    c.fillStyle=color;c.fillRect(x,z,a,b)
  }
  const underground=r.metro&&w.s<m.outside-.86
  if(underground){
    c.save()
    c.translate(stationFrame.x,stationFrame.z);c.rotate(-stationFrame.yaw)
    rect(-2,34,280,98,'#182a2e')
    if(r.n===4&&w.s<m.fUpper-.5){
      rect(248.33,1,12.24,137,floor)
      for(const x of [248.96,259.8])rect(x,0,.241,140,'#d1b965')
      rect(252,64.5,5,10.6,build)
      for(let j=0;j<15;j++)rect(252,64.5+j*.7,5,.153,line)
    }else if(r.n===4&&w.s<m.chiyoda-2){
      rect(225,66,42,20,floor);rect(165.7,71.36,60,6.29,floor)
      rect(150,72.24,15.7,4.997,soft)
      rect(252,66,5,9.1,build);rect(174.18,75,3.4,2.6,build)
      for(let j=0;j<9;j++)rect(259.63,72.93+j*1.15,1.67,.32,ink)
    }else if(w.s<m.upper-1){
      rect(6,68.33,199,12.34,floor)
      for(const z of [69.23,79.67])rect(6,z,201,.28,'#ceb565')
      for(const [x,a] of [[38.9,18.6],[69.3,15.6],[150,15.7]]){
        rect(x,71.62,a,5.21,build)
        for(let j=0;j<19;j++)rect(x+j*a/19,71.62,.17,5.21,line)
      }
    }else{
      rect(21.5,66.5,63,18.36,floor);rect(3.4,66.5,18.11,8.44,floor)
      rect(1.25,82.76,29.02,5.43,floor)
      rect(38.9,71.4,18.6,5.02,build);rect(69.3,72.25,15.58,3.53,build)
      rect(metropia.back,metropia.right,metropia.division-metropia.back,7.82,'#256657')
      rect(metropia.division,metropia.right,3.02,7.82,'#334849')
      rect(metropia.division,76.51,3.02,4.112,'#9f614d')
      rect(25.93,81.59,1.33,1.33,build)
      rect(29.1,83.57,7.84,1.29,'#749696')
      for(let j=0;j<7;j++)rect(41.43,76.685+1.13*j,2.14,.32,ink)
    }
    c.restore()
    if(w.s>=m.upper-1){
      rect(27.54,105.2,17.68,4.26,soft);rect(41.67,100,3.57,5.3,soft)
      for(let j=0;j<21;j++)rect(27.54+j*.62,105.2,.19,4.15,line)
      for(let j=0;j<9;j++)rect(41.67,100+j*.61,3.52,.17,line)
    }
  }else{
  // Pavements, station footprint, tracks, streets, and the building interior.
  rect(-45,-85,132,238,'#1d3433')
  rect(-20,-65,38,127,road)
  for(const x of [-4.67,5.83,10.52,14.41]){
    for(const b of [-.7,.7])rect(x+b,-61,.2,126,'#536565')
    for(let z=-44;z<63;z+=1.5)rect(x-1.09,z,2.1,.14,'#41565a')
  }
  for(const x of [-10.5,0]){
    rect(x-2.9,-60,7.05,92,floor)
    rect(x+2.7,-60,.22,80,'#a0904b')
    rect(x-2.26,0,3.68,11.7,build)
    for(let z=.2;z<11.7;z+=.76)rect(x-2.26,z,3.68,.18,line)
    rect(x+4.53,-54,2.5,75,soft)
    for(let z=-54;z<21;z+=4)rect(x+4.51,z,2.55,.22,ink)
  }
  rect(-13.88,11.7,16.76,4.95,floor)
  rect(-13.88,16.6,11.34,24,floor)
  rect(-13.89,40,26.89,19.83,floor)
  rect(-3,17,.42,22.7,'#96aeb1')
  rect(13,40,5.2,15.98,build)
  for(let j=0;j<10;j++)rect(13.1+j*.5,45.5,.18,5.03,line)
  for(let j=0;j<9;j++)rect(-1,42.51+j*1.465,2.05,.336,road)
  rect(18,-60,9,134,soft)
  rect(-20,60,42,14,soft)
  rect(41.5,0,52,74,soft)
  rect(47.5,-60,39.5,119,build)
  rect(41.5,94,47,56,soft)
  rect(-19,94,46,54,soft)
  rect(26.5,-48,15,213,road)
  rect(-26,74,130,20,road)
  for(let j=-33;j<66;j++){
    rect(33.93,j*2,.15,1,'#8d945e')
    rect(j*2,83.88,1,.15,'#8d945e')
  }
  for(let j=0;j<14;j++)rect(27+j*1.05,66.21,.58,6.53,'#758484')
  for(let j=0;j<18;j++)rect(44.28,74.49+j*1.103,6.45,.58,'#758484')
  for(const [x,z] of [[20,58],[15,70],[47.5,63],[55,70],[66,70],[44,53],[44,38],[44,25],[58,96],[69,96]]){
    dot(x,z,1.55,'#39644b')
    dot(x-.23,z-.22,1.09,'#48785d')
  }
  rect(38.59,100,34.4,47,build)
  rect(30,118,34,22,build)
  rect(48,100,5,5,floor)
  rect(53,102,6,5.97,floor)
  rect(39.8,104.96,13.3,4.38,floor)
  rect(43.44,109.25,3.35,19.08,floor)
  rect(46.75,122,7.51,5.68,floor)
  if(full||w.s>m.pantry){
    rect(45.06,124.48,3.3,7.3,floor)
    rect(39.91,131.65,13.7,17.86,floor)
    rect(47.69,132.1,.58,4.1,'#d7e8ef')
    rect(45.1,131.5,1.95,.23,'#86bcce')
    rect(45.14,125.98,.19,.78,'#bf986c')
    for(let j=0;j<3;j++)rect(44.1,136.02+j*.93,.83,.8,'#c2beb0')
    rect(41.07,135.53,1.78,4.91,build)
    for(const x of [40.3,47.5])rect(x,141.48,5.1,.2,build)
    for(const s of [-1,1])for(const x of [2.01,4.325])for(let j=0;j<2;j++)rect(45.93+s*x,142.46+3.02*j,1.06,2.14,build)
    rect(45.84,148.13,1.24,.72,'#e6b26d')
  }
  for(const [x,z] of [[53,102],[53,105.43],[48.33,122.24],[48.33,125.17]]){
    for(let j=0;j<8;j++)rect(x+.4*j,z,.17,2.42,'#364c50')
  }
  }
  c.restore()
  const shown=r.metro?r.points.filter(p=>underground?Math.abs(p.s-w.s)<36:p.s>m.east-.01):r.points
  const route=shown.map(p=>xy(p.x,p.z))
  const path=[...shown.filter(p=>p.s<w.s).map(p=>xy(p.x,p.z)),xy(w.x,w.z)]
  trace(route,'#122625',full?6:7)
  trace(route,'#55ecc2',full?3:4)
  trace(path,'#a5b9b7',full?3:3.4)
  const at=id=>{const p=r.at(m[id]);return xy(p.x,p.z)}
  if(full){
    const font=wide?9:11
    const large=wide?height>=185:width>=280&&height>305
    for(const id of ['start','gateTurn','porch','safe1','ring','call','lectern']){
      const [x,y]=at(id)
      dot(x,y,2.97,m[id]<w.s?'#adbbba':'#fff','#283737')
    }
    const labels=wide?[
      ['start','原宿駅',0,16],['gateTurn','表参道改札',-4,15],['porch','東口',-5,19],
      ['safe1','交差点',-10,-14],['ring','丸いゲート',-2,26],['lectern','G’s',0,26]
    ]:[
      ['start','原宿駅',12,-1,'left'],['gateTurn','表参道改札',-10,-17,'right'],
      ['porch','東口',9,1,'left'],['safe1','原宿駅前',12,5,'left'],
      ['ring','丸いゲート',-14,1,'right'],['call','011',16,6,'left'],['lectern','G’s 東京校',-13,0,'right']
    ]
    for(const [id,label,dx,dy,align] of labels){
      if(!large&&!['start','gateTurn','lectern','ring'].includes(id))continue
      const [x,y]=at(id)
      const pos=x+dx
      const len=label.length*font
      txt(align==='right'?Math.max(pos,len+5):align==='left'?Math.min(pos,width-len-4):clamp(pos,len/2+3,width-len/2-3),clamp(y+dy,9,height-9),label,'#f3f7f3',font,align)
    }
  }else{
    const [x,y]=at(underground?w.s<m.ticket?'ticket':w.s<m.store?'coffee':'outside':w.s<m.ring?'ring':'lectern')
    if(underground&&w.s>=m.beyond-6&&w.s<m.exitTurn){
      const [sx,sy]=xy(...stationPoint(metropia.window,79.04))
      dot(sx,sy,8,'#007751','#f5fff6');txt(sx,sy,'☕','#ffffff',9)
    }
    dot(x,y,4,'#fdfdf4',ink)
    const nx=width*.5+Math.min(width,height)*.405*sin(rot),ny=height*.5-Math.min(width,height)*.405*cos(rot)
    txt(nx,ny,'N','#f5f8e9',Math.max(9,width*.077))
  }
  const [x,y]=xy(w.x,w.z)
  const size=full?7:clamp(width*.075,7,13)
  c.save();c.translate(x,y);c.rotate(rot-w.heading-PI)
  dot(0,0,size*1.57,'#ffdb3435')
  c.beginPath();c.moveTo(0,-size*1.33);c.lineTo(size*.874,size*.986);c.lineTo(0,size*.56);c.lineTo(-size*.874,size*.986);c.closePath()
  c.lineWidth=2.5;c.strokeStyle='#122423';c.stroke()
  c.fillStyle='#ffdb34';c.fill();c.restore()
}
