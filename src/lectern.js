import {group,T,pi,half,sides,box,metal,steel,pole,white,art,face,type,rect,ao,glow,ball,put,shadow,rng} from './world.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {finish} from './surface.js'
import {ficus} from './plants.js'
import {letters} from './lettering.js'

const walnut=finish('walnut')
const rand=rng(4071)
const satin=0x28272a,cable=0x1f2024
const cream=0xeae7df
const round=new RoundedBoxGeometry(1,1,1,2,.044)
const rounded=(g,m,x,y,z,w,h,d,ry=0,rx=0,rz=0)=>put(round,m,x,y,z,w,h,d,rz,ry,rx,g)
function wire(g,points,r=.006,color=cable){
  const p=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
  const curve=new T.TubeGeometry(p,points.length*4,r,6)
  put(curve,color,0,0,0,1,1,1,0,0,0,g)
}


function monitor(g){
  // The audience looks at the back of the monitor. The pedestal disappears
  // behind the solid upstand, leaving the ports and the hinge visible.
  const a=group(g,.126,1.018,-.035,-.058)
  rounded(a,0x222225,0,.018,.027,.274,.032,.186)
  rounded(a,satin,0,.139,.064,.074,.239,.055)
  box(a,0x4b4a4b,0,.218,.04,.113,.081,.045)
  const b=group(a,0,.307,0)
  b.rotation.x=-.074
  rounded(b,0x232427,0,0,0,.536,.315,.039)
  box(b,0x1a1c1e,0,0,-.019,.511,.289,.011)
  rounded(b,0x292a2b,0,0,.018,.483,.256,.029)
  rounded(b,0x242527,0,-.059,.032,.422,.114,.033)
  box(b,0x16171a,0,-.08,.048,.366,.069,.007)
  const plate=art(384,384,(c,w,h)=>{
    c.strokeStyle='#bbb6ad';c.lineWidth=14;c.beginPath();c.arc(192,192,169,0,pi*2);c.stroke()
    type(c,'DELL',192,202,107,'#cec9c0','center',780,289)
  })
  face(b,plate,0,.042,.034,.054,.054)
  for(let j=0;j<33;j++){
    box(b,0x101113,(j-16)*.011,.118,.033,.006,.011,.002)
    box(b,0x0e0f10,(j-16)*.011,-.018,.05,.007,.01,.003)
  }
  for(const s of sides)for(const y of [-.127,.126])pole(b,0x0f1011,.229*s,y,.033,.004,.002,half)
  const sticker=art(244,138,(c,w,h)=>{
    rect(c,'#e2ded8',0,0,w,h)
    for(let i=0;i<49;i++)rect(c,'#242529',19+i*4,15,rand(.5,3.2),54)
    type(c,'LCD    /    24',122,104,28,'#343334')
  })
  face(b,sticker,.084,-.078,.056,.069,.037)
  pole(b,white,-.199,-.073,.052,.014,.006,half)
  for(const s of sides){
    const x=s*.116
    box(b,satin,x,-.103,.061,.029,.047,.024)
    pole(a,0x2b2221,s*.245,.003,-.135,.022,.006)
    wire(a,[[x,.213,.071],[x+.002,.128,.119],[x+s*.041,.062,.121],[.205*s,.031,.028],[s*.245,.021,-.119],[s*.246,-.056,-.14]],.005)
  }
  box(a,0x191a1b,-.049,-.001,-.161,.36,.022,.103)
  for(let j=0;j<24;j++)box(a,0x454347,-.195+j*.013,.015,-.168,.011,.009,.066)
  ball(a,0x242628,.279,.016,-.123,.036,.02,.056)
  ao(a,0,.003,0,.628,.278)
}
function columnArray(g){
  const a=group(g,-1.336,0,.148,.218)
  rounded(a,0x232428,0,.307,0,.371,.568,.387)
  rounded(a,0x191a1c,0,.319,.197,.327,.481,.019)
  for(let k=0;k<21;k++)box(a,0x303135,0,.123+.019*k,.209,.288,.004,.002)
  box(a,0x666a6b,0,.087,.209,.062,.019,.006)
  for(const s of sides)for(const x of sides)pole(a,cable,s*.124,.024,x*.147,.027,.045)
  for(const y of [.991,1.757]){
    rounded(a,0x232325,0,y,0,.079,.791,.093)
    box(a,0x383636,0,y,.045,.072,.755,.004)
    box(a,0x151615,0,y-.362,.045,.087,.016,.009)
  }
  ao(a,0,0,0,.986,.985)
  // Power follows the skirting. The balanced audio lead loops twice before
  // returning under the desk instead of ending with a cut wire in the aisle.
  const coil=[[-1.479,.107,.012],[-1.557,.024,.064],[-1.657,.011,.114]]
  for(let i=0;i<33;i++){
    const r=i*Math.PI/8.21
    const radius=.248+.015*Math.sin(r*.52)-.028*Math.cos(r*3.1)
    coil.push([-1.867+radius*Math.cos(r),.009+.019*i/32,.075+.174*Math.sin(r)+.026*Math.sin(2.51*r)])
  }
  coil.push([-1.564,.029,.057],[-1.339,.019,-.13],[-.844,.014,-.274],[-.29,.017,-.124],[.04,.181,.049])
  wire(g,coil,.0067)
  wire(g,[[-1.251,.094,-.049],[-1.149,.017,-.131],[-.983,.009,-.252],[-.671,.011,-.305],[-.304,.011,-.206],[.265,.131,-.115]],.0063)
  ao(g,-1.862,0,.085,.882,.491)
}
function cabinet(g){
  const tint=0x995728
  box(g,0x3c291b,0,.048,0,1.045,.078,.535)
  box(g,walnut,0,.518,.027,1.099,.891,.578,0,0,0,tint)
  for(const s of sides)box(g,walnut,s*.552,.535,.021,.028,.936,.602,0,0,0,0x814623)
  box(g,walnut,0,.128,.322,1.101,.092,.04,0,0,0,0x7b4022)
  box(g,0x452616,0,.97,.065,1.143,.067,.596)
  box(g,walnut,0,.992,0,1.229,.052,.712,0,0,0,0xb16a37)
  // Fascia, end boards and a fine bevel catching the overhead light.
  box(g,walnut,0,1.064,.366,1.242,.143,.036,0,0,0,0xab642f)
  box(g,walnut,0,1.137,.366,1.243,.005,.037,0,0,0,0xcc8c55)
  box(g,0x572b14,0,.995,.362,1.226,.008,.039)
  for(const s of sides){
    box(g,walnut,s*.602,1.065,.013,.036,.147,.674,0,0,0,0x935328)
    box(g,walnut,s*.604,1.139,.013,.035,.004,.674,0,0,0,0xc7894b)
    pole(g,metal,s*.438,.041,.244,.027,.067)
    for(const y of [.16,.879])pole(g,0x986443,s*.533,y,.328,.005,.004,half)
  }
  face(g,shadow,0,.973,.319,1.94,.105)
  for(let i=0;i<3;i++)ao(g,0,.0003*i,0,1.978-i*.27,1.46-.197*i)
  letters(g,0,.818,.322,0,.962,.112)
  letters(g,0,.659,.322,0,.413,.088,'city')
  monitor(g)
}
function projector(g){
  const a=group(g,.87,0,.651,-.15)
  for(const u of sides)for(const v of sides){
    steel(a,u>0?0xb9b5aa:0xc5bdae,.222*u,.243,.127*v,.021,.401,.025)
    pole(a,0x524e47,.222*u,.037,.127*v,.032,.019,half)
    ao(a,.222*u,.013,.127*v,.157,.113)
  }
  for(const y of [.113,.43])box(a,cream,0,y,0,.476,.031,.29)
  box(a,0x333230,0,.155,0,.378,.053,.205)
  rounded(a,0xd0cdc4,0,.509,0,.392,.121,.251)
  for(let i=0;i<11;i++)box(a,0x4d4e4d,.028+i*.012,.504,.128,.006,.063,.002)
  for(let i=0;i<6;i++)box(a,0x4d4e4d,-.196,.492+i*.007,.06,.004,.004,.127)
  rounded(a,cream,-.061,.569,-.039,.164,.024,.096)
  box(a,0x747373,-.062,.594,-.076,.141,.062,.012,0,.462)
  pole(a,0x212329,-.116,.517,.126,.028,.011,half)
  ao(a,0,0,0,.887,.64)
  wire(a,[[.15,.47,-.128],[.191,.397,-.204],[.193,.08,-.225],[.191,.016,-.313],[-.377,.017,-.326],[-.602,.014,-.298]])
}
export function lectern(g){
  const d=group(g,0,0,16.84,pi)
  cabinet(d)
  columnArray(d)
  projector(d)
  // Air grille in the shallow return to the left of the monitor.
  box(d,0xeeeae0,-.667,1.29,-.504,.948,2.581,.194)
  box(d,0x29292a,-.665,2.099,-.399,.765,.397,.021)
  for(const v of sides){
    box(d,0xf7f4ea,-.666+v*.39,2.099,-.382,.025,.437,.034)
    box(d,0xddd8cd,-.666,2.099+v*.199,-.379,.8,.022,.079)
  }
  for(let k=0;k<9;k++)box(d,0x595956,-.663,1.952+.036*k,-.382,.697,.012,.024,0,.354)
  for(let j=0;j<2;j++)for(let k=0;k<7;k++)box(d,0xb2aea8,-.919+j*.454,.273+k*.03,-.399,.325,.011,.04)
  box(d,0xcfcac2,-.189,1.359,-.461,.013,2.72,.259)
  ficus(d,-.898,-.126,.942)
  for(const x of [-1.614,-1.934]){
    box(d,0xe0ddd3,x,.23,-.234,.111,.151,.047)
    for(const v of sides)box(d,0x36302d,x,.231+v*.038,-.204,.074,.03,.079)
    wire(d,[[x,.266,-.168],[x+.026,.207,-.148],[x+.079,.044,-.122],[x+.171,.015,-.146],[x+.307,.012,-.183],[-1.425,.028,-.146],[-1.38,.126,-.019]])
  }
  box(d,0xd6d2c9,-1.155,1.22,-.431,.069,.115,.052)
  box(d,0x414542,-1.155,1.234,-.399,.055,.041,.016)
  face(d,shadow,-.117,1.005,-.561,2.588,2.837)
  face(d,glow,-.476,1.862,-.441,2.12,2.744,0,0,0,0x433223)
}
