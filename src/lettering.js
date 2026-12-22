import {T,group,face,glow,lit} from './world.js'

// A compact slab-serif alphabet for the hanging acrylic letters and the
// raised characters on the cabinet. Paths are expressed in cap-height units.
const glyphs={
  G:[85,'M 80 63 L 64 63 Q 61 84 43 84 Q 21 84 21 50 Q 21 15 43 15 Q 63 15 63 38 L 46 38 L 46 52 L 83 52 L 83 10 Q 65 -1 42 -1 Q 0 -1 0 50 Q 0 101 43 101 Q 64 101 80 91 Z'],
  "'":[16,'M 0 100 L 17 100 L 17 85 L 7 71 L 1 71 L 6 83 L 0 83 Z'],
  s:[60,'M 56 48 L 43 48 Q 41 61 30 61 Q 19 61 19 54 Q 19 49 35 46 Q 59 41 59 23 Q 59 -1 30 -1 Q 12 -1 2 5 L 2 25 L 16 25 Q 17 12 30 12 Q 42 12 42 20 Q 42 25 23 30 Q 1 35 1 52 Q 1 73 30 73 Q 46 73 56 67 Z'],
  A:[96,'M 0 0 L 0 14 L 9 14 L 37 100 L 60 100 L 88 14 L 97 14 L 97 0 L 56 0 L 56 14 L 66 14 L 62 29 L 32 29 L 28 14 L 38 14 L 38 0 Z','M 36 44 L 58 44 L 47 79 Z'],
  C:[80,'M 77 63 L 61 63 Q 60 84 43 84 Q 21 84 21 50 Q 21 15 44 15 Q 62 15 62 35 L 79 35 Q 79 -1 43 -1 Q 0 -1 0 50 Q 0 101 45 101 Q 65 101 77 91 Z'],
  D:[89,'M 0 0 L 0 14 L 11 14 L 11 86 L 0 86 L 0 100 L 41 100 Q 89 100 89 50 Q 89 0 41 0 Z','M 31 16 L 41 16 Q 68 16 68 50 Q 68 84 41 84 L 31 84 Z'],
  E:[76,'M 0 0 L 0 14 L 11 14 L 11 86 L 0 86 L 0 100 L 75 100 L 75 72 L 60 72 L 59 85 L 31 85 L 31 59 L 63 59 L 63 43 L 31 43 L 31 15 L 59 15 L 61 30 L 76 30 L 76 0 Z'],
  M:[119,'M 0 0 L 0 14 L 11 14 L 11 86 L 0 86 L 0 100 L 39 100 L 60 39 L 81 100 L 119 100 L 119 86 L 108 86 L 108 14 L 119 14 L 119 0 L 78 0 L 78 14 L 89 14 L 89 74 L 65 8 L 53 8 L 29 74 L 29 14 L 40 14 L 40 0 Z'],
  Y:[92,'M 23 0 L 23 14 L 36 14 L 36 40 L 9 86 L 0 86 L 0 100 L 41 100 L 41 86 L 31 86 L 47 56 L 62 86 L 52 86 L 52 100 L 92 100 L 92 86 L 83 86 L 56 40 L 56 14 L 69 14 L 69 0 Z'],
  T:[85,'M 19 0 L 19 14 L 32 14 L 32 85 L 16 85 L 15 70 L 0 70 L 0 100 L 85 100 L 85 70 L 70 70 L 69 85 L 53 85 L 53 14 L 66 14 L 66 0 Z'],
  O:[87,'M 0 50 Q 0 102 44 102 Q 87 102 87 50 Q 87 -2 44 -2 Q 0 -2 0 50 Z','M 21 50 Q 21 14 44 14 Q 66 14 66 50 Q 66 86 44 86 Q 21 86 21 50 Z'],
  K:[92,'M 0 0 L 0 14 L 11 14 L 11 86 L 0 86 L 0 100 L 40 100 L 40 86 L 31 86 L 31 57 L 57 86 L 49 86 L 49 100 L 90 100 L 90 86 L 80 86 L 48 52 L 81 14 L 92 14 L 92 0 L 49 0 L 49 14 L 58 14 L 35 41 L 31 37 L 31 14 L 40 14 L 40 0 Z'],
  ' ':[25]
}
function path(d,offset){
  const s=new T.Shape(),tokens=d.split(' ')
  let i=0
  while(i<tokens.length){
    const op=tokens[i++]
    if(op==='M')s.moveTo(+tokens[i++]+offset,+tokens[i++])
    if(op==='L')s.lineTo(+tokens[i++]+offset,+tokens[i++])
    if(op==='Q')s.quadraticCurveTo(+tokens[i++]+offset,+tokens[i++],+tokens[i++]+offset,+tokens[i++])
    if(op==='Z')s.closePath()
  }
  return s
}
function typeface(text,weight){
  const shapes=[]
  let x=0
  for(const ch of text){
    const [w,form,hole]=glyphs[ch]
    if(form){
      const shape=path(form,x)
      if(hole)shape.holes.push(path(hole,x))
      shapes.push(shape)
    }
    x+=w+7
  }
  const geo=new T.ExtrudeGeometry(shapes,{bevelEnabled:true,depth:weight,curveSegments:8,bevelThickness:1.07,bevelSegments:2,bevelSize:1.03})
  geo.translate(-(x-7)/2,-50,0)
  geo.scale(1/(x-7),.01,.01)
  return geo
}
const name=typeface("G's ACADEMY",16),city=typeface('TOKYO',18)
const cyan=[lit(.911,3.196,4.163),lit(.093,1.094,1.565)]
const backlit=[lit(1.26,3.23,4.71),lit(.142,1.04,1.68)]
const shade=lit(0x402013)
export function letters(g,x,y,z,ry,w,h,style='desk'){
  const b=group(g,x,y,z,ry)
  const shape=style==='city'?city:name
  const led=style==='blue'
  const m=new T.Mesh(shape,led?cyan:backlit)
  m.scale.set(w,h,h)
  b.add(m)
  if(!led){
    const contact=new T.Mesh(shape,shade)
    contact.scale.set(w*1.001,h*1.053,h*.45)
    contact.position.set(.0043,-.012,-.005)
    b.add(contact)
    face(b,glow,0,.002,-.004,w*1.51,h*4.14,0,0,0,0x247db5)
  }else{
    face(b,glow,0,.001,.037,w*1.54,h*3.3,0,0,0,0x387a9f)
  }
}
