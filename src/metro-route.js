// Shared station survey. Local axes follow the avenue and the cross street.
// The below-ground distances are schematic. Anchors are shared by the guide,
// the stairs, the floor cut-outs and the map, including every landing.
export const levels={surface:3.24,b1:-5.26,b3:-13.93,b4:-21.24,b5:-27.36}
const {b1,b3,b4,b5,surface}=levels

// [id at start, id at end, length, number of risers, length of landing]
const stairsC=[['up','cl1',3.9,13,1.1],['cr2','cl2',3.6,12,1.1],['cr3','cl3',3.9,13,1.1],['cr4','upper',3.9,13,0]]
const stairsF=[['transferUp','change1',5.1,17,1.4],['change2','change3',5.1,17,1.4],['change4','chiyoda',2.7,9,0]]
const stairsExit=[['exitUp','exitL1',5.4,18,3.8],['exitU2','exitL2',4.5,15,0]]
function series(spec,x,y,z,dx,dz,radius){
  const data=[]
  for(const [id,end,len,n,pad] of spec){
    data.push([id,x,z,y,radius])
    x+=dx*len;z+=dz*len;y=Number((y+n*.17).toFixed(2))
    data.push([end,x,z,y,radius])
    x+=dx*pad;z+=dz*pad
  }
  return data
}
export const cFlights=series(stairsC,38.9,b3,73,1,0,1.022)
export const fFlights=series(stairsF,165.7,b4,75.54,-1,0,1.19)
export const exitFlights=series(stairsExit,27.54,b1,107.3,1,0,1.315)
export const escalators=[
  ['fEsc','fUpper',254.45,b5,64.5,254.45,b4,75.1,.397],
  ['cEsc','upper',84.9,b3,73.08,69.3,b1,73.08,.406]
]
const escalator=i=>{
  const [a,b,x,y,z,u,h,v,r]=escalators[i]
  return [[a,x,z,y,r],[b,u,v,h,r]]
}
const cNodes=[
  ['start',32.72,78.12,b3,1.06],['lead',32.72,73,b3,1.51,1.68],
  ['stairs',36.75,73,b3,1.19],...cFlights,
  ['right',63.5,73,b1,1.39,1.46],['hall',63.5,79.5,b1,1.49,1.42]
]
const fNodes=[
  ['start',257.6,53.5,b5,1.33],['lead',257.6,56.8,b5,1.2,1.5],
  ['stairs',254.45,61.5,b5,1.15,1.8],...escalator(0),
  ['transfer',254.45,78.63,b4,1.38,1.42],
  ['pass',248,78.63,b4,1.65,1.43],['mural',237,74.37,b4,1.43,2.1],
  ['link',223.3,74.37,b4,1.45],['elevator',182,74.37,b4,1.3,1.19],
  ['north',174,73.67,b4,.848,1.216],['split',169.3,75.54,b4,1.17,1.13],...fFlights,
  ['west',144,77.14,b3,1.45,1.61],['along',133,77.14,b3,1.21],
  ['escalator',96,77.14,b3,1.25,1.93],['align',88.32,73.08,b3,.87,1.75],...escalator(1),
  ['hall',63.5,79.5,b1,1.52,2.1]
]
// Below ground, author the lines along local X. Both branches run parallel
// past the small island of shops. Rotate the whole station together so that
// a left turn at the end of the passage meets the existing Exit 1 stairs.
export const stationFrame={x:-60.64,z:112.82,yaw:Math.PI/2}
export function stationPoint(x,z){return [z+stationFrame.x,stationFrame.z-x]}
export const metropia={front:21.55,back:8.67,left:82.76,right:74.94,division:18.53,window:14.37}
const concourse=[
  ['gateTurn',57.23,79.5,b1,1.64],['gateLane',44.78,79.5,b1,.44],
  ['ticket',42.5,79.5,b1,.223],['beyond',40.5,79.5,b1,.654],
  ['concourse',35.22,79.5,b1,1.32,1.2],['coffee',31.53,79.59,b1,1.16,1.45],
  ['fork',29.44,80.88,b1,.99,1.38],['around',27.86,84.55,b1,.86,1.04],
  ['store',25.58,85.17,b1,1.07,1.1],['roundel',21.67,85.17,b1,1.09],
  ['window',16.57,85.17,b1,1.15],['exit1',10.9,85.17,b1,1.15],
  ['exitTurn',5.52,85.17,b1,1.28,1.64]
]
const surfaceRoute=[
  ...exitFlights,['elbow',43.45,107.3,.35,1.19,1.45],
  ['east',43.45,105.1,.35,1.17],['outside',43.45,100,surface,1.19],
  ['pavement',43.45,97.18,surface,1.06,1.28],
  ['safe2',46.69,97.18,surface,1.14],['approach',50.5,97.18,surface,.89,1.35]
]
export const metroNodes=n=>[
  ...[...(n===3?cNodes:fNodes),...concourse].map(([id,x,z,...data])=>[id,...stationPoint(x,z),...data]),
  ...surfaceRoute
]
export const metroSections=n=>[
  ...(n===3?[
    ['start','千代田線ホーム','地下3階・2号車付近'],
    ['stairs','代々木公園方面の階段','地下3階 → 地下1階'],
    ['upper','改札への通路','右に曲がってもう一度右へ']
  ]:[
    ['start','副都心線ホーム','10両の4号車・8両の3号車付近'],
    ['fEsc','上りエスカレーター','地下5階 → 地下4階'],
    ['fUpper','千代田線への乗り換え','改札を出ず右斜め後ろへ'],
    ['link','連絡通路','突き当たりの階段へ'],
    ['transferUp','千代田線への階段','地下4階 → 地下3階'],
    ['chiyoda','千代田線ホーム','代々木上原方面へ'],
    ['escalator','5号車付近の上り口','地下3階 → 地下1階']
  ]),
  ['gateTurn','代々木公園方面改札','出口1〜3の案内を確認'],
  ['concourse','ドーナツ店前','左の通路が1番出口方面'],
  ['window','スターバックス横','窓を右に見て突き当たりを左へ'],
  ['exitTurn','1番出口の階段','地下1階 → 地上'],
  ['outside','1番出口の右隣','白いタイル壁を目印に']
]
export const metroManeuvers=n=>[
  ...(n===3?[
    ['start','lead','right','2号車付近の階段へ','ホーム中央で右の「出口 1〜3」へ'],
    ['lead','up','up','代々木公園方面へ','エスカレーター横の階段を上ります'],
    ['up','upper','up','地下1階へ上る','上りきった先で右へ曲がります'],
    ['upper','right','right','少し進んで右へ','手すりに沿って進みます'],
    ['right','hall','right','もう一度右へ','代々木公園方面改札が見えます']
  ]:[
    ['start','stairs','ahead','千代田線のりかえへ','10両なら4号車、8両なら3号車付近です'],
    ['stairs','fUpper','up','地下4階へ上る','神宮前交差点方面改札は出ません'],
    ['fUpper','pass','right','改札を出ず右斜め後ろへ','緑の「千代田線」の案内に沿って進みます'],
    ['pass','link','ahead','連絡通路へ','白いタイルの通路を進みます'],
    ['link','elevator','ahead','通路をまっすぐ','奥のエレベーターを目指します'],
    ['elevator','north','ahead','エレベーターの右側へ','突き当たりの階段に向かいます'],
    ['north','chiyoda','up','地下3階へ上る','千代田線ホームに出ます'],
    ['chiyoda','west','ahead','ホームをまっすぐ','代々木上原方面へ進みます'],
    ['west','escalator','ahead','5号車付近まで進む','代々木公園方面改札を目指します'],
    ['escalator','upper','up','エスカレーターで地下1階へ','「出口 1〜3」の黄色い案内が目印です'],
    ['upper','hall','left','左斜め前へ','右に向きを変えて改札へ進みます']
  ]),
  ['hall','gateTurn','ahead','代々木公園方面改札へ','「出口 1〜3」の案内に沿って進みます'],
  ['gateTurn','beyond','ahead','改札を出る','正面のドーナツ店が目印です'],
  ['beyond','coffee','ahead','ドーナツ店の方へ','左隣にスターバックスの丸い看板があります'],
  ['coffee','store','left','ドーナツ店の左側へ','黄色い「出口 1」の矢印に沿って進みます'],
  ['store','window','ahead','丸い看板を右手に直進','スターバックスの客席が見えてきます'],
  ['window','exit1','ahead','窓の横をまっすぐ','ガラス越しの客席を右に見て進みます'],
  ['exit1','exitTurn','left','突き当たりを左へ','1番出口の階段があります'],
  ['exitTurn','exitL1','up','1番出口の階段を上る','最初の踊り場では直進します'],
  ['exitL1','exitL2','up','そのまま次の階段へ','上りきったら左へ曲がります'],
  ['exitL2','east','left','踊り場を左へ','最後の階段で地上に出ます'],
  ['east','outside','up','地上へ上る','1番出口を出たら右です'],
  ['outside','pavement','right','地上に出て右へ','横断歩道は渡りません'],
  ['pavement','safe2','ahead','白いタイル壁に沿って進む','右手の「BASE for GEEK G’s」が目印です'],
  ['safe2','ring','right','右の丸いゲートへ','JUNCTION harajuku に入ります']
]
