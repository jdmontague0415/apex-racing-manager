import {climate,banner,owned,deals} from './management.ts'
import {tracks,rivals} from './data.ts'
import type {Game} from './engine.ts'
export function renderer(canvas:HTMLCanvasElement){
 const c=canvas.getContext('2d')!,bg=document.createElement('canvas')
 bg.width=canvas.width=1600;bg.height=canvas.height=840
 const b=bg.getContext('2d')!
 for(const ctx of [c,b])ctx.scale(2,2)
 let id=-1,scene=''
 function landscape(g:Game){
  const tr=tracks[id]
  let seed=11+id*137
  function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
  b.fillStyle=['#75a660','#d7a362','#468765','#92a3a8','#809b89','#80aa65','#e4cf93','#182441','#b96641'][id];b.fillRect(0,0,800,420)
  for(let i=-500;i<850;i+=60){
   b.fillStyle='#ffffff0c';b.beginPath();b.moveTo(i,0);b.lineTo(i+30,0);b.lineTo(i+450,420);b.lineTo(i+420,420);b.fill()
  }
  for(let i=0;i<16000;i++){
   b.fillStyle=i%2?'#ffffff15':'#102c2715';b.fillRect(rnd()*800,rnd()*420,2,1)
  }
  const near=(x:number,y:number,r:number)=>tr.p.some(([u,v])=>(u-x)**2+(v-y)**2<r*r)
  const city=id===3||id===7,desert=id===1||id===8
  if(city){
   for(let y=17;y<410;y+=44)for(let x=11;x<795;x+=53){
    if(near(x+21,y+16,58))continue
    b.fillStyle='#12203569';b.fillRect(x+5,y+6,43,34)
    b.fillStyle=id===7?'#394267':'#d7d9d0';b.fillRect(x,y,43,34)
    b.fillStyle=id===7?'#242e50':'#b0b9b9';b.fillRect(x+6,y+5,24,18)
    for(let j=0;j<6;j++){b.fillStyle=id===7?(rnd()<.5?'#70edff':'#ffc276'):'#516474';b.fillRect(x+3+j*6,y+28,4,3)}
   }
  }
  if(id===6||id===3){
   const coast=id===6?[[0,420],[0,350],[156,381],[290,243],[349,321],[498,388],[682,333],[800,208],[800,420]]:[[0,0],[249,0],[205,120],[0,162]]
   b.beginPath();coast.forEach(([x,y])=>b.lineTo(x,y));b.closePath()
   b.fillStyle=id===6?'#239da9':'#387992';b.fill()
   b.lineWidth=7;b.strokeStyle='#f8efc2';b.stroke()
   for(let j=0;j<6;j++){
    const x=id===6?740+j*10:22+j*31,y=id===6?368-j*12:80-j*5
    b.save();b.translate(x,y);b.rotate(-.45)
    b.fillStyle='#f5fcff';b.beginPath();b.ellipse(0,0,5,15,0,0,7);b.fill()
    b.fillStyle='#344962';b.fillRect(-3,-4,6,7);b.restore()
   }
  }
  if(id===4||desert){
   for(let i=0;i<150;i++){
    const x=rnd()*800,y=rnd()*420,r=rnd()*21+4
    if(near(x,y,r+32))continue
    b.fillStyle=desert?'#93442b66':'#3c55597a';b.beginPath();b.moveTo(x-r,y);b.lineTo(x,y-r);b.lineTo(x+r,y+7);b.lineTo(x+4,y+r*.5);b.fill()
    b.fillStyle=desert?'#eeac6c':'#dce6df';b.beginPath();b.moveTo(x-r,y);b.lineTo(x,y-r);b.lineTo(x+3,y);b.fill()
   }
  }
  for(let i=0;i<(city?0:desert?48:id===6?95:id===2?900:430);i++){
   let x=rnd()*800,y=rnd()*420,r=4+rnd()*9
   if(id===6&&(y>310||x>720||y>230&&x<350))continue
   if(x>170&&x<630&&(y<50||y>363||(!id&&y>120&&y<300))||tr.p.some(([u,v])=>(u-x)**2+(v-y)**2<2350))continue
   for(const [j,color] of ['#14342c52','#205c40','#327448','#579650'].entries()){
    b.fillStyle=color;b.beginPath();b.arc(x+5-j*2,y+6-j*3,r*(1-j*.1),0,7);b.fill()
   }
  }
  for(const y of (id===6?[8]:[8,379]))for(let x=210;x<600;x+=97){
   b.fillStyle='#24323b75';b.fillRect(x+4,y+5,91,33)
   b.fillStyle='#dce4df';b.fillRect(x,y,91,32)
   for(let j=0;j<5;j++)for(let k=0;k<21;k++){
    b.fillStyle=rnd()>Math.min(1,g.fans/900)?'#899aa8':['#405274','#eac886','#325684','#b94538','#748389'][Math.floor(rnd()*5)]
    b.fillRect(x+4+k*4,y+2+j*6,3,5)
   }
  }
  if(!id){
   b.fillStyle='#596969';b.fillRect(215,117,370,39)
   for(let x=220;x<580;x+=36){
    b.fillStyle='#263743';b.fillRect(x,127,34,31)
    b.fillStyle='#e2e4dc';b.fillRect(x,125,33,26)
    b.fillStyle='#8a989f';b.fillRect(x+4,131,24,4)
    b.fillStyle=x%72===4?'#e95341':'#376ecb';b.fillRect(x,121,33,5)
   }
   b.save();b.translate(400,231);b.transform(1,0,-.25,1,0,0);b.textAlign='center'
   b.fillStyle='#f6ffde99';b.font='1000 62px Arial';b.fillText('APEX',0,0)
   b.font='bold 13px Arial';b.fillText('R A C I N G   M A N A G E R',0,22);b.restore()
  }
  b.beginPath();tr.p.forEach(([x,y])=>b.lineTo(x,y));b.closePath()
  function stroke(color:string,w:number,dash:number[]=[]){b.lineWidth=w;b.strokeStyle=color;b.setLineDash(dash);b.stroke()}
  stroke(id===7?'#36cfe4':desert?'#ca8356':'#436d53',tr.width+22);stroke('#c5c9bf',tr.width+16);stroke('#fbf5e9',tr.width+9);stroke(id===7?'#e44595':'#dc4e41',tr.width+9,[12,12]);stroke('#393f47',tr.width);stroke('#f9f8fa',tr.width-4);stroke('#4b525b',tr.width-7);stroke('#454b54',15);stroke('#ffffff70',1,[9,12])
  if(id===7){
   b.save();b.globalCompositeOperation='screen'
   for(let j=0;j<1024;j+=32){
    const [x,y]=tr.p[j],glow=b.createRadialGradient(x,y,0,x,y,54)
    glow.addColorStop(0,'#adcfff44');glow.addColorStop(1,'#68bfff00')
    b.fillStyle=glow;b.fillRect(x-54,y-54,108,108)
   }
   b.restore()
  }
  b.setLineDash([]);b.save();b.translate(...tr.p[0] as [number,number]);b.rotate(tr.angle[0])
  for(let i=0;i<3;i++)for(let j=0;j<10;j++){b.fillStyle=(j+i)%2?'#fff':'#101821';b.fillRect(i*4,j*4-20,4,4)}
  b.restore()
 }
 return (g:Game,alpha:number)=>{
  const sky=climate(g),key=[g.track,sky,banner(g),Math.min(90,Math.floor(g.fans/10)),g.deals.join()].join(':')
  if(key!==scene){
   id=g.track;scene=key;landscape(g)
   for(const j of [0,1]){
    const x=j?633:19
    b.fillStyle='#102038';b.fillRect(x,12,148,25)
    b.fillStyle=deals[g.deals[j]][5];b.fillRect(x,12,5,25)
    b.fillStyle='white';b.font='italic bold 15px Arial';b.textAlign='center'
    b.fillText((j&&g.deals[1]?deals[g.deals[1]][0]:banner(g)).toUpperCase(),x+76,30,132)
   }
   if(sky==='Sunset'){
    const cast=b.createLinearGradient(0,0,730,420);cast.addColorStop(0,'#ffac46a0');cast.addColorStop(.5,'#ee714234');cast.addColorStop(1,'#25174988')
    b.fillStyle=cast;b.fillRect(0,0,800,420)
   }
   if(sky==='Rain'){b.fillStyle='#19376960';b.fillRect(0,0,800,420)}
  }
  c.drawImage(bg,0,0,800,420)
  const tr=tracks[id]
  for(const car of g.cars){
   const s=(car.prev+(car.d-car.prev)*alpha)*1024/tr.length,i=Math.floor(s)&1023,f=s-Math.floor(s)
   const [x,y]=tr.p[i].map((v,j)=>v+(tr.p[(i+1)%1024][j]-v)*f)
   const you=car.id===9,offset=you&&g.pit?34:car.line,a=tr.angle[i],X=x-Math.sin(a)*offset,Y=y+Math.cos(a)*offset
   c.save();c.translate(X,Y);c.rotate(a)
   const box=(color:string,x:number,y:number,w:number,h:number)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
   box('#10162077',-9,-4,23,12)
   for(let u of [-8,4])for(let v of [-6,3])box('#10141c',u,v,5,3)
   const ours=owned(g,car.id),mate=ours&&!you
   const paint=ours?mate?g.trim:g.color:rivals[g.dual?Math.min(car.id,7-car.id):car.id][2]
   const trim=ours?mate?g.color:g.trim:'#fff'
   if(sky==='Rain'&&car.v>15){c.fillStyle='#e4f6ff65';c.beginPath();c.moveTo(-9,0);c.lineTo(-24,-8);c.lineTo(-24,8);c.fill()}
   if(ours)c.scale(1+g.model*.035,1+g.model*.025)
   box(paint,-9,-4,14,8);box(paint,4,-2,7,4);box(paint,9,-5,2,10);box(paint,-11,-6,3,12)
   box(trim,-11,-6,1,12)
   if(ours&&g.stripe===2){box(trim,-7,-3,12,1);box(trim,-7,2,12,1)}
   else if(ours&&g.stripe===1){c.strokeStyle=trim;c.lineWidth=1.7;c.beginPath();c.moveTo(-7,-4);c.lineTo(2,0);c.lineTo(-7,4);c.stroke()}
   else box(trim,-7,-1,15,2)
   if(ours){box(deals[g.deals[mate?1:0]][5],-6,-2,2,4);box(trim,9,-5,1,10)}
   box('#141b26',-3,-3,6,6);box('#d9e7f4',-2,-2,3,3)
   c.restore()
   if(mate){c.strokeStyle='#ffe762';c.lineWidth=2;c.beginPath();c.arc(X,Y,14,0,7);c.stroke();box('#112033',X-11,Y+16,22,16);c.fillStyle='white';c.font='bold 14px Arial';c.textAlign='center';c.fillText('II',X,Y+29)}
   if(you){
    const dy=Y<45?34:-22
    box(car.draft?'#00765c':'#08265a',X-22,Y+dy-12,44,20)
    c.fillStyle='white';c.textAlign='center';c.font='bold 15px Arial';c.fillText(g.pit?'PIT':'YOU',X,Y+dy+3)
    c.beginPath();c.arc(X,Y,14,0,7);c.strokeStyle='#fff';c.lineWidth=2;c.stroke()
   }
  }
  if(sky==='Rain'&&!g.reduced){
   c.strokeStyle='#deefff69';c.lineWidth=1.4;c.beginPath()
   for(let j=0;j<160;j++){
    const x=((j*79-g.time*126)%820+820)%820,y=((j*53+g.time*320)%444+444)%444
    c.moveTo(x,y);c.lineTo(x-5,y+13)
   }
   c.stroke()
  }
 }
}
