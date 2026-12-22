import {T,pi,tau,half,sides,world,zones,group,art,box,pole,rail,flat,face,steel,metal,glass,label,rect,type,lit,warm,white,ao,glow,put,pick,canvas,rng} from './world.js'
import {street as Y} from './route.js'
const rand=rng(6353)
export function junction(inverse=false){
  const m=art(1360,820,(c,w,h)=>{
    c.lineWidth=44;c.lineCap='butt';c.lineJoin='round'
    c.strokeStyle=inverse?'#f7fdff':'#24272a'
    c.beginPath()
    c.moveTo(182,50);c.lineTo(182,650);c.bezierCurveTo(182,789,42,786,42,658);c.lineTo(42,608)
    c.moveTo(303,33);c.lineTo(303,227);c.bezierCurveTo(303,379,490,364,490,235);c.lineTo(490,46)
    c.moveTo(396,335);c.lineTo(396,738);c.moveTo(396,350);c.lineTo(595,698);c.lineTo(595,42)
    c.moveTo(595,211);c.lineTo(896,211);c.moveTo(803,208);c.lineTo(803,699)
    c.moveTo(716,469);c.bezierCurveTo(541,339,536,785,708,667)
    c.moveTo(953,51);c.lineTo(953,674)
    c.moveTo(1158,357);c.bezierCurveTo(1158,239,982,240,963,355);c.bezierCurveTo(932,516,1158,529,1158,357)
    c.lineTo(1158,47);c.lineTo(1310,331);c.lineTo(1310,34);c.stroke()
  })
  if(inverse)m.color.setRGB(3.5,3.47,3.71)
  return m
}
function ceramic(dark){
  const m=art(512,512,(c,w,h)=>{
    rect(c,dark?'#525254':'#a8a8aa',0,0,w,h)
    const count=dark?16:7
    for(let k=0;k<count;k++)for(let j=-1;j<count;j++){
      const x=k*w/count,r=w/count,d=dark?r:r*1.832,y=(j+.5*(k%2))*d
      const tone=dark?rand(49,65):rand(218,243)
      rect(c,'rgb('+[tone,tone+2,tone+4].join(',')+')',x+1,y+1,r-2,d-2)
      rect(c,dark?'#171c2233':'#c8c9cb',x,y,r,1.15)
      rect(c,'#f8f9fa33',x+1.2,y+1.7,1.35,d-2.7)
    }
  },false)
  m.map.wrapS=m.map.wrapT=T.RepeatWrapping
  m.map.anisotropy=8;m.side=T.DoubleSide
  m.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec4 loc=vec4(position,1.);
      #ifdef USE_INSTANCING
        loc=instanceMatrix*loc;
      #endif
      vMapUv=vec2(loc.x+loc.z,loc.y)/${dark?'1.33':'.863'};`)
  }
  m.customProgramCacheKey=()=>dark?'graphite':'porcelain'
  return m
}
const blackTiles=ceramic(true)
const tile=ceramic(false)
const blind=Array.from({length:7},(_,i)=>art(512,320,(c,w,h)=>{
  const col=['#b6b4ae','#b4ab98','#71756c','#405059','#b6bcc0','#b0b1ad','#4f5358'][i]
  rect(c,col,0,0,w,h)
  for(let j=0;j<48;j++){
    rect(c,'rgba(241,241,237,'+rand(.03,.15)+')',j*11,0,rand(3,8),320)
    rect(c,'rgba(60,58,55,'+rand(.04,.16)+')',j*11+6,0,2,320)
  }
  if(i===3||i===6){
    rect(c,'#1c292d',0,0,w,h)
    rect(c,'#282f31',0,51,w,27)
    rect(c,'#685b45',0,0,17,320)
    rect(c,'#82827e',0,268,w,4)
    if(i===3)rect(c,'#ffe6ae',120,38,104,6)
  }
  const grd=c.createLinearGradient(0,0,0,h)
  grd.addColorStop(0,'#18232b95');grd.addColorStop(.66,'#57646715');grd.addColorStop(1,'#0d283143')
  rect(c,grd,0,0,w,h)
}))
function bays(g,length,n){
  const width=length/n
  box(g,blackTiles,0,12.36,-.001,length,18.62,1.38)
  box(g,0x37393c,0,12.967,-5.71,length-.03,19.506,10.09)
  for(let i=0;i<6;i++){
    const y=4.638+3.108*i
    for(let j=0;j<n;j++){
      const x=-length/2+(j+.5)*width
      const deep=rand()>.84?.12:0
      const h=rand()>.84?1.73:1.99
      box(g,0x33393b,x,y,.71,width-.071,h+.141,.094)
      face(g,blind[Math.floor(rand(0,7))],x,y,.765+deep,width-.16,h)
      face(g,glass,x,y,.81+deep,width-.124,h-.04)
      for(const d of sides){
        steel(g,0x998f83,x+d*width*.496,y,.84+deep,.059,h+.116,.148)
        steel(g,0xb4aea4,x,y+d*h*.5,.834+deep,width-.07,.054,.102)
      }
      steel(g,0x817e75,x-.16,y,.826+deep,.038,h,.068)
      if(i===0||rand()>.63){
        steel(g,0x9e9c93,x,y-.4,.946+deep,width,.047,.052)
        if(rand()<.56){
          box(g,0xa29d8f,x+.51,y-.626,.929+deep,.739,.574,.337)
          for(let k=0;k<10;k++)box(g,0x535752,x+.38,y-.846+k*.048,1.112+deep,.406,.018,.032)
        }
      }
    }
    box(g,0x99988c,0,y-1.096,.782,length,.061,.17)
  }
  for(let i=0;i<=n;i+=3){
    const x=-length/2+width*i
    pole(g,0x363432,x,12.3,1.028,.082,19.3)
    for(let k=0;k<9;k++)pole(g,0x6f675e,x,3.835+k*2.071,1.031,.106,.061)
  }
  box(g,0xaaa79a,0,21.72,.331,length+.28,.43,2.462)
  box(g,0x6f726d,0,21.446,.731,length+.27,.124,1.433)
  rail(g,metal,[-length/2,22.879,.56],[length/2,22.879,.56],.027)
  for(let i=0;i<n*2;i++)pole(g,metal,-length/2+i*width*.5,22.361,.56,.018,.995)
}
function facade(){
  const root=group(zones.shell,50.5,Y,101.362,pi)
  bays(group(root,6.693,0,-.349),10.48,4)
  const east=group(root,-17.13,0,-5.65,-.332)
  // The two wings meet at a projecting, nearly windowless tower.
  bays(east,26.711,10)
  box(root,blackTiles,-1.197,15.206,-3.782,6.078,23.994,8.89)
  box(root,0x4a4e50,-1.205,27.232,-3.76,6.11,.124,8.91)
  for(let j=0;j<6;j++){
    box(root,0xbbb9ac,-1.63,4.798+j*3.078,.687,.759,.763,.117)
    box(root,0x45515a,-1.63,4.798+j*3.078,.751,.558,.563,.046)
  }
  const title=art(960,505,(c,w,h)=>{
    type(c,'コープ',119,145,152,'#e1dfd6','left',700)
    type(c,'オリンピア',119,345,152,'#e1dfd6','left',700)
  },false)
  face(root,title,-1.475,24.84,.681,5.29,2.84)
  for(const x of [4.866,9.343,-5.7,-14.5]){
    box(root,0x717675,x,22.832,-4.401,2.164,2.834,2.929)
    for(let k=0;k<11;k++)box(root,0x474945,x,22.533+k*.119,-2.915,1.95,.055,.098)
  }
  box(root,blackTiles,11.156,12.64,-8.108,1.5,18.8,15.484)
  for(let j=0;j<6;j++){
    for(let i=0;i<5;i++){
      const z=-1.748-i*2.882,y=4.638+j*3.108
      face(root,blind[(i+2*j)%7],11.923,y,z,2.555,1.968,half)
      steel(root,0x81817a,11.949,y,z,.116,2.058,.053)
    }
  }
  box(east,0x333940,-3.03,1.677,-.108,20.51,3.36,1.97)
  for(let i=0;i<7;i++){
    const x=-11.9+i*2.957
    face(east,blind[(i%3)+2],x,1.422,1.02,2.847,2.717)
    face(east,glass,x,1.422,1.061,2.845,2.718)
    box(east,0xc2c2b3,x-1.462,1.425,1.073,.098,2.829,.116)
  }
  box(east,0xe4ded1,-2.91,2.974,1.33,20.88,.529,1.053)
}
function ring(){
  const g=group(zones.shell,50.5,Y,100,pi)
  const r=1.352,cy=1.157,limit=Math.acos(-cy/r),height=3.117
  const shape=new T.Shape()
  shape.moveTo(-2.903,0)
  for(let j=0;j<=96;j++){
    const a=(j/96*2-1)*limit
    shape.lineTo(Math.sin(a)*r,cy+Math.cos(a)*r)
  }
  shape.lineTo(5.114,0);shape.lineTo(5.114,height);shape.lineTo(-2.903,height);shape.closePath()
  const outer=new T.ExtrudeGeometry(shape,{depth:.397,bevelEnabled:false})
  const surface=new T.Mesh(outer,tile)
  surface.castShadow=surface.receiveShadow=true;surface.position.z=-.402;g.add(surface)
  const rimshape=new T.Shape()
  for(let i=0;i<=96;i++){
    const a=(i/96*2-1)*limit
    if(i===0)rimshape.moveTo(r*Math.sin(a),0)
    else rimshape.lineTo(r*Math.sin(a),cy+r*Math.cos(a))
  }
  for(let i=96;i>=0;i--){
    const a=(i/96*2-1)*Math.acos(-cy/(r+.156))
    rimshape.lineTo((r+.156)*Math.sin(a),cy+(r+.156)*Math.cos(a))
  }
  rimshape.closePath()
  const trim=new T.Mesh(new T.ExtrudeGeometry(rimshape,{depth:.208,bevelEnabled:true,bevelSize:.016,bevelThickness:.023,bevelSegments:3}),new T.MeshPhongMaterial({color:0xb9bcbf,shininess:50,specular:0xa5a5a1}))
  trim.position.z=-.142;trim.castShadow=trim.receiveShadow=true;g.add(trim)
  face(g,junction(),3.253,2.165,.012,3.318,1.563)
  box(g,0xb9bbb9,1.101,3.184,-.38,8.161,.183,1.009)
  box(g,0xb1b3ac,5.124,1.553,-1.606,.14,3.147,3.352)
  box(g,0xb1b3ac,-2.927,1.553,-.874,.147,3.147,1.819)
  box(g,0x242a2b,1.108,3.326,-.201,8.129,.09,.488)
  const logo=art(1664,165,(c)=>{
    type(c,'J U N C T I O N',568,86,144,'#f5f1e5','center',500,1048)
    type(c,'harajuku',1379,105,106,'#f5f1e5','center',500,469)
  })
  logo.color.setRGB(2.56,2.43,2.17)
  face(g,logo,.782,3.683,.074,6.758,.67)
  const plaque=label('神 宮 前','#e6e3dc','#292721',1.5,.239)
  box(g,0x99958a,-2.184,1.637,.038,.457,.316,.084)
  face(g,plaque,-2.184,1.637,.085,.447,.298)
  face(g,label('011　G’s','#182324','#fff',2.6,.53),2.165,1.674,.013,.834,.309)
  ao(g,0,0,0,3.86,.94)
}
export function makeOlympia(){
  facade()
  ring()
}
