import {metroNodes,metroSections,metroManeuvers,stationPoint,metropia} from './metro-route.js'
// Local metres. +X points towards Omotesando, +Z towards Shibuya.
// Turning radii keep the camera inside the landings. Stairs are physical steps
// in the scene, with a continuous eye-height profile for comfortable movement.
export const top = 5.94, street = 3.24, base = -3.60
export const clamp = (x,a=0,b=1) => Math.max(a,Math.min(b,x))
export const mix = (a,b,t) => a+(b-a)*t
export const angle = a => Math.atan2(Math.sin(a),Math.cos(a))
export const smooth = t => (t=clamp(t), t*t*(3-2*t))
export const platforms = [0,-10.5]
export const stairX = [-.45,-10.95]
export const crosses = [
  { wait:'wait1', entry:'road1', end:'safe1', from:26.5, to:41.5, axis:'x', other:69.5, width:6.5 },
  { wait:'wait2', entry:'road2', end:'safe2', from:74, to:94, axis:'z', other:47.5, width:6.5 }
]
export const crossingCycle = 32
export const greenDuration = 14.75
// Tuples are [name, x, z, floor height, clear walking radius, corner trim].
function itinerary(n) {
  const o=platforms[n-1], a=stairX[n-1]
  return [
    ...(n>=3?metroNodes(n):[
    ['start',o+1.78,-15.4,0,1.25],
    ['lead',o+1.78,-7.15,0,1.32,1.7],
    ['stairs',a,-2.25,0,1.37,1.3],
    ['up',a,0,0,1.25],['landing',a,5.1,top/2,1.25],
    ['flight',a,6.6,top/2,1.25],['upper',a,11.7,top,1.25],
    ...(n===1? [
      ['right',a,14.4,top,1.24,1.45],['left',-6.65,14.4,top,1.41,1.6],
    ] : [
      ['right',a,14.4,top,1.42,.9],['left',-9.68,18.2,top,1.4,.9],
    ]),
    ['hall',-6.65,23.4,top,2.52,2.3],
    ['bend',-5.4,38.2,top,2.94,3.4],
    ['gateTurn',-5.4,48,top,2.23,3.0],
    ['gateLane',-2.05,48,top,.38],['ticket',0,48,top,.23],
    ['beyond',2,48,top,.63],['concourse',7,48,top,2.8],
    ['east',13,48,top,1.66],['outside',18.1,48,street,1.66],
    ['porch',23,48,street,1.87,2.55],['trees',23,63.5,street,1.91,2],
    ['turn1',23.35,69.5,street,1.79,2.12],
    ['wait1',25.65,69.5,street,1.92],['road1',26.5,69.5,street,2.45],
    ['safe1',41.5,69.5,street,2.45],['corner',47.5,69.5,street,1.85,2.7],
    ['wait2',47.5,73.15,street,2.33],['road2',47.5,74,street,2.45],
    ['safe2',47.5,94,street,2.42],['approach',50.5,97.5,street,1.4,1.16],
    ]),
    ['ring',50.5,100,street,.57],['logo',50.5,103.25,street,.89,1.02],
    ['down1',53,103.25,street,.79],['lower1',56.3,103.25,street/2,.8],
    ['turn3',57.58,103.25,street/2,.79,.99],['turn4',57.58,106.65,street/2,.82,.99],
    ['down2',56.3,106.65,street/2,.84],['lower2',53,106.65,0,.8],
    ['call',50.62,106.96,0,.81,.35],['entry',49,106.65,0,.32],
    ['lounge',45,106.65,0,1.07,1.32],['passage',45,110,0,.84],
    ['doorTurn',45,123.45,0,.82,1.21],['pantry',46.75,123.45,0,.28],
    ['down3',48.3,123.45,0,.56],['lower3',51.6,123.45,base/2,.69],
    ['mirror',52.85,123.45,base/2,.68,.88],['mirror2',52.85,126.35,base/2,.72,.9],
    ['down4',51.6,126.35,base/2,.73],['lower4',48.3,126.35,base,.71],
    ['campus',46.35,126.35,base,.82,.92],['landingHall',46.35,128.14,base,.83,.46],
    ['glass',46.015,131.65,base,.301,.71],['light',46.008,132.6,base,.481],
    ['desk',46.095,133.041,base,.504,.25],['sign',46.385,134.32,base,.449,.686],
    ['commons',46.46,137.48,base,.719,.88],['partition',46.46,141.623,base,.322],
    ['classroom',46.46,142.832,base,.612],['aisle',46.46,144.004,base,.604],
    ['front',46.46,144.919,base,.522],['approachDesk',46.46,145.827,base,.361],
    ['lectern',46.46,146.372,base,.244]
  ]
}
function between(a,b,t) {
  return {x:mix(a.x,b.x,t),z:mix(a.z,b.z,t),y:mix(a.y,b.y,t),w:mix(a.w,b.w,t)}
}
function distance(a,b){return Math.hypot(a.x-b.x,a.z-b.z)}
function track(n){
  const points=[], mark={}
  const nodes=itinerary(n).map(([id,x,z,y,w,trim])=>({id,x,z,y,w,trim}))
  function add(p,name){
    const prev=points.at(-1)
    p.s=prev?prev.s+distance(p,prev):0
    if(name)mark[name]=p.s
    if(!prev||p.s>prev.s+1e-6)points.push(p)
  }
  for(const [i,v] of nodes.entries()){
    if(!v.trim){add(v,v.id);continue}
    const a=nodes[i-1], b=nodes[i+1]
    const p=between(v,a,Math.min(.49,v.trim/distance(v,a)))
    const q=between(v,b,Math.min(.49,v.trim/distance(v,b)))
    for(let k=0;k<=16;k++){
      const t=k/16
      add(between(between(p,v,t),between(v,q,t),t),k===8?v.id:null)
    }
  }
  const length=points.at(-1).s
  function at(s){
    s=clamp(s,0,length)
    let l=0,h=points.length-1
    while(h-l>1){
      const m=(h+l)>>1
      if(points[m].s>s) h=m
      else l=m
    }
    const a=points[l],b=points[h]
    return {...between(a,b,(s-a.s)/(b.s-a.s)),s,az:Math.atan2(b.x-a.x,b.z-a.z)}
  }
  function nearest(x,z,around,maxJump=5) {
    let best=Infinity,result
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i]
      if(b.s<around-maxJump||a.s>around+maxJump)continue
      const l=b.s-a.s
      const t=clamp(((x-a.x)*(b.x-a.x)+(z-a.z)*(b.z-a.z))/(l*l))
      const px=a.x+(b.x-a.x)*t,pz=a.z+(b.z-a.z)*t
      const d=(px-x)**2+(pz-z)**2
      const s=a.s+l*t
      if(d<best && Math.abs(s-around)<=maxJump){
        best=d;result={...between(a,b,t),s,offset:Math.sqrt(d)}
      }
    }
    return result
  }
  const stairs=nodes.slice(1).flatMap((v,i)=>Math.abs(v.y-nodes[i].y)>.01?[[mark[nodes[i].id],mark[v.id]]]:[])
  const metro=n>=3
  const sections=[
    ...(metro?metroSections(n):[
    ['start',n+'番線ホーム','山手線 '+(n===1?'内回り':'外回り')],
    ['stairs','表参道改札への階段','ホーム → 2階'],
    ['left','連絡通路','表参道改札へ'],
    ['gateTurn','表参道改札','正面の東口へ'],
    ['concourse','東口','階段を下りて右へ'],
    ['trees','駅前の横断歩道','表参道方面へ'],
    ['safe1','原宿駅前交差点','右の横断歩道へ'],
    ]),
    ['safe2','丸いゲート','JUNCTION harajuku'],
    ['logo','ロゴ前の階段','1フロア下へ'],
    ['lower2','インターホン','011 で呼び出し'],
    ['lounge','館内の廊下','左手の扉へ'],
    ['pantry','金縁の鏡の階段','地下の校舎へ'],
    ['campus','G’s 東京校の入口','木の板の前で左へ'],
    ['desk','受付','本棚の先の青いサインへ'],
    ['commons','ラウンジ','正面の教室へ'],
    ['classroom','教室','奥で光る講師卓へ'],
    ['lectern','講師卓','G’s ACADEMY TOKYO']
  ].map(([id,title,detail],i)=>({id,title,detail,i,s:mark[id]}))
  const maneuvers = [
    ...(metro?metroManeuvers(n):[
    ['start','stairs','ahead','表参道改札へ','8号車付近の上り階段を目指します'],
    ['stairs','upper','up','階段を上って2階へ',n===1?'上がったら右へ曲がります':'上がったらそのまま直進します'],
    ...(n===1?[
      ['upper','right','right','上がったら右へ','階段の先の通路を右に曲がります'],
      ['right','left','left','突き当たりを左へ','窓沿いの広い通路に出ます']
    ]:[['upper','left','ahead','そのまま直進','窓沿いの広い通路に出ます']]),
    ['left','bend','ahead','通路をまっすぐ','左の窓に沿って表参道改札へ'],
    ['bend','gateTurn','left','左の表参道改札へ','緑色の自動改札を通ります'],
    ['gateTurn','beyond','ahead','改札を通って正面へ','東口の黄色い案内板に従います'],
    ['beyond','east','ahead','正面の東口へ','階段で地上へ下ります'],
    ['east','outside','down','東口の階段を下りる','下りたら駅の外へ出ます'],
    ['outside','porch','right','外に出て右へ','原宿駅前の交差点に向かいます'],
    ['porch','trees','ahead','歩道をまっすぐ','交差点で左の横断歩道へ'],
    ['trees','wait1','left','左の横断歩道へ','表参道方面へ渡ります'],
    ['wait1','safe1','ahead','1つ目の横断歩道を渡る','渡ったら右に曲がります'],
    ['safe1','wait2','right','右の横断歩道へ','黒いビル「コープオリンピア」が目印です'],
    ['wait2','safe2','ahead','2つ目の横断歩道を渡る','正面の白いタイル壁を目指します'],
    ['safe2','ring','ahead','丸いゲートをくぐる','JUNCTION harajuku に入ります'],
    ]),
    ['ring','logo','left','ロゴの前を左へ','左手の階段に進みます'],
    ['logo','lower1','down','階段を1フロア下りる','エレベーターでは校舎に行けません'],
    ['lower1','down2','right','踊り場で右へ折り返す','もう半分、階段を下ります'],
    ['down2','lower2','down','階段を下りる','ガラス扉の左にインターホンがあります'],
    ['lower2','call','call','011 で呼び出す','応答後にお名前とご用件を伝えます'],
    ['call','lounge','ahead','扉を通って中へ','入ったら左の廊下を進みます'],
    ['lounge','passage','left','左の廊下へ','G’s の扉までまっすぐ進みます'],
    ['passage','doorTurn','ahead','廊下をまっすぐ','左手の「011」の表示を探します'],
    ['doorTurn','pantry','left','左手の扉へ','ガラスの「G’s ACADEMY」が目印です'],
    ['pantry','lower3','down','金縁の鏡の階段を下りる','踊り場で右へ折り返します'],
    ['lower3','down4','right','鏡の前で右へ折り返す','階段の下が G’s 東京校です'],
    ['down4','lower4','down','階段を下りる','正面に木の「G’s CREDO」が見えます'],
    ['lower4','landingHall','left','木の板の前で左へ','ガラス扉の奥に青いサインがあります'],
    ['landingHall','glass','ahead','ガラス扉から校舎へ','入ってすぐ左手が受付です'],
    ['glass','desk','ahead','左に見えるのが受付です','本棚の横をそのまま進みます'],
    ['desk','commons','ahead','青いサインの下を通る','右手にラウンジが見えてきます'],
    ['commons','partition','ahead','正面の教室へ','木の引き戸の間を進みます'],
    ['partition','front','ahead','教室の中央を直進','奥で光る青白い文字が目印です'],
    ['front','lectern','ahead','正面の講師卓へ','木の机の前まで進みます']
  ].map(([id,to,icon,title,detail])=>({id,s:mark[id],end:mark[to],icon,title,detail}))
  return {n,metro,crossings:metro?[]:crosses,nodes,points,mark,sections,maneuvers,at,nearest,length,stairs}
}
export const routes=[1,2,3,4].map(track)
export function look(r,s) {
  const {mark:m}=r
  const onStairs=r.stairs.some(([a,b])=>s>=a-.6&&s<=b+.5)
  const inside=s>=m.ring
  const lead=inside?.95:1.65
  const a=r.at(s-(inside?.47:.82)), b=r.at(s+lead)
  let az=Math.atan2(b.x-a.x,b.z-a.z)
  if(s<7)az+=.044*(1-s/7)
  const slope=(r.at(s+1.9).y-r.at(s-.76).y)/2.66
  let pitch=-.077+Math.atan(slope)*(slope<0?.84:.50)
  if(s<m.stairs)pitch=mix(-.025,pitch,s/m.stairs)
  // Lift the gaze briefly to the dark tower over the pale gate.
  if(!r.metro)pitch+=.325*smooth((s-m.corner+1.13)/4.1)*(1-smooth((s-m.road2-4.8)/9.7))
  if(r.metro){
    // From the gates the kiosk is straight ahead. Pass its left corner
    // before looking across the clear seating window on the right.
    const shop=smooth((s-m.beyond)/4.9)*(1-smooth((s-m.coffee)/3.33))
    const [kx,kz]=stationPoint(metropia.front,79.677)
    az+=angle(Math.atan2(kx-a.x,kz-a.z)-az)*shop
    pitch=mix(pitch,.028,shop)
    const corner=smooth((s-m.around-.09)/4.15)*(1-smooth((s-m.roundel+1.87)/2.24))
    az-=corner*.49
    const window=smooth((s-m.roundel+.83)/5.09)*(1-smooth((s-m.window-1.32)/3.86))
    const [cx,cz]=stationPoint(14.295,81.704)
    const pos=r.at(s)
    const glance=Math.max(-1.242,Math.atan2(cx-pos.x,cz-pos.z))
    az+=angle(glance-az)*window
    pitch=mix(pitch,-.13,window)
    // Follow the letters along the low illuminated wall before the gate.
    const wall=smooth((s-m.outside+.33)/3.57)*(1-smooth((s-m.safe2+1.71)/2.72))
    az+=angle(Math.atan2(47.15-a.x,99.76-a.z)-az)*wall
    pitch=mix(pitch,-.187,wall)
  }
  if(s>m.passage&&s<m.doorTurn)az+=.149*smooth((s-m.doorTurn+6.9)/3.6)*(1-smooth((s-m.doorTurn+2.3)/2.3))
  // Keep the opened glass door in view when the guided pause ends.
  if(s>m.doorTurn-2.4 && s<m.pantry){
    const turn=smooth((s-m.doorTurn+2.4)/1.98)
    az=Math.max(az,.145+1.00*turn)
  }
  if(s>m.lower4-1.9){
    const plaque=smooth((s-m.lower4+1.9)/2.2)*(1-smooth((s-m.campus+.57)/1.58))
    az+=angle(-Math.PI/2-az)*plaque
    pitch=mix(pitch,-.088,plaque)
  }
  const threshold=smooth((s-m.campus+.018)/1.346)*(1-smooth((s-m.landingHall+.082)/1.815))
  pitch=mix(pitch,-.292,threshold)
  if(s>m.landingHall)pitch=mix(pitch,-.025,smooth((s-m.landingHall)/1.74))
  if(s>m.glass-.45){
    const at=r.at(s)
    const counter=smooth((s-m.glass+.38)/1.712)*(1-smooth((s-m.desk)/1.211))
    az+=angle(Math.atan2(47.73-at.x,133.945-at.z)-az)*counter
    pitch=mix(pitch,-.262,counter)
    const sign=smooth((s-m.desk-.134)/1.185)*(1-smooth((s-m.sign-.397)/1.415))
    az+=angle(Math.atan2(46.46-at.x,Math.max(.8,136.66-at.z))-az)*sign
    pitch=mix(pitch,.156,sign)
    const lounge=smooth((s-m.commons+1.47)/2.14)*(1-smooth((s-m.commons-.78)/2.65))
    az-=.264*lounge
    pitch-=.146*lounge
    // Hold the centre line from the doorway. Tilt towards the lettering
    // gradually, without pivoting as the walking speed drops to zero.
    pitch=mix(pitch,-.134,smooth((s-m.partition+1.13)/2.82))
    pitch=mix(pitch,-.434,smooth((s-m.aisle+.69)/(m.lectern-m.aisle+.69)))
  }
  return {az,pitch,onStairs}
}
export function sectionAt(r,s){return r.sections.findLast(v=>v.s<=s+(v.id==='campus'?.826:.045)) || r.sections[0]}
export function cueAt(r,s){return r.maneuvers.findLast(v=>v.s<=s+.045) || r.maneuvers[0]}
