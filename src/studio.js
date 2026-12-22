// The lower lobby and school use the centre of the glass doorway as the origin.
// Looking into the school, positive X is to the left. No photographs are loaded.
import {T,group,box,steel,pole,rail,span,ball,put,face,flat,art,label,rect,type,lit,
  metal,wood,marble,dark,ao,glow,spot,half,pi,sides,rng,warm} from './world.js'
import {base} from './route.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const white=0xf6f2e9,ivory=0xe7dcc8,oak=0xead0ac,black=0x252426,grey=0xbabbb8
const rand=rng(3115),pick=list=>list[Math.floor(rand(0,list.length))]
const smallBox=new RoundedBoxGeometry(1,1,1,2,.105)
const soft=(g,m,x,y,z,w,h,d,rx=0,ry=0)=>put(smallBox,m,x,y,z,w,h,d,0,ry,rx,g)
const transparent=new T.MeshBasicMaterial({color:0xa2dbe4,transparent:true,opacity:.075,depthWrite:false})
const exit=label('↤  非常口','#01a584','#ffffff',2.7,.56)
const credo=art(720,974,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,w,h)
  grad.addColorStop(0,'#bc946b');grad.addColorStop(.62,'#d6ad76');grad.addColorStop(1,'#bd9460')
  rect(c,grad,0,0,w,h)
  for(let i=0;i<900;i++)rect(c,pick(['#793b1710','#ffeeb50a','#feeed61a']),rand(0,w),rand(-h,h),rand(.4,3),rand(200,1100))
  type(c,'G’s CREDO',360,145,52,'#76451f','center',750)
  const lines=[
    ['Cool, Geek, Act with Passion.',12],
    ['Curiosity Drives Us Forward.',12],
    ['Devour Knowledge, Express Wisdom.',12],
    ['DCAP Driven. Deploy or Die.',12],
    ['Mission Finds True Buddy.',12],
    ['Keep Your Eyes on the Prize, Hold on.',12],
    ['Always Ask “Why me ?”',12]
  ]
  lines.forEach(([a,b],j)=>{
    const y=272+j*96
    type(c,'0'+(j+1),91,y,22,'#79431d')
    type(c,a,136,y,24,'#693c1c','left',650,512)
    // Fine print on the board is suggested with letterpress strokes.
    for(let k=0;k<b*2;k++)rect(c,'#915c35bd',138+k*8,y+24,rand(2,6),rand(5,12))
  })
})
function door(g,x,z,width,ry,knob=false){
  const d=group(g,x,0,z,ry)
  box(d,0xa59d8d,0,1.075,-.004,width+.026,2.15,.043)
  box(d,white,0,1.071,.025,width,2.134,.043)
  for(const s of sides){
    if(!knob)box(d,0xe6ded3,s*(width/2+.041),1.097,.045,.061,2.207,.061)
    pole(d,metal,-width/2,1.14+s*.81,.049,.012,.098)
  }
  if(!knob)box(d,0xe6ded3,0,2.184,.045,width+.09,.068,.061)
  pole(d,metal,width/2-.085,1.013,.059,.04,.031,half)
  if(knob)ball(d,metal,width/2-.085,1.013,.084,.039,.036,.029)
  else rail(d,metal,[width/2-.087,1.013,.117],[width/2-.21,1.013,.117],.014)
}
function landing(g){
  box(g,marble,.18,-.095,-3.609,3.522,.19,7.219,0,0,0,0xd8c3a8)
  box(g,white,.136,2.694,-3.609,3.645,.173,7.29)
  box(g,white,-1.45,1.313,-3.615,.154,2.637,7.311)
  box(g,white,1.734,1.334,-1.998,.216,2.676,4.029)
  box(g,white,.241,1.32,-7.09,3.712,2.642,.161)
  box(g,white,1.687,1.4,-6.832,.342,2.81,.481)
  box(g,white,1.339,1.31,-1.437,.738,2.628,2.86)
  box(g,white,.201,2.556,-3.768,3.106,.231,.242)
  box(g,white,.067,2.36,-.12,2.876,.501,.241)
  door(g,-1.37,-4.353,1.184,half,true)
  door(g,-1.37,-6.627,.812,half)
  box(g,wood,-1.351,1.506,-5.30,.057,.845,.606,0,0,0,0xad764b)
  face(g,credo,-1.321,1.506,-5.30,.605,.841,half)
  face(g,glow,-1.319,1.69,-5.31,2.129,2.346,half,0,0,0x17100a)
  box(g,0xe1c8a4,-1.348,1.548,-1.02,.052,.801,.49)
  face(g,label('G’s  ACADEMY',null,'#62472f',5,.48),-1.317,1.37,-1.02,.438,.083,half)
  box(g,0xb3b2a8,-1.36,.198,-1.559,.048,.106,.063)
  for(const z of [-6.67,-4.72,-3.12,-1.61,-.59])spot(g,z===-6.67?.74:.121,2.58,z,.063)
  for(const z of [-5.74,-2.202]){
    pole(g,0xaaaba7,.767,2.59,z,.108,.029)
    for(let i=0;i<5;i++)pole(g,0x8b877d,.767,2.564-i*.004,z,.087-i*.016,.009)
    pole(g,0xefeee7,-.698,2.581,z,.072,.056)
    pole(g,0xc9ceca,-.698,2.544,z,.039,.044)
  }
  box(g,white,-.116,2.412,-5.285,.228,.283,.067)
  face(g,exit,-.116,2.416,-5.249,.216,.177)
  face(g,glow,-.116,2.579,-5.285,.97,.9,0,half,0,0x348bbb)
  steel(g,grey,.106,.006,-4.231,3.172,.009,.042)
  for(const [x,z] of [[.676,-3.391],[-.331,-1.826]]){
    for(const s of sides){
      box(g,0x726859,x+s*.304,.007,z,.009,.011,.611)
      box(g,0x726859,x,.007,z+s*.304,.611,.011,.009)
    }
  }
  for(const s of sides)for(let j=-5;j<=5;j++)box(g,j%2?0x16181a:0xefba43,-.331+j*.05,.014,-1.826+s*j*.05,.047,.006,.075,s*pi/4)
  box(g,white,-1.219,1.092,-.009,.465,2.187,.196)
  for(const x of [-.974,.104,.981]){
    steel(g,0xafaaa0,x,1.051,0,.047,2.102,.076)
    for(const y of [.116,2.024])box(g,metal,x,y,.012,.062,.077,.112)
  }
  // Standing leaf on the left. The right leaf is open into the school.
  for(const [x,angle,width] of [[.104,0,.88],[-.977,-half+.063,1.062]]){
    const f=group(g,x,0,0,angle)
    box(f,transparent,width/2,1.066,0,width,2.073,.018)
    for(const y of [.042,2.073])steel(f,0xc7c2b1,width/2,y,0,width,.071,.071)
    for(const k of [0,width])box(f,metal,k,1.06,0,.033,2.019,.041)
    box(f,0x7b583c,x>.0?.014:width-.106,1.035,-.049,.221,.218,.09)
    box(f,metal,x>.0?.014:width-.106,1.035,-.096,.198,.202,.01)
  }
  box(g,black,.121,1.274,-.049,.069,.139,.047)
  face(g,label('G’s ACADEMY',null,'#a6864d',6,.62),.536,1.576,-.033,.81,.141,pi)
  for(const s of [1]){
    const trim=new T.Mesh(new T.RingGeometry(1.32,1.612,64,1,0,pi),new T.MeshBasicMaterial({color:0x4f4743,side:T.DoubleSide}))
    trim.rotation.x=s*half;trim.position.set(.07,.018,-.719);g.add(trim)
  }
}

