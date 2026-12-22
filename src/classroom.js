import {T,group,pi,half,sides,box,wood,metal,steel,pole,rail,white,lamp,art,face,type,label,rect,ao,glow,spot,ball,put,shadow,rng} from './world.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {lectern} from './lectern.js'
import {ficus,fern} from './plants.js'

const rand=rng(4111977)
const shell=0xeeeae0,matte=0x5f5b51,ash=0xdfc19f,cement=0xafa694,rubber=0x454440
const curved=new RoundedBoxGeometry(1,1,1,2,.082)
const round=(g,m,x,y,z,w,h,d,a=0)=>put(curved,m,x,y,z,w,h,d,0,a,0,g)
function bentBack(){
  const geo=new T.BoxGeometry(.424,.331,.025,14,4,1)
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const edge=(x/.212)**2
    p.setXYZ(i,x*(1.-.19*y),y-edge*(.012+.024*Math.max(0,5*y)),z+y*.132-.063*edge)
  }
  geo.computeVertexNormals()
  return geo
}
const chairBack=bentBack()
function chair(g,x,z,a){
  const dx=Math.sin(a),dz=Math.cos(a)
  round(g,shell,x,.424,z,.427,.049,.426,a)
  round(g,matte,x,.456,z,.399,.041,.408,a)
  put(chairBack,shell,x+.221*dx,.678,z+.221*dz,1,1,1,0,a,0,g)
  for(const i of sides)for(const j of sides){
    const u=i*.171*dz+j*.156*dx,v=-i*.171*dx+j*.156*dz
    const foot=[x+1.179*u,.012,z+1.179*v]
    rail(g,shell,foot,[x+u,.423,z+v],.0153)
    pole(g,matte,foot[0],.012,foot[2],.0169,.022)
    if(j===1)rail(g,shell,[x+u,.432,z+v],[x+.977*u+.017*dx,.762,z+.977*v+.017*dz],.019)
  }
  ao(g,x,0,z,.778,.694)
}
const ports=art(256,536,(c,w,h)=>{
  rect(c,'#dad8d3',0,0,w,h)
  for(const v of [21,198]){
    rect(c,'#c9c6c6',30,v,196,153)
    for(const x of [87,150])rect(c,'#413c3a',x,v+40,15,72)
  }
  rect(c,'#716f68',37,402,76,30);rect(c,'#797573',135,402,76,30)
  rect(c,'#424241',48,411,55,11);rect(c,'#424241',145,411,55,11)
})
function power(g,x,z){
  pole(g,0xe8e5e6,x,.781,z,.072,.016)
  round(g,0xe4dbde,x,.862,z,.117,.17,.114)
  ball(g,0xebe5e6,x,.942,z,.057,.027,.057)
  for(const a of [-half,0,half,pi]){
    face(g,ports,x+.059*Math.sin(a),.861,z+.059*Math.cos(a),.069,.124,a)
    pole(g,0xaaa6ad,x,.765,z,.02,.021)
  }
  ao(g,x,.755,z,.29,.34)
}
const stud=art(48,780,(c,w,h)=>{
  rect(c,'#918e83',0,0,w,h)
  for(let j=0;j<17;j++){
    c.fillStyle='#464540';c.beginPath();c.roundRect(18,9+j*45,12,22,6);c.fill()
  }
},false)
const edgePly=art(908,40,(c,w,h)=>{
  rect(c,'#b68a5a',0,0,w,h)
  for(let j=0;j<8;j++)rect(c,j%2?'#876038':'#dcac75',0,5*j,w,3)
},false)
function studyTable(g,x,z){
  const w=1.053,d=2.136
  round(g,0xb39974,x,.73,z,w,.035,d)
  round(g,0xf4decb,x,.75,z,w,.012,d)
  for(const s of sides){
    box(g,0x8d8b85,x+s*.443,.677,z,.055,.082,d-.153)
    face(g,edgePly,x+.527*s,.728,z,d-.152,.027,s*half)
    face(g,edgePly,x,.728,z+1.069*s,w-.123,.027,s<0?pi:0)
    for(const k of sides){
      const u=x+.444*s,v=z+.959*k
      steel(g,0x6e6c65,u,.403,v,.047,.619,.048)
      face(g,stud,u+.025*s,.412,v,.044,.592,s*half)
      face(g,stud,u,.412,v+.025*k,.044,.592,k<0?pi:0)
      pole(g,metal,u,.091,v,.026,.055)
      pole(g,rubber,u,.051,v,.048,.039,half)
      pole(g,0x959594,u,.052,v,.026,.042,half)
      for(const t of sides)box(g,0xa9aaab,u-.014,.072,v+.024*t,.048,.057,.008)
      ao(g,u,0,v,.199,.162)
    }
    for(const y of [.286,.677]){
      box(g,0x89867e,x,y,z+s*.962,.884,.056,.044)
      face(g,stud,x,y,z+s*.988,.045,.816,s<0?pi:0,0,half)
    }
  }
  ao(g,x,0,z,1.869,3.062)
  for(const k of sides)for(let j=-1;j<=1;j++)chair(g,x+k*(.696+rand(0,.037)),z+j*.666+rand(-.024,.024),k*half+rand(-.081,.083))
  power(g,x,.237+z)
  round(g,shell,x,.798,z-.157,.184,.088,.272)
  box(g,0xf0ede7,x,.845,z-.157,.192,.012,.276)
  box(g,0x33302d,x,.85,z-.143,.016,.002,.117)
  box(g,white,x,.872,z-.13,.012,.046,.091,0,.131,.19)
  ao(g,x,.756,z-.157,.376,.611)
}
function plaque(title,line,i){
  const img=art(454,676,(c,w,h)=>{
    const gradient=c.createLinearGradient(0,h,w,0)
    gradient.addColorStop(0,'#c99666');gradient.addColorStop(.45,'#e2b785');gradient.addColorStop(1,'#f3c68f')
    rect(c,gradient,0,0,w,h)
    for(let j=0;j<1100;j++)rect(c,j%3?'#92522210':'#ffe3a522',rand(0,w),rand(-h*.5,h),rand(1,3),rand(79,710))
    // Fine sepia line drawings of people learning around a work table.
    c.save();c.translate(227,342);c.scale(i%2?-1:1,1)
    c.lineWidth=2.8;c.strokeStyle='#935e2fba';c.lineJoin='round'
    c.stroke(new Path2D('M-127 6 L-3 -39 L131 10 L4 64 Z M-121 9 L-123 105 M6 64 L6 149 M126 13 L126 106'))
    const draw=(x,y,s)=>{
      c.save();c.translate(x,y);c.scale(s,1)
      c.stroke(new Path2D('M-14 -13 Q-18 -39 6 -35 Q27 -27 17 -9 L9 1 L-4 1 Q-18 -2 -14 -13 M-6 5 Q-29 7 -31 31 L-37 79 L-25 81 L-18 42 L-20 113 L16 113 L13 35 L24 61 L54 68 L58 60 L36 48 L23 13 L10 6 M-19 114 L-11 174 M10 115 L17 168'))
      c.restore()
    }
    draw(-79,-151+22*i,1);draw(109,-92-i*13,-1)
    if(i===1||i===2)draw(-14,-187,1)
    c.stroke(new Path2D('M5 10 L-13 -19 L28 -5 L37 23 L5 10 L-18 17 L14 32 L37 23'))
    c.restore()
    type(c,title,227,556,26,'#72491e','center',660,373);type(c,line,227,596,25,'#72491e','center',660,379)
  },false)
  return img
}
const titles=[['Cool, Geek,','Act with Passion.'],['Curiosity','Drives Us Forward.'],['Keep Your Eyes','on the Prize, Hold on.'],['Always Ask','“Why me ?”']]
function backWall(g){
  // Leave the middle clear for a direct sightline from the entrance.
  const side=group(g,6.654,0,16.151,half)
  for(const s of sides){
    const x=s*3.42
    box(g,0xedebe1,x,.377,17.561,4.69,.76,.461)
    box(g,0x403e39,x,.781,17.542,4.756,.068,.552)
    box(g,0x605b53,x,.813,17.742,4.713,.082,.065)
    for(let i=0;i<7;i++){
      const xx=x+(i-3)*.668
      box(g,0xddd9d0,xx,.405,17.323,.661,.678,.048)
      box(g,0x968e7c,xx,.691,17.286,.112,.011,.016)
    }
    for(const j of [-1,0,1]){
      const xx=x+j*2.297
      box(g,shell,xx,1.338,17.528,j===0?.551:.223,2.674,.503)
      if(j===0){
        box(g,0xaaa6a1,xx,1.561,17.259,.491,.938,.046)
        box(g,0xf6f4ec,xx,1.562,17.233,.454,.908,.019)
        steel(g,cement,xx,1.086,17.195,.498,.021,.097)
        for(const k of sides)box(g,k<0?0xc94534:0x32383f,xx+.101+.026*k,1.171,17.196,.017,.152,.019)
        box(g,0xb0aea7,xx,.281,17.248,.145,.121,.017)
        for(const k of sides)box(g,0x333331,xx+.034*k,.273,17.226,.016,.033,.034)
      }
    }
    for(let j=0;j<2;j++){
      const xx=x+s*(j===0?1.216:-.819),id=(s<0?2:0)+j
      box(g,wood,xx,1.688,17.716,.722,1.136,.07,0,0,0,0xca9b68)
      face(g,plaque(...titles[id],id),xx,1.688,17.677,.721,1.13,pi)
      face(g,shadow,xx+.033,1.645,17.768,1.423,1.778,pi)
      face(g,glow,xx,2.193,17.672,2.18,1.941,pi,0,0,0x60513c)
      spot(g,xx,2.478,17.438,.069)
    }
    box(g,wood,s*1.526,1.288,17.139,1.001,2.584,.073,0,0,0,ash)
    box(side,0xebe8df,s*.988,1.286,-.002,.114,2.58,.149)
    box(side,0xafa998,s*.466,1.083,.042,.924,2.161,.095)
    box(side,0xf1efe8,s*.46,1.076,-.013,.908,2.129,.045)
    box(side,0x6c655b,s*.071,1.058,-.07,.076,.121,.077)
    box(side,0x665d55,s*.059,.99,-.087,.063,.019,.039)
    if(s<0)fern(g,s*2.233,16.879,.878)
    else ficus(g,3.128,16.955,.43)
  }
  box(side,0xd5d0c8,0,2.19,-.063,1.902,.076,.084)
  box(side,0xa09f98,.712,2.08,-.102,.301,.059,.133)
  box(side,0xece8df,0,2.403,-.185,.315,.261,.174)
  face(side,label('↖','#029776','white',1,.911),0,2.402,-.279,.236,.208,pi)
  face(side,glow,0,2.407,-.334,.903,.91,pi,0,0,0x238da9)
  box(g,0xefece5,0,1.328,17.54,2.147,2.661,.266)
  box(g,0x8d857a,0,.043,17.386,2.142,.08,.065)
  for(const s of sides){
    box(g,0x7b7570,.94*s,2.437,13.903,.018,.029,7.564)
    box(g,0xc3bdb2,s*1.094,1.295,10.091,.052,2.601,.112)
  }
}

