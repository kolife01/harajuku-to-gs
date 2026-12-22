// Rigging and continuous heel-to-toe gait adapted from Shibuya Dusk.
// The scanned figures use a local coordinate system with +Z looking forward.
import {T,Batch,TAU,PI,sin,cos,smooth,mix,rng,clamp,ink,white} from './batch.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {shadow,group} from '../world.js'
import {levels as L,stationPoint,stationFrame} from '../metro-route.js'
import {images} from '../surface.js'
import {patrons} from './cafe.js'
import {top,street,crosses,crossingCycle} from '../route.js'
const mod=(a,n)=>((a%n)+n)%n
function stride(phase,motion,out){
  const t=mod(phase,1)
  const bob=-.024*motion*(1+cos(TAU*t*2))
  out[0]=bob
  for(let foot=0;foot<2;foot++){
    const a=(t+foot*.5)%1
    const lift=Math.max(0,(a-.5)*2)
    const z=motion*(a<=.5?.325-1.30*a:-.325*cos(PI*lift))+(foot?-.035:.035)*(1-motion)
    const y=.861+bob-motion*(.017+.073*sin(PI*lift))
    const bend=Math.acos(clamp(Math.hypot(y,z)/.862,-1,1))
    const lean=Math.atan2(z,y)
    out[foot*3+1]=lean+bend
    out[foot*3+2]=lean-bend
    out[foot*3+3]=motion*(-.41*sin(PI*lift*1.61)-.072)
  }
  out[7]=motion*cos(t*TAU)
  return out
}

const walkingVS=`
attribute vec4 gaitA, gaitB, coat, extra;
attribute vec3 color;
attribute float flux;
attribute float reach;
varying vec3 wp,wn,tint;
mat2 rotate(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
void main(){
  vec3 p=position,n=normal;
  float side=sign(p.x);
  float bob=gaitA.x;
  float swing=gaitB.w;
  float step=extra.w;
  float twist=.051*swing;
  float group=floor(flux+.01);
  tint=color;
  if(group==1.||group==2.){
    float cloth=dot(color,vec3(.22,.61,.17));
    tint=mix(vec3(.31+.47*min(cloth,1.)),tint,.23)*coat.rgb;
  }
  if(group==3.)tint*=(extra.rgb+vec3(.026,.034,.04))*1.22;
  if(group==5.)tint*=mix(vec3(.12,.127,.15),coat.rgb,.63);
  if(group==6.)tint*=coat.rgb*.2+.08;
  if(group==3.||group==4.){
    vec3 a=p.x>0.?gaitA.yzw:gaitB.xyz;
    mat2 thigh=rotate(a.x),calf=rotate(a.y);
    vec2 hip=vec2(.958+bob,0.);
    vec2 knee=hip+thigh*vec2(-.431,0.);
    vec2 ankle=knee+calf*vec2(-.431,0.);
    if(group==4.){
      p.yz=ankle+rotate(a.z)*(p.yz-vec2(.10,0.));
      n.yz=rotate(a.z)*n.yz;
    }else{
      float upper=smoothstep(.429,.56,p.y);
      vec2 bottom=knee+calf*(p.yz-vec2(.527,0.));
      vec2 top=hip+thigh*(p.yz-vec2(.958,0.));
      float hipWeight=(1.-smoothstep(.714,.961,p.y))*(1.-reach);
      p.yz=mix(p.yz+vec2(bob,0.),mix(bottom,top,upper),hipWeight);
      n.yz=mix(n.yz,mix(calf*n.yz,thigh*n.yz,upper),hipWeight);
    }
  }else{
    if(reach>.001||group==8.){
      float a=(-.199*swing*side-.01)*reach*(1.-smoothstep(1.252,1.462,p.y));
      if(group==8.)a=-.103*swing*side;
      mat2 shoulder=rotate(a);
      p.yz=shoulder*(p.yz-vec2(1.412,0.))+vec2(1.412,0.);
      n.yz=shoulder*n.yz;
    }
    if(group==6.)twist*=.61;
    p.xz=rotate(twist)*p.xz;
    n.xz=rotate(twist)*n.xz;
    p.y+=bob;
    p.x+=step*.018*sin(coat.a);
  }
  p.y=max(.009,p.y);
  wp=(instanceMatrix*vec4(p,1.)).xyz;
  wn=normalize(mat3(instanceMatrix)*n);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`

