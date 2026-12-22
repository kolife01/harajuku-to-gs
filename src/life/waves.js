import {crossingCycle} from '../route.js'
// Each row gives the travel axis, signed direction, lane centre, 
// distance at the stop line, and a small departure offset.
export const lanes=[
  [0, 1,36.06,61.19,.15],[0, 1,39.41,60.67,.68],
  [0,-1,31.82,105.7,.3],[0,-1,28.63,106.5,1.17],
  [1, 1,79.21,19.13,.23],[1, 1,82.44,19.75,.93],
  [1,-1,85.76,56.13,.04],[1,-1,89.18,56.46,1.07],
].map(([x,sign,axis,start,delay])=>({x,sign,axis,start,delay,a:x?(sign>0?0:Math.PI):-sign*Math.PI/2}))
export function progressAt(lane,j,time){
  const {x,sign,axis,start,delay}=lane
  // Begin decelerating ahead of the line, queue, then accelerate smoothly.
  // The repeat occurs beyond the model's visible street section.
  const u=time-(x?0:crossingCycle/2)-delay-j*.82
  const v=((u+16)%crossingCycle+crossingCycle)%crossingCycle-16
  const roll=t=>t<0?0:t<3.1?1.45*t*t:8.99*(t-1.55)
  const d=roll(v)-roll(-v-3.13)-j*6.56
  const along=start+sign*d
  return {x:x?along:axis,z:x?axis:along,d}
}
