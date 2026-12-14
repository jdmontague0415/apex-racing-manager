import {invest,rating,limit,climate,constructors,initial,driverName,market} from './src/management.ts'
import {prestige} from './src/engine.ts'
import {calendar,restart,upcoming,hire,contract,manageRace} from './src/engine.ts'
import assert from 'node:assert/strict'
import {fresh,step,quote,buy,earn,price,income,order,finish,promote,stats} from './src/engine.ts'
import {decode,offline,repository} from './src/save.ts'
import {tracks,cap} from './src/data.ts'
function run(g,n){for(let j=0;j<n;j++)step(g)}
export const cases={
 isolatedSave(){const storage=new Map(),key='apex-manager:slot1';const g=fresh();g.cash=660;storage.set(key,JSON.stringify({...g,version:5}));const db=repository({getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)});const imported=db.load();assert.equal(imported.cash,660);imported.cash=800;db.save(imported);assert.equal(JSON.parse(storage.get(key)).cash,660);assert.equal(db.load().cash,800)},
 legacyV5(){
  const g=fresh();run(g,2600);g.cash=12000;buy(g,2,1)
  const old={...g,version:5};for(const k of Object.keys(initial()))delete old[k]
  const next=decode(JSON.stringify(old))
  for(const k of Object.keys(old))if(k!=='version')assert.deepEqual(next[k],old[k])
  assert.equal(next.version,6);assert(!next.entry)
 },
 building(){
  const g=fresh();assert(!invest(g,'build',4));g.cash=1e7
  const cost=quote(g,0,1).cost
  for(let i=0;i<7;i++)assert(invest(g,'build',i))
  run(g,250);assert(g.rp>1);assert(quote(g,0,1).cost<cost);assert.equal(limit(g,2),27)
  assert(!invest(g,'research',0));g.rp=1e6;assert(!invest(g,'research',3))
  const s=stats(g,9)
  for(let m=0;m<4;m++){
   assert(!invest(g,'model'))
   for(let j=0;j<3;j++)assert(invest(g,'research',3*m+j))
   assert(invest(g,'model'))
  }
  assert(!invest(g,'model'));assert(stats(g,9).top>s.top);assert.equal(g.model,4)
  assert.deepEqual(decode(JSON.stringify(g)),g)
 },
 contracts(){
  const g=fresh();assert(!invest(g,'sponsor',2));assert(invest(g,'sponsor',1))
  assert(!invest(g,'sponsor',1));assert(income(g)>8)
  for(let i=0;i<8;i++){g.cars[9].d=700;finish(g);assert.equal(g.payout,500);restart(g)}
  assert.equal(g.deals[0],0);assert.equal(g.terms[0],0);assert(invest(g,'sponsor',2))
 },
 team(){
  const g=fresh();g.cash=1e6;assert(!invest(g,'enter'));g.model=1;g.buildings[1]=2;assert(invest(g,'enter'))
  assert(!g.dual);assert(invest(g,'sign',3));assert(!invest(g,'sign',3,1));assert(invest(g,'sign',2,1))
  assert.notEqual(driverName(g,9),market[3][0]);g.round=8;restart(g)
  assert(g.dual);assert.equal(driverName(g,9),market[3][0]);assert.equal(driverName(g,8),market[2][0])
  for(let j=0;j<8;j++){g.cars[8].d=101;g.cars[9].d=100;finish(g);if(j<7)restart(g)}
  assert.equal(g.titles,1);assert.equal(g.teamTitles,1);assert.equal(constructors(g.scores)[4],344)
  assert(g.eligible);assert(rating(g,3)>76);assert(rating(g,2,1)<=79)
  assert.deepEqual(decode(JSON.stringify(g)),g)
 },
 dynasty(){
  const g=fresh();assert(!prestige(g));g.league=5;g.round=7;g.cars[9].d=12;finish(g);assert(g.world)
  assert(prestige(g));assert.equal(g.legacy,1);assert.equal(g.round,0);assert.equal(income(g),10);assert(g.medals[9]);assert(!prestige(g))
 },
 weather(){const g=fresh();g.track=7;assert.equal(climate(g),'Night');g.track=2;assert.equal(climate(g),'Rain');const wet=stats(g,9).grip;g.season++;assert(stats(g,9).grip>wet)},
 validation(){const g=fresh();for(const bad of [{model:10},{roster:[2,2]},{tech:[true]},{dual:true},{buildings:[-1,1,1,1,1,1,1]}])assert.throws(()=>decode(JSON.stringify({...g,...bad})))},

 calendar(){for(let l=0;l<6;l++)for(let s=1;s<10;s++){const a=calendar(s,l);assert.equal(new Set(a).size,8);assert(!a.includes(0));assert.notEqual(a[7],calendar(s+1,l)[0])}},
 rotation(){const g=fresh();for(let j=0;j<16;j++){const next=upcoming(g);while(!g.breakTime)step(g);assert.equal(upcoming(g),next);assert.deepEqual(decode(JSON.stringify(g)).schedule,g.schedule);restart(g);assert.equal(g.track,next)}},
 legacyOval(){const g=fresh();g.track=0;g.version=4;delete g.schedule;finish(g);g.breakTime=0;g.time=9;const n=decode(JSON.stringify(g));assert.equal(n.track,0);assert.equal(n.schedule[0],0);assert(upcoming(n)>0);assert.equal(n.cash,g.cash)},
 migration(){const g=fresh();buy(g,0,1);run(g,400);const legacy={...g,version:2};for(const k of ['mode','rubber','nextTire','box','pit','stops'])delete legacy[k];assert.deepEqual(decode(JSON.stringify(legacy)),g)},
 staff(){const g=fresh();assert(!hire(g,0));g.cash=1e6;assert(!hire(g,2));const before=stats(g,9);assert(hire(g,0));assert.equal(g.cash,999850);assert(stats(g,9).acc>before.acc);assert(!hire(g,0));g.level[0]=12;assert(hire(g,0));assert(hire(g,1));assert(income(g)>8);assert.deepEqual(decode(JSON.stringify(g)),g)},
 oldSave(){const g=fresh();run(g,500);const legacy={...g,version:3,crew:undefined,mode:2,nextTire:0,box:true};assert.deepEqual(decode(JSON.stringify(legacy)),g)},
 automatic(){const g=fresh();g.time=10;g.cars[9].tire=.12;g.cars[9].d=tracks[g.track].length-1;g.cars[9].v=55;step(g);assert(g.pit);run(g,80);assert.equal(g.stops,1);assert(g.cars[9].tire>.9);g.cars[9].d=3.8*tracks[g.track].length;manageRace(g);assert.equal(g.mode,2)},
 pricing(){assert.equal(price(0,1),48);const g=fresh();assert.equal(quote(g,0,Infinity).cost,88);assert(!buy(g,0,10));assert(buy(g,0,Infinity));assert.equal(g.cash,12);assert(!buy(g,0,1));earn(g,5000);assert(buy(g,0,10));assert.equal(g.level[0],12)},
 income(){const g=fresh();run(g,25);assert(Math.abs(g.cash-108)<.001);buy(g,8,1);assert(income(g)>8)},
 offline(){const g=fresh(),t=g.stamp;offline(g,t-5000);assert.equal(g.cash,100);offline(g,t+86400000);offline(g,t+86400000);assert.equal(g.cash,115300)},
 saves(){const g=fresh();run(g,700);assert.deepEqual(decode(JSON.stringify(g)),g);assert.throws(()=>decode('{}'));assert.throws(()=>decode(JSON.stringify({...g,track:10})));assert.equal(decode(JSON.stringify({...g,version:1,compact:undefined})).compact,true)},
 backup(){const map=new Map(),repo=repository({getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)}),g=fresh();repo.save(g);buy(g,0,1);repo.save(g);map.set([...map.keys()][0],'bad');assert.equal(repo.load().cash,100)},
 deterministic(){const a=fresh(),b=fresh();run(a,1500);run(b,1500);assert.deepEqual(a.cars,b.cars);assert.equal(order(a)[0].lap,Math.floor(order(a)[0].d/tracks[a.track].length));assert(order(a)[0].lap>=2)},
 traffic(){const g=fresh();g.time=1;let c=g.cars[9],b=g.cars[8];c.line=c.target=b.line=b.target=-9;c.cool=1;c.v=80;b.v=20;step(g);assert(c.d<b.d-6);assert(c.v<30)},
 performance(){const a=fresh(),b=fresh();b.level.fill(25,0,8);assert(stats(b,9).top>stats(a,9).top);run(a,1300);run(b,1300);assert(b.cars[9].d>a.cars[9].d)},
 scoring(){const g=fresh();finish(g);assert.deepEqual(g.scores,[25,18,15,12,10,8,6,4,2,1]);assert(!promote(g))},
 season(){const g=fresh();g.level.fill(25,0,8);for(let i=0;i<22000&&g.round<8;i++)step(g);assert.equal(g.races,8);assert.equal(g.history.length,8);assert.equal(g.final.reduce((a,b)=>a+b),808);assert(g.eligible);assert(promote(g));assert.equal(g.league,1);assert.equal(g.round,0)}
}