const walkingFS=`
  varying vec3 wp,wn,tint;
  void main(){
    vec3 n=normalize(wn);
    float sun=max(0.,dot(n,normalize(vec3(-.65,1.,-.49))));
    float street=step(19.,wp.x);
    vec3 col=tint*(vec3(.70,.72,.77)+n.y*.24+vec3(1.,.88,.75)*sun*mix(.33,1.,street));
    float f=length(wp-cameraPosition);
    col+=.024*pow(1.-max(0.,abs(dot(n,normalize(cameraPosition-wp)))),3.);
    col=mix(col,vec3(.52,.62,.66),1.-exp(-f*f*.000096));
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }`
function makeGroup(id,count,parent,figures){
  const m=new T.ShaderMaterial({vertexShader:walkingVS,fragmentShader:walkingFS,side:T.DoubleSide})
  const geo=actor(id,figures[id%4],m)
  const mesh=new T.InstancedMesh(geo,m,count)
  for(const key of ['gaitA','gaitB','coat','extra']){
    geo.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage))
  }
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  parent.add(mesh)
  mesh.frustumCulled=false
  const {gaitA,gaitB,coat,extra}=geo.attributes
  const joints=new Float32Array(8),matrix=new T.Matrix4(),s=new T.Vector3()
  return {
    reset(){mesh.count=0},
    place(person,x,y,z,heading,dist,speed){
      const index=mesh.count++
      const {scale,shirt,pants,phase}=person
      matrix.makeRotationY(heading).scale(s.setScalar(scale)).setPosition(x,y,z)
      mesh.setMatrixAt(index,matrix)
      const angle=phase+dist/(1.30*scale)
      stride(angle,speed,joints)
      gaitA.setXYZW(index,joints[0],joints[1],joints[2],joints[3])
      gaitB.setXYZW(index,joints[4],joints[5],joints[6],joints[7])
      coat.setXYZW(index,shirt.r,shirt.g,shirt.b,angle*TAU)
      extra.setXYZW(index,pants.r,pants.g,pants.b,speed)
    },
    upload(){
      mesh.instanceMatrix.needsUpdate=true
      for(const a of [gaitA,gaitB,coat,extra])a.needsUpdate=true
      mesh.visible=mesh.count>0
    }
  }
}

