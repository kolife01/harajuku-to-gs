import {box,face,flat,art,type,rect,rng,half,pi,ao} from './world.js'

// Original miniature dust jackets. Reuse the same inks on the vertical
// spines, on the stacks of workbooks and on the display copies.
const ink='#21252c',ivory='#fff8e7'
const palette=[
  ['#f7f3ea',ink,'#ed5346','デザインの基本','Design'],
  ['#1c3e65',ivory,'#5cceec','コードで描く','Graphics'],
  ['#fbe258',ink,'#d6493d','発想と実験','Ideas'],
  ['#6d858a',ivory,'#ffbd68','写真と光','Light'],
  ['#cd4939',ivory,'#272e39','文字のしくみ','Type'],
  ['#cfe9e7',ink,'#0a837a','起業の手引き','Startup'],
  ['#f7f7f6',ink,'#4c6fc6','場をつくる','Space'],
  ['#145b61',ivory,'#ed9445','図解の技法','Diagram'],
  ['#e6e3d6',ink,'#328876','数学と造形','Math'],
  ['#f6f1df',ink,'#a1314a','企画の作法','Planning'],
  ['#275b9f',ivory,'#e3c0b1','機械学習入門','Learning'],
  ['#e89a4a',ink,'#f8e9be','経営と会計','Business'],
  ['#ebe2e8',ink,'#704084','やさしい統計','Statistics']
]
function badge(c,x,y,r,color){
  c.fillStyle=color
  c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()
}
const jacket=palette.map(([paper,text,color,title,sub],i)=>({
  color:parseInt(paper.slice(1),16),
  spine:art(72,546,(c,w,h)=>{
    rect(c,paper,0,0,w,h)
    rect(c,color,0,0,w,[36,62,15][i%3])
    rect(c,color,0,h-[73,109,37,69][i%4],w,13)
    for(const [j,ch] of [...title].entries())type(c,ch,w/2,93+45*j,i%2?34:40,text)
    if(i%3===1)rect(c,color,0,369,w,79)
    type(c,String(10+i),w/2,401,33,i%3===1?paper:color)
    type(c,'LAB',w/2,498,24,text)
  },false),
  cover:art(298,408,(c,w,h)=>{
    rect(c,paper,0,0,w,h)
    rect(c,text+'26',4,0,4,h)
    type(c,'GEEK  /  NOTES     '+String(10+i),21,23,13,text,'left')
    rect(c,text,22,37,254,2)
    type(c,sub,17,77,57,text,'left',830,263)
    type(c,title,22,125,24,text,'left',650,255)
    c.save()
    c.beginPath();c.rect(20,150,258,207);c.clip()
    rect(c,color,20,150,258,207)
    switch(i%4){
      case 0:
        for(let j=0;j<6;j++){
          c.strokeStyle=j%3?paper:text;c.lineWidth=9
          c.beginPath();c.arc(98,303,39+j*28,-pi*.94,pi*.2);c.stroke()
        }
        break
      case 1:
        c.translate(144,258)
        for(let j=0;j<8;j++){
          c.rotate(.16);c.lineWidth=2.8;c.strokeStyle=j%4?text:paper
          c.strokeRect(-98+j*7,-98+j*7,196-j*14,196-j*14)
        }
        break
      case 2:
        for(let j=0;j<15;j++){
          const x=46+51*(j%5),y=188+66*Math.floor(j/5)
          badge(c,x,y,21,j%3===0?text:paper)
          if(j%2===1)badge(c,x-5,y+2,10,color)
        }
        break
      default:
        type(c,'Aa',8,274,229,paper,'left',920,266)
    }
    c.restore()
    type(c,'VOL. '+(10+i),23,382,15,text,'left')
    rect(c,text,189,375,85,4);rect(c,text,207,386,67,2)
  },false)
}))

