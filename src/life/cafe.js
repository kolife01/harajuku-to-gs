import {T,group,box,ball,pole,ao,white,half,pi,sides} from '../world.js'
import {levels as L,stationFrame} from '../metro-route.js'

const smooth=T.MathUtils.smoothstep
const matte=new T.MeshLambertMaterial({vertexColors:true,color:0xe6c29e})
function person(g,p,x,z,a,scale=1,y=.017){
  const h=group(g,x,y,z,a)
  h.scale.setScalar(scale)
  const mesh=new T.Mesh(p,matte)
  mesh.receiveShadow=true
  h.add(mesh)
  ao(g,x,.019,z,1.114,.817,a)
  return h
}
// Re-pose the seated figure around the hips and neck. The small change of
// gaze, sleeves and hair keeps the profiles in neighbouring seats distinct.
function reader(g,src,x,z,a,shirt,lean,hair,scale=.94,reach=false){
  const geo=src.clone()
  const {color,position:v}=geo.attributes
  const dye=new T.Color(shirt),cap=new T.Color(hair||0x332520)
  for(let i=0;i<v.count;i++){
    let u=v.getX(i),y=v.getY(i),t=v.getZ(i)+.223
    // The seated scan has a T-shirt, trousers, skin, shoes, then hair.
    // Use its separate surfaces as masks. A wrist and all of its fingers
    // must follow one transform even when a finger is near the knees.
    const skin=i>=1136&&i<2326
    const arm=skin&&y>.47&&y<1.03&&Math.abs(u)>.126
    const cuff=i>=220&&i<795&&Math.abs(u)>.165&&y>.811
    const sleeve=arm||cuff
    const reaching=sleeve&&reach
    const forearm=sleeve?(u<0?1-smooth(y,.833,.93):smooth(t,-.087,.026)*(1-smooth(y,.762,.926))):0
    const leg=!arm?1-smooth(y,.333,.593):0
    // Draw the heels back below the knees, keeping the feet of diners
    // on opposite sides clear of the centre post and each other.
    t-=.156*leg
    const seatBase=.478-.423*scale
    y-=leg*(seatBase-.028)/scale
    const tone=new T.Color().fromBufferAttribute(color,i)
    const lum=tone.r*.38+tone.g*.5+tone.b*.12
    if(i>=795&&i<1136||skin&&y<.38)tone.lerp(new T.Color(0x3d4658).multiplyScalar(.71+lum),.927)
    if(i>=220&&i<795)tone.copy(dye).multiplyScalar(.16+lum*1.047)
    if(i>=2591)tone.copy(cap).multiplyScalar(.72+lum)
    color.setXYZ(i,tone.r,tone.g,tone.b)
    u-=.046*smooth(y,.412,1.238)
    const neck=smooth(y,1.036,1.204)
    const yaw=Math.cos(x*3.5)*.335*neck
    const uu=u
    u=uu*Math.cos(yaw)+Math.sin(yaw)*t
    t=t*Math.cos(yaw)-Math.sin(yaw)*uu
    const side=u<0?-1:1
    const rotate=(a,cy,cz)=>{
      const dy=y-cy,dz=t-cz
      t=cz+dy*Math.sin(a)+dz*Math.cos(a)
      y=cy+dy*Math.cos(a)-dz*Math.sin(a)
    }
    if(reaching){
      // Pivot the hanging forearm up, then angle the opposite elbow
      // forward from the shoulder towards the laptop or the cup.
      if(side<0){
        rotate(-1.348*forearm,.871,.178)
        u+=.155*forearm
      }else{
        rotate(-.17*forearm,.75,-.042)
        rotate(-.303*smooth(u,.117,.214)*(1-smooth(y,.94,1.055)),1.002,-.044)
        u-=.068*forearm
      }
    }
    const shoulder=smooth(y,.58,.991)
    const bend=lean*(.58*shoulder+neck*.6)*(reaching?1-forearm:1)
    rotate(bend,.631+neck*.379,0)
    t+=neck*lean*.237+(reaching?.14*lean*forearm:0)
    // Fold hair around the nape with the head.
    v.setXYZ(i,u,y,t)
  }
  geo.computeVertexNormals()
  const h=person(g,geo,x,z,a,scale,.478-.423*scale)
  if(hair){
    const head=group(h,-.025,1.311,lean*.422-.044)
    head.rotation.x=lean
    ball(head,hair,0,0,-.014,.118,.104,.114)
    ball(head,hair,0,-.121,-.087,.142,.181,.075)
    for(const d of sides)ball(head,hair,.094*d,-.127,-.033,.035,.154,.082,0,0,d*.1)
  }
}
function crew(g,src,x,z,a,color,cap,scale=1){
  const geo=src.clone(),{color:col,position:v}=geo.attributes
  geo.computeBoundingBox()
  const top=geo.boundingBox.max.y,dye=new T.Color(color)
  for(let i=0;i<v.count;i++){
    const y=v.getY(i)
    if(y>top-.296||y<.819)continue
    const tint=.285+col.getY(i)*1.23
    col.setXYZ(i,tint*dye.r,tint*dye.g,tint*dye.b)
  }
  const h=person(g,geo,x,z,a,scale)
  pole(h,cap,0,top-.043,-.021,.117,.095)
  ball(h,cap,0,top+.002,-.021,.116,.041,.116)
  ball(h,cap,0,top-.082,.107,.104,.014,.106)
  box(h,white,-.07,top-.39,.137,.074,.033,.009)
}
function jacket(g,src,x,z,yaw,scale,color){
  const geo=src.clone(),{position:v,color:col}=geo.attributes
  const coat=new T.Color(color)
  for(let i=0;i<v.count;i++){
    const y=v.getY(i)
    if(y<.838||y>1.457)continue
    const k=.248+col.getY(i)*1.423
    col.setXYZ(i,coat.r*k,coat.g*k,coat.b*k)
  }
  return person(g,geo,x,z,yaw,scale)
}
export function patrons(parent,figures,stand){
  const g=group(parent,stationFrame.x,L.b1,stationFrame.z,stationFrame.yaw)
  g.name='Metropia visitors'
  // Keep the counter clear between the two customers.
  crew(g,figures[0],20.746,80.042,1.405,0x35342e,0x295139,.963)
  crew(g,figures[2],20.601,78.674,2.824,0x64212a,0x682f27,.955)
  crew(g,figures[3],20.842,77.648,.719,0x242422,0x2b2420,.985)
  person(g,stand[2],22.492,80.193,-1.623,1.02)
  jacket(g,figures[2],22.592,77.562,-1.304,.968,0x5b7091)
  // Seats on the two aisles, and the edge of the central table.
  const seat=figures[4]
  reader(g,seat,16.39,81.895,-1.515,0x23313d,.245,0x201d1d,.936)
  reader(g,seat,15.266,81.895,1.553,0xe0ccac,.134,null,.96,true)
  reader(g,seat,13.248,81.876,1.63,0x963d2c,-.044,0x392223,.908)
  reader(g,seat,12.238,81.822,-1.781,0x21242f,.358,null)
  reader(g,seat,14.052,80.252,pi+.594,0x393633,.408,null,.955)
  reader(g,seat,12.531,80.252,pi-.594,0xdbc5a1,.197,0x241816,.927)
  reader(g,seat,11.325,78.966,.002,0x525d42,.216,null,.94)
  reader(g,seat,16.799,75.815,1.599,0x231d23,.192,0x302218,.946,true)
  reader(g,seat,17.925,75.815,-1.773,0xa35737,.078,null)
  reader(g,seat,9.614,78.2,-half,0x22282c,.281,0x251813)
  person(g,stand[2],15.956,77.724,1.741,.957)
  person(g,stand[3],15.792,76.747,1.295,.963)
  person(g,figures[1],15.301,76.179,1.031,.97)
  person(g,stand[1],14.733,76.036,1.27,.911)
  person(g,figures[3],13.802,76.119,1.756,.942)
  jacket(g,stand[2],13.33,75.713,.881,.989,0xe7daba)
  jacket(g,figures[0],12.913,75.335,.611,.954,0x29364a)
  crew(g,figures[1],17.891,78.991,-1.423,0x004933,0x211f20,.968)
  crew(g,figures[2],17.874,79.988,-1.823,0x004933,0x221f21,1.021)
  g.updateMatrixWorld(true)
  return w=>{g.visible=w.r.metro&&w.s>w.r.mark.gateTurn-10&&w.s<w.r.mark.exitUp+2}
}
