import {zones,group,pi,half,sides,box,metal,rail,white,glass,art,face,type,label,rect,ao,rng} from '../world.js'
import {levels as L,metropia as M} from '../metro-route.js'
import {warning,tactile} from '../steps.js'
import {floor,ceiling,strip,col,lining,poster,gateBank,sign,panel,badge,ink,blue,yellow,wall,vending} from './fittings.js'
const rand=rng(873)
import {split,finalPassage} from './passage.js'
import {coffee} from './metropia.js'
function ticketMachines(g){
  const e=group(g,34.773,0,84.62,pi)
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
  floor(g,M.front,38.9,66.5,84.85)
  floor(g,38.9,57.5,76.45,84.85)
  floor(g,38.9,57.5,66.5,71.36)
  floor(g,57.5,69.3,66.5,84.85)
  floor(g,69.3,84.9,66.5,72.186)
  floor(g,69.3,84.9,75.753,84.85)
  floor(g,M.front,30.27,84.85,88.18)
  ceiling(g,M.front,84.9,66.5,84.85,3.12,true,3.367)
  ceiling(g,M.front,30.27,84.85,88.18,3.12,true,0)
  lining(g,30.27,84.85,84.88,84.85)
  lining(g,21.55,66.5,84.88,66.5)
  lining(g,84.81,66.5,84.81,84.85)
  // Left runs past the cafe's seating window. Right is the main entrance
  // on the JR-bound passage. Both share the kiosk's short front wall.
  floor(g,3.37,M.front,66.5,M.right)
  floor(g,1.23,M.front,M.left,88.18)
  ceiling(g,3.37,M.front,66.5,M.right)
  ceiling(g,1.23,M.front,M.left,88.18,3.12,true,0)
  lining(g,3.38,66.5,M.front,66.5)
  lining(g,3.38,66.5,3.38,74.94)
  lining(g,3.38,74.94,M.back,74.94)
  lining(g,1.25,M.left,M.back,M.left)
  lining(g,1.25,M.left,1.25,88.18)
  lining(g,30.27,84.85,30.27,88.18)
  lining(g,7.664,88.18,30.27,88.18,3.14,0xd7cfbb)
  for(let j=0;j<8;j++)strip(g,4.371+j*3.337,3.069,86.493,3.273,.169)
  face(g,panel('出口 2　JR原宿駅','Exit 2   Harajuku Sta.','→'),3.51,2.19,70.48,4.29,.663,half)
  for(const s of sides)poster(g,s<0?3:0,6.011+s*1.025,74.798,pi,1.484,1.727,1.233)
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
  sign(g,panel('代々木公園方面改札　出口 1–3','Yoyogi Park District Gate','→','yellow',8),59.304,73.71,-half,3.91,2.441,.551,3.12,panel('千代田線　ホーム','Chiyoda Line','↑','C',7.3))
  sign(g,panel('代々木公園方面改札　出口 1–3','Yoyogi Park District Gate','→','yellow',8),63.61,79.17,pi,4.245,2.461,.516,3.12,panel('千代田線　ホーム','Chiyoda Line','↑','C',7.3))
  sign(g,panel('代々木公園方面改札　出口 1–3','Yoyogi Park District Gate','↖','yellow',8),67.743,73.674,half,3.824,2.471,.507,3.12,panel('出口 1–3　代々木公園方面改札','Exits 1–3     /     Yoyogi Park District Gate','→','yellow',8))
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
  split(g)
  finalPassage(g)
  for(let i=0;i<7;i++)poster(g,i+1,23.762+i*2.262,66.629,0,1.657,1.741,1.367)
  ticketMachines(g)
  coffee(g)
  tactile(g,58.044,0,73,63.5,73)
  tactile(g,63.5,0,73,63.5,79.5)
  tactile(g,63.5,0,79.5,43.676,79.5)
  warning(g,58.031,0,73,3.104,half)
  tactile(g,41.223,0,79.5,36.28,79.5)
  tactile(g,36.28,0,79.5,36.28,81.47)
  tactile(g,36.28,0,81.47,28.416,81.47)
  tactile(g,28.416,0,69.47,28.416,85.793)
  tactile(g,28.416,0,85.793,5.52,85.793)
  tactile(g,5.52,0,85.793,5.52,87.708)
  warning(g,5.52,0,87.584,3.571)
  return bank
}
