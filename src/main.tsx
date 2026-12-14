import {Office,Showcar} from './Office.tsx'
import {owned,driverName,limit,climate,constructors,constructorNames,seat,banner} from './management.ts'
import './office.css'
import {compounds,hire,contract} from './engine.ts'
import {character,staff} from './data.ts'
import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {fresh,step,order,income,revenue,quote,buy,promote,restart,dt,ranking,upcoming,stats,type Game} from './engine.ts'
import {tracks,names,effect,effects,leagues,rivals,parts,fansNeeded,sponsors,cap} from './data.ts'
import {repository,decode,offline} from './save.ts'
import {renderer} from './render.ts'
import './style.css'

let g=fresh(),repo:ReturnType<typeof repository>|undefined,warning='',notice='',until=0
let refresh=()=>{},acc=0,then=performance.now(),lastUI=0,lastSave=0
function message(s:string){notice=s;until=performance.now()+3300}
function save(){
 try{repo!.save(g)}catch{warning='Device storage unavailable. Export your save before closing.'}
 refresh()
}
function resume(){
 if(repo)g=repo.load()
 const {elapsed,amount}=offline(g,Date.now())
 if(elapsed>15)message('Welcome back · '+Math.floor(elapsed/60)+' min away · +$'+Math.floor(amount).toLocaleString())
 then=performance.now();save()
}
try{repo=repository(localStorage);resume()}catch{warning='Storage blocked. Export before closing.'}
document.addEventListener('visibilitychange',()=>document.hidden?save():resume())
window.addEventListener('pagehide',()=>{if(!document.hidden)save()})
let audio:AudioContext|undefined
document.addEventListener('pointerdown',()=>{if(!audio&&window.AudioContext)audio=new AudioContext();audio?.resume()})
function tone(f:number,music=false){
 if(!audio||!(music?g.music:g.sound))return
 const o=audio.createOscillator(),a=audio.createGain()
 o.frequency.value=f;a.gain.value=.045;a.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+(music?.7:.25))
 o.connect(a).connect(audio.destination);o.start();o.stop(audio.currentTime+1)
}
let beat=0
setInterval(()=>{if(!document.hidden&&g.speed&&g.music)tone([110,165,220,247,147,220,196,165][beat++%8],true)},430)
let draw:ReturnType<typeof renderer>|undefined
const position=()=>order(g).findIndex(x=>x.id===9)+1
function loop(now:number){
 requestAnimationFrame(loop)
 if(document.hidden)return
 acc+=Math.max(0,Math.min(.5,(now-then)/1000))*g.speed;then=now
 const pos=position()
 while(acc>=dt){
  acc-=dt
  const medals=g.medals.filter(Boolean).length
  const race=g.races,start=g.time<0,oldFans=g.fans
  const servicing=g.pit
  step(g)
  if(!servicing&&g.pit){message('In the pits · Changing tires');save()}
  if(servicing&&!g.pit){message('Back on track · '+compounds[g.rubber]);save()}
  if(start&&g.time>=0)tone(650)
  if(g.races!==race){
   const r=g.history[0]
   message('P'+r.pos+' finish  ·  +$'+r.prize+'  ·  +'+r.fans+' fans'+(fansNeeded.some(x=>x>oldFans&&x<=g.fans)?'  ·  Upgrade unlocked':''))
   if(g.medals.filter(Boolean).length>medals)message('Achievement unlocked · +'+((g.medals.filter(Boolean).length-medals)*15)+' RP')
   if(g.round===8&&owned(g,ranking(g.scores)[0])){message('Champion! Visit League for standings');tone(1046)}
   else if(r.pos===1)tone(880)
   save()
  }
 }
 if(position()<pos){message('▲ Passed into P'+position());tone(530)}
 if(position()>pos&&g.time>0)message('▼ Dropped to P'+position())
 if(!g.reduced||now-lastUI>130)draw?.(g,g.breakTime?1:acc/dt)
 if(now-lastUI>130){refresh();lastUI=now}
 if(now-lastSave>5000){save();lastSave=now}
}
requestAnimationFrame(loop)
let status=location.protocol==='file:'?'Local edition':'Development'
if(import.meta.env.PROD&&location.protocol!=='file:'&&'serviceWorker' in navigator){
 status='Caching…'
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>status='Offline ready').catch(()=>status='Offline cache unavailable')
}
const fmt=(n:number)=>n.toLocaleString('en-US',{notation:g.compact&&n>=10000?'compact':'standard',maximumFractionDigits:1})
const money=(x:number)=>'$'+fmt(Math.floor(x))
const lap=(n:number)=>n?n.toFixed(2)+'s':'—'
const driver=(i:number)=>driverName(g,i)
const paint=(i:number)=>i===9?g.color:g.dual&&i===8?g.trim:rivals[g.dual?Math.min(i,7-i):i][2]
function Canvas(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{draw=renderer(ref.current!);return()=>{draw=undefined}},[])
 return <canvas ref={ref} aria-label="Live circuit, your car is circled and labeled YOU"/>
}
const icons=['M5 22V3Q10 0 14 3T22 3V14Q18 17 14 14T5 14','M3 21V8L12 3L21 8V21H3M7 21V11H17V21M7 15H17','M3 21H22M6 17V12M12 17V7M18 17V3','M7 3H17V9C17 18 7 18 7 9ZM7 5H3Q3 12 8 12M17 5H21Q21 12 16 12M12 16V21M7 21H17','M3 6H21M3 12H21M3 18H21M7 4V8M17 10V14M10 16V20','M3 16L11 8L19 16M3 10L11 2L19 10','M2 6H14Q22 6 19 2M2 12H20M2 18H14Q22 18 19 22','M4 6H20V20H4ZM8 6V3H16V6M4 12H20M12 11V14','M2 20H22V5H16V10H10V15H2Z']
function Icon({i}:{i:number}){return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden><path d={icons[i]}/></svg>}
const outlines=tracks.map(t=>t.p.filter((_,i)=>i%5===0).map(p=>p.join(',')).join(' '))
function MapIcon({id}:{id:number}){
 return <svg className="mapicon" viewBox="0 0 800 420" aria-hidden="true"><polygon points={outlines[id]} fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="33"/></svg>
}
function App(){
 const [dept,setDept]=useState(0)
 function team(){
  return <section><div className="row"><h2>Team staff</h2><b>{g.crew.filter(Boolean).length} / 6 hired</b></div>
  <small>Permanent bonuses · One-time fees · No salaries</small>
  <div className="shop staff">{staff.map((role,i)=>{
   const {fee,required,rank,invested,business,ok}=contract(g,i)
   return <article key={i}>
   <div className="row"><strong>{role.name}</strong><small>{rank?('Lv '+rank):'Open'}</small></div>
   <p>{role.bonus}<b> +{rank*role.pct}%{rank<5?' → +'+(rank+1)*role.pct+'%':''}</b></p>
   <small>{rank===5?'Fully trained':!required?'Available to hire':(business?'Business':'Car')+' levels · '+Math.min(invested,required)+' / '+required}</small>
   <progress value={required?Math.min(invested,required):1} max={required||1}/>
   <button disabled={!ok} onClick={()=>{if(hire(g,i)){tone(720);message(role.name+' · Level '+g.crew[i]);save()}}}>{rank===5?'Max level':(rank?'Promote':'Hire')+' · '+money(fee)}</button>
   </article>
  })}</div></section>
 }
 const [tab,T]=useState(0),[q,Q]=useState(1),[,update]=useState(0)
 refresh=()=>update(x=>x+1)
 const next=upcoming(g)
 const me=g.cars[9],tr=tracks[g.track],cars=order(g),pos=position(),lead=cars[0],r=g.history[0],s=stats(g,9)
 const gap=(d:number)=>g.time<1?Math.round(d)+' m':'+'+(d/Math.max(1,lead.v)).toFixed(2)+'s'
 const controls=<div className="seg">{[0,1,2].map(i=><button key={i} aria-label={i?i+'× speed':'Pause'} className={i===g.speed?'on':''} onClick={()=>{g.speed=i;save()}}>{i?i+'×':'Ⅱ'}</button>)}</div>
 function shop(title:string,ids:number[]){
 return <section><div className="row"><h2>{title}</h2><div className="seg">{[1,10,Infinity].map(n=><button key={n} className={q===n?'on':''} onClick={()=>Q(n)}>{n===Infinity?'Max':'×'+n}</button>)}</div></div>
 <div className="shop">{ids.map(i=>{
 const {ok,cost,n}=quote(g,i,q),lv=g.level[i],max=limit(g,i),locked=g.fans<fansNeeded[i]
 const preview=g.level.slice()
 preview[i]=Math.min(max,lv+Math.max(n,1))
 const delta=i>=8?income({...g,level:preview})-income(g):0
 const value=(a:number)=>i===9?effect(i,a):i===10?'$'+effect(i,a).toFixed(3):'+'+(effect(i,a)*100).toFixed(1)+'%'
 return <article key={i}><div className="row"><i className={i>=8?'green':''}><Icon i={i<2?5+i:i===9?8:i>=8?7:1}/></i><strong>{parts[i]}</strong><small>Lv {lv}</small></div>
 <p>{effects[i]} <b>{value(lv)}{lv<max?' → '+value(Math.min(max,lv+Math.max(n,1))):''}</b></p>
 {i>=8&&i!==11&&lv<max&&!locked&&<small className="yield">{delta>.0001?'+$'+delta.toFixed(2)+'/s · '+Math.ceil((cost||quote(g,i,1).cost)/delta)+'s payback':'Needs more fans or seats'}</small>}
 <button disabled={!ok} onClick={()=>{if(buy(g,i,q)){tone(780);message(parts[i]+' · Level '+g.level[i]);save()}}}>{locked?fansNeeded[i]+' fans required':lv===max?'Level cap':n<q&&q===10?'Select ×1 or Max':'Buy '+(n||1)+'  ·  '+money(cost||quote(g,i,1).cost)}</button></article>
 })}</div></section>}
 function rows(data:(string|number)[][]){return data.map(([k,v],j)=><div key={j} className="line"><span>{k}</span><b>{v}</b></div>)}
 function table(ids:number[],scores?:number[]){
 const previous=scores===g.final,dual=previous?g.previousDual:g.dual
 return ids.map((i,j)=>{
  const ours=i===9||dual&&i===8,team=dual?Math.min(i,7-i):i
  const name=previous&&i>=8&&g.previousDrivers[9-i]?g.previousDrivers[9-i]:ours?driver(i):rivals[i][0]
  return <div key={i} className={'line driver '+(ours?'you':'')}><b>{j+1}</b><em style={{background:ours?i===9?g.color:g.trim:rivals[team][2]}}/><span>{name}{ours?i===9?' • YOU':' • II':''}<small>{ours?g.team:rivals[team][1]} · #{ours?i===9?g.number:(g.number+1)%100:[4,12,7,55,81,16,3,22,99][i]}</small></span><b>{scores?scores[i]+' pts':j?gap(lead.d-cars[j].d):'Leader'}</b></div>
 })}
 const teams=constructors(g.scores)
 function go(i:number){T(i);scrollTo(0,0)}
 function replace(next:Game){g=next;acc=0;notice='';until=0;save();go(0)}
 return <div className={g.reduced?'still':''}><header><div className="wrap row"><img width="42" height="42" src="./192.png" alt="Apex"/><div className="identity"><strong>{g.team}</strong><small>{leagues[g.league]} · Season {g.season}</small></div>
 <div className="funds"><b>{money(g.cash)}</b><strong>+{fmt(income(g))}/s</strong></div><div className="fans"><b>{fmt(g.fans)}</b><small>Fans</small></div><button aria-label="Settings" onClick={()=>go(4)}><Icon i={4}/></button></div></header>
 <main className="wrap">{tab===5&&<Office g={g} save={save} notify={message}/>}{warning&&<p>{warning}</p>}
 {tab===0&&<div className="dash"><div className="race"><div className="row"><div><small className="eyebrow">ROUND {Math.min(8,g.round+(g.breakTime?0:1))} / 8　 •　 {g.breakTime?'FINISH':!g.speed?'PAUSED':g.time<0?'GRID':'LIVE'} · {climate(g).toUpperCase()}</small><h1>{names[g.track]}</h1></div>{controls}</div>
 <div className="screen"><div className="hud">{[['Position','P'+pos],['Lap',Math.min(tr.laps,me.lap+1)+' / '+tr.laps],['Speed',Math.round(me.v*3.6)+' km/h'],['Est. left',g.breakTime?'0s':g.time>4?Math.ceil((tr.laps*tr.length-lead.d)*g.time/lead.d)+'s':'—']].map(([a,b])=><div key={a}><small>{a}</small><strong>{b}</strong></div>)}</div>
 <div className="track"><Canvas/>{!!g.breakTime&&owned(g,lead.id)&&<div className="victory">VICTORY · {driver(lead.id)}</div>}{(g.time<0||g.breakTime>0||!g.speed)&&<div className="flag">{!g.speed?'Paused':g.time<0?'Lights out in '+Math.ceil(-g.time):'🏁  P'+pos+(g.auto?' · Next in '+Math.ceil(g.breakTime)+'s':' · Finished')}</div>}</div>
 <div className="strip"><span>{me.draft?'↝ Drafting':'Gap ahead '+(pos>1?gap(cars[pos-2].d-me.d):'—')}</span><span>Last {lap(me.last)}</span><span>Best {lap(me.best)}</span></div></div>
 {g.dual&&<div className="duoline"><b>#{g.number} · {driver(9)}　P{pos}</b><b>#{(g.number+1)%100} · {driver(8)}　P{cars.findIndex(x=>x.id===8)+1}</b></div>}
 <button className="tour" onClick={()=>go(3)}><MapIcon id={next}/><span><small>{g.round+(g.breakTime?0:1)===8?'NEXT SEASON':'UP NEXT'}</small>{names[next]}</span><span>Calendar ›</span></button>
 {!!g.breakTime&&!g.auto&&<button onClick={()=>{restart(g);save()}}>Next race</button>}
 {r&&<details open={!!g.breakTime}><summary>Previous finish　P{r.pos}　·　+{money(r.prize)}</summary>{g.lastSecond>0?'Car 2 · P'+g.lastSecond+' / Lead · ':''}P10 → P{r.pos} (+{10-r.pos}) · +{r.fans} fans · {r.pts} pts · Best {lap(r.best)}</details>}</div>
 <aside><details open={innerWidth>900}><summary>Live standings</summary>{table(cars.map(c=>c.id))}</details></aside>
 <div className="quick"><button className="hqjump launch" onClick={()=>go(5)}><b>HQ · GP-0{g.model+1}</b><span>{g.buildings[4]?Math.floor(g.rp)+' RP · '+g.tech.filter(Boolean).length+'/12 researched':'Build engineering · $350'} ›</span></button><div className="seg departments">{['Quick','Car','Team','Income'].map((title,i)=><button key={title} aria-pressed={dept===i} className={dept===i?'on':''} onClick={()=>{setDept(i);Q(1)}}>{title}</button>)}</div>
 {dept===0?shop('Quick upgrades',[0,1,8,9]):dept===1?shop('Car development',[0,1,2,3,4,5,6,7]):dept===2?team():shop('Operations',[8,9,10,11,12,13])}</div></div>}
 {tab===1&&<><h1>Garage · GP-0{g.model+1}</h1><Showcar g={g}/><button className="hqjump" onClick={()=>go(5)}>Visit HQ for chassis, paint and drivers →</button><details><summary>Team staff · {g.crew.filter(Boolean).length} / 6 hired</summary>{team()}</details><details open><summary>{g.driver} · #{g.number}</summary>{rows([['Top speed',Math.round(s.top*3.6)+' km/h'],['Acceleration',s.acc.toFixed(1)+' m/s²'],['Skill',Math.round(s.skill*100)+'%'],['Consistency',Math.round(s.consistency*100)+'%']])}</details>
 <details><summary>Customize team</summary>{(['team','driver','number','color','trim'] as const).map((k,i)=><label key={k}>{['Team','Driver','Number','Primary','Secondary'][i]}<input type={i>2?'color':i===2?'number':'text'} maxLength={20} value={g[k]} onChange={e=>{if(k==='number')g.number=Math.min(99,Math.max(0,Math.floor(+e.target.value)));else g[k]=e.target.value;save()}}/></label>)}</details>{shop('Performance',[0,1,2,3,4,5,6,7])}</>}
 {tab===2&&<><h1>Business</h1><button className="hqjump" onClick={()=>go(5)}>Manage sponsor contracts at HQ →</button><details open><summary>{g.deals[0]?banner(g):'Team'} · Revenue</summary>{rows(revenue(g).map((n,i)=>[['Sponsorship','Ticket sales','Merchandise','Hospitality','Museum'][i],'$'+n.toFixed(2)+'/s']))}{rows([['Reputation',g.rep],['Lifetime earnings',money(g.earned)]])}</details>{shop('Operations',[8,9,10,11,12,13])}</>}
 {tab===3&&<><h1>{leagues[g.league]} · Season {g.season}</h1>
 {g.eligible?<button onClick={()=>{if(confirm('Start a new season in the next league? Current season points will reset.')){promote(g);save()}}}>Enter {leagues[g.league+1]}</button>:<p>{g.league<5?'Win an eight-race championship to unlock '+leagues[g.league+1]+'.':'Highest league reached.'}</p>}
 {g.dual&&<details open><summary>Constructors’ championship</summary>{rows(ranking(teams).map((i,j)=>[(j+1)+'. '+constructorNames(g)[i],teams[i]+' pts']))}{g.previousTeam>0&&<p>Previous completed season · P{g.previousTeam}</p>}</details>}
 <details open className="calendar"><summary>Grand Prix calendar</summary>{g.schedule.map((t,i)=>{
 const current=i===g.round&&!g.breakTime,done=i<g.round
 return <div key={i} className={'line event '+(current?'you':'')}><b>{String(i+1).padStart(2,'0')}</b><MapIcon id={t}/><span>{names[t]}<small>{character[t]} · {tracks[t].laps} × {(tracks[t].length/1000).toFixed(2)} km</small></span><b>{done?'P'+g.history[g.round-i-1]?.pos:current?'Now':i===g.round+(g.breakTime?0:1)?'Next':''}</b></div>
 })}</details>
 <details open><summary>Championship · {g.round} of 8 complete</summary>{table(ranking(g.scores),g.scores)}</details>
 {!!g.final.length&&<details><summary>Last championship results</summary>{table(ranking(g.final),g.final)}</details>}
 <details open><summary>Career</summary>{rows([['Races',g.races],['Wins',g.wins],['Podiums',g.podiums],['Driver titles',g.titles],['Team titles',g.teamTitles],['Prestige',g.legacy]])}{rows(g.history.map(h=>[names[h.track],'P'+h.pos+' · '+h.pts+' pts']))}</details></>}
 {tab===4&&<><h1>Settings · v2.0</h1><section><div className="row">Game speed {controls}</div>
 {(['auto','sound','music','reduced','compact'] as const).map((k,i)=><label key={k}>{['Automatic racing','Sound effects','Music','Reduced motion','Compact numbers'][i]}<input type="checkbox" checked={g[k]} onChange={()=>{g[k]=!g[k];save();tone(480)}}/></label>)}
 <h2>Device save</h2><p>{status} · Autosave every 5 seconds</p>
 <button onClick={()=>{save();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(g)],{type:'application/json'}));a.download='apex-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}}>Export JSON</button>
 <label>Import JSON<input type="file" accept=".json,application/json" onChange={async e=>{const f=e.target.files?.[0];e.target.value='';if(f)try{if(f.size>500000)throw Error();const next=decode(await f.text());if(confirm('Replace current progress with this save?'))replace(next)}catch{message('Invalid save. Progress unchanged.')}}}/></label>
 <button className="danger" onClick={()=>{if(confirm('Reset all progress? Export first to keep a copy.'))replace(fresh())}}>Reset game</button></section></>}
 </main>{performance.now()<until&&<output key={until}>{notice}</output>}
 <nav>{['Race','Garage','Business','League','HQ'].map((a,i)=><button className={tab===(i===4?5:i)?'active':''} key={a} onClick={()=>go(i===4?5:i)}><Icon i={i===4?7:i}/>{a}</button>)}</nav></div>
}
createRoot(document.getElementById('root')!).render(<App/>)


