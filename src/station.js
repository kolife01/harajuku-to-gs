import {T,group,zones,box,face,pole,steel,metal,rail,span,flat,ao,art,tiled,crop,label,rect,type,half,pi,sides,glow,lamp,tube,glass,wood,stone,white,charcoal,lit,rnd,spot} from './world.js'
import {top as Y,street as G} from './route.js'
import {exitSigns,hanging,emergency,east,gateText,metro,hallExit,direction} from './signs.js'
import {flight,tactile,warning} from './steps.js'

const plaster=0xe6e1d6,al=0xc6c4bb,mullion=0x858a86,black=0x263035
const floor=(g,x,z,w,d,c=0xc2bdb4,y=Y)=>box(g,stone,x,y-.205,z,w,.41,d,0,0,0,c)
const railLine=(g,a,b,r=.034)=>rail(g,metal,a,b,r)
const posters=(g,x,y,z,i,ry=pi,w=1.36,h=1.29)=>{
  box(g,metal,x,y,z,w+.085,h+.085,.079,ry)
  face(g,crop('posters',.5*(i%2),.5*(Math.floor(i/2)%2),.5,.5,.86),x+.045*Math.sin(ry),y,z+.045*Math.cos(ry),w,h,ry)
}
const tileGrid=art(1024,1024,(c,w,h)=>{
  rect(c,'#efeee8',0,0,w,h)
  for(let i=0;i<14;i++)for(let j=0;j<14;j++){
    rect(c,(i+j)%2?'#dcdddc':'#e5e1da',i*73+1,j*73+1,71,71)
    type(c,'✣',i*73+36,j*73+36,31,(i+j)%2?'#bd6743':'#80977e')
  }
},false)
function glassWall(g,x,z,ry,w,base,h,spacing=2){
  const frame=group(g,x,base,z,ry)
  const n=Math.ceil(w/spacing),unit=w/n
  box(frame,al,0,.155,0,w,.31,.31)
  box(frame,al,0,h-.125,0,w,.25,.29)
  for(let j=0;j<=n;j++){
    const u=-w/2+unit*j
    box(frame,mullion,u,h/2,0,.059,h,.135)
    box(frame,0xedece2,u,h/2,.082,.043,h,.062)
    if(j<n)face(frame,glass,u+unit*.5,h/2,0,unit-.048,h-.37)
  }
  for(let i=1;i<Math.ceil(h/1.92);i++)box(frame,0x9e9d97,0,h/Math.ceil(h/1.92)*i,0,w,.053,.083)
  for(const r of [.76,.97])railLine(frame,[-w/2,r,.315],[w/2,r,.315])
  for(let i=0;i<=n;i++)pole(frame,metal,-w/2+i*unit,.495,.315,.023,.99)
}
function walkways(){
  const g=zones.deck
  floor(g,-5.32,14.175,17.02,4.95)
  floor(g,-8.185,28.35,11.29,23.4)
  box(g,0xd3d1c7,2.89,Y+1.975,14.1,.22,4.07,5.3)
  box(g,plaster,-5.51,Y+1.954,11.66,6.09,3.9,.22)
  box(g,plaster,-13.92,Y+1.96,25.21,.329,4.08,29.79)
  box(g,plaster,.154,Y+1.989,16.638,5.563,4,.182)
  face(g,tileGrid,.17,Y+1.557,16.531,5.28,3.1,pi)
  box(g,0x8d8273,.04,Y+.101,16.52,5.46,.198,.039)
  box(g,plaster,-5.37,Y+3.873,14.15,17.1,.276,5.04)
  for(let k=0;k<33;k++)box(g,0x9c9c93,-13.5+.5*k,Y+3.725,14.17,.009,.011,5)
  for(const x of [-12.4,-10.2,-7.4,-5.4,-2.36,-.49,1.52]){
    box(g,0x78766e,x,Y+3.724,14.46,.355,.075,1.27)
    box(g,lamp,x,Y+3.667,14.46,.314,.063,1.218)
  }
  for(const [k,x] of [-7.19,-5.44,-3.69].entries())posters(g,x,Y+1.57,11.814,k,0,1.48,1.54)
  const board=direction('東口・西口','East & West Exits',half)
  hanging(g,board,-.51,Y+2.695,16.22,2.36,.601,pi,Y+3.69)
  hanging(g,hallExit,-4.55,Y+2.808,14.35,2.492,.61,half,Y+3.69)
  const greenP=direction('2　新宿・池袋方面','Yamanote Line · for Shinjuku',pi,'#488734','#fff',5)
  hanging(g,greenP,-10.93,Y+2.675,11.862,3.51,.618,0,Y+3.66)
  const greenB=direction('1　渋谷・品川方面','Yamanote Line · for Shibuya',pi,'#488734','#fff',5)
  hanging(g,greenB,-.478,Y+2.74,11.862,3.51,.618,0,Y+3.66,exitSigns[1])
  for(const x of [-13.16,-8.41,-2.71,1.8]){
    for(let h of [.72,.94])railLine(g,[x,Y+h,11.96],[x,Y+h,13.19])
    for(let z of [12.08,12.82,13.18])pole(g,metal,x,Y+.467,z,.029,.93)
  }
  tactile(g,-.45,Y,12.74,-.45,14.4)
  tactile(g,-.45,Y,14.4,-10.95,14.4)
  tactile(g,-10.95,Y,12.74,-10.95,14.4)
  tactile(g,-10.95,Y,14.4,-9.68,18.2)
  tactile(g,-9.68,Y,18.2,-6.65,23.4)
  tactile(g,-6.65,Y,14.4,-6.65,23.4)
  tactile(g,-6.65,Y,23.4,-5.4,38.2)
  const noEntry=label('⛔ 進入禁止　No Entry','#fafaf7','#a73426',5.6,.55)
  const washroom=label('↑　化粧室　Toilets','#fcfaf6','#1c2629',5.1,.55)
  const info=label('コインロッカー　Lockers','#192426','#fff',5.9,.59)
  hanging(g,washroom,-9.869,Y+2.795,21.81,2.13,.412,pi,Y+4.29,noEntry)
  hanging(g,info,-9.96,Y+2.695,33.39,2.46,.417,pi,Y+4.29)
  for(const z of [22.5,34.8]){
    hanging(g,exitSigns[0],-6.14,Y+2.877,z,3.846,.586,pi,Y+4.26,greenP)
    emergency(g,-5.04,Y+3.492,z-.12)
    pole(g,al,-5.04,Y+3.975,z-.12,.017,.89)
  }
  box(g,0xe6e5de,-8.08,Y+4.445,28.34,11.9,.296,23.99)
  for(let j=0;j<116;j++)box(g,0x9b998f,-13.615+j*.098,Y+4.29,28.39,.007,.029,23.72)
  for(let j=0;j<8;j++)for(const x of [-11.62,-8.66,-5.9,-3.76]){
    spot(g,x,Y+4.258,17.95+j*2.91)
  }
  glassWall(g,-2.59,28.35,-half,23.47,Y,4.409,1.86)
  box(g,0x854b35,-12.55,Y+2.186,27.26,2.46,4.399,19.329)
  for(let j=0;j<41;j++)box(g,0x62382b,-11.302,Y+.061+j*.106,27.26,.026,.009,19.311)
  for(let j=0;j<3;j++){
    const z=22.4+4.1*j
    box(g,0x363736,-11.207,Y+1.604,z,.29,3.18,2.418)
    box(g,0x232729,-11.052,Y+1.41,z,.032,2.814,1.83)
    face(g,label(j===0?'女性　Women':j===1?'男性　Men':'バリアフリー',j===0?'#902e31':j===1?'#205689':'#2d4446','#fff',4,.51),-11.043,Y+2.947,z,2.153,.43,half)
    for(const s of sides)box(g,0x726759,-11.019,Y+1.362,z+s*.963,.098,2.724,.123)
    flat(g,j?label('Men','#415773','#e6dfd6',2):label('Women','#74433d','#e5e0d7',2),-10.442,Y+.012,z,1.647,.798,half)
  }
  for(let j=0;j<11;j++)for(let k=0;k<4;k++){
    const z=33+j*.363,y=Y+.38+k*.58
    box(g,(j+k)%2?0xbcbcaf:0xc6c9bd,-10.993,y,z,.637,.571,.357)
    box(g,0x46534b,-10.665,y+.145,z+.093,.024,.157,.069)
    steel(g,0x77756f,-10.643,y+.125,z+.086,.038,.032,.069)
  }
  for(const z of [17.2,37.5]){
    const px=z<20?-12.36:-10.8
    box(g,0xf1ecdc,px,Y+2.18,z,.655,4.3,.673)
    box(g,0xa19c8b,px,Y+.09,z,.688,.19,.696)
    posters(g,px+.354,Y+1.799,z,3,half,.529,.75)
    if(z<20)posters(g,px,Y+1.679,z-.348,1,pi,.519,.734)
  }
}
const arrow=art(128,128,(c)=>{
  rect(c,'#0b1a18',0,0,128,128)
  c.fillStyle='#44fa54'
  c.beginPath();c.moveTo(64,10);c.lineTo(120,79);c.lineTo(82,79);c.lineTo(82,117);c.lineTo(46,117);c.lineTo(46,79);c.lineTo(8,79);c.fill()
})
const pass=art(192,141,(c)=>{
  rect(c,'#152933',0,0,192,141);rect(c,'#35b7ed',4,6,184,130)
  c.lineWidth=8;c.strokeStyle='#e9fcff';c.beginPath();c.ellipse(96,72,70,54,0,0,pi*2);c.stroke()
  type(c,'IC',96,75,63,'white')
})
function gates(){
  const g=zones.station,open=[]
  const housing=label('IC 専用','#23364a','#f4fcff',2.4)
  for(let i=0;i<12;i++){
    const z=42.5+i
    const color=i===1?0xeb9ab9:0x60b742
    ao(g,0,Y,z,3.545,.784)
    steel(g,0x969993,0,Y+.444,z,2.09,.882,.269)
    box(g,0x262d30,0,Y+.915,z,1.901,.121,.278)
    box(g,0x333737,0,Y+.076,z,2.14,.138,.277)
    for(const s of sides){
      box(g,color,0,Y+.707,z+s*.135,2.05,.111,.009)
      box(g,0x252b2f,.951*s,Y+.873,z,.263,.109,.277,0,0,-.423*s)
      box(g,color,1.053*s,Y+.444,z,.097,.765,.271)
      box(g,0x1b231f,1.103*s,Y+.669,z,.012,.233,.244)
      face(g,i===1||i===11?label('×','#190d21','#ff5353',1):arrow,1.114*s,Y+.674,z,.186,.184,s*half)
      face(g,housing,1.111*s,Y+.43,z,.228,.094,s*half)
      box(g,0x2d363a,.724*s,Y+.983,z,.263,.052,.23)
      flat(g,pass,.727*s,Y+1.011,z,.195,.155,half*s)
      box(g,0x1f2227,.319*s,Y+1.009,z,.17,.126,.244,0,0,s*.32)
      box(g,0x8ec885,.377*s,Y+1.041,z,.069,.06,.224,0,0,s*.32)
      steel(g,0x959894,.035,Y+.526,z+s*.148,.184,.296,.022)
    }
    if(i===11)continue
    for(let k of sides){
      const leaf=group(g,.617,Y,z+.5+k*.359)
      const passing=i===5
      if(passing)open.push([leaf,k])
      box(leaf,passing?0x244742:0x1c2829,0,.646,-k*.183,.043,.39,.36)
      box(leaf,0x4ba44d,0,.828,-k*.183,.05,.044,.357)
      if(!passing)leaf.rotation.y=i%3===1?0:half*k
    }
  }
  hanging(g,exitSigns[0],0,Y+2.751,46.72,6.945,1.043,-half,Y+4.894,gateText)
  const news=art(1536,199,(c,w,h)=>{
    rect(c,'#0e1213',0,0,w,h)
    type(c,'東京メトロへのお乗り換えは東口へ',w/2,65,77,'#ff664c')
    type(c,'For the Tokyo Metro, use the East Exit.',w/2,151,54,'#ffc272')
    for(let j=0;j<w;j+=4)rect(c,'#19161440',j,0,1,h)
  })
  hanging(g,news,0,Y+2.754,51.917,3.228,.445,-half,Y+4.67,news)
  return state=>{for(const [leaf,s] of open)leaf.rotation.y=-state.gate*s*half}
}
function kiosk(g){
  box(g,plaster,4.48,Y+1.689,56.7,11.2,3.378,5.912)
  box(g,black,4.08,Y+3.415,53.731,10.54,.19,.39)
  box(g,0x473f37,.66,Y+1.677,53.686,2.668,3.19,.124)
  face(g,glass,.66,Y+1.96,53.567,2.38,1.722,pi)
  face(g,label('ご案内　Information','#393c3d','#fff',6),.645,Y+2.881,53.586,2.141,.355,pi)
  box(g,0xd1d3cb,.688,Y+.47,53.449,2.39,.94,.416)
  for(let j=0;j<5;j++){
    const x=3.017+j*1.117
    const color=j===4?0x8e457c:0x408753
    box(g,0x9a9e96,x,Y+1.033,53.571,1.086,2.056,.568)
    box(g,color,x,Y+1.821,53.242,1.046,.243,.127)
    box(g,0x1b2826,x,Y+1.247,53.205,.782,.659,.076)
    face(g,label('きっぷ','#eaf4ee','#4a6062',1.5),x,Y+1.247,53.163,.668,.469,pi)
    box(g,black,x,Y+.636,53.255,.994,.218,.179)
    box(g,0xc4cbb8,x,Y+.872,53.121,.956,.074,.21)
  }
  face(g,label('きっぷうりば　Tickets','#f6f3e3','#293b42',6),5.35,Y+2.55,53.555,4.153,.736,pi)
}
function concourse(){
  const g=zones.station
  floor(g,-.422,49.96,26.842,19.82,0xc8c4b9)
  box(g,plaster,-13.895,Y+2.576,49.47,.266,5.27,19.04)
  box(g,al,-.442,Y+5.064,50.01,26.91,.341,20.1)
  box(g,plaster,-1.37,Y+2.496,40.045,2.548,5.03,.22)
  glassWall(g,6.43,40.034,0,13.05,Y,5.098)
  glassWall(g,-1.845,59.77,pi,24.3,Y,5.14)
  for(let j=0;j<43;j++){
    const x=-13.531+j*.62
    box(g,wood,x,Y+4.852,49.966,.594,.081,19.54,0,0,0,0x53453f)
    box(g,0x322b27,x-.302,Y+4.769,49.966,.038,.133,19.54)
    if(j%4===2)for(let k=0;k<6;k++)spot(g,x,Y+4.716,41.89+k*3.156,.082)
  }
  for(const [x,z] of [[-10.9,42.3],[-11.2,54],[1.14,40.75],[10.81,41.32],[10.79,54.04]]){
    box(g,plaster,x,Y+2.425,z,.802,4.856,.777)
    steel(g,0x9f9d92,x,Y+.181,z,.842,.364,.814)
    ao(g,x,Y,z,2.9,2.9)
  }
  for(let j=0;j<4;j++)posters(g,-13.72,Y+1.81,44.59+j*2.305,j,half,1.652,1.583)
  kiosk(g)
  box(g,0xd1d0c6,-.75,Y+1.416,41.42,.32,2.817,1.917)
  face(g,label('東口  →','#f4c411','#222',3.2),-.918,Y+2.002,41.44,1.573,.48,-half)

  hanging(g,east,11.4,Y+2.79,48.1,3.36,.717,-half,Y+4.91,gateText)
  hanging(g,direction('西口　明治神宮方面','West Exit  /  Meiji Jingu',half),5.6,Y+2.995,52.04,3.195,.673,-half,Y+4.82)
  tactile(g,-5.4,Y,38.2,-5.4,49.75)
  tactile(g,-5.4,Y,48,-1.25,48)
  tactile(g,1.29,Y,48,12.3,48)
  tactile(g,7.04,Y,43.05,7.04,52.86)
  for(const x of [1.53,-1.6])warning(g,x,Y,48,.74,half)
  emergency(g,9.84,Y+3.955,48,-half)
  pole(g,mullion,9.84,Y+4.414,48,.011,.883)
}
export function makeStation(){
  walkways()
  concourse()
  const open=gates()
  makeExit()
  return open
}