function ceiling(g){
  // Flush lower soffits surrounding two large recessed ceiling panels.
  for(const s of sides){
    const x=s*3.963
    for(const z of [10.641,17.106])box(g,0xf2eee7,x,2.632,z,5.983,.211,1.402)
    for(const k of sides)box(g,shell,x+2.379*k,2.631,13.876,1.271,.207,5.124)
    box(g,shell,x,2.612,13.877,.103,.212,5.227)
    for(const z of [11.418,13.994,16.327]){
      for(const k of sides){
        const xx=x+2.09*k
        spot(g,xx,2.481,z,.066)
        box(g,0xdcd8d3,xx+.21*k,2.519,z-.107,.413,.038,.327)
        for(let j=0;j<14;j++)box(g,0x96938a,xx+.21*k,2.491,z-.257+.021*j,.347,.009,.009)
      }
      spot(g,x,2.491,z,.051)
    }
    box(g,0xf1eee7,s*.663,2.587,13.854,.274,.217,7.453)
    for(const z of [11.74,14.05,16.16]){
      box(g,0x8e8271,s*.282,2.702,z,.024,.033,2.342)
      pole(g,0xb0aba1,s*.281,2.607,z,.024,.19)
      pole(g,shell,s*.291,2.519,z,.058,.144,0,-s*.239)
      pole(g,lamp,s*.31,2.451,z,.044,.018,0,-s*.239)
    }
  }
  for(const z of [10.386,17.236])box(g,shell,0,2.579,z,1.622,.263,.913)
}
export function classroom(g){
  ceiling(g)
  backWall(g)
  for(const s of sides){
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){
      studyTable(g,s*(2.01+i*2.315),11.879+3.02*j)
    }
    ficus(g,s*6.228,10.513,.814)
    box(g,0x585752,s*6.747,.054,13.879,.051,.093,7.691)
    box(g,0xf1eee9,s*3.934,1.294,10.114,5.676,2.6,.073)
  }
  lectern(g)
  for(let j=0;j<3;j++){
    const a=j/3*pi*2
    rail(g,0x262727,[5.892+.457*Math.sin(a),.04,11.473+.449*Math.cos(a)],[5.892,1.554,11.473],.017)
    pole(g,rubber,5.892+.457*Math.sin(a),.02,11.473+.449*Math.cos(a),.023,.04)
  }
  pole(g,0x252424,5.892,1.548,11.473,.048,.101)
  pole(g,0x343334,5.892,1.582,11.473,.079,.028)
  rail(g,0x1c2021,[5.892,1.575,11.513],[6.134,1.496,11.561],.009)
  rail(g,0x272526,[6.028,1.529,11.542],[6.162,1.487,11.567],.016)
  ao(g,5.892,0,11.473,1.22,1.23)
  box(g,0x202124,5.892,1.652,11.473,.187,.132,.115)
  pole(g,0x302d2a,5.815,1.652,11.473,.051,.179,0,half)
  pole(g,0x18191c,5.722,1.652,11.473,.054,.027,0,half)
  pole(g,0x394858,5.708,1.652,11.473,.041,.003,0,half)
  box(g,0xeae8e3,6.713,1.451,12.896,.033,1.377,4.147)
  box(g,0xb0aba5,6.684,.775,12.897,.088,.039,4.143)
  for(const z of [11.674,11.826,12.02])rail(g,0x414346,[6.659,.808,z],[6.659,.808,z+.106],.011)
}
