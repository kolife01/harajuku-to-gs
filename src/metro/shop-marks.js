// Landmark illustrations, hand drawn for the station. Coordinates live on the
// sign rather than on the screen, so reflections and occlusion follow the walk.
import {pi,sides,art,rect,type,group,box,face,half,shadow,rng,put,T} from '../world.js'

export function coffeeMark(){
  return art(512,512,(c,w,h)=>{
    c.translate(w/2,h/2);c.scale(2.52,2.52)
    const white='#e2f0fa',green='#006542'
    c.beginPath();c.arc(0,0,99,0,pi*2);c.clip()
    const fill=c.createRadialGradient(1,-23,0,0,0,102)
    fill.addColorStop(0,'#119451');fill.addColorStop(.8,'#007545');fill.addColorStop(1,'#06543c')
    rect(c,fill,-101,-101,202,202)
    const ink=d=>c.fill(new Path2D(d))
    for(const sign of sides){
      c.save();c.scale(sign,1);c.fillStyle=white
      ink('M-1 -66 L14 -57 L39 -71 L26 -48 Q12 -52 -1 -52 Z')
      ink('M28 -50 L42 -56 L35 -45 Z')
      ink('M-1 -42 C26 -42 25 -10 14 -1 Q5 8 -1 6 L-1 -42Z')
      ink('M-1 11 Q8 12 17 3 C14 25 40 33 24 58 C19 70 17 85 24 104 L-1 104Z')
      ink('M60 -22 Q54 -39 41 -39 Q64 -41 69 -32 Q70 -47 86 -58 L84 -43 Q95 -44 103 -37 L105 -11 Q78 -26 60 -22')
      for(let i=0;i<6;i++){
        c.save();c.translate(-i*i*.39,i*14.2)
        ink('M66 -16 Q78 -20 103 -7 L103 2 Q75 -13 66 -9')
        c.restore()
      }
      c.lineCap='round';c.strokeStyle=white
      for(let i=0;i<3;i++){
        const x=i*10
        c.lineWidth=5.2
        c.beginPath()
        c.moveTo(1+x,-46);c.bezierCurveTo(29+x,-49,23+x,-22,34+x,-5)
        c.bezierCurveTo(45+x,14,24+x,21,38+x,43)
        c.bezierCurveTo(53+x,66,26+x,70,37+x,97-i*4)
        c.stroke()
      }
      c.fillStyle=green
      ink('M3 -24 Q11 -30 18 -23 Q11 -25 3 -22Z')
      ink('M5 -21 Q11 -23 16 -19 Q8 -15 5 -21Z')
      c.restore()
    }
    c.fillStyle=white
    ink('M0 -91 L6 -75 L24 -75 L10 -65 L15 -50 L0 -60 L-15 -50 L-10 -65 L-24 -75 L-6 -75Z')
    c.fillStyle=green
    ink('M-9 -6 Q0 -9 9 -6 Q0 2 -9 -6')
    ink('M-5 -11 Q0 -16 5 -11 L0 -12Z')
  })
}
const disc=new T.CylinderGeometry(1,1,1,64)
export function roundel(g,material,x,y,z,r=.397){
  const s=group(g,x,y,z)
  for(const i of sides)box(s,0x241f20,i*r*.594,.555,.062,.028,.735,.049)
  face(s,shadow,-.037,-.101,.041,r*3.07,r*3.22)
  put(disc,0x242224,0,0,.112,r,.14,r,0,0,half,s)
  face(s,material,0,0,.188,1.978*r,1.978*r)
}
export function doughnutMark(){
  return art(1000,400,(c,w,h)=>{
    const bg='#d9fbf4',green='#027269',red='#b9213f'
    const frame=new Path2D('M22 34 Q15 13 38 16 L502 71 L963 15 Q987 12 981 31 L921 305 Q917 322 895 323 L105 323 Q83 323 79 304Z')
    c.fillStyle=bg;c.fill(frame);c.lineWidth=20;c.lineJoin='round';c.strokeStyle=green;c.stroke(frame)
    c.fillStyle=green;c.beginPath();c.roundRect(211,294,583,76,33);c.fill()
    type(c,'D O U G H N U T S',502,338,47,'#eeffee','center',780,530)
    c.fillStyle=red
    c.textAlign='center';c.textBaseline='alphabetic'
    c.font='italic 900 166px "Brush Script MT","URW Chancery L",Georgia,serif'
    c.fillText('Krispy Kreme',501,248,793)
    const crown=new Path2D('M170 131 Q224 97 425 121 L476 117 L465 138 Q268 127 170 142Z M576 119 Q762 110 894 95 L881 116 Q786 125 574 134Z')
    c.fill(crown)
  })
}

export function shopLettering(){
  const mat=art(1024,350,(c,w,h)=>{
    for(const [l,y] of [['STARBUCKS',99],['COFFEE',268]])
      {c.letterSpacing='6px';type(c,l,512,y,169,'white','center',870,l[0]==='S'?954:627)}
  })
  mat.color.setRGB(2.23,2.17,2.07)
  return mat
}

export function smokeFree(){
  return art(416,456,(c,w,h)=>{
    rect(c,'#232225',0,0,w,h)
    type(c,'STARBUCKS',33,75,49,'#fbf2e4','left',600)
    type(c,'is a smoke-free',33,137,44,'#e6dfd3','left',440)
    type(c,'environment.',33,195,44,'#e6dfd3','left',440)
    c.lineWidth=6;c.strokeStyle='#eee8da';c.beginPath();c.arc(75,286,42,0,2*pi);c.stroke()
    c.beginPath();c.moveTo(43,255);c.lineTo(107,317);c.stroke()
    rect(c,'#eee8da',45,286,58,6)
    type(c,'店内は全席禁煙です',210,378,33,'white')
  })
}

export function mural(){
  // A warm, pen-and-ink landscape over the communal table.
  const rand=rng(9741)
  return art(1024,448,(c,w,h)=>{
    const gradient=c.createLinearGradient(0,0,w,h)
    ;['#dc8a32','#fbd36e','#be531b'].forEach((cl,i)=>gradient.addColorStop(i*.5,cl))
    rect(c,gradient,0,0,w,h)
    for(let j=0;j<15200;j++)rect(c,'#6d2e132b',rand(0,w),rand(0,h),rand(1,5),rand(1,3))
    c.strokeStyle='#653a23'
    for(let j=0;j<14;j++){
      c.beginPath();c.moveTo(0,h)
      for(let x=0;x<1025;x+=5)c.lineTo(x,293+j*14+71*Math.cos(x*.009+j*.1)+Math.sin(x*.043+j*.21)*13+rand(-4,4))
      c.lineWidth=rand(.55,3.5);c.stroke()
    }
    const stem=(x,y,v,n)=>{
      if(n===0){
        c.fillStyle='#574422'
        c.beginPath();c.ellipse(x,y,rand(6,25),rand(3,11),v,0,2*pi);c.fill()
        return
      }
      const len=rand(9,25)*n*.92,u=x+Math.sin(v)*len,a=y-len*Math.cos(v)
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x,a+3,u,a);c.lineWidth=n*1.43;c.stroke()
      stem(u,a,v+rand(.07,.6),n-1);stem(u,a,v-rand(.16,.65),n-1)
    }
    for(const x of [15,246,278,758,1000])stem(x,rand(310,455),rand(-.76,.55),5)
  })
}
