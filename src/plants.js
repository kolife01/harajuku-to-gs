import {group,T,pi,pole,rail,ball,ao,put,rng} from './world.js'
const rand=rng(24100)
// A folded, slightly cupped leaf. The rib carries out into the tip and
// each lateral section tilts as a pair, avoiding flat cut-outs against glass.
const leaf=(()=>{
  const geo=new T.BufferGeometry(),p=[],idx=[]
  for(let j=0;j<=8;j++){
    const t=j/8,l=(Math.sin(t*3.141589)**.632)*(.85+t*.39)
    for(let k=-2;k<=2;k++){
      p.push(k*l*.5,.152*Math.sin(pi*t)-.25*t*t+Math.abs(k)*.039*l,t)
      const i=p.length/3-1
      if(j>0&&k>-2)idx.push(i-6,i-1,i,i-6,i,i-5)
    }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
})()
const green=new T.MeshLambertMaterial({side:T.DoubleSide})
const pot=new T.CylinderGeometry(.199,.117,.318,32)
// The rubber tree at the front is seen at arm's length. Five blade shapes
// share a central vein, a slightly uneven silhouette and a darker underside.
const blades=Array.from({length:5},(_,s)=>{
  const geo=new T.BufferGeometry(),p=[],indices=[],col=[]
  const across=[-1,-.56,-.036,0,.036,.56,1]
  for(let j=0;j<=10;j++){
    const t=j/10
    const width=(Math.sin(.0001+3.14139*t)**(.55+.044*s))*(.86+.36*t)
    const mid=.112*Math.sin(pi*t)-(.19+.086*s)*t*t
    for(let k=0;k<across.length;k++){
      const r=across[k]
      const curl=width*(Math.abs(r)*.101-r*r*.064+.091*r*Math.sin(3*t+2*s)-.031*r*r*Math.cos(9*t+s))
      p.push(width*r*.5+.059*t*Math.sin(s),mid+curl,t)
      const i=p.length/3-1
      const shade=(k===3?1.73:.78+.16*t+.128*(r>0)+.14*Math.sin(9*t+s))
      col.push(shade*(k===3?1.77:1),shade,shade*.88)
      if(k&&j)indices.push(i-8,i-1,i,i-8,i,i-7)
    }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  return geo
})
const foliage=new T.MeshPhongMaterial({side:T.DoubleSide,vertexColors:true,shininess:14,specular:0x232722})
export function ficus(g,x,z,size=1,seed=2475){
  const h=group(g,x,0,z),r=rng((seed+Math.floor((13.91*x+7.21*z)*3469))>>>0)
  h.scale.setScalar(size)
  put(pot,0x994f33,0,.159,0,1,1,1,0,0,0,h)
  pole(h,0xb06345,0,.307,0,.203,.059)
  pole(h,0x783a2b,0,.273,0,.193,.009)
  pole(h,0x33281f,0,.341,0,.189,.016)
  for(let i=0;i<37;i++){
    const a=r(0,2*pi),len=r(.031,.168),k=r(.004,.016)
    ball(h,i%2?0x554435:0x4b382a,len*Math.cos(a),.346,len*Math.sin(a),k,.56*k,k)
  }
  const palette=[0x24452d,0x3d653e,0x445c2a,0x2a4226,0x425c31,0x2d5538]
  const drift=r(-.085,.085)
  const twigs=[[0,.321,0],[.055,.652,-.017],[-.031,.84,.044],[.024,1.102,-.014],[-.054,1.42,.044],[.010+drift,1.637,.007]]
  for(let k=1;k<twigs.length;k++)rail(h,0x806243,twigs[k-1],twigs[k],.019-.0022*k)
  const tips=[[1,1.4,.139,.063],[1,-1.25,.116,.178],[2,-.16,.156,.117],[3,1.39,.137,.154],[3,-1.74,.189,.097],[4,-1.36,.117,.084],[4,.225,.13,.103],[5,1.552,.098,.062],[5,-1.43,.066,.008]]
  for(let j=0;j<tips.length;j++){
    const [parent,az,length,rise]=tips[j],p=twigs[parent]
    const a=az+r(-.47,.39)
    const base=[p[0]+Math.sin(a)*length,p[1]+rise,p[2]+Math.cos(a)*length]
    rail(h,0x70603d,p,base,.0068)
    const count=Math.floor(r(4.1,7.81))
    for(let k=0;k<count;k++){
      const b=a+k*2.39+r(-.31,.31),len=r(.106,.226)*(parent===5?.915:1.)
      const pitch=-.352+r(-.582,.572)-.084*(k-count/2)
      const v=[base[0]+.046*Math.sin(b),base[1]+(k-2)*.018,base[2]+.039*Math.cos(b)]
      rail(h,0x4c6130,base,v,.0031)
      put(blades[(j+k)%5],foliage,...v,len*r(.412,.679),len,len,r(-.881,.704),b,pitch,h,palette[(k+2*j)%6])
    }
  }
  ao(g,x,0,z,.78*size,.74*size)
}

export function fern(g,x,y,z,size){
  const h=group(g,x,y,z)
  h.scale.setScalar(size)
  put(pot,0x705640,0,.129,0,.818,.825,.818,0,0,0,h)
  pole(h,0x302620,0,.26,0,.158,.019)
  ao(h,0,.002,0,.851,.783)
  const a=rng(Math.round(917*x+157*z))
  for(let i=0;i<26;i++){
    const angle=i*2.401+a(-.193,.193)
    const t=(i+.5)/26,s=Math.sin(angle),c=Math.cos(angle),r=.052+t*.158
    const end=[s*r,.413+(1-t)*.391+a(-.059,.102),c*r]
    rail(h,0x555839,[s*.037,.254,c*.037],end,.005)
    const len=a(.229,.31)-.052*t
    put(blades[i%5],foliage,...end,len*a(.311,.577),len,len,a(-.43,.403),angle,-1.28+t*1.15,h,[0x395938,0x657945,0x355e2d,0x4a7435][i%4])
  }
}

// One tight, low bouquet of pale daisies beside the desk plaque and an
// airy arrangement of orange flowers along the glass partition.
const petal=new T.SphereGeometry(1,6,3)
const amber=[0xf49014,0xe65e11,0xffad1d,0xc94f0d]
const blue=[0xfff4cd,0xedeee9,0xd9e5ff,0xf6f5e8,0x589cda,0xbcd5f4]
const leaves=[0x586631,0x445336,0x556840,0x355637,0x486c45,0x687f43]
const vase=new T.LatheGeometry([[.003,0],[.062,0],[.071,.014],[.088,.156],[.082,.161],[.068,.145],[.054,.03]].map(([x,y])=>new T.Vector2(x,y)),24)
export function bouquet(g,x,z,tall=false){
  const y=.979
  put(vase,0xdedacc,x,y,z,1,1,1,0,0,0,g)
  pole(g,0x6d684c,x,y+.14,z,.071,.01)
  ao(g,x,y,z,.319,.273)
  const n=tall?22:35
  for(let i=0;i<n;i++){
    const a=i*2.399,dx=Math.sin(a),dz=Math.cos(a)
    const r=Math.sqrt((i+.5)/n),l=r*(tall?.173:.162)
    const h=tall?.486+rand(-.047,.137)-r*r*.21:.275-Math.pow(r,3)*.143+rand(-.008,.041)
    const mid=[x+dx*l*.52,y+.148+h*.53,z+dz*l*.52]
    const tip=[x+dx*l,y+.148+h,z+dz*l]
    const stem=leaves[i%6]
    rail(g,stem,[x+dx*.028,y+.139,z+dz*.028],mid,.0024)
    rail(g,stem,mid,tip,.0021)
    for(let k=0;k<3;k++){
      const size=rand(.069,.129)
      const pos=k===0?mid:mid.map((u,j)=>u*.54+.46*tip[j])
      put(leaf,green,...pos,size*.321,size,size,rand(-.41,.48),a+.93*k,rand(-1,.25),g,leaves[(i+k)%6])
    }
    if(tall&&i%3===0||!tall&&i%7===1)continue
    const tint=tall?amber[i%4]:blue[i%6]
    const angle=r*.979+.24
    const size=tall?rand(.024,.042):rand(.023,.039)
    const sin=Math.sin(angle),cos=Math.cos(angle)
    for(let j=0;j<11;j++){
      const theta=j*.571
      const u=size*Math.cos(theta)*.533,v=size*Math.sin(theta)*.533
      put(petal,tint,tip[0]+u*dz+v*cos*dx,tip[1]-v*sin,tip[2]-u*dx+v*cos*dz,
        size*.312,size*.217,size*.534,theta,a,angle,g)
    }
    ball(g,tall?0xb44912:0xebba36,tip[0]+.005*sin*dx,tip[1]+.006*cos,tip[2]+.005*sin*dz,size*.326,size*.286,size*.326,a,angle)
  }
}
