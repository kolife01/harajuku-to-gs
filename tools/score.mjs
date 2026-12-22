// "表参道口" — original instrumental for the walk. Notes are MIDI pitches;
// timings within each bar are sixteenths, with a small amount of swing.
// Only the compact loop goes to the browser. The film gets its own ending.
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const rate=48000,tau=2*Math.PI
const C=[36,52,59,62,67],E=[40,55,59,62,66],F=[41,53,57,64,67],G=[43,53,59,64,69]
const A=[33,52,55,59,60],D=[38,53,60,64,69],C7=[36,52,58,62,69],A7=[33,55,61,65,71]
const Fm=[41,53,56,60,62],Gs=[43,55,60,64,69],last=[36,48,52,57,62,67,76]
const progression=[
  C,E,F,G, F,Gs,E,A, D,G,C,C7,
  F,Fm,E,A7,D,G,E,A7, F,E,D,G,
  F,Gs,E,A,D,G,C,G, F,E,D,G,last
]
// Short phrases leave space for station announcements and the intercom.
const phrases={
  0:[[2,67,2],[5,71,2],[8,74,5]],
  2:[[2,72,2],[5,69,4],[11,67,2],[14,64,3]],
  3:[[6,62,3],[11,64,2],[14,67,1]],
  4:[[0,69,4],[6,67,2],[9,72,2],[12,76,4]],
  5:[[2,74,4],[8,72,2],[11,69,3]],
  6:[[1,67,2],[4,71,4],[10,74,2],[13,71,2]],
  7:[[0,72,5],[6,69,2],[10,64,4]],
  8:[[2,65,2],[5,69,2],[8,72,6]],
  9:[[3,71,2],[6,69,3],[12,67,4]],
  10:[[2,64,5],[11,62,2],[14,64,2]],
  11:[[2,67,4],[10,70,2],[13,72,2]],
  12:[[0,76,6],[6,72,2],[10,69,3],[14,67,2]],
  13:[[2,68,4],[8,65,2],[11,62,2],[14,65,2]],
  14:[[0,67,3],[4,71,3],[10,74,4]],
  15:[[4,73,4],[10,71,2],[14,67,2]],
  16:[[2,69,5],[9,65,2],[12,64,2],[14,62,2]],
  17:[[2,64,2],[6,67,3],[11,69,2],[14,71,2]],
  18:[[2,74,4],[8,71,2],[11,67,3]],
  19:[[4,65,2],[8,64,2],[12,61,2]],
  20:[[0,60,6],[8,64,4],[12,67,4]],
  21:[[4,66,4],[9,62,3],[13,59,2]],
  25:[[10,64,2],[14,67,2]],
  26:[[0,71,3],[5,74,2],[8,76,4],[14,74,2]],
  27:[[1,72,6],[8,69,2],[11,67,2],[14,64,2]],
  28:[[2,65,2],[5,69,2],[8,72,5],[14,76,2]],
  29:[[2,74,6],[10,71,2],[13,69,2]],
  30:[[0,67,6],[8,64,2],[13,62,3]],
  31:[[3,59,3],[8,62,2],[11,64,2],[14,67,2]],
  32:[[0,69,4],[6,67,2],[9,72,2],[12,76,4]],
  33:[[1,74,4],[6,71,2],[10,67,5]],
  34:[[2,65,4],[9,64,2],[12,62,4]],
  35:[[2,59,3],[7,62,3],[11,67,3]]
}