// A low, working bookcase doubles as the visitors' counter.
const spines=[0xe5dbaa,0x4673ad,0x2b2f38,0xefeee5,0xf6f3de,0xc23129,0x208787,0xf4dd51,0xd67e2c,0xbccbe6,0x875682,0x355c47,0xddd2be]
function reception(g,plant){
  const x=1.441,z=2.429
  box(g,0xceb797,x+.248,.488,z,.059,.932,4.023)
  for(let i=0;i<=4;i++){
    steel(g,0x979890,x-.24,.497,z-2.014+i*1.007,.038,.982,.03)
    for(let k=1;k<=18;k++)box(g,0x545652,x-.26,k*.05,z-2.014+i*1.007,.004,.018,.008)
  }
  for(const h of [.083,.453,.956])steel(g,0xcfc7b7,x,h,z,.553,.041,4.067)
  ao(g,x,0,z,1.42,5.466)
  for(let i=0;i<4;i++)for(let row=0;row<2;row++){
    let a=z-1.973+i*1.006
    const y=row?.482:.107
    if(row||i===2){
      for(let k=0;k<3;k++){
        const zz=a+.149+k*.308
        const count=Math.floor(rand(1,7))
        for(let t=0;t<count;t++){
          const col=pick(spines)
          box(g,col,1.372,y+.011+t*.024,zz,.31,.023,.257,rand(-.068,.068))
          box(g,0xf4edce,1.365,y+.01+t*.024,zz,.297,.016,.251)
        }
      }
    }else{
      while(a<z-1.075+i*1.006){
        const w=rand(.017,.052),h=rand(.175,.316),xx=rand(1.198,1.232)
        box(g,pick(spines),xx+.109,y+h/2,a,.218,h,w*.95)
        for(let j=0;j<4;j++)box(g,0xf4eed9,xx-.002,y+h*(.195+j*.179),a,.005,.014,w*.73)
        a+=w
      }
    }
  }
  box(g,0xfff7f0,1.278,1.091,2.294,.019,.218,.787)
  face(g,label('BASE for GEEK G’s','#fff9ec','#22221e',4.7,.45),1.266,1.089,2.294,.748,.197,-half,0,0)
  for(let i=0;i<4;i++){
    box(g,pick(spines),1.367,1.108,.939+i*.236,.047,.275,.211,0,0,-.08)
    for(let k=0;k<4;k++)box(g,white,1.333,1.179-k*.022,.939+i*.236,.014,.011,.132)
  }
  plant(g,1.298,.977,.524,.318)
  for(const [xx,zz,h] of [[1.54,1.676,.291],[1.477,4.206,.532]]){
    pole(g,0xe8e0d7,xx,1.105,zz,.092,.247)
    for(let k=0;k<19;k++){
      const end=[xx+rand(-.19,.19),1.128+h*rand(.62,1.14),zz+rand(-.19,.19)]
      rail(g,0x4d7145,[xx,1.197,zz],end,.004)
      ball(g,k%5?pick([0x445938,0x587843,0x486e23]):pick([0xf0c93e,0xffedcd,0xff5a33]),...end,.052,.044,.057)
    }
  }
  box(g,black,1.398,.998,3.23,.313,.038,.352)
  box(g,black,1.479,1.118,3.23,.021,.222,.291,0,0,-.25)
  face(g,label('G’s','#132e42','#f3f7ff',1.44,.5),1.458,1.113,3.23,.28,.19,-half)
  table(g,3.31,2.447,1.67,3.99,true)
  for(const zz of [1.369,3.35]){
    mushroom(g,3.31,.782,zz)
    box(g,0x313338,2.814,.809,zz,.214,.024,.343)
    box(g,0x27292b,2.715,.927,zz,.026,.234,.352,0,0,.17)
    face(g,label('g',null,'#ded5c7',1,.6),2.684,.915,zz,.079,.071,-half)
    chair(g,4.433,zz,half)
  }
  const network=art(1024,606,(c,w,h)=>{
    rect(c,'#cbac88',0,0,w,h)
    for(let i=0;i<9;i++)for(let j=0;j<6;j++){
      const x=i*112+16,y=14+j*97
      rect(c,'#eee9db',x,y,104,91)
      const col=pick(['#537b87','#34558d','#25343b','#a8713b','#59633c'])
      rect(c,col,x+19,y+37,16,15)
      rect(c,col,x+23,y+33,8,23)
      for(let t=0;t<9;t++)rect(c,col,x+40+t*4.7,y+rand(37,41),3,rand(8,14))
    }
  })
  box(g,oak,3.787,1.695,4.96,2.752,1.589,.083)
  face(g,network,3.787,1.695,4.91,2.681,1.531,pi)
  box(g,0xb5aca1,3.775,.496,4.592,2.923,1.014,.497)
  for(const xx of [2.92,3.635,4.35])box(g,0x4d504c,xx,.647,4.312,.612,.367,.118)
  for(let j=0;j<3;j++){
    const xx=2.301+1.33*j
    box(g,0x417798,xx,1.718,.125,1.307,.773,.082)
    face(g,screen,xx,1.718,.173,1.277,.741)
  }
}
const screen=art(400,236,(c,w,h)=>{
  rect(c,'#0879da',0,0,w,h)
  c.strokeStyle='#58c3ff';c.lineWidth=1
  for(let j=0;j<5;j++){
    let x=31+j*82
    c.beginPath();c.arc(x,105,15,0,pi*2);c.moveTo(x-26,162);c.quadraticCurveTo(x,79,x+24,162);c.stroke()
    c.strokeRect(x-5,133,35,24)
  }
  c.strokeRect(9,165,382,9)
})
function mushroom(g,x,y,z){
  const geo=new T.LatheGeometry([[.156,0],[.157,.012],[.085,.029],[.059,.045],[.038,.096],[.02,.21],[.017,.319],[.012,.326]]
    .map(([u,v])=>new T.Vector2(u,v)),24)
  put(geo,white,x,y,z,1,1,1,0,0,0,g)
  const bulb=lit(1.59,1.47,1.15)
  put(new T.SphereGeometry(.204,26,12,0,2*pi,0,half),bulb,x,y+.294,z,1,.88,1,0,0,0,g)
  pole(g,warm,x,y+.293,z,.202,.009)
  flat(g,glow,x,y+.014,z,1.361,1.361,0,0xb6925c)
  face(g,glow,x-.204,y+.338,z,.897,.883,-half,0,0,0x655540)
}
function table(g,x,z,w,d,wooden=false){
  box(g,0x9d7d5a,x,.732,z,w,.034,d)
  box(g,wooden?0xf6deb9:0xf9ead6,x,.752,z,w,.012,d)
  for(const s of sides){
    box(g,wooden?oak:grey,x+s*(w/2-.091),.669,z,.054,.097,d-.139)
    if(wooden)box(g,wood,x,.369,z+s*(d/2-.188),w-.068,.711,.078,0,0,0,oak)
    else for(const v of sides){
      pole(g,metal,x+s*(w/2-.084),.4,z+v*(d/2-.085),.032,.664)
      pole(g,0x6b6d68,x+s*(w/2-.084),.043,z+v*(d/2-.085),.048,.03,half)
    }
  }
  ao(g,x,0,z,w*1.91,d*1.63)
}
function chair(g,x,z,az=0){
  const dx=Math.sin(az),dz=Math.cos(az)
  soft(g,0xc3beb3,x,.442,z,.424,.066,.427,0,az)
  soft(g,0xeee9dd,x+.211*dx,.691,z+.211*dz,.438,.354,.039,.139,az)
  for(const i of sides)for(const j of sides){
    const a=i*.174*dz+j*.162*dx,b=-i*.174*dx+j*.162*dz
    rail(g,0xe9e4d7,[x+a*1.19,.012,z+b*1.19],[x+a,j>0?.688:.437,z+b],.018)
  }
  ao(g,x,0,z,.77,.76)
}

