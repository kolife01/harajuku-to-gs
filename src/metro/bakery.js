import {T,group,pi,half,sides,box,wood,metal,steel,pole,rail,lit,glass,art,face,type,label,rect,ao,glow,spot,rng,put} from '../world.js'
import {metropia as M} from '../metro-route.js'
import {tile} from './fittings.js'
import {roundel,doughnutMark} from './shop-marks.js'

const rand=rng(873)
const dark=0x342c27
const ring=new T.TorusGeometry(.043,.022,7,14)
const icing=new T.TorusGeometry(.043,.0228,7,14)
const bake=lit(1.8,1.28,.72)

function displayCase(g){
  const rotation=.163
  for(const s of sides){
    const x=.657+.694*s
    for(const k of sides)box(g,glass,x+.684*k,1.268,.005,.015,.608,.762)
    for(let r=0;r<3;r++){
      const y=.97+r*.203
      const z=.035-.081*r
      steel(g,0xaaa197,x,y,z,1.359,.018,.64,0,rotation)
      for(let j=0;j<4;j++){
        const u=x+(j-1.5)*.334
        box(g,0xecdfca,u,y+.018,z,.317,.012,.581,0,rotation)
        const flavor=[0x993714,0x542719,0xedc47e,0xff9d9c,0xeab142,0xffebbd][Math.floor(rand(0,6))]
        for(let h=0;h<3;h++)for(const m of sides){
          const px=u+.073*m+rand(-.009,.009),pz=z+.158*(h-1)
          put(ring,0xb87731,px,y+.056-.026*(h-1),pz,1,1,1,0,0,half+rotation,g)
          put(icing,flavor,px,y+.07-.026*(h-1),pz,1,1,.891,0,0,half+rotation,g)
        }
        box(g,0x493327,u,y-.043,z+.319,.187,.06,.014,0,-.21)
        box(g,0xfff1c9,u,y-.037,z+.328,.154,.033,.008,0,-.21)
      }
      box(g,bake,x,y+.179,z+.232,1.302,.012,.022)
      face(g,glow,x,y+.145,z+.261,1.94,.341,0,0,0,0x643c12)
    }
    steel(g,0x6a6058,x,1.576,-.039,1.376,.029,.709)
    box(g,glass,x,1.608,-.023,1.362,.026,.628)
    face(g,glass,x,1.28,.359,1.36,.663,0,-.271)
    for(const u of sides)rail(g,metal,[x+u*.68,.963,.449],[x+u*.68,1.59,.273],.011)
  }
}

function fascia(g){
  const screen=art(1536,357,(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,w,0)
    grad.addColorStop(0,'#746f70');grad.addColorStop(.5,'#c8c9ca');grad.addColorStop(1,'#757072')
    rect(c,grad,0,0,w,h)
    c.fillStyle='#292728'
    for(let y=19;y<h;y+=41)for(let x=20;x<w;x+=41){
      c.beginPath();c.arc(x,y,6.1,0,pi*2);c.fill()
    }
  })
  box(g,0x312f2e,.166,2.435,0,3.995,.897,.127)
  face(g,screen,.166,2.433,.067,3.897,.8)
  const sign=doughnutMark()
  sign.color.setRGB(1.274,1.525,1.672)
  face(g,glow,.156,2.409,.077,3.44,1.07,0,0,0,0x60bea8)
  face(g,sign,.16,2.4,.143,1.93,.766)
  box(g,0x005237,.167,2.039,0,3.973,.034,.153)
  const menu=art(558,932,(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,w,h)
    grad.addColorStop(0,'#0e664d');grad.addColorStop(1,'#12392e')
    rect(c,grad,0,0,w,h)
    for(let k=0;k<70;k++){
      const j=rand(0,w),y=rand(0,h),s=rand(3,9)
      c.fillStyle='#ffdc9c52';c.beginPath();c.arc(j,y,s,0,2*pi);c.fill()
    }
    type(c,'Krispy Kreme',w/2,117,49,'#ffd895')
    type(c,'ORIGINAL',w/2,248,75,'#fff6e4')
    type(c,'GLAZED®',w/2,327,76,'#fff6e4')
    c.save();c.translate(273,639);c.rotate(-.35);c.scale(1,.69)
    for(let j=0;j<38;j++){
      const fill=c.createRadialGradient(0,0,74,0,0,213)
      fill.addColorStop(0,'#aa4b12');fill.addColorStop(.36,'#ffdf9d');fill.addColorStop(.93,'#bb7425');fill.addColorStop(1,'#92401d')
      c.strokeStyle=fill;c.lineWidth=143;c.beginPath();c.arc(0,65-j*2,137,0,2*pi);c.stroke()
    }
    for(let k=0;k<64;k++){
      c.rotate(.098);c.strokeStyle='#fff7ce68';c.lineWidth=rand(1,6);c.beginPath();c.arc(0,0,rand(98,190),0,rand(.17,1.2));c.stroke()
    }
    c.restore()
    type(c,'オリジナル・グレーズド',w/2,844,35,'#f9ddb0')
  })
  face(g,menu,3.067,1.445,.079,1.59,2.76)
}

