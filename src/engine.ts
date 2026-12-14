import {initial,limit,award,market,seat,owned,driverName,rating,climate,deals,constructors,rpRate} from './management.ts'
import {staff,tracks,base,growth,cap,effect,fansNeeded,points,prizes} from './data.ts'
export const dt=.04
export function grid(){
 return Array.from({length:10},(_,id)=>({
 id,d:0-id*8,prev:0-id*8,v:0,line:id%2?9:-9,target:id%2?9:-9,cool:0,pace:1,tire:1,draft:false,lap:0,last:0,best:0,cross:0
 }))
}
export type Result={pos:number,track:number,league:number,prize:number,fans:number,pts:number,best:number}
export function fresh(){
 return {...initial(),version:6,schedule:calendar(1,0),crew:staff.map(()=>0),mode:1,rubber:1,nextTire:1,box:false,pit:0,stops:0,stamp:Date.now(),rate:8,cash:100,earned:0,fans:100,rep:0,level:base.map(()=>0),team:'Apex Motorsport',driver:'J. Stone',color:'#1663ff',trim:'#ffffff',number:27,
 speed:1,auto:true,music:false,sound:false,reduced:false,compact:true,
 league:0,track:calendar(1,0)[0],season:1,round:0,scores:grid().map(()=>0),final:[] as number[],eligible:false,wins:0,podiums:0,titles:0,races:0,history:[] as Result[],
 seed:7348,cars:grid(),time:-3,breakTime:0}
}
export type Game=ReturnType<typeof fresh>
export const order=(g:Game)=>g.cars.slice().sort((a,b)=>b.d-a.d)
export const ranking=(scores:number[])=>scores.map((_,i)=>i).sort((a,b)=>scores[b]-scores[a]||a-b)
export const price=(i:number,n:number)=>Math.round(base[i]*growth[i]**n)
export function quote(g:Game,i:number,q:number){
 let n=0,cost=0
 while(n<q&&n+g.level[i]<limit(g,i)){
  let next=Math.round(price(i,g.level[i]+n)*(i<8?1-.04*g.buildings[3]:1))
  if(q===Infinity&&cost+next>g.cash)break
  cost+=next;n++
 }
 return {n,cost,ok:n>0&&cost<=g.cash&&g.fans>=fansNeeded[i]&&(q===Infinity||q===n)}
}
export function buy(g:Game,i:number,q:number){
 const {ok,n,cost}=quote(g,i,q)
 if(ok){g.cash-=cost;g.level[i]+=n}
 return ok
}
export function contract(g:Game,i:number){
 const rank=g.crew[i],business=i%2===1
 const invested=(business?g.level.slice(8):g.level.slice(0,8)).reduce((a,b)=>a+b,0)
 const required=[0,0,6,5,20,15][i]+[0,12,30,55,90][Math.min(4,rank)]
 const fee=staff[i].fee*5**rank
 return {rank,fee,invested,required,business,ok:rank<5&&invested>=required&&g.cash>=fee}
}
export function hire(g:Game,i:number){
 if(!Number.isInteger(i)||!staff[i])return false
 const c=contract(g,i)
 if(!c.ok)return false
 g.cash-=c.fee;g.crew[i]++;return true
}
const bonus=(g:Game,i:number)=>1+g.crew[i]*staff[i].pct/100
export function revenue(g:Game){
 const e=(i:number)=>effect(i,g.level[i])
 const seats=Math.min(e(9),Math.floor(g.fans*(.7+Math.min(.3,g.rep/500))))
 const factor=(1+.25*g.legacy)*(1+e(13))*(1+g.league*.7)
 const contracts=deals[g.deals[0]][2]+(g.dual?deals[g.deals[1]][2]:0)
 const museum=g.buildings[6]*(g.podiums*.08+g.wins*.25+g.titles*4+g.teamTitles*6)
 return [(6+contracts+Math.log2(g.fans/100)+Math.sqrt(g.rep)*.25+g.wins*.01)*(1+e(8))*bonus(g,1)*(1+.08*g.buildings[5]),seats*.04*bonus(g,5),g.fans*e(10)*bonus(g,5),seats*.04*e(12),museum].map(x=>x*factor)
}
export const income=(g:Game)=>revenue(g).reduce((a,b)=>a+b)
export function earn(g:Game,n:number){g.cash+=n;g.earned+=n}
function random(g:Game){g.seed=(Math.imul(g.seed,1664525)+1013904223)>>>0;return g.seed/4294967296}
export function stats(g:Game,id:number){
 const you=owned(g,id),slot=seat(id),pilot=g.roster[slot],r=rating(g,pilot,slot)
 const driverFactor=1+(r-52)*.001
 const add=(i:number,n:number)=>g.tech[i]?n:0
 const chassis=1+.012*g.model
 const wet=climate(g)==='Rain'
 const e=(i:number)=>effect(i,g.level[i]),skill=you?Math.min(.995,.82+e(6)*.2+(r-52)*.001):.97-id*.018
 const f=you?1:1.018+(8-id)*.021+g.league*.035
 return {top:69*(you?(1+e(2))*chassis*driverFactor*(1+add(3,.015)+add(6,.02)+add(9,.02)+(pilot===2?.012:0)):f+(id%3-1)*.026),grip:69*(wet?(you&&market[pilot][4]==='Wet weather'?.975:.92):1)*(you?(1+e(4))*bonus(g,4)*chassis*driverFactor*(1+.008*g.buildings[0]+add(1,.01)+add(7,.015)+add(10,.02)):f-(id%3-1)*.026),
 acc:14*(you?(1+e(3))*bonus(g,0)*(1+add(0,.03)+add(5,.05)+add(11,.06)):f),brake:21*(you?(1+e(5))*(1+add(2,.04)+add(8,.06)):f),skill,consistency:you?Math.min(.99,.7+e(6)*.35+(r-52)*.002):id===2?.97:id===3?.5:.8,
 pass:you?(.34+e(0))*bonus(g,2)*(market[pilot][4]==='Overtaking'?1.15:1):id===3?.56:.33,draft:you?.045+e(1)+add(4,.03):.06,reliability:you?.98+e(7)*.02:.994}
}
export function finish(g:Game){
 const cars=order(g),pos=cars.findIndex(c=>c.id===9)
 cars.forEach((c,i)=>g.scores[c.id]+=points[i])
 const second=cars.findIndex(c=>c.id===8)
 g.lastSecond=g.dual?second+1:0
 g.rp+=10+g.league*2+g.crew[0]+g.crew[4]
 g.payout=0
 for(let j=0;j<(g.dual?2:1);j++){
  const id=g.roster[j],place=j?second:pos
  const gain=(1+g.buildings[2]*.35)*(place<3?2:1)
  if(!id&&j)g.reserveXP+=gain
  else g.xp[id]+=gain
  const deal=g.deals[j]
  if((deal===1&&place<3)||(deal===2&&!place)||(deal===3&&g.round===7&&ranking(g.scores)[0]===9-j))g.payout+=deals[deal][3]
  if(g.terms[j]&&!--g.terms[j])g.deals[j]=0
 }
 const prize=(prizes[pos]+(g.dual?prizes[second]:0))*2**g.league+g.payout,fans=Math.round((10+(9-pos)*4)*bonus(g,3)*(1+effect(11,g.level[11])))
 g.history.unshift({pos:pos+1,prize,fans,pts:points[pos],best:g.cars[9].best,track:g.track,league:g.league})
 g.history.length=Math.min(100,g.history.length)
 g.races++;g.round++;g.fans+=fans;g.rep+=10-pos;earn(g,prize)
 if(!pos||g.dual&&!second)g.wins++
 if(pos<3)g.podiums++
 if(g.dual&&second<3)g.podiums++
 if(g.round===8){
  g.final=g.scores.slice()
  g.previousDrivers=[driverName(g,9),driverName(g,8)]
  g.previousDual=g.dual
  g.previousTeam=g.dual?ranking(constructors(g.final)).indexOf(4)+1:0
  if(g.previousTeam===1){g.teamTitles++;earn(g,2000*2**g.league)}
  const ranked=ranking(g.final)
  const rank=Math.min(ranked.indexOf(9),g.dual?ranked.indexOf(8):10)
  earn(g,(10-rank)*120*2**g.league);g.fans+=(10-rank)*25;g.rep+=10-rank
  if(!rank){g.titles++;g.cups[g.league]++;if(g.league===5)g.world++;g.eligible=g.league<5}
 }
 award(g);g.breakTime=6
}
// Alternate fast and technical rounds. Avoid repeating a venue across seasons.
export function calendar(season:number,league:number,last=-1){
 const fast=[1,4,6,5],technical=[2,7,8,3]
 const rounds=Array.from({length:8},(_,i)=>{
  const shift=season-1+league
  return i%2?technical[(Math.floor(i/2)+shift*3)%4]:fast[(Math.floor(i/2)+shift)%4]
 })
 if(rounds[0]===last)[rounds[0],rounds[2]]=[rounds[2],rounds[0]]
 return rounds
}
export function upcoming(g:Game){
 const index=g.round+(g.breakTime?0:1)
 return index<8?g.schedule[index]:calendar(g.season+1,g.league,g.track)[0]
}
export function restart(g:Game){
 if(g.round===8){g.dual=g.entry;g.roster=g.assigned.slice();g.season++
 ;g.schedule=calendar(g.season,g.league,g.track);g.round=0;g.scores.fill(0)}
 g.mode=1;g.rubber=g.nextTire=1;g.box=false;g.pit=0;g.stops=0
 g.track=g.schedule[g.round];g.cars=grid();g.time=-3;g.breakTime=0
}
export function promote(g:Game){
 if(!g.eligible||g.league>=5)return false
 g.league++;g.eligible=false;g.round=8;restart(g);return true
}
export const compounds=['Soft','Medium','Hard']
// The crew plans a no-stop medium stint and uses spare grip late in the race.
export function manageRace(g:Game){
 const car=g.cars[9]
 const remaining=tracks[g.track].laps-Math.max(0,car.d/tracks[g.track].length)
 g.mode=car.tire<.18?0:remaining<.65&&car.tire>.25+remaining*.29?2:1
 g.nextTire=1
 g.box=!g.pit&&car.tire<.19&&remaining>1.3
}
export function step(g:Game){
 g.rp+=rpRate(g)*dt;earn(g,income(g)*dt)
 if(g.breakTime){
  if(g.auto&&(g.breakTime-=dt)<=0)restart(g)
  return
 }
 g.time+=dt
 if(g.time<0)return
 manageRace(g)
 const tr=tracks[g.track],L=tr.length
 for(const c of order(g)){
  const player=c.id===9
  if(player&&g.pit>0){
   c.prev=c.d
   g.pit=Math.max(0,g.pit-dt)
   if(!g.pit){
    const clear=(lane:number)=>!g.cars.slice(0,9).some(b=>Math.abs(b.line-lane)<12&&Math.abs(b.d-c.d-Math.round((b.d-c.d)/L)*L)<8)
    const lane=[9,-9].find(clear)
    if(lane===undefined)g.pit=dt
    else {c.tire=1;g.rubber=g.nextTire;g.stops++;c.line=c.target=lane;c.v=35}
   }
   continue
  }
  const s=stats(g,c.id),idx=Math.floor(c.d/L*1024)&1023
  const bend=tr.curve[idx],ahead=tr.curve[(idx+Math.round(c.v*.65))&1023]
  const gap=(d:number)=>(d-c.d+L*10)%L
  const free=(line:number)=>!g.cars.some(b=>b!==c&&!(b.id===9&&g.pit)&&Math.abs(b.line-line)<12&&Math.min(gap(b.d),L-gap(b.d))<14)
  let front:typeof c|undefined,space=Infinity
  for(const b of g.cars){
   if(b===c||(b.id===9&&g.pit)||Math.abs(b.line-c.line)>=12)continue
   const dist=gap(b.d)
   if(dist<space){space=dist;front=b}
  }
  c.draft=space<30&&bend<.2
  const mode=owned(g,c.id)?g.mode:1
  const rubber=player?g.rubber:1
  const grip=[1.065,1,.975][rubber]-(1-c.tire)*.018-Math.max(0,.33-c.tire)*.92
  let target=Math.min(s.top,s.grip*(1-.61*bend)*grip,s.grip*(1-.61*ahead)+s.brake*.37)
  if((c.cool-=dt)<=0){
   c.cool=.55+random(g)*.6
   c.pace=1+(random(g)-.5)*(1-s.consistency)*.21
   if(random(g)>1-(1-s.reliability)*[.4,1,2.4][mode])c.pace*=.78
   if(front&&space<26){
    const alt=c.line>0?-9:9
    const chance=[.65,1,1.45][mode]*(s.pass+(target-front.v)*.026+s.draft)*s.skill*(1-.68*bend)*(front.id===1?.65:1)
    if(free(alt)&&random(g)<chance)c.target=alt
   }else if(space>35&&free(-9))c.target=-9
  }
  const next=c.line+Math.sign(c.target-c.line)*Math.min(1.5,Math.abs(c.target-c.line))
  if(!g.cars.some(b=>b!==c&&Math.abs(next-b.line)<12&&Math.min(gap(b.d),L-gap(b.d))<7))c.line=next
  target*=[.975,1,1.036][mode]*c.pace*(c.draft?1+s.draft:1)
  c.v+=Math.max(-s.brake*dt,Math.min(s.acc*dt*(c.draft?1+s.draft*4:1),target-c.v))
  if(front&&space<14&&Math.abs(c.line-front.line)<12)c.v=Math.min(c.v,front.v+Math.max(0,space-8),Math.max(0,(space-6.8)/dt))
  c.prev=c.d;c.d+=c.v*dt;c.tire=Math.max(0,c.tire-c.v*dt/L*[.32,.18,.105][rubber]*[.72,1,1.58][mode])
  if(c.d>=(c.lap+1)*L){
   c.lap++;c.last=g.time-c.cross;c.cross=g.time;
   if(player&&g.box&&c.lap<tr.laps){g.pit=2.2;g.box=false;c.v=0;c.draft=false}
   c.best=Math.min(c.best||Infinity,c.last)
  }
 }
 if(g.cars.some(c=>c.lap>=tr.laps))finish(g)
}


export function prestige(g:Game){
 if(!g.world)return false
 const {team,driver,number,trim,color,stripe,legacy,medals,auto,speed,sound,music,compact,reduced}=g
 Object.assign(g,fresh(),{team,driver,number,trim,color,stripe,legacy:legacy+1,medals,auto,speed,sound,music,compact,reduced})
 award(g);return true
}