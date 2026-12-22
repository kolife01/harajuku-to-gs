import assert from 'node:assert/strict'
import test from 'node:test'
import {levels} from '../src/metro-route.js'
import {chapters} from '../src/chapters.js'
import {Walk} from '../src/walk.js'
import {angle,look,top,base,street,crosses,routes,greenDuration,crossingCycle} from '../src/route.js'
import {lanes,progressAt} from '../src/life/waves.js'

const close=(actual,want,eps=.001)=>assert(Math.abs(actual-want)<=eps,actual+' expected '+want)
for(const r of routes){
  const m=r.mark
  test('Platform '+r.n+' has a continuous eye line with every stair flight',()=>{
    assert.equal(r.sections.length,[17,17,18,22][r.n-1])
    assert.equal(Object.keys(m).length,r.nodes.length)
    let prev=-1
    for(const node of r.nodes){
      assert(m[node.id]>prev)
      const p=r.at(m[node.id])
      close(p.s,m[node.id]);close(p.y,node.y)
      const q=r.nearest(p.x,p.z,p.s)
      close(q.s,p.s);close(q.offset,0)
      prev=p.s
    }
    assert.equal(r.stairs.length,[7,7,11,12][r.n-1])
    for(const [id,level] of Object.entries({...(r.metro?{start:r.n===4?levels.b5:levels.b3,upper:levels.b1,ticket:levels.b1}:{up:0,upper:top,ticket:top}),outside:street,ring:street,lower2:0,call:0,campus:base,desk:base,lectern:base})){
      close(r.at(m[id]).y,level)
    }
    let a=look(r,0)
    for(let s=.032;s<r.length;s+=.032){
      const b=look(r,s)
      assert(Math.abs(angle(b.az-a.az))<.114,'abrupt turn at '+s)
      assert(Math.abs(b.pitch-a.pitch)<.109,'abrupt pitch at '+s)
      a=b
    }
    close(r.at(-1).s,0);close(r.at(1e3).s,r.length)
    assert(r.at(m.call).x>r.at(m.entry).x)
    assert(r.at(m.pantry).x>r.at(m.passage).x)
  })
  for(const mode of ['auto','forward','fast']){
    test('Platform '+r.n+' passes reception and reaches the lectern with '+mode+' control',()=>{
      const w=new Walk(r.n)
      const auto=mode==='auto'
      w.setAuto(auto)
      const seen=new Set(),halted=new Set(),lit=new Set()
      let lastS=0,calls=0
      const dtList=[.015,.034,.085,.01,.02,.062]
      for(let k=0;w.time<320&&!w.arrived;k++){
        if(w.canCall&&!auto){assert(w.call());calls++;assert(!w.call())}
        const input=auto?{}:{forward:1,fast:mode==='fast'}
        w.step(dtList[k%dtList.length],input)
        assert(w.s>=lastS-.001,'backtracking '+w.s)
        lastS=w.s
        assert(Number.isFinite(w.heading+w.pitch+w.y+w.x+w.z))
        seen.add(w.section.id)
        if(w.stopped)halted.add(w.stopped)
        for(const [j,c] of crosses.entries())if(w.s>=m[c.entry]&&w.s<=m[c.end]){
          assert(w.green(j));lit.add(j)
        }
        if(Math.abs(w.s-m.ticket)<.28)assert(w.gate>.89)
        if(Math.abs(w.s-m.entry)<.31){assert(w.admitted);assert(w.door>.70)}
        if(Math.abs(w.s-m.pantry)<.32)assert(w.pantry>.87)
        if(w.onCall)assert(w.s<=m.call+.001)
      }
      assert(w.arrived,'stalled at '+w.s)
      assert.equal(w.auto,false)
      assert.equal(w.section.id,'lectern')
      assert.equal(w.cue.icon,'arrived')
      assert.equal(seen.size,r.sections.length)
      assert.equal(lit.size,r.crossings.length)
      if(auto)assert.equal(halted.size,r.crossings.length)
      else assert.equal(calls,1)
      w.step(.75,{forward:1})
      assert(w.arrived)
      w.setAuto(true)
      close(w.s,0)
      assert(!w.admitted&&!w.arrived&&w.auto)
    })
  }
  test('Platform '+r.n+' can start automatic guidance from every chapter',()=>{
    const w=new Walk(r.n)
    for(const part of r.sections){
      w.goto(r.n,part.id==='lower2'?m.call:part.s)
      assert.equal(part.i,w.section.i)
      w.pan(2.93,-.8)
      w.setAuto(true)
      w.step(290)
      assert(w.arrived,'chapter '+part.id+' stopped at '+w.s)
    }
  })
  test('Platform '+r.n+' can stop, look around, and resume even mid-call',()=>{
    const w=new Walk(r.n)
    for(const s of [m.upper+.55,m.gateTurn-1.4,(r.metro?m.store:m.road1)+2.12,m.call,m.mirror+.6]){
      w.goto(r.n,s,true)
      w.step(1.78)
      w.setAuto(false)
      const before=w.s
      w.pan(-2.962,1.3);w.step(1.12)
      close(w.s,before)
      w.setAuto(true);w.step(180)
      assert(w.arrived,'did not recover at '+s+' now '+w.s)
    }
  })
  test('Platform '+r.n+' pauses to read 011, watches the door open and continues',()=>{
    const w=new Walk(r.n)
    w.goto(r.n,m.doorTurn-2.5,true)
    let closed=0,held=0,previous=0
    for(let i=0;i<330;i++){
      w.step(.02)
      if(w.doorFocus>0&&w.doorFocus<2){
        close(w.s,m.doorTurn-.62)
        assert.match(w.cue.detail,/G’s ACADEMY/)
        assert(w.heading>1.02)
        held+=.02
        if(w.pantry<.01)closed+=.02
      }
      if(w.s>m.doorTurn-.59)assert(w.pantry>.96)
      if(w.doorFocus>0&&w.s<m.doorTurn+.9)assert(w.heading>=previous-.02)
      previous=w.heading
    }
    close(held,2,.04)
    assert(closed>1.25)
    assert(w.s>m.pantry)
    w.goto(r.n,m.doorTurn-.87,true)
    w.step(.91);w.setAuto(false)
    w.pan(2.91,.92);w.step(2.2)
    close(w.s,m.doorTurn-.62)
    w.setAuto(true);w.step(11)
    assert(w.s>m.pantry)
  })
  if(!r.metro)test('Platform '+r.n+' waits for both directions of the crossing',()=>{
    const w=new Walk(r.n)
    for(const [i,c] of crosses.entries()){
      w.goto(r.n,m[c.wait])
      assert.equal(w.stopped,i+1);assert(!w.green(i))
      w.step(1.1,{forward:1,fast:true})
      close(w.s,m[c.wait]);assert.equal(w.cue.icon,'wait')
      w.step(2.65,{forward:1})
      assert(w.s>m[c.entry])
      w.step(87)
      assert(w.green(i))
      w.goto(r.n,m[c.end]+.89)
      w.signalTime=i*crossingCycle/2+greenDuration+1
      w.step(1.29,{forward:-1})
      assert(w.s>m[c.end])
      assert.equal(w.stopped,i+1)
    }
  })
  test('Manual controls cannot step off a platform, through barriers or the locked door',()=>{
    const w=new Walk(r.n)
    w.step(3,{side:-1,fast:true})
    assert(w.x-r.at(0).x<1.44)
    w.step(6,{side:1,fast:true});assert(w.x-r.at(0).x>-1.43)
    w.goto(r.n,m.ticket)
    w.step(1.5,{side:1})
    assert(Math.abs(r.metro?w.x-r.at(m.ticket).x:w.z-r.at(m.ticket).z)<.28)
    w.goto(r.n,m.lower2)
    assert(!w.call())
    w.step(4,{forward:1})
    assert(w.canCall);assert(!w.admitted);assert(w.s<=m.call)
    w.step(4,{side:-1,fast:true})
    assert(w.s<=m.call)
    assert(!w.admitted)
  })
}
test('The two approaches merge with the same downstream route',()=>{
  const [r,q]=routes
  assert(r.maneuvers.some(v=>v.id==='upper'&&v.icon==='right'))
  assert(q.maneuvers.some(v=>v.id==='upper'&&v.icon==='ahead'))
  for(const key of ['gateTurn','ticket','ring','call','desk']){
    const a=r.at(r.mark[key]),b=q.at(q.mark[key])
    close(a.x,b.x);close(a.z,b.z);close(a.y,b.y)
  }
})
test('No vehicle occupies either green pedestrian crossing or hits another vehicle',()=>{
  const cars=[]
  for(let i=0;i<crossingCycle*100;i++){
    const t=i/100
    cars.length=0
    for(const lane of lanes)for(let j=0;j<3;j++){
      const {x,z}=progressAt(lane,j,t),dx=lane.x?2.43:1.05,dz=lane.x?1.05:2.43
      for(const [k,c] of crosses.entries()){
        const green=(t+crossingCycle-k*crossingCycle/2)%crossingCycle<greenDuration
        if(!green)continue
        const inArea=c.axis==='x'?x+dx>=c.from&&x-dx<=c.to&&Math.abs(z-c.other)<c.width/2+dz:
          z+dz>=c.from&&z-dz<=c.to&&Math.abs(x-c.other)<c.width/2+dx
        assert(!inArea,'lane conflict at '+t)
      }
      for(const other of cars)
        assert(Math.abs(x-other.x)>=dx+other.dx||Math.abs(z-other.z)>=dz+other.dz,'collision at '+t)
      cars.push({x,z,dx,dz})
    }
  }
})

