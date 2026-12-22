// E235-style rolling stock adapted from the Tokyo Station edition. Both
// near sides face west here, the train on platform two runs in reverse.
import { T,pi,put,art,type,rect,box,pole,face as plate,span as beam,metal,tube,lamp,zinc,sides,half as xAxis,group } from '../world.js'
import { reflected,finish } from '../surface.js'
const ink=0x15191a
const b=(m,x,y,z,w,h,d,g,rx=0,ry=0,rz=0)=>box(g,m,x,y,z,w,h,d,ry,rx,rz)
const pipe=(m,x,y,z,r,h,g,rx=0,rz=0)=>pole(g,m,x,y,z,r,h,rx,rz)
const face=(m,x,y,z,w,h,ry,g)=>plate(g,m,x,y,z,w,h,ry)
const span=(m,a,b,w,d,g)=>beam(g,m,a,b,w,d)
const steel=(c,x,y,z,w,h,d,g,rx=0)=>box(g,metal,x,y,z,w,h,d,0,rx,0,c)
export const rows=[-7.5,-2.5,2.5,7.5],cars=Array.from({length:11},(_,i)=>(i-5)*20)
const sill = 0x909596,
  green = 0x7fda53,
  shell = 0xb6babc,
  seal = 0x252e32
function rounded(path, x, y, w, h, r) {
  const x0 = x - w / 2,
    x1 = x + w / 2,
    y0 = y - h / 2,
    y1 = y + h / 2
  path.moveTo(x0 + r, y0)
  path.lineTo(x1 - r, y0)
  path.quadraticCurveTo(x1, y0, x1, y0 + r)
  path.lineTo(x1, y1 - r)
  path.quadraticCurveTo(x1, y1, x1 - r, y1)
  path.lineTo(x0 + r, y1)
  path.quadraticCurveTo(x0, y1, x0, y1 - r)
  path.lineTo(x0, y0 + r)
  path.quadraticCurveTo(x0, y0, x0 + r, y0)
  path.closePath()
  return path
}
function cutout(w, h, ww, wh, y, r) {
  const shape = rounded(new T.Shape(), 0, h / 2, w, h, 0.019)
  shape.holes.push(rounded(new T.Path(), 0, y, ww, wh, r))
  return new T.ShapeGeometry(shape, 6)
}
function rim(w, h, r) {
  const shape = rounded(new T.Shape(), 0, 0, w + 0.078, h + 0.078, r + 0.032)
  shape.holes.push(rounded(new T.Path(), 0, 0, w - 0.015, h - 0.015, r))
  return new T.ShapeGeometry(shape, 5)
}
const panels = new Map()
const bodyMaterial = finish('steel')
function panel(g, x, z, w, door) {
  const ww = door ? 0.41 : w > 2 ? 2.04 : 0.869
  const wh = door ? 1.116 : 1.08
  const h = door ? 2.117 : 2.384
  const y = door ? 1.418 : 1.379
  const r = door ? 0.061 : 0.127
  const key = w + '-' + door
  if (!panels.has(key)) panels.set(key, [cutout(w, h, ww, wh, y, r), rim(ww, wh, r)])
  const [shellGeo, edgeGeo] = panels.get(key)
  put(shellGeo, bodyMaterial, x, 0.014, z, 1, 1, 1, 0, 0, 0, g, door ? green : shell)
  put(edgeGeo, seal, x, y + 0.014, z + 0.009, 1, 1, 1, 0, 0, 0, g)
  put(edgeGeo, bodyMaterial, x, y + 0.014, z + 0.005, 1.044, 1.064, 1, 0, 0, 0, g, 0xb8bdc1)
  b(trainGlass, x, y + 0.014, z - 0.009, ww, wh, 0.015, g)
  if (!door && w > 2) {
    steel(seal, x, 1.398, z + 0.019, 0.049, wh, 0.043, g)
    steel(0xadada6, x + 0.019, 1.398, z + 0.022, 0.012, wh, 0.046, g)
  }
}
const trainGlass = new T.MeshPhongMaterial({
  color: 0x284a54,
  transparent: true,
  opacity: 0.43,
  depthWrite: false,
  specular: 0x77878b,
  shininess: 34,
})
trainGlass.onBeforeCompile = (s) => {
  s.uniforms.uMirror = reflected
  s.fragmentShader =
    'uniform samplerCube uMirror;\n' +
    s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
  vec3 vw=normalize(vViewPosition);
  vec3 rr=inverseTransformDirection(reflect(-vw,normal),viewMatrix);
  float glint=pow(max(0.,1.-abs(rr.y-.28)*5.),6.);
  float f=pow(1.-abs(dot(vw,normal)),2.);
  outgoingLight+=vec3(.04,.10,.12)*f+glint*vec3(.21,.235,.26);
  vec3 site=textureCube(uMirror,rr,1.15).rgb;
  outgoingLight+=site*(.46+f*.44);
  diffuseColor.a+=f*.24;
  #include <opaque_fragment>`,
    )
}
const sticker = art(128, 152, (c) => {
  rect(c, '#f9f8eb', 0, 0, 128, 152)
  rect(c, '#35965b', 9, 9, 110, 79)
  type(c, '↔', 64, 45, 85, 'white')
  type(c, 'ひらくドア', 64, 119, 21)
})
const hanging = new T.TorusGeometry(0.057, 0.01, 5, 14)
const ad = art(768, 194, (c) => {
  rect(c, '#f9f4e6', 0, 0, 768, 194)
  rect(c, '#2b7885', 0, 0, 192, 194)
  type(c, '旅', 94, 99, 103, '#fff')
  type(c, '週末、海へ。', 482, 94, 67)
  rect(c, '#ad5136', 209, 154, 526, 8)
})
const destination = art(768, 156, (c) => {
  rect(c, '#101819', 0, 0, 768, 156)
  rect(c, '#6aa12f', 9, 8, 128, 140)
  type(c, 'JY', 73, 80, 70, '#fff')
  type(c, '山手線', 451, 56, 87, '#f6faff')
  type(c, 'Yamanote Line', 451, 124, 42, '#dcf4ff')
})
const roofVent = art(
  512,
  112,
  (c) => {
    rect(c, '#3a3935', 0, 0, 512, 112)
    for (let x = 0; x < 512; x += 12) rect(c, '#9a9e9c', x, 0, 5, 112)
  },
  false,
)
const windscreen = new T.MeshPhongMaterial({ color: 0x11212b, specular: 0x8dbded, shininess: 38 })
windscreen.onBeforeCompile = (s) => {
  s.uniforms.sky = reflected
  s.fragmentShader =
    'uniform samplerCube sky;\n' +
    s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
  vec3 dir=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  outgoingLight+=textureCube(sky,dir,1.3).rgb*.23;
  #include <opaque_fragment>`,
    )
}
const stopLight = new T.MeshBasicMaterial({ color: new T.Color(3, 0.23, 0.027) })
function cab(train, s, dir) {
  const x = s * 109.799
  steel(green, x, 1.267, 0, 0.292, 2.792, 2.911, train)
  b(0x101c24, x + s * 0.16, 1.54, 0, 0.064, 2.071, 2.659, train)
  b(windscreen, x + s * 0.209, 1.47, 0, 0.032, 1.203, 2.48, train)
  face(destination, x + s * 0.219, 2.327, 0, 1.38, 0.282, xAxis * s, train)
  steel(0x414a4e, x, -0.308, 0, 0.227, 0.48, 2.73, train)
  for (let d of sides) {
    b(s === dir ? lamp : stopLight, x + s * 0.218, 2.39, d * 1.1, 0.04, 0.105, 0.36, train)
    b(0x394248, x + s * 0.216, 1.461, d * 0.629, 0.053, 1.335, 0.096, train)
    span(ink, [x + s * 0.254, 0.859, d * 1.03], [x + s * 0.254, 1.46, d * 0.273], 0.031, 0.029, train)
    steel(0x484b4a, x + s * 0.202, -0.416, d * 0.895, 0.17, 0.11, 0.36, train)
  }
  b(0x383c3e, x + s * 0.409, -0.25, 0, 0.53, 0.315, 0.43, train)
}
export function rollingStock(parent, dir) {
  const train = new T.Group(),
    leaves = [new T.Group(), new T.Group()]
  parent.add(train)
  train.position.z = -1.78
  train.add(...leaves)
  for (const [id, u] of cars.entries()) {
    const half = 1.465
    steel(0x555957, u, -0.104, 0, 19.62, 0.204, 2.9, train)
    b(0x99a7a8, u, 0.01, 0, 19.58, 0.021, 2.92, train)
    steel(shell, u, 2.517, 0, 19.635, 0.231, 2.943, train)
    steel(0xa6acab, u, 2.706, 0, 19.591, 0.18, 2.405, train)
    steel(sill, u, 2.949, 0, 8.22, 0.364, 1.86, train)
    for (let s of sides) {
      face(roofVent, u, 2.968, s * 0.934, 7.85, 0.228, s === 1 ? 0 : pi, train)
      steel(0xacb2b3, u, 2.629, 1.323 * s, 19.571, 0.131, 0.386, train, s * 0.512)
      b(0x565e63, u + s * 9.779, 1.18, 0, 0.094, 2.41, 2.876, train)
      b(ink, u + s * 9.918, 1.131, 0, 0.175, 2.338, 2.549, train)
      b(0x373f41, u + s * 6.829, -0.43, 0, 3.53, 0.646, 2.341, train)
      for (let h of [-1.05, 1.05]) {
        pipe(ink, u + s * 6.829 + h, -0.66, 0, 0.386, 1.267, train, xAxis)
        pipe(zinc, u + s * 6.829 + h, -0.664, 0, 0.168, 2.343, train, xAxis)
      }
      b(0x504b47, u + 3.822 * s, -0.396, 0, 2.041, 0.507, 2.36, train)
    }
    // Interior surfaces and hand straps sit in real depth behind the apertures.
    b(0xc1c9c1, u, 1.19, -1.417, 19.579, 2.39, 0.082, train)
    b(0xeee9d7, u, 2.273, 0, 19.58, 0.059, 2.811, train)
    for (let k of sides) {
      b(tube, u, 2.237, k * 0.56, 19.49, 0.043, 0.174, train)
      pipe(zinc, u, 2.107, k * 0.749, 0.021, 19.514, train, 0, xAxis)
    }
    for (let i = 0; i < 44 && id >= 5; i++) {
      let x = u + (i - 21.5) * 0.432
      b(0xb5b5a8, x, 1.998, 0.646, 0.028, 0.215, 0.026, train)
      put(hanging, 0xe7e2cd, x, 1.841, 0.646, 1, 1, 1, 0, 0.21, 0, train)
    }
    for (let j = -2; j <= 2; j++) {
      let x = u + 5 * j
      if (Math.abs(j) === 2) x -= (1.027 * j) / 2
      panel(train, x, half, Math.abs(j) === 2 ? 1.648 : 3.486, false)
      let w = Math.abs(j) === 2 ? 1.611 : 3.378
      b(0x44616b, x, 1.355, -1.363, w * 0.766, 1.04, 0.027, train)
      b(0x637787, x, 0.457, -1.073, w, 0.179, 0.61, train)
      b(0x718b91, x, 0.73, -1.279, w, 0.591, 0.214, train)
      if (w > 2) {
        face(ad, x, 2.069, -1.34, 1.366, 0.347, 0, train)
        for (let d of sides) pipe(0xbebdb4, x + d * 1.14, 1.051, -0.729, 0.021, 2.08, train)
      }
      steel(0x848888, x, 0.731, half + 0.013, w, 0.032, 0.028, train)
      steel(0xdbdad2, x, 0.687, half + 0.022, w, 0.011, 0.019, train)
    }
    // East-facing windows and doors are visible across the intervening track.
    for (let j of [-5,0,5]) {
      b(0x334958,u+j,1.394,-1.47,2.046,1.104,.045,train)
      b(0x7a8489,u+j,1.394,-1.495,.046,1.125,.057,train)
    }
    for (let dx of rows) {
      b(green,u+dx,1.199,-1.475,1.464,2.391,.047,train)
      b(seal,u+dx,1.052,-1.511,.044,2.087,.038,train)
      for (let s of sides) b(0x28424a,u+dx+s*.367,1.395,-1.513,.432,1.112,.035,train)
      let x = u + dx
      b(0x9fa89e, x, 1.071, -1.345, 1.45, 2.142, 0.047, train)
      steel(green, x, 2.251, half, 1.475, 0.287, 0.034, train)
      steel(0xb8bcbc, x, 2.114, half + 0.017, 1.568, 0.043, 0.057, train)
      steel(0x8d9594, x, 0.033, half, 1.589, 0.063, 0.097, train)
      for (let s of sides) {
        let g = leaves[+(s > 0)],
          xx = x + s * 0.369
        steel(0x666f73, x + s * 0.752, 1.064, half, 0.043, 2.182, 0.084, train)
        panel(g, xx, half - 0.077, 0.741, true)
        face(sticker, xx, 1.479, half - 0.055, 0.123, 0.146, 0, g)
        b(0x284856, xx, 1.428, -1.312, 0.433, 1.053, 0.035, train)
        b(ink, x + 0.018 * s, 1.075, half - 0.062, 0.032, 2.092, 0.048, g)
      }
    }
    face(destination, u, 2.218, half + 0.014, 1.128, 0.226, 0, train)
    const number = art(96, 104, (c) => {
      rect(c, '#45494a', 0, 0, 96, 104)
      type(c, String(id + 1), 48, 52, 64, 'white')
    })
    face(number, u - 8.46, 2.151, half + 0.015, 0.226, 0.25, 0, train)
    for (let j of [-1, 1]) b(stopLight, u + j * 1.411, 2.266, 1.492, 0.061, 0.095, 0.055, train)
  }
  for (let s of sides) cab(train, s, dir)
  const move = ({ x, open }) => {
    train.position.x = x
    leaves[0].position.x = -open * 0.716
    leaves[1].position.x = open * 0.716

  }
  move.group = train
  return move
}
