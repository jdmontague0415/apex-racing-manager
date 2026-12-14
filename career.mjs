import {fresh,step,hire,buy,quote,promote,prestige} from './src/engine.ts'
import {invest} from './src/management.ts'
import {decode} from './src/save.ts'
import assert from 'node:assert/strict'
let g=fresh()
const seen=new Set()
for(let tick=0;tick<6*3600*25&&!g.world;tick++){
 if(tick%250===0){
  for(let i=0;i<12;i++)invest(g,'research',i)
  for(let j=0;j<(g.dual?2:1);j++)for(let i=3;i>0;i--)invest(g,'sponsor',i,j)
  for(let i=0;i<6;i++)hire(g,i)
  for(const i of [4,1,0,3,2,5,6])if(g.buildings[i]<2||g.entry)invest(g,'build',i)
  invest(g,'model')
  invest(g,'enter')
  if(!g.assigned[0])invest(g,'sign',3)
  if(g.entry&&!g.assigned[1])invest(g,'sign',1,1)
  for(const i of g.level.map((_,i)=>i).sort((a,b)=>quote(g,a,1).cost-quote(g,b,1).cost))buy(g,i,1)
 }
 step(g)
 if(g.eligible||g.world){
  g=decode(JSON.stringify(g))
  console.log('League',g.league+1,'won after',Math.round(tick/1500),'minutes. GP',g.model+1,'two cars',g.dual,'titles',g.teamTitles)
  seen.add(g.league)
  if(!g.world)promote(g)
 }
}
assert.equal(seen.size,6)
assert(g.dual&&g.teamTitles)
assert.equal(g.model,4)
assert(prestige(g))
assert.equal(decode(JSON.stringify(g)).legacy,1)