test('Side-steps at turns can recover using either assisted forward or auto',()=>{
  let cases=0
  for(const n of [1,2])for(const auto of [false,true])for(const side of [-1,1]){
    const w=new Walk(n)
    for(let s=0;s<w.r.length-1;s+=.97){
      w.goto(n,s)
      w.step(.48,{side,fast:true})
      const before=w.s
      // A side-step near the lectern can reach it. Auto there intentionally replays.
      if(w.arrived){close(w.s,w.r.length);continue}
      if(auto)w.setAuto(true)
      w.step(5.2,auto?{}:{forward:1})
      const clear=w.arrived||w.canCall||w.onCall||w.stopped
      assert(clear||w.s>before+.54,'no recovery at '+[n,s,side,auto])
      cases++
    }
  }
  assert(cases>1900)
})
for(const r of routes){
  const m=r.mark
  test('Reception walk '+r.n+' turns left at G’s CREDO and has six distinct visit points',()=>{
    const w=new Walk(r.n)
    w.goto(r.n,m.lower4-.4,true)
    w.step(1.76)
    close(w.s,m.campus-.81)
    close(w.heading,-Math.PI/2,.14)
    w.step(3.49)
    assert(w.z>126.43)
    assert(Math.cos(w.heading)>.75)
    const seen=new Set()
    for(let i=0;i<6;i++){
      w.visit(i)
      assert(w.arrived&&!w.auto)
      assert(Number.isFinite(w.x+w.z+w.y+w.pitch+w.heading))
      seen.add(w.x+','+w.z)
    }
    assert.equal(seen.size,6)
    w.visit(-1);close(w.s,r.length)
  })
  test('Route '+r.n+' ends facing the luminous desk in both 3D and the still guide',()=>{
    const items=chapters(r.n)
    for(const [tag,id] of items)assert(Object.hasOwn(m,id),tag)
    assert.equal(items.at(-1)[0],'lectern')
    for(let s=m.partition;s<=m.lectern;s+=.07){
      close(r.at(s).x,46.46)
      close(look(r,s).az,0)
    }
    const w=new Walk(r.n)
    w.goto(r.n,m.partition,true)
    w.step(10)
    assert(w.arrived)
    close(Math.cos(w.heading),1)
    close(w.pitch,-.434,.01)
  })
  if(!r.metro)continue
  test('Metro '+r.n+' returns to the same point after viewing both sides of the cafe',()=>{
    const w=new Walk(r.n)
    w.goto(r.n,m.coffee,true)
    const pose=()=>[w.s,w.heading,w.pitch,w.x,w.z,w.auto]
    const before=pose()
    for(const v of [0,1,2]){
      w.inspect(v)
      assert(w.preview&&!w.auto)
      w.pan(.454,-.073)
      w.step(2.17)
      close(w.s,m.coffee)
    }
    w.visit(-1)
    assert.deepEqual(pose(),before)
    w.step(3.4)
    assert(w.s>m.coffee)
  })
  test('Metro '+r.n+' reaches exit 1 via the unpaid side, turns to the ring without crossing traffic',()=>{
    assert.equal(r.crossings.length,0)
    assert(m.ticket<m.coffee&&m.coffee<m.store&&m.store<m.exit1&&m.exit1<m.exitUp)
    assert(m.exitUp<m.outside&&m.outside<m.pavement&&m.pavement<m.safe2&&m.safe2<m.ring)
    const w=new Walk(r.n)
    w.goto(r.n,m.coffee-1,true);w.step(1.36)
    close(w.s,m.coffee)
    assert(Math.cos(w.heading)>.92)
    for(let s=m.ticket;s<m.exitTurn;s+=.1)close(r.at(s).y,levels.b1)
    for(let s=m.outside;s<m.ring;s+=.1){
      const {x,y,z}=r.at(s);assert(x>=41.5&&z>=94);close(y,street)
    }
    for(let k=1;k<r.maneuvers.length;k++)close(r.maneuvers[k].s,r.maneuvers[k-1].end)
    assert.equal(r.maneuvers.find(a=>a.id==='outside').icon,'right')
    assert.equal(r.maneuvers.find(a=>a.id==='exit1').icon,'left')
    if(r.n===4){
      assert(m.fUpper<m.transferUp&&m.chiyoda<m.cEsc&&m.cEsc<m.ticket)
      close(r.at(m.fUpper).y,levels.b4);close(r.at(m.chiyoda).y,levels.b3)
    }
  })
}
