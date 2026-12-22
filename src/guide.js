import {T,group,canvas,pi,half} from './world.js'
import {clamp,smooth} from './route.js'

// Wayfinding marks are real geometry projected along the floor and stair
// slopes. They are depth tested against the train, walls, railings and doors.
export function makeGuide(){
  const root=group()
  root.visible=false
  const arrow=canvas(256,256,c=>{
    c.lineJoin='round';c.lineCap='round'
    c.beginPath()
    c.moveTo(128,27);c.lineTo(222,140);c.lineTo(222,212)
    c.lineTo(128,123);c.lineTo(34,212);c.lineTo(34,140);c.closePath()
    c.shadowColor='#00121d';c.shadowBlur=16;c.shadowOffsetY=10
    c.strokeStyle='#063d4c';c.lineWidth=22;c.stroke()
    c.shadowColor='transparent'
    c.strokeStyle='#f4ffff';c.lineWidth=12;c.stroke()
    const shade=c.createLinearGradient(0,36,0,211)
    shade.addColorStop(0,'#17edc9');shade.addColorStop(1,'#00a783')
    c.fillStyle=shade;c.fill()
  })
  const plane=new T.PlaneGeometry(1,1)
  const pointers=Array.from({length:9},()=>{
    const mesh=new T.Mesh(plane,new T.MeshBasicMaterial({
      map:arrow,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,
      color:new T.Color(1.21,1.32,1.18)
    }))
    mesh.renderOrder=8
    root.add(mesh)
    return mesh
  })
  return (w,enabled)=>{
    const r=w.r,m=r.mark
    root.visible=enabled&&!w.arrived&&!w.onCall&&w.tour<0
    if(!root.visible)return
    // Anchor both cadences to the same point. Crossing the threshold does
    // not translate all arrows that are already in the field of view.
    const seam=m.safe2-.9
    const weight=smooth((w.s-seam+2.25)/4.5)
    let stop=w.admitted?r.length-.48:m.call-.1
    for(const [i,c] of r.crossings.entries()){
      if(!w.green(i)&&w.s<r.mark[c.entry])stop=Math.min(stop,r.mark[c.wait]-.23)
    }
    const start=Math.ceil((w.s-seam)/(w.s>seam?1.56:2.37))
    for(const [i,mesh] of pointers.entries()){
      const index=start+i,indoor=index>=0
      const s=seam+index*(indoor?1.56:2.37),d=s-w.s
      const a=r.at(s-.51),b=r.at(s+.51),p=r.at(s)
      const ux=b.x-a.x,uz=b.z-a.z
      const turning=Math.abs(Math.sin(b.az-a.az))
      const slope=(b.y-a.y)/Math.hypot(ux,uz)
      const step=Math.abs(slope)>.025
      const near=step?1.27:2.37-1.1*weight,far=12.96-6.83*weight
      mesh.visible=d>near&&d<far&&s<stop
      if(!mesh.visible)continue
      const size=clamp(p.w*.824,.52,indoor?.77:1.105)
      mesh.position.set(p.x,p.y+(step?.216:.069),p.z)
      mesh.rotation.set(-half+Math.atan(slope),pi+Math.atan2(ux,uz),0,'YXZ')
      mesh.scale.set(size,size*(1.37-.36*turning),1)
      mesh.material.opacity=smooth((d-near)/.75)*smooth((far-d)/2.36)*.944
    }
  }
}
