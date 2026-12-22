import {T,group,put,box,steel,metal,tube,lamp,pole,art,rect,type,label,face,lit,glow,ao,flat,pi,half,rng,rail,span,glass,sides,stone,white,crop} from '../world.js'
import {finish} from '../surface.js'
export const tile=finish('tile'),wall=finish('panels'),slats=finish('ceil'),ribs=finish('rib')
export const blue='#123267',yellow='#ffcc29',ink='#201b14',cLine='#00ad84',fLine='#a56536'
const rand=rng(315)
export const colorF=0x985629,colorC=0x00b891
const litBlue=lit(.13,.73,1.83)
const colors=[cLine,fLine]
const whiteInk='#f5f7fe'
export function badge(c,x,y,size,id='C03'){
  const letter=id.charAt(0)
  c.fillStyle='white';c.beginPath();c.arc(x,y,size*.498,0,2*Math.PI);c.fill()
  c.lineWidth=size*.11;c.strokeStyle=colors[+(letter==='F')]
  c.beginPath();c.arc(x,y,size*.439,0,2*Math.PI);c.stroke()
  type(c,letter,x,y-(id.length>1?.151:0)*size,size*(id.length>1?.326:.56),ink,'center',750)
  if(id.length>1)type(c,id.slice(1),x,y+.152*size,size*.304,ink,'center',800)
}
const panelCache=new Map()
export function panel(jp,en='',arrow='',kind='yellow',ratio=6.4){
  const key=[jp,en,arrow,kind,ratio].join('|')
  if(panelCache.has(key))return panelCache.get(key)
  const mat=art(Math.min(1560,Math.round(186*ratio)),186,(c,w,h)=>{
    const gray=kind==='white'
    const fg=kind==='yellow'||gray?ink:whiteInk
    rect(c,gray?'#f4f5eb':kind==='yellow'?yellow:blue,0,0,w,h)
    let x=30
    if(arrow){
      type(c,arrow,89,92,143,fg,'center',850,146);x=188
    }
    if(kind==='C'||kind==='F'){
      badge(c,x+75,93,144,kind);x+=166
    }
    if(kind==='1'||kind==='2'||kind==='3'||kind==='4'){
      rect(c,'white',x-11,18,147,149);type(c,kind,x+63,96,144,'#182d4b','center',800)
      x+=175
    }
    type(c,jp,x,en?63:97,en?85:118,fg,'left',740,w-x-24)
    if(en)type(c,en,x+2,140,43,fg,'left',570,w-x-29)
  })
  mat.color.setRGB(1.29,1.24,1.17)
  panelCache.set(key,mat)
  return mat
}
export function sign(g,mat,x,z,ry,w,y=2.49,h=.497,roof=3.16,back=mat){
  const c=Math.cos(ry),s=Math.sin(ry)
  steel(g,0x969b9c,x,y,z,w+.07,h+.059,.16,ry)
  face(g,mat,x+s*.082,y,z+c*.082,w,h,ry)
  if(back)face(g,back,x-s*.082,y,z-c*.082,w,h,ry+pi)
  if(roof>y+h*.5)for(let side of sides)pole(g,metal,x+c*side*w*.32,(y+roof)/2,z-s*side*w*.32,.016,roof-y)
}
export function floor(g,xa,xb,za,zb,tint=0xc5c3b8,h=0){
  box(g,stone,(xa+xb)/2,h-.129,(za+zb)/2,xb-xa,.258,zb-za,0,0,0,tint)
}
export function strip(g,x,y,z,w,d){
  box(g,0x8c8a82,x,y+.029,z,w+.06,.097,d+.051)
  box(g,lamp,x,y-.018,z,w,.027,d)
  flat(g,glow,x,y-.042,z,w*1.23+.74,d*1.23+.74,0,0x747473)
}
export function ceiling(g,xa,xb,za,zb,h=3.12,along=true,spacing=3.61){
  const x=(xa+xb)/2,z=(za+zb)/2
  box(g,slats,x,h+.091,z,xb-xa,.182,zb-za,0,0,0,0xe4e1d3)
  if(!spacing)return
  const len=along?xb-xa:zb-za
  const rows=Math.max(1,Math.round((along?zb-za:xb-xa)/spacing)),n=Math.ceil(len/3.59)
  for(let r=0;r<rows;r++)for(let i=0;i<n;i++){
    const u=(i+.5)*len/n,v=(r+.5)*(along?zb-za:xb-xa)/rows
    const k=len/n*(spacing>3.5?.83:.946)
    strip(g,xa+(along?u:v),h-.04,za+(along?v:u),along?k:.149,along?.149:k)
    if((r+3*i)%7===3){
      const a=xa+(along?u:v)+.6,b=za+(along?v:u)+.6
      box(g,0x665f56,a,h-.013,b,.372,.042,.589)
      for(let j=-3;j<4;j++)box(g,0xb9b7ab,a,h-.044,b+.08*j,.38,.02,.04)
    }
  }
}
export function lining(g,x1,z1,x2,z2,h=3.14,tint=0xdbd5c6,m=wall){
  const x=(x1+x2)/2,z=(z1+z2)/2,d=Math.hypot(x2-x1,z2-z1)
  const a=Math.atan2(x2-x1,z2-z1)
  box(g,m,x,h/2,z,.19,h,d+.06,a,0,0,tint)
  box(g,0x494542,x,.069,z,.23,.138,d+.064,a)
  ao(g,x,0,z,.92,d*1.64,a)
}
export function col(g,x,z,h=3.15,r=.414,round=true,tint=0xeee7d9){
  if(round){
    pole(g,0x5d5b55,x,.067,z,r+.054,.134)
    pole(g,tint,x,h/2+.05,z,r,h-.1)
    pole(g,metal,x,h-.065,z,r+.021,.131)
  }else{
    box(g,tint,x,h*.5,z,r*2,h,r*2)
    box(g,0x4f5051,x,.068,z,r*2+.041,.133,r*2+.041)
  }
  ao(g,x,0,z,r*6.63,r*6.63)
}
const postFace=art(421,960,(c,w,h)=>{
  rect(c,yellow,0,0,w,h)
  type(c,'↑',w*.5,113,220,ink);type(c,'代々木公園',w*.5,286,70,ink)
  type(c,'方面改札',w*.5,369,71,ink)
  type(c,'Yoyogi Park District Gate',w*.5,443,31,ink)
  type(c,'出口',78,592,44,ink);type(c,'Exit',82,636,27,ink)
  type(c,'1–3',268,601,127,ink,'center',800,201)
  rect(c,'#fff',37,752,83,83);c.strokeStyle='#91b726';c.lineWidth=8;c.strokeRect(37,752,83,83)
  type(c,'JY',78,798,53,ink);type(c,'JR山手線',250,786,43,ink);type(c,'JR Yamanote Line',250,832,24,ink)
})
export function guidePost(g,x,z,ry=half,r=.415){
  col(g,x,z,3.15,r)
  face(g,postFace,x+Math.sin(ry)*(r+.019),1.56,z+Math.cos(ry)*(r+.019),.71,1.573,ry)
}
export function poster(g,id,x,z,ry,y=1.58,w=1.25,h=.943){
  const m=crop(id>=4?'campaign':'posters',(id%2)/2,(Math.floor(id/2)%2)/2,.5,.5,.96)
  steel(g,0x969385,x,y,z,w+.073,h+.077,.054,ry)
  face(g,m,x+Math.sin(ry)*.032,y,z+Math.cos(ry)*.032,w,h,ry)
}
export function elevator(g,x,z,ry){
  const b=group(g,x,0,z,ry)
  box(b,wall,0,1.56,-1.64,3.12,3.12,3.26,0,0,0,0xece8db)
  steel(b,0x6c6f70,0,1.123,0,1.81,2.26,.17)
  for(const s of sides){
    steel(b,0xc8c2b7,s*.398,1.07,.086,.781,2.14,.067)
    box(b,0x554d42,s*.4,1.29,.129,.294,1.26,.031)
    face(b,glass,s*.398,1.31,.153,.29,1.22)
  }
  face(b,label('↕　エレベーター  Elevator',blue,'white',7,.61),0,2.528,.054,1.77,.248)
  steel(b,0x666354,1.057,1.11,.074,.229,.462,.12)
  pole(b,litBlue,1.055,1.13,.138,.05,.019,half)
  face(b,label('B4','#181e27','#ffb56b',1,.8),0,2.2,.111,.166,.159)
  ao(b,0,0,0,3.84,1.22)
}
export function gateBank(g,x,z,ry,lanes=7,start=-3,open=true){
  const part=group(g,x,0,z,ry),gates=[]
  for(let k=start;k<=start+lanes;k++){
    const u=(k-.5)*1.13
    const pink=k%3!==0
    const color=pink?0xb84370:0x3a8992
    steel(part,0xa9abad,u,.404,0,.336,.808,1.886)
    steel(part,0x393d42,u,.063,0,.36,.126,2.014)
    box(part,0x212d31,u,.864,0,.355,.146,1.864)
    for(const d of sides){
      box(part,color,u+d*.173,.786,0,.023,.157,1.84)
      steel(part,0x424749,u,.626,d*.963,.341,.424,.21)
      box(part,color,u,.806,d*.951,.353,.212,.241,0,d*.18)
      box(part,0x2a3745,u,.881,d*.814,.26,.165,.329,0,d*.23)
      pole(part,litBlue,u,.961,d*.818,.108,.02,d*.23)
      pole(part,lit(0x284073),u,.975,d*.814,.084,.014,d*.23)
      flat(part,label('IC',null,'white',1,.82),u,1.01,d*.812,.105,.097,d>0?0:pi)
      const right=k===0||k===-1||k===1
      face(part,label(right?'↑':'━','#142129',right?'#abff62':'#ff5036',1,.89),u,.627,d*1.076,.24,.236,d>0?0:pi)
      face(part,label(k===0?'IC':'きっぷ',pink?'#a63365':'#246667','#fff',2.04,.589),u,.302,d*.951,.257,.126,d>0?0:pi)
    }
    ao(part,u,0,0,.967,3.76)
    if(k<start+lanes){
      for(const s of sides){
        const flap=group(part,u+.562+s*.382,0,-.315,0)
        box(flap,0x88384c,-s*.185,.557,0,.377,.492,.035)
        if(open&&k===0)gates.push([flap,s])
        else if(k===0||k===1)flap.rotation.y=s*1.532
      }
    }
  }
  return w=>{for(const [leaf,d] of gates)leaf.rotation.y=d*1.535*w.gate}
}
// A single continuous inclined band carries the yellow tread edges. Both
// flat ends extend beyond the fixed handrails to make stepping off visible.
export function escalator(g,x,y,z,ry,d,h,up=true){
  const e=group(g,x,y,z,ry),len=Math.hypot(d,h),n=Math.round(len/.419)
  span(e,0x3c3d3e,[0,-.173,0],[0,h-.173,d],1.279,.29)
  const t=new T.BoxGeometry(1,.21,d/n+.004)
  const steps=new T.InstancedMesh(t,finish(),n)
  const edges=new T.InstancedMesh(new T.BoxGeometry(.944,.024,.034),finish(),n)
  const dummy=new T.Matrix4()
  for(let i=0;i<n;i++){
    steps.setColorAt(i,new T.Color(0x595954))
    edges.setColorAt(i,new T.Color(0xf2bd3a))
  }
  e.add(steps,edges)
  const update=time=>{
    const phase=(time*.53*n/len*(up?1:-1)%1+1)%1
    for(let j=0;j<n;j++){
      const t=(j+phase)/n
      steps.setMatrixAt(j,dummy.makeTranslation(0,h*t-.028,d*t))
      edges.setMatrixAt(j,dummy.makeTranslation(0,h*t+.084,d*t-d/n*.463))
    }
    steps.instanceMatrix.needsUpdate=edges.instanceMatrix.needsUpdate=true
  }
  update(0)
  for(const s of sides){
    const u=s*.607
    span(e,metal,[u,.348,0],[u,h+.348,d],.178,1.094)
    span(e,glass,[u,.618,0],[u,h+.618,d],.179,.469)
    span(e,0x202224,[u,.994,0],[u,h+.994,d],.142,.096)
    span(e,0xf2c14e,[s*.464,.08,0],[s*.464,h+.08,d],.03,.019)
    for(const k of [0,1]){
      const a=k*2-1,v=k*d,b=k*h
      steel(e,0xa0a1a1,u,b+.45,v+a*.443,.183,.918,.919)
      box(e,0x202225,u,b+.949,v+a*.461,.142,.088,.943)
      pole(e,0x242526,u,b+.732,v+a*.89,.249,.139,0,half)
      pole(e,metal,u,b+.732,v+a*.89,.207,.172,0,half)
      face(e,label(up===!k?'↑':'━','#10211e',up===!k?'#8cff7f':'#ff5938',1,.861),u,b+.412,v+a*.933,.14,.141,k?0:pi)
      if(s<0)steel(e,0x928f83,0,b+.007,v+a*.476,1.161,.023,.949)
    }
  }
  return update
}

