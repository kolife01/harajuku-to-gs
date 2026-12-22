import * as T from 'three'

export const images={}
export const asset = name => window.HARAJUKU_ASSETS?.[name] ?? './art/'+name
export async function loadArt(progress) {
  const pack={
    coffeePrint:'coffee-collage.webp',sky:'sky.jpg',metal:'corrugated_iron.jpg',grain:'concrete_floor.jpg',
    stone:'concrete_floor_worn_001.jpg',rust:'rusty_metal_04.jpg',
    gravel:'gravel_stones.jpg',bark:'bark_brown_02_diff_1k.webp',
    road:'worn_asphalt_diff_2k.webp',paver:'concrete_pavement_diff_1k.webp',
    facades:'facades.webp',shops:'shopfronts.webp',posters:'posters.webp',campaign:'campaigns.webp',
    people:'people.bin',walking:'walking.bin'
  }
  // Tiling random field for directional wood pores and old paint. Generated
  // once, with mipmaps to keep sub-pixel fibres stable while walking.
  const seed=new Uint8Array(256*256)
  let k=16196
  for(let i=0;i<seed.length;i++){
    k=(Math.imul(1664525,k)+1013904223)>>>0
    seed[i]=k>>>24
  }
  const field=new T.DataTexture(seed,256,256,T.RedFormat)
  field.wrapS=field.wrapT=T.RepeatWrapping
  field.generateMipmaps=true;field.magFilter=T.LinearFilter
  field.minFilter=T.LinearMipmapLinearFilter;field.needsUpdate=true
  images.noise=field
  const loader=new T.TextureLoader()
  let count=0
  await Promise.all(Object.entries(pack).map(async ([name,path])=>{
    let obj
    if(path.endsWith('.bin')){
      const res=await fetch(asset(path))
      if(!res.ok)throw new Error('Missing '+path)
      obj=await res.arrayBuffer()
    }else{
      obj=await loader.loadAsync(asset(path))
      obj.wrapS=obj.wrapT=T.RepeatWrapping
      obj.anisotropy=4
      obj.colorSpace=T.SRGBColorSpace
    }
    images[name]=obj
    progress(++count/Object.keys(pack).length)
  }))
}
export const reflected={value:null}
export const reflection={value:null}, project={value:new T.Matrix4()}, reflecting={value:-50}
const made=new Map()
const position= `
varying vec3 vSite, vLocal;
`
const sh= `
uniform sampler2D grainMap,stoneMap,finishMap,randomField;
float fibers(vec2 uv){return texture2D(randomField,uv/256.).r-.5;}
uniform samplerCube uMirror;
uniform sampler2D polished;
uniform mat4 project;
uniform float reflecting;
float noiseAt(vec2 p){
  vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
vec3 toneField(vec3 p,vec3 n){
  vec3 field=vec3(1.);
  // Light reflected by the platform canopy and fluorescent fixtures.
  if(p.z < 13. && p.y < 4.82 && p.x < 7.){
    float side=p.x+step(p.x,-4.5)*10.5;
    float edge=smoothstep(.12,4.,side);
    float pool=exp(-.8*abs(side-2.1))*(.83+.17*cos(1.571*p.z));
    field=(vec3(.98,1.,1.03)*(.86+.32*edge)+.43*pool);
    field*=.67+.33*smoothstep(-.21,.45,p.y);
  }
  if(p.z>12. && p.z < 57. && p.x < 18. && p.y>5.){
    float bright=smoothstep(-10.,-3.,p.x);
    field=vec3(1.05,1.032,1.03)*(.94+.28*bright);
    if(p.z>40.)field*=vec3(1.05,1.,.95)*(.96+.1*cos(p.x*1.64));
  }
  // In the building, downlights, side lighting from the staircase and
  // reflected light off the entrance sign are evaluated in world space.
  if(p.z>100.04 && p.x>22. && p.x<60. && p.y<6.63){
    float x=p.x,z=p.z,h=p.y;
    float wash=exp(-.74*abs(x-57.76));
    vec3 upper=vec3(1.18,.972,.73)*(.71+.49*wash+.42*exp(-.95*abs(x-50.6))+.21*cos(z*1.75));
    upper+=vec3(1.,.97,.94)*.53*exp(-.63*length(p-vec3(50.5,4.92,104.76)));
    float glowWall=.25*max(0.,cos((z-110.68)*2.39))*(1.-smoothstep(.6,2.25,abs(h-2.58)));
    vec3 lobby=vec3(1.19,1.09,.99)*(.95+.057*cos(z*2.12)+.16*smoothstep(1.75,2.62,h)+glowWall);
    lobby=mix(lobby,vec3(1.27,1.,.84)*(.71+.14*cos(x*2.14)),smoothstep(47.8,49.,x));
    vec3 stair=vec3(1.26,1.021,.763)*(.915+.128*cos(x*2.1)+.14*cos(z*2.17));
    float rx=abs(x-46.46);
    float rz=z-131.65;
    // Interior light is a set of overlapping pools with warm bounce from
    // plywood, a cooler downlight over the desk, and spill from the sign.
    float ry=h+3.6;
    float beam=pow(.5+.5*cos((rz-1.142)*2.49),3.);
    float edge=min(6.76-rx,17.78-rz);
    float surround=smoothstep(.0,.98,edge);
    float lift=smoothstep(1.05,2.62,ry);
    float panel=exp(-1.9*abs(rx-3.69))*(.65+.35*beam);
    float spot=pow(.5+.5*cos((rx-.18)*2.92),2.)*beam;
    float intensity=.886+(.213+.489*lift)*spot+.13*smoothstep(1.4,2.9,rx);
    float sign=exp(-1.12*abs(rz-4.84)-.75*rx);
    vec3 campus=vec3(1.142,1.016,.922)*intensity;
    campus+=vec3(.03,.41,1.)*(.082+1.22*lift)*sign;
    campus+=vec3(.99,.741,.496)*panel*.852;
    campus+=vec3(1.13,.745,.387)*exp(-.73*abs(rz-7.53)-.617*abs(rx-4.09));
    campus+=vec3(.864,.916,1.)*exp(-.77*abs(rx-3.82)-.72*abs(rz-15.29))*.485;
    campus+=vec3(.947,.92,.836)*(.31+.44*lift)*exp(-1.48*abs(rz-17.11))*(.54+.5*cos((rx-.338)*2.57));
    campus+=vec3(.89,.94,1.)*exp(-1.1*abs(rx-5.41)-1.18*abs(rz-16.04))*(.56+.13*lift);
    campus+=vec3(.79,.63,.46)*exp(-1.01*abs(rx-6.02))*pow(.49+.49*cos(rz*2.6),1.7);
    campus+=vec3(.03,.231,.479)*exp(-1.09*abs(rz-16.63)-1.11*rx-1.275*abs(ry-.8));
    campus*=mix(.58,1.,smoothstep(-.07,.67,ry))*(.87+.13*surround);
    float reception=smoothstep(1.,2.96,x-46.46)*(1.-smoothstep(4.92,5.64,rz));
    float dome=exp(-2.67*length(vec2(rx-3.31,min(abs(rz-1.369),abs(rz-3.35))))-3.1*abs(ry-.903));
    campus=campus*(1.-.21*reception)+vec3(1.3,1.024,.67)*dome*2.5;
    float landingPool=exp(-1.11*abs(rz+5.19));
    campus+=vec3(.41,.329,.213)*landingPool*(.31+.69*max(0.,-n.y));
    vec3 below=mix(campus,stair,smoothstep(47.56,48.6,x)*(1.-smoothstep(127.6,129.,z)));
    float opening=smoothstep(122.13,123.25,z)*smoothstep(46.7,47.49,x);
    vec3 litRoom=mix(below,lobby,smoothstep(-.544,-.04,h)*(1.-opening));
    float upperZone=(1.-smoothstep(108.78,110.,z))*max(smoothstep(2.71,3.25,h),smoothstep(51.,52.76,x));
    field=mix(litRoom,upper,upperZone)*(1.+.09*max(0.,-n.y));
  }
  if(p.y< -4.04 || (p.z<112. && p.y< -1.8) || (p.z<112. && p.y<2.98 && p.x>17. && p.x<45.32)){
    float floorLevel=p.y<-22.1?-27.36:p.y<-16.?-21.24:p.y<-8.?-13.93:-5.26;
    float localY=p.y-floorLevel;
    float col=abs(n.y);
    float pool=.13*cos(p.x*1.53)+.086*cos(p.z*1.62);
    float lit=1.32+pool+.14*max(0.,-n.y)+.14*smoothstep(1.68,2.66,localY);
    field=vec3(1.042,1.043,.984)*lit*(.69+.31*smoothstep(-.02,.52,localY)+.16*max(0.,n.y));
    if(p.x>13. && p.x<25. && p.z>89. && p.z<105. && p.y> -6.){
      float edge=min(22.12-p.x,min(p.x-14.3,p.z-91.27));
      float windowLight=smoothstep(-.34,.73,edge);
      float hot=exp(-.74*abs(p.z-92.77)-.77*abs(p.x-18.17));
      float bar=exp(-.51*abs(p.z-95.85));
      float rim=exp(-.69*abs(p.z-98.25))*exp(-.83*abs(p.x-21.04));
      float cone=1.+.22*sin(3.13*p.z)*cos(3.55*p.x);
      vec3 coffee=vec3(1.22,.803,.411)*cone*(.64+.58*bar+1.15*hot);
      coffee+=vec3(1.51,.793,.356)*rim+vec3(1.68,.93,.46)*hot+vec3(.72,.34,.157)*pow(max(0.,n.y),1.4)*bar;
      field=mix(field,coffee,windowLight);
    }
    if(p.z>99.3 && p.x>41.5 && p.y>.25)field=mix(field,vec3(1.),smoothstep(.3,3.,p.y));
  }
  return field;
}
`
export function finish(kind='paint'){
  if(made.has(kind))return made.get(kind)
  const smooth=kind==='steel' || kind==='gold'
  const mat=new T.MeshPhongMaterial({specular:smooth?0x787875:0x202123,shininess:smooth?68:24})
  mat.customProgramCacheKey=()=> 'harajuku-'+kind
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,{
      uMirror:reflected,randomField:{value:images.noise},finishMap:{value:kind==='dark'?images.rust:kind==='pavers'?images.paver:images.metal},grainMap:{value:images.grain},stoneMap:{value:images.stone},
      polished:reflection,project,reflecting
    })
    s.vertexShader=position+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 loc=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      loc=instanceMatrix*loc;
    #endif
    vLocal=loc.xyz;
    vSite=(modelMatrix*loc).xyz;`)
    s.fragmentShader='#define MAT_'+kind.toUpperCase()+'\n'+position+sh+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 eye=normalize(cameraPosition-vSite);
    float grazing=clamp(1.-abs(dot(n,eye)),.0,1.);
    vec2 surfUV=mix(vec2(vSite.x+vSite.z,vSite.y),vSite.xz,step(.62,abs(n.y)));
    vec3 tint=diffuseColor.rgb;
    float grain=texture2D(grainMap,surfUV*.39).r;
    float worn=texture2D(stoneMap,surfUV*.314).r;
    outgoingLight*=toneField(vSite,n);
    #if defined(MAT_STEEL) || defined(MAT_GOLD)
      vec3 r=reflect(-eye,n);
      float shine=pow(max(0.,1.-abs(r.y-.28)*1.53),7.);
      outgoingLight*=vec3(.88,.92,1.)*(.86+worn*.5);
      outgoingLight+=vec3(.13,.145,.17)*(.68+grazing*grazing)*(.36+1.21*shine);
      vec3 env=textureCube(uMirror,r,3.35).rgb;
      outgoingLight=mix(outgoingLight,env,.12+.27*grazing*grazing);
      float metalDetail=texture2D(finishMap,surfUV*vec2(.37,.56)).r;
      outgoingLight*=.864+.082*sin(vSite.y*8.)+.045*cos(vSite.z*1.4)+metalDetail*.112;
      #ifdef MAT_GOLD
        outgoingLight*=vec3(1.27,.81,.34);
        outgoingLight+=vec3(.68,.359,.139)*pow(1.-abs(r.y),8.);
      #endif
    #elif defined(MAT_ASHLAR)
      vec2 uv=surfUV/vec2(.935,.342);
      vec2 spread=fwidth(uv);
      uv.x+=mod(floor(uv.y),2.)*.5;
      vec2 line=abs(fract(uv+.5)-.5);
      vec2 edge=smoothstep(vec2(.0003),vec2(.0038,.009)+min(vec2(.031),spread*.75),line);
      float grainy=texture2D(stoneMap,surfUV*.57).g;
      outgoingLight*=1.+.117*fibers(surfUV*4.95)+.11*fibers(surfUV*15.1);
      float variation=.746+.14*noiseAt(floor(uv))+.35*grain+.34*grainy;
      outgoingLight*=variation*(.48+.52*edge.x*edge.y);
      outgoingLight*=.938+.25*max(.0,cos(vSite.z*4.59-.8))*smoothstep(-4.51,-2.34,vSite.y);
    #elif defined(MAT_PANELS) || defined(MAT_TILE) || defined(MAT_CEIL) || defined(MAT_RIB)
      vec2 uv=surfUV;
      #if defined(MAT_TILE)
        uv/=vec2(.187,.083);
        // Offset the brick courses after measuring the pixel footprint.
      #elif defined(MAT_CEIL)
        uv=vSite.xz/vec2(.124,3.707);
      #elif defined(MAT_RIB)
        float ridges=uv.x*19.7;
        float pixels=fwidth(ridges);
        float f=abs(fract(ridges)-.5);
        // Filter the fine comb and its specular stripe before they alias.
        float groove=smoothstep(.075-.42*pixels,.21+.42*pixels,f);
        float rib=.67+.44*groove+.16*cos(ridges*6.283185);
        outgoingLight*=mix(rib,.983, smoothstep(.167,.59,pixels));
        uv/=vec2(1.64,3.4);
      #else
        uv/=vec2(1.08,1.38);
      #endif
      vec2 footprint=fwidth(uv);
      float width=clamp(max(footprint.x,footprint.y)*.35,.001,.28);
      #if defined(MAT_TILE)
        uv.x+=.5*mod(floor(uv.y),2.);
      #endif
      float seam=min(abs(fract(uv.x+.5)-.5),abs(fract(uv.y+.5)-.5));
      #if defined(MAT_TILE)
        float join=.279+.721*smoothstep(.002,.043+min(.06,width),seam);
      #else
        float join=.51+.49*smoothstep(.0,.009+min(.03,width),seam);
      #endif
      float lum=.91+.05*noiseAt(floor(uv))+.15*grain;
      join=mix(join,.975,smoothstep(.032,.196,width));
      outgoingLight*=lum*join;
      vec3 ray=reflect(-eye,n);
      float sheen=pow(max(.0,1.-abs(ray.y-.224)*3.4),8.);
      outgoingLight+=vec3(.129,.147,.176)*join*(.42+1.64*grazing*grazing)*sheen;
    #elif defined(MAT_WOOD) || defined(MAT_WALNUT)
      vec2 board=surfUV.yx;
      #ifdef MAT_WALNUT
        board=surfUV;
      #endif
      float bend=.012*fibers(board*vec2(4.53,7.906))+.164*fibers(board*vec2(1.293,3.631));
      float lut=board.y+bend;
      float rings=fibers(vec2(board.x*1.95,lut*49.92));
      float fiber=fibers(vec2(board.x*8.3,lut*148.1));
      float pore=fibers(vec2(board.x*29.,lut*751.));
      float value=fibers(vec2(board.x*12.,board.y*14.));
      float pattern=.39*rings+.361*fiber+.43*pore+.128*value+.53*(grain-.373);
      #ifdef MAT_WALNUT
        outgoingLight*=vec3(1.,.944,.861)*(1.+pattern);
        outgoingLight+=vec3(.056,.044,.032)*pow(grazing,2.5);
        outgoingLight*=.66+.34*smoothstep(-3.46,-2.609,vSite.y);
      #else
        outgoingLight*=.94+.47*pattern;
      #endif
    #elif defined(MAT_STONE) || defined(MAT_PAVERS) || defined(MAT_DARK) || defined(MAT_MARBLE)
      vec2 grid=surfUV/.6;
      #ifdef MAT_PAVERS
        grid=surfUV/vec2(.585,.315);
        grid.x+=.4*mod(floor(grid.y),2.);
      #endif
      #ifdef MAT_MARBLE
        grid=surfUV/.85;
      #endif
      float v=noiseAt(floor(grid));
      vec2 seam=smoothstep(vec2(.002),vec2(.007)+fwidth(grid)*.5,abs(fract(grid+.5)-.5));
      float join=mix(.42,1.,seam.x*seam.y);
      join=mix(join,1.,smoothstep(8.,26.,length(vViewPosition)));
      float variation=.48+.8*grain+.46*worn+.117*v;
      #ifdef MAT_PAVERS
        variation*=.754+v*.361+.24*texture2D(finishMap,surfUV*.27).g;
      #endif
      #ifdef MAT_MARBLE
        variation=.8+.19*grain+.28*texture2D(stoneMap,surfUV*1.87).g;
      #endif
      #ifdef MAT_DARK
        vec2 q=surfUV*.241;
        vec2 alt=mat2(.936,.352,-.352,.936)*surfUV;
        float oxide=texture2D(finishMap,q).g;
        float detail=texture2D(finishMap,alt*.476).g;
        float erosion=texture2D(stoneMap,alt*.27).r-.092;
        float flake=fibers(alt*9.3)*.169+fibers(surfUV*40.)*.131+fibers(surfUV*148.)*.079;
        float dry=clamp(oxide*2.41+detail*1.46+3.9*erosion+1.4*(grain-.382)+flake,.0,1.);
        float paint=smoothstep(.102,.338,dry);
        float wearField=fibers(surfUV*2.14)+.6*fibers(alt*3.71);
        float crack=abs(fibers(surfUV*.433)+.156*wearField+.042*flake);
        float line=1.-smoothstep(.0,.004+min(.014,.52*fwidth(crack)),crack);
        float etch=clamp(1.-.8*length(fwidth(surfUV))*18.,.0,1.);
        variation=(.54+.646*paint+.479*dry+3.27*erosion+.7*(grain-.394)+.196*wearField)*(1.-.28*line*etch);
        variation*=1.+.15*fibers(surfUV*.72);
        outgoingLight+=vec3(.024,.022,.02)*(.41+.73*paint)*max(0.,cos(vSite.x*2.73+.83));
        outgoingLight+=vec3(.016,.096,.221)*(.27+.74*paint)*exp(-.92*abs(vSite.x-46.46)-1.25*abs(vSite.z-136.1));
        join=1.;
      #endif
      outgoingLight*=variation*join;
      if(n.y>.89 && abs(vSite.y-reflecting)<.047){
        vec4 q=project*vec4(vSite,1.);
        vec2 uv=q.xy/q.w;
        vec2 jitter=vec2(grain-.4,worn-.21);
        float spread=1.;
        #ifdef MAT_DARK
          spread=1.43;
        #endif
        #ifdef MAT_PAVERS
          spread=2.1;
        #endif
        vec3 env=vec3(0.);
        for(int i=0;i<7;i++){
          float a=float(i)*2.4;
          vec2 offset=spread*(jitter*vec2(.027,.078)+vec2(sin(a)*.006,cos(a)*.012)*sqrt(float(i)));
          env+=texture2D(polished,uv+offset).rgb;
        }
        env/=7.;
        float reflectance=.073+.32*pow(grazing,3.);
        #ifdef MAT_PAVERS
          reflectance*=.24;
        #endif
        #ifdef MAT_DARK
          reflectance*=.202;
        #endif
        outgoingLight=mix(outgoingLight,env,reflectance*(1.29-worn));
      }
    #else
      outgoingLight*=.855+.274*grain+.16*worn;
    #endif
    #include <opaque_fragment>`)
  }
  made.set(kind,mat)
  return mat
}
export const metal=finish('steel'), gold=finish('gold'), wood=finish('wood')
export const stone=finish('stone'), pavers=finish('pavers'), marble=finish('marble'), dark=finish('dark')
export const glass=new T.MeshPhongMaterial({color:0x577d89,specular:0xb7d6e9,transparent:true,opacity:.16,shininess:58,depthWrite:false,side:T.DoubleSide})
glass.onBeforeCompile=s=>{
  s.uniforms.uMirror=reflected
  s.fragmentShader='uniform samplerCube uMirror;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 rr=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
    outgoingLight+=textureCube(uMirror,rr,2.5).rgb*.66;
    diffuseColor.a+=.24*edge;
    #include <opaque_fragment>`)
}
