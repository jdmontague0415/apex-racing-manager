import {requestStop,choose} from './src/engine.ts'
import assert from 'node:assert/strict'
import {fresh,step,quote,buy,earn,price,income,order,finish,promote,stats} from './src/engine.ts'
import {decode,offline,repository} from './src/save.ts'
import {cap} from './src/data.ts'
function run(g,n){for(let j=0;j<n;j++)step(g)}
export const cases={
 migration(){const g=fresh();buy(g,0,1);run(g,400);const legacy={...g,version:2};for(const k of ['mode','rubber','nextTire','box','pit','stops'])delete legacy[k];assert.deepEqual(decode(JSON.stringify(legacy)),g)},
 wear(){const a=fresh(),b=fresh();choose(a,0);choose(b,2);a.mode=2;b.mode=0;run(a,450);run(b,450);assert(a.cars[9].tire<b.cars[9].tire);assert(a.cars[9].d>b.cars[9].d)},
 stop(){let g=fresh();run(g,150);choose(g,2);assert.equal(g.rubber,1);requestStop(g);requestStop(g);assert(!g.box);requestStop(g);for(let i=0;i<900&&!g.pit;i++)step(g);assert(g.pit);g=decode(JSON.stringify(g));let d=g.cars[9].d;run(g,40);assert.equal(g.cars[9].d,d);run(g,30);assert.equal(g.stops,1);assert.equal(g.rubber,2);assert(g.cars[9].tire>.95);assert(g.cars[9].d>d)},

 pricing(){assert.equal(price(0,1),48);const g=fresh();assert.equal(quote(g,0,Infinity).cost,88);assert(!buy(g,0,10));assert(buy(g,0,Infinity));assert.equal(g.cash,12);assert(!buy(g,0,1));earn(g,5000);assert(buy(g,0,10));assert.equal(g.level[0],12)},
 income(){const g=fresh();run(g,25);assert(Math.abs(g.cash-108)<.001);buy(g,8,1);assert(income(g)>8)},
 offline(){const g=fresh(),t=g.stamp;offline(g,t-5000);assert.equal(g.cash,100);offline(g,t+86400000);offline(g,t+86400000);assert.equal(g.cash,115300)},
 saves(){const g=fresh();run(g,700);assert.deepEqual(decode(JSON.stringify(g)),g);assert.throws(()=>decode('{}'));assert.throws(()=>decode(JSON.stringify({...g,track:10})));assert.equal(decode(JSON.stringify({...g,version:1,compact:undefined})).compact,true)},
 backup(){const map=new Map(),repo=repository({getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)}),g=fresh();repo.save(g);buy(g,0,1);repo.save(g);map.set([...map.keys()][0],'bad');assert.equal(repo.load().cash,100)},
 deterministic(){const a=fresh(),b=fresh();run(a,1500);run(b,1500);assert.deepEqual(a.cars,b.cars);assert.equal(order(a)[0].lap,3)},
 traffic(){const g=fresh();g.time=1;let c=g.cars[9],b=g.cars[8];c.line=c.target=b.line=b.target=-9;c.cool=1;c.v=80;b.v=20;step(g);assert(c.d<b.d-6);assert(c.v<30)},
 performance(){const a=fresh(),b=fresh();b.level.fill(25,0,8);assert(stats(b,9).top>stats(a,9).top);run(a,1300);run(b,1300);assert(b.cars[9].d>a.cars[9].d)},
 scoring(){const g=fresh();finish(g);assert.deepEqual(g.scores,[25,18,15,12,10,8,6,4,2,1]);assert(!promote(g))},
 season(){const g=fresh();g.level.fill(25,0,8);for(let i=0;i<22000&&g.round<8;i++)step(g);assert.equal(g.races,8);assert.equal(g.history.length,8);assert.equal(g.final.reduce((a,b)=>a+b),808);assert(g.eligible);assert(promote(g));assert.equal(g.league,1);assert.equal(g.round,0)}
}

