import {clamp} from './route.js'
import {asset} from './surface.js'
export const phonetic=t=>t.replaceAll('G’s','ジーズ').replaceAll('011','ゼロ、いち、いち').replace('1フロア','ひとフロア')
export function makeAudio(){
  let ctx,bus,bed=[]
  let active=false,voiceOn=false,voice=null
  let musicOn=true,musicGain,loop,loading=false,currentLevel=-1,version=-1
  let musicBuffer=null
  const synth=window.speechSynthesis
  const choices=()=>{
    voice=synth?.getVoices().find(x=>x.localService&&/^ja\b/i.test(x.lang))||null
    const input=document.querySelector('#voice')
    input.disabled=!voice
    document.querySelector('#voiceStatus').textContent=voice?'端末の日本語音声':'端末の日本語音声がありません'
  }
  choices()
  synth?.addEventListener?.('voiceschanged',choices)
  function init(){
    ctx=new (window.AudioContext||window.webkitAudioContext)()
    bus=ctx.createGain();bus.gain.value=.0001;bus.connect(ctx.destination)
    musicGain=ctx.createGain();musicGain.gain.value=0;musicGain.connect(bus)
    const data=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*3),ctx.sampleRate)
    const channel=data.getChannelData(0)
    let v=0
    for(let i=0;i<channel.length;i++)channel[i]=v=.65*v+.35*(Math.random()*2-1)
    function wind(type,hz,q=1){
      const player=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
      player.buffer=data;player.loop=true;player.playbackRate.value=.84+Math.random()*.27
      filter.type=type;filter.frequency.value=hz;filter.Q.value=q
      gain.gain.value=.00001;player.connect(filter).connect(gain).connect(bus);player.start()
      return gain.gain
    }
    bed=[wind('lowpass',139),wind('bandpass',715,.6),wind('bandpass',3370,2.5)]
  }
  // Load on the first gesture. A single buffer runs on the audio clock, so
  // changing speed or scrubbing the walk never changes the pitch.
  async function prepareMusic(){
    if(!ctx||!active||!musicOn||loading||loop)return
    loading=true
    try{
      if(!musicBuffer){
        const res=await fetch(asset('omotesando.mp3'))
        if(!res.ok)throw Error('BGM '+res.status)
        musicBuffer=await ctx.decodeAudioData(await res.arrayBuffer())
      }
      if(!active||!musicOn)return
      const source=ctx.createBufferSource()
      source.buffer=musicBuffer
      source.loop=true
      if(currentLevel===0)source.playbackRate.value=0
      source.connect(musicGain);source.start()
      loop=source
    }catch(e){
      document.querySelector('#musicStatus').textContent='BGMを読み込めませんでした'
      console.warn('Music unavailable',e)
    }finally{loading=false}
  }
  function level(value){
    if(!musicGain||currentLevel===value)return
    if(loop&&(value===0||currentLevel===0)){
      // Freeze the playhead once inaudible, and start it again at normal
      // speed. Cancel a pending stop if the user resumes immediately.
      const param=loop.playbackRate
      param.cancelScheduledValues(ctx.currentTime)
      param.setValueAtTime(value===0?0:1,ctx.currentTime+(value===0?.58:0))
    }
    currentLevel=value
    musicGain.gain.setTargetAtTime(value,ctx.currentTime,value===0?.085:.168)
  }
  function setMusic(value){
    musicOn=value
    if(value)prepareMusic()
    else level(0)
  }
  function note(hz,duration,volume=.09,delay=0,end=hz,type='sine'){
    if(!ctx||!active)return
    const now=ctx.currentTime+delay,o=ctx.createOscillator(),a=ctx.createGain()
    o.type=type;o.frequency.setValueAtTime(hz,now);o.frequency.exponentialRampToValueAtTime(end,now+duration)
    a.gain.setValueAtTime(.0001,now);a.gain.linearRampToValueAtTime(volume,now+.009)
    a.gain.exponentialRampToValueAtTime(.0001,now+duration)
    o.connect(a).connect(bus);o.start(now);o.stop(now+duration+.03)
  }
  function speak(text){
    if(!voice||!voiceOn||!active)return
    synth.cancel()
    const msg=new SpeechSynthesisUtterance(phonetic(text))
    msg.lang='ja-JP';msg.voice=voice;msg.rate=1.095;msg.volume=.82
    synth.speak(msg)
  }
  let lastStep=0,callStep=-1,previous=-1,lastS=0,lastCue='',lastChirp=0,arrived=false
  function update(w){
    const m=w.r.mark,now=w.time
    if(!active||!ctx)return
    const moved=version!==w.version
    if(moved){
      lastS=w.s;lastStep=Math.floor(w.distance/.762);arrived=w.arrived
      lastCue='';previous=now-.14;callStep=-1;version=w.version
    }
    const playing=w.auto||w.stride>.17||w.onCall
    const duck=w.onCall||Math.abs(w.s-m.ticket)<1.55||voiceOn&&synth?.speaking
    level(!musicOn||!playing||w.arrived?0:duck?.39:.90)
    if(w.cue.title!==lastCue||w.s===0&&lastS>0){
      lastCue=w.cue.title
      speak(w.canCall?'ゼロ、いち、いちで呼び出してください':lastCue)
    }
    if(Math.abs(w.s-lastS)<2){
      if(Math.floor(w.distance/.762)!==lastStep&&w.stride>.2)note(133+Math.random()*34,.122,.039,0,51,'triangle')
      if(w.s>=m.ticket-.83&&lastS<m.ticket-.83){
        note(1186,.14,.115)
        note(1580,.25,.087,.092)
      }
      if(!arrived&&w.arrived)[523,659,784,1047].forEach((hz,i)=>note(hz,.96,.103,i*.143))
    }
    if(now-previous>.12){
      const street=+(w.s>m.east-1&&w.s<m.ring)
      const line=clamp((m.upper+1-w.s)/13)
      const tr=(now+4.68)%72
      const rush=line*(Math.exp(-(((tr-22)/7.4)**2))+Math.exp(-(((tr-63)/6.7)**2)))
      const indoor=+(w.s>m.ring)
      const vol=[.067+.42*rush+.28*street+.12*line,.031-.015*indoor+.044*line+.047*street+.055*rush,.008+.011*line+.013*street]
      for(const [j,a] of bed.entries())a.setTargetAtTime(vol[j]*(playing?.62:.20),ctx.currentTime,.31)
      if(line&&tr>=5.2&&tr<=5.2+now-previous&&previous>=0){
        for(const [i,hz] of [659,784,988,1175,988].entries())note(hz,.51,line*.075,i*.21)
      }
      if(!w.r.metro&&w.s>=m.wait1-2&&w.s<m.safe2+.35&&now-lastChirp>1.57){
        const n=w.s<m.safe1+1?0:1
        if(w.green(n)&& (n===0||w.s>m.wait2-2)){
          note(1430,.18,.039,0,925)
          if(n===1)note(1840,.16,.027,.15,1270)
          lastChirp=now
        }
      }
      previous=now
    }
    if(w.onCall){
      const id=Math.min(Math.floor(w.callTime/.56),4)
      if(id!==callStep){
        if(id<3)note(id?883:644,.145,.075)
        if(id===3){note(784,.63,.079);note(587,.98,.074,.24)}
        callStep=id
      }
    }else callStep=-1
    lastStep=Math.floor(w.distance/.762)
    lastS=w.s
    arrived=w.arrived
  }
  function setEnabled(value,confirm=true){
    if(value&&!ctx){
      try{init()}catch{return false}
    }
    if(!ctx)return false
    active=value
    if(value){
      ctx.resume().catch(()=>{});lastCue='';version=-1
      prepareMusic()
    }else{
      if(voiceOn)synth?.cancel()
      level(0)
    }
    bus.gain.setTargetAtTime(value?.76:0,ctx.currentTime,.035)
    if(value&&confirm)note(785,.135,.063)
    return value
  }
  function silent(mute){
    if(!active||!ctx)return
    if(mute){ctx.suspend().catch(()=>{});if(voiceOn)synth?.cancel()}
    else ctx.resume().catch(()=>{})
  }
  return {update,setEnabled,setMusic,silent,note,get enabled(){return active},
    setVoice(checked){voiceOn=checked;if(!checked)synth?.cancel();else lastCue=''}}
}
