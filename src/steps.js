import {box,art,rect,flat,group,metal,gold,rail,half,sides,span,marble,stone,face,glow} from './world.js'
export const studs=art(384,384,(c,w,h)=>{
  rect(c,'#eab52e',0,0,w,h)
  for(let j=0;j<5;j++)for(let i=0;i<5;i++){
    const x=(i+.5)*w/5,y=(j+.5)*h/5
    const g=c.createRadialGradient(x-6,y-8,1,x,y,26)
    for(const [u,v] of [[0,'#ffe37a'],[.46,'#f6c13a'],[.68,'#96601d'],[.97,'#eab52e']])g.addColorStop(u,v)
    rect(c,g,x-30,y-32,60,64)
  }
  rect(c,'#89652b',0,0,3,h);rect(c,'#956f29',0,0,w,3)
},false)
export const ribs=art(256,256,(c,w,h)=>{
  rect(c,'#dc9f26',0,0,w,h)
  for(let j=0;j<4;j++){
    const x=32+j*64
    rect(c,'#aa711d',x-16,0,34,h);rect(c,'#f5ba35',x-14,0,26,h);rect(c,'#ffd766',x-14,0,5,h)
  }
  rect(c,'#a77f2b',0,0,w,3)
},false)
export function tactile(g,x,y,z,x1,z1,width=.315,dots=false){
  const a=Math.atan2(x1-x,z1-z),d=Math.hypot(x-x1,z-z1),n=Math.max(1,Math.round(d/.32))
  for(let i=0;i<n;i++){
    const t=(i+.5)/n
    flat(g,dots?studs:ribs,x+(x1-x)*t,y+.018,z+(z1-z)*t,width,d/n,a)
  }
}
export function warning(g,x,y,z,w,ry=0){
  const n=Math.floor(w/.311)
  for(let i=0;i<n;i++)for(let j=0;j<2;j++){
    const u=(i-(n-1)*.5)*.313,v=(j-.5)*.313
    flat(g,studs,x+Math.cos(ry)*u+Math.sin(ry)*v,y+.021,z-Math.sin(ry)*u+Math.cos(ry)*v,.313,.313,ry)
  }
}
// The local flight always runs down +Z, with the start height at local zero.
export function flight(parent,x,y,z,ry,w,d,h,n,kind='station',tread=0x686b68){
  const g=group(parent,x,y,z,ry)
  const step=h/n,run=d/n,dir=Math.sign(h),inside=kind!=='station'&&kind!=='exit'
  const brass=kind==='brass', hand=brass?gold:metal
  const edge=inside?0x595145:kind==='exit'?0x857f76:0x383a39
  const margin=inside?.256:.08
  for(let i=0;i<n;i++){
    const a=i*run,b=(i+.5)*run,top=step*(i+(dir>0?1:0))
    box(g,inside?marble:stone,0,top-.13,b,w,.26,run+.001,0,0,0,tread)
    box(g,edge,0,top-.044,b-dir*(run*.5-.018),w,.088,.042)
    box(g,inside?0xc0a670:0xb3b7ab,0,top+.005,b-dir*(run*.5-.024),w-.04,.009,.042)
    if(!inside){
      for(let j=0;j<3;j++)box(g,0x313532,0,top+.004,b-dir*(run*.5-.061-j*.014),w-.14,.008,.007)
      if(i%4===2){
        for(const s of sides){
          box(g,0xe9c258,s*w*.29,top-.078,b-dir*(run*.5+.006),.085,.023,.012)
        }
      }
    }else{
      for(let j=0;j<2;j++)box(g,0x80705f,0,top+.002,b-dir*(run*.5-.05-j*.022),w-.43,.004,.011)
    }
    for(const s of sides)box(g,inside?0x463f36:0x838177,s*(w-margin)/2,top+.006,b,margin,.014,run)
  }
  span(g,0x8d8d83,[0,-.244,0],[0,h-.244,d],w,.19)
  for(const s of sides){
    const u=s*(w/2+.026)
    if(kind==='exit')span(g,0x4b463e,[u,.076,0],[u,h+.076,d],.179,.29)
    else{
      span(g,inside?0xbeb3a1:0xe5e2d8,[u,.289,0],[u,h+.289,d],.138,1.28)
      span(g,inside?0x8b775c:0x8a8a86,[u,.976,0],[u,h+.976,d],.19,.056)
    }
    for(const ht of inside?[.91]:[.69,.943]){
      const pos=u-.156*s
      rail(g,hand,[pos,ht,-.002],[pos,h+ht,d+.002],brass?.037:.03)
      rail(g,hand,[pos,ht,-.27],[pos,ht,0],brass?.037:.03)
      rail(g,hand,[pos,h+ht,d],[pos,h+ht,d+.27],brass?.037:.03)
      for(let j=0;j<=4;j++){
        const v=(j+.3)/4.6
        rail(g,hand,[pos,h*v+ht,d*v],[u,h*v+ht-.08,d*v],.014)
      }
    }
    if(inside)for(let i=0;i<3;i++){
      const t=(i+.5)/3
      box(g,0x73634d,u-s*.081,t*h+.34,t*d,.04,.18,.295)
      box(g,0xfff1ce,u-s*.104,t*h+.34,t*d,.009,.131,.254)
      face(g,glow,u-s*.114,t*h+.34,t*d,.8,.61,-s*half,0,0,0xe7b46e)
    }
  }
  return g
}
