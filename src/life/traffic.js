// Vehicle coachwork adapted from the Shibuya Dusk street scene.
import {T,PI,TAU,metal,iron,ink,white,warm,Batch} from './batch.js'
import {group,shadow,canvas,type,rect} from '../world.js'
import {reflected} from '../surface.js'
import {street,crossingCycle} from '../route.js'
import {progressAt,lanes} from './waves.js'

const rubber=0x15161d,glass=0x182933,steel=0xa8b1b8
// Loft a painted panel through rounded cross sections along the direction of travel.
function body(b,profile,col,shine){
  const p=[],idx=[],uv=[]
  const section=[[-.71,1],[.71,1],[.94,.955],[1,.82],[1,.17],[.88,.026],
    [.66,0],[-.66,0],[-.88,.026],[-1,.17],[-1,.82],[-.94,.955]]
  const n=section.length
  for(const [j,[x,lo,hi,w,shoulder=.92]] of profile.entries()){
    for(let i=0;i<n;i++){
      const [z,h]=section[i]
      p.push(x,lo+(hi-lo)*h,w*z*(1+(shoulder-1)*h))
      uv.push(i/n,j/profile.length)
      if(!j)continue
      const a=(j-1)*n+i,c=(j-1)*n+(i+1)%n
      idx.push(a,c,a+n,c,c+n,a+n)
    }
  }
  const end=(profile.length-1)*n
  for(let i=1;i<n-1;i++)idx.push(0,i+1,i,end,end+i,end+i+1)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  b.add(g,0,0,0,1,1,1,col,shine)
}
function wheels(b,axles,z,r){
  const bucket=b.bins.get('')
  bucket.hubs=new Array(bucket.spec.length*2).fill(0)
  for(const side of [-1,1])for(const x of axles){
    const w=b.local(x,r,z*side,side===1?0:PI,PI/2)
    w.pole(0,0,0,r,.216,rubber,0,26)
    w.pole(0,.107,0,r*.933,.012,0x17191f,-.085,24)
    w.pole(0,.117,0,r*.729,.024,steel,-.72,24)
    w.pole(0,.131,0,r*.653,.012,0x12151c,-.14,24)
    w.pole(0,.137,0,r*.457,.006,0x505258,-.21,16)
    w.pole(0,.14,0,r*.217,.03,metal,-.67,12)
    w.pole(0,.159,0,r*.099,.011,0x151925,-.32,8)
    for(let i=0;i<5;i++){
      const spoke=w.local(0,0,0,i*TAU/5)
      spoke.rod([0,.147,r*.128],[r*.13,.139,r*.684],.017,steel,-.58,6,.62)
      spoke.rod([0,.147,r*.128],[-r*.13,.139,r*.684],.017,steel,-.58,6,.62)
    }
    while(bucket.hubs.length<bucket.spec.length*2)bucket.hubs.push(x,r)
  }
}
function car(b,label,kind){
  const taxi=kind==='cab'||kind==='gold'
  const van=kind==='van'
  const col=kind==='cab'?0x141927:kind==='gold'?0xf6a722:van?0xcdd1d5:0x6c7584
  const high=van?1.791:taxi?1.622:1.449
  const back=van?-2.03:taxi?-1.73:-1.38
  body(b,[[-2.31,.31,.818,.731],[-2.2,.235,.972,.846],[-1.92,.192,.996,.881],[-1.45,.178,.994,.898],
    [1.32,.184,.934,.916],[1.67,.186,.912,.884],[2.13,.218,.854,.872],[2.32,.294,.765,.765]],col,-.72)
  body(b,[[van?-2.209:-2.06,.88,1.019,.815],[back-.09,.844,high-.113,.848,.848],[back+.21,.85,high,.847,.806],
    [.265,.857,high,.873,.837],[.626,.869,high-.074,.852,.848],[1.328,.889,.977,.809,.988]],glass,-.89)
  body(b,[[back-.049,high-.11,high-.071,.634],[back+.109,high-.048,high+.031,.716],[.253,high-.027,high+.023,.738],
    [.624,high-.103,high-.072,.643]],col,-.73)
  for(const side of [-1,1]){
    const s=b.local(0,0,0,side===1?0:PI)
    for(let xx of [back+.08,-.456,.618]){
      s.rod([side*xx,high-.05,.683],[side*(xx===.618?1.267:xx-.054),.879,.86],.048,xx===-.456?ink:col,-.31,6)
    }
    for(const x of [-1.476,1.453]){
      for(let i=0;i<13;i++){
        const part=s.local(side*x,.318,.878,0,0,PI*(.035+i*.93/12))
        part.box(.353,0,.001,.032,.096,.036,0x25262f,-.29)
        part.box(.376,0,-.001,.016,.11,.036,col,-.34)
      }
    }
    s.box(0,.903,.864,3.723,.029,.023,steel,-.68)
    s.box(0,.967,.846,3.238,.029,.036,ink,-.13)
    s.box(-.012,.276,.904,2.149,.065,.032,iron,-.34)
    for(const dx of [-.364,.995]){
      s.rod([side*dx,.367,.901],[side*(dx+.015),.88,.861],.009,ink,0,4)
      s.box(side*(dx+.189),.82,.888,.156,.035,.04,col,-.41)
    }
    s.box(0,.368,.901,3.67,.032,.024,iron,-.51)
    for(const xx of [-1.47,-.233]){
      s.box(side*xx,.837,.894,.209,.037,.024,steel,-.72)
      s.box(side*(xx-.118),.656,.903,.014,.48,.014,ink)
    }
    if(taxi){
      s.box(0,.71,.907,3.81,.077,.021,kind==='gold'?0x26523a:0xd6c493,-.11)
      s.pane(0,.564,.926,.69,.231,'signs',label('TAXI',3.2,'#162337','#f8ecd2','',{size:120}),white,.82)
    }
    s.rod([side*1,.982,.825],[side*.939,1.109,1.009],.036,col)
    s.ball(side*.922,1.113,1.015,.115,.081,.135,col,-.64)
  }
  const face=b.local(2.322,0,0,PI/2)
  face.box(0,.56,.003,1.033,.336,.034,ink,-.29)
  for(let i=0;i<6;i++)face.box(0,.426+i*.054,.023,1.011,.014,.017,steel,-.75)
  face.box(0,.285,.01,1.41,.091,.043,iron,-.42)
  face.pane(0,.457,.053,.367,.18,'signs',label('10-86',2.16,'#133c2e','#f2f8dc','',{size:108}),white,1.11)
  for(const side of [-1,1]){
    face.box(.644*side,.708,.019,.357,.128,.076,0xfff4d5,7.8)
    face.box(.676*side,.42,.024,.135,.066,.061,warm,5.5)
    face.box(.83*side,.711,-.074,.034,.082,.176,0xffbf41,3.1)
    b.box(-2.31,.72,.617*side,.052,.187,.329,0xff1a0a,3.71)
    b.box(-2.302,.738,.62*side,.083,.041,.304,0xffb437,1.43)


  }
  b.box(-2.337,.46,0,.043,.18,.348,0xd5dfcd,.72)
  if(taxi){
    b.box(-.16,high+.069,0,.462,.112,.316,ink)
    b.ball(-.16,high+.183,0,.227,.128,.157,kind==='gold'?0xffffdc:0x9ed8fd,3,12)
    b.box(1.251,1.055,-.426,.04,.131,.312,0xff250c,2.18)

  }
  wheels(b,[-1.476,1.453],.83,.334)
}

