import {T,art,canvas,type,rect,face,box,sides,half,pi,pole,label,steel,metal,lamp,glow} from './world.js'
const green='#83c339',white='#fbfbf2',ink='#142021',yellow='#ffc820'
function badge(c,x,y,num,k=1){
  c.save();c.translate(x,y);c.scale(k,k)
  c.fillStyle=white;c.strokeStyle=green;c.lineWidth=9
  c.beginPath();c.roundRect(-40,-52,80,104,10);c.fill();c.stroke()
  type(c,'JY',0,-21,32);type(c,num,0,18,45);c.restore()
}
export const harajuku=art(1536,480,(c,w,h)=>{
  rect(c,white,0,0,w,h)
  badge(c,370,135,'19',1.85)
  type(c,'原　宿',744,113,174)
  type(c,'はらじゅく',748,235,56)
  for(const [i,v] of ['区','山'].entries()){
    rect(c,ink,1030+i*100,77,89,77)
    type(c,v,1074+i*100,117,58,white)
  }
  rect(c,'#1a844c',0,272,w,93)
  rect(c,green,710,272,116,93)
  c.fillStyle=white;c.beginPath();c.moveTo(1454,272);c.lineTo(1522,318);c.lineTo(1454,365);c.lineTo(w,365);c.lineTo(w,272);c.fill()
  type(c,'渋 谷',1290,322,65,white);type(c,'代々木',224,322,62,white)
  type(c,'Harajuku',768,420,75)
  type(c,'Shibuya',1290,416,50);type(c,'Yoyogi',228,416,51)
  badge(c,1458,418,'20',.8);badge(c,70,418,'18',.8)
})
export const upright=art(192,1000,(c,w,h)=>{
  rect(c,white,0,0,w,h);rect(c,green,0,0,12,h)
  badge(c,99,104,'19',1.12)
  for(const [i,v] of [...'はらじゅく'].entries())type(c,v,100,262+i*112,90)
  type(c,'原宿',100,859,76);type(c,'Harajuku',100,937,32)
})
const ledInfo=[['渋谷・品川方面','for Shibuya & Shinagawa','内回り'],['新宿・池袋方面','for Shinjuku & Ikebukuro','外回り']]
export const displays=ledInfo.map(([dir,en,side],k)=>{
  const mat=art(1280,460,(c,w,h)=>{
    rect(c,'#232c33',0,0,w,h)
    rect(c,green,612,0,43,188)
    type(c,String(k+1),85,94,153,white,'center',450)
    type(c,'山手線 '+side,376,61,58,white)
    type(c,'Yamanote Line',374,135,38,white,'center',450)
    type(c,dir,963,61,60,white)
    type(c,en,964,135,38,white,'center',450)
  })
  mat.color.setRGB(1.24,1.19,1.15)
  let prev
  function update(phase){
    const status=phase<10?'停車中':phase<13.5?'ドアが閉まります':phase>54?'まもなく電車が到着します':'約 1 分後'
    if(status===prev)return
    prev=status
    const c=mat.map.image.getContext('2d')
    rect(c,'#080a0e',0,188,1280,272)
    type(c,'山手線',68,267,81,'#ffe351','left')
    type(c,dir,1208,267,80,'#f9f8ec','right')
    type(c,status,640,389,68,status==='停車中'?'#a5f432':'#ff8d29')
    for(let x=0;x<1280;x+=5)rect(c,'#08030587',x,190,1.3,270)
    for(let y=190;y<460;y+=5)rect(c,'#08030587',0,y,1280,1.4)
    mat.map.needsUpdate=true
  }
  update(0)
  return {mat,update}
})
function arrow(c,x,y,ang,col,scale=1){
  c.save();c.translate(x,y);c.rotate(ang);c.scale(scale,scale)
  c.strokeStyle=col;c.lineWidth=18;c.beginPath()
  c.moveTo(0,57);c.lineTo(0,-55);c.moveTo(-49,-5);c.lineTo(0,-55);c.lineTo(49,-5);c.stroke();c.restore()
}
function subway(c,x,y,circle,color){
  c.fillStyle='white';c.beginPath();c.arc(x,y,49,0,2*pi);c.fill()
  c.strokeStyle=color;c.lineWidth=14;c.beginPath();c.arc(x,y,39,0,2*pi);c.stroke()
  type(c,circle,x,y,42,ink)
}
export const exitSigns=[0,-half,half,pi].map((ang)=>art(1792,270,(c,w,h)=>{
  rect(c,yellow,0,0,w,h)
  arrow(c,102,133,ang,ink,1.32)
  type(c,'東口',313,74,81);type(c,'East Exit',313,143,40,ink,'center',500)
  type(c,'表参道方面',315,211,39)
  type(c,'西口',619,74,81);type(c,'West Exit',619,143,40,ink,'center',500)
  type(c,'明治神宮方面',619,211,38)
  rect(c,'#24271a8a',805,24,3,220)
  subway(c,896,74,'C','#008867');subway(c,896,195,'F','#9e613b')
  type(c,'千代田線',968,49,49,ink,'left');type(c,'Chiyoda Line',970,103,32,ink,'left',500)
  type(c,'副都心線',967,166,49,ink,'left');type(c,'Fukutoshin Line',970,219,31,ink,'left',500)
  rect(c,'#282828',1285,0,5,270)
  rect(c,white,1290,0,502,h)
  type(c,'表参道改札',1540,97,73)
  type(c,'Omotesando Gate',1540,186,42,ink,'center',500)
}))
export function direction(ja,en,dir=0,bg=yellow,fg=ink,ratio=4){
  return art(1152,Math.round(1152/ratio),(c,w,h)=>{
    rect(c,bg,0,0,w,h)
    arrow(c,h*.52,h*.5,dir,fg,h/205)
    type(c,ja,(w+h*.91)/2,h*.337,h*.435,fg,'center',640,w-h*1.23)
    type(c,en,(w+h*.91)/2,h*.757,h*.221,fg,'center',500,w-h*1.23)
  })
}
export const east=direction('東口　表参道方面','East Exit  /  Omotesando',0,yellow,ink,4.7)
export const gateText=direction('表参道改札','Omotesando Gate',0,'#293736',white,4.7)
export const metro=direction('明治神宮前〈原宿〉駅','Meiji-jingumae ‘Harajuku’ Sta.',pi,'#176784',white,5)
export const hallExit=direction('東口・西口','East & West Exits',-half)
export function hanging(g,mat,x,y,z,w,h,ry=pi,ceiling=4.45,back=null){
  box(g,0x161e22,x,y,z,w+.081,h+.075,.144,ry)
  const si=Math.sin(ry),co=Math.cos(ry)
  for(const d of sides){
    if(d<0&&!back)continue
    face(g,d>0?mat:back,x+si*.076*d,y,z+co*.076*d,w,h,ry+(d<0?pi:0))
  }
  if(ceiling>y+h/2){
    for(const d of sides)pole(g,0x353a3b,x+co*w*.355*d,(ceiling+y+h/2)/2,z-si*w*.355*d,.022,ceiling-y-h/2)
  }
}
export const exitLamp=art(256,128,(c,w,h)=>{
  rect(c,'#f4fbef',0,0,w,h);rect(c,'#049d70',6,6,w-12,h-12)
  rect(c,'#ecfff9',100,17,78,94)
  c.fillStyle='#05996b';c.beginPath();c.arc(141,37,11,0,pi*2);c.fill()
  c.lineWidth=11;c.strokeStyle='#05996b';c.beginPath();c.moveTo(114,67);c.lineTo(127,51);c.lineTo(132,53);c.lineTo(148,74);c.lineTo(162,101);c.lineTo(176,101);c.moveTo(149,74);c.lineTo(129,74);c.lineTo(107,108);c.stroke()
  arrow(c,54,63,-half,white,.46)
})
exitLamp.color.setRGB(1.6,2,1.7)
export function emergency(g,x,y,z,ry=pi){
  box(g,0xf4f2e9,x,y,z,.371,.194,.085,ry)
  face(g,exitLamp,x+Math.sin(ry)*.044,y,z+Math.cos(ry)*.044,.349,.175,ry)
  face(g,glow,x+Math.sin(ry)*.049,y,z+Math.cos(ry)*.049,.84,.49,ry,0,0,0x469881)
}
