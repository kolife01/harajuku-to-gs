import {group,pi,half,sides,box,metal,steel,pole,rail,white,glass,art,face,type,label,rect,ao} from '../world.js'
import {panel,blue,ink,col,sign,vending,tile,strip} from './fittings.js'
import {finish} from '../surface.js'

const background='#f2c03e', navy='#132c5d'
const dark=0x3e3e42
function arrow(c,x,y,d,a){
  c.save();c.translate(x,y);c.rotate(a);c.scale(d,d)
  c.fillStyle=ink;c.fill(new Path2D('M-.5 -.054L0 -.54L.5 -.054L.5 .23L.106 -.161L.106 .483L-.106 .483L-.106 -.161L-.5 .23Z'))
  c.restore()
}
function number(c,x,y,n){
  type(c,'出口',x+41,y-25,42,ink)
  type(c,'Exit',x+42,y+20,26,ink,'center',550)
  type(c,n,x+136,y,117,ink,'center',790)
}
function branch(){
  const tex=art(1840,152,(c,w,h)=>{
    rect(c,background,0,0,w,h)
    arrow(c,96,76,117,-pi/4)
    number(c,191,76,'1')
    rect(c,'#bd9d4c',w*.555,0,2,h)
    number(c,1078,76,'2')
    rect(c,'#f9fcf4',1289,18,124,116)
    type(c,'JR',1350,78,71,'#24854c','center',930)
    type(c,'原宿駅',1546,51,63,ink)
    type(c,'Harajuku Sta.',1547,107,36,ink)
    arrow(c,1759,74,116,pi/4)
  })
  tex.color.setRGB(1.24,1.238,1.193)
  return tex
}
function atm(g){
  // The blue ATM kiosk sits beside the drinks machine, behind the pillar.
  const b=group(g,28.224,0,87.984,pi)
  const blue=0x142d68
  box(b,blue,0,1.089,.373,1.059,2.179,.909)
  box(b,0x224a99,0,1.127,.823,1.126,2.281,.059)
  box(b,0x0d2457,0,1.932,.889,.979,.446,.096)
  face(b,label('みずほ銀行','#92bfff','#163273',3,.6),0,1.933,.942,.896,.327)
  box(b,0x86939e,0,.832,.883,.911,1.664,.153)
  box(b,0x424549,0,1.222,1.004,.689,.411,.136,0,.237)
  face(b,label('ATM','#bed6ff','#003479',3,.63),0,1.233,1.084,.556,.269,0,.233)
  steel(b,0x8899af,0,.936,1.081,.827,.136,.448)
  face(b,label('MIZUHO',navy,'white',4,.718),0,.545,.969,.865,.221)
  const ad=art(356,632,(c,w,h)=>{
    rect(c,'#10357e',0,0,w,h)
    type(c,'MIZUHO',w/2,202,64,'#efebff','center',790)
    rect(c,'#ae203a',142,240,188,7)
    type(c,'みずほ',w/2,364,53,'white')
    type(c,'ATMコーナー',w/2,441,47,'white')
  })
  for(const d of sides){
    box(b,0x11379a,d*.561,.889,.76,.061,1.778,1.622)
    face(b,ad,d*.597,.891,.964,.963,1.693,d*half)
    steel(b,0x96989c,d*.562,.046,.798,.091,.088,1.634)
  }
  ao(b,0,0,1.184,2.491,1.921)
  vending(g,29.542,87.298,pi)
}
export function split(g){
  const x=26.828,z=82.366
  const porcelain=finish('panels')
  box(g,porcelain,x,1.545,z,1.242,3.09,1.218,0,0,0,0xe2dccc)
  box(g,dark,x,.081,z,1.279,.162,1.248)
  for(const s of sides)steel(g,0x7b7970,x-.58,1.552,z+s*.568,.165,3.104,.126)
  ao(g,x,0,z,3.912,3.986)
  const atmArrow=art(295,633,(c,w,h)=>{
    rect(c,navy,0,0,w,h);type(c,'←',w*.5,114,191,'white')
    rect(c,'white',68,245,159,147);rect(c,navy,102,269,98,15)
    rect(c,navy,128,301,45,68);rect(c,'white',136,306,29,57)
    type(c,'ATM',w*.5,489,66,'white');type(c,'Cash Service',w*.5,558,30,'white')
  })
  face(g,atmArrow,x+.636,1.683,z+.167,.328,.726,half)
  const notice=art(325,470,(c,w,h)=>{
    rect(c,'#fffbec',0,0,w,h)
    type(c,'駅からのお知らせ',w*.5,56,31,navy)
    for(let j=0;j<3;j++){
      rect(c,'#95b66c',21,86+119*j,w-42,49)
      rect(c,'#48443f',26,157+j*119,w-59,5);rect(c,'#63615e',26,174+j*119,w-119,5)
    }
  })
  face(g,notice,x,1.63,z-.623,.703,.973,pi)
  sign(g,branch(),27.54,79.596,half,4.362,2.671,.363,3.12,panel('代々木公園方面改札','Yoyogi Park District Gate','↑','white',9.5))
  // A cool steel reveal on the left, with a separate illuminated exit symbol.
  steel(g,0x868581,x-.691,1.561,87.927,.169,3.12,.388)
  steel(g,0x959592,x-.676,2.981,85.349,.241,.231,5.201)
  face(g,label('←','#00ab76','white',1,.929),x-.536,2.664,87.611,.253,.321,half)
  atm(g)
  const digits=art(467,832,(c,w,h)=>{
    rect(c,'#f0dedb',0,0,w,h)
    const sky=c.createLinearGradient(0,0,0,486)
    sky.addColorStop(0,'#6e9ecc');sky.addColorStop(.71,'#e1d9e1');sky.addColorStop(1,'#ec795f')
    rect(c,sky,5,5,457,520)
    for(let i=0;i<19;i++){
      const y=407-57*Math.sin(i*4.275)
      rect(c,'#453d59',i*27,y,31,527-y)
      for(let k=0;k<4;k++)rect(c,'#ffc893',i*27+7,y+13*k+5,8,6)
    }
    rect(c,'#142441',202,242,11,199);rect(c,'#55353b',197,287,21,25)
    c.fillStyle='#d82e43';c.fill(new Path2D('M0 441L467 393V831H0Z'))
    type(c,'次の旅は、',41,544,48,'white','left')
    type(c,'東京から。',41,608,48,'white','left')
    type(c,'T O K Y O    T R A V E L',42,741,22,'white','left')
  })
  for(const x of [26.818,31.945,37.073]){
    const z=76.775
    col(g,x,z,3.115,.665,false,0x34343a)
    for(const angle of [half,0,-half]){
      const c=Math.cos(angle),s=Math.sin(angle)
      steel(g,0x8d8d89,x+s*.68,1.572,z+c*.68,1.059,1.827,.043,angle)
      face(g,digits,x+s*.704,1.572,z+c*.704,1.022,1.791,angle)
      face(g,glass,x+s*.71,1.572,z+c*.71,1.022,1.791,angle)
    }
  }
}

