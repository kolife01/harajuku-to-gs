import {T,group,pi,half,sides,box,metal,steel,pole,rail,white,warm,art,face,type,label,rect,ao,glow,rng,flat,span} from '../world.js'
import {metropia as M} from '../metro-route.js'
import {finish,reflected,images} from '../surface.js'
import {floor,ceiling} from './fittings.js'
import {coffeeMark,roundel,shopLettering,smokeFree} from './shop-marks.js'
import {bakery} from './bakery.js'
import {cafe} from './cafe.js'
const {front,back,left,right,division}=M
const black=0x2d2928
const stone=finish('ashlar')
const rand=rng(714)
// Polished shop windows reflect the opposite passage most strongly at
// glancing angles. Keep through-views legible from the walking lane.
const pane=new T.ShaderMaterial({
  uniforms:{passage:{value:null}},transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`varying vec3 eye,n;
  varying float height;
  void main(){
    mat4 model=modelMatrix*instanceMatrix;
    vec4 p=model*vec4(position,1.);
    n=normalize(mat3(model)*normal);
    eye=p.xyz-cameraPosition;
    height=position.y+.5;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,
  fragmentShader:`varying vec3 eye,n;
  varying float height;
  uniform samplerCube passage;
  void main(){
    vec3 I=normalize(eye);
    float edge=pow(1.-abs(dot(normalize(n),I)),2.9);
    vec3 R=reflect(I,normalize(n));
    vec3 col=textureCube(passage,R,2.28).rgb;
    float lane=1.-smoothstep(.14,.46,height);
    float band=1.-smoothstep(.0,.13,abs(R.y-.282));
    vec3 sheen=vec3(.59,.626,.648)*(lane*.213+band*.317);
    gl_FragColor=vec4(min(col,vec3(1.2))*.56+vec3(.033,.047,.058)+sheen,.126+.432*edge+.163*lane);
    #include <colorspace_fragment>
  }`
})
pane.uniforms.passage=reflected
pane.userData.noCast=true
function cladding(g,x1,x2){
  const x=(x1+x2)/2,w=x2-x1
  box(g,stone,x,1.468,-.087,w,2.934,.17,0,0,0,0xd3c5ad)
  box(g,0x45403e,x,.092,-.093,w,.18,.196)
  box(g,metal,x,2.829,0,w,.027,.059)
  ao(g,x,0,0,w*1.78,.59)
}
function glazing(g,x,w,panes,open=false){
  const b=group(g,x,0,-.147)
  box(b,black,0,2.496,.052,w,.803,.185)
  box(b,0x222021,0,2.115,.053,w+.08,.077,.25)
  box(b,black,0,2.785,.046,w,.041,.24)
  for(const s of sides){
    box(b,black,s*(w/2-.042),1.448,.041,.084,2.888,.252)
    box(b,0x615449,s*(w/2-.036),1.448,.173,.02,2.888,.022)
  }
  const step=(w-.15)/panes
  for(let j=0;j<panes;j++){
    if(open&&j!==0&&j!==panes-1)continue
    const x=(j-(panes-1)/2)*step,z=j%2?.014:-.014
    box(b,black,x,.087,z,step,.152,.069)
    for(const s of sides)box(b,black,x+s*(step/2-.013),1.062,z,.026,2.064,.074)
    face(b,pane,x,1.116,z+.003,step-.041,1.936)
    if(open)box(b,0xaca497,x,.098,z+.046,step,.048,.034)
  }
  steel(b,0x736e62,0,.031,0,w,.038,.326)
}
function sideWindow(g){
  // On the Exit 1 side there is no store-name lintel or customer entrance.
  const w=group(g,14.32,0,left)
  cladding(w,back-14.32,-2.171)
  cladding(w,2.171,front-14.32)
  glazing(w,0,4.342,4)
  const s=group(w,2.227,0,.343,.278)
  steel(s,0xaca796,0,.03,0,.414,.021,.32)
  for(const u of sides)rail(s,metal,[.177*u,.024,0],[.177*u,1.217,0],.011)
  box(s,0x373434,0,1.013,.007,.351,.383,.017)
  face(s,smokeFree(),0,1.013,.019,.327,.356)
  ao(s,0,.006,0,.63,.46)
  steel(w,0x999488,-2.586,1.384,.018,.108,.193,.016)
  pole(w,0x24272b,-2.586,1.397,.031,.016,.016,half)
}
function history(g){
  // An original coffee collage sits in the alcove below the four spots.
  const h=group(g,3.633,0,0)
  box(h,0x50342a,0,1.412,-.055,2.262,2.826,.106)
  const artboard=new T.MeshBasicMaterial({map:images.coffeePrint,color:0xefeadd})
  face(h,artboard,0,1.346,.013,2.022,1.882)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.527
    pole(h,black,x,2.719,.307,.054,.24,.371)
    pole(h,warm,x,2.602,.264,.041,.032,.371)
    face(h,glow,x,2.374,.019,.816,1.018,0,0,0,0xc28450)
  }
}
function entrance(g,mark){
  const e=group(g,13.44,0,right,pi)
  cladding(e,1.275,2.502)
  cladding(e,-3.224,-2.34)
  cladding(e,-8.11,-5.142)
  history(e)
  box(e,black,-1.807,1.429,-.076,1.066,2.858,.153)
  box(e,0x211f1e,-1.807,1.047,.002,.916,2.089,.018)
  box(e,0x363536,-1.807,1.047,.016,.892,2.067,.022)
  for(const y of [.872,.953])pole(e,metal,-1.468,y,.064,.029,.091,half)
  for(const y of [.149,1.067,1.933])pole(e,metal,-2.249,y,.032,.013,.102)
  glazing(e,0,2.56,4,true)
  glazing(e,-4.183,1.922,1)
  steel(e,0x938578,-2.84,1.324,.027,.116,.212,.022)
  pole(e,0x3f4141,-2.84,1.305,.043,.021,.012,half)
  const sign=shopLettering()
  face(e,sign,0,2.461,.033,2.201,.613)
  face(e,label('モバイルオーダー','#005841','white',1,.21),.938,1.589,-.08,.273,.294)
  roundel(e,mark,1.862,2.152,0,.354)
  const a=group(e,1.837,0,.736,-.212)
  for(const u of sides)for(const v of sides)rail(a,black,[.266*u,.024,.316*v],[.266*u,1.083,0],.016)
  box(a,black,0,.68,.138,.577,.752,.038,0,-.293)
  const easel=art(373,510,(c,w,h)=>{
    rect(c,'#075346',0,0,w,h)
    type(c,'モバイルオーダー',w/2,59,34,'#fff9e9')
    type(c,'MOBILE ORDER',w/2,107,25,'#e0f3df')
    c.fillStyle='#f2edd8';c.beginPath();c.roundRect(112,148,146,239,19);c.fill()
    rect(c,'#05473d',121,166,128,196)
    c.fillStyle='#fffaec';c.fill(new Path2D('M151 233L217 233L210 312H159ZM146 226V218L153 216V210H218V216L223 218V226Z'))
    c.fillStyle='#006248';c.beginPath();c.arc(185,268,16,0,2*pi);c.fill()
    type(c,'受け取りは店内へ',w/2,445,27,'#fff9e9')
  })
  face(a,easel,0,.694,.16,.52,.681,0,-.293)
  ao(a,0,0,0,1.32,1.28)
  // Stone at the end of the island. The next shop faces the gates.
  box(e,0x3c3532,-7.986,1.43,.023,.042,2.86,.075)
  const bay=group(e,5.162,0,-.091)
  box(bay,black,0,1.405,0,.94,2.821,.167)
  box(bay,0x3b3633,0,1.075,.092,.869,2.146,.021)
  for(const y of [.882,.958])pole(bay,metal,-.374,y,.126,.026,.051,half)
}
function trim(g){
  // One continuous checkerboard. Keep the outside corners disjoint to avoid
  // alternating depth decisions at grazing angles.
  const tiles=art(512,512,(c,w,h)=>{
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      rect(c,'#645443',i*64,j*64,64,64)
      rect(c,(i+j)%2?'#a79074':'#e1d2b5',i*64+1,j*64+1,62,62)
    }
    for(let i=0;i<30333;i++)rect(c,i%2?'#22100118':'#faf1da1a',rand(0,w),rand(0,h),rand(1,4),rand(1,4))
  },false)
  tiles.map.wrapS=tiles.map.wrapT=T.RepeatWrapping
  const span=front-back
  for(const [x,z,a,length] of [[front,78.85,half,left-right+2.88],[(back+front)/2,left,0,span],[(back+front)/2,right,pi,span]]){
    const e=group(g,x,0,z,a)
    box(e,black,0,2.964,.694,length,.164,1.402)
    const mat=tiles.clone();mat.map=tiles.map.clone();mat.map.repeat.set(length/1.44,1);mat.map.needsUpdate=true
    flat(e,mat,0,.013,.718,length,1.44)
    for(let j=0;j<9;j++)box(e,0x413731,0,2.858,j*.173,length,.127,.018)
    const steps=Math.floor(length/.171)
    for(let k=0;k<steps;k++)box(e,0x584f47,(k+.5)*length/steps-length/2,2.862,.693,.019,.127,1.386)
    for(let k=2;k<steps;k+=8){
      const x=k*length/steps-length/2
      box(e,warm,x+.077,2.845,.608,.138,.032,.143)
      face(e,glow,x,2.733,.688,.724,.512,0,0,0,0x7c5537)
    }
  }
}
export function coffee(g){
  floor(g,back,front,right,left,0xa27853,.024)
  ceiling(g,back,front,right,left,2.954,true,0)
  const mark=coffeeMark()
  bakery(g,mark)
  sideWindow(g)
  entrance(g,mark)
  cafe(g)
  trim(g)
}
