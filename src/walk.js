import {routes, angle, clamp, smooth, look, sectionAt, cueAt, crossingCycle, greenDuration, mix} from './route.js'

export const followAngle=1.36
export const views=[
  {label:'入口',x:46.14,z:130.67,yaw:.021,pitch:-.077},
  {label:'受付',x:46.065,z:132.762,yaw:.993,pitch:-.248},
  {label:'サイン',x:46.394,z:133.996,yaw:.025,pitch:.092},
  {label:'ラウンジ',x:46.241,z:136.851,yaw:-.99,pitch:-.233},
  {label:'教室',x:46.46,z:142.371,yaw:0,pitch:-.122},
  {label:'講師卓',x:45.817,z:146.401,yaw:.314,pitch:-.348}
]
// Sight lines into the same island from the three public passages. These are
// optional inspection points, not a detour in the route to Exit 1.
export const shopViews=[
  {id:'front',label:'改札正面',name:'ドーナツ店の奥がスタバ',x:18.342,z:86.65,yaw:.003,pitch:-.048},
  {id:'window',label:'左・1番出口側',name:'ガラス越しの客席',x:26.081,z:95.93,yaw:-1.069,pitch:-.092},
  {id:'entry',label:'右・スタバ入口',name:'JR原宿駅側の入口',x:10.865,z:95.82,yaw:1.171,pitch:-.041}
]
const zeroInput = {forward:0,side:0}
const stopCue={icon:'wait',title:'青信号を待ちます',detail:'現地では実際の信号と周囲を確認してください'}
const arrivedCue={icon:'arrived',title:'講師卓に到着',detail:'G’s ACADEMY TOKYO'}
export class Walk {
  constructor(n=1) {
    this.time=0
    this.speed=1
    this.goto(n,0)
  }
  get section(){return sectionAt(this.r,this.s)}
  get cue(){
    if(this.arrived)return arrivedCue
    if(this.stopped)return stopCue
    const {mark:m}=this.r
    if(this.s>=m.lower2-.02 && this.s<m.entry && !this.admitted){
      if(this.callTime>=0){
        return {icon:'call',title:this.callTime>=2.4?'スタッフが応答しました':'011 を呼び出し中',detail:'お名前とご用件を伝えます（練習）'}
      }
      return this.r.maneuvers.find(a=>a.id==='lower2')
    }
    if(this.admitted&&this.s>=m.lower2&&this.s<m.lounge-.05)return this.r.maneuvers.find(a=>a.id==='call')
    if(this.s>=m.doorTurn-1.83&&this.s<m.pantry-.045)return this.r.maneuvers.find(a=>a.id==='doorTurn')
    return cueAt(this.r,this.s)
  }
  goto(n,s,play=false) {
    this.tour=-1
    this.preview=null
    this.r=routes[n-1]
    this.version=(this.version||0)+1
    this.s=clamp(s,0,this.r.length)
    this.x=this.r.at(this.s).x
    this.z=this.r.at(this.s).z
    this.y=this.r.at(this.s).y
    const v=look(this.r,this.s)
    this.heading=v.az
    this.pitch=v.pitch
    if(Math.abs(this.s-this.r.mark.call)<.35){this.heading=-1.05;this.pitch=-.117}
    this.auto=play
    this.returning=false
    this.freeLook=0
    this.dragYaw=0
    this.dragPitch=0
    this.stopped=0
    // Both sets of pedestrians, vehicles and lights share one clock.
    const m=this.r.mark
    let next=(n===1?65.4:62.4)
    if(!this.r.metro&&this.s>m.hall)next=2.7+Math.max(0,m.wait1-this.s)/2.06
    for(const [i,c] of this.r.crossings.entries()){
      if(this.s>=m[c.entry]-.21&&this.s<=m[c.end]+.21)next=-i*crossingCycle/2-(this.s-m[c.entry])/2.4
    }
    if(this.s>m.safe1+.21&&this.s<m.road2-.21)next=-16+2.54+Math.max(0,m.wait2-this.s)/2.09
    this.signalTime=-next
    this.callTime=-1
    this.admitted=this.s>this.r.mark.call+.001
    this.arrived=this.s>=this.r.length-.001
    if(this.arrived)this.auto=false
    this.distance=0
    this.stride=0
    this.velocity=0
    this.still=0
    this.gate=Math.abs(this.s-m.ticket)<2.12?1:0
    this.door=this.admitted&&Math.abs(this.s-m.entry)<4.3?1:0
    this.doorFocus=this.s>m.doorTurn-.62?2:0
    this.coffeeTime=this.r.metro&&this.s<=m.coffee?0:1.72
    this.signTime=this.s>m.sign?1.38:0
    this.plaqueTime=this.s>m.campus-.81?1.84:0
    this.pantry=this.s>m.doorTurn-.61&&this.s<m.pantry+2.61?1:0
    this.limit(this.s)
  }
  get nearCafe(){
    const m=this.r.mark
    return this.r.metro&&this.s>=m.ticket-.46&&this.s<m.exitTurn-1
  }
  inspect(i){
    const v=shopViews[i]
    if(!this.nearCafe||!v)return
    if(!this.preview){
      const {x,z,heading,pitch,stride,freeLook,auto}=this
      this.preview={x,z,heading,pitch,stride,freeLook,auto}
    }
    this.auto=false
    this.tour=i
    this.x=v.x;this.z=v.z;this.heading=v.yaw;this.pitch=v.pitch
    this.freeLook=0;this.stride=0
  }
  visit(i){
    if(this.preview){
      if(i>=0){this.inspect(i);return}
      Object.assign(this,this.preview)
      this.preview=null;this.tour=-1
      return
    }
    if(!this.arrived)this.goto(this.r.n,this.r.length)
    this.tour=i
    const v=views[i]
    if(!v){this.goto(this.r.n,this.r.length);return}
    this.x=v.x;this.z=v.z;this.heading=v.yaw;this.pitch=v.pitch
    this.freeLook=0;this.stride=0
  }
  get canCall(){return !this.admitted&&this.callTime<0&&this.s>=this.r.mark.call-.9}
  get onCall(){return this.callTime>=0 && !this.admitted}
  setAuto(value) {
    if(this.arrived&&value){this.goto(this.r.n,0,true);return}
    if(value===this.auto)return
    this.auto=value
    if(value&&this.s<.1)this.signalTime=this.r.n===1?-65.4:-62.4
    this.velocity=0
    this.returning=value
    this.still=0
    this.dragPitch=this.dragYaw=0
    this.freeLook=0
  }
  pan(yaw,pitch){
    this.heading+=yaw
    this.pitch=clamp(this.pitch+pitch,-1.22,1.17)
    this.freeLook=1.4
  }
  phase(i){return ((this.signalTime-i*crossingCycle/2)%crossingCycle+crossingCycle)%crossingCycle}
  green(i){return this.phase(i)<greenDuration}
  signal(dt) {
    let add=dt
    for(let i=0;i<this.r.crossings.length;i++){
      const c=this.r.crossings[i],m=this.r.mark,phase=this.phase(i)
      // Extend the walk phase if a practice walk stops on the crossing.
      if(this.s>=m[c.entry]-.21 && this.s<=m[c.end]+.21 && this.green(i))
        add=Math.min(add,Math.max(0,greenDuration-.01-phase))
    }
    this.signalTime+=add
  }
  limit(s) {
    const m=this.r.mark
    if(!this.admitted)s=Math.min(s,m.call)
    this.stopped=0
    for(let i=0;i<this.r.crossings.length;i++){
      const c=this.r.crossings[i],entry=m[c.entry],end=m[c.end]
      if(this.green(i))continue
      if(this.s<entry && s>=m[c.wait]-.053){
        this.stopped=i+1
        s=Math.min(s,Math.max(this.s,m[c.wait]))
      }
      if(this.s>end && s<=end+.75){
        this.stopped=i+1
        s=Math.max(s,Math.min(this.s,end+.72))
      }
    }
    return clamp(s,0,this.r.length)
  }
  call() {
    if(!this.canCall)return false
    this.callTime=0
    this.still=0
    return true
  }
  manual(dx,dz) {
    const m=this.r.mark
    const attempt=(x,z)=>{
      const p=this.r.nearest(x,z,this.s,2.15)
      if(!p||p.offset>p.w||Math.abs(p.s-this.limit(p.s))>.001)return false
      // Keep the player inside the gate, glass door, and pantry door apertures.
      if(Math.abs(p.s-m.ticket)<1.12&&Math.abs(this.r.metro?x-this.r.at(m.ticket).x:z-this.r.at(m.ticket).z)>.269)return false
      if(Math.abs(p.s-m.entry)<.36&&Math.abs(z-106.65)>.413)return false
      if(Math.abs(p.s-m.glass)<.75&&(x>46.375||x<45.64))return false
      if(Math.abs(p.s-m.pantry)<.41&&Math.abs(z-123.45)>.36)return false
      if(p.s>m.ring-.56&&p.s<m.ring+.54&&Math.abs(x-50.5)>.584)return false
      if(p.s>m.sign-.83&&p.s<m.commons-.52&&x<46.122)return false
      if(p.s>m.partition-.62&&p.s<m.partition+.62&&Math.abs(x-46.46)>.396)return false
      if(this.r.metro&&p.s>m.coffee&&p.s<m.store&&x<22.58&&z>84.997&&z<86.97)return false
      if(!this.r.metro&&p.s<m.stairs && x-(this.r.n===1?0:-10.5)<.43 && z<-6.6)return false
      if(!this.r.metro&&p.s>m.upper&&p.s<m.hall&&x< -10.74&&z>17.32)return false
      if(!this.r.metro&&p.s>=m.hall&&p.s<m.bend&&x> -3.09)return false
      if(!this.r.metro&&p.s>m.outside&&p.s<m.trees&&Math.abs(x-21.764)<.5&&
        (Math.abs(z-52.63)<.57||Math.abs(z-55.462)<.57||Math.abs(z-45.131)<.57))return false
      if(p.s>m.passage&&p.s<m.doorTurn&&x<44.59&&Math.abs(z-115.895)<.46)return false
      if(!this.admitted && p.s>m.call-.21 && x<50.48)return false
      this.s=p.s
      this.x=x
      this.z=z
      return true
    }
    if(!attempt(this.x+dx,this.z+dz)){
      if(dx!==0)attempt(this.x+dx,this.z)
      if(dz!==0)attempt(this.x,this.z+dz)
    }
  }
  // Follow the tangent when only "forward" is held. A sideways step or
  // looking away immediately hands control back to the user. Ease lateral
  // excursions back to the lane before the narrow gates and turns.
  follow(ds,dt){
    const q=this.r.at(this.s)
    const next=this.limit(this.s+ds),p=this.r.at(next)
    const k=1-Math.exp(-dt*3.8)
    if(Math.abs(this.x-q.x)+Math.abs(this.z-q.z)>.004){
      const dx=p.x-this.x,dz=p.z-this.z
      const f=clamp(Math.max(k,ds/Math.max(.001,Math.hypot(dx,dz))))
      this.manual(f*dx,f*dz)
      // If the boundary blocks diagonal motion, use the local centre first.
      if(this.s<q.s+.00001)this.manual(k*(q.x-this.x),k*(q.z-this.z))
    }else{
      this.x=p.x;this.z=p.z;this.s=next
    }
    const target=look(this.r,this.s)
    if(this.canCall)target.az=-1.103
    this.heading+=angle(target.az-this.heading)*(1-Math.exp(-dt*11))
  }
  guidancePose(){
    const m=this.r.mark,v=look(this.r,this.s)
    // Use the same gaze target when resuming as when approaching the intercom.
    if(this.s>m.lower2&&this.s<m.entry){
      const focus=smooth((this.s-m.lower2)/1.9)*(1-smooth((Math.max(this.callTime,0)-4.96)/.87))*(this.admitted&&!this.onCall?0:1)
      v.az+=angle(-1.026-v.az)*focus
      v.pitch=mix(v.pitch,-.106,focus)
    }
    if(this.auto&&this.s>=m.doorTurn-.621&&this.s<m.doorTurn+.8&&this.doorFocus>0&&this.doorFocus<2){
      const focus=smooth(this.doorFocus/.68)*(1-smooth((this.doorFocus-1.58)/.42))
      v.az+=angle(1.14-v.az)*focus
      v.pitch=mix(v.pitch,-.057,focus)
    }
    return v
  }
  step(dt,input=zeroInput) {
    if(dt>.04){
      const count=Math.ceil(dt/.04)
      for(let i=0;i<count;i++)this.step(dt/count,input)
      return
    }
    const r=this.r,m=r.mark
    this.time+=dt
    if(this.tour>=0)return
    this.freeLook=Math.max(0,this.freeLook-dt)
    const oldS=this.s,oldX=this.x,oldZ=this.z
    this.signal(dt)
    if(input.forward||input.side){
      if(this.auto)this.setAuto(false)
      if(this.arrived&&input.forward<0)this.arrived=false
    }
    if(this.onCall){
      this.callTime+=dt
      if(this.callTime>=5.9)this.admitted=true
    }
    if(this.auto && !this.arrived){
      const relock=this.guidancePose()
      const diff=Math.abs(angle(relock.az-this.heading))
      const mid=r.at(this.s)
      const away=Math.hypot(mid.x-this.x,mid.z-this.z)
      if(this.returning&&(away>.018||diff>.18)){
        const f=clamp(dt*2.4/Math.max(away,.2))
        this.x=mix(this.x,mid.x,f)
        this.z=mix(this.z,mid.z,f)
      }else{
        this.returning=false
        const turn=Math.abs(angle(look(r,this.s+1.08).az-relock.az))
        const byShop=r.metro&&this.s>=m.coffee&&this.s<=m.exit1
        const lookingIn=byShop&&this.s>=m.window-1.21&&this.s<m.window+1.44
        const walking=lookingIn?1.043:byShop?1.66:this.s<m.ring?2.24:this.s<m.glass?1.69:1.236
        let target=relock.onStairs?1.38:Math.max(.84,walking/(1+turn*1.13))
        // Ease into the main points of interest so a stop never interrupts a full stride.
        for(const mark of [this.coffeeTime<1.72&&m.coffee,this.doorFocus<2&&m.doorTurn-.62,this.plaqueTime<1.84&&m.campus-.81,this.signTime<1.38&&m.sign]){
          if(mark&&mark>=this.s)target*=.33+.67*smooth((mark-this.s)/.94)
        }
        if(this.s>m.campus-.74&&this.s<m.landingHall)target*=1-.23*smooth((this.s-m.campus+.74)/.65)*smooth((m.landingHall-this.s)/.63)
        if(this.s>m.desk-.05&&this.s<m.sign)target*=1-.17*Math.sin(Math.PI*(this.s-m.desk+.05)/(m.sign-m.desk+.05))
        if(this.s>m.front-1)target*=.22+.78*smooth((r.length-this.s)/1.88)
        this.velocity=mix(this.velocity,target,1-Math.exp(-dt*5))
        // Let the frosted lettering identify the correct door before it swings open.
        const displayAt=m.doorTurn-.62
        if(r.metro&&this.coffeeTime<1.72&&this.s+dt*this.velocity>=m.coffee&&this.s<=m.coffee+.001){
          this.s=m.coffee
          this.velocity=0
          this.coffeeTime=Math.min(1.72,this.coffeeTime+dt)
        }else if(this.doorFocus<2&&this.s+dt*this.velocity>=displayAt&&this.s<=displayAt+.001){
          this.s=displayAt
          this.velocity=0
          this.doorFocus=Math.min(2,this.doorFocus+dt)
        }else if(this.plaqueTime<1.84&&this.s+dt*this.velocity>=m.campus-.81&&this.s<=m.campus-.809){
          // At the foot of the last stairs, face the pale wooden plaque before turning left.
          this.s=m.campus-.81
          this.velocity=0
          this.plaqueTime=Math.min(1.84,this.plaqueTime+dt)
        }else if(this.signTime<1.38&&this.s+dt*this.velocity>=m.sign&&this.s<=m.sign+.001){
          this.s=m.sign
          this.velocity=0
          this.signTime=Math.min(1.38,this.signTime+dt)
        }else this.s=this.limit(this.s+dt*this.velocity)
        if(this.stopped||this.onCall)this.velocity=0
        if(this.s>=m.call-.001&&this.canCall)this.call()
        const pos=r.at(this.s)
        this.x=pos.x
        this.z=pos.z
      }
    }else if(!this.arrived){
      const {forward:f=0,side:h=0}=input
      const a=this.heading
      const speed=(input.fast?4.5:2.12)*(look(r,this.s).onStairs?.72:1)
      const len=dt*speed/Math.max(1,Math.hypot(f,h))
      const guided=f>.04&&Math.abs(h)<.14&&!this.freeLook&&Math.abs(angle(look(r,this.s).az-a))<followAngle
      if(guided)this.follow(len*f,dt)
      else if(f||h)this.manual((Math.sin(a)*f-Math.cos(a)*h)*len,(Math.cos(a)*f+Math.sin(a)*h)*len)
      else this.limit(this.s)
    }
    const v=this.guidancePose()
    if(this.auto){
      if(!this.freeLook){
        const k=1-Math.exp(-dt*(this.returning?5.7:9))
        this.heading+=angle(v.az-this.heading)*k
        this.pitch=mix(this.pitch,v.pitch,k*.76)
      }
    }else if(input.forward&&!this.freeLook){
      this.pitch=mix(this.pitch,v.pitch,1-Math.exp(-dt*3))
    }
    if(this.s>=r.length-.008 && !this.arrived && oldS<this.s){
      this.s=r.length
      this.x=r.at(this.s).x;this.z=r.at(this.s).z
      this.arrived=true
      this.auto=false
    }
    this.y=r.at(this.s).y
    const dist=Math.hypot(this.x-oldX,this.z-oldZ)
    this.distance+=dist
    this.stride=mix(this.stride,clamp(dist/Math.max(dt,.001)),1-Math.exp(-dt*9))
    this.still=dist<.001?this.still+dt:0
    this.gate=mix(this.gate,+(Math.abs(this.s-m.ticket)<2.12),1-Math.exp(-dt*8))
    this.door=mix(this.door,+(this.admitted&&Math.abs(this.s-m.entry)<4.3),1-Math.exp(-dt*5.3))
    const opening=this.s>m.doorTurn-.61||this.doorFocus>1.33&&this.s>m.doorTurn-1.14
    this.pantry=mix(this.pantry,+(opening&&this.s<m.pantry+2.61),1-Math.exp(-dt*7.4))
  }
}