// Build sloped tunnels in local coordinates so wall tiling, fluorescent
// lights and handrails line up with the actual step sequence at each rise.
export function tunnel(g,rows,ry,width,opt={}){
  const {ceiling:head=3.114,shift=0,material=tile,color=0xe6dcc6}=opt
  const [_,sx,sz,sy]=rows[0]
  const e=group(g,sx,sy,sz,ry)
  const gaps=[]
  for(let j=0;j<rows.length-1;j++){
    const [,x1,z1,y1]=rows[j], [,x2,z2,y2]=rows[j+1]
    const y=y1-sy,z=Math.hypot(x1-sx,z1-sz),d=Math.hypot(x2-x1,z2-z1),h=y2-y1
    if(!h){
      box(e,stone,shift,y-.11,z+d*.5,width,.222,d,0,0,0,0xaba99f)
      for(const s of sides)for(const a of [.69,.943])
        rail(e,metal,[shift+s*(width/2-.179),y+a,z],[shift+s*(width/2-.179),y+a,z+d],.03)
      gaps.push([z,y,d])
    }
    const slope=-Math.atan2(h,d),length=Math.hypot(h,d)
    const cy=y+h*.5,cz=z+d*.5
    box(e,slats,shift,cy+head+.091,cz,width+.108,.188,length+.334,0,slope,0,0xe5dfd2)
    // Keep the wall ends plumb at the bottom landing. Rotating a whole slab
    // here produces a triangular protrusion in the connecting hall.
    const sidePanel=new T.BoxGeometry(.173,head+.49,d+.006)
    sidePanel.applyMatrix4(new T.Matrix4().makeShear(0,0,0,0,0,h/d))
    for(const s of sides){
      const u=shift+s*(width/2+.068)
      put(sidePanel,material,u,cy+head*.5,cz,1,1,1,0,0,0,e,color)
      const p=u-s*.224
      span(e,0x6f6e6a,[p,y+head-.253,z],[p,y+h+head-.253,z+d],.149,.088)
      span(e,lamp,[p,y+head-.301,z],[p,y+h+head-.301,z+d],.09,.05)
      if(h>.01&&s>0){
        const n=Math.max(1,Math.round(d/3.82))
        for(let k=0;k<n;k++){
          const f=(k+.5)/n
          box(e,tube,shift,y+h*f+head-.064,z+d*f,.117,.037,1.25,0,slope)
        }
      }
    }
  }
  return {e,gaps}
}
export function vending(g,x,z,ry=0){
  const e=group(g,x,0,z,ry)
  box(e,0xcfdddf,0,.952,-.37,1.21,1.88,.753)
  box(e,lit(1.12,1.23,1.36),0,1.45,.004,1.12,.824,.06)
  for(let i=0;i<3;i++){
    for(let j=0;j<10;j++){
      const c=[0xe67129,0x8ab634,0x2871be,0xeed2a8,0xfcbd37,0xb53636][Math.floor(rand(0,6))]
      const p=-.493+j*.109
      pole(e,c,p,1.21+i*.255,.083,.038,.15)
      pole(e,white,p,1.303+i*.255,.081,.021,.038)
    }
    box(e,0x426f8a,0,1.096+i*.255,.074,1.095,.051,.113)
  }
  box(e,0x19303e,0,.31,.032,.87,.17,.036)
  box(e,0x19303e,.298,.838,.043,.392,.23,.042)
  face(e,label('IC',blue,'white',1.5),.309,.84,.076,.198,.12)
  ao(e,0,0,0,2,1.29)
}