function makeExit(){
  const g=zones.station
  flight(g,13,Y,48,half,4.73,5.1,G-Y,17,'station',0x9b968d)
  warning(g,12.43,Y,48,4.5,half)
  warning(g,18.65,G,48,4.5,half)
  box(g,al,17.647,Y+4.875,47.722,9.331,.42,15.51)
  box(g,0xaaa79d,19.64,G+4.84,48.463,5.448,.291,14.93)
  for(let i=0;i<8;i++)for(let j=0;j<4;j++){
    const z=41.861+i*1.842,x=17.731+j*1.338
    box(g,0xbab8ad,x,G+4.676,z,1.309,.058,1.814)
    if(j%2===0)spot(g,x,G+4.623,z)
  }
  for(const z of [41.075,45.131,52.63,55.462]){
    const h=4.68
    box(g,plaster,21.764,G+h/2,z,.456,h,.493)
    steel(g,0x949387,21.764,G+.241,z,.47,.486,.506)
    ao(g,21.764,G,z,1.76,1.75)
  }
  // Lift shaft, adjacent escalator and green M entrance of the subway.
  box(g,0x747e7d,15.459,G+3.556,43.958,4.95,7.11,2.821)
  box(g,0x283334,17.967,G+1.372,43.948,.131,2.745,2.621)
  for(const d of sides)steel(g,0x8a928f,18.086,G+1.174,43.94+d*.394,.136,2.341,.778)
  face(g,label('エレベーター　Elevator','#202526','#fff',6.2),18.127,G+2.643,43.95,2.355,.395,half)
  face(g,label('エレベーター　Elevator','#232c2a','#fff',6.2),12.953,Y+2.573,43.95,2.355,.395,-half)
  box(g,plaster,15.487,G+2.841,45.49,5.13,5.673,.246)
  face(g,label('東口　East Exit','#f6bc15','#1c211d',5),15.409,G+3.52,45.619,2.183,.485)
  const zz=51.467
  for(let k=0;k<17;k++){
    const x=13.157+.3*k, y=Y-(k+1)*(Y-G)/17
    box(g,0x313933,x,y-.116,zz,.3,.233,1.356)
    box(g,0xc59a32,x-.134,y+.007,zz,.021,.016,1.284)
  }
  for(const d of sides){
    const z=zz+d*.731
    span(g,metal,[13,Y+.205,z],[18.16,G+.205,z],1.1,.172)
    rail(g,0x272726,[12.674,Y+.922,z],[13,Y+.922,z],.064)
    rail(g,0x272726,[13,Y+.922,z],[18.166,G+.922,z],.064)
    rail(g,0x272726,[18.166,G+.922,z],[18.53,G+.922,z],.064)
    pole(g,0x333738,18.531,G+.541,z,.068,.789)
  }
  box(g,plaster,15.41,G+3.69,52.662,4.963,7.401,.547)
  hanging(g,metro,20.948,G+3.05,54.172,2.942,.596,half,G+4.72)
  hanging(g,label('↑　東口　表参道方面　East Exit','#ffca12','#172429',6.6),20.917,G+3.298,47.993,3.769,.554,-half,G+4.692)
  const jr=art(1296,249,(c,w,h)=>{
    rect(c,'#f7f8ed',0,0,w,h);rect(c,'#19834d',0,0,239,h)
    type(c,'JR',122,128,129,'#fff')
    type(c,'原宿駅',523,114,123);type(c,'Harajuku Station',965,119,67,'#172222','center',550,523)
    type(c,'東口　East Exit',739,206,39)
  })
  hanging(g,jr,21.693,G+3.376,48.1,4.328,.814,half,G+4.72)
  box(g,0xb5ac9d,22.378,G+4.761,48.398,.216,.911,15.096)
  face(g,label('JR　原宿駅　Harajuku Station',null,'#29373e',8,.62,650),22.498,G+4.781,48.164,6.347,.792,half)
  box(g,0x898d88,15.311,G+3.451,40.495,5.62,6.903,1.218)
  box(g,0x687772,15.121,G+1.341,56.443,6.712,2.687,.226)
  face(g,label('明治神宮前〈原宿〉駅','#0b7871','#fff',6.8),18.378,G+1.522,54.015,2.544,.362,half)
  // upper cafe glazing and the slim champagne-coloured facade fins
  const facade=group(g,15.839,G,47.481,half)
  box(facade,0x47565b,0,8.72,-.548,35.5,6.32,1.058)
  for(let j=0;j<3;j++){
    const x=-11.781+j*11.78
    face(facade,crop('shops',0,.676,1,.312,.57),x,8.822,.01,11.765,5.835)
    face(facade,glass,x,8.822,.052,11.759,5.79)
  }
  for(let j=0;j<24;j++){
    const x=-17.657+j*1.53
    const h=11.774-.061*x
    box(facade,0xaa9f8f,x,(h+5.56)/2,.18,.113,h-5.56,.31)
    box(facade,0xa1a094,x,h-.24,.136,1.556,.529,.405)
  }
  box(facade,0xb6aea2,0,12.035,0,36.324,.306,1.79,0,0,-.061)
  face(facade,label('SARUTAHIKO COFFEE',null,'#f7efe0',10,.62,500),-5.74,9.17,.422,6.842,.671)
}
