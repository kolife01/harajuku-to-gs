// Original, deterministic stereo ambience. All events are locked to the
// recording's simulated time rather than the capture computer's clock.
import fs from 'node:fs/promises'
import {score} from './score.mjs'
import {clamp, mix} from '../src/route.js'
const rate=48000,tau=Math.PI*2
export async function soundtrack(path,frames,fps,r,music=false){
  const samples=Math.round(rate*frames.length/fps)
  const left=new Float32Array(samples),right=new Float32Array(samples)
  let seed=63276
  const noise=()=>2*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)-1
  function play(start,duration,amp,pan,producer){
    const a=left,b=right,k=Math.floor(rate*start)
    const l=amp*Math.sqrt((1-pan)*.5),rr=amp*Math.sqrt((1+pan)*.5)
    const n=Math.floor(rate*duration)
    for(let j=Math.max(0,-k);j<n&&k+j<samples;j++){
      const v=producer(j/rate,j/n)*Math.min(1,j/192,(n-j)/432)
      a[k+j]+=l*v;b[k+j]+=rr*v
    }
  }
  function chime(t,hz,len,amp,p=0,to=hz){
    const f=(to-hz)*.5
    play(t,len,amp,p,(s,u)=>{
      const phase=tau*s*(hz+f*u)
      return (Math.sin(phase)+Math.sin(phase*2.001)*.102)*Math.exp(-5.6*u)
    })
  }
  function shoe(t,h,pan){
    let x=0,y=0
    play(t,.174,h,pan,(s,u)=>{
      x+=.052*(noise()-x);y+=.52*(noise()-y)
      return (Math.sin(tau*(115-53*u)*s)*.33+3.15*x+.33*y)*Math.exp(-u*7.2)
    })
  }
  const m=r.mark
  // Spectrally different air, train and roadway layers, with slow passes.
  let bass=0,mid=0,l1=0,h1=0,l2=0,h2=0
  for(let j=0;j<frames.length;j++){
    const start=Math.round(j*rate/fps),end=Math.round((j+1)*rate/fps)
    const f=frames[j],g=frames[j+1]||f
    for(let i=start;i<end&&i<samples;i++){
      const k=(i-start)/(end-start),t=i/rate,s=mix(f.s,g.s,k)
      const station=r.metro?.54*clamp((m.exitL2-s)/11)+.46*clamp((m.upper+3-s)/12):clamp((m.upper+3-s)/12)
      const indoors=clamp((s-m.ring+2)/5)
      const road=clamp((s-m.east+6)/8)*(1-indoors)
      const moving=.57+.43*Math.sin(1.73*t+.168*Math.sin(t))
      const swell=.6+.4*Math.sin(.628*t)
      const air=.039+.048*station+.04*road-.023*indoors
      const weight=.049+.144*station+.14*road*(.72+.5*swell+.25*moving)
      const bellows=noise()
      bass+=.012*(bellows-bass);mid+=.075*(bellows-mid)
      const a=noise(),b=noise()
      l1+=.028*(a-l1);l2+=.028*(b-l2)
      h1+=.22*(a-h1);h2+=.22*(b-h2)
      const rumble=weight*(bass*1.681+mid*.172+station*.035*Math.sin(tau*t*94.9))
      const pass=.51*air*(1+road*moving)
      left[i]=rumble+air*l1+pass*(h1-l1)
      right[i]=rumble+air*l2+pass*(h2-l2)
    }
  }
  const airL=music?left.slice():null,airR=music?right.slice():null
  if(r.metro){
    // A short cup-and-saucer clink as we pass the window to our right.
    const near=frames.findIndex(f=>f.s>=m.window)/fps
    for(const [off,pitch] of [[-.61,1318],[.28,1559],[.347,1446]]){
      chime(near+off,pitch,.329,.027,.61)
      chime(near+off,pitch*1.764,.176,.014,.53)
    }
  }
  let last=0,foot=1,tone=-1,called=false,door=false,done=false,cross=0
  for(let j=0;j<frames.length;j++){
    const {s,d,call,stopped,done:arrived}=frames[j]
    const time=j/fps
    if(time>last+.255&&d>foot*.77&&!stopped){
      shoe(time,(s<m.upper?.091:s<m.ring?.078:.106)*(1+noise()*.16),foot%2?.22:-.22)
      foot=Math.floor(d/.77)+1;last=time
    }
    if(s>=m.ticket-.8&&!called){chime(time,1186,.145,.112,.28);chime(time+.093,1580,.264,.092,.28);called=true}
    if(stopped)cross=stopped
    else if(cross&&s>=m['wait'+cross]){
      for(let l=0;l<4;l++){
        chime(time+l*1.29,1457,.23,.064/(1+l*.34),-.43,927)
        if(cross===2)chime(time+.137+l*1.29,1821,.194,.049/(1+l*.43),-.403,1304)
      }
      cross=0
    }
    if(call>=0){
      const id=Math.min(3,Math.floor(call/.56))
      if(id!==tone){
        if(id<3){chime(time,id?697:941,.146,.103,-.22);chime(time,id?1209:1336,.156,.092,-.22)}
        else{chime(time,854,.747,.164,-.16);chime(time+.247,649,1.08,.16,-.16)}
        tone=id
      }
      if(call>5.45&&!door){shoe(time,.118,-.11);shoe(time+.085,.071,-.11);door=true}
    }
    if(arrived&&!done){
      for(const [k,hz] of [523.25,659.25,784,1046.5].entries())chime(time+k*.194,hz,1.72,.117,k*.125-.2)
      done=true
    }
  }
  const motif=music?[659.25,783.99,987.76,1174.66,987.76]:[659.25,830.61,987.76,1244.51,987.76]
  for(const [j,hz] of motif.entries())chime(3.57+j*.244,hz,.615,music?.053:.081,-.39)
  let loud=0,peak=0
  for(let i=0;i<samples;i++){
    const fade=Math.min(1,i/(rate*.4),(samples-i)/(rate*1.41))
    left[i]*=fade;right[i]*=fade
    loud+=left[i]**2+right[i]**2
    peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]))
  }
  const gain=Math.min(.797/peak,.061/Math.sqrt(loud/(2*samples)))
  if(music){
    const at=check=>frames.findIndex(check)/fps
    const landing=at(f=>f.done),intercom=at(f=>f.call>=0),gate=at(f=>f.s>=m.ticket-.8)
    const [a,b]=score({landing,metro:r.metro})
    // Leave the cue tones intelligible and resolve the last chord at the lectern.
    const duck=(t,d)=>.5-.5*Math.cos(Math.PI*clamp(Math.min((t+.34)/.31,(d+.68-t)/.68)))
    for(let i=0;i<samples;i++){
      const t=i/rate
      const f=clamp((samples-i)/rate/1.55)
      const bed=.90*(1-.387*duck(t-intercom,3.18)-.28*duck(t-gate,.42)-.18*duck(t-3.57,1.2)-.16*duck(t-landing,2.45))*f
      const fx=gain*(.586+.15*duck(t-intercom,3.18)+.16*duck(t-gate,.42))
      // Pull back broadband train and road noise under the music. Leave the
      // footsteps, glass clink, gate beeps and the final four notes distinct.
      const pad=.48*Math.min(1,t/.4,(samples-i)/(rate*1.41))
      left[i]=a[i]*bed+(left[i]-airL[i]*pad)*fx
      right[i]=b[i]*bed+(right[i]-airR[i]*pad)*fx
    }
  }
  const pcm=Buffer.allocUnsafe(samples*4)
  const convert=x=>Math.round(clamp(x*(music?1:gain),-.997,.997)*32767)
  for(let i=0;i<samples;i++){
    pcm.writeInt16LE(convert(left[i]),4*i)
    pcm.writeInt16LE(convert(right[i]),4*i+2)
  }
  await fs.writeFile(path,pcm)
}
