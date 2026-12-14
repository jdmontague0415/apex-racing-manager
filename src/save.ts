import {fresh,income,earn,type Game} from './engine.ts'
import {cap} from './data.ts'
export interface StoragePort {getItem(key:string):string|null;setItem(key:string,value:string):void}
const key='apex-manager:slot1'
export function decode(raw:string):Game{
 const g=JSON.parse(raw)
 if(g.version===1){g.version=2;g.reduced??=false;g.compact??=true}
 if(g.version===2){
  Object.assign(g,{version:3,mode:1,rubber:1,nextTire:1,box:false,pit:0,stops:0})
 }
 if(g.version===3)Object.assign(g,{version:4,crew:fresh().crew,box:false,mode:1,nextTire:1})
 function check(a:any,b:any):boolean{
  if(typeof a!==typeof b||a===null)return false
  if(typeof b==='number')return Number.isFinite(a)&&Math.abs(a)<1e16
  if(typeof b==='string')return a.length<=36
  if(Array.isArray(b))return Array.isArray(a)&&(!b.length||a.length===b.length&&b.every((x,i)=>check(a[i],x)))
  if(typeof b==='object')return Object.keys(b).every(k=>check(a[k],b[k]))
  return true
 }
 const valid=(n:number,max:number)=>Number.isInteger(n)&&n>=0&&n<=max
 if(!check(g,fresh())||g.version!==4||!g.crew.every((n:number)=>valid(n,5))||![g.mode,g.rubber,g.nextTire].every(n=>valid(n,2))||g.pit<0||g.pit>2.2||!valid(g.stops,3)||!valid(g.track,5)||!valid(g.league,5)||!valid(g.round,8)||!valid(g.speed,2)||
 g.cash<0||g.fans<100||g.rep<0||g.rate<0||g.wins<0||g.breakTime<0||g.round===8&&!g.breakTime||
 !g.level.every((n:number,i:number)=>valid(n,cap(i,g.league)))||
 !g.cars.every((c:any,i:number)=>c.id===i&&c.v>=0&&c.tire>=0&&c.tire<=1&&valid(c.lap,4)&&Math.abs(c.line)<=10)||
 ![0,10].includes(g.final.length)||!g.final.every((n:number)=>valid(n,200))||
 g.history.length>100||!g.history.every((h:any)=>check(h,{pos:1,track:0,league:0,prize:0,fans:0,pts:0,best:0})&&valid(h.track,5))||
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
  for(const k of [key,key+'.backup']){
   const raw=store.getItem(k)
   if(raw)try{return decode(raw)}catch{}
  }
  return fresh()
 }
 function save(g:Game){
  g.stamp=Date.now();g.rate=income(g)
  const old=store.getItem(key)
  if(old){let valid=false;try{decode(old);valid=true}catch{}
   if(valid)store.setItem(key+'.backup',old)}
  store.setItem(key,JSON.stringify(g))
 }
 return {load,save}
}