function decode(data){
  const figures=[]
  const src=new DataView(data)
  let offset=0
  while(offset<data.byteLength){
    const n=src.getUint32(offset,true),m=src.getUint32(offset+4,true)
    offset+=8
    const g=new T.BufferGeometry()
    const read=(name,array,scale)=>{
      let f=Float32Array.from(array,v=>scale(v))
      g.setAttribute(name,new T.BufferAttribute(f,3))
    }
    read('position',new Int16Array(data,offset,3*n),v=>v/1e4)
    read('normal',new Int8Array(data,offset+6*n,3*n),v=>v/127)
    read('color',new Uint8Array(data,offset+9*n,3*n),v=>(v/255)**2)
    g.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2))
    g.setIndex(new T.BufferAttribute(new Uint16Array(data,offset+12*n,m),1))
    offset+=12*n+2*m
    figures.push(g)
  }
  return figures
}
// Share sleeve weights along neighbouring triangles to avoid hard splits
// where the sleeves of a scanned coat touch its waist. Weld UV seam copies.
function rigArms(g,k,h){
  const p=g.attributes.position
  const src=new Float32Array(p.count)
  const adjacent=Array.from({length:p.count},()=>new Set())
  const exact=new Map()
  for(let i=0;i<p.count;i++){
    const key=p.getX(i)+','+p.getY(i)+','+p.getZ(i)
    if(exact.has(key)){
      const j=exact.get(key)
      adjacent[i].add(j);adjacent[j].add(i)
    }else exact.set(key,i)
    const y=p.getY(i)*1.761/h
    const x=Math.abs(p.getX(i))
    const edge=(k===1?.155:.173)+.016*smooth(.77,1.16,y)
    src[i]=smooth(.676,.812,y)*smooth(1.518,1.379,y)*smooth(edge-.034,edge+.04,x)
  }
  const idx=g.index.array
  for(let i=0;i<idx.length;i+=3)for(let j=0;j<3;j++){
    const a=idx[i+j],b=idx[i+(j+1)%3]
    adjacent[a].add(b);adjacent[b].add(a)
  }
  const buf=new Float32Array(src)
  for(let step=0;step<5;step++){
    for(let i=0;i<src.length;i++){
      let sum=src[i]*2
      for(const j of adjacent[i])sum+=src[j]
      buf[i]=sum/(adjacent[i].size+2)
    }
    src.set(buf)
  }
  // Keep an entire connected hand rotating with the forearm. Blending
  // individual fingertips into the leg rig stretched them at mid-stride.
  const seen=new Set()
  for(let i=0;i<p.count;i++){
    if(seen.has(i)||p.getY(i)>1.051)continue
    let bottom=2,outer=0,inner=1
    const component=[i]
    seen.add(i)
    for(const j of component){
      bottom=Math.min(bottom,p.getY(j))
      outer=Math.max(outer,Math.abs(p.getX(j)))
      inner=Math.min(inner,Math.abs(p.getX(j)))
      for(const u of adjacent[j])if(!seen.has(u)&&p.getY(u)<=1.051){
        component.push(u)
        seen.add(u)
      }
    }
    if(bottom>.657&&inner>.127&&outer>.2)
      for(const j of component)src[j]=1
    else if(bottom<.579)for(const j of component)src[j]=0
  }
  return src
}
const bagShape=new RoundedBoxGeometry(1,1,1,3,.195)
function actor(id,g,mat){
  const b=new Batch()
  const {position:p,color:colors}=g.attributes
  const k=id%4
  b.add(g,0,0,0,1,1,1,white,0)
  const data=b.bins.get('')

  const height=[1.799,1.672,1.763,1.722][k]
  const weights=rigArms(g,k,height)
  for(let i=0;i<p.count;i++){
    let x=p.getX(i),y=p.getY(i)*1.761/height,z=p.getZ(i)
    const side=Math.sign(x)
    const f=smooth(.91,.23,y)
    const arm=weights[i]>.39&&y>.651
    // Bring each relaxed scan's planted feet into the same sagittal plane.
    if(!arm){
      const spread=side>0?[.109,.152,.141,.238][k]:[.116,.088,.108,.115][k]
      x-=side*(spread-.084)*f
      z-=f*(side>0?[-.059,-.074,-.016,.028][k]:[-.04,-.026,-.064,-.047][k])
    }
    z+=smooth(.58,1.25,y)*[.001,.024,.026,.044][k]
    let group=y<.14?4:y<.95?3:y<1.49?1:0
    if(arm){
      group=y<.94?7:2
      const f=smooth(1.37,.91,y)
      x=mix(x,side*.228,.27*f*weights[i])
      z+=.04*f*weights[i]
    }
    data.p[i*3]=x;data.p[i*3+1]=Math.max(.002,y);data.p[i*3+2]=z
    data.spec[i]=group
    const gain=group===1||group===2?2.47:group===3?2.28:group===0||group===7?.61:.51
    for(let j=0;j<3;j++){
      data.color[3*i+j]=Math.pow(colors.array[i*3+j],1.08)*gain
    }
  }
  if(k===3){
    b.ball(-.041,1.684,-.011,.095,.098,.107,0x251d20,0,11)
  }else if(k===1){
    b.ball(.006,1.676,-.027,.102,.097,.115,0x231e21,0,11)
  }

  if([2,5].includes(id)){
    b.add(bagShape,0,1.226,-.168,.297,.424,.192,0x25262c)
    b.add(bagShape,0,1.18,-.234,.242,.212,.097,0x303238)
    b.rod([-.102,1.229,-.283],[.099,1.229,-.283],.004,0x1f2024)
    b.box(.087,1.137,-.284,.036,.029,.004,0x805b41,0)
    b.rod([-.039,1.427,-.181],[-.031,1.462,-.169],.009,ink)
    b.rod([.039,1.427,-.181],[.031,1.462,-.169],.009,ink)
    b.rod([-.031,1.462,-.169],[.031,1.462,-.169],.009,ink)
    for(const s of [-1,1]){
      b.rod([s*.126,1.43,-.142],[s*.129,1.488,.05],.025,ink,0,6)
      b.rod([s*.129,1.488,.05],[s*.174,1.096,.104],.018,ink,0,6)
    }
  }
  if(id%3===0){
    b.box(-.239,.591,.081,.102,.303,.238,0xb59062,8)
    for(const s of [-1,1])b.rod([-.239,.736,.08+.095*s],[-.239,.872,.091],.008,0xefe1ca,8,4)
  }
  const geo=b.finish({'':mat}).children[0].geometry
  const reach=new Float32Array(geo.attributes.position.count)
  reach.set(weights)
  geo.setAttribute('reach',new T.BufferAttribute(reach,1))
  return geo
}