function rooms(g,plant,brand,tokyo){
  const w=13.851,end=17.88
  box(g,dark,0,-.084,end/2,w,.168,end,0,0,0,0x726961)
  box(g,white,0,2.82,end/2,w,.185,end)
  for(const s of sides){
    box(g,white,s*6.846,1.392,end/2,.17,2.787,end+.09)
    box(g,white,s*3.913,1.39,.004,5.86,2.78,.183)
  }
  box(g,white,0,1.399,end,w,2.823,.188)
  for(const s of sides){
    box(g,white,s*3.875,1.379,4.992,5.686,2.766,.16)
    if(s<0)box(g,white,s*1.227,1.341,1.999,.196,2.77,3.989)
    box(g,wood,s*4.052,1.373,9.978,5.801,2.743,.143,0,0,0,0xf3d3ad)
    for(let i=1;i<8;i++)box(g,0xc2a889,s*(1.173+i*.699),1.37,9.896,.008,2.732,.016)
    box(g,wood,s*.856,1.37,9.976,.63,2.74,.112,0,0,0,oak)
    box(g,metal,s*.599,1.076,9.913,.067,.151,.027)
    box(g,white,s*4.023,2.531,6.983,6.002,.297,.233)
    for(const z of [2.5,7.5,14.112]){
      box(g,white,s*.925,2.586,z,.178,.31,z>10?7.68:4.989)
      box(g,0x64584c,s*.808,2.584,z,.021,.058,z>10?7.68:4.989)
    }
    for(const z of [1.152,3.91,5.65,8.83,11.23,14.16,16.62]){
      spot(g,s*2.66,2.705,z,.07)
      spot(g,s*5.569,2.705,z,.074)
    }
    box(g,white,s*6.596,.383,7.311,.47,.782,4.701)
    box(g,0x262826,s*6.522,.808,7.311,.61,.06,4.701)
    for(let j=0;j<2;j++){
      const zz=6.173+2.409*j
      box(g,wood,s*6.716,1.687,zz,.081,1.227,.849,0,0,0,0xb77d47)
      face(g,s<0?night:credo,s*6.664,1.688,zz,.782,1.16,-half*s)
      face(g,glow,s*6.648,2.263,zz,1.999,2.026,-half*s,0,0,0x674931)
      spot(g,s*6.229,2.703,zz,.053)
    }
    for(let j=0;j<2;j++){
      const xx=s*(2.342+j*2.582)
      box(g,0xf6ebdd,xx,.381,17.518,2.385,.738,.477)
      box(g,0x383229,xx,.789,17.47,2.438,.059,.568)
      box(g,wood,xx,1.681,17.714,.759,1.162,.079,0,0,0,0xe5b880)
      face(g,credo,xx,1.683,17.661,.745,1.148,pi)
      spot(g,xx,2.701,17.29,.062)
    }
  }
  for(const z of [1.23,3.22,5.83,8.41,10.95,13.65,16.243]){
    spot(g,0,2.699,z,.086)
    pole(g,0xccc8bf,-.518,2.698,z,.05,.083)
  }
  door(g,0,17.768,1.927,pi)
  face(g,exit,0,2.39,17.682,.419,.174,pi)
  for(let j=0;j<4;j++){
    const y=2.173-.288*j
    const f=label(['ジーズ　東京校','BASE for GEEK','挑戦の、その先へ','TOKYO    03'][j],'#170e16','#ff3840',8,.77,550)
    f.color.setRGB(1.94,.976,.913)
    box(g,0x272431,-1.087,y,1.853,.11,.228,1.667)
    face(g,f,-1.021,y,1.853,1.589,.181,half)
    face(g,glow,-1.013,y,1.853,2.195,.427,half,0,0,0x59111e)
  }
  // Hanging letters on a clear acrylic panel, in front of the lounge.
  box(g,transparent,0,2.132,4.522,2.24,.343,.065)
  face(g,brand,0,2.146,4.48,2.104,.283,pi)
  face(g,glow,0,2.142,4.417,3.494,.931,pi,0,0,0x226589)
  for(const s of sides)pole(g,metal,s*.805,2.465,4.52,.006,.551)
  // The front desk faces the aisle with a wall of small plaques behind it.
  reception(g,plant)
  winter(g)
  lounge(g,plant)
  classroom(g,plant,brand,tokyo)
}
const night=art(384,620,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,w,h)
  grad.addColorStop(0,'#082150');grad.addColorStop(.6,'#0059ac');grad.addColorStop(1,'#06132b')
  rect(c,grad,0,0,w,h)
  for(let i=0;i<1500;i++){
    const x=rand(0,w),y=rand(0,h-72)
    const size=rand(.4,2.8)
    rect(c,pick(['#f2f8ff','#bbd6ff','#f2f4ff99']),x,y,size,size)
  }
  for(let x=0;x<w;x++)rect(c,'#071325',x,568-21*Math.cos(x/69)-rand(1,9),1.2,130)
})
function lounge(g,plant){
  table(g,-4.367,7.401,1.779,4.103,true)
  for(const s of sides){
    mushroom(g,-4.367,.774,7.401+1.226*s)
    for(let j=0;j<5;j++)chair(g,-4.367+1.133*s,5.797+j*.79,half*s)
  }
  box(g,wood,-4.367,.815,7.401,.291,.108,.757,0,0,0,0xc5986a)
  for(let i=0;i<4;i++)box(g,0x3b342b,-4.219,.814,7.128+i*.186,.019,.042,.097)
  for(let j=0;j<4;j++){
    const z=5.731+j*.986,x=-1.786
    soft(g,0xe8dcd0,x,.237,z,.923,.443,.948)
    soft(g,0xe1d7cc,x-.362,.625,z,.223,.529,.937,0,-.04)
    ao(g,x,0,z,1.632,1.598)
    if(j%2){
      box(g,0x46423e,x+.19,.58,z-.514,.43,.024,.322)
      pole(g,0x302d2b,x+.19,.291,z-.514,.023,.58)
    }
  }
  plant(g,-2.419,0,9.328,1.427)
  plant(g,-5.991,0,9.271,1.044)
  for(let j=0;j<2;j++){
    table(g,4.858,6.213+j*2.288,2.611,1.087)
    for(const s of sides)for(let i=0;i<3;i++)chair(g,4.075+i*.785,6.213+j*2.288+.738*s,s>0?0:pi)
  }
  for(const [x,z] of [[2.237,9.47],[-6.01,7.526]]){
    for(const s of sides)pole(g,white,x+s*.755,.903,z,.021,1.793)
    box(g,white,x,1.789,z,1.551,.041,.039)
    box(g,white,x,.052,z,1.562,.022,.032)
    for(let i=0;i<4;i++){
      const xx=x+rand(-.49,.5)
      rail(g,0xb98958,[xx-.199,1.591,z],[xx+.199,1.591,z],.009)
      for(const s of sides)rail(g,0xa97752,[xx+.21*s,1.59,z],[xx,1.739,z],.014)
      pole(g,metal,xx,1.765,z,.006,.095)
    }
  }
}
function classroom(g,plant,brand,tokyo){
  for(const s of sides){
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){
      const x=s*(1.73+i*2.66),z=12.079+3.535*j
      table(g,x,z,1.16,2.416)
      for(const k of sides)for(let a=0;a<3;a++)chair(g,x+k*.761,z+a*.689-.689,k*half)
      soft(g,white,x,.863,z+.297,.12,.191,.104)
      box(g,0xb2aea8,x+.061,.86,z+.299,.009,.134,.072)
      box(g,white,x,.8,z-.247,.175,.075,.272)
    }
    plant(g,s*1.249,0,17.366,.822)
    plant(g,s*6.182,0,10.537,1.396)
  }
  const x=6.047,z=15.989
  box(g,wood,x,.517,z,.626,1.034,1.067,0,0,0,0x8e5734)
  box(g,wood,x,1.091,z,.788,.143,1.239,0,0,0,0xad7041)
  box(g,black,x,1.353,z+.138,.049,.324,.476)
  pole(g,black,x,1.203,z+.138,.047,.165)
  face(g,brand,x-.316,.812,z,.966,.146,-half)
  face(g,tokyo,x-.316,.651,z,.406,.119,-half)
  ao(g,x,0,z,1.73,2.14)
  for(let j=0;j<3;j++){
    const a=j/3*pi*2
    rail(g,black,[5.892+.457*Math.sin(a),0,11.473+.449*Math.cos(a)],[5.892,1.554,11.473],.017)
  }
  box(g,black,5.892,1.652,11.473,.187,.132,.115)
  pole(g,black,5.815,1.652,11.473,.051,.179,0,half)
  box(g,black,6.05,.36,14.73,.34,.727,.363)
  pole(g,black,6.05,1.38,14.73,.058,1.436)
  box(g,0xebe9df,6.713,1.506,12.896,.033,1.377,4.147)
}
export function makeStudio(parent,plant,brand,tokyo){
  const g=group(parent,46.46,base,131.65)
  landing(g)
  rooms(g,plant,brand,tokyo)
}