export function score({landing,metro=false}={}){
  const loop=!landing
  const bars=loop?32:metro?35:36
  const bar=loop?2.4:landing/bars
  const size=Math.round((bar*bars+(loop?0:2.6))*rate)
  const L=new Float32Array(size),R=new Float32Array(size)
  const echoL=new Float32Array(size),echoR=new Float32Array(size)
  let seed=10319
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const wiggle=x=>(rand()-.5)*x
  function play(start,len,amp,pan,voice,send=0){
    const offset=Math.round(start*rate),count=Math.round(len*rate)
    const l=amp*Math.sqrt(.5-pan*.5),r=amp*Math.sqrt(.5+pan*.5)
    for(let i=0;i<count;i++){
      let j=i+offset
      if(j>=size){if(!loop)break;j-=size}
      if(j<0){if(!loop)continue;j+=size}
      const v=voice(i/rate)*Math.min(1,i/95,(count-i)/240)
      L[j]+=l*v;R[j]+=r*v
      if(send){echoL[j]+=send*l*v;echoR[j]+=send*r*v}
    }
  }
  function key(t,n,len,gain,pan,top=false){
    const f=440*Math.pow(2,(n-69+wiggle(.052))/12)
    const w=tau*f,phase=rand()*tau,theta=rand()*tau
    const brightness=top?.84:.37
    play(t,len+.78,gain,pan,s=>{
      const a=w*s,release=Math.exp(-Math.max(0,s-len)*8.8)
      const attack=1-Math.exp(-s*(top?290:128))
      const tine=brightness*Math.exp(-s*6.7)*Math.sin(2.002*a)
      const body=Math.sin(a+tine+.039*Math.sin(tau*4.58*s+phase))
      const edge=.23*Math.sin(2.006*a+theta)*Math.exp(-s*2.6)+.095*Math.sin(3.992*a)*Math.exp(-s*9)
      const shimmer=.197*Math.sin(a*.9981+.27*Math.sin(tau*1.2*s+theta))
      return (body+edge+shimmer)*release*attack*Math.exp(-s*(top?2.86:1.46))
    },top?.56:.18)
  }
  function bass(t,n,len,amp){
    const w=tau*440*2**((n-69)/12)
    play(t,len+.18,amp,0,s=>{
      const a=w*(s+.00082*(1-Math.exp(-42*s)))
      const thrum=Math.sin(a)+.39*Math.sin(2*a+.05)+.158*Math.sin(3*a)*Math.exp(-2.8*s)+.094*Math.sin(5*a)*Math.exp(-15*s)
      return thrum*(1-Math.exp(-s*224))*Math.exp(-s*1.94-Math.max(0,s-len)*30)
    })
  }
  function kick(t,amp){
    play(t,.427,amp,0,s=>Math.sin(tau*(51*s+1.63*(1-Math.exp(-49*s))))*Math.exp(-11.2*s)+wiggle(.65)*Math.exp(-s*231))
  }
  function rim(t,amp){
    let lo=0,hi=0
    play(t,.24,amp,-.115,s=>{
      const z=wiggle(2);lo+=.08*(z-lo);hi+=.71*(z-hi)
      const click=.58*Math.sin(tau*464*s)+.405*Math.sin(tau*827*s)+.4*Math.sin(tau*194*s)
      return click*Math.exp(-s*56)+(hi-lo)*Math.exp(-21*s)*.74
    },.24)
  }
  function hat(t,amp,open=false){
    let prev=0,band=0
    play(t,open?.33:.153,amp,.35+wiggle(.31),s=>{
      const x=wiggle(2)
      band+=.65*(x-prev-band);prev=x
      return (band+.16*Math.sin(tau*5321*s)*Math.sin(tau*2761*s))*Math.exp(-(open?18:47)*s)
    },.08)
  }
  for(let i=0;i<=(loop?31:36);i++){
    if(!loop&&metro&&i===3)continue
    const start=(i-(!loop&&metro&&i>3?1:0))*bar
    const beat=k=>start+bar*(k+(k%2===1?.111:0))/16
    const [root,...chord]=progression[i]
    if(i===36){
      bass(start,36,1.49,.27)
      chord.forEach((p,k)=>key(start+.014*k,p,1.56,.093,-.45+.14*k))
      continue
    }
    const intro=i<4,quiet=i>=20&&i<25,out=i>=32
    const strength=quiet?.63:out?.81:intro?.79:1
    const rhythm=quiet||intro||i===35?[[0,11,1],[12,2,.42]]:
      i%2?[[0,4,1],[6,4,.74],[12,2,.51]]:[[0,5,1],[7,2,.61],[10,4,.83]]
    for(const [pos,duration,v] of rhythm){
      const t=beat(pos)+.009+wiggle(.008)
      chord.forEach((p,k)=>key(t+k*.008+wiggle(.004),p,duration*bar/16,.111*v*(1+wiggle(.21))*strength,-.46+.20*k))
    }
    // Muted octave answers on the other side of the keyboard.
    if(!quiet&&!out&&i>=4&&i%4===1){
      for(const [pos,k] of [[3,1],[5,2],[13,1],[15,0]])key(beat(pos),chord[k]+12,.057,.038,.56,true)
    }
    const low=quiet||intro||out?[[0,root,6,1],[8,root+7,4,.64]]:
      [[0,root,4,1],[6,root+7,1.9,.73],[9,root+12,2.6,.58],[12,root,2.1,.83],[15,progression[i+1][0]-1,.78,.52]]
    for(const [pos,n,d,v] of low)bass(beat(pos)+.014,n,d*bar/16,.35*v*strength)
    const figure=phrases[i]||[]
    for(const [pos,n,d] of figure){
      const t=beat(pos)+.008+wiggle(.016),gain=.164*(1+wiggle(.19))*(out?.88:1)
      key(t,n,d*bar/16,gain,.185,true)
      if(i>=12&&i<20||i===4||i>=26&&i<29)key(t+.018,n-12,d*bar/18,gain*.32,-.26,true)
    }
    if(i>1&&i!==23&&i!==24&&i!==35){
      for(const k of quiet?[0]:i%2?[0,6,10]:[0,7,10])kick(beat(k)+.002,(k===0?.39:.298)*strength)
      for(const k of quiet?[12]:[4,12])rim(beat(k)+.018+wiggle(.012),.204*strength)
      if(i%4===3&&!quiet)rim(beat(15),.067)
      for(let k=0;k<16;k+=2){
        if(quiet&&k%4===0)continue
        hat(beat(k)+.006+wiggle(.012),(k%4?.089:.055)*strength*(1+wiggle(.29)),k===14&&i%4===3)
      }
      if(!quiet)hat(beat(i%2?11:3),.036)
    }
  }
  // Cross-fed dotted eighths and short diffuse room taps. Run a lead-in
  // for the loop so reverb and note tails are continuous across the seam.
  const delay=Math.round(rate*bar*3/16)
  const dl=new Float32Array(delay),dr=new Float32Array(delay)
  const room=[.0371,.0479,.0593,.0787].map(d=>new Float32Array(Math.round(d*rate)))
  let power=0,peak=0
  const lead=loop?rate*3:0
  for(let k=0;k<size+lead;k++){
    const i=(k-lead+size)%size,j=k%delay
    let left=dl[j],right=dr[j]
    dl[j]=echoR[i]*.45+right*.294;dr[j]=echoL[i]*.45+left*.294
    for(let c=0;c<4;c++){
      const line=room[c],idx=k%line.length,s=line[idx]
      line[idx]=(echoL[i]+echoR[i])*.184+.58*s
      if(c%2)left+=s;else right+=s
    }
    if(k<lead)continue
    L[i]=Math.tanh(L[i]+left);R[i]=Math.tanh(R[i]+right)
    power+=L[i]**2+R[i]**2
    peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]))
  }
  const level=Math.min(.78/peak,.111/Math.sqrt(power/(2*size)))
  for(let i=0;i<size;i++){L[i]*=level;R[i]*=level}
  return [L,R]
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const [l,r]=score(),interleaved=new Float32Array(l.length*2)
  for(let i=0;i<l.length;i++){interleaved[2*i]=l[i];interleaved[2*i+1]=r[i]}
  const out=spawnSync('ffmpeg',['-y','-loglevel','error','-f','f32le','-ar',String(rate),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','128k','-metadata','title=表参道口','art/omotesando.mp3'],{input:Buffer.from(interleaved.buffer)})
  if(out.status!==0)throw Error(out.stderr?.toString()||out.error)
}