const looks=[0x958977,0xe0dbc4,0x252831,0x343947,0x625e58,0x873937,0x212532,0x242b32,
  0xa58a54,0x816556,0x66818c,0x2b4461,0x364138,0x9c6738,0x213248,0xeaddd5]
const trousers=[0x222632,0x525663,0x464e5d,0x2c3040,0x171916,0x273349,0x40414d,0x896e53]
export function makeWalkers(low){
  const parent=group()
  parent.name='Pedestrians'
  parent.visible=false
  const rand=rng(6622),pick=arr=>arr[Math.floor(rand(0,arr.length))]
  const figures=decode(images.walking),crowd=[]
  const groups=Array.from({length:6},(_,i)=>makeGroup(i,88,parent,figures))
  function add(y,path){
    crowd.push({path,y,id:Math.floor(rand(0,6)),scale:rand(.884,1.049),
      shirt:new T.Color(pick(looks)),pants:new T.Color(pick(trousers)),phase:rand()})
  }
  // Walking paths stay clear of columns, the centre of each doorway and
  // the demonstration lane on the tactile strip.
  function sidewalk(x,z,X,Z,y,count,spacing=.293){
    const d=Math.hypot(X-x,Z-z),a=Math.atan2(X-x,Z-z)
    for(let i=0;i<count;i++){
      const offset=(i+rand(.12,.82))/count,pace=rand(1.09,1.47)
      add(y,({time})=>{
        const dist=time*pace+offset*(2*d+2),u=mod(dist,2*d+2),b=u>d+1
        const p=b?u-d-1:u,f=clamp(p/d),g=smooth(d,d+1,p)
        const lane=count>1?spacing*(b?-1:1)*smooth(0,1.819,Math.min(p,d-p)):0
        return [mix(x,X,f*(b?-1:1)+(+b))+cos(a)*lane,mix(z,Z,f*(b?-1:1)+(+b))-sin(a)*lane,a+(b?1+g:g)*PI,dist,smooth(0,.36,Math.min(p,d-p))]
      })
    }
  }
  for(const o of [0,-10.5]){
    sidewalk(o+2.455,-46,o+2.455,21.6,0,5)
    sidewalk(o-1.524,-42,o-1.524,-6.56,0,2)
  }
  sidewalk(-10.35,19.26,-10.35,39.5,top,3)
  sidewalk(-3.99,19.95,-3.99,30.65,top,1)
  sidewalk(-8.4,44,-8.4,56,top,2)
  sidewalk(3.53,50.37,10.86,50.37,top,1)
  sidewalk(21.02,34.39,21.02,54.91,street,4)
  sidewalk(21.87,56.6,21.87,66.2,street,1)
  sidewalk(24.74,26.8,24.74,65.77,street,3)
  sidewalk(45.9,23.42,45.9,60.4,street,5)
  sidewalk(52.84,71.6,99.45,71.6,street,6)
  sidewalk(53.85,97.79,95.2,97.79,street,5)
  sidewalk(42.91,96.953,74.7,96.953,street,4)
  for(const [i,c] of crosses.entries()){
    // Pedestrians waiting on the far kerb are the next returning wave.
    for(const [j,lane] of [-2.364,-1.239,1.315,2.296].entries()){
      const depart=rand(.07,.6),stop=rand(13.16,14.43)
      const from=c.from-rand(.73,1.526),to=c.to+rand(.79,1.391),d=to-from
      add(street,w=>{
        const t=w.signalTime-i*crossingCycle/2,f=mod(t,crossingCycle)
        const rev=(Math.floor(t/crossingCycle)+j)&1
        const param=clamp((f-depart)/(stop-depart))
        const dist=mix(from,to,rev?1-param:param)
        const side=c.other+lane+.106*Math.sin(4*param+j)
        const turn=smooth(19+j,21+j,f)
        const a=(i?0:PI/2)+PI*(rev+turn)
        return [...(i?[side,dist]:[dist,side]),a,param*d,smooth(0,.062,Math.min(param,1-param))]
      })
    }
  }
  sidewalk(14,70.67,95.75,70.67,L.b3,6)
  sidewalk(19.38,78.85,148,78.85,L.b3,10)
  sidewalk(149.53,70.81,96.2,70.81,L.b3,5)
  sidewalk(251,18.55,251,105.4,L.b5,8)
  sidewalk(258.69,28.8,258.69,121.66,L.b5,8)
  sidewalk(246.91,72.35,168.67,72.35,L.b4,8)
  sidewalk(194.82,75.935,237.66,75.935,L.b4,4)
  sidewalk(45.47,78.023,59.93,78.023,L.b1,3)
  sidewalk(46.26,81.405,67.82,81.405,L.b1,3)
  sidewalk(39.18,77.986,24.162,77.986,L.b1,1)
  sidewalk(25.39,86.437,7.16,86.437,L.b1,1)
  sidewalk(35.92,69.92,9.74,69.92,L.b1,3)
  // Stationary poses are used at boarding positions and beside shop windows.
  const stand=decode(images.people),queuing=[]
  const stillMat=new T.MeshLambertMaterial({vertexColors:true,color:0xd8d6d3})
  function wait(i,x,y,z,a){
    if(y<0){[x,z]=stationPoint(x,z);a+=stationFrame.yaw}
    const mesh=new T.Mesh(stand[i%stand.length],stillMat)
    mesh.position.set(x,y,z)
    mesh.rotation.y=a
    mesh.receiveShadow=true
    parent.add(mesh)
    queuing.push(mesh)
  }
  for(const [k,o] of [0,-10.5].entries()){
    for(const [j,z] of [-38,-26.11,-21.4,-8.55,3.08,13.62,27.57].entries())wait(j+2*k,o+3.024,0,z,rand(1.25,1.99))
    wait(k+1,o-1.95,0,-4.452,2.12)
  }
  for(const [i,p] of [[-11.5,top,32.4,-.52],[-9.25,top,43.82,1.1],[4.25,top,53.5,.047],[10.42,top,44.1,2.87],
    [19.72,street,52.8,2.1],[46.2,street,48.25,1.64],[46.64,street,49.27,2.233],[49.53,street,66.34,3.028],
    [60.37,street,99.32,.24],[59.47,street,99.34,-.29],[42.82,street,67.67,-.34],[56.37,street,72.59,-.7]].entries())wait(i,...p)
  for(const [i,p] of [
    [29.243,L.b3,69.993,3.17],[36.594,L.b3,69.99,2.44],[38.28,L.b3,79.11,.29],[123.1,L.b3,79.05,.28],
    [52.32,L.b3,70.34,3.137],[99.242,L.b3,79.09,.03],[134.33,L.b3,79.23,.56],[116.74,L.b3,70.23,2.61],
    [259.11,L.b5,59.62,1.62],[258.368,L.b5,67.491,1.72],[251.734,L.b5,54.12,-1.56],
    [34.413,L.b1,82.932,.09],[32.59,L.b1,83.498,-.27],
    [246.908,L.b4,82.44,1.66],[245.73,L.b4,81.766,1.763],[236.81,L.b4,70.589,2.94]
  ].entries())wait(i,...p)
  const showCafe=patrons(parent,figures,stand)
  const shade=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),shadow,crowd.length+queuing.length)
  shade.frustumCulled=false;parent.add(shade)
  const mat=new T.Matrix4().makeScale(1.16,1,.84)
  const contact=(x,y,z)=>shade.setMatrixAt(shade.count++,mat.setPosition(x,y+.022,z))
  return (w,enabled=true)=>{
    parent.visible=enabled&&w.s<w.r.mark.logo
    if(!parent.visible)return
    showCafe(w)
    const range=low?32:49,near=[]
    const inRange=(x,z,y)=>{
      const d=(x-w.x)**2+(z-w.z)**2
      if(y<0)return w.r.metro&&d<range*range&&Math.abs(w.y-y)<3.4&&w.s<w.r.mark.east
      return d<range*range && (y===street?w.s>(w.r.metro?w.r.mark.east-3:w.r.mark.upper):!w.r.metro&&(y===top?w.s<w.r.mark.trees:w.s<w.r.mark.bend))
    }
    for(const g of groups)g.reset()
    shade.count=0
    for(const mesh of queuing){
      const {x,y,z}=mesh.position
      mesh.visible=inRange(x,z,y)
      if(mesh.visible){contact(x,y,z);near.push({x,z})}
    }
    for(const person of crowd){
      let [x,z,heading,dist,speed]=person.path(w)
      const {y}=person
      if(y<0){[x,z]=stationPoint(x,z);heading+=stationFrame.yaw}
      if(!inRange(x,z,y)){person.side=0;continue}
      for(const p of near){
        const dx=x-p.x,dz=z-p.z
        if(Math.abs(dx)>.69||Math.abs(dz)>.69)continue
        const delta=Math.hypot(dx,dz)
        if(delta<.662 && delta>.001){
          const shift=.662/delta-1
          x+=dx*shift;z+=dz*shift
        }
      }
      // Pass on a consistent side, even when initially on a collision
      // course. Moving laterally over two metres avoids abrupt disappearances
      // and prevents the oncoming walker sliding backwards in front of us.
      const dx=x-w.x,dz=z-w.z,distEye=Math.hypot(dx,dz)
      if(distEye<2.22){
        const nx=cos(heading),nz=-sin(heading)
        const lateral=nx*dx+nz*dz
        if(!person.side||person.version!==w.version||person.view!==w.tour){
          person.side=lateral>=0?1:-1
          person.version=w.version;person.view=w.tour
        }
        const clearance=y===L.b1?1.282:.988
        const space=clamp(clearance-lateral*person.side,0,1.33)
        const cross=smooth(2.22,.69,distEye)*space*person.side
        x+=nx*cross;z+=nz*cross
      }else person.side=0
      near.push({x,z})
      groups[person.id].place(person,x,y+.013,z,heading,dist,speed)
      contact(x,y,z)
    }
    for(const g of groups)g.upload()
    shade.instanceMatrix.needsUpdate=true
  }
}
