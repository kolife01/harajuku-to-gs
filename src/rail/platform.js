import {T,group,zones,box,face,pole,steel,metal,span,rail,ball,flat,ao,art,tiled,crop,label,rect,type,half,pi,sides,glow,lamp,tube,glass,stone,zinc,white,charcoal,lit,rnd} from '../world.js'
import {top,platforms,stairX,smooth} from '../route.js'
import {harajuku,upright,exitSigns,hanging,displays,emergency} from '../signs.js'
import {flight,tactile,warning} from '../steps.js'
import {rollingStock,cars,rows} from './train.js'

const yellow=0xffc924
const grate=art(512,220,(c,w,h)=>{
  rect(c,'#a3a195',0,0,w,h)
  for(let i=0;i<2;i++)for(let j=0;j<5;j++){
    rect(c,'#e4dfca',19+i*254,j*41+17,218,23)
    rect(c,'#343632',19+i*254,j*41+14,218,20)
  }
  rect(c,'#383735',0,0,3,h)
},false)
const line=label('△ 乗車口　整列乗車にご協力ください','#469b4f','#fff',6.8,.54)
const attention=label('STOP　非常停止','#c03620','#fff',4,.57)
const danger=label('あぶない！　ホームから離れてください','#fcf4e9','#cf4a1b',8,.54)
const plaque=new Map()
function carSign(n,i){
  const k=10*n+i
  if(!plaque.has(k))plaque.set(k,art(256,234,(c,w,h)=>{
    rect(c,'#f1f1e8',0,0,w,h)
    rect(c,'#212629',0,0,w,95)
    type(c,String(n),42,46,59,'#fff')
    type(c,'号車',107,48,26,'#fff')
    type(c,String(i),157,46,52,'#fff')
    type(c,'番ドア',211,47,22,'#fff')
    for(let j=0;j<11;j++)rect(c,j===n-1?'#66bb32':'#909a99',14+21*j,103,18,10)
    for(let j=0;j<3;j++){
      c.lineWidth=5;c.strokeStyle=j===0?'#e4901c':'#bf2b20'
      c.beginPath();c.arc(43+85*j,157,30,0,pi*2);c.stroke()
      type(c,['!','↔','×'][j],43+85*j,157,42)
      type(c,['注意','ドア','危険'][j],43+85*j,209,22)
    }
  },false))
  return plaque.get(k)
}
function doors(g,o,n){
  const sliders=sides.map(()=>group(g)),x=o+4.05,z0=n===1?-37.5:-42.5
  for(const [id,u] of cars.entries())for(const [j,v] of rows.entries()){
    const z=u+v+z0
    if(z<-77 || z>67)continue
    const cz=z+2.5
    box(g,0xdfe1dc,x,.692,cz,.211,1.38,2.845)
    steel(g,0xbcbcb4,x,1.394,cz,.218,.034,2.858)
    box(g,0x86c745,x-.11,1.235,cz,.014,.152,2.819)
    box(g,0x717572,x,.093,cz,.226,.123,2.836)
    box(g,0x808684,x-.11,.731,cz,.009,1.3,.012)
    if(z>-40&&z<30)face(g,carSign(id+1,j+1),x-.119,.983,z+1.34,.357,.329,-half)
    flat(g,line,x-1.17,.021,z,1.29,.181,-half)
    ao(g,x,0,cz,1.49,4.72)
    for(const d of sides){
      steel(g,0x989f9b,x,.698,z+1.089*d,.236,1.36,.036)
      steel(g,0xc2c2bd,x-.11,.641,z+1.285*d,.019,.157,.191)
      pole(g,0x474e4e,x-.127,.641,z+1.285*d,.024,.031,0,half)
      for(const y of [.18,1.196,1.337])pole(g,metal,x-.12,y,z+1.163*d,.015,.019,0,half)
      const s=sliders[+(d>0)], zz=z+d*.537
      face(s,glass,x,.66,zz,1.036,.995,-half)
      for(const sig of sides)steel(s,0x626d69,x,.653,zz+sig*.51,.063,1.18,.045)
      box(s,0x202828,x,.649,zz-d*.53,.089,1.191,.023)
      box(s,0xdedbd2,x,1.193,zz,.072,.142,1.035)
      steel(s,0xbfbfb8,x,.13,zz,.073,.149,1.034)
      steel(s,0x6f7873,x,1.097,zz,.069,.035,1.039)
    }
    steel(g,0x8b908a,x,.022,z,.265,.044,2.173)
  }
  return open=>{for(let i=0;i<2;i++)sliders[i].position.z=sides[i]*1.05*open}
}
function pillar(g,x,z){
  const enamel=0xe0dbcd
  ao(g,x,0,z,2,1.8)
  box(g,0x827c70,x,.089,z,.557,.17,.469)
  box(g,enamel,x,2.05,z,.405,4.1,.321)
  for(const s of sides){
    box(g,0xcacbc4,x,2.083,z+.166*s,.448,4.16,.031)
    steel(g,0x807e79,x,.281,z+s*.18,.46,.56,.044)
    face(g,upright,x,1.657,z+s*.191,.316,1.65,s>0?0:pi)
    face(g,upright,x+s*.221,1.651,z,.269,1.433,s*half)
    face(g,attention,x,2.63,z+.191*s,.424,.117,s>0?0:pi)
    for(let y of [.19,.39,3.24,3.45,3.63])for(const side of sides)
      pole(g,metal,x+side*.148,y,z+s*.19,.019,.022,half)
  }
  for(const y of [.52,3.21,3.72])steel(g,0x9fa198,x,y,z,.482,.058,.407)
  box(g,0xc34a2a,x,.749,z,.483,.052,.422)
  pole(g,0x968e84,x-.269,2.35,z,.046,3.48)
  for(const y of [1.28,2.61,3.71])steel(g,0x959896,x-.26,y,z,.166,.043,.127)
  box(g,0x6f7678,x+.269,3.4,z,.176,.452,.31)
  for(let k=0;k<7;k++)box(g,0x252c2e,x+.352,3.33+k*.028,z,.018,.015,.244)
}
function canopy(g,o,n){
  const roof=tiled('metal',2.5,25,false,0xaaa8a4)
  for(const s of sides){
    const x=o+s*2.041+.26
    box(g,roof,x,4.396,-39.62,4.17,.114,78.1,0,0,s*.113)
    box(g,0x9a9688,o+s*4.1+.26,4.554,-39.62,.128,.312,78.1)
    for(let j=0;j<9;j++){
      const a=.205+j*.46
      box(g,0x878682,o+s*a+.26,4.082+a*.111,-39.62,.071,.149,78.1)
      box(g,0x686765,o+s*a+.26,4.004+a*.111,-39.62,.121,.017,78.1)
    }
  }
  for(let i=0;i<10;i++){
    const z=-4.55-i*8
    if(i>0)pillar(g,o-.38,z)
    for(const s of sides){
      const a=[o+.26,4.04,z],b=[o+.26+s*4.12,4.445,z]
      for(const y of [-.179,.175])span(g,0xcac6b9,[a[0],a[1]+y,z],[b[0],b[1]+y,z],.032,.219)
      span(g,0x9a968d,a,b,.289,.066)
      if(i>0)span(g,0xb9b4a7,[o-.38,3.21,z],[o+s*1.95,4.105,z],.152,.17)
      for(let j=1;j<=3;j++)span(g,0x7d7f77,[a[0],4.083,z+2*j],[b[0],4.48,z+2*j],.106,.076)
    }
    for(let j=0;j<5;j++){
      const zz=z+.086*j
      for(let k=0;k<9;k++){
        const u=k*pi/9,v=u+pi/9
        span(g,0x191e22,[o+.357+u*.235,3.67-.221*Math.sin(u),zz],[o+.357+v*.235,3.67-.221*Math.sin(v),zz],.018,.018)
      }
    }
  }
  for(let i=0;i<20;i++){
    const z=-2.44-i*4
    for(const x of [o+2.01,o-2.64]){
      for(const d of sides)pole(g,0x6e7474,x,3.928,z+1.37*d,.02,.596)
      steel(g,0xa8aaa3,x,3.654,z,.267,.108,3.757)
      box(g,0x555752,x,3.594,z,.216,.031,3.67)
      for(const d of sides){
        pole(g,lamp,x+d*.063,3.546,z,.032,3.577,half)
        box(g,0xc4c5b8,x,3.573,z+d*1.81,.244,.134,.093)
      }
      face(g,glow,x,3.505,z,.98,4.21,0,half,0,0x8296a0)
    }
  }
  for(let j=0;j<6;j++)pole(g,j%2?charcoal:0x4e5054,o+.48+j*.077,3.827,-39.5,.033,77.9,half)
  for(const d of sides)box(g,0x797a78,o+.684+d*.28,3.778,-39.5,.049,.136,77.9)
  for(let i=0;i<216;i++)box(g,0x7a7773,o+.68,3.727,-i*.36-.95,.573,.025,.042)
  for(const zz of [-10.76,-36.52,-59.24]){
    hanging(g,harajuku,o+.20,2.85,zz+.35,2.288,.715,pi,3.92,harajuku)
    hanging(g,displays[n-1].mat,o+2.593,2.749,zz+2.47,1.998,.72,pi,3.85,displays[n-1].mat)
  }
}
function tracks(){
  const g=zones.line
  const gravel=tiled('gravel',7,115,false,0x89877d)
  flat(g,gravel,1,-1.344,-24,40,408)
  for(const x of [-4.67,5.83,10.52,14.41]){
    for(let i=-128;i<=111;i++){
      box(g,0x5c574f,x,-1.259,i*.743,2.27,.146,.209)
      if(i<-58||i>55)continue
      for(const a of sides)box(g,0x393633,x+a*.553,-1.165,i*.743,.332,.081,.126)
    }
    for(const s of sides){
      box(g,0x674235,x+s*.533,-1.138,-20,.083,.134,355)
      steel(g,0x989998,x+s*.533,-1.058,-20,.094,.037,355)
    }
    for(const h of [4.13,5.02])pole(g,0x282c2e,x,h,-32,.018,396,half)
  }
  for(let i=-6;i<=4;i++){
    const z=-6+i*24
    for(const x of [-15.116,17.53])pole(g,0x68706c,x,3.086,z,.146,9.1)
    if(z>=-1&&z<63)continue
    for(const h of [6,6.93])box(g,0x656966,1.19,h,z,32.63,.077,.108)
    for(let k=-15;k<17;k++)span(g,0x414846,[k,6+.93*(k&1),z],[k+1,6+.93*((k+1)&1),z],.057)
    for(const x of [-4.67,5.83,10.52,14.41]){
      rail(g,zinc,[x,4.13,z],[x+.7,6,z],.031)
      rail(g,charcoal,[x,4.13,z],[x,5.18,z],.016)
      for(let j=1;j<4;j++)pole(g,0x282c2e,x,4.55,z+j*6,.012,.899)
    }
  }
  box(g,0x736f65,17.57,1.39,-10,1.06,5.47,185)
  for(let i=-12;i<=4;i++){
    const z=i*8
    box(g,0xb7b9ad,16.98,1.3,z,.26,4.98,.362)
    if(i%3===0)continue
    box(g,0x536164,16.91,1.63,z+3.89,.14,2.979,6.061)
    face(g,crop('campaign',(i&1)*.5,((i>>1)&1)*.5,.5,.5),16.829,1.618,z+3.876,4.566,2.864,-half)
  }
  box(g,0x807f73,-14.78,1.281,-7,.46,6.31,164)
  for(let k=-18;k<12;k++){
    const z=k*4
    box(g,0x98998e,-14.49,1.878,z,.179,4.6,.117)
    if(k%3===0)face(g,crop('posters',(k&1)*.5,((k>>1)&1)*.5,.5,.5),-14.39,1.724,z+2.19,2.261,2.262,half)
  }
}
function stairwell(g,a,n){
  const w=3.68
  flight(g,a,0,0,0,w,5.1,top/2,17)
  box(g,stone,a,top/2-.153,5.85,w,.306,1.5,0,0,0,0x84847e)
  flight(g,a,top/2,6.6,0,w,5.1,top/2,17)
  warning(g,a,0,-.59,w-.14)
  warning(g,a,top,12.37,w-.15)
  for(const s of sides){
    const x=a+s*(w/2+.11)
    box(g,0xd2cfc3,x,(top+.96)/2,6.12,.161,top+.96,11.26)
    box(g,0x85867d,x,6.911,6.12,.209,.052,11.29)
    for(let j=0;j<10;j++)box(g,0x8d8c84,x-s*.083,3.92,1+j*1.167,.009,6.026,.021)
    for(let k of [.69,.943])rail(g,metal,[x-s*.22,top/2+k,5.1],[x-s*.22,top/2+k,6.6],.03)
    box(g,0xb8b8ae,x,1.944,.03,.25,3.888,.301)
    for(const yy of [.5,2.98])steel(g,0x92928d,x,yy,.03,.284,.05,.328)
    face(g,label('東口　↑','#fecf13','#151919',2),x,1.64,-.139,.252,.126,pi)
    box(g,0xcecdc1,x-s*.087,7.693,7.938,.16,1.58,7.581)
    span(g,0xe5e1d5,[x-s*.075,4.341,.085],[x-s*.075,9.21,9.64],.165,.258)
  }
  for(let j=0;j<2;j++){
    const z=j*6.6,y=j*top/2
    span(g,0xe9e9db,[a,y+3.7,z],[a,y+6.67,z+5.1],3.97,.152)
    for(let k=0;k<3;k++){
      const u=(k+.5)/3
      for(const s of sides){
        const x=a+s*.981
        box(g,0x918f85,x,y+3.58+2.971*u,z+5.1*u,.419,.081,.942,0,-.524)
        box(g,lamp,x,y+3.54+2.971*u,z+5.1*u,.361,.029,.83,0,-.524)
      }
    }
  }
  box(g,0xdedccf,a,6.54,5.85,3.97,.168,1.52)
  box(g,0xe2dfd3,a,9.64,11.03,3.975,.169,1.474)
  hanging(g,exitSigns[0],a,2.76,-.237,3.65,.55,pi,3.9)
  emergency(g,a,8.56,12.4)
}
export function cycle(t){
  const phase=(t%72+72)%72
  const x=phase<39?.61*Math.max(0,phase-13.5)**2:-.47*(72-phase)**2
  const open=smooth((phase-.78)/1.65)-smooth((phase-10)/1.94)
  return {x,open,phase}
}
export function makePlatforms(){
  tracks()
  const lines=platforms.map((o,i)=>{
    const n=i+1,g=i?zones.rail2:zones.rail,a=stairX[i]
    box(g,stone,o+.603,-.384,-6.44,7.17,.768,145.8,0,0,0,n===1?0xb0ab9e:0x959c88)
    box(g,0x666c67,o+3.892,-.613,-6.44,.107,.838,145.78)
    for(let k=-124;k<104;k++)flat(g,grate,o+3.764,.012,k*.64,.64,.309,-half)
    tactile(g,o+3.419,0,-79.15,o+3.419,66,.317,true)
    box(g,0xd89b28,o+3.193,.012,-6.5,.078,.026,145)
    tactile(g,o+1.34,0,-77,o+1.34,-3)
    tactile(g,o+1.34,0,-3,a,-3)
    tactile(g,a,0,-3,a,-.64)
    for(let k=-20;k<16;k++){
      const z=k*4
      if(n===1){
        const x=o-2.859
        box(g,0xaaa9a0,x,.141,z,.144,.271,4)
        for(let j=0;j<20;j++)box(g,0xa09f97,x,.774,z-2+j*.2,.06,1.05,.037)
        steel(g,0x898784,x,.689,z,.11,1.367,.091)
        rail(g,metal,[x,1.334,z-2],[x,1.334,z+2],.046)
        if(k%3===0)face(g,danger,x+.071,1.03,z,1.796,.225,half)
      }else box(g,0xd1cfc1,o-3.181,2.154,z,.404,4.52,4)
    }
    canopy(g,o,n)
    stairwell(g,a,n)
    const railGroup=group(g,o+4.05,0,n===1?-37.5:-42.5,-half)
    const train=rollingStock(railGroup,n===1?1:-1)
    const slide=doors(g,o,n)
    for(let j=0;j<15;j++){
      const z=2.28+j*4
      box(g,0x939593,o+2.84,4.83,z,2.844,.39,4)
      box(g,lamp,o+2.31,4.552,z,.236,.11,3.68)
      if(j%3===0)pillar(g,o+.24,z+11.43)
    }
    return {train,slide,dir:i?-1:1}
  })
  return {
    lines,
    update(state){
      for(let i=0;i<2;i++){
        const {train,slide,dir}=lines[i]
        const p=cycle(state.time+(state.r.n===i+1?4.68:62.6))
        train({x:p.x*dir,open:p.open})
        slide(p.open);displays[i].update(p.phase)
      }
    }
  }
}