function winter(g){
  const x=-.902,z=4.646
  const branch=new T.ConeGeometry(1,1,11)
  const silver=[0xbfbeb3,0xeeeece,0xffffff,0x969e97,0x707976]
  const colors=[0x0d3f29,0x1d432d,0x225139,0x15412b,0x336141]
  pole(g,0x392417,x,.195,z,.057,.376)
  for(let j=0;j<7;j++){
    const y=.234+j*.192,r=.458-j*.053
    put(branch,pick(colors),x,y+.226,z,r,.466,r,0,0,0,g)
    for(let k=0;k<28;k++){
      const a=2*pi*k/28+j*4.1,dx=Math.sin(a),dz=Math.cos(a),u=rand(.634,1.08)*r
      span(g,pick(colors),[x+dx*u*.41,y+.158,z+dz*u*.41],[x+dx*u,y+rand(-.025,.047),z+dz*u],.074,.073)
    }
  }
  for(let k=0;k<175;k++){
    const t=k/175,a=t*5.3*pi+.3,r=(.412-.34*t)*rand(.96,1.122)
    const xx=x+Math.sin(a)*r,zz=z+Math.cos(a)*r,y=.275+1.205*t
    box(g,pick(silver),xx,y,zz,.094,.028,.029,a,k*.66,k*2.05)
    if(k%9===0)ball(g,pick([0xf0be38,0xa61618,0x1932c1]),xx,y-.064,zz,.041,.043,.041)
    if(k%13===0)ball(g,warm,xx,y+.029,zz,.016,.015,.015)
  }
  for(let j=0;j<5;j++){
    const a=j*pi*.4
    span(g,0xeeb54b,[x,1.703,z],[x+.158*Math.sin(a),1.703+.158*Math.cos(a),z],.055,.022)
  }
  for(const s of sides)rail(g,black,[x,0,z],[x+.31*s,.005,z-.159],.014)
  ao(g,x,0,z,1.517,1.398)
  const b=art(320,500,(c,w,h)=>{
    rect(c,'#fbf7ef',0,0,w,h)
    ;['こわそう、','つくろう、','ジブンを、','セカイを。'].forEach((t,i)=>type(c,t,29,46+i*46,32,i%2?'#2c8ac6':'#b0423c','left',720))
    type(c,'G’s',235,393,66,'#202427')
    type(c,'BASE for GEEK',171,457,23,'#30343a')
  })
  const p=group(g,-1.389,0,4.084,-.37)
  for(const s of sides)rail(p,0x543b2b,[.26*s,0,-.088],[.15*s,1.316,.107],.019)
  box(p,oak,0,.934,0,.582,.912,.035)
  face(p,b,0,.934,-.022,.575,.90,pi)
}
