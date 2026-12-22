import {Reflector} from 'three/addons/objects/Reflector.js'
import {T,world,zones,pi,half} from './world.js'
import {reflected,reflection,project,reflecting,images} from './surface.js'
import {clamp,smooth,base} from './route.js'
import {optics} from './optics.js'
function sky(){
  const dome=new T.Mesh(new T.SphereGeometry(405,36,20),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,uniforms:{panorama:{value:images.sky}},
    vertexShader:`varying vec3 dir;
    void main(){dir=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
    fragmentShader:`uniform sampler2D panorama;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      float az=atan(d.x,-d.z)/6.283185;
      float h=asin(max(.005,d.y))/3.14159;
      vec3 col=texture2D(panorama,vec2(.72+az,.502+h*.89)).rgb;
      col*=vec3(.87,1.07,1.19);
      float sun=max(dot(d,normalize(vec3(-.66,1.,-.52))),0.);
      col+=vec3(1.,.85,.68)*(.24*pow(sun,6.)+3.*pow(sun,420.));
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`
  }))
  dome.renderOrder=90;dome.frustumCulled=false;world.add(dome)
}
export function makeRender(canvas,low){
  const renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance',alpha:false,antialias:false})
  renderer.info.autoReset=false
  const gl=renderer.getContext()
  const hdr=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')
  const camera=new T.PerspectiveCamera(64,1,.04,285)
  const shade=hdr?optics(renderer,low):(scene,eye)=>renderer.render(scene,eye)
  const sun=new T.DirectionalLight(0xffe3bf,3.34)
  const hemi=new T.HemisphereLight(0xe5f0ff,0xaca296,2.2)
  world.add(hemi,sun,sun.target)
  sun.position.set(-74,136,-24)
  sun.target.position.set(14,0,46)
  sun.castShadow=true
  sun.shadow.mapSize.setScalar(low?1536:3072)
  Object.assign(sun.shadow.camera,{left:-104,right:104,top:102,bottom:-102,near:10,far:370})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias=.023;sun.shadow.bias=-.00017
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  world.fog=new T.FogExp2(0xc3d6db,.0098)
  let economy=false
  let factor=1
  function resize(q=factor){
    factor=q
    let width=canvas.clientWidth||innerWidth,height=canvas.clientHeight||innerHeight
    camera.aspect=width/height
    camera.fov=camera.aspect<1?Math.min(95,67+49*(1-camera.aspect)):clamp(64-5*(camera.aspect-1.6),56,67)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.7,Math.sqrt((low?940000:2360000)/(width*height)))*factor)
    renderer.setSize(width,height,false)
  }
  resize()
  const floor=hdr&&!low?new Reflector(new T.PlaneGeometry(1,1),{textureWidth:672,textureHeight:408,multisample:0,clipBias:.00032}):null
  if(floor){
    floor.rotation.x=-half
    reflection.value=floor.getRenderTarget().texture
  }
  const env=[]
  let mirror
  function init(platforms){
    sky()
    mirror=world.getObjectByName('Landing mirror')
    if(mirror)mirror.visible=false
    const rt=new T.WebGLCubeRenderTarget(low?128:256,{type:hdr?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
    const probe=new T.CubeCamera(.086,135,rt)
    probe.position.set(3.874,1.59,-12.2)
    for(const v of platforms.lines)v.train.group.visible=false
    renderer.shadowMap.needsUpdate=true
    probe.update(renderer,world)
    env.push(rt.texture)
    const outer=rt.clone()
    new T.CubeCamera(.1,155,outer).translateX(34.5).translateY(6.1).translateZ(72.23).update(renderer,world)
    env.push(outer.texture)
    const indoor=rt.clone()
    new T.CubeCamera(.065,43,indoor).translateX(45).translateY(1.45).translateZ(111.4).update(renderer,world)
    env.push(indoor.texture)
    const underground=rt.clone()
    sun.intensity=0
    new T.CubeCamera(.075,39,underground).translateX(24.22).translateY(-3.72).translateZ(93.61).update(renderer,world)
    env.push(underground.texture)
    sun.intensity=3.34
    for(const v of platforms.lines)v.train.group.visible=true
    reflected.value=rt.texture
  }
  function draw(w,keepStill=false){
    renderer.info.reset()
    const {x,y,z,r,s}=w,m=r.mark
    const walking=!keepStill?Math.sin(w.distance*4.84)*w.stride:0
    camera.position.set(x,y+1.607+.014*walking,z)
    const narrow=clamp((1.07-camera.aspect)/.61)
    const startPan=-.143*narrow*clamp(1-s/9)
    // A portrait crop needs to include both the overhead Exit 1 arrow
    // and the kiosk. Inspection points can step back within the same aisle.
    const forkPan=r.metro&&w.tour<0?.104*narrow*Math.exp(-(((s-m.coffee)/2.86)**2)):0
    if(w.preview&&w.tour===0){
      camera.position.x+=.51*narrow
      camera.position.z-=2.944*narrow
    }
    // In landscape the side window and doorway fit side by side. Align closer
    // to the illuminated lintel in tall viewports, without moving indoors.
    const doorway=w.preview&&w.tour===2?narrow:0
    camera.position.z+=2.18*doorway
    camera.position.x-=.36*doorway
    camera.rotation.set(w.pitch,w.heading+pi+startPan+forkPan+.071*doorway,.0019*walking,'YXZ')
    camera.updateMatrixWorld()
    const metro=r.metro,subway=metro&&s<m.outside-1.7
    // The transfer tunnel extends past the area of the outdoor shadow map.
    // Keep direct sunlight out, then let daylight in as the stairs surface.
    sun.intensity=metro?3.34*smooth((s-m.exitL1)/(m.exitL2-m.exitL1)):3.34
    reflected.value=env[subway?3:s>m.ring?2:+(metro||s>m.left)]
    if(mirror)mirror.visible=s>m.doorTurn-3.75&&s<m.lower4+.5
    const visible={
      rail:!metro&&s<m.hall+2,rail2:!metro&&s<m.hall+2,line:!metro&&s<m.hall+8,
      deck:metro?s>m.east-3&&s<m.logo:s<m.safe1+12,station:s<m.logo+1&&(!metro||s>m.east-3),
      plaza:s>(metro?m.east-3:m.upper-9)&&s<m.logo+3,road:s>(metro?m.exitL2-1:m.upper)&&s<m.logo+2,
      shell:s>(metro?m.east-1:m.hall)&&s<m.lower1+2,
      fLine:r.n===4&&s<m.pass+5,fLink:r.n===4&&s<m.along+3,
      cLine:metro&&(r.n===3||s>m.north-3)&&s<m.hall+1,
      cUp:metro&&(r.n===3||s>m.chiyoda-3)&&s<m.concourse+5,
      mHall:metro&&(r.n===3||s>m.escalator-2)&&s<m.outside+.12,
      mStairs:metro&&s>m.coffee-5&&s<m.outside+4,exit:metro?s>m.exitUp+4&&s<m.logo+2:s>m.hall&&s<m.logo+2,
      hall:s>(metro?m.pavement-.12:m.hall)&&s<m.campus+3,base:s>m.entry-1&&s<m.glass+2,school:s>m.pantry-.9
    }
    for(const [k,v] of Object.entries(visible))zones[k].visible=v
    // One planar reflection is shared by every tile at the current elevation.
    const reflective=floor && !economy && ((!metro&&s<m.up-.15)||(s>m.upper+.05&&s<(metro?m.exitUp:m.east)-.21)||(s>m.down4-1.73))
    reflecting.value=-50
    if(reflective){
      const surface=s>m.down4-1.73?base:y
      floor.position.y=surface;floor.updateMatrixWorld()
      reflection.value=null
      floor.onBeforeRender(renderer,world,camera)
      reflection.value=floor.getRenderTarget().texture
      project.value.copy(floor.material.uniforms.textureMatrix.value).multiply(floor.matrixWorld.clone().invert())
      reflecting.value=surface
    }
    shade(world,camera)
  }
  return {renderer,camera,resize,init,draw,hdr:!!hdr,set economy(v){economy=v}}
}
