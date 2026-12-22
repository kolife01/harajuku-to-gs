import {T,zones,group,box,steel,metal,wood,glass,pole,rail,span,ball,face,flat,art,label,tiled,crop,lit,warm,rect,type,ao,glow,rnd,pick,half,pi,tau,sides,pavers,stone,white} from './world.js'
import {street as Y} from './route.js'
import {tree,hedge} from './trees.js'
import {tactile,warning} from './steps.js'
const ink=0x3b4240
const signalGreen=lit(.025,3.6,1.49),signalRed=lit(4.58,.19,.05)
const ivory=0xd3d3c8
function roadbed(){
  const g=zones.road
  const asphalt=tiled('road',1,1,false,0xffffff)
  asphalt.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>
      vMapUv=(instanceMatrix*vec4(position,1.)).xz*.194;`)
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      float lum=dot(diffuseColor.rgb,vec3(.299,.587,.114));
      diffuseColor.rgb=vec3(.056,.061,.067)+vec3(.38,.43,.49)*lum;
    `)
  }
  flat(g,asphalt,34,Y-.059,-43,15,234)
  flat(g,asphalt,61,Y-.059,84,322,20)
  flat(g,asphalt,34,Y-.059,162,15,136)
  // Stop lines and striping are offset from the curbs. Each crossing is
  // constructed separately, perpendicular to the direction of traffic.
  for(const [x,z,w,n,ry] of [[34,69.5,6.5,16,half],[47.5,84,6.5,22,0],[34,34,5.82,16,half],[15,84,5.54,22,0],[34,98,5.72,16,half]]){
    for(let i=0;i<n;i++){
      const d=(i-(n-1)*.5)*.9
      flat(g,ivory,x+d*Math.sin(ry),Y-.049,z+d*Math.cos(ry),w,rnd(.414,.45),ry)
    }
  }
  for(const x of [26.82,41.17]){
    for(const v of [-1,1]){
      const z=v<0?-11.74:158
      flat(g,ivory,x,Y-.042,z,.14,v<0?155.257:120)
    }
  }
  for(const z of [74.35,93.66]){
    flat(g,ivory,117.45,Y-.038,z,132,.147)
    flat(g,ivory,-42,Y-.037,z,108,.147)
  }
  for(let i=0;i<17;i++){
    const x=56.9+i*7.41
    for(let z of [77.53,80.827,87.254,90.567])flat(g,ivory,x,Y-.049,z,3.86,.13)
    for(let z of [83.914,84.103])flat(g,0xe2a042,x,Y-.042,z,7.432,.111)
    for(let u of [30.1,37.9])flat(g,ivory,u,Y-.041,60-i*7.77,.137,3.638)
  }
  flat(g,ivory,34,Y-.04,-18.6,.129,167)
  flat(g,ivory,37.69,Y-.04,64.46,7.123,.479)
  flat(g,ivory,52.82,Y-.04,88.865,.457,9.243)
  flat(g,ivory,23.01,Y-.04,79.14,.447,9.213)
  flat(g,ivory,30.258,Y-.04,102.283,7.139,.45)
  const laneArrow=label('↑',null,'#f7f4e5',.593,.92)
  for(const x of [32,36,39.07])flat(g,laneArrow,x,Y-.037,54.583,1.86,3.16,pi)
  for(const x of [60.3,86.97])for(const z of [76,79.17,82.36,85.73,88.95,92.1])flat(g,laneArrow,x,Y-.039,z,1.315,3.46,z>84?half:-half)
  function pavement(x,z,w,d,col=0xc0bbae){
    box(g,pavers,x,Y-.27,z,w,.54,d,0,0,0,col)
  }
  pavement(22.149,-9.161,8.702,130.322)
  pavement(1.25,65,50.5,18)
  pavement(2.9,51.04,17.48,9.92)
  pavement(71.75,0,60.5,148)
  pavement(4.25,126,44.5,64)
  pavement(88.25,97,93.5,6,0xb9bfc1)
  pavement(120.52,114,108,28)
  pavement(78.16,115.5,37.66,31)
  pavement(56.365,100.913,5.93,1.826)
  pavement(154.85,65.25,38.5,17.5)
  pavement(151.93,105.8,35.05,23.6)
  pavement(54.21,145,25.42,30)
  pavement(-37.5,48.92,27,50.16)
  pavement(124.59,67.73,45.18,12.54)
  for(let i=-20;i<=18;i++){
    const z=69.5+i*1.01
    if(z>100||z>74&&z<94)continue
    for(const x of [26.45,41.55])box(g,0x949387,x,Y-.011,z,.18,.12,1.006)
  }
  for(let i=-38;i<41;i++){
    const x=47.5+i*1.01
    if(x>26.45&&x<41.55)continue
    for(const z of [73.923,94.067])box(g,0xaeada7,x,Y-.011,z,1.006,.12,.154)
  }
  tactile(g,18.76,Y,48,23,48)
  tactile(g,23,Y,33,23,70.994)
  tactile(g,23,Y,69.5,25.92,69.5)
  tactile(g,42.181,Y,69.5,47.522,69.5)
  tactile(g,47.5,Y,69.5,47.5,73.342)
  tactile(g,47.5,Y,94.73,47.5,98.32)
  tactile(g,42.024,Y,98.32,84.1,98.32)
  for(const x of [25.925,42.037])warning(g,x,Y,69.5,5.14,half)
  for(const z of [73.44,94.51])warning(g,47.5,Y,z,5.29)
  const drain=art(256,256,(c,w,h)=>{
    rect(c,'#6b6c67',0,0,w,h)
    for(let i=0;i<11;i++)for(let j=0;j<3;j++)rect(c,'#252525',10+i*22,7+j*84,14,71)
  },false)
  for(let z=22;z<70;z+=7.8)for(const x of [26.949,41.076])flat(g,drain,x,Y-.038,z,.547,.569)
  for(let x=54;x<93;x+=8.6)flat(g,drain,x,Y-.038,93.57,.54,.538)
}
const walkSigns=[false,true].map(ok=>{
  const m=art(168,181,c=>{
    rect(c,'#15201e',0,0,168,181)
    c.strokeStyle=c.fillStyle=ok?'#2df9c8':'#ff4631'
    c.lineCap='round';c.lineWidth=14
    c.beginPath();c.arc(ok?91:84,32,15,0,tau);c.fill()
    c.beginPath()
    if(ok){c.moveTo(37,92);c.lineTo(78,58);c.lineTo(105,89);c.lineTo(128,81);c.moveTo(78,60);c.lineTo(72,103);c.lineTo(115,157);c.moveTo(73,102);c.lineTo(40,153)}
    else{c.moveTo(54,94);c.lineTo(59,57);c.lineTo(109,57);c.lineTo(114,94);c.moveTo(84,63);c.lineTo(84,100);c.moveTo(69,63);c.lineTo(69,155);c.moveTo(99,63);c.lineTo(99,155)}
    c.stroke()
    for(let i=2;i<168;i+=6)rect(c,'#151a1950',i,0,1,181)
  })
  m.color.setScalar(1.93)
  return m
})
const streetName=art(840,204,(c,w,h)=>{
  rect(c,'#f1f3f3',0,0,w,h);rect(c,'#1a477c',6,6,w-12,h-12);rect(c,'#f7f6ef',10,10,w-20,h-20)
  type(c,'原 宿 駅 前',w/2,69,93,'#245485')
  type(c,'Harajuku Sta.',w/2,158,54,'#1e4f85')
})
function lights(g,x,z,ry,index){
  const p=group(g,x,Y,z,ry)
  pole(p,ink,0,2.923,0,.093,5.847)
  pole(p,0x4b504b,0,.758,0,.161,1.516)
  pole(p,0x696c66,0,.136,0,.22,.277)
  for(let h of [1.47,2.19,2.816,3.308,4.374,4.87,5.62])pole(p,0x75756e,0,h,0,.128,.048)
  box(p,ink,.146,2.827,.121,.568,.937,.368)
  box(p,0x161e1c,.143,2.84,.309,.47,.893,.05)
  for(const y of [2.62,3.044]){
    box(p,ink,.141,y+.201,.431,.533,.045,.308)
    face(p,label('●','#0c1617','#17252a',1,.93),.14,y,.342,.372,.384)
  }
  const pair=[group(p),group(p)]
  for(const [i,m] of walkSigns.entries()){
    const y=3.044-i*.424
    face(pair[i],m,.141,y,.347,.377,.388)
    face(pair[i],glow,.141,y,.38,1.12,1.1,0,0,0,i?0x187c70:0xb1230c)
  }
  rail(p,ink,[0,5.532,0],[3.181,5.532,0],.055)
  rail(p,ink,[0,4.66,0],[2.413,5.529,0],.039)
  const signal=group(p,2.593,5.46,-.13,half)
  box(signal,ink,0,0,0,1.368,.487,.243)
  for(let i=-1;i<=1;i++){
    pole(signal,0x1c2222,.438*i,0,.138,.197,.053,half)
    box(signal,ink,i*.438,.188,.289,.401,.043,.311)
    pole(signal,0x263833,.438*i,0,.18,.165,.044,half)
  }
  for(let k=0;k<2;k++)pole(pair[k],k===1?signalRed:signalGreen,2.811,5.46,-.13+(k?-.438:.438),.163,.023,0,half)
  face(p,streetName,1.297,4.471,.122,2.348,.57)
  box(p,0x636660,1.298,4.47,.082,2.38,.612,.071)
  ao(p,0,0,0,1.1,1.3)
  return state=>{pair[0].visible=!state.green(index);pair[1].visible=!pair[0].visible}
}