export function makeTraffic(low){
  const parent=group()
  parent.visible=false
  const paint=new T.MeshPhongMaterial({vertexColors:true,shininess:88,specular:0x393639})
  paint.onBeforeCompile=s=>{
    s.uniforms.pano=reflected
    s.vertexShader='attribute vec2 hub;attribute float spin;attribute float flux;varying float coat;varying vec3 loc;\n'+s.vertexShader
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
        mat2 turn=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
        if(hub.y>.1)objectNormal.xy=turn*objectNormal.xy;
      `)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        if(hub.y>.1)transformed.xy=hub+turn*(transformed.xy-hub);
        coat=flux;
        loc=(instanceMatrix*vec4(transformed,1.)).xyz;
      `)
    s.fragmentShader='uniform samplerCube pano;varying float coat;varying vec3 loc;\n'+s.fragmentShader
      .replace('#include <opaque_fragment>',`
        vec3 n=inverseTransformDirection(normal,viewMatrix);
        vec3 d=normalize(loc-cameraPosition);
        float edge=pow(1.-abs(dot(n,d)),3.);
        vec3 env=textureCube(pano,reflect(d,n),1.92).rgb;
        outgoingLight=mix(outgoingLight,env,clamp(-coat,0.,1.)*(.13+.34*edge+step(coat,-.82)*.16));
        outgoingLight+=diffuseColor.rgb*max(coat,0.)*.39;
        #include <opaque_fragment>
      `)
  }
  const signs=new T.MeshBasicMaterial({map:canvas(512,256,(c)=>{
    rect(c,'#142338',0,0,512,128);type(c,'TAXI',256,65,109,'#f4f1d4')
    rect(c,'#183e33',0,128,512,128);type(c,'10-86',256,192,93,'#ebf0d7')
  })})
  const label=name=>[.01,name==='TAXI'?.51:.01,.98,.48]
  const kinds=['cab','van','coupe','gold']
  const models=kinds.map(kind=>{
    const b=new Batch()
    car(b,label,kind)
    const hubs=b.bins.get('').hubs
    const bin=b.finish({'':paint,signs}),parts=[]
    for(const model of bin.children){
      const geo=model.geometry
      const mesh=new T.InstancedMesh(geo,model.material,lanes.length*3)
      if(model.material===paint){
        geo.setAttribute('hub',new T.Float32BufferAttribute(hubs,2))
        geo.setAttribute('spin',new T.InstancedBufferAttribute(new Float32Array(lanes.length*3),1))
      }
      mesh.receiveShadow=true;mesh.frustumCulled=false
      parent.add(mesh);parts.push(mesh)
    }
    return parts
  })
  const contact=new T.InstancedMesh(new T.PlaneGeometry(6.43,3.37).rotateX(-PI/2),shadow,lanes.length*3)
  contact.frustumCulled=false;parent.add(contact)
  const matrix=new T.Matrix4(),all=[...models.flat(),contact]
  return w=>{
    parent.visible=w.s>(w.r.metro?w.r.mark.east-3:w.r.mark.upper)&&w.s<w.r.mark.logo
    if(!parent.visible)return
    for(const mesh of all)mesh.count=0
    for(const [i,lane] of lanes.entries()){
      for(let j=0;j<(low?2:3);j++){
        const {x,z,d}=progressAt(lane,j,w.signalTime)
        if(Math.hypot(x-w.x,z-w.z)>(low?46:76))continue
        const parts=models[(i*5+j*3)%4]
        matrix.makeRotationY(lane.a).setPosition(x,street-.049,z)
        for(const part of parts){
          const spin=part.geometry.attributes.spin
          if(spin)spin.setX(part.count,-d/.334)
          part.setMatrixAt(part.count++,matrix)
        }
        contact.setMatrixAt(contact.count++,matrix.setPosition(x,street-.027,z))
      }
    }
    for(const mesh of all){
      mesh.visible=!!mesh.count
      mesh.instanceMatrix.needsUpdate=true
      const spin=mesh.geometry.attributes.spin
      if(spin)spin.needsUpdate=true
    }
  }
}
