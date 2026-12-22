import {T,zones,group,pi,half,sides,box,wood,metal,steel,pole,rail,ball,stone,tube,white,lit,warm,glass,art,face,type,label,rect,ao,glow,spot,rng,flat} from '../world.js'
import {levels as L} from '../metro-route.js'
import {warning,tactile} from '../steps.js'
import {floor,ceiling,strip,col,lining,slats,poster,gateBank,sign,panel,guidePost,badge,ink,blue,yellow,tile,wall,vending} from './fittings.js'
const rand=rng(873)
const shopBlack=0x282422
const green='#00754b'
function coffeeBrand(){
  // Simplified green storefront landmark, drawn locally.
  const logo=art(384,384,(c,w,h)=>{
    c.translate(192,192);c.scale(1.87,1.87)
    const circle=(r,color,x=0,y=0)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
    circle(99,'white');circle(96,green);circle(91,'white');circle(85,green)
    c.strokeStyle='white'
    for(const s of sides){
      c.save();c.scale(s,1)
      c.fillStyle='white';c.beginPath()
      c.moveTo(-2,-43);c.lineTo(34,-68);c.lineTo(28,-41);c.lineTo(46,-51)
      c.lineTo(31,-22);c.quadraticCurveTo(19,-34,-3,-33);c.fill()
      for(let i=0;i<3;i++){
        const x=17+i*9
        c.lineWidth=5.43;c.beginPath()
        c.moveTo(x,-22);c.bezierCurveTo(x+22,1,x-5,9,x+13,29);c.quadraticCurveTo(x+29,53,x+12,68-i*4);c.stroke()
        c.beginPath();c.moveTo(48+i*9,29-i*5);c.quadraticCurveTo(85-i*4,-2-i*8,56+i*6,-46);c.stroke()
      }
      c.restore()
    }
    circle(21,'white',0,-4)
    for(const s of sides)circle(2.72,green,8*s,-6)
    c.beginPath();c.arc(0,-1,9,.65,2.5);c.strokeStyle=green;c.lineWidth=2.22;c.stroke()
    type(c,'★',0,-61,31,'white')
    type(c,'COFFEE',0,50,15,'white','center',800,71)
  })
  logo.color.setRGB(1.67,1.98,1.76)
  return logo
}
function coffee(g){
  const mark=coffeeBrand()
  // Viewed coming out of the Yoyogi Park District gate. The green roundel
  // sits on the corner beside the doughnut counter. The entrance faces east.
  lining(g,10,80.02,21.55,80.02,3.13,0xc9b398)
  lining(g,10,80,10,101)
  lining(g,10,101,21.54,101)
  floor(g,10,21.58,80.1,100.94,0x96755a,.012)
  ceiling(g,10,21.56,80.01,101,2.99,false,0)
  box(g,wall,21.566,1.54,79.76,.26,3.122,2.678,0,0,0,0xdabc96)
  pole(g,0x373631,21.751,2.047,79.763,.564,.133,0,half)
  face(g,mark,21.829,2.047,79.763,1.106,1.106,half)
  face(g,glow,21.836,2.047,79.763,2.106,2.106,half,0,0,0x426554)
  const frame=group(g,21.56,0,90.36,half)
  for(const n of [-1,1]){
    const offset=n<0?-8.601:8.798
    box(frame,wall,offset,1.496,-.003,n<0?4.14:1.961,2.992,.245,0,0,0,0xe1cdae)
  }
  box(frame,shopBlack,.47,2.496,0,15.21,.72,.276)
  const text=label('STARBUCKS COFFEE',null,'#fff6d7',15.1,.761,800)
  text.color.setRGB(2.13,1.94,1.71)
  face(frame,text,1.311,2.405,.194,5.12,.355)
  for(let i=0;i<13;i++){
    const x=7.871-i*1.213
    box(frame,shopBlack,x,1.192,0,.066,2.402,.206)
    if(i===12)continue
    face(frame,glass,x-.603,1.173,0,1.143,2.139)
    box(frame,shopBlack,x-.603,.099,0,1.21,.198,.164)
    box(frame,shopBlack,x-.603,2.115,0,1.206,.043,.164)
    if(i===4||i===5){
      pole(frame,metal,x-(i===4?1.053:.153),1.068,.127,.023,.57)
      face(frame,label(i===4?'入口':'出口','#233e33','white',1.65,.51),x-.59,1.42,.093,.239,.142)
    }
  }
  face(frame,mark,7.286,1.671,.061,.619,.619)
  // Coffee bar, lit menu boards, shelves and espresso machines behind glass.
  box(frame,wood,-.227,.533,-3.616,11.53,1.066,1.042,0,0,0,0x966039)
  box(frame,0x473220,-.227,1.09,-3.616,11.76,.123,1.14)
  box(frame,wood,-.4,1.512,-5.657,13.354,3.038,.24,0,0,0,0x815337)
  for(let i=0;i<5;i++){
    const x=3.42-i*1.731
    box(frame,0x20211e,x,2.233,-5.462,1.644,1.03,.054)
    face(frame,label(['COFFEE','ESPRESSO','TEA','FRAPPUCCINO','BAKERY'][i],null,'#fff6df',7,.68),x,2.577,-5.416,1.185,.159)
    for(let k=0;k<8;k++)box(frame,0xe4e1cd,x-.194,2.374-k*.075,-5.425,rand(.524,1.05),.019,.014)
    pole(frame,0xe7eee4,x,1.37,-3.437,.083,.445)
    steel(frame,0x5b574d,x-.423,1.33,-3.447,.502,.355,.396)
    box(frame,0x201f22,x-.51,1.492,-3.522,.368,.181,.449)
    for(let j=0;j<3;j++)pole(frame,0xb39875,x-.197+j*.158,1.222,-3.271,.065,.138)
  }
  for(let k=0;k<7;k++){
    const x=-6.072+k*2.024
    pole(frame,shopBlack,x,2.61,-2.582,.013,.748)
    pole(frame,0x655244,x,2.27,-2.58,.186,.209)
    pole(frame,warm,x,2.152,-2.58,.159,.027)
    face(frame,glow,x,2.16,-2.512,1.91,1.79,0,0,0,0xba7438)
    spot(frame,x,2.99,-4.2,.063)
    if(k===3||k===4)continue
    pole(frame,wood,x,.779,-1.112,.403,.066,0,0,0xc1a685)
    pole(frame,shopBlack,x,.392,-1.111,.052,.779)
    for(const d of sides){
      box(frame,wood,x+d*.573,.437,-1.113,.407,.068,.423,0,0,0,0x9b6b3b)
      box(frame,wood,x+d*.753,.692,-1.113,.057,.433,.402,0,0,0,0x9b6b3b)
      for(const n of sides)pole(frame,0x31271c,x+d*.624,.221,-1.113+n*.173,.023,.457)
    }
  }
  // The neighbouring counter shares the dark lattice canopy.
  box(g,0x384b3c,18.4,1.41,76.38,.246,3.04,4.317)
  box(g,0xe5d4b6,21.03,.485,76.39,1.12,.971,4.132)
  box(g,0x4c382b,20.97,1.021,76.438,1.21,.111,4.195)
  box(g,glass,21.558,1.446,76.387,.078,.946,4.078)
  for(let i=0;i<3;i++){
    box(g,0x795437,21.03,1.122+i*.247,76.411,.994,.042,4.044)
    for(let j=0;j<17;j++)pole(g,i%2?0x96553d:0xd9a460,21.269,1.202+.247*i,74.527+.23*j,.091,.085)
  }
  box(g,0x385947,21.29,2.514,76.42,.624,.803,4.099)
  face(g,label('Krispy Kreme','#fff7d7','#d03839',5.19,.756,800),21.612,2.469,76.419,2.324,.457,half)
  for(let i=0;i<9;i++)box(g,shopBlack,21+i*.22,2.922,86.64,.047,.114,25.818)
  for(let i=0;i<106;i++)box(g,shopBlack,21.814,2.912,73.86+i*.243,1.91,.144,.039)
  for(let i=0;i<13;i++)spot(g,22.127,2.825,74.631+i*1.99,.061)
  for(let i=0;i<111;i++)for(let j=0;j<5;j++)
    flat(g,(i+j)%2?0x957959:0xe5cea8,21.749+j*.226,.017,74.259+i*.226,.223,.223)
  for(let i=0;i<4;i++){
    pole(g,metal,22.849,.472,74.49+i*1.396,.034,.933)
    pole(g,metal,22.849,.036,74.49+i*1.396,.19,.071)
    if(i<3)box(g,0xc33529,22.837,.836,75.188+i*1.396,.03,.073,1.396)
  }
}
function ticketMachines(g){
  const e=group(g,33.137,0,84.62,pi)
  const lines=art(1024,231,(c,w,h)=>{
    rect(c,'#fffcf5',0,0,w,h)
    for(let i=0;i<13;i++){
      const y=rand(20,211),x=rand(12,290),z=rand(710,988)
      c.strokeStyle=['#d4493c','#00856f','#763383','#3875ca','#85873f'][i%5]
      c.lineWidth=5
      c.beginPath();c.moveTo(x,y);c.lineTo(x+205,y);c.lineTo(x+254,h-y);c.lineTo(z,h-y);c.stroke()
    }
    for(let i=0;i<114;i++)rect(c,'#2c3538',rand(9,1000),rand(12,219),rand(6,36),rand(1,3))
  })
  box(e,0x6c7779,0,1.32,.17,7.839,2.65,.554)
  face(e,lines,0,2.163,.455,7.453,.716)
  face(e,label('きっぷ・チャージ　Tickets / Charge',blue,'white',11,.694),0,2.752,.19,5.24,.318)
  for(let i=0;i<6;i++){
    const x=(i-2.5)*1.239
    box(e,0xc0cac7,x,.842,.46,1.151,1.684,.378)
    box(e,0x2f444e,x,.993,.689,.987,.782,.197)
    box(e,0xb6bfbd,x,.347,.718,1.103,.666,.298)
    face(e,label(i===4?'IC':'きっぷ',i===4?'#eb649c':'#73a530','white',3.46,.695),x,1.494,.662,1.143,.237)
    face(e,label('タッチしてください','#83cef1','#203043',2.6,.291),x,1.111,.797,.716,.306)
    box(e,0x2d3d44,x,.514,.876,.52,.112,.051)
    box(e,0x329457,x,.527,.907,.317,.051,.013)
  }
  ao(e,0,0,.946,9.87,1.42)
}
export function buildHall(){
  const g=group(zones.mHall,0,L.b1,0)
  floor(g,21.49,38.9,66.5,84.85)
  floor(g,38.9,57.5,76.45,84.85)
  floor(g,38.9,57.5,66.5,71.36)
  floor(g,57.5,69.3,66.5,84.85)
  floor(g,69.3,84.9,66.5,72.186)
  floor(g,69.3,84.9,75.753,84.85)
  floor(g,21.5,27.54,84.85,109.454)
  ceiling(g,21.49,84.9,66.5,84.85,3.12,true,3.367)
  ceiling(g,21.5,27.54,84.85,109.454,3.12,false,2.7)
  lining(g,27.54,84.85,84.88,84.85)
  lining(g,21.55,66.5,84.88,66.5)
  lining(g,84.81,66.5,84.81,84.85)
  lining(g,27.524,84.85,27.524,105.118)
  lining(g,21.532,109.41,27.54,109.41)
  lining(g,21.546,100.33,21.546,109.48)
  // Unpaid corridor branches to the JR side at Exit 2.
  floor(g,8,21.49,66.5,74.262)
  ceiling(g,8,21.49,66.5,74.262)
  lining(g,8,66.5,21.56,66.5);lining(g,8,74.19,21.53,74.19)
  lining(g,8,66.5,8,74.19)
  face(g,panel('出口 2　JR原宿駅','Exit 2   Harajuku Sta.','→'),8.117,2.13,70.48,4.29,.663,half)
  face(g,label('LAWSON','#006ebf','white',6,.56),15.29,2.53,74.038,5.79,.737,pi)
  vending(g,10.23,73.301,pi)
  const bank=gateBank(g,42.5,79.5,-half,6,-2)
  for(const z of [71.419,76.392]){
    const x=47.9
    box(g,wall,x,1.582,z,18.983,3.135,.134,0,0,0,0xe4ddce)
    box(g,0x5c5f60,x,.091,z,18.99,.182,.148)
  }
  for(const z of [72.218,75.679]){
    box(g,wall,77.194,1.562,z,15.714,3.143,.138,0,0,0,0xe5dece)
    rail(g,metal,[69.34,1,z],[84.9,1,z],.036)
  }
  lining(g,38.989,71.36,38.989,76.391)
  lining(g,42.56,66.51,42.56,71.36)
  lining(g,42.56,83.58,42.56,84.85)
  lining(g,51.8,68.644,63.69,68.644)
  box(g,0xc1c7c6,42.39,.588,77.099,3.07,1.175,1.27)
  box(g,glass,42.41,1.816,77.099,3.03,1.29,1.203)
  box(g,0x413e38,42.421,2.514,77.1,3.196,.174,1.314)
  face(g,label('駅事務室',blue,'white',4,.637),43.99,.76,77.106,.794,.196,half)
  for(const x of [58.342,65.7]){
    col(g,x,x>64?78.782:76.268,3.12,.383)
    col(g,x,82.914,3.12,.376)
  }
  for(const z of [69.87,77.865,81.99])col(g,61.039,z,3.12,.351,true,0xe5e2d3)
  for(const z of [76.98,83.258])col(g,53.783,z,3.12,.434,false)
  for(let i=0;i<7;i++)poster(g,i,45.48+i*1.66,76.504,0,1.585,1.282,1.36)
  for(let i=0;i<5;i++)poster(g,3+i,62.824+i*2.16,84.719,pi,1.586,1.742,1.253)
  vending(g,56.529,83.829,pi)
  const exit=panel('代々木公園方面改札　出口 1–3','Yoyogi Park District Gate    /    Exits 1–3','↑','yellow',8.1)
  sign(g,panel('代々木公園方面改札　出口 1–3','Yoyogi Park District Gate','→','yellow',8),59.304,73.71,-half,3.91,2.441,.551)
  sign(g,panel('代々木公園方面改札　出口 1–3','Yoyogi Park District Gate','→','yellow',8),63.61,79.17,pi,4.245,2.461,.516)
  sign(g,panel('代々木公園方面改札　出口 1–3','Yoyogi Park District Gate','↖','yellow',8),67.743,73.674,half,3.824,2.471,.507)
  sign(g,exit,54.89,79.5,half,4.296)
  const reverse=art(1430,166,(c,w,h)=>{
    rect(c,'#f6f3ec',0,0,w,h)
    rect(c,'#00a1d1',14,13,139,139);type(c,'M',84,94,110,'white')
    type(c,'代々木公園方面改札',177,67,48,ink,'left')
    type(c,'Yoyogi Park District Gate',177,117,26,ink,'left')
    type(c,'千代田線',798,83,61,ink);badge(c,991,83,133,'C')
    type(c,'副都心線',1179,83,59,ink);badge(c,1363,83,132,'F')
  })
  sign(g,exit,42.5,80.513,half,5.474,2.507,.61,3.12,reverse)
  sign(g,panel('出口 1　　  2　JR原宿駅　↗','Exit 1                     Exit 2   Harajuku Sta.','↖','yellow',8),28.164,78.988,half,5.371,2.496,.567)
  sign(g,panel('出口 1','Exit 1','←','yellow',6.85),24.382,103.157,pi,3.474,2.495,.475)
  face(g,panel('出口 1　国立代々木競技場','Yoyogi National Stadium','↑'),27.407,1.592,101.126,2.207,.582,-half)
  for(const x of [26.818,31.945,37.073]){
    col(g,x,76.775,3.115,.665,false,0x21232d)
    for(const d of sides)poster(g,4+(x>30?1:0),x+.701*d,76.775,d*half,1.666,1.027,1.729)
    poster(g,x>28?3:1,x,77.486,0,1.631,1.021,1.72)
  }
  for(let i=0;i<7;i++)poster(g,i+1,23.762+i*2.262,66.629,0,1.657,1.741,1.367)
  ticketMachines(g)
  coffee(g)
  for(let i=0;i<2;i++){
    box(g,0xe4e2db,26.97,.341,88.91+i*1.153,.732,.672,1.113)
    for(let j=0;j<6;j++)box(g,0x756658,26.977,.684,88.607+i*1.153+j*.119,.527,.019,.031)
  }
  for(let j=0;j<4;j++)pole(g,metal,26.482,.439,88.234+j*.821,.03,.884)
  rail(g,metal,[26.482,.891,88.234],[26.482,.891,90.696],.032)
  poster(g,1,27.376,94.012,-half,1.294,1.539,1.32)
  for(let j=0;j<6;j++)box(g,0x4a4843,24.55,3.119,86.563+j*2.74,.76,.064,.759)
  box(g,0xf1f0e8,23.398,1.083,109.26,1.004,2.166,.134)
  box(g,0xd2d2c8,25.074,.423,108.974,1.614,.846,.675)
  tactile(g,58.044,0,73,63.5,73)
  tactile(g,63.5,0,73,63.5,79.5)
  tactile(g,63.5,0,79.5,43.676,79.5)
  warning(g,58.031,0,73,3.104,half)
  tactile(g,41.223,0,79.5,36.28,79.5)
  tactile(g,36.28,0,79.5,36.28,81.47)
  tactile(g,36.28,0,81.47,25.153,81.47)
  tactile(g,25.153,0,69.47,25.153,107.3)
  tactile(g,25.153,0,107.3,27.056,107.3)
  warning(g,26.951,0,107.3,3.571,half)
  return bank
}