function racks(g){
  box(g,tile,.146,1.449,-2.173,3.97,2.898,.18,0,0,0,0xf1e8d0)
  for(let i=0;i<4;i++){
    const x=-1.229+i*.916
    box(g,0x46352d,x,.942,-1.764,.821,1.785,.536)
    for(const s of sides)steel(g,0x8f9993,x+.408*s,.912,-1.49,.026,1.824,.064)
    for(let j=0;j<9;j++){
      const y=1.766-j*.109
      steel(g,0xa3a196,x,y,-1.72,.805,.023,.559)
      for(let k=0;k<4;k++)pole(g,j%4?0xdf954a:0x9c572f,x+(k-1.5)*.174,y+.043,-1.526,.072,.049)
    }
    box(g,0x305444,x,1.863,-1.76,.916,.076,.61)
  }
  box(g,0x554432,.178,2.7,-1.15,3.999,.112,2.23)
  for(let k=0;k<3;k++){
    spot(g,-1.11+k*1.39,2.64,-.293,.077)
    face(g,glow,-1.11+k*1.39,1.609,-1.417,2.91,2.47,0,0,0,0xb89258)
  }
}

export function bakery(g,mark){
  const a=group(g,M.front,0,78.85,half)
  const pale=0xdacdb6
  box(a,pale,-2.852,1.481,0,2.116,2.972,.134)
  box(a,0x25533b,3.037,1.477,0,1.743,2.956,.134)
  box(a,dark,-2.852,.077,0,2.116,.154,.169)
  roundel(a,mark,-2.961,2.081,.048,.403)
  face(a,label('防犯カメラ','#434e5a','#e3ebe6',1.8,.41),-2.109,1.329,.074,.134,.155)
  for(const x of [-3.885,-1.841,2.155,3.852])box(a,dark,x,1.439,.031,.059,2.877,.152)
  for(const s of sides)box(a,0x19603d,.171+1.963*s,1.461,-1.147,.112,2.932,2.312)
  racks(a)
  fascia(a)
  box(a,wood,.174,.441,0,3.946,.882,.844,0,0,0,0xb89d7d)
  steel(a,0xa49d91,.161,.87,0,3.943,.094,.919)
  steel(a,0x433e39,.167,.051,.436,3.978,.102,.059)
  const front=art(952,303,(c,w,h)=>{
    const ink='#103629'
    type(c,'MADE',221,126,68,ink,'center',780)
    type(c,'DAILY',719,126,68,ink,'center',780)
    c.fillStyle='#a8272c';c.font='italic 700 93px Georgia,serif';c.fillText('fresh',467,128)
    type(c,'SINCE 1937',475,210,56,ink,'center',750)
    c.lineWidth=9;c.strokeStyle=ink;c.stroke(new Path2D('M63 55L480 25L874 55M63 247L480 276L874 247'))
  })
  face(a,front,.189,.462,.431,1.504,.47)
  box(a,0x252424,-1.261,1.028,0,.528,.202,.379)
  box(a,0xf4efdb,-1.281,1.203,.034,.463,.274,.079,0,.361)
  box(a,0x242424,-1.534,1.119,.195,.279,.131,.061)
  face(a,label('¥ 0','#152c28','#8affe1',4,.763),-1.524,1.122,.23,.212,.077)
  displayCase(a)
  for(const x of [-1.376,1.109,3.273]){
    pole(a,metal,x,.338,1.625,.027,.662)
    pole(a,metal,x,.037,1.625,.168,.052)
    pole(a,dark,x,.647,1.625,.037,.115)
    ao(a,x,0,1.625,.622,.498)
  }
  box(a,0xb81a28,.95,.646,1.625,4.636,.057,.022)
}
