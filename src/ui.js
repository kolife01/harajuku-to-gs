import {followAngle,views,shopViews} from './walk.js'
import {look,angle} from './route.js'
import {drawMap} from './map.js'
import {icon,setIcon,icons} from './icons.js'
import {album} from './fallback.js'
import {chapterAt} from './chapters.js'
import {makeAudio} from './audio.js'
import {routeSlider} from './seek.js'
const $=id=>document.getElementById(id)
const action=(id,fn)=>$(id).addEventListener('click',fn)
const label=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t}
const sheet=()=>document.querySelector('dialog[open]')
const storey={start:'山手線',stairs:'ホーム → 2階',left:'2階',gateTurn:'2階',concourse:'東口',trees:'屋外',safe1:'屋外',safe2:'入口',logo:'入口階',lower2:'館内',lounge:'館内',pantry:'館内',campus:'校舎',desk:'校舎',commons:'校舎',classroom:'校舎',lectern:'校舎'}
const metroStorey={start:'B3',stairs:'B3 → B1',fEsc:'B5 → B4',fUpper:'B4',link:'B4',transferUp:'B4 → B3',chiyoda:'B3',escalator:'B3 → B1',upper:'B1',gateTurn:'B1',concourse:'B1',window:'B1',exitTurn:'B1 → 地上',outside:'地上'}
export function userInterface(w,settings){
  icons()
  const audio=makeAudio()
  // Keep the mute switch separate from the BGM preference. Web Audio is
  // unlocked only by play, an explicit sound action or manual movement.
  const readPref=key=>{try{return localStorage.getItem('gs-route-'+key)!=='off'}catch{return true}}
  const savePref=(key,on)=>{try{localStorage.setItem('gs-route-'+key,on?'on':'off')}catch{}}
  let enabled=readPref('sound')
  $('music').checked=readPref('music')
  audio.setMusic($('music').checked)
  function soundIcon(){
    $('sound').setAttribute('aria-pressed',enabled)
    $('sound').title=enabled?'音をオフにする（M）':'音をオンにする（M）'
    setIcon($('sound').firstElementChild,enabled?'audio':'mute')
  }
  soundIcon()
  function unlock(){
    if(enabled&&!audio.enabled){
      enabled=audio.setEnabled(true,false)
      if(!enabled){soundIcon();toast('この環境では音を再生できません')}
    }
  }
  const slider=routeSlider(w,{clear:settings.clear,focus,refresh:()=>update(true),
    commit(){address(null,null,w.s/w.r.length*100);update(true)}})
  const data=$('hud').classList
  const opts={arrows:true,people:true,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,quality:'adaptive'}
  $('motion').checked=opts.motion
  for(const id of Object.keys(opts)){
    $(id).addEventListener('change',()=>{
      opts[id]=id==='quality'?$(id).value:$(id).checked
      if(id==='quality')settings.quality(opts.quality)
    })
  }
  let timer=0
  function toast(msg){
    clearTimeout(timer);label('toast',msg)
    $('toast').hidden=false
    timer=setTimeout(()=>$('toast').hidden=true,2460)
  }
  const hidden=()=>$('hud').hidden
  function toggleHUD(){
    const on=!hidden()
    $('hud').hidden=on
    $('unhide').hidden=!on||settings.clean
    if(!on)update(true)
  }
  if(settings.clean)toggleHUD()
  function focus(){if(!$('scene').hidden)$('scene').focus({preventScroll:true})}
  function show(id){
    settings.clear()
    audio.silent(true)
    $(id).showModal()
  }
  for(const d of document.querySelectorAll('dialog')){
    d.querySelector('.close')?.addEventListener('click',()=>d.close())
    d.addEventListener('close',()=>{
      settings.clear()
      if(!$('fallback').hidden)return
      if(!document.hidden&&!sheet())audio.silent(false)
      if(!sheet())focus()
      update(true)
    })
    d.addEventListener('click',e=>{
      if(e.target!==d)return
      const b=d.getBoundingClientRect()
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()
    })
  }
  function address(at,shop,percent){
    if(!__DEV__ && location.protocol.startsWith('http')){
      const url=new URL(location.href),n=w.r.n
      for(const k of ['platform','from','at','shop','pos'])url.searchParams.delete(k)
      if(n>2)url.searchParams.set('from',n===3?'chiyoda':'fukutoshin')
      if(n===2)url.searchParams.set('platform','2')
      if(at&&at!=='start')url.searchParams.set('at',at)
      if(shop)url.searchParams.set('shop',shop)
      if(percent>0)url.searchParams.set('pos',Number(percent.toFixed(5)))
      try{history.replaceState(null,'',url)}catch{}
    }
  }
  function go(n,s,at){
    w.goto(n,s)
    address(at)
    sheet()?.close()
    settings.clear()
    update(true)
  }
  function restart(){go(w.r.n,0)}
  function play(){
    if(w.tour>=0){visit(-1);return}
    settings.clear()
    if(w.arrived)address()
    if(!w.auto)unlock()
    w.setAuto(!w.auto)
    focus();update(true)
  }
  function align(){
    if(w.tour>=0){visit(w.tour);return}
    const p=look(w.r,w.s)
    w.heading=w.canCall?-1.105:p.az;w.pitch=w.canCall?-.141:p.pitch
    w.freeLook=0
    focus()
  }
  function sound(){
    enabled=!enabled
    if(enabled)unlock()
    else audio.setEnabled(false)
    savePref('sound',enabled)
    soundIcon()
    if(!enabled&&$('voice').checked){$('voice').checked=false;audio.setVoice(false)}
    if(!sheet()){toast(enabled?'音をオンにしました':'音をオフにしました');focus()}
  }
  $('music').addEventListener('change',()=>{
    const value=$('music').checked
    savePref('music',value)
    audio.setMusic(value)
    if(value&&!enabled)sound()
  })
  $('voice').addEventListener('change',()=>{
    if($('voice').checked){
      if(!enabled)sound()
      else unlock()
    }
    audio.setVoice($('voice').checked)
  })
  async function fullscreen(){
    try{
      if(document.fullscreenElement)await document.exitFullscreen()
      else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen()
      else toast('このブラウザでは全画面を利用できません')
      focus()
    }catch{toast('全画面に切り替えられませんでした')}
  }
  if(!document.fullscreenEnabled)$('full').hidden=true
  document.addEventListener('fullscreenchange',()=>{
    const on=!!document.fullscreenElement
    $('full').setAttribute('aria-pressed',on)
    setIcon($('full').firstElementChild,on?'shrink':'full')
  })
  function map(){
    for(const btn of document.querySelectorAll('[data-origin]'))btn.setAttribute('aria-pressed',+btn.dataset.origin===w.r.n)
    const i=w.section.i
    const items=w.r.sections.map(s=>{
      const li=document.createElement('li')
      if(s.i===i)li.className='isHere'
      else if(s.i<i)li.className='past'
      const btn=document.createElement('button')
      btn.innerHTML='<span class="index">'+(s.i<i?icon('ok'):String(s.i+1).padStart(2,'0'))+'</span><span class="stop"><b>'+s.title+'</b><small>'+s.detail+'</small></span>'+icon('next')
      if(s.i===i)btn.setAttribute('aria-current','step')
      btn.addEventListener('click',()=>go(w.r.n,s.id==='lower2'?w.r.mark.call:s.id==='campus'?s.s-.81:s.s,s.id==='lower2'?'call':s.id))
      li.append(btn)
      return li
    })
    $('stops').replaceChildren(...items)
    const floor=w.r.metro?(w.r.n===4&&w.section.id==='start'?'B5':metroStorey[w.section.id]||storey[w.section.id]):storey[w.section.id]
    label('current',w.section.title+(!floor||w.section.title===floor?'':'　'+floor))
    show('mapSheet')
    $('stops').scrollTop=Math.max(0,i*51-$('stops').clientHeight*.38)
    drawMap($('overview'),w,true)
  }
  for(const btn of document.querySelectorAll('[data-origin]'))btn.addEventListener('click',()=>go(+btn.dataset.origin,0))
  function help(){show('settings')}
  let keys=''
  function refreshKeys(bad=false){
    label('digits',keys.padEnd(3,'−'))
    label('keyMessage',bad?'番号を確認してください。G’s は 011 です':keys.length===3?'番号を確認して呼び出してください':'3桁の番号を押してください')
    $('keyMessage').classList.toggle('error',bad)
  }
  function dial(){
    if(!w.canCall||sheet())return
    unlock()
    w.setAuto(false)
    keys=''
    align()
    refreshKeys()
    show('keySheet')
  }
  function keyEntry(key){
    if(!$('keySheet').open)return false
    if(key==='Enter'){
      if(keys==='011'&&w.call()){
        $('keySheet').close();update(true)
      }else{
        refreshKeys(true)
        keys=''
      }
      return true
    }
    if(key==='Backspace')keys=keys.slice(0,-1)
    else if(key==='Delete')keys=''
    else if(/^[0-9]$/.test(key)){
      if(keys.length===3)keys=''
      keys+=key
    }else return false
    refreshKeys()
    return true
  }
  for(const key of [...'123456789','Delete','0','Backspace']){
    const b=document.createElement('button')
    if(key==='Delete'){b.className='clear';b.textContent='消去'}
    else if(key==='Backspace'){b.innerHTML=icon('delete');b.setAttribute('aria-label','1文字戻す')}
    else b.textContent=key
    b.dataset.key=key;b.addEventListener('click',()=>keyEntry(key))
    $('buttons').append(b)
  }
  action('sendCall',()=>keyEntry('Enter'))
  action('speed',()=>{
    w.speed=w.speed===1?1.5:w.speed===1.5?2:w.speed===2?.75:1
    label('speed',w.speed+'×')
    $('speed').classList.toggle('slow',w.speed<1)
    $('speed').setAttribute('aria-label','自動案内の速度 '+w.speed+'倍。押すと切り替えます')
    focus()
  })
  action('stills',()=>{
    $('settings').close()
    album($('album'),w.r.n,chapterAt(w),w.preview?w.tour:-1);show('album')
  })
  action('hideGuide',()=>{$('settings').close();toggleHUD()})
  action('unhide',toggleHUD)
  function visit(i){
    sheet()?.close()
    settings.clear()
    const checking=!!w.preview
    w.visit(i)
    if(checking)address(w.section.id,shopViews[i]?.id)
    if(w.arrived)address('lectern')
    update(true)
    focus()
  }
  action('checkCafe',()=>{
    settings.clear()
    w.inspect(w.s>w.r.mark.roundel?1:0)
    address(w.section.id,shopViews[w.tour]?.id)
    update(true);focus()
  })
  function selectViews(){
    const cafe=!!w.preview,set=cafe?shopViews:views
    if($('visit').classList.contains('isCafe')!==cafe||!$('views').childElementCount){
      $('visit').classList.toggle('isCafe',cafe)
      $('visit').setAttribute('aria-label',cafe?'改札前の目印を確認':'校舎を見学')
      label('backLabel',cafe?'案内に戻る':'講師卓に戻る')
      $('views').replaceChildren(...set.map((v,i)=>{
        const b=document.createElement('button')
        b.textContent=v.label
        b.addEventListener('click',()=>visit(i))
        return b
      }))
    }
    const v=set[w.tour]
    label('viewName',v.name||v.label)
    for(const [j,b] of Array.from($('views').children).entries())b.setAttribute('aria-pressed',w.tour===j)
  }
  action('explore',()=>visit(0))
  action('visitNow',()=>{if(w.preview)w.visit(-1);visit(0)})
  action('backToWalk',()=>visit(-1))
  action('swap',()=>go(w.r.metro?1:3,0))
  action('route',map);action('origin',map);action('minimap',map)
  for(const [id,fn] of Object.entries({play,align,restart,sound,full:fullscreen,help,dial}))action(id,fn)
  let oldTitle='',oldIcon='',oldSection=-1,oldMode='',version=-1,lastDraw=-1
  function update(force=false){
    if(version!==w.version){
      version=w.version;force=true
      const n=w.r.n
      const track=['山手線 内回り　1番線','山手線 外回り　2番線','千代田線　1番出口','副都心線　1番出口'][n-1]
      const station=w.r.metro?'明治神宮前駅':'原宿駅'
      for(const x of document.querySelectorAll('.stationName'))x.textContent=station
      label('track',track)
      label('swap',w.r.metro?'JR原宿駅から':'明治神宮前駅から')
      $('swap').setAttribute('aria-label',w.r.metro?'JR原宿駅の1番線から出発':'明治神宮前駅の千代田線から出発')
      $('origin').setAttribute('aria-label',station+' '+track+'。出発駅・路線を変更')
      for(const el of document.querySelectorAll('.identity .number')){
        el.firstElementChild.textContent=w.r.metro?n===4?'F':'C':'JY'
        el.lastElementChild.textContent=w.r.metro?n===4?'15':'03':'19'
        el.classList.toggle('metro',w.r.metro)
      }
      document.documentElement.style.setProperty('--line-color',w.r.metro?n===4?'#c07a49':'#00b98c':'var(--green)')
    }
    const cue=w.cue,s=w.section
    $('checkCafe').hidden=!w.nearCafe||w.tour>=0
    if(force||w.arrived!==data.contains('done')||w.tour!==Number($('visit').dataset.view)){
      $('visit').dataset.view=w.tour
      data.toggle('tour',w.tour>=0)
      $('visit').hidden=w.tour<0
      $('explore').hidden=!w.arrived||w.tour>=0
      if(w.tour>=0)selectViews()
    }
    if(force||oldTitle!==cue.title||oldIcon!==cue.icon){
      oldTitle=cue.title;oldIcon=cue.icon
      setIcon($('dir').firstElementChild,cue.icon)
      label('action',cue.title);label('detail',cue.detail)
      $('words').classList.toggle('compact',cue.title.length>=12||cue.detail.length>20)
      data.toggle('wait',!!w.stopped);data.toggle('done',w.arrived)
    }
    const diff=angle(look(w.r,w.s).az-w.heading)
    const off=!w.arrived&&!w.onCall&&!w.canCall&&!w.auto&&Math.abs(diff)>followAngle
    if(off!==!$('backHint').hidden||force){
      $('backHint').hidden=!off
      $('align').classList.toggle('lost',off)
    }
    setIcon($('align').firstElementChild,off?(diff>0?'left':'right'):'align')
    const dist=Math.ceil(cue.end-w.s)
    $('meters').hidden=!Number.isFinite(dist)||dist<1||w.canCall
    if(!$('meters').hidden)label('distance',String(dist))
    const mode=w.arrived?'reset':w.auto?'pause':'play'
    if(force||oldMode!==mode){
      oldMode=mode
      data.toggle('playing',w.auto)
      setIcon($('play').firstElementChild,mode)
      $('play').lastElementChild.textContent=w.arrived?'もう一度':w.auto?'一時停止':'自動案内'
      $('play').setAttribute('aria-pressed',w.auto)
    }
    if(force||s.i!==oldSection){
      label('place',s.title);oldSection=s.i
    }
    slider.update()
    const intercom=w.onCall||w.canCall&&!w.auto
    data.toggle('calling',intercom)
    $('intercom').hidden=!intercom
    $('response').hidden=!w.onCall
    $('dial').hidden=w.onCall
    if(w.onCall){
      label('calling','011'.slice(0,Math.min(3,1+Math.floor(w.callTime/.56))).padEnd(3,'·'))
      label('operator',w.callTime>=4.8?'扉が開きます':w.callTime>=2.4?'G’s 東京校　応答中':w.callTime<1.6?'番号を入力中':'呼び出し中')
    }
    if(force||w.time-lastDraw>.065||w.time<lastDraw){
      if(!hidden())drawMap($('mini'),w)
      lastDraw=w.time
    }
    if(force&&$('mapSheet').open)drawMap($('overview'),w,true)
    if(!sheet()&&!slider.seeking())audio.update(w)
  }
  return {opts,update,visit,unlock,seeking:slider.seeking,opened:sheet,play,restart,sound,fullscreen,help,map,hidden,toggleHUD,dial,keyEntry,align,audio,toast}
}
