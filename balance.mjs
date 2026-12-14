import {fresh,step,hire,buy,price,income} from './src/engine.ts'
for(const plan of ['performance','business','mixed','staff']){
 const g=fresh(),first={},pool=plan==='performance'?[0,1,2,3,4,5,6,7]:plan==='business'?[8,9,10,11,12,13]:[0,1,2,3,4,5,6,7,8,9,10,11,12,13]
 for(let sec=0;sec<5400;sec++){
  if(plan==='staff'&&sec%15===0)for(let i=0;i<6;i++)hire(g,i)
  if(sec%5===0)for(const i of pool.sort((a,b)=>price(a,g.level[a])-price(b,g.level[b])))buy(g,i,1)
  for(let i=0;i<25;i++)step(g)
  const pos=g.history[0]?.pos
  if(pos<=5)first.top5??=sec
  if(pos<=3)first.podium??=sec
  if(pos===1)first.win??=sec
  if(g.titles)first.title??=sec
 }
 console.log(plan,first,g.races,g.wins,g.titles,Math.round(income(g)))
}
