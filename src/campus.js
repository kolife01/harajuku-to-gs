import {Reflector} from 'three/addons/objects/Reflector.js'
import {T,zones,group,put,box,steel,metal,wood,glass,gold,marble,dark,stone,pole,rail,span,ball,face,flat,art,label,lit,warm,tube,rect,type,ao,glow,rnd,pick,half,pi,tau,sides,white,spot,crop} from './world.js'
import {base as B,street as Y,clamp} from './route.js'
import {emergency} from './signs.js'
import {junction} from './olympia.js'
import {makeStudio} from './studio.js'
import {flight} from './steps.js'
const limestone=0xe5d8c6,frame=0x958c79,cream=0xe4ded3,ink=0x20211f,oak=0xae845c
const granite=0x453b36
function floor(g,x,y,z,w,d,tint=0xd9c7ad,mat=marble){
  box(g,mat,x,y-.089,z,w,.178,d,0,0,0,tint)
}
function plant(g,x,y,z,size){
  const pot=new T.CylinderGeometry(.168,.118,.272,22)
  put(pot,pick([0x463d34,0x997961,0x554d44]),x,y+size*.136,z,size,size,size,0,0,0,g)
  pole(g,0x27251d,x,y+.27*size,z,.162*size,.02)
  ao(g,x,y,z,size*.79,size*.8)
  for(let i=0;i<25;i++){
    const a=i*2.41,len=size*rnd(.215,.809),r=rnd(.057,.356)*size,xx=x+r*Math.sin(a),zz=z+r*Math.cos(a)
    const col=pick([0x326044,0x335333,0x27482a,0x536738,0x597542,0x39542d])
    rail(g,0x39442b,[x,y+.244*size,z],[xx,y+len+.225*size,zz],.004)
    ball(g,col,xx,y+len+.25*size,zz,.061*size,len*.363,.014*size,a,rnd(.04,1.025))
  }
}
const glowLogo=junction(true)
function vestibule(g){
  floor(g,50.512,Y,102.5,4.976,5,0xb8a588)
  box(g,cream,50.5,Y+2.922,102.513,5.05,.215,5.058)
  box(g,cream,48.049,Y+1.432,102.51,.162,2.874,5.04)
  box(g,cream,52.96,Y+1.432,101.14,.142,2.874,2.28)
  box(g,cream,52.96,Y+2.612,103.54,.14,.604,3.111)
  for(const s of sides){
    const x=50.5+s*1.419
    for(let i=0;i<5;i++){
      const z=100.436+.936*i
      flat(g,granite,x,Y+.007,z,.368,.772)
      flat(g,granite,x+s*.241,Y+.009,z-.287,.271,.198)
      flat(g,granite,x-s*.237,Y+.009,z+.289,.268,.196)
    }
    for(let z of [100.81,102.61,104.392])spot(g,50.5+s*1.621,Y+2.79,z,.073)
    box(g,metal,50.5+s*2.276,Y+1.376,104.861,.058,2.752,.098)
  }
  for(let z=100.4;z<104.7;z+=1.07)box(g,0xb1a18e,48.143,Y+1.416,z,.019,2.822,.012)
  box(g,metal,50.5,Y+1.418,104.984,5.045,2.834,.165)
  box(g,0x191a1b,50.5,Y+1.442,104.88,4.462,2.392,.062)
  face(g,glowLogo,50.5,Y+1.539,104.83,2.859,1.596,pi)
  face(g,glow,50.5,Y+1.539,104.816,4.619,2.915,pi,0,0,0x6f7179)
  flat(g,glow,50.5,Y+.019,104.072,4.75,2.061,0,0xf0c393)
  face(g,label('←　011　G’s',null,'#eee2c4',6,.49),51.97,Y+.59,104.833,1.096,.205,pi)
  emergency(g,50.5,Y+2.559,104.741)
  box(g,0x3d3b37,48.163,Y+1.227,103.277,.073,2.463,1.776)
  box(g,wood,48.209,Y+1.213,103.277,.056,2.425,1.585,0,0,0,0x534842)
  face(g,label('JUNCTION harajuku',null,'#e5dfd7',7.9,.59),48.247,Y+1.561,103.277,1.176,.145,half)
  plant(g,48.648,Y,101.383,1.683)
}
const lattice=art(512,1024,(c,w,h)=>{
  rect(c,'#fff2cf',0,0,w,h)
  c.strokeStyle='#a27d50';c.lineWidth=7
  for(let y=-64;y<h+64;y+=88)for(let x=-52;x<w+52;x+=102){
    const a=x+(Math.round((y+64)/88)%2)*51
    c.beginPath();c.moveTo(a-51,y);c.lineTo(a+51,y);c.lineTo(a,y+88);c.closePath();c.stroke()
    c.beginPath();c.moveTo(a-11,y);c.lineTo(a+18,y+56);c.lineTo(a-42,y+56);c.stroke()
  }
})
lattice.color.setRGB(1.79,1.61,1.31)
function switchback(g,last,mirror){
  const x=last?48.3:53,y=last?0:Y,z=last?123.45:103.25
  const d=last?2.9:3.4,yy=last?B:0,mid=(y+yy)/2
  const w=last?2.43:2.41,mat=last?'brass':'old'
  const t=x+3.3,edge=x+5.991
  const stepTint=last?0xe5d2b8:0xc9b294
  flight(g,x,y,z,half,w,3.3,mid-y,11,mat,stepTint)
  flight(g,t,mid,z+d,-half,w,3.3,yy-mid,11,mat,stepTint)
  floor(g,t+1.331,mid,z+d/2,2.662,d+w+.248,stepTint)
  for(const s of sides){
    flat(g,granite,t+1.319,mid+.005,z+d*.5+s*((d+w)*.5-.156),2.69,.311)
  }
  flat(g,granite,edge-.211,mid+.006,z+d/2,.334,d+w+.019)
  const creamTint=last?0xf1e6d5:0xd6c6b0
  const h=y+2.836-yy,cY=yy+h/2
  for(const s of sides){
    const zz=z+d/2+s*((w+d)/2+.155)
    box(g,creamTint,t-.313,cY,zz,6.32,h,.171)
    for(let k=0;k<8;k++)box(g,0xb2a28e,t-.313,yy+.277+k*.856,zz-s*.09,6.231,.009,.017)
    for(let k=0;k<4;k++)box(g,0xa08d78,x+1.507*k,cY,zz-s*.093,.014,h,.02)
  }
  box(g,creamTint,edge,cY,z+d/2,.218,h,d+w+.395)
  box(g,creamTint,t-.371,y+2.874,z+d/2,6.313,.157,d+w+.702)
  for(let k=0;k<3;k++)for(const a of [z,z+d]){
    spot(g,x+.524+k*2.14,y+2.774,a,.091)
  }
  box(g,creamTint,x+1.674,mid+.45,z+d/2,3.413,y-yy+1.1,d-w-.036)
  // Fill the riser between the lower foyer ceiling and the stair enclosure.
  const soffit=last?2.812:2.846
  box(g,creamTint,x+.03,yy+soffit+(h-soffit)/2,z+d,.148,h-soffit+.086,d+.253)
  box(g,creamTint,x+.026,yy+1.411,z+d+w*.5+.241,.155,2.885,.524)
  box(g,creamTint,x+.026,yy+1.407,z+d-w*.5-.243,.155,2.897,.526)
  box(g,creamTint,x+.043,y+2.708,z,.188,.305,w+.716)
  for(const s of sides)box(g,frame,x+.012,y+1.284,z+s*(w/2-.078),.183,2.576,.102)
  box(g,frame,x+.012,y+2.521,z,.183,.11,w)
  const cap=last?gold:metal
  box(g,cap,x+1.65,y+1.015,z+d/2,3.338,.066,d-w+.067)
  pole(g,cap,x+.137,y+1.925,z+d/2,.137,2.033)
  for(const zz of [z-.933,z+d+.916]){
    rail(g,cap,[t,mid+.917,zz],[t+2.281,mid+.917,zz],.037)
    for(let j=0;j<3;j++)pole(g,cap,t+.19+.968*j,mid+.444,zz,.018,.932)
  }
  box(g,0x877960,edge-.15,mid+.12,z+d/2,.067,.24,d+w+.365)
  if(!last){
    for(const k of [0,1]){
      const a=z+2.932+k*1.274
      box(g,frame,edge-.129,mid+2.147,a,.11,4.096,1.283)
      face(g,lattice,edge-.198,mid+2.147,a,1.172,3.971,-half)
      face(g,glow,edge-.205,mid+1.992,a,3.9,6.1,-half,0,0,0x9b7444)
      rail(g,metal,[edge-.355,mid+.843,a-.627],[edge-.355,mid+.843,a+.638],.031)
    }
    flat(g,glow,edge-1.18,mid+.028,z+2.88,3.91,5.15,0,0xe4b582)
  }else{
    const mz=z+1.23,my=mid+2.106
    for(const s of sides){
      box(g,gold,edge-.167,my,mz+1.362*s,.19,3.185,.146)
      box(g,gold,edge-.167,my+s*1.556,mz,.19,.16,2.842)
      box(g,0xc3a57f,edge-.264,my,mz+1.362*s,.041,3.197,.036)
      box(g,0xc3a57f,edge-.264,my+s*1.553,mz,.041,.033,2.842)
    }
    if(mirror){
      const panel=new Reflector(new T.PlaneGeometry(2.651,2.986),{textureWidth:448,textureHeight:512,clipBias:.0004,multisample:0,color:0xafa99c})
      panel.rotation.y=-half;panel.position.set(edge-.145,my,mz)
      panel.name='Landing mirror'
      g.add(panel)
    }else face(g,glass,edge-.145,my,mz,2.645,3.003,-half)
    box(g,wood,edge-.436,mid+.457,z-.763,.146,.914,.471,0,0,0,oak)
    face(g,label('G’s　↘','#b8996a','#211f17',2.34),edge-.519,mid+.783,z-.765,.436,.194,-half)
  }
}
function intercom(g){
  floor(g,51,0,106.65,4.01,3.864,0x544b43)
  box(g,cream,51,2.947,106.65,4.012,.282,3.869)
  box(g,cream,51,1.441,104.747,4.021,2.913,.159)
  box(g,cream,51,1.451,108.541,4.023,2.932,.158)
  for(const s of sides){
    box(g,0xe0d2c2,49,1.421,106.65+s*1.356,.178,2.842,1.374)
    box(g,metal,49.018,1.19,106.65+s*.746,.208,2.383,.149)
    steel(g,0x9a978d,50.998,.094,106.65+s*1.782,3.919,.183,.037)
    spot(g,50.18,2.761,106.65+s*.962)
  }
  box(g,cream,49,2.591,106.65,.176,.54,1.554)
  box(g,metal,49.021,2.263,106.65,.244,.227,1.532)
  box(g,0x222221,49.167,2.265,106.65,.056,.051,.294)
  const door=group(g,49,0,106.65)
  for(const s of sides){
    box(door,metal,.053,1.097,s*.656,.083,2.191,.084)
    box(door,metal,.053,1.092+s*1.04,0,.083,.121,1.366)
  }
  box(door,metal,.053,1.023,0,.083,.117,1.366)
  face(door,glass,.03,1.095,0,1.325,2.138,half)
  const logotype=label('JUNCTION harajuku',null,'#24201d',7.1,.67,520)
  face(door,logotype,.092,1.438,0,.907,.138,half)
  flat(g,0x252426,49.678,.011,106.65,1.31,1.493)
  flat(g,0x252426,48.259,.011,106.65,1.39,1.532)
  const plaque=art(512,746,(c,w,h)=>{
    rect(c,'#92918a',0,0,w,h)
    type(c,'1F',26,41,41,'#20221e','left')
    for(let j=0;j<5;j++)for(let i=0;i<2;i++){
      const x=25+i*239,y=80+j*87
      type(c,String(j*2+i+1).padStart(3,'0'),x,y,29,'#26241f','left')
      rect(c,'#242522',x,y+17,211,42)
    }
    type(c,'B1F    011',26,534,37,'#141612','left')
    rect(c,'#212120',61,567,384,80)
    type(c,'G’s ACADEMY',256,609,37,'#fff')
    type(c,'J U N C T I O N',256,696,35)
  })
  box(g,0x736c5e,49.108,2.025,107.759,.067,.589,.414)
  face(g,plaque,49.147,2.025,107.76,.382,.552,half)
  box(g,metal,49.12,1.43,107.759,.068,.438,.263)
  box(g,0x252529,49.161,1.43,107.759,.032,.387,.207)
  pole(g,0x2e3944,49.193,1.546,107.764,.033,.036,0,half)
  pole(g,lit(0xff613b),49.197,1.562,107.832,.008,.04,0,half)
  const keymat=art(144,206,(c,w,h)=>{
    rect(c,'#0c1a33',0,0,w,h)
    for(let k=0;k<12;k++){
      const x=4+46*(k%3),y=6+49*Math.floor(k/3)
      rect(c,'#355d9f',x,y,42,44)
      type(c,'123456789＊0＃'[k],x+21,y+22,25,'#d3e6ff')
    }
  })
  keymat.color.setScalar(1.84)
  face(g,keymat,49.189,1.374,107.76,.146,.199,half)
  box(g,0xc6c2bb,49.129,1.081,107.752,.085,.159,.197)
  box(g,0x353637,49.175,1.082,107.752,.012,.083,.124)
  box(g,lit(0x68ffa8),49.177,1.136,107.757,.018,.014,.046)
  const digits=['0','01','011'].map(value=>{
    const led=label(value,'#151a25','#58ddff',2,.82,600)
    const pressed=group(g)
    face(pressed,led,49.194,1.496,107.76,.143,.048,half)
    return pressed
  })
  return w=>{
    door.position.z=106.65-1.371*w.door
    const key=w.admitted?2:w.onCall?Math.min(2,Math.floor(w.callTime/.56)):-1
    for(let i=0;i<3;i++)digits[i].visible=i===key
  }
}
function passage(g){
  floor(g,44.347,0,106.665,9.276,5.35,0xe6e0d7)
  box(g,cream,44.347,2.859,106.665,9.281,.133,5.663)
  box(g,cream,39.76,1.394,106.665,.142,2.805,5.432)
  box(g,cream,44.37,1.394,104.01,9.271,2.805,.164)
  for(let x of [41.104,43.975,46.813])for(const z of [105.16,107.879])spot(g,x,2.76,z)
  for(let j=0;j<5;j++){
    const x=40.386+j*1.009
    box(g,0x959c91,x,1.389,104.221,.062,2.766,.089)
    face(g,crop('shops',.476,.68,.134,.306,.68),x+.512,1.474,104.13,.997,2.504)
    face(g,glass,x+.505,1.47,104.231,.981,2.477)
  }
  plant(g,42.514,0,106.853,2.082);plant(g,47.973,0,104.751,1.335)
  for(const x of [40.941,42.069]){
    box(g,0x3b3b38,x,.33,108.345,1.018,.593,.851)
    box(g,0x3f3e3b,x,.669,108.722,1.038,.615,.14)
    ao(g,x,0,108.345,2.1,1.56)
  }
  box(g,cream,41.754,1.403,109.282,4.014,2.803,.131)
  box(g,cream,47.834,1.403,109.282,2.319,2.803,.131)
  floor(g,45.116,0,118.827,3.278,18.975,0xe6dfd4)
  box(g,0xefe9dc,45.101,2.823,119,3.487,.178,19.702)
  box(g,cream,43.388,1.37,118.704,.223,2.74,19.001)
  box(g,cream,46.827,1.37,116.032,.18,2.74,13.392)
  box(g,cream,46.827,1.37,126.148,.18,2.74,4.062)
  box(g,cream,45.124,1.37,128.201,3.511,2.74,.185)
  for(const s of sides){
    const x=45.114+1.573*s
    box(g,0xa1a296,x,.47,115.962,.076,.939,13.255)
    box(g,0x8d8b81,x,.164,115.962,.094,.322,13.255)
    box(g,warm,x-.111*s,2.656,118.842,.091,.068,18.87)
  }
  for(let k=0;k<7;k++){
    const z=110.681+k*2.631
    box(g,0xa39b89,43.58,1.208,z,.157,2.383,2.597)
    box(g,wood,43.694,1.203,z-.629,.116,2.354,1.024,0,0,0,oak)
    box(g,0x58635f,43.683,1.474,z+.578,.07,1.774,1.21)
    face(g,glass,43.724,1.468,z+.575,1.19,1.73,half)
    face(g,label('OFFICE　0'+(10-k).toString().padStart(2,'0'),null,'#342821',5.3,.61),43.769,1.584,z-.617,.474,.09,half)
    box(g,metal,43.808,.976,z-.925,.111,.041,.22)
    spot(g,45.113,2.711,z,.063)
    if(k<4)postcard(g,46.625,1.531,z+.546,k)
  }
  for(const z of [113.747,120.337,125.819]){
    emergency(g,45.08,2.458,z)
    pole(g,0x77756a,45.08,2.657,z,.009,.233)
  }
  plant(g,44.178,0,115.895,1.36);plant(g,45.107,0,127.372,1.588)
  face(g,label('←　011 ｜ G’s',null,'#292d2b',5.73,.51),45.529,1.764,128.079,1.726,.321,pi)
  box(g,0x7f7e75,46.76,2.465,123.45,.175,.611,1.4)
  face(g,label('011　 G’s ACADEMY','#222625','#efeddf',6,.56),46.652,2.367,123.443,1.147,.185,-half)
}
function postcard(g,x,y,z,i){
  box(g,0xe7e7df,x,y,z,.051,.977,.996)
  face(g,crop('posters',.5*(i%2),.5*(i>>1),.5,.5,.68),x-.027,y,z,.876,.856,-half)
}
function pantry(g){
  floor(g,47.455,0,123.454,1.689,2.891)
  box(g,cream,47.573,2.757,123.454,1.766,.158,2.939)
  for(let s of sides){
    box(g,cream,47.478,1.371,123.452+s*1.338,1.758,2.768,.167)
    box(g,frame,46.71,1.131,123.45+s*.641,.209,2.262,.081)
  }
  box(g,frame,46.71,2.218,123.45,.209,.084,1.32)
  const d=group(g,46.75,0,124.047)
  for(let s of sides)box(d,frame,0,1.081,-.596+s*.528,.084,2.159,.116)
  box(d,frame,0,.352,-.598,.083,.704,1.122)
  box(d,frame,0,2.103,-.598,.083,.125,1.122)
  box(d,metal,-.113,.932,-1,.117,.036,.246)
  face(d,glass,0,1.342,-.594,.949,1.335,-half)
  const mesh=art(512,676,(c,w,h)=>{
    c.strokeStyle='#807d72';c.lineWidth=1.41
    for(let j=-16;j<15;j++){
      c.beginPath();c.moveTo(j*52,0);c.lineTo(704+j*52,h);c.stroke()
      c.beginPath();c.moveTo(j*52,0);c.lineTo(j*52-704,h);c.stroke()
    }
    type(c,'P A N T R Y',256,274,33,'#181511')
    rect(c,'#24221b',121,312,271,4)
    type(c,'G’s ACADEMY',256,361,41,'#181511')
  })
  face(d,mesh,-.042,1.337,-.59,.913,1.334,-half)
  face(g,label('←　011',null,'#292825',3.2,.61),46.674,1.522,122.154,.85,.229,-half)
  return state=>{d.rotation.y=-half*state.pantry}
}
const neon=(t,w=5.8)=>{
  const m=art(1280,Math.round(1280/w),(c,w,h)=>{
    c.fillStyle='#ddf6ff';c.textBaseline='middle';c.textAlign='center'
    c.shadowBlur=h*.061;c.shadowColor='#46d1ff'
    c.font='bold '+Math.round(h*.79)+'px Georgia,serif'
    c.fillText(t,w/2,h*.52,w*.981)
  })
  m.color.setRGB(1.64,3.513,4.861)
  return m
}
const brand=neon('G’s ACADEMY',7.34),tokyo=neon('TOKYO',4)
export function makeCampus(mirrors){
  const g=zones.hall,h=zones.base
  vestibule(g);switchback(g,false,false)
  const entry=intercom(g)
  passage(g)
  const door=pantry(h)
  switchback(h,true,mirrors)
  makeStudio(zones.school,plant,brand,tokyo)
  return state=>{entry(state);door(state)}
}