export function books(g,z){
  const rand=rng(5134),count=palette.length
  for(let i=0;i<4;i++){
    const start=z-1.963+i*1.006
    for(let row=0;row<2;row++){
      const y=row?.481:.109
      if(row||i===2){
        for(let k=0;k<3;k++){
          const zz=start+.149+k*.308,n=Math.floor(rand(2,7))
          const width=rand(.217,.266),height=rand(.302,.337)
          for(let t=0;t<n;t++){
            const book=jacket[(i*3+k+row*4+t)%count],top=t===n-1
            const x=1.372+rand(-.019,.015),a=rand(-.073,.069)-(top&&k%2?.101:0),cy=y+.012+t*.024
            box(g,book.color,x,cy,zz,height,.0239,width,a)
            box(g,0xe3dfd0,x-.0025,cy,zz,height-.003,.016,width-.006,a)
            if(top)flat(g,book.cover,x,cy+.0129,zz,width,height,a-half)
          }
          ao(g,1.383,y-.008,zz,.552,.401)
        }
      }else{
        let edge=start
        while(edge<start+.901){
          const w=rand(.019,.048),h=rand(.182,.303),x=rand(1.197,1.23)
          const book=jacket[Math.floor(rand(0,count))],pos=edge+w*.5
          box(g,book.color,x+.109,y+h/2,pos,.218,h,w*.96)
          box(g,0xede3cd,x+.118,y+h-.003,pos,.197,.008,w*.816)
          face(g,book.spine,x-.001,y+h/2,pos,w*.96,h,-half)
          edge+=w
        }
      }
    }
  }
  for(let i=0;i<4;i++){
    const z=.847+i*.224,book=jacket[[5,4,7,0][i]],w=.187+.007*(i%3)
    const h=i===1?.239:.282
    box(g,book.color,1.386,.979+h*.5,z,.023,h,w,0,0,-.096)
    face(g,book.cover,1.373,.979+h*.5,z,w,h,-half,-.096)
    ao(g,1.394,.975,z,.27,.337)
  }
  const book=jacket[1]
  for(let i=0;i<6;i++)box(g,i%2?0xe3e1d4:0x6e88ac,1.415,.98+i*.004,3.745,.278,.0038,.191,rand(-.08,.031))
  flat(g,book.cover,1.419,1.003,3.743,.19,.278,-half-.082)
}

// A field of varied small emblems in the proportions of the pin board.
// These are decorative marks; they are not a directory of campus tenants.
export const network=art(1215,651,(c,w,h)=>{
  const rand=rng(5512)
  rect(c,'#c79d76',0,0,w,h)
  for(let i=0;i<w;i+=15)for(let j=0;j<h;j+=15)badge(c,i+8,j+7,1.7,'#633f2c')
  for(let i=0;i<9;i++)for(let j=0;j<6;j++){
    const x=i*132+17,y=11+j*105,id=Math.floor(rand(0,127))
    c.fillStyle='#5d321e83';c.beginPath();c.roundRect(x+2,y+5,121,94,6);c.fill()
    c.fillStyle='#f4efdf';c.beginPath();c.roundRect(x,y,121,94,6);c.fill()
    const col=['#265269','#2a3a5c','#98614a','#0f7867','#3a3c41','#bd8725'][id%6]
    c.save();c.translate(x+(id%4?33:61),y+44);c.rotate((id%6)*.472)
    if(id%3===0){
      badge(c,0,0,13,col);badge(c,-3,2,8,'#f4efdf');badge(c,-2,-3,4,col)
    }else if(id%3===1){
      for(let k=-1;k<=1;k++)rect(c,col,k*9-4,-14+k*4,6,24)
    }else{
      c.fillStyle=col;c.fill(new Path2D('M-16 13L-6 -13L6 13ZM0 13L10 -13L20 13Z'))
    }
    c.restore()
    const len=Math.floor(rand(6,12)),offset=id%4?x+51:x+61-len*2.6
    for(let k=0;k<len;k++)rect(c,col,offset+k*5.2,y+(id%4?39:65),rand(2.9,4.5),rand(5,11))
  }
  const pool=c.createRadialGradient(w*.46,67,28,w*.46,82,674)
  pool.addColorStop(0,'#ffecc75f');pool.addColorStop(.56,'#ffeac624');pool.addColorStop(1,'#643a1e30')
  rect(c,pool,0,0,w,h)
})