function railing(parent,x,z,len,angle=0){
  const g=group(parent,x,Y,z,angle)
  const count=Math.max(1,Math.round(len/2.432))
  for(const ht of [.372,.792,.913])rail(g,ink,[-len/2,ht,0],[len/2,ht,0],.028)
  for(let i=0;i<=count;i++){
    const u=(i/count-.5)*len
    pole(g,ink,u,.468,0,.046,.932)
    pole(g,0x767973,u,.934,0,.048,.051)
    pole(g,0x8a7846,u,.782,0,.05,.078)
    ao(g,u,0,0,.56,.39)
    if(i===count)continue
    for(let k=0;k<2;k++){
      const center=u+len/count*(.25+k*.5)
      for(let j=0;j<6;j++){
        const pt=t=>[center+.455*Math.cos(t*pi),.783-.346*Math.sin(t*pi),0]
        rail(g,ink,pt(j/6),pt((j+1)/6),.018)
      }
    }
  }
}
function lantern(g,x,z){
  const c=0x363733
  pole(g,c,x,Y+2.84,z,.078,5.67)
  pole(g,c,x,Y+.913,z,.131,1.831)
  pole(g,c,x,Y+.144,z,.191,.286)
  for(const s of sides){
    rail(g,c,[x,Y+5.1,z],[x,Y+5.62,z+s*.571],.044)
    box(g,c,x,Y+5.794,z+s*.622,.375,.349,.474)
    box(g,0xd3d4c3,x,Y+5.624,z+s*.622,.339,.061,.373)
  }
  ao(g,x,Y,z,1,1)
}
function furniture(){
  const g=zones.road
  for(const pos of [[25.9,55.81,18.53,half],[42.079,51.8,25.8,half],[18.553,73.426,13.531,0],[69.454,73.349,34.672,0],[70,94.821,36.35,0],[42.968,94.819,1.919,0]])railing(g,...pos)
  for(let j=0;j<8;j++){
    const x=j<4?20.57:25.583,z=55.247+2.652*(j%4)
    pole(g,0x7f8883,x,Y+.429,z,.096,.859)
    pole(g,0xcdb162,x,Y+.786,z,.097,.052)
    ball(g,metal,x,Y+.859,z,.098,.036,.098)
    ao(g,x,Y,z,.81,.73)
  }
  for(const [x,z] of [[25.3,40],[25.5,59.3],[42.6,45.5],[51.99,72.58],[58.267,95.37],[75.397,95.37],[19.822,71.217],[12.455,96.187]])lantern(g,x,z)
  box(g,0x474d4a,43.876,Y+.746,55.6,.829,1.493,1.83)
  box(g,0xe94834,43.96,Y+.979,58.598,.584,.975,.823)
  pole(g,ink,43.96,Y+.264,58.598,.052,.547)
  face(g,label('〒',null,'#f4efe5',1,.8),43.649,Y+1.056,58.598,.39,.39,-half)
  // West side of the station, the pavement return and the railway parapet.
  box(g,0xd2d2c8,7.665,Y+.561,64.981,20.3,1.118,.437)
  box(g,0x9e9e90,7.665,Y+1.148,64.981,20.47,.12,.511)
  for(let i=0;i<6;i++)box(g,0xc6c4b8,-2.23+i*3.988,Y+.672,64.97,.694,1.364,.691)
  for(const x of [17.702,19.236]){
    pole(g,0x8e8b7c,x,Y+1.077,64.962,.251,2.14)
    box(g,0xaaa592,x,Y+2.154,64.962,.667,.175,.667)
    box(g,0x68645a,x,Y+2.574,64.962,.542,.811,.542)
    for(const s of sides)face(g,lit(0xffedd1),x+s*.28,Y+2.581,64.962,.372,.586,s*half)
    box(g,0x8c7553,x,Y+3.002,64.962,.789,.132,.789)
  }
}
function shops(){
  const g=zones.plaza
  const shop=group(g,47.65,Y,43.78,-half)
  const white=0xe1dfd8
  box(shop,0x9a9a92,0,6.967,-6.78,30.805,13.927,12.853)
  const glazing=art(512,512,(c,w,h)=>{
    rect(c,'#e2e4df',0,0,w,h)
    c.fillStyle='#546673';c.beginPath();c.roundRect(3,4,506,504,106);c.fill()
    const grad=c.createLinearGradient(0,0,0,512)
    grad.addColorStop(0,'#425565');grad.addColorStop(.73,'#63828c');grad.addColorStop(1,'#71807d')
    c.fillStyle=grad;c.fill()
    for(let i=0;i<4;i++)rect(c,'#c4d0c660',91+i*86,77+i*13,79,10)
    rect(c,'#334042bb',216,14,12,489)
    rect(c,'#bec3bca8',225,7,4,492)
  })
  for(let i=0;i<8;i++){
    const x=-13.405+i*3.821
    box(shop,white,x,6.943,-.183,3.79,13.876,.355)
    face(shop,glazing,x,10.624,.007,3.788,4.29)
    face(shop,glass,x,10.624,.025,3.787,4.287)
    face(shop,crop('shops',i%4*.247,i>3?.335:0,.245,.33,.68),x,2.071,.023,3.764,4.087)
    face(shop,glass,x,2.071,.048,3.761,4.084)
    for(const s of sides)box(shop,0xbcbcb5,x+s*1.9,6.92,.077,.053,13.84,.208)
  }
  box(shop,0x888c8e,0,6.316,.068,30.586,3.411,.279)
  face(shop,label('@cosme','#f6f8f8','#617d8e',5.8,.76,400),2.154,6.897,.221,11.476,1.979)
  face(shop,label('T O K Y O','#f6f8f8','#657a8b',5.2,.691,500),2.154,5.397,.221,5.375,1.033)
  face(shop,lit(0xf6f8f8),0,6.316,.212,30.545,3.325)
  for(let i of [-1,1]){
    const x=2.104+9.521*i
    face(shop,crop(i===1?'posters':'campaign',i===1?.5:0,0,.5,.5),x,2.099,.081,3.682,4.102)
  }
  box(shop,0x272928,2.086,4.334,.472,6.016,.406,.964)
  face(shop,label('@cosme TOKYO','#202324','#fff',9.5,.63),2.086,4.33,.971,3.371,.36)
  box(shop,0xb5baba,0,13.926,.115,30.795,.274,.643)
  // WITH HARAJUKU recedes behind the station forecourt.
  const high=group(g,48.62,Y,3.119,-half)
  box(high,0xb7b2aa,0,17.869,-9.497,52.027,35.733,17.546)
  for(let j=0;j<4;j++)face(high,crop('shops',0,.671,1,.324,.86),-19.485+j*12.98,3.267,-.694,12.956,6.496)
  for(let k=0;k<8;k++){
    for(let j=0;j<13;j++){
      const x=-24+4*j,y=8.315+k*3.516
      box(high,0x424b4d,x,y,-.581,3.81,3.39,.226)
      face(high,glass,x,y,-.462,3.75,3.198)
      box(high,wood,x+1.945,y,.006,.182,3.617,1.528,0,0,0,0xbd976e)
      box(high,0x7e898c,x,y-.833,.694,3.81,1.086,.124)
      rail(high,metal,[x-1.86,y-.254,.706],[x+1.86,y-.254,.706],.032)
    }
    box(high,0xe2dbcf,0,6.691+k*3.516,.238,52,.242,2.112)
  }
  for(let j=0;j<13;j++)box(high,wood,-24+4*j,3.449,.424,.354,6.89,.61,0,0,0,0xc19561)
  face(high,label('WITH HARAJUKU','#2b3332','#f3e8dd',9,.65,450),13.699,5.791,.787,9.427,1.049)
}
function backdrop(){
  const g=zones.plaza
  function block(x,z,ry,width,h,i){
    const b=group(g,x,Y,z,ry)
    box(b,pick([0x9a9181,0x8b8176,0x9fa6a7]),0,h/2,-9,width,h,18)
    box(b,0x6f7270,-width*.21,h+1.517,-9,width*.45,3.26,7.779)
    face(b,crop('facades',i%2*.5,.5*Math.floor(i/2),.5,.5,.693),0,h/2+1.664,.015,width-.441,h-3.783)
    face(b,crop('shops',0,(i%3)/3,1,.321,.83),0,1.749,.017,width-.211,3.422)
    for(const side of sides){
      face(b,crop('facades',.5*(1-i%2),.5*Math.floor(i/2),.5,.5,.617),side*(width*.5+.012),h/2+1.664,-9,17.91,h-3.755,side*half)
      face(b,crop('shops',.24,(i%3)/3,.75,.32,.774),side*(width*.5+.012),1.741,-9,17.79,3.434,side*half)
      for(let k=0;k<6;k++)box(b,0x7d807c,width*.5*side,h*.5,-.051-k*3.57,.208,h,.224)
      for(let k=1;k<h/3.4;k++)box(b,0x9f9992,width*.5*side,k*3.404,-9,.419,.182,17.998)
    }
    for(let x=-width*.5+.1;x<width*.5;x+=3.45)box(b,0x9f9b93,x,h*.5,.08,.13,h,.28)
    for(let k=1;k<h/3.4;k++)box(b,0x888580,0,k*3.404,.167,width,.163,.415)
  }
  for(let i=0;i<8;i++){
    block(74.31+i*14.67,64.185,0,14.31,rnd(13,31),i%4)
    block(83.849+i*15.24,103,pi,14.92,rnd(11,28),(i+1)%4)
  }
  block(55,63.946,-.63,15.013,13.53,1)
  block(24.56,126,pi,23.78,26.09,1)
  block(8.115,113.68,pi-.64,16.78,16.89,2)
  block(37.93,158.17,pi,41.62,18.89,1)
  block(-28.64,121.55,pi,56.67,17.49,0)
  block(159.94,81.46,-half,37.612,29.378,3)
  for(let i=0;i<5;i++){
    const x=53.972+i*1.229
    box(g,0x393b3b,x,Y+1.592,101.766,1.255,3.211,.22)
    face(g,crop('shops',.3+i*.115,.355,.115,.301,.76),x,Y+1.388,101.639,1.186,2.683,pi)
    face(g,glass,x,Y+1.388,101.615,1.18,2.683,pi)
    box(g,0x303334,x-.612,Y+1.392,101.578,.081,2.811,.138)
    for(let k=0;k<5;k++)box(g,0x575752,x-.507+k*.251,Y+1.432,101.51,.055,2.89,.108)
  }
  box(g,0x344042,56.527,Y+2.972,101.419,6.256,.513,1.062)
  box(g,warm,56.527,Y+2.71,101.304,6.156,.023,.055)
  box(g,0xaea59b,56.525,Y+.161,101.507,6.249,.322,.65)
  box(g,0x777b77,46.637,Y+1.644,104.34,2.53,3.286,8.499)
  face(g,crop('shops',.335,.006,.647,.312,.81),38.933,Y+1.516,104.328,7.857,2.993,-half)
  box(g,0xbfc0bb,22.289,Y+.662,95.054,7.7,1.324,.54)
  for(let j=0;j<8;j++)tree(g,-19+j*5.4,Y,111+5*Math.sin(j),rnd(12,17),false)
  block(20.9,14.15,half,30.467,8.746,1)
  block(15.4,36.25,half,13.451,9.331,0)
  block(49.28,-37.93,-half,24.37,15.446,1)
  block(41.788,-72,0,31.531,25.446,3)
  for(let j=0;j<15;j++)tree(g,-19.07-rnd(0,8.15),0,-45+11*j,rnd(12,23),false)
  for(let j=0;j<8;j++)tree(g,-35.67+j*7.94,Y,101+rnd(0,13.4),rnd(9.4,16.3),false)
  for(let j=0;j<10;j++){
    tree(g,55.7+10.86*j,Y,70.261,rnd(8,12),j<3)
    tree(g,69.5+11.19*j,Y,96.65,rnd(7,11.53),j<2)
  }
  for(const [x,z,h] of [[25.02,20,8],[43.16,24.7,9],[44.02,38.92,8],[44.14,52.511,9],[47.58,62.598,11.71],[53.262,65.12,12.71],[18.732,59.218,7.85],[11.293,70.512,12.81],[16.245,96.067,9.62],[26.183,109.2,9.341]])tree(g,x,Y,z,h)
  for(const [x,z,w] of [[49.86,63.47,9.535],[61.81,70.039,13.132],[13.71,69.68,11.23],[78.6,96.72,13.31]]){
    box(g,0x98968d,x,Y+.194,z,w,.382,1.71)
    box(g,0x504634,x,Y+.396,z,w-.159,.052,1.563)
    for(let j=0;j<w/.597;j++)hedge(g,x-w/2+.333+.59*j,Y+.398,z+rnd(-.19,.19),rnd(.51,.86))
  }
}
export function makeStreet(){
  roadbed();shops();backdrop();furniture()
  const l=[[42.354,65.849,-half,0],[25.576,73.2,half,0],[52.122,94.876,pi,1],[43.726,73.08,0,1]].map(args=>lights(zones.road,...args))
  return w=>{for(const f of l)f(w)}
}
