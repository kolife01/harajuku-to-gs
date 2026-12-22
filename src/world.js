import * as T from 'three'
import {finish,metal,images} from './surface.js'
export {metal,wood,gold,stone,pavers,marble,dark,glass} from './surface.js'
export {T}
export const pi=Math.PI,half=pi/2,tau=pi*2,sides=[-1,1]
export const V=(x,y,z)=>new T.Vector3(x,y,z)
export const world=new T.Scene()
export function group(parent=world,x=0,y=0,z=0,ry=0){
  const g=new T.Group()
  g.position.set(x,y,z);g.rotation.y=ry
  parent.add(g)
  return g
}
export const zones=Object.fromEntries(['rail','rail2','line','deck','station','plaza','road','shell','hall','base','school','cLine','cUp','fLine','fLink','mHall','mStairs','exit'].map(k=>[k,group()]))
export const white=0xf6f2e9, charcoal=0x22282d, zinc=0x929c9e
export function rng(seed){return (a=0,b=1)=>a+(b-a)*((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)}
export const rnd=rng(1919)
export const pick=a=>a[Math.floor(rnd()*a.length)]
export const lit=(r,g,b)=>new T.MeshBasicMaterial({color:g===undefined?r:new T.Color(r,g,b)})
export const tube=lit(1.47,1.5,1.46),lamp=lit(3.74,4.03,3.79),warm=lit(4.18,3.02,1.99),snow=lit(0xfffbec)
const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),cyl=new T.CylinderGeometry(1,1,1,12),sphere=new T.SphereGeometry(1,12,7)
const temp=new T.Object3D(),batches=new Map()
export function put(geo,m,x,y,z,w,h,d,rz,ry,rx,g,tint){
  const mat=m.isMaterial?m:finish()
  const key=g.id+'-'+geo.id+'-'+mat.id
  if(!batches.has(key))batches.set(key,{geo,mat,g,items:[]})
  temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz,'YXZ');temp.scale.set(w,h,d);temp.updateMatrix()
  batches.get(key).items.push([temp.matrix.clone(),new T.Color(tint??(m.isMaterial?0xffffff:m))])
}
export function flush(){
  for(const {geo,mat,g,items} of batches.values()){
    const mesh=new T.InstancedMesh(geo,mat,items.length)
    for(let i=0;i<items.length;i++){
      mesh.setMatrixAt(i,items[i][0])
      mesh.setColorAt(i,items[i][1])
    }
    mesh.receiveShadow=!mat.isMeshBasicMaterial
    mesh.castShadow=(!mat.isMeshBasicMaterial&&!mat.transparent&&!mat.userData.noCast)||!!mat.userData.casts
    mesh.renderOrder=mat.userData.order||0
    g.add(mesh)
  }
  batches.clear()
}
export const box=(g,m,x,y,z,w,h,d,ry=0,rx=0,rz=0,tint)=>put(cube,m,x,y,z,w,h,d,rz,ry,rx,g,tint)
export const steel=(g,tint,x,y,z,w,h,d,ry=0,rx=0,rz=0)=>box(g,metal,x,y,z,w,h,d,ry,rx,rz,tint)
export const pole=(g,m,x,y,z,r,h,rx=0,rz=0,tint)=>put(cyl,m,x,y,z,r,h,r,rz,0,rx,g,tint)
export const ball=(g,m,x,y,z,w,h,d,ry=0,rx=0,rz=0,tint)=>put(sphere,m,x,y,z,w,h,d,rz,ry,rx,g,tint)
export const face=(g,m,x,y,z,w,h,ry=0,rx=0,rz=0,tint)=>put(plane,m,x,y,z,w,h,1,rz,ry,rx,g,tint)
export const flat=(g,m,x,y,z,w,d,ry=0,tint)=>face(g,m,x,y,z,w,d,ry,-half,0,tint)
export function span(g,m,[x,y,z],[a,b,c],w,d=w,round=false,tint){
  const u=a-x,v=b-y,t=c-z
  put(round?cyl:cube,m,(a+x)/2,(b+y)/2,(c+z)/2,w,Math.hypot(u,v,t),d,0,Math.atan2(u,t),Math.atan2(Math.hypot(u,t),v),g,tint)
}
export const rail=(g,m,a,b,r,tint)=>span(g,m,a,b,r,r,true,tint)
export function canvas(w,h,draw){
  const el=document.createElement('canvas');el.width=w;el.height=h
  const c=el.getContext('2d');draw(c,w,h)
  const map=new T.CanvasTexture(el)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  return map
}
export function art(w,h,draw,light=true){
  const p={map:canvas(w,h,draw),alphaTest:.28}
  return light?new T.MeshBasicMaterial(p):new T.MeshLambertMaterial(p)
}
export function tiled(name,x,y,lit=false,color=0xffffff) {
  const map=images[name].clone()
  map.needsUpdate=true;map.repeat.set(x,y)
  return lit?new T.MeshBasicMaterial({map,color}):new T.MeshLambertMaterial({map,color})
}
const crops=new Map()
export function crop(name,u,v,w,h,power=.87){
  const key=[name,u,v,w,h,power].join('-')
  if(crops.has(key))return crops.get(key)
  const map=images[name].clone()
  map.offset.set(u+.001,1-v-h+.001);map.repeat.set(w-.002,h-.002)
  map.needsUpdate=true
  const mat=new T.MeshBasicMaterial({map,color:new T.Color(power,power,power)})
  crops.set(key,mat)
  return mat
}
export function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
export function type(c,str,x,y,size,col='#142021',align='center',weight=600,limit=9999){
  c.fillStyle=col
  c.font=weight+' '+size+'px "Helvetica Neue",Arial,"Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif'
  c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y,limit)
}
const signs=new Map()
export function label(str,bg='#1b2124',fg='#fff',aspect=4,ratio=.65,weight=600){
  const key=[str,bg,fg,aspect,ratio,weight].join('_')
  if(!signs.has(key)){
    const w=Math.min(1536,Math.ceil(aspect*156)),h=Math.min(512,Math.round(w/aspect))
    const mat=art(w,h,(c,w,h)=>{
      if(bg)rect(c,bg,0,0,w,h)
      type(c,str,w/2,h*.52,h*ratio,fg,'center',weight,w*.93)
    })
    signs.set(key,mat)
  }
  return signs.get(key)
}
const radial=(dark)=>new T.MeshBasicMaterial({
  transparent:true,depthWrite:false,blending:dark?T.NormalBlending:T.AdditiveBlending,
  map:canvas(128,128,(c,w,h)=>{
    const grad=c.createRadialGradient(64,64,0,64,64,64)
    for(const [pos,a] of (dark?[[0,.64],[.43,.32],[1,0]]:[[0,.78],[.13,.41],[.4,.13],[1,0]]))
      grad.addColorStop(pos,'rgba('+(dark?'19,15,10,':'255,241,226,')+a+')')
    c.fillStyle=grad;c.fillRect(0,0,w,h)
  })
})
export const shadow=radial(true), glow=radial(false)
export const ao=(g,x,y,z,w,d,ry=0)=>flat(g,shadow,x,y+.009,z,w,d,ry)
export function spot(g,x,y,z,r=.099){
  pole(g,0x34322d,x,y,z,r*1.19,.036)
  pole(g,warm,x,y-.025,z,r,.019)
  face(g,glow,x,y-.048,z,r*9,r*9,0,half)
}
