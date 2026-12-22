// Geometry batching adapted from the Shibuya Dusk edition.
import * as T from 'three'
export {T}
export const PI=Math.PI,TAU=PI*2, V=(x,y,z)=>new T.Vector3(x,y,z)
export const {sin,cos,abs,sqrt,min,max,atan2,hypot}=Math
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b))
export const mix=(a,b,t)=>a+(b-a)*t
export function smooth(a,b,v){let x=clamp((v-a)/(b-a));return x*x*(3-2*x)}
export function rng(seed){
  return (a=0,b=1)=>{
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    return a+(b-a)*(seed/4294967296)
  }
}
const cube=new T.BoxGeometry(1,1,1),flat=new T.PlaneGeometry(1,1)
const shapes=new Map()
function cache(key,make){
  if(!shapes.has(key))shapes.set(key,make())
  return shapes.get(key)
}
const pos=V(),normal=V(),q=new T.Quaternion(),m=new T.Matrix4(),nMat=new T.Matrix3(),up=V(0,1,0)
const c=new T.Color(),rot=new T.Euler(0,0,0,'YXZ')
const unitUV=[0,0,1,1]
function bucket(){return {p:[],n:[],uv:[],color:[],spec:[],idx:[]}}
export function geometry(b){
  const geom=new T.BufferGeometry()
  const attr=(name,src,sz)=>geom.setAttribute(name,new T.Float32BufferAttribute(src,sz))
  attr('position',b.p,3);attr('normal',b.n,3);attr('uv',b.uv,2);attr('color',b.color,3);attr('flux',b.spec,1)
  geom.setIndex(b.idx)
  geom.computeBoundingSphere()
  return geom
}
// Store architecture as indexed, material-batched geometry. Local +Z faces the street.
export class Batch{
  constructor(bins=new Map(),matrix=new T.Matrix4()){
    this.bins=bins
    this.matrix=matrix
  }
  local(x,y,z,ry=0,rx=0,rz=0){
    const l=new T.Matrix4().makeRotationFromEuler(rot.set(rx,ry,rz))
    l.setPosition(x,y,z)
    return new Batch(this.bins,this.matrix.clone().multiply(l))
  }
  world(x,y,z){return V(x,y,z).applyMatrix4(this.matrix)}
  add(g,x,y,z,w,h,d,tint,flux=0,tex='',uv=unitUV,orientation=null){
    if(!this.bins.has(tex))this.bins.set(tex,bucket())
    const b=this.bins.get(tex)
    const count=b.spec.length, p=g.attributes.position,n=g.attributes.normal,st=g.attributes.uv
    if(orientation)m.makeRotationFromQuaternion(orientation)
    else m.identity()
    m.scale(pos.set(w,h,d)).setPosition(x,y,z).premultiply(this.matrix)
    nMat.getNormalMatrix(m)
    c.set(tint)
    for(let i=0;i<p.count;i++){
      pos.fromBufferAttribute(p,i).applyMatrix4(m)
      normal.fromBufferAttribute(n,i).applyNormalMatrix(nMat)
      b.p.push(pos.x,pos.y,pos.z)
      b.n.push(normal.x,normal.y,normal.z)
      b.uv.push(uv[0]+uv[2]*st.getX(i),uv[1]+uv[3]*st.getY(i))
      b.color.push(c.r,c.g,c.b)
      b.spec.push(flux)
    }
    if(g.index){
      const idx=g.index.array
      for(let i=0;i<idx.length;i++)b.idx.push(count+idx[i])
    }else for(let i=0;i<p.count;i++)b.idx.push(i+count)
    return this
  }
  box(x,y,z,w,h,d,col,s=0,tex='',uv){
    return this.add(cube,x,y,z,w,h,d,col,s,tex,uv)
  }
  ball(x,y,z,rx,ry,rz,col,s=0,N=8,tex=''){
    const shape=cache('s'+N,()=>new T.SphereGeometry(1,N,Math.max(4,Math.floor(N*.66))))
    return this.add(shape,x,y,z,rx,ry,rz,col,s,tex)
  }
  pole(x,y,z,r,h,col,s=0,N=10,top=1,tex='',uv){
    return this.add(tube(N,top),x,y,z,r,h,r,col,s,tex,uv)
  }
  rod(a,b,r,col,s=0,N=7,t=1,tex='',uv){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2]
    const l=hypot(dx,dy,dz)
    if(l<.00001)return this
    q.setFromUnitVectors(up,pos.set(dx/l,dy/l,dz/l))
    return this.add(tube(N,t),a[0]+dx*.5,a[1]+dy*.5,a[2]+dz*.5,r,l,r,col,s,tex,uv,q)
  }
  pane(x,y,z,w,h,tex,uv,col=0xffffff,flux=1){
    return this.add(flat,x,y,z,w,h,1,col,flux,tex,uv)
  }
  finish(materials,group=new T.Group()){
    for(const [k,b] of this.bins){
      if(!materials[k])throw Error('Undefined material '+k)
      const mesh=new T.Mesh(geometry(b),materials[k])
      mesh.name=k||'structure'
      group.add(mesh)
    }
    this.bins.clear()
    return group
  }
}
function tube(n,t){
  return cache('t'+n+'_'+t,()=>new T.CylinderGeometry(t,1,1,n))
}
export const white=0xf8f9ff,warm=0xffd197,iron=0x424854,ink=0x161925,metal=0x9299a2