export function finalPassage(g){
  const mat=art(1360,152,(c,w,h)=>{
    rect(c,background,0,0,w,h);arrow(c,92,73,106,-half);number(c,186,76,'1')
  })
  mat.color.setRGB(1.28,1.26,1.15)
  sign(g,mat,9.55,85.019,half,3.15,2.601,.347,3.12,panel('千代田線・副都心線','Chiyoda Line, Fukutoshin Line','↑','blue',9))
  const directory=art(283,1024,(c,w,h)=>{
    rect(c,'#ffe221',0,0,w,h)
    type(c,'出口  Exit',28,35,29,ink,'left')
    type(c,'1',87,159,131,ink);arrow(c,204,147,117,0)
    for(const [i,[jp,en]] of [
      ['国立代々木競技場','Yoyogi National Stadium'],['第一体育館','1st Gymnasium'],
      ['第二体育館','2nd Gymnasium'],['NHKホール','NHK Hall']
    ].entries()){
      type(c,jp,17,301+113*i,34,ink,'left',730,248)
      type(c,en,18,344+113*i,18,ink,'left',500,240)
    }
    rect(c,ink,23,867,237,4)
    type(c,'神宮前 6 丁目',19,935,33,ink,'left')
  })
  steel(g,0xbebbac,11.972,1.463,88.057,.585,1.967,.055)
  face(g,directory,11.972,1.463,88.023,.527,1.904,pi)
  steel(g,0xb6b7af,10.556,1.668,88.06,1.957,.803,.047)
  const ad=art(720,540,(c,w,h)=>{
    rect(c,'#d70c34',0,0,w,h)
    rect(c,'#fcfaee',510,166,122,231)
    type(c,'お出かけには',41,201,55,'white','left');type(c,'東京メトロ',41,291,76,'white','left')
    type(c,'TOKYO METRO',41,412,30,'white','left')
    type(c,'24',571,273,76,'#d70c34')
  })
  box(g,dark,15.211,1.614,88.053,1.714,1.279,.086)
  face(g,ad,15.211,1.614,88.002,1.627,1.191,pi)
  for(let j=0;j<6;j++){
    const x=8.722+j*2.12
    box(g,dark,x,3.084,85.459,.93,.078,.879)
    for(let k=0;k<18;k++)box(g,0x89867f,x+.051*(k-8.5),3.034,85.457,.022,.028,.839)
  }
  for(let i=0;i<2;i++){
    const x=19.394+i*1.15
    steel(g,0x96999b,x,.329,87.573,1.135,.658,.827)
    for(let j=0;j<10;j++)box(g,dark,x+(j-4.5)*.072,.668,87.612,.043,.019,.527)
  }
  for(let j=0;j<6;j++)pole(g,metal,15.767+j*.531,.454,87.162,.024,.917)
  for(const y of [.893,.424])rail(g,metal,[15.767,y,87.162],[18.421,y,87.162],.028)
  for(let j=0;j<12;j++)pole(g,metal,15.775+j*.24,.664,87.169,.013,.437)
  for(const x of [23.673,25.057]){
    steel(g,0x9b9a92,x,1.29,88.048,1.374,2.217,.059)
    box(g,0xe5e2d1,x,1.29,88.001,1.342,2.186,.04)
    steel(g,0x625f58,x+.56*(x<24?1:-1),1.192,87.964,.042,.232,.034)
  }
  const d=group(g,1.251,0,85.861,half)
  box(d,0xd9cebd,.397,1.552,.081,5.441,3.098,.093)
  box(d,0x42443f,.397,.07,.09,5.461,.139,.12)
  steel(d,0xa9aba5,.732,1.098,.136,1.108,2.196,.045)
  box(d,0xe0e3e1,.732,1.068,.152,1.047,2.136,.034)
  box(d,0x43413e,.359,1.142,.195,.053,.161,.047)
  rail(d,metal,[.356,1.054,.239],[.506,1.054,.239],.024)
  face(d,label('⚠',null,'#a99b16',1,.675),.731,1.46,.179,.157,.181)
  box(d,0x858681,2.037,2.426,.141,.556,.45,.04)
  for(let k=0;k<10;k++)box(d,0x414243,2.037,2.267+k*.034,.169,.477,.018,.02)
  box(d,0xece4d0,.42,2.867,.66,5.474,.387,1.311)
  face(d,label('←','#effffb','#00a876',1,.971),.458,2.751,1.332,.26,.224)
  box(g,tile,2.378,1.499,88.049,2.22,3,.154,0,0,0,0xd7c68b)
  const bin=group(g,2.411,0,87.721,pi)
  steel(bin,0xb0aca2,0,.304,0,1.963,.605,.503)
  steel(bin,0xada99f,0,.622,0,1.999,.036,.542)
  face(bin,label('防 潮 板 格 納 箱',null,'#313632',6,.611),0,.415,.258,1.009,.163)
  ao(bin,0,0,.198,3.98,.774)
  for(const x of [3.486,7.58]){
    steel(g,0x949592,x,1.504,88.136,.221,3.001,.193)
    steel(g,0x8e8e8c,x,1.366,88.549,.113,2.729,.724)
  }
  steel(g,0x858583,5.52,2.932,88.08,4.379,.328,.387)
  strip(g,5.54,2.788,88.002,2.852,.151)
}
