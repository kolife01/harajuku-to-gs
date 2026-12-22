import {group,zones,box,steel,metal,white,lamp,pole,warm,art,label,rect,type,face,ao,glow,flat,rail,pi,half,sides} from '../world.js'
import {warning,tactile,flight} from '../steps.js'
import {exitFlights,levels as L,stationFrame} from '../metro-route.js'
import {floor,ceiling,strip,lining,tunnel,ribs,tile,slats,badge,blue,yellow,ink} from './fittings.js'
import {buildHall} from './concourse.js'
import {buildLines} from './lines.js'

function stair(){
  const g=zones.mStairs
  for(let i=0;i<4;i+=2){
    const [,x,z,y]=exitFlights[i], [,u,,h]=exitFlights[i+1]
    flight(g,x,y,z,half,4.057,u-x,h-y,Math.round((h-y)/.17),'exit',0x968e84)
    for(let k=1;k<Math.round((h-y)/.17);k+=6){
      face(g,label('↑ のぼり','#123260','#fff',4,.57),x+.3*k-.005,y+k*.17+.091,z-.846,.44,.114,-half)
      face(g,label('↓ くだり','#e9e9e6','#344361',4,.57),x+.3*k-.005,y+k*.17+.091,z+.87,.44,.114,-half)
    }
  }
  tunnel(g,exitFlights,half,4.078,{color:0xd7c68b,ceiling:2.835})
  const middle=group(g,32.94,-2.2,107.3)
  warning(middle,.452,0,0,3.954,half)
  warning(middle,3.328,0,0,3.954,half)
  flat(middle,label('↑','#27477a','#fff',1,.711),1.897,.017,-1.01,.391,.391,-half)
  for(const [x,y] of [[32.94,-2.2],[36.74,-2.2],[41.24,.35]]){
    box(g,0xe8e1cf,x,y+3.327,107.3,1.036,1.104,4.299)
    for(const side of sides)box(g,tile,x,y+1.58,107.3+side*2.174,1.778,3.713,.29,0,0,0,0xd7c68b)
  }
  const k=group(g,0,.35,0)
  floor(k,41.24,45.278,105.1,109.428)
  ceiling(k,41.24,45.28,105.143,109.43,2.702,true,0)
  lining(k,45.321,105.04,45.321,109.416,2.804,0xd7c68b,tile)
  lining(k,41.242,109.412,45.332,109.412,2.804,0xd7c68b,tile)
  strip(k,45.04,2.493,107.3,.097,3.429)
  strip(k,42.887,2.493,109.128,2.782,.112)
  for(const y of [.72,.941]){
    rail(k,metal,[41.24,y,109.123],[45.038,y,109.123],.031)
    rail(k,metal,[45.038,y,109.123],[45.038,y,105.1],.031)
  }
  warning(k,41.771,0,107.3,3.381,half)
  warning(k,43.45,0,105.65,3.129)
  tactile(k,41.763,0,107.31,43.166,107.31)
  tactile(k,43.166,0,107.31,43.166,105.578)
  const s=zones.exit
  flight(s,43.45,.35,105.1,pi,3.438,5.1,2.89,17,'station',0xb6b7b1)
  for(const d of sides){
    const x=43.45+d*1.81
    box(s,ribs,x,2.969,102.506,.186,5.83,5.181,0,0,0,0xd7dcda)
    for(let i=0;i<3;i++){
      steel(s,0x767e80,x-d*.101,4.311,100.083+i*1.74,.069,3.053,.056)
    }
    steel(s,0x828984,x-d*.042,4.599,100.008,.16,2.943,.161)
    for(const y of [.69,.945])rail(s,metal,[x-d*.269,L.surface+y,100.201],[x-d*.269,L.surface+y,99.68],.033)
    box(s,lamp,x-d*.14,5.633,102.411,.112,.078,4.691)
  }
  box(s,slats,43.45,5.941,102.124,3.76,.188,5.972,0,0,0,0xc8c8bd)
  box(s,slats,43.45,4.497,105.177,3.734,2.89,.191,0,0,0,0xc4cabc)
  for(let i=0;i<3;i++)strip(s,43.45,5.762,100.464+1.664*i,.134,1.405)
  const header=art(1322,182,(c,w,h)=>{
    rect(c,'#edf2e6',0,0,w,h);rect(c,'#029fca',0,0,178,h)
    type(c,'M',89,85,129,'white','center',800)
    badge(c,267,92,147,'C03');badge(c,426,92,147,'F15')
    type(c,'明治神宮前〈原宿〉駅',526,62,62,ink,'left',700,597)
    type(c,'Meiji-jingumae 〈Harajuku〉 Sta.',534,137,35,ink,'left')
    rect(c,yellow,w-173,0,173,h);type(c,'1',w-89,94,155,ink,'center',800)
  })
  box(s,0x393f42,43.466,5.691,99.811,3.844,.637,.368)
  face(s,header,43.466,5.695,99.619,3.717,.513,pi)
  face(s,label('1 番出口　　Exit 1','#ffda32','#232520',6.21,.642),43.447,5.551,100.011,2.044,.335)
  warning(s,43.45,L.surface,99.467,3.192)
  tactile(s,43.45,L.surface,99.448,43.45,98.339)
  // Local information sign at the head of Exit 1.
  const map=art(456,692,(c,w,h)=>{
    rect(c,'#f3f1dd',0,0,w,h)
    type(c,'←　NHK放送センター',18,46,36,blue,'left')
    type(c,'NHK Broadcasting Center',104,82,21,blue,'left')
    type(c,'←　国立代々木競技場',18,132,36,blue,'left')
    type(c,'Yoyogi National Stadium',104,169,21,blue,'left')
    rect(c,'#d0cba9',13,201,w-26,h-213)
    rect(c,'#8cbc5d',14,203,179,220);rect(c,'#a8bf62',14,521,242,157)
    for(let i=0;i<22;i++){
      rect(c,'#f2f3e4',213+i*12,204,4,470)
      rect(c,'#efefdc',209,209+i*21,227,4)
    }
    rect(c,'#f9fbf4',13,454,w-26,31)
    rect(c,'#f9fbf4',245,207,28,454)
    rect(c,'#53595c',200,203,10,469)
    rect(c,'#e5493c',278,492,22,22)
    type(c,'現在地',299,545,24,'#6a2f1c')
  })
  const a=group(s,42.429,L.surface,95.817,.382)
  steel(a,0x786f62,0,1.217,0,1.166,1.836,.162)
  face(a,map,0,1.229,.088,1.117,1.736)
  for(const d of sides)pole(a,metal,d*.614,1.083,0,.041,2.166)
  steel(a,0x6a6455,-.576,1.38,-.129,.321,2.76,.119)
  face(a,label('i','#6a6455','#fff',1,.89),-.579,2.526,-.054,.294,.293)
  pole(s,0x44494c,44.815,L.surface+2.872,94.75,.106,5.752)
  box(s,0x8e9e7a,44.521,L.surface+.672,95.11,.64,1.324,.563)
}
function signWall(){
  const g=group(zones.exit,47.212,L.surface,99.69,pi)
  box(g,0x5d6266,0,.696,0,3.545,1.391,.431)
  box(g,0x969894,0,.244,.218,3.528,.487,.097)
  box(g,0x8e908c,0,.498,.277,3.554,.06,.088)
  box(g,0x666968,0,1.382,.111,3.608,.104,.424)
  for(const y of [.528,1.324])box(g,warm,0,y,.285,3.497,.024,.031)
  const faceplate=art(1568,347,(c,w,h)=>{
    rect(c,'#928876',0,0,w,h)
    for(let x=0;x<w;x+=42)for(let y=-82;y<h;y+=82){
      const top=y+(x%84?0:41)
      rect(c,'#fbf7e3',x+2,top+2,40,80);rect(c,'#e2ddd4',x+5,top+5,35,74)
    }
    const l=c.createLinearGradient(0,0,0,h)
    for(const [k,v] of [[0,'#fff2c8'],[.26,'#fff5cf22'],[.62,'#ffffff00'],[1,'#fff1bc']])l.addColorStop(k,v)
    rect(c,l,0,0,w,h)
    type(c,'g',165,123,279,'#1b1c21','center',900)
    rect(c,'#1b1c21',202,30,36,36)
    type(c,'BASE for GEEK G’s',316,176,119,'#151619','left',700,961)
    type(c,'B1F',1413,210,82,'#191a20','center',600)
  })
  faceplate.color.setRGB(1.16,1.13,1.058)
  face(g,faceplate,0,.928,.222,3.492,.767)
  for(const y of [.542,1.301])face(g,glow,0,y,.287,4.75,.498,0,0,0,0x96724a)
  ao(g,0,0,.025,4.722,1.01)
}
export function makeMetro(){
  const gates=buildHall(),lines=buildLines()
  for(const root of [zones.cLine,zones.cUp,zones.fLine,zones.fLink,zones.mHall]){
    root.position.set(stationFrame.x,0,stationFrame.z)
    root.rotation.y=stationFrame.yaw
  }
  stair();signWall()
  return w=>{if(w.r.metro){gates(w);if(w.s<=w.r.mark.gateTurn+1)lines(w)}}
}
