import type {Game} from './engine.ts'
import {cap,rivals} from './data.ts'

export const facilities=[
 ['Wind tunnel',1200,'+0.8% corner speed'],
 ['Engine workshop',900,'+2 engine levels'],
 ['Simulator',650,'+35% driver experience'],
 ['Manufacturing',1800,'−4% part prices'],
 ['Engineering office',350,'+0.15 RP/sec'],
 ['Marketing',800,'+8% sponsor income'],
 ['Team museum',2400,'Per second · $0.08/podium, $0.25/win, $4/driver title and $6/team title']
] as const
export const projects=[
 ['Powertrain','+3% acceleration'],['Aerodynamics','+1% corner speed'],['Chassis','+4% braking'],
 ['Hybrid power','+1.5% top speed'],['Advanced wing','+3% drafting'],['Lightweight frame','+5% acceleration'],
 ['Energy recovery','+2% top speed'],['Ground effect','+1.5% corner speed'],['Carbon brakes','+6% braking'],
 ['Electric boost','+2% top speed'],['Active aero','+2% corner speed'],['Composite shell','+6% acceleration']
]
export const models=['Club chassis','Alloy monocoque','Carbon composite','Aero package','Works special']
export const modelCost=[3500,18000,90000,360000]
export const market=[
 ['Academy',52,74,0,'All-rounder'],['N. Vale',54,82,5000,'Wet weather'],['K. Blake',71,79,10000,'Straight speed'],
 ['I. Costa',76,96,25000,'Overtaking'],['A. Novak',87,89,45000,'Wet weather'],['R. Sato',95,98,125000,'Overtaking']
] as const
export const deals=[
 ['House team',0,0,0,'No obligation','#9baecb'],
 ['Summit Oil',100,3,500,'podium','#ffbf38'],
 ['Vector Motors',250,7,1000,'victory','#34e6cf'],
 ['Meridian Bank',600,11,10000,'title','#d9a2ff']
] as const
export const stripes=['Spine','Chevron','Twin stripe']
export function initial(){
 return {buildings:facilities.map(()=>0),rp:0,tech:projects.map(()=>false),model:0,
  roster:[0,0],assigned:[0,0],xp:market.map(()=>0),reserveXP:0,dual:false,entry:false,
  deals:[0,0],terms:[0,0],payout:0,teamTitles:0,world:0,legacy:0,
  cups:[0,0,0,0,0,0],medals:Array<boolean>(10).fill(false),stripe:0,
  lastSecond:0,previousDrivers:['',''],previousDual:false,previousTeam:0}
}
export function limit(g:Game,i:number){
 return cap(i,g.league)+(i<8?g.model*2:0)+(i===2?2*g.buildings[1]:0)
}
export const rpRate=(g:Game)=>.15*g.buildings[4]+.025*(g.crew[0]+g.crew[4])
export const fee=(g:Game,i:number)=>facilities[i][1]*4**g.buildings[i]
export const researchPrice=(i:number)=>[45,160,420,900][Math.floor(i/3)]
export const canResearch=(g:Game,i:number)=>!!projects[i]&&!g.tech[i]&&(i<3||g.tech[i-3])&&g.rp>=researchPrice(i)
export const canModel=(g:Game)=>g.model<4&&g.cash>=modelCost[g.model]&&g.tech.slice(0,3*(g.model+1)).every(Boolean)
export const entryCost=30000
export const canEnter=(g:Game)=>!g.entry&&g.model>=1&&g.buildings[1]>=2&&g.cash>=entryCost
export const owned=(g:Game,i:number)=>i===9||i===8&&g.dual
export const seat=(i:number)=>i===9?0:1
export function driverName(g:Game,i:number){
 if(!owned(g,i))return rivals[i][0]
 const id=g.roster[seat(i)]
 return id?market[id][0]:i===9?g.driver:'M. Reyes'
}
export function rating(g:Game,id:number,slot=0){
 return Math.min(market[id][2],market[id][1]+Math.floor(Math.sqrt((!id&&slot?g.reserveXP:g.xp[id])*2)))
}
export const climate=(g:Game)=>g.track===7?'Night':((g.season*3+Math.max(0,g.round-Number(!!g.breakTime))+g.track)%5===0||Math.max(0,g.round-Number(!!g.breakTime))===(g.season*2)%8)?'Rain':(g.track+g.season)%3===0?'Sunset':'Day'
export const constructorNames=(g:Game)=>['Volt Racing','Nova GP','Atlas Sport','Violet Works',g.team]
export const constructors=(scores:number[])=>[0,1,2,3,4].map(i=>i===4?scores[8]+scores[9]:scores[i]+scores[7-i])
export const banner=(g:Game)=>g.deals[0]?deals[g.deals[0]][0]:g.team
export const achievements=['First finish','First win','Full staff','Build all facilities','Launch GP-02','Sign a driver','Two cars','Constructors’ title','World champion','New dynasty']
export function award(g:Game){
 const flags=[g.races>0,g.wins>0,g.crew.every(Boolean),g.buildings.every(Boolean),g.model>0,g.assigned.some(Boolean),g.dual,g.teamTitles>0,g.world>0,g.legacy>0]
 flags.forEach((yes,i)=>{if(yes&&!g.medals[i]){g.medals[i]=true;g.rp+=15}})
}
export type Action='build'|'research'|'model'|'enter'|'sign'|'sponsor'|'paint'
export function invest(g:Game,kind:Action,i=0,slot=0){
 if(!Number.isInteger(i)||i<0||![0,1].includes(slot)||slot===1&&!g.entry)return false
 let cost=0
 switch(kind){
 case 'build':
  if(!facilities[i]||g.buildings[i]>=5||g.cash<(cost=fee(g,i)))return false
  g.buildings[i]++;break
 case 'research':
  if(!canResearch(g,i))return false
  g.tech[i]=true;g.rp-=researchPrice(i);break
 case 'model':
  if(!canModel(g))return false
  cost=modelCost[g.model++];break
 case 'enter':
  if(!canEnter(g))return false
  cost=entryCost;g.entry=true;break
 case 'sign':
  if(!market[i]||g.assigned[slot]===i||i&&g.assigned.includes(i)||g.assigned[slot]!==g.roster[slot]||g.cash<(cost=market[i][3]))return false
  g.assigned[slot]=i;break
 case 'sponsor':
  if(!i||!deals[i]||g.fans<deals[i][1]||g.terms[slot]||slot===1&&!g.dual)return false
  g.deals[slot]=i;g.terms[slot]=8;break
 case 'paint':
  if(!stripes[i])return false
  g.stripe=i;break
 default:return false
 }
 g.cash-=cost;award(g);return true
}
export function validOffice(g:Game){
 const valid=(n:number,max:number)=>Number.isInteger(n)&&n>=0&&n<=max
 return g.buildings.every(n=>valid(n,5))&&valid(g.model,4)&&valid(g.stripe,2)&&g.rp>=0&&
 [g.roster,g.assigned].every(a=>a.every(n=>valid(n,5))&&(!a[0]||a[0]!==a[1]))&&
 g.deals.every((n,i)=>valid(n,3)&&!!n===!!g.terms[i])&&g.terms.every(n=>valid(n,8))&&g.xp.every(n=>n>=0)&&
 g.reserveXP>=0&&(!g.dual||g.entry)&&valid(g.legacy,100000)&&g.cups.every(n=>valid(n,1e9))
}

