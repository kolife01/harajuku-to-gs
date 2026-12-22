import {group,zones,box,pole,steel,metal,stone,tube,lamp,glass,rail,span,flat,lit,ao,art,type,rect,label,face,pi,half,sides,rng,white} from '../world.js'
import {warning,tactile,flight} from '../steps.js'
import {levels as L,cFlights,fFlights,escalators} from '../metro-route.js'
import {floor,ceiling,strip,col,lining,wall,ribs,slats,tile,poster,elevator,gateBank,sign,panel,guidePost,escalator,badge,blue,ink,yellow,cLine,fLine,colorC,colorF,tunnel,vending} from './fittings.js'
const rand=rng(605)
const gate=panel('代々木公園方面改札　出口 1–3','Yoyogi Park District Gate     /     Exits  1–3','↑','yellow',8.15)
const transfer=panel('千代田線 のりかえ','Transfer to Chiyoda Line','↑','C',6.31)
const trains=[]
function nameBoard(f){
  const line=f?fLine:cLine,other=f?cLine:fLine
  return art(1100,385,(c,w,h)=>{
    rect(c,'#faf9ee',0,0,w,h);badge(c,131,125,182,f?'F15':'C03')
    type(c,'明治神宮前〈原宿〉',638,83,85,ink,'center',690,731)
    type(c,'Meiji-jingumae 〈Harajuku〉',634,163,42,ink)
    rect(c,line,0,220,w,69)
    type(c,f?'← 渋谷':'← 代々木公園',30,255,35,'white','left')
    type(c,f?'北参道 →':'表参道 →',1065,255,35,'white','right')
    type(c,f?'Shibuya':'Yoyogi-koen',37,334,30,ink,'left')
    type(c,f?'Kita-sando':'Omote-sando',1062,334,30,ink,'right')
    badge(c,449,337,71,f?'C':'F')
    type(c,f?'千代田線':'副都心線',593,336,34,ink)
  })
}
function platformSide(g,f,s,xmin,xmax,index,hasTrain){
  const h=3.21,k=s>0?pi:0
  const stripe=f?colorF:colorC
  const top=(xmin+xmax)/2,len=xmax-xmin
  const board=nameBoard(f),number=f?s>0?4:3:s>0?1:2
  const station=number===1?['代々木上原・伊勢原 方面','for Yoyogi-uehara, Isehara']:number===2?['表参道・北千住・我孫子 方面','for Omote-sando, Kita-senju, Abiko']:number===3?['渋谷・横浜 方面','for Shibuya, Yokohama']:['池袋・和光市 方面','for Ikebukuro, Wakoshi']
  const head=panel(...station,'',String(number),7.1)
  box(g,wall,top,1.367,s*10.46,len,5.1,.22,0,0,0,f?0xd6c5b8:0x9dbab5)
  box(g,0x191e22,top,3.6,s*8,len,1.84,4.9)
  box(g,0x26292a,top,-.82,s*8,len,.21,4.76)
  box(g,0x3c4042,top,3.097,s*5.978,len,.397,.429)
  box(g,tube,top,2.891,s*5.943,len,.029,.133)
  tactile(g,xmin,0,s*5.11,xmax,s*5.11,.392,true)
  box(g,0x595f5c,top,.009,s*5.445,len,.018,.119)
  box(g,f?0x9d6940:0x386a52,top,.008,s*4.7,len,.015,.071)
  const car=hasTrain?group(g):null
  if(car){
    trains.push({car,s,f})
    box(car,0xb8b9b8,top,1.14,s*7.93,len+54,3.191,2.71)
    box(car,0x3e444a,top,.018,s*6.47,len+54,.151,.097)
    box(car,stripe,top,2.373,s*6.518,len+54,.143,.096)
    box(car,f?0xf2b24d:0xe8e043,top,2.48,s*6.516,len+54,.048,.102)
    box(car,stripe,top,.801,s*6.521,len+54,.154,.099)
  }
  for(let x=xmin-22,j=0;x<xmax+22;x+=4.93,j++){
    if(car){
      const t=s*6.534
      for(const d of sides){
        const u=x+d*.35
        steel(car,0xc2c4c0,u,1.066,t,.698,2.068,.094)
        box(car,0x263230,u,1.426,t-s*.073,.508,.953,.055)
        box(car,0x57666a,u,1.43,t-s*.109,.428,.865,.031)
        box(car,0x8a968f,u,1.716,t-s*.132,.42,.215,.016)
        face(car,glass,u,1.431,t-s*.147,.416,.848,k)
        box(car,0x414743,u-d*.337,1.112,t-s*.06,.016,2.11,.025)
      }
      const w=x+2.398
      box(car,0x253338,w,1.503,t-s*.013,2.769,1.014,.098)
      box(car,0x747f7f,w,1.501,t-s*.079,2.656,.914,.052)
      box(car,0xe3d7bd,w,1.768,t-s*.111,2.63,.293,.022)
      face(car,glass,w,1.52,t-s*.125,2.629,.914,k)
      steel(car,0x697879,w,1.51,t-s*.131,.059,.986,.047)
      for(const d of [-1,0,1])pole(car,metal,w+d*.936,1.525,t-s*.138,.012,.879)
      if(j%4===1){
        face(car,label(number===1?'各停　代々木上原':number===3?'急行　元町・中華街':'明治神宮前','#131a1e','#fcbbc1',6.2,.732),w,2.182,t-s*.063,1.464,.218,k)
      }
    }
    if(x<xmin||x>xmax)continue
    // Full-height panes behind a pair of white sliding platform doors.
    const t=s*5.859,u=x+2.468
    box(g,0xcfcfc8,u,.692,t,2.275,1.351,.264)
    box(g,0xb2b7b1,x,.146,t-.014*s,2.67,.27,.16)
    box(g,0xcdd3cc,x,1.27,t,2.682,.185,.159)
    box(g,0x667071,x,.727,t,2.591,.897,.069)
    face(g,glass,x,.723,t-s*.051,2.612,.921,k)
    for(const d of [-1,0,1])box(g,white,x+1.27*d,.75,t-s*.053,.062,1.16,.102)
    box(g,stripe,x+1.233,1.25,t-s*.154,4.929,.116,.051)
    box(g,stripe,x+1.233,.165,t-s*.154,4.93,.067,.051)
    steel(g,0x737977,u,.714,t-s*.132,.03,1.078,.02)
    const carNo=f?Math.min(10,Math.max(1,4+Math.round((x-62)/20))):Math.max(1,Math.min(10,2+Math.round((x-33)/19)))
    face(g,label(carNo+'号車　'+((j%4)+1)+'番ドア',blue,'white',4.43,.492),u,1.122,t-s*.164,.623,.146,k)
    if(j%2===0)face(g,label('！　ドアにご注意','#fff8eb','#973612',4.4,.518),u-.48,.762,t-s*.15,.542,.127,k)
    if(j%4===1){
      face(g,board,x,1.74,s*10.331,3.693,1.297,k)
      if(!hasTrain)strip(g,x,2.813,s*9.918,3.638,.16)
      sign(g,head,x+1.17,s*3.84,index?half:-half,3.045,2.477,.446,h)
    }
    if(j%3===1)poster(g,j%8,x+3.1,s*10.331,k,1.626,1.915,1.31)
  }
}
function island(g,f){
  const a=f?2:7,b=f?137:203
  const holes=f?[[64.5,75.1,-2.516,2.516]]:[[38.9,57.5,-3.132,1.912],[69.3,84.9,-2.238,1.25]]
  if(f)floor(g,a,b,-6.15,6.15)
  else{
    floor(g,a,150,-6.15,6.15)
    floor(g,150,165.7,-6.15,-2.293);floor(g,150,165.7,2.701,6.15)
    floor(g,165.7,b,-6.15,6.15)
  }
  let last=a
  for(const [x,u,z,v] of holes){
    ceiling(g,last,x,-6.165,6.165,3.15,true,0)
    ceiling(g,x,u,-6.165,z,3.15,true,0)
    ceiling(g,x,u,v,6.165,3.15,true,0)
    last=u
  }
  ceiling(g,last,b,-6.165,6.165,3.15,true,0)
  for(const s of sides){
    box(g,0x323e42,s<0?a:b,1.41,0,.178,6.5,21.6)
    platformSide(g,f,s,a,b,f?0:1,s===(f?-1:1))
    for(let j=a+1.5;j<b-1.5;j+=3.991){
      strip(g,j,3.116,s*4.59,3.88,.186)
      if(!holes.some(([x,u])=>j>x-1.8&&j<u+1.8))strip(g,j,3.103,s*1.796,3.87,.137)
    }
  }
  const fSign=panel('副都心線','Fukutoshin Line','↓','F',5.1)
  for(let x=f?7:12,j=0;x<b-2;x+=7.805,j++){
    if(f?x>51&&x<81:x>25&&x<88||x>87&&x<104||x>141&&x<172)continue
    // At the transfer end, leave the left-hand side open for the walk west.
    if(!f&&x>=104&&x<144&&j%3===1)guidePost(g,x,0)
    else{
      col(g,x,0,3.146,.484)
      const m=f?fSign:panel('千代田線','Chiyoda Line','','C',4.25)
      for(const d of sides)face(g,m,x+.495*d,1.596,0,.798,.203,d*half)
      if(j%2===1){
        for(const d of sides){
          for(let i=-1;i<=1;i++){
            const xx=x+i*.561
            box(g,0x536462,xx,.46,d*.951,.524,.086,.532)
            box(g,0x7e8680,xx,.746,d*.724,.514,.519,.075,0,-.163*d)
            pole(g,metal,xx,.23,d*.917,.041,.453)
            ao(g,xx,0,d*.922,1.32,1.11)
          }
        }
      }
    }
  }
  for(const u of f?[39.46,94.28,116.34]:[20.42,105.43,140.48,180.22]){
    for(const side of sides){
      const z=side*1.031
      face(g,nameBoard(f),u,1.607,z,3.431,1.184,side>0?0:pi)
      box(g,0x373e3d,u,1.602,side*.964,3.503,1.274,.095)
      for(const dx of [-1.51,1.51])pole(g,metal,u+dx,.94,side*.938,.041,1.879)
    }
  }
}
function flightGroup(parent,steps,angle,width){
  for(let i=0;i<steps.length;i+=2){
    const [,x,z,y]=steps[i], [,x1,z1,y1]=steps[i+1]
    flight(parent,x,y,z,angle,width,Math.hypot(x1-x,z1-z),y1-y,Math.round((y1-y)/.17),'station',0xb9b6ae)
  }
}
function rise(g,i){
  const [, ,x,y,z,a,h,b]=escalators[i],d=Math.hypot(a-x,b-z)
  return escalator(g,x,y,z,Math.atan2(a-x,b-z),d,h-y)
}
export function buildLines(){
  const c=group(zones.cLine,0,L.b3,74.5),f=group(zones.fLine,254.45,L.b5,0,-half)
  island(c,false);island(f,true)
  const move=[]
  // C03, near car 2. A flight of stairs with an escalator on its right.
  const riseC=zones.cUp
  sign(c,gate,37.957,-.623,-half,4.389,2.44,.571,3.16,panel('千代田線　ホーム','Chiyoda Line','','C'))
  sign(c,panel('代々木公園方面改札　出口 1–3','Yoyogi Park District Gate','→','yellow',7.3),32.7,-3.04,0,3.894,2.48,.54)
  guidePost(c,36.5,1.83,-half)
  tactile(c,32.72,0,4.94,32.72,-1.5);tactile(c,32.72,0,-1.5,38.41,-1.5)
  warning(c,38.34,0,-1.5,3.14,half)
  flightGroup(riseC,cFlights,half,3.06)
  tunnel(riseC,cFlights,half,4.991,{shift:-.921,material:wall})
  move.push(escalator(riseC,38.9,L.b3,75.67,half,18.6,8.67))
  box(c,wall,48.36,1.592,-3.125,18.805,3.218,.143,0,0,0,0xe2d8c6)
  box(c,wall,48.36,1.592,1.955,18.805,3.218,.149,0,0,0,0xe2d8c6)
  for(const s of sides){
    face(c,nameBoard(false),48.34,1.497,s>0?2.042:-3.212,4.25,1.535,s>0?0:pi)
    for(let k=0;k<3;k++)poster(c,k,51.91+k*1.528,s>0?2.05:-3.22,s>0?0:pi)
  }
  // The other approach comes from the transfer and follows the platform.
  const cLift=group(riseC,84.9,L.b3,73.08,-half)
  for(let j=0;j<2;j++)move.push(escalator(cLift,j*1.641,0,0,0,15.6,8.67,!j))
  const cShell=[['',84.9,73.08,L.b3],['',69.3,73.08,L.b1]]
  tunnel(riseC,cShell,-half,3.39,{material:ribs,shift:.823})
  for(const z of [-2.299,1.166])box(c,wall,77.03,1.571,z,15.827,3.143,.184,0,0,0,0xe1ccaa)
  sign(c,gate,86.26,-.471,half,4.058,2.466,.474)
  guidePost(c,90.09,.95)
  tactile(c,86.23,0,-1.349,93.23,-1.349)
  tactile(c,93.23,0,-1.349,93.23,4.93)
  for(const x of [59.3,62.59,66.55]){
    col(c,x,0);poster(c,4,x,.49,0,1.58,.724,.975)
  }
  vending(c,63.55,1.941)
  // The B4–B3 connection runs parallel to the tracks and reaches the
  // island facing the Yoyogi-uehara end. No ticket barrier in this path.
  const t=zones.fLink
  flightGroup(t,fFlights,-half,2.978)
  tunnel(t,fFlights,-half,4.94,{shift:-.967,color:0xf7f3e8})
  move.push(escalator(t,165.7,L.b4,73.024,-half,15.7,7.31))
  for(const z of [-2.32,2.751]){
    rail(c,metal,[150,.957,z],[165.7,.957,z],.036)
    box(c,glass,157.85,.496,z,15.68,.92,.038)
    box(c,0x736f65,157.85,.114,z,15.68,.236,.11)
    for(let x=150;x<166;x+=1.4)pole(c,metal,x,.519,z,.032,1.025)
  }
  box(c,wall,165.724,.574,.19,.16,1.163,5.17,0,0,0,0xb1ae9f)
  warning(c,149.467,0,1.04,3.021,half)
  sign(c,panel('副都心線 のりかえ','Fukutoshin Line','↓','F'),149.65,.34,-half,3.21,2.502,.488,3.14,gate)
  guidePost(c,146.7,-.123)
  // F15 departure. Escalators terminate before the intersection fare gates.
  sign(f,transfer,62.895,.104,-half,3.807,2.471,.531)
  sign(f,panel('神宮前交差点方面改札　出口 4–7','Jingumae Intersection District Gate','↑','yellow',7.48),54.74,1.603,-half,3.763,2.497,.491)
  tactile(f,54,0,-5.11,54,.327);tactile(f,54,0,0,63.31,0)
  for(let k=-1;k<2;k++)move.push(escalator(t,254.45+k*1.61,L.b5,64.5,0,10.6,6.12,k>=0))
  tunnel(t,[['',254.45,64.5,L.b5],['',254.45,75.1,L.b4]],0,4.945,{material:ribs})
  for(const z of [-2.471,2.494])box(f,wall,69.8,1.558,z,10.634,3.185,.1,0,0,0,0xf5f0e5)
  buildLink()
  return w=>{
    for(const fn of move)fn(w.time)
    for(const {car,s,f} of trains){
      const a=(w.time+(f?3.42:7.8))%63
      car.position.x=s*(a<=13?0:a<34?-.598*(a-13)**2:.594*(63-a)**2)
    }
  }
}
function buildLink(){
  const g=group(zones.fLink,0,L.b4,0)
  floor(g,225,251.949,66,86)
  floor(g,251.949,256.948,75.1,86)
  floor(g,256.948,267,66,86)
  ceiling(g,225,267,66,86,3.186,true,3.3)
  lining(g,225,66,267,66)
  lining(g,225,86,267,86)
  lining(g,267,66,267,86)
  for(const x of [251.914,256.987]){
    box(g,glass,x,.517,70.56,.093,1.064,9.14)
    rail(g,metal,[x,.992,66],[x,.992,75.18],.033)
    for(let i=0;i<7;i++)pole(g,metal,x,.505,66+1.504*i,.026,1.027)
  }
  gateBank(g,260.49,78.4,half,9,-5,false)
  sign(g,panel('神宮前交差点方面改札','Jingumae Intersection District Gate','↑'),260.53,78.487,-half,4.65,2.474,.584)
  sign(g,panel('千代田線','Chiyoda Line','→','C',5),254.45,81.2,pi,3.25,2.483,.636)
  for(const x of [249.8,241.46,234.11,227.16]){
    for(const z of [70.21,81.48]){
      col(g,x,z,3.18,.48)
      face(g,panel('千代田線','Chiyoda Line','↑','C',4.13),x+.484,1.648,z,.896,.25,half)
    }
    if(x<236)sign(g,transfer,x,74.72,half,3.103,2.481,.494)
  }
  const way=label('↑　千代田線　Chiyoda Line　↑','#009572','#fff',5.14,.66)
  for(let i=0;i<3;i++)flat(g,way,246-i*7.6,.014,77.42-i*1.21,1.72,.49,half)
  for(let i=0;i<9;i++)poster(g,i,228.3+i*3.524,85.87,pi,1.52,2.38,1.44)
  const calligraphy=art(1188,286,(c,w,h)=>{
    rect(c,'#edecdf',0,0,w,h)
    for(let k=0;k<8;k++){
      c.strokeStyle='#222624';c.lineWidth=rand(1.9,5)
      c.beginPath();c.moveTo(rand(0,1100),rand(0,280));c.quadraticCurveTo(rand(0,1100),rand(0,280),rand(0,1100),rand(0,280));c.stroke()
      c.fillStyle='#34302c';c.beginPath();c.ellipse(rand(0,w),rand(0,h),rand(12,36),rand(3,11),rand(-2,2),0,7);c.fill()
    }
  })
  face(g,calligraphy,235.8,1.581,66.129,11.17,2.79)
  lining(g,225,66,225,71.36)
  lining(g,225,77.65,225,86)
  floor(g,165.7,225,71.36,77.65,0xe7e3d5)
  ceiling(g,165.7,225,71.36,77.65,2.911,true,0)
  for(const z of [71.36,77.65])lining(g,165.74,z,225,z,3.02,0xf2eee6,tile)
  for(let i=0;i<18;i++){
    const x=167.62+i*3.275
    for(const z of [72.48,74.5,76.53])strip(g,x,2.861,z,.211,1.306)
    if(i%6===1)poster(g,i%8,x,71.49,0,1.5,1.938,1.396)
  }
  tactile(g,167.1,0,76.72,235,76.72)
  tactile(g,235,0,76.72,239.83,79.94)
  tactile(g,239.83,0,79.94,254.38,79.94)
  tactile(g,254.38,0,79.94,254.38,77.11)
  elevator(g,177.34,76.279,half)
  sign(g,transfer,179.964,74.352,half,3.15,2.404,.469,2.883)
  sign(g,panel('千代田線　出口 1–3　JR原宿駅','Chiyoda Line    /    JR Harajuku Station','↑','yellow',7.32),166.787,74.516,half,4.19,2.427,.478,2.884)
  warning(g,166.27,0,75.54,3.07,half)
  // Join the wider link corridor to the tiled throat of the staircase.
  box(g,tile,165.63,1.478,71.722,.224,3.019,.943,0,0,0,0xeeeae1)
  box(g,tile,165.63,1.478,77.31,.224,3.019,.673,0,0,0,0xeeeae1)
  box(g,slats,165.64,3.353,74.526,.293,.963,6.428,0,0,0,0xddd9d1)
}
