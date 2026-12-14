import {initial,validOffice,limit} from './management.ts'
import {calendar,fresh,income,earn,type Game} from './engine.ts'
import {cap,tracks} from './data.ts'
export interface StoragePort {getItem(key:string):string|null;setItem(key:string,value:string):void}
const legacyKey='apex-manager:slot1',key=legacyKey+':v2'
export function decode(raw:string):Game{
 const g=JSON.parse(raw)
 if(g.version===1){g.version=2;g.reduced??=false;g.compact??=true}
 if(g.version===2){
  Object.assign(g,{version:3,mode:1,rubber:1,nextTire:1,box:false,pit:0,stops:0})
 }
 if(g.version===3)Object.assign(g,{version:4,crew:fresh().crew,box:false,mode:1,nextTire:1})
 if(g.version===4){
  const used=g.history.slice(0,g.round).reverse().map((h:any)=>h.track)
  if(!g.breakTime)used.push(g.track)
  const rest=calendar(g.season,g.league).filter(id=>!used.includes(id))
  g.schedule=used.concat(rest).slice(0,8)
  g.version=5
 }
 if(g.version===5)Object.assign(g,initial(),{version:6})
 function check(a:any,b:any):boolean{
  if(typeof a!==typeof b||a===null)return false
  if(typeof b==='number')return Number.isFinite(a)&&Math.abs(a)<1e16
  if(typeof b==='string')return a.length<=36
  if(Array.isArray(b))return Array.isArray(a)&&(!b.length||a.length===b.length&&b.every((x,i)=>check(a[i],x)))
  if(typeof b==='object')return Object.keys(b).every(k=>check(a[k],b[k]))
  return true
 }
 const valid=(n:number,max:number)=>Number.isInteger(n)&&n>=0&&n<=max
 if(!check(g,fresh())||g.version!==6||!validOffice(g)||!valid(g.season,1e10)||g.season<1||!g.schedule.every((n:number)=>valid(n,tracks.length-1))||g.schedule[g.round-(g.breakTime?1:0)]!==g.track||!g.crew.every((n:number)=>valid(n,5))||![g.mode,g.rubber,g.nextTire].every(n=>valid(n,2))||g.pit<0||g.pit>2.2||!valid(g.stops,3)||!valid(g.track,tracks.length-1)||!valid(g.league,5)||!valid(g.round,8)||!valid(g.speed,2)||
 g.cash<0||g.fans<100||g.rep<0||g.rate<0||g.wins<0||g.breakTime<0||g.round===8&&!g.breakTime||
 !g.level.every((n:number,i:number)=>valid(n,limit(g,i)))||
 !g.cars.every((c:any,i:number)=>c.id===i&&c.v>=0&&c.tire>=0&&c.tire<=1&&valid(c.lap,4)&&Math.abs(c.line)<=10)||
 ![0,10].includes(g.final.length)||!g.final.every((n:number)=>valid(n,200))||
 g.history.length>100||!g.history.every((h:any)=>check(h,{pos:1,track:0,league:0,prize:0,fans:0,pts:0,best:0})&&valid(h.track,tracks.length-1))||
 ![g.color,g.trim].every(x=>/^#[a-f0-9]{6}$/i.test(x)))throw Error('Invalid save')
 return g
}
export function offline(g:Game,now:number){
 const elapsed=Math.max(0,(now-g.stamp)/1000)
 const amount=Math.min(28800,elapsed)*g.rate*.5
 earn(g,amount);g.stamp=Math.max(now,g.stamp)
 return {elapsed,amount}
}
export function repository(store:StoragePort){
 function load(){
  for(const k of [key,key+'.backup',legacyKey,legacyKey+'.backup']){
   const raw=store.getItem(k)
   if(raw)try{return decode(raw)}catch{}
  }
  return fresh()
 }
 function save(g:Game){
  g.stamp=Math.max(g.stamp,Date.now());g.rate=income(g)
  const old=store.getItem(key)
  if(old){let valid=false;try{decode(old);valid=true}catch{}
   if(valid)store.setItem(key+'.backup',old)}
  store.setItem(key,JSON.stringify(g))
 }
 return {load,save}
}
