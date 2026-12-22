import {T,world,group,zones,box,art,face,flat,tiled,ao,ball,span,rail,put,rng,tau,pi,half,pick} from './world.js'
import {mix} from './route.js'
// Leaf sprays use the recursive branches from the Hachiko edition, clustered
// into crowns on tapered, forked limbs. All trunks share the same bark maps.
const random=rng(2808)
function spray(seed,summer=true){
  const rand=rng(seed)
  const mat=art(512,512,c=>{
    function branch(x,y,l,a,w,level){
      const endX=x+Math.sin(a)*l,endY=y-Math.cos(a)*l
      c.strokeStyle=level>1?'#4e4135':'#776a3e'
      c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y)
      c.quadraticCurveTo(x+.4*l*Math.sin(a-.19),y-.5*l*Math.cos(a-.19),endX,endY);c.stroke()
      const n=level?6:11
      for(let i=0;i<n;i++){
        const t=(i+.53)/n,s=i%2?1:-1, bx=mix(x,endX,t),by=mix(y,endY,t)
        if(level)branch(bx,by,l*rand(.413,.602),a+s*rand(.46,1.32),w*.49,level-1)
        else{
          c.save();c.translate(bx,by);c.rotate(a+rand(.46,1.71)*s)
          const d=rand(.38,.72)*l, r=d*rand(.21,.51)
          c.fillStyle='hsl('+rand(summer?64:26,summer?119:58)+' 44% '+rand(27,66)+'%)'
          c.beginPath();c.moveTo(0,0)
          c.bezierCurveTo(-r,-d*.32,-r*.42,-d*.79,0,-d)
          c.bezierCurveTo(r*.61,-d*.57,r,-d*.41,0,0);c.fill()
          c.strokeStyle='#fbf7bc83';c.lineWidth=.92;c.beginPath();c.moveTo(0,0);c.lineTo(.12*r,-.87*d);c.stroke();c.restore()
        }
      }
    }
    branch(256,506,264,-.02,6.5,2);branch(194,508,218,.41,5.1,2)
  },false)
  mat.side=T.DoubleSide;mat.alphaTest=.36;mat.shadowSide=T.DoubleSide
  mat.emissive=new T.Color(0x161b0e)
  return mat
}
const leaves=[spray(862),spray(519)]
const log=new T.CylinderGeometry(.56,1,1,8)
let bark
function trunk(g,a,b,r){
  const [x,y,z]=a,dx=b[0]-x,dy=b[1]-y,dz=b[2]-z
  put(log,bark,x+dx/2,y+dy/2,z+dz/2,r,Math.hypot(dx,dy,dz),r,0,Math.atan2(dx,dz),Math.atan2(Math.hypot(dx,dz),dy),g)
}
function crown(g,x,y,z,r,n){
  for(let i=0;i<n;i++){
    const a=random(0,tau),s=random(-1,1),d=r*Math.sqrt(1-s*s)*random(.25,1.1),l=r*random(.99,1.84)
    face(g,leaves[i%2],x+Math.sin(a)*d,y+r*.69*s,z+Math.cos(a)*d,l,l,a+random(-1,1),random(-.8,1.34),random(-2,2),s>.1?0xc5d383:0x879f72)
  }
}
export function tree(g,x,y,z,h,full=true){
  if(!bark)bark=tiled('bark',.96,1.53,false,0xbaa89d)
  const radius=h*random(.019,.032)
  const fork=[x+random(-.21,.21),y+h*.308,z+random(-.29,.29)]
  trunk(g,[x,y-.05,z],fork,radius*1.35)
  const n=full?7:5
  for(let j=0;j<n;j++){
    const a=j*tau/n+random(-.21,.27),px=Math.sin(a),pz=Math.cos(a)
    const len=random(.189,.342)*h
    const u=[x+px*len*.39,y+random(.406,.57)*h,z+pz*len*.39]
    const v=[x+px*len*.73,y+random(.578,.707)*h,z+pz*len*.73]
    trunk(g,[fork[0],fork[1]-radius*.89,fork[2]],u,radius*.804)
    trunk(g,u,v,radius*.464)
    for(let k=0;k<3;k++){
      const phi=a+(k-1)*random(.38,.96),r=len*random(.78,1.21)
      const p=[x+Math.sin(phi)*r,y+random(.761,1.04)*h,z+Math.cos(phi)*r]
      const q=k===1?u:v
      const joint=[mix(q[0],p[0],.47),mix(q[1],p[1],.69),mix(q[2],p[2],.49)]
      trunk(g,q,joint,radius*.303)
      trunk(g,joint,p,radius*.155)
      if(full)for(let f=0;f<2;f++)trunk(g,joint,[p[0]+random(-1,1),p[1]+random(-1,.86),p[2]+random(-1,1)],radius*.095)
      crown(g,...p,h*(full?.184:.234),full?17:7)
    }
  }
  if(full)for(let j=0;j<9;j++)trunk(g,[x,y+.42,z],[x+Math.sin(j*.698)*.732,y+.013,z+Math.cos(j*.698)*.732],radius*.44)
  ao(g,x,y,z,h*.72,h*.68);ao(g,x,y,z,1.74,1.44)
}
export function hedge(g,x,y,z,r){
  crown(g,x,y+r*.64,z,r,17)
  ball(g,0x334b20,x,y+.34*r,z,.71*r,.58*r,.68*r)
}
