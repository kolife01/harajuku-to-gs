import {T,group,pi,half,sides,box,wood,steel,pole,rail,white,lit,warm,art,face,type,label,rect,ao,glow,spot,rng,flat,put} from '../world.js'
import {mural} from './shop-marks.js'
const dark=0x2c231f
const espresso=0x4e301f
const oak=0xb07a4a
const amber=lit(1.57,1.01,.471)
const r=rng(67)

// The two seats beside the JR-side doorway are backed by a low oak
// partition and an amber print. Screen the service counter from this bay.
function windowBay(g){
  const b=group(g,17.506,0,76.61,pi)
  box(b,wood,0,1.43,0,2.273,2.86,.104,0,0,0,0x643723)
  box(b,wood,0,.84,.072,2.251,.087,.083,0,0,0,0x9b6939)
  box(b,wood,0,2.157,.069,2.255,.104,.072,0,0,0,0x986539)
  box(b,wood,0,2.413,.287,2.254,.437,.58,0,0,0,0x6d432c)
  box(b,amber,0,2.207,.159,2.163,.037,.063)
  const windowArt=art(740,432,(c,w,h)=>{
    const r=rng(45343),panel=c.createLinearGradient(0,0,0,h)
    panel.addColorStop(0,'#ffc361');panel.addColorStop(.25,'#ecb752')
    panel.addColorStop(1,'#c47537')
    rect(c,panel,0,0,w,h)
    for(let j=0;j<13037;j++)rect(c,j%2?'#50180833':'#ffea9480',r(0,w),r(0,h),r(.5,4),r(.8,4))
    const ink='#63391f'
    c.lineCap='round'
    c.strokeStyle=ink
    c.lineWidth=4
    c.stroke(new Path2D('M327 81 L336 75 L422 83 L421 97 L405 113 L403 133 L358 132 L352 112 L335 105 Z M349 112 L405 113 M344 147 L423 148 L424 241 L342 236 Z M351 152 L350 229 L415 232 L415 154 Z M330 244 L435 247 L443 257 L325 256 Z M370 139 L370 149 M392 137 L392 148 M428 162 L461 158 L467 58 L487 59 M485 56 L504 52 L504 65 L484 65Z M369 200 L395 200 L395 217 L369 217Z'))
    for(let j=0;j<2;j++){
      c.save();c.translate(j===0?93:526,j===0?7:117);c.rotate(-.045)
      c.stroke(new Path2D('M5 36 L110 39 L104 62 L91 81 L83 130 L48 132 L40 75 L13 69 Z M21 49 L101 51 M48 142 L80 140 L85 159 Q137 192 119 228 L13 231 Q2 182 46 157 Z M86 145 Q150 122 142 156 Q124 169 105 186 M58 86 L64 122 M67 87 L69 122 M77 83 L74 123 M18 207 Q38 193 56 202 Q77 212 120 195'))
      c.restore()
    }
    for(let j=0;j<19;j++){
      c.lineWidth=r(1,4);c.beginPath()
      for(let k=0;k<167;k++){const u=k*5;c.lineTo(u,315+j*6+21*Math.sin(u*.024+j*.11)+r(-4,4))}
      c.stroke()
    }
  })
  face(b,windowArt,0,1.501,.059,2.21,1.25)
  face(b,glow,0,2.031,.063,2.64,1.394,0,0,0,0x76431d)
}
function bar(g){
  const b=group(g,17.051,0,79.351,-half)
  box(b,wood,0,.492,0,4.933,.984,.756,0,0,0,0x674129)
  box(b,0x493528,0,1.022,0,5.047,.074,.901)
  box(b,amber,0,.953,.412,4.948,.03,.019)
  for(let i=0;i<68;i++)box(b,espresso,(i-33.5)*.072,.513,.378,.017,.854,.026)
  for(let i=0;i<4;i++){
    const x=i*1.174-1.771
    const panel=art(368,237,(c,w,h)=>{
      rect(c,'#231912',0,0,w,h)
      type(c,['BREWED COFFEE','ESPRESSO','TEA','BAKERY'][i],17,34,28,'#ffdfb6','left',670)
      for(let j=0;j<6;j++){
        rect(c,'#d6c5af',17,78+24*j,r(105,222),4)
        for(let k=0;k<3;k++)rect(c,'#d6c5af',254+32*k,78+24*j,19,5)
      }
    })
    box(b,dark,x,2.092,-1.536,1.153,.834,.181)
    face(b,panel,x,2.092,-1.438,1.082,.754)
    for(const h of [1.101,1.519]){
      box(b,espresso,x,h,-1.367,1.155,.052,.413)
      for(let j=0;j<8;j++)pole(b,j%3?0xcea267:0xc8bca9,x+(j-3.5)*.127,h+.121,-1.314,.047,.223)
    }
    box(b,0x211a17,x,1.228,.075,.536,.339,.475)
    steel(b,0x594a3b,x,1.423,.078,.564,.066,.491)
    for(let j=-1;j<=1;j++)pole(b,white,x+j*.137,1.504,.026,.052,.106)
    spot(b,x,2.704,-.084,.056)
  }
  box(b,wood,0,2.729,-.572,5.445,.26,2.341,0,0,0,0x5c3a22)
  box(b,espresso,0,2.516,-1.112,5.319,.081,.11)
  box(b,amber,0,2.466,-1.133,5.319,.019,.06)
  ao(b,0,.03,0,7.75,2.49)
}
function merchandising(g){
  const e=group(g,14.876,0,77.23,-half)
  box(e,wood,0,.909,-.103,1.541,1.818,.226,0,0,0,0x815638)
  for(const s of sides)box(e,wood,.756*s,.923,.024,.067,1.842,.377,0,0,0,0x644530)
  for(let j=0;j<5;j++){
    const y=.279+j*.341
    box(e,0x694125,0,y,.119,1.517,.042,.413)
    for(let i=0;i<9;i++){
      const x=(i-4)*.156
      if(j===2||j===1)pole(e,i%2?0x5b7559:0xdfd5bf,x,y+.132,.133,.052,.219)
      else box(e,[0xd6a66b,0xa64638,0x8f8571,0x42503b][i%4],x,y+.143,.177,.128,.243,.091,r(-.07,.07))
      box(e,0xe6ceaa,x,y+.159,.234,.072,.073,.016)
    }
  }
  face(e,mural(),0,1.065,-.235,1.399,.768,pi)
}
function chair(g,x,z,a){
  const c=Math.cos(a),s=Math.sin(a)
  pole(g,dark,x,.461,z,.223,.058)
  for(const k of sides)for(const j of sides){
    const u=c*.148*k+s*.134*j,v=-s*.148*k+c*.134*j
    rail(g,dark,[x+u*1.19,.041,z+v*1.19],[x+u,.442,z+v],.016)
    if(j<0)rail(g,dark,[x+u,.46,z+v],[x+c*.151*k-s*.21,.877,z-s*.151*k-c*.21],.019)
  }
  for(let k=-2;k<=2;k++){
    const f=k*.334,dx=.241*Math.sin(f),dz=-.241*Math.cos(f)
    box(g,wood,x+dx*c+dz*s,.816,z-dx*s+dz*c,.088,.255,.033,a-f,0,0,0x613723)
  }
  ao(g,x,.026,z,.906,.762)
}
function pendant(g,x,z){
  const y=2.137+r(-.091,.126)
  pole(g,dark,x,(2.961+y)/2,z,.009,2.961-y)
  pole(g,dark,x,y+.103,z,.052,.147)
  pole(g,0x6e361d,x,y,z,.152,.185)
  pole(g,warm,x,y-.098,z,.139,.018)
  face(g,glow,x,y-.072,z+.16,1.29,.94,0,0,0,0xb4804a)
  face(g,glow,x,y-.072,z-.16,1.26,.93,pi,0,0,0xab7448)
}
function cup(g,x,z,y=.775){
  pole(g,white,x,y+.092,z,.043,.165)
  pole(g,0x43372d,x,y+.181,z,.051,.02)
  pole(g,0xa88357,x,y+.084,z,.046,.079)
  pole(g,0x03593a,x,y+.086,z+.046,.023,.002,half)
}
function table(g,x,z,i){
  const a=i>=4?0:half
  pole(g,wood,x,.746,z,.362,.056,0,0,oak)
  pole(g,dark,x,.37,z,.047,.714)
  pole(g,dark,x,.045,z,.237,.047)
  ao(g,x,.03,z,.998,.937)
  for(const d of sides)chair(g,x+d*.564*Math.sin(a),z+d*.564*Math.cos(a),a+(d>0?pi:0)+r(-.14,.14))
  if(i%3!==2)cup(g,x+(i===0||i===3?-.07:.095),z+.202)
  if(i===0||i===3||i===5){
    const l=group(g,x-(i===5?0:.082),.778,z-(i===5?.082:0),i===5?0:half)
    box(l,0x707276,0,.007,0,.339,.014,.221)
    box(l,0x65686b,0,.113,.129,.339,.211,.014,0,.221)
    box(l,0xa9bdbe,0,.112,.12,.311,.184,.006,0,.221)
  }else if(i%2===1)flat(g,label('NEWS','#eeeade','#34302c',3,.75),x-.119,.778,z-.076,.239,.175,.118)
}
export function cafe(g){
  box(g,wood,18.799,1.448,78.87,.362,2.902,7.681,0,0,0,0x634329)
  box(g,wood,8.746,1.449,78.865,.149,2.903,7.72,0,0,0,espresso)
  box(g,wood,13.691,2.893,78.84,9.811,.126,7.787,0,0,0,0x9a633b)
  box(g,wood,9.076,.759,78.822,.528,.062,4.96,0,0,0,oak)
  face(g,mural(),8.838,1.845,78.846,5.188,1.436,half)
  for(let k=0;k<4;k++){
    const z=77.03+k*1.17
    chair(g,9.614,z,-half)
    box(g,dark,8.863,.946,z,.044,.097,.154)
    spot(g,9.527,2.809,z,.076)
    if(k%2===0)cup(g,9.188,z,.786)
  }
  windowBay(g)
  bar(g)
  merchandising(g)
  for(const [i,a] of [[15.83,81.895],[13.812,81.876],[11.674,81.822],[17.36,75.815],[11.371,76.613],[11.325,79.53],[15.7,79.298]].entries())table(g,...a,i)
  // The five places around the curved communal table face the low screen.
  const semi=new T.CylinderGeometry(1,1,1,36,1,false,-half,pi)
  put(semi,wood,13.263,.743,79.131,1.11,.071,1.11,0,0,0,g,0xa66b43)
  box(g,wood,13.254,.601,79.114,2.327,1.212,.103,0,0,0,0x7e4931)
  pole(g,dark,13.263,.367,79.524,.175,.674)
  for(let i=0;i<5;i++){
    const a=(i-2)*.594
    chair(g,13.263+1.36*Math.sin(a),79.131+1.36*Math.cos(a),pi+a)
    cup(g,13.263+.94*Math.sin(a),79.131+.94*Math.cos(a))
  }
  for(const [x,z] of [[11.471,76.5],[12.61,79.51],[13.815,79.514],[15.842,81.269],[12.88,81.398],[17.54,75.774]])pendant(g,x,z)
  // The two seats facing the entrance have a warm timber back. A suspended
  // menu strip is visible above the merchandise at the end of the queue.
  box(g,wood,10.427,1.537,82.414,3.287,2.788,.126,0,0,0,0x754527)
  face(g,mural(),10.386,1.772,82.342,2.966,1.471,pi)
  box(g,wood,14.913,2.552,77.313,.823,.553,2.279,0,0,0,0x633a24)
  for(let k=0;k<3;k++){
    const board=art(306,222,(c,w,h)=>{
      rect(c,['#a6582c','#c99859','#87452c'][k],0,0,w,h)
      type(c,['ESPRESSO','CAFFÈ LATTE','COFFEE'][k],w*.5,36,32,'#fff3cd','center',800)
      for(let i=0;i<6;i++)rect(c,'#fff3df',24,88+18*i,r(53,116),5)
      c.fillStyle='#572718';c.beginPath();c.ellipse(209,142,61,58,0,0,pi*2);c.fill()
      for(let j=0;j<5;j++){
        c.strokeStyle='#ffe3b4';c.lineWidth=6-j*.72
        c.beginPath();c.ellipse(210,129+6*j,40-j*6,24-j*3,-.49,0,2*pi);c.stroke()
      }
    })
    face(g,board,14.491,2.278,76.67+.63*k,.596,.456,-half-.23)
    box(g,dark,14.511,2.278,76.67+.63*k,.031,.479,.617,-.23)
  }
  box(g,wood,10.596,2.569,82.058,3.451,.249,1.222,0,0,0,0x682f1d)
  for(let j=0;j<5;j++)spot(g,10.753+j*1.23,2.808,77.585,.066)
}
